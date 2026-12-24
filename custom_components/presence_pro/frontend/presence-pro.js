var Vp = Object.defineProperty;
var Yp = (r, l, o) => l in r ? Vp(r, l, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[l] = o;
var Bs = (r, l, o) => Yp(r, typeof l != "symbol" ? l + "" : l, o);
var Ea = { exports: {} }, Ps = {}, Sa = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ah;
function Qp() {
  if (ah) return ve;
  ah = 1;
  var r = Symbol.for("react.element"), l = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), h = Symbol.for("react.provider"), f = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), x = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), j = Symbol.iterator;
  function C(S) {
    return S === null || typeof S != "object" ? null : (S = j && S[j] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var P = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, E = {};
  function W(S, M, pe) {
    this.props = S, this.context = M, this.refs = E, this.updater = pe || P;
  }
  W.prototype.isReactComponent = {}, W.prototype.setState = function(S, M) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, M, "setState");
  }, W.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function N() {
  }
  N.prototype = W.prototype;
  function J(S, M, pe) {
    this.props = S, this.context = M, this.refs = E, this.updater = pe || P;
  }
  var he = J.prototype = new N();
  he.constructor = J, b(he, W.prototype), he.isPureReactComponent = !0;
  var se = Array.isArray, H = Object.prototype.hasOwnProperty, le = { current: null }, ye = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ie(S, M, pe) {
    var xe, we = {}, ke = null, Ae = null;
    if (M != null) for (xe in M.ref !== void 0 && (Ae = M.ref), M.key !== void 0 && (ke = "" + M.key), M) H.call(M, xe) && !ye.hasOwnProperty(xe) && (we[xe] = M[xe]);
    var be = arguments.length - 2;
    if (be === 1) we.children = pe;
    else if (1 < be) {
      for (var Ee = Array(be), it = 0; it < be; it++) Ee[it] = arguments[it + 2];
      we.children = Ee;
    }
    if (S && S.defaultProps) for (xe in be = S.defaultProps, be) we[xe] === void 0 && (we[xe] = be[xe]);
    return { $$typeof: r, type: S, key: ke, ref: Ae, props: we, _owner: le.current };
  }
  function rt(S, M) {
    return { $$typeof: r, type: S.type, key: M, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function st(S) {
    return typeof S == "object" && S !== null && S.$$typeof === r;
  }
  function Ve(S) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(pe) {
      return M[pe];
    });
  }
  var Ye = /\/+/g;
  function Ge(S, M) {
    return typeof S == "object" && S !== null && S.key != null ? Ve("" + S.key) : M.toString(36);
  }
  function Ie(S, M, pe, xe, we) {
    var ke = typeof S;
    (ke === "undefined" || ke === "boolean") && (S = null);
    var Ae = !1;
    if (S === null) Ae = !0;
    else switch (ke) {
      case "string":
      case "number":
        Ae = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case l:
            Ae = !0;
        }
    }
    if (Ae) return Ae = S, we = we(Ae), S = xe === "" ? "." + Ge(Ae, 0) : xe, se(we) ? (pe = "", S != null && (pe = S.replace(Ye, "$&/") + "/"), Ie(we, M, pe, "", function(it) {
      return it;
    })) : we != null && (st(we) && (we = rt(we, pe + (!we.key || Ae && Ae.key === we.key ? "" : ("" + we.key).replace(Ye, "$&/") + "/") + S)), M.push(we)), 1;
    if (Ae = 0, xe = xe === "" ? "." : xe + ":", se(S)) for (var be = 0; be < S.length; be++) {
      ke = S[be];
      var Ee = xe + Ge(ke, be);
      Ae += Ie(ke, M, pe, Ee, we);
    }
    else if (Ee = C(S), typeof Ee == "function") for (S = Ee.call(S), be = 0; !(ke = S.next()).done; ) ke = ke.value, Ee = xe + Ge(ke, be++), Ae += Ie(ke, M, pe, Ee, we);
    else if (ke === "object") throw M = String(S), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return Ae;
  }
  function Nt(S, M, pe) {
    if (S == null) return S;
    var xe = [], we = 0;
    return Ie(S, xe, "", "", function(ke) {
      return M.call(pe, ke, we++);
    }), xe;
  }
  function lt(S) {
    if (S._status === -1) {
      var M = S._result;
      M = M(), M.then(function(pe) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = pe);
      }, function(pe) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = pe);
      }), S._status === -1 && (S._status = 0, S._result = M);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var Ce = { current: null }, I = { transition: null }, ue = { ReactCurrentDispatcher: Ce, ReactCurrentBatchConfig: I, ReactCurrentOwner: le };
  function Q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ve.Children = { map: Nt, forEach: function(S, M, pe) {
    Nt(S, function() {
      M.apply(this, arguments);
    }, pe);
  }, count: function(S) {
    var M = 0;
    return Nt(S, function() {
      M++;
    }), M;
  }, toArray: function(S) {
    return Nt(S, function(M) {
      return M;
    }) || [];
  }, only: function(S) {
    if (!st(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, ve.Component = W, ve.Fragment = o, ve.Profiler = u, ve.PureComponent = J, ve.StrictMode = c, ve.Suspense = x, ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ue, ve.act = Q, ve.cloneElement = function(S, M, pe) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var xe = b({}, S.props), we = S.key, ke = S.ref, Ae = S._owner;
    if (M != null) {
      if (M.ref !== void 0 && (ke = M.ref, Ae = le.current), M.key !== void 0 && (we = "" + M.key), S.type && S.type.defaultProps) var be = S.type.defaultProps;
      for (Ee in M) H.call(M, Ee) && !ye.hasOwnProperty(Ee) && (xe[Ee] = M[Ee] === void 0 && be !== void 0 ? be[Ee] : M[Ee]);
    }
    var Ee = arguments.length - 2;
    if (Ee === 1) xe.children = pe;
    else if (1 < Ee) {
      be = Array(Ee);
      for (var it = 0; it < Ee; it++) be[it] = arguments[it + 2];
      xe.children = be;
    }
    return { $$typeof: r, type: S.type, key: we, ref: ke, props: xe, _owner: Ae };
  }, ve.createContext = function(S) {
    return S = { $$typeof: f, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: h, _context: S }, S.Consumer = S;
  }, ve.createElement = ie, ve.createFactory = function(S) {
    var M = ie.bind(null, S);
    return M.type = S, M;
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(S) {
    return { $$typeof: g, render: S };
  }, ve.isValidElement = st, ve.lazy = function(S) {
    return { $$typeof: v, _payload: { _status: -1, _result: S }, _init: lt };
  }, ve.memo = function(S, M) {
    return { $$typeof: y, type: S, compare: M === void 0 ? null : M };
  }, ve.startTransition = function(S) {
    var M = I.transition;
    I.transition = {};
    try {
      S();
    } finally {
      I.transition = M;
    }
  }, ve.unstable_act = Q, ve.useCallback = function(S, M) {
    return Ce.current.useCallback(S, M);
  }, ve.useContext = function(S) {
    return Ce.current.useContext(S);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(S) {
    return Ce.current.useDeferredValue(S);
  }, ve.useEffect = function(S, M) {
    return Ce.current.useEffect(S, M);
  }, ve.useId = function() {
    return Ce.current.useId();
  }, ve.useImperativeHandle = function(S, M, pe) {
    return Ce.current.useImperativeHandle(S, M, pe);
  }, ve.useInsertionEffect = function(S, M) {
    return Ce.current.useInsertionEffect(S, M);
  }, ve.useLayoutEffect = function(S, M) {
    return Ce.current.useLayoutEffect(S, M);
  }, ve.useMemo = function(S, M) {
    return Ce.current.useMemo(S, M);
  }, ve.useReducer = function(S, M, pe) {
    return Ce.current.useReducer(S, M, pe);
  }, ve.useRef = function(S) {
    return Ce.current.useRef(S);
  }, ve.useState = function(S) {
    return Ce.current.useState(S);
  }, ve.useSyncExternalStore = function(S, M, pe) {
    return Ce.current.useSyncExternalStore(S, M, pe);
  }, ve.useTransition = function() {
    return Ce.current.useTransition();
  }, ve.version = "18.3.1", ve;
}
var ch;
function Za() {
  return ch || (ch = 1, Sa.exports = Qp()), Sa.exports;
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
var uh;
function Xp() {
  if (uh) return Ps;
  uh = 1;
  var r = Za(), l = Symbol.for("react.element"), o = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, u = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(g, x, y) {
    var v, j = {}, C = null, P = null;
    y !== void 0 && (C = "" + y), x.key !== void 0 && (C = "" + x.key), x.ref !== void 0 && (P = x.ref);
    for (v in x) c.call(x, v) && !h.hasOwnProperty(v) && (j[v] = x[v]);
    if (g && g.defaultProps) for (v in x = g.defaultProps, x) j[v] === void 0 && (j[v] = x[v]);
    return { $$typeof: l, type: g, key: C, ref: P, props: j, _owner: u.current };
  }
  return Ps.Fragment = o, Ps.jsx = f, Ps.jsxs = f, Ps;
}
var dh;
function Kp() {
  return dh || (dh = 1, Ea.exports = Xp()), Ea.exports;
}
var s = Kp(), ai = {}, Aa = { exports: {} }, bt = {}, ba = { exports: {} }, Da = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hh;
function Gp() {
  return hh || (hh = 1, (function(r) {
    function l(I, ue) {
      var Q = I.length;
      I.push(ue);
      e: for (; 0 < Q; ) {
        var S = Q - 1 >>> 1, M = I[S];
        if (0 < u(M, ue)) I[S] = ue, I[Q] = M, Q = S;
        else break e;
      }
    }
    function o(I) {
      return I.length === 0 ? null : I[0];
    }
    function c(I) {
      if (I.length === 0) return null;
      var ue = I[0], Q = I.pop();
      if (Q !== ue) {
        I[0] = Q;
        e: for (var S = 0, M = I.length, pe = M >>> 1; S < pe; ) {
          var xe = 2 * (S + 1) - 1, we = I[xe], ke = xe + 1, Ae = I[ke];
          if (0 > u(we, Q)) ke < M && 0 > u(Ae, we) ? (I[S] = Ae, I[ke] = Q, S = ke) : (I[S] = we, I[xe] = Q, S = xe);
          else if (ke < M && 0 > u(Ae, Q)) I[S] = Ae, I[ke] = Q, S = ke;
          else break e;
        }
      }
      return ue;
    }
    function u(I, ue) {
      var Q = I.sortIndex - ue.sortIndex;
      return Q !== 0 ? Q : I.id - ue.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      r.unstable_now = function() {
        return h.now();
      };
    } else {
      var f = Date, g = f.now();
      r.unstable_now = function() {
        return f.now() - g;
      };
    }
    var x = [], y = [], v = 1, j = null, C = 3, P = !1, b = !1, E = !1, W = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function he(I) {
      for (var ue = o(y); ue !== null; ) {
        if (ue.callback === null) c(y);
        else if (ue.startTime <= I) c(y), ue.sortIndex = ue.expirationTime, l(x, ue);
        else break;
        ue = o(y);
      }
    }
    function se(I) {
      if (E = !1, he(I), !b) if (o(x) !== null) b = !0, lt(H);
      else {
        var ue = o(y);
        ue !== null && Ce(se, ue.startTime - I);
      }
    }
    function H(I, ue) {
      b = !1, E && (E = !1, N(ie), ie = -1), P = !0;
      var Q = C;
      try {
        for (he(ue), j = o(x); j !== null && (!(j.expirationTime > ue) || I && !Ve()); ) {
          var S = j.callback;
          if (typeof S == "function") {
            j.callback = null, C = j.priorityLevel;
            var M = S(j.expirationTime <= ue);
            ue = r.unstable_now(), typeof M == "function" ? j.callback = M : j === o(x) && c(x), he(ue);
          } else c(x);
          j = o(x);
        }
        if (j !== null) var pe = !0;
        else {
          var xe = o(y);
          xe !== null && Ce(se, xe.startTime - ue), pe = !1;
        }
        return pe;
      } finally {
        j = null, C = Q, P = !1;
      }
    }
    var le = !1, ye = null, ie = -1, rt = 5, st = -1;
    function Ve() {
      return !(r.unstable_now() - st < rt);
    }
    function Ye() {
      if (ye !== null) {
        var I = r.unstable_now();
        st = I;
        var ue = !0;
        try {
          ue = ye(!0, I);
        } finally {
          ue ? Ge() : (le = !1, ye = null);
        }
      } else le = !1;
    }
    var Ge;
    if (typeof J == "function") Ge = function() {
      J(Ye);
    };
    else if (typeof MessageChannel < "u") {
      var Ie = new MessageChannel(), Nt = Ie.port2;
      Ie.port1.onmessage = Ye, Ge = function() {
        Nt.postMessage(null);
      };
    } else Ge = function() {
      W(Ye, 0);
    };
    function lt(I) {
      ye = I, le || (le = !0, Ge());
    }
    function Ce(I, ue) {
      ie = W(function() {
        I(r.unstable_now());
      }, ue);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(I) {
      I.callback = null;
    }, r.unstable_continueExecution = function() {
      b || P || (b = !0, lt(H));
    }, r.unstable_forceFrameRate = function(I) {
      0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : rt = 0 < I ? Math.floor(1e3 / I) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(x);
    }, r.unstable_next = function(I) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var ue = 3;
          break;
        default:
          ue = C;
      }
      var Q = C;
      C = ue;
      try {
        return I();
      } finally {
        C = Q;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(I, ue) {
      switch (I) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          I = 3;
      }
      var Q = C;
      C = I;
      try {
        return ue();
      } finally {
        C = Q;
      }
    }, r.unstable_scheduleCallback = function(I, ue, Q) {
      var S = r.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? S + Q : S) : Q = S, I) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = Q + M, I = { id: v++, callback: ue, priorityLevel: I, startTime: Q, expirationTime: M, sortIndex: -1 }, Q > S ? (I.sortIndex = Q, l(y, I), o(x) === null && I === o(y) && (E ? (N(ie), ie = -1) : E = !0, Ce(se, Q - S))) : (I.sortIndex = M, l(x, I), b || P || (b = !0, lt(H))), I;
    }, r.unstable_shouldYield = Ve, r.unstable_wrapCallback = function(I) {
      var ue = C;
      return function() {
        var Q = C;
        C = ue;
        try {
          return I.apply(this, arguments);
        } finally {
          C = Q;
        }
      };
    };
  })(Da)), Da;
}
var fh;
function Zp() {
  return fh || (fh = 1, ba.exports = Gp()), ba.exports;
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
var ph;
function qp() {
  if (ph) return bt;
  ph = 1;
  var r = Za(), l = Zp();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), u = {};
  function h(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (u[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var g = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), x = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, j = {};
  function C(e) {
    return x.call(j, e) ? !0 : x.call(v, e) ? !1 : y.test(e) ? j[e] = !0 : (v[e] = !0, !1);
  }
  function P(e, t, n, i) {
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
  function b(e, t, n, i) {
    if (t === null || typeof t > "u" || P(e, t, n, i)) return !0;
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
  function E(e, t, n, i, a, d, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = p;
  }
  var W = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    W[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    W[t] = new E(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    W[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    W[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    W[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    W[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    W[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    W[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    W[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var N = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      N,
      J
    );
    W[t] = new E(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(N, J);
    W[t] = new E(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(N, J);
    W[t] = new E(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    W[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), W.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    W[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function he(e, t, n, i) {
    var a = W.hasOwnProperty(t) ? W[t] : null;
    (a !== null ? a.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, a, i) && (n = null), i || a === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, i = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var se = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, H = Symbol.for("react.element"), le = Symbol.for("react.portal"), ye = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), rt = Symbol.for("react.profiler"), st = Symbol.for("react.provider"), Ve = Symbol.for("react.context"), Ye = Symbol.for("react.forward_ref"), Ge = Symbol.for("react.suspense"), Ie = Symbol.for("react.suspense_list"), Nt = Symbol.for("react.memo"), lt = Symbol.for("react.lazy"), Ce = Symbol.for("react.offscreen"), I = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Q = Object.assign, S;
  function M(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var pe = !1;
  function xe(e, t) {
    if (!e || pe) return "";
    pe = !0;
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
`), d = i.stack.split(`
`), p = a.length - 1, m = d.length - 1; 1 <= p && 0 <= m && a[p] !== d[m]; ) m--;
        for (; 1 <= p && 0 <= m; p--, m--) if (a[p] !== d[m]) {
          if (p !== 1 || m !== 1)
            do
              if (p--, m--, 0 > m || a[p] !== d[m]) {
                var w = `
` + a[p].replace(" at new ", " at ");
                return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), w;
              }
            while (1 <= p && 0 <= m);
          break;
        }
      }
    } finally {
      pe = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? M(e) : "";
  }
  function we(e) {
    switch (e.tag) {
      case 5:
        return M(e.type);
      case 16:
        return M("Lazy");
      case 13:
        return M("Suspense");
      case 19:
        return M("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = xe(e.type, !1), e;
      case 11:
        return e = xe(e.type.render, !1), e;
      case 1:
        return e = xe(e.type, !0), e;
      default:
        return "";
    }
  }
  function ke(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ye:
        return "Fragment";
      case le:
        return "Portal";
      case rt:
        return "Profiler";
      case ie:
        return "StrictMode";
      case Ge:
        return "Suspense";
      case Ie:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ve:
        return (e.displayName || "Context") + ".Consumer";
      case st:
        return (e._context.displayName || "Context") + ".Provider";
      case Ye:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Nt:
        return t = e.displayName || null, t !== null ? t : ke(e.type) || "Memo";
      case lt:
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
        return t === ie ? "StrictMode" : "Mode";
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
  function be(e) {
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
  function Ee(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function it(e) {
    var t = Ee(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, d = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(p) {
        i = "" + p, d.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(p) {
        i = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Gn(e) {
    e._valueTracker || (e._valueTracker = it(e));
  }
  function O(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Ee(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function z(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function $(e, t) {
    var n = t.checked;
    return Q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function T(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = be(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function re(e, t) {
    t = t.checked, t != null && he(e, "checked", t, !1);
  }
  function oe(e, t) {
    re(e, t);
    var n = be(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Z(e, t.type, n) : t.hasOwnProperty("defaultValue") && Z(e, t.type, be(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function ne(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Z(e, t, n) {
    (t !== "number" || z(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var V = Array.isArray;
  function ge(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + be(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, i && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _e(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return Q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function qe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (V(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: be(n) };
  }
  function je(e, t) {
    var n = be(t.value), i = be(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function me(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Me(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Je(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Me(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var ut, Mt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (ut = ut || document.createElement("div"), ut.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ut.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function ft(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zn = {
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
  }, Zr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zn).forEach(function(e) {
    Zr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zn[t] = Zn[e];
    });
  });
  function Cc(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zn.hasOwnProperty(e) && Zn[e] ? ("" + t).trim() : t + "px";
  }
  function Ec(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, a = Cc(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Gf = Q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Pi(e, t) {
    if (t) {
      if (Gf[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function zi(e, t) {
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
  var $i = null;
  function Li(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ti = null, yr = null, vr = null;
  function Sc(e) {
    if (e = vs(e)) {
      if (typeof Ti != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Cl(t), Ti(e.stateNode, e.type, t));
    }
  }
  function Ac(e) {
    yr ? vr ? vr.push(e) : vr = [e] : yr = e;
  }
  function bc() {
    if (yr) {
      var e = yr, t = vr;
      if (vr = yr = null, Sc(e), t) for (e = 0; e < t.length; e++) Sc(t[e]);
    }
  }
  function Dc(e, t) {
    return e(t);
  }
  function Fc() {
  }
  var Ri = !1;
  function Wc(e, t, n) {
    if (Ri) return e(t, n);
    Ri = !0;
    try {
      return Dc(e, t, n);
    } finally {
      Ri = !1, (yr !== null || vr !== null) && (Fc(), bc());
    }
  }
  function qr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Cl(n);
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
  var Oi = !1;
  if (g) try {
    var Jr = {};
    Object.defineProperty(Jr, "passive", { get: function() {
      Oi = !0;
    } }), window.addEventListener("test", Jr, Jr), window.removeEventListener("test", Jr, Jr);
  } catch {
    Oi = !1;
  }
  function Zf(e, t, n, i, a, d, p, m, w) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (B) {
      this.onError(B);
    }
  }
  var es = !1, tl = null, nl = !1, Ii = null, qf = { onError: function(e) {
    es = !0, tl = e;
  } };
  function Jf(e, t, n, i, a, d, p, m, w) {
    es = !1, tl = null, Zf.apply(qf, arguments);
  }
  function e0(e, t, n, i, a, d, p, m, w) {
    if (Jf.apply(this, arguments), es) {
      if (es) {
        var F = tl;
        es = !1, tl = null;
      } else throw Error(o(198));
      nl || (nl = !0, Ii = F);
    }
  }
  function qn(e) {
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
  function Nc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Mc(e) {
    if (qn(e) !== e) throw Error(o(188));
  }
  function t0(e) {
    var t = e.alternate;
    if (!t) {
      if (t = qn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var d = a.alternate;
      if (d === null) {
        if (i = a.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (a.child === d.child) {
        for (d = a.child; d; ) {
          if (d === n) return Mc(a), e;
          if (d === i) return Mc(a), t;
          d = d.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = a, i = d;
      else {
        for (var p = !1, m = a.child; m; ) {
          if (m === n) {
            p = !0, n = a, i = d;
            break;
          }
          if (m === i) {
            p = !0, i = a, n = d;
            break;
          }
          m = m.sibling;
        }
        if (!p) {
          for (m = d.child; m; ) {
            if (m === n) {
              p = !0, n = d, i = a;
              break;
            }
            if (m === i) {
              p = !0, i = d, n = a;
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
  function _c(e) {
    return e = t0(e), e !== null ? Bc(e) : null;
  }
  function Bc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Bc(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Pc = l.unstable_scheduleCallback, zc = l.unstable_cancelCallback, n0 = l.unstable_shouldYield, r0 = l.unstable_requestPaint, Qe = l.unstable_now, s0 = l.unstable_getCurrentPriorityLevel, Ui = l.unstable_ImmediatePriority, $c = l.unstable_UserBlockingPriority, rl = l.unstable_NormalPriority, l0 = l.unstable_LowPriority, Lc = l.unstable_IdlePriority, sl = null, en = null;
  function i0(e) {
    if (en && typeof en.onCommitFiberRoot == "function") try {
      en.onCommitFiberRoot(sl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Qt = Math.clz32 ? Math.clz32 : c0, o0 = Math.log, a0 = Math.LN2;
  function c0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (o0(e) / a0 | 0) | 0;
  }
  var ll = 64, il = 4194304;
  function ts(e) {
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
  function ol(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, a = e.suspendedLanes, d = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var m = p & ~a;
      m !== 0 ? i = ts(m) : (d &= p, d !== 0 && (i = ts(d)));
    } else p = n & ~a, p !== 0 ? i = ts(p) : d !== 0 && (i = ts(d));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, d = t & -t, a >= d || a === 16 && (d & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - Qt(t), a = 1 << n, i |= e[n], t &= ~a;
    return i;
  }
  function u0(e, t) {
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
  function d0(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - Qt(d), m = 1 << p, w = a[p];
      w === -1 ? ((m & n) === 0 || (m & i) !== 0) && (a[p] = u0(m, t)) : w <= t && (e.expiredLanes |= m), d &= ~m;
    }
  }
  function Hi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Tc() {
    var e = ll;
    return ll <<= 1, (ll & 4194240) === 0 && (ll = 64), e;
  }
  function Vi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ns(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Qt(t), e[t] = n;
  }
  function h0(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - Qt(n), d = 1 << a;
      t[a] = 0, i[a] = -1, e[a] = -1, n &= ~d;
    }
  }
  function Yi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - Qt(n), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), n &= ~a;
    }
  }
  var We = 0;
  function Rc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Oc, Qi, Ic, Uc, Hc, Xi = !1, al = [], En = null, Sn = null, An = null, rs = /* @__PURE__ */ new Map(), ss = /* @__PURE__ */ new Map(), bn = [], f0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Vc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        En = null;
        break;
      case "dragenter":
      case "dragleave":
        Sn = null;
        break;
      case "mouseover":
      case "mouseout":
        An = null;
        break;
      case "pointerover":
      case "pointerout":
        rs.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ss.delete(t.pointerId);
    }
  }
  function ls(e, t, n, i, a, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: d, targetContainers: [a] }, t !== null && (t = vs(t), t !== null && Qi(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function p0(e, t, n, i, a) {
    switch (t) {
      case "focusin":
        return En = ls(En, e, t, n, i, a), !0;
      case "dragenter":
        return Sn = ls(Sn, e, t, n, i, a), !0;
      case "mouseover":
        return An = ls(An, e, t, n, i, a), !0;
      case "pointerover":
        var d = a.pointerId;
        return rs.set(d, ls(rs.get(d) || null, e, t, n, i, a)), !0;
      case "gotpointercapture":
        return d = a.pointerId, ss.set(d, ls(ss.get(d) || null, e, t, n, i, a)), !0;
    }
    return !1;
  }
  function Yc(e) {
    var t = Jn(e.target);
    if (t !== null) {
      var n = qn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Nc(n), t !== null) {
            e.blockedOn = t, Hc(e.priority, function() {
              Ic(n);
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
  function cl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Gi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        $i = i, n.target.dispatchEvent(i), $i = null;
      } else return t = vs(n), t !== null && Qi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Qc(e, t, n) {
    cl(e) && n.delete(t);
  }
  function x0() {
    Xi = !1, En !== null && cl(En) && (En = null), Sn !== null && cl(Sn) && (Sn = null), An !== null && cl(An) && (An = null), rs.forEach(Qc), ss.forEach(Qc);
  }
  function is(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Xi || (Xi = !0, l.unstable_scheduleCallback(l.unstable_NormalPriority, x0)));
  }
  function os(e) {
    function t(a) {
      return is(a, e);
    }
    if (0 < al.length) {
      is(al[0], e);
      for (var n = 1; n < al.length; n++) {
        var i = al[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (En !== null && is(En, e), Sn !== null && is(Sn, e), An !== null && is(An, e), rs.forEach(t), ss.forEach(t), n = 0; n < bn.length; n++) i = bn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < bn.length && (n = bn[0], n.blockedOn === null); ) Yc(n), n.blockedOn === null && bn.shift();
  }
  var wr = se.ReactCurrentBatchConfig, ul = !0;
  function g0(e, t, n, i) {
    var a = We, d = wr.transition;
    wr.transition = null;
    try {
      We = 1, Ki(e, t, n, i);
    } finally {
      We = a, wr.transition = d;
    }
  }
  function m0(e, t, n, i) {
    var a = We, d = wr.transition;
    wr.transition = null;
    try {
      We = 4, Ki(e, t, n, i);
    } finally {
      We = a, wr.transition = d;
    }
  }
  function Ki(e, t, n, i) {
    if (ul) {
      var a = Gi(e, t, n, i);
      if (a === null) po(e, t, i, dl, n), Vc(e, i);
      else if (p0(a, e, t, n, i)) i.stopPropagation();
      else if (Vc(e, i), t & 4 && -1 < f0.indexOf(e)) {
        for (; a !== null; ) {
          var d = vs(a);
          if (d !== null && Oc(d), d = Gi(e, t, n, i), d === null && po(e, t, i, dl, n), d === a) break;
          a = d;
        }
        a !== null && i.stopPropagation();
      } else po(e, t, i, null, n);
    }
  }
  var dl = null;
  function Gi(e, t, n, i) {
    if (dl = null, e = Li(i), e = Jn(e), e !== null) if (t = qn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Nc(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return dl = e, null;
  }
  function Xc(e) {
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
        switch (s0()) {
          case Ui:
            return 1;
          case $c:
            return 4;
          case rl:
          case l0:
            return 16;
          case Lc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Dn = null, Zi = null, hl = null;
  function Kc() {
    if (hl) return hl;
    var e, t = Zi, n = t.length, i, a = "value" in Dn ? Dn.value : Dn.textContent, d = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var p = n - e;
    for (i = 1; i <= p && t[n - i] === a[d - i]; i++) ;
    return hl = a.slice(e, 1 < i ? 1 - i : void 0);
  }
  function fl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function pl() {
    return !0;
  }
  function Gc() {
    return !1;
  }
  function _t(e) {
    function t(n, i, a, d, p) {
      this._reactName = n, this._targetInst = a, this.type = i, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(d) : d[m]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? pl : Gc, this.isPropagationStopped = Gc, this;
    }
    return Q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = pl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = pl);
    }, persist: function() {
    }, isPersistent: pl }), t;
  }
  var kr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, qi = _t(kr), as = Q({}, kr, { view: 0, detail: 0 }), y0 = _t(as), Ji, eo, cs, xl = Q({}, as, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: no, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== cs && (cs && e.type === "mousemove" ? (Ji = e.screenX - cs.screenX, eo = e.screenY - cs.screenY) : eo = Ji = 0, cs = e), Ji);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : eo;
  } }), Zc = _t(xl), v0 = Q({}, xl, { dataTransfer: 0 }), w0 = _t(v0), k0 = Q({}, as, { relatedTarget: 0 }), to = _t(k0), j0 = Q({}, kr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), C0 = _t(j0), E0 = Q({}, kr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), S0 = _t(E0), A0 = Q({}, kr, { data: 0 }), qc = _t(A0), b0 = {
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
  }, D0 = {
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
  }, F0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function W0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = F0[e]) ? !!t[e] : !1;
  }
  function no() {
    return W0;
  }
  var N0 = Q({}, as, { key: function(e) {
    if (e.key) {
      var t = b0[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = fl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? D0[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: no, charCode: function(e) {
    return e.type === "keypress" ? fl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? fl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), M0 = _t(N0), _0 = Q({}, xl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Jc = _t(_0), B0 = Q({}, as, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: no }), P0 = _t(B0), z0 = Q({}, kr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), $0 = _t(z0), L0 = Q({}, xl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), T0 = _t(L0), R0 = [9, 13, 27, 32], ro = g && "CompositionEvent" in window, us = null;
  g && "documentMode" in document && (us = document.documentMode);
  var O0 = g && "TextEvent" in window && !us, eu = g && (!ro || us && 8 < us && 11 >= us), tu = " ", nu = !1;
  function ru(e, t) {
    switch (e) {
      case "keyup":
        return R0.indexOf(t.keyCode) !== -1;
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
  function su(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var jr = !1;
  function I0(e, t) {
    switch (e) {
      case "compositionend":
        return su(t);
      case "keypress":
        return t.which !== 32 ? null : (nu = !0, tu);
      case "textInput":
        return e = t.data, e === tu && nu ? null : e;
      default:
        return null;
    }
  }
  function U0(e, t) {
    if (jr) return e === "compositionend" || !ro && ru(e, t) ? (e = Kc(), hl = Zi = Dn = null, jr = !1, e) : null;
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
        return eu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var H0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function lu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!H0[e.type] : t === "textarea";
  }
  function iu(e, t, n, i) {
    Ac(i), t = wl(t, "onChange"), 0 < t.length && (n = new qi("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var ds = null, hs = null;
  function V0(e) {
    Eu(e, 0);
  }
  function gl(e) {
    var t = br(e);
    if (O(t)) return e;
  }
  function Y0(e, t) {
    if (e === "change") return t;
  }
  var ou = !1;
  if (g) {
    var so;
    if (g) {
      var lo = "oninput" in document;
      if (!lo) {
        var au = document.createElement("div");
        au.setAttribute("oninput", "return;"), lo = typeof au.oninput == "function";
      }
      so = lo;
    } else so = !1;
    ou = so && (!document.documentMode || 9 < document.documentMode);
  }
  function cu() {
    ds && (ds.detachEvent("onpropertychange", uu), hs = ds = null);
  }
  function uu(e) {
    if (e.propertyName === "value" && gl(hs)) {
      var t = [];
      iu(t, hs, e, Li(e)), Wc(V0, t);
    }
  }
  function Q0(e, t, n) {
    e === "focusin" ? (cu(), ds = t, hs = n, ds.attachEvent("onpropertychange", uu)) : e === "focusout" && cu();
  }
  function X0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return gl(hs);
  }
  function K0(e, t) {
    if (e === "click") return gl(t);
  }
  function G0(e, t) {
    if (e === "input" || e === "change") return gl(t);
  }
  function Z0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Xt = typeof Object.is == "function" ? Object.is : Z0;
  function fs(e, t) {
    if (Xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var a = n[i];
      if (!x.call(t, a) || !Xt(e[a], t[a])) return !1;
    }
    return !0;
  }
  function du(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function hu(e, t) {
    var n = du(e);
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
      n = du(n);
    }
  }
  function fu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function pu() {
    for (var e = window, t = z(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = z(e.document);
    }
    return t;
  }
  function io(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function q0(e) {
    var t = pu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && fu(n.ownerDocument.documentElement, n)) {
      if (i !== null && io(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, d = Math.min(i.start, a);
          i = i.end === void 0 ? d : Math.min(i.end, a), !e.extend && d > i && (a = i, i = d, d = a), a = hu(n, d);
          var p = hu(
            n,
            i
          );
          a && p && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), d > i ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var J0 = g && "documentMode" in document && 11 >= document.documentMode, Cr = null, oo = null, ps = null, ao = !1;
  function xu(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ao || Cr == null || Cr !== z(i) || (i = Cr, "selectionStart" in i && io(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), ps && fs(ps, i) || (ps = i, i = wl(oo, "onSelect"), 0 < i.length && (t = new qi("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = Cr)));
  }
  function ml(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Er = { animationend: ml("Animation", "AnimationEnd"), animationiteration: ml("Animation", "AnimationIteration"), animationstart: ml("Animation", "AnimationStart"), transitionend: ml("Transition", "TransitionEnd") }, co = {}, gu = {};
  g && (gu = document.createElement("div").style, "AnimationEvent" in window || (delete Er.animationend.animation, delete Er.animationiteration.animation, delete Er.animationstart.animation), "TransitionEvent" in window || delete Er.transitionend.transition);
  function yl(e) {
    if (co[e]) return co[e];
    if (!Er[e]) return e;
    var t = Er[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in gu) return co[e] = t[n];
    return e;
  }
  var mu = yl("animationend"), yu = yl("animationiteration"), vu = yl("animationstart"), wu = yl("transitionend"), ku = /* @__PURE__ */ new Map(), ju = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Fn(e, t) {
    ku.set(e, t), h(t, [e]);
  }
  for (var uo = 0; uo < ju.length; uo++) {
    var ho = ju[uo], ep = ho.toLowerCase(), tp = ho[0].toUpperCase() + ho.slice(1);
    Fn(ep, "on" + tp);
  }
  Fn(mu, "onAnimationEnd"), Fn(yu, "onAnimationIteration"), Fn(vu, "onAnimationStart"), Fn("dblclick", "onDoubleClick"), Fn("focusin", "onFocus"), Fn("focusout", "onBlur"), Fn(wu, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var xs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), np = new Set("cancel close invalid load scroll toggle".split(" ").concat(xs));
  function Cu(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, e0(i, t, void 0, e), e.currentTarget = null;
  }
  function Eu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], a = i.event;
      i = i.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = i.length - 1; 0 <= p; p--) {
          var m = i[p], w = m.instance, F = m.currentTarget;
          if (m = m.listener, w !== d && a.isPropagationStopped()) break e;
          Cu(a, m, F), d = w;
        }
        else for (p = 0; p < i.length; p++) {
          if (m = i[p], w = m.instance, F = m.currentTarget, m = m.listener, w !== d && a.isPropagationStopped()) break e;
          Cu(a, m, F), d = w;
        }
      }
    }
    if (nl) throw e = Ii, nl = !1, Ii = null, e;
  }
  function Pe(e, t) {
    var n = t[wo];
    n === void 0 && (n = t[wo] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Su(t, e, 2, !1), n.add(i));
  }
  function fo(e, t, n) {
    var i = 0;
    t && (i |= 4), Su(n, e, i, t);
  }
  var vl = "_reactListening" + Math.random().toString(36).slice(2);
  function gs(e) {
    if (!e[vl]) {
      e[vl] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (np.has(n) || fo(n, !1, e), fo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vl] || (t[vl] = !0, fo("selectionchange", !1, t));
    }
  }
  function Su(e, t, n, i) {
    switch (Xc(t)) {
      case 1:
        var a = g0;
        break;
      case 4:
        a = m0;
        break;
      default:
        a = Ki;
    }
    n = a.bind(null, t, n, e), a = void 0, !Oi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function po(e, t, n, i, a) {
    var d = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var p = i.tag;
      if (p === 3 || p === 4) {
        var m = i.stateNode.containerInfo;
        if (m === a || m.nodeType === 8 && m.parentNode === a) break;
        if (p === 4) for (p = i.return; p !== null; ) {
          var w = p.tag;
          if ((w === 3 || w === 4) && (w = p.stateNode.containerInfo, w === a || w.nodeType === 8 && w.parentNode === a)) return;
          p = p.return;
        }
        for (; m !== null; ) {
          if (p = Jn(m), p === null) return;
          if (w = p.tag, w === 5 || w === 6) {
            i = d = p;
            continue e;
          }
          m = m.parentNode;
        }
      }
      i = i.return;
    }
    Wc(function() {
      var F = d, B = Li(n), L = [];
      e: {
        var _ = ku.get(e);
        if (_ !== void 0) {
          var Y = qi, G = e;
          switch (e) {
            case "keypress":
              if (fl(n) === 0) break e;
            case "keydown":
            case "keyup":
              Y = M0;
              break;
            case "focusin":
              G = "focus", Y = to;
              break;
            case "focusout":
              G = "blur", Y = to;
              break;
            case "beforeblur":
            case "afterblur":
              Y = to;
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
              Y = Zc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = w0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = P0;
              break;
            case mu:
            case yu:
            case vu:
              Y = C0;
              break;
            case wu:
              Y = $0;
              break;
            case "scroll":
              Y = y0;
              break;
            case "wheel":
              Y = T0;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = S0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Jc;
          }
          var q = (t & 4) !== 0, Xe = !q && e === "scroll", A = q ? _ !== null ? _ + "Capture" : null : _;
          q = [];
          for (var k = F, D; k !== null; ) {
            D = k;
            var R = D.stateNode;
            if (D.tag === 5 && R !== null && (D = R, A !== null && (R = qr(k, A), R != null && q.push(ms(k, R, D)))), Xe) break;
            k = k.return;
          }
          0 < q.length && (_ = new Y(_, G, null, n, B), L.push({ event: _, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", _ && n !== $i && (G = n.relatedTarget || n.fromElement) && (Jn(G) || G[cn])) break e;
          if ((Y || _) && (_ = B.window === B ? B : (_ = B.ownerDocument) ? _.defaultView || _.parentWindow : window, Y ? (G = n.relatedTarget || n.toElement, Y = F, G = G ? Jn(G) : null, G !== null && (Xe = qn(G), G !== Xe || G.tag !== 5 && G.tag !== 6) && (G = null)) : (Y = null, G = F), Y !== G)) {
            if (q = Zc, R = "onMouseLeave", A = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (q = Jc, R = "onPointerLeave", A = "onPointerEnter", k = "pointer"), Xe = Y == null ? _ : br(Y), D = G == null ? _ : br(G), _ = new q(R, k + "leave", Y, n, B), _.target = Xe, _.relatedTarget = D, R = null, Jn(B) === F && (q = new q(A, k + "enter", G, n, B), q.target = D, q.relatedTarget = Xe, R = q), Xe = R, Y && G) t: {
              for (q = Y, A = G, k = 0, D = q; D; D = Sr(D)) k++;
              for (D = 0, R = A; R; R = Sr(R)) D++;
              for (; 0 < k - D; ) q = Sr(q), k--;
              for (; 0 < D - k; ) A = Sr(A), D--;
              for (; k--; ) {
                if (q === A || A !== null && q === A.alternate) break t;
                q = Sr(q), A = Sr(A);
              }
              q = null;
            }
            else q = null;
            Y !== null && Au(L, _, Y, q, !1), G !== null && Xe !== null && Au(L, Xe, G, q, !0);
          }
        }
        e: {
          if (_ = F ? br(F) : window, Y = _.nodeName && _.nodeName.toLowerCase(), Y === "select" || Y === "input" && _.type === "file") var te = Y0;
          else if (lu(_)) if (ou) te = G0;
          else {
            te = X0;
            var ae = Q0;
          }
          else (Y = _.nodeName) && Y.toLowerCase() === "input" && (_.type === "checkbox" || _.type === "radio") && (te = K0);
          if (te && (te = te(e, F))) {
            iu(L, te, n, B);
            break e;
          }
          ae && ae(e, _, F), e === "focusout" && (ae = _._wrapperState) && ae.controlled && _.type === "number" && Z(_, "number", _.value);
        }
        switch (ae = F ? br(F) : window, e) {
          case "focusin":
            (lu(ae) || ae.contentEditable === "true") && (Cr = ae, oo = F, ps = null);
            break;
          case "focusout":
            ps = oo = Cr = null;
            break;
          case "mousedown":
            ao = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ao = !1, xu(L, n, B);
            break;
          case "selectionchange":
            if (J0) break;
          case "keydown":
          case "keyup":
            xu(L, n, B);
        }
        var ce;
        if (ro) e: {
          switch (e) {
            case "compositionstart":
              var fe = "onCompositionStart";
              break e;
            case "compositionend":
              fe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              fe = "onCompositionUpdate";
              break e;
          }
          fe = void 0;
        }
        else jr ? ru(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (eu && n.locale !== "ko" && (jr || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && jr && (ce = Kc()) : (Dn = B, Zi = "value" in Dn ? Dn.value : Dn.textContent, jr = !0)), ae = wl(F, fe), 0 < ae.length && (fe = new qc(fe, e, null, n, B), L.push({ event: fe, listeners: ae }), ce ? fe.data = ce : (ce = su(n), ce !== null && (fe.data = ce)))), (ce = O0 ? I0(e, n) : U0(e, n)) && (F = wl(F, "onBeforeInput"), 0 < F.length && (B = new qc("onBeforeInput", "beforeinput", null, n, B), L.push({ event: B, listeners: F }), B.data = ce));
      }
      Eu(L, t);
    });
  }
  function ms(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function wl(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var a = e, d = a.stateNode;
      a.tag === 5 && d !== null && (a = d, d = qr(e, n), d != null && i.unshift(ms(e, d, a)), d = qr(e, t), d != null && i.push(ms(e, d, a))), e = e.return;
    }
    return i;
  }
  function Sr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Au(e, t, n, i, a) {
    for (var d = t._reactName, p = []; n !== null && n !== i; ) {
      var m = n, w = m.alternate, F = m.stateNode;
      if (w !== null && w === i) break;
      m.tag === 5 && F !== null && (m = F, a ? (w = qr(n, d), w != null && p.unshift(ms(n, w, m))) : a || (w = qr(n, d), w != null && p.push(ms(n, w, m)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var rp = /\r\n?/g, sp = /\u0000|\uFFFD/g;
  function bu(e) {
    return (typeof e == "string" ? e : "" + e).replace(rp, `
`).replace(sp, "");
  }
  function kl(e, t, n) {
    if (t = bu(t), bu(e) !== t && n) throw Error(o(425));
  }
  function jl() {
  }
  var xo = null, go = null;
  function mo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var yo = typeof setTimeout == "function" ? setTimeout : void 0, lp = typeof clearTimeout == "function" ? clearTimeout : void 0, Du = typeof Promise == "function" ? Promise : void 0, ip = typeof queueMicrotask == "function" ? queueMicrotask : typeof Du < "u" ? function(e) {
    return Du.resolve(null).then(e).catch(op);
  } : yo;
  function op(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function vo(e, t) {
    var n = t, i = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (i === 0) {
          e.removeChild(a), os(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = a;
    } while (n);
    os(t);
  }
  function Wn(e) {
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
  function Fu(e) {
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
  var Ar = Math.random().toString(36).slice(2), tn = "__reactFiber$" + Ar, ys = "__reactProps$" + Ar, cn = "__reactContainer$" + Ar, wo = "__reactEvents$" + Ar, ap = "__reactListeners$" + Ar, cp = "__reactHandles$" + Ar;
  function Jn(e) {
    var t = e[tn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[cn] || n[tn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Fu(e); e !== null; ) {
          if (n = e[tn]) return n;
          e = Fu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function vs(e) {
    return e = e[tn] || e[cn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function br(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Cl(e) {
    return e[ys] || null;
  }
  var ko = [], Dr = -1;
  function Nn(e) {
    return { current: e };
  }
  function ze(e) {
    0 > Dr || (e.current = ko[Dr], ko[Dr] = null, Dr--);
  }
  function Be(e, t) {
    Dr++, ko[Dr] = e.current, e.current = t;
  }
  var Mn = {}, pt = Nn(Mn), jt = Nn(!1), er = Mn;
  function Fr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Mn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var a = {}, d;
    for (d in n) a[d] = t[d];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function Ct(e) {
    return e = e.childContextTypes, e != null;
  }
  function El() {
    ze(jt), ze(pt);
  }
  function Wu(e, t, n) {
    if (pt.current !== Mn) throw Error(o(168));
    Be(pt, t), Be(jt, n);
  }
  function Nu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var a in i) if (!(a in t)) throw Error(o(108, Ae(e) || "Unknown", a));
    return Q({}, n, i);
  }
  function Sl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Mn, er = pt.current, Be(pt, e), Be(jt, jt.current), !0;
  }
  function Mu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = Nu(e, t, er), i.__reactInternalMemoizedMergedChildContext = e, ze(jt), ze(pt), Be(pt, e)) : ze(jt), Be(jt, n);
  }
  var un = null, Al = !1, jo = !1;
  function _u(e) {
    un === null ? un = [e] : un.push(e);
  }
  function up(e) {
    Al = !0, _u(e);
  }
  function _n() {
    if (!jo && un !== null) {
      jo = !0;
      var e = 0, t = We;
      try {
        var n = un;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        un = null, Al = !1;
      } catch (a) {
        throw un !== null && (un = un.slice(e + 1)), Pc(Ui, _n), a;
      } finally {
        We = t, jo = !1;
      }
    }
    return null;
  }
  var Wr = [], Nr = 0, bl = null, Dl = 0, Tt = [], Rt = 0, tr = null, dn = 1, hn = "";
  function nr(e, t) {
    Wr[Nr++] = Dl, Wr[Nr++] = bl, bl = e, Dl = t;
  }
  function Bu(e, t, n) {
    Tt[Rt++] = dn, Tt[Rt++] = hn, Tt[Rt++] = tr, tr = e;
    var i = dn;
    e = hn;
    var a = 32 - Qt(i) - 1;
    i &= ~(1 << a), n += 1;
    var d = 32 - Qt(t) + a;
    if (30 < d) {
      var p = a - a % 5;
      d = (i & (1 << p) - 1).toString(32), i >>= p, a -= p, dn = 1 << 32 - Qt(t) + a | n << a | i, hn = d + e;
    } else dn = 1 << d | n << a | i, hn = e;
  }
  function Co(e) {
    e.return !== null && (nr(e, 1), Bu(e, 1, 0));
  }
  function Eo(e) {
    for (; e === bl; ) bl = Wr[--Nr], Wr[Nr] = null, Dl = Wr[--Nr], Wr[Nr] = null;
    for (; e === tr; ) tr = Tt[--Rt], Tt[Rt] = null, hn = Tt[--Rt], Tt[Rt] = null, dn = Tt[--Rt], Tt[Rt] = null;
  }
  var Bt = null, Pt = null, $e = !1, Kt = null;
  function Pu(e, t) {
    var n = Ht(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function zu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = Wn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = tr !== null ? { id: dn, overflow: hn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ht(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Bt = e, Pt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function So(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ao(e) {
    if ($e) {
      var t = Pt;
      if (t) {
        var n = t;
        if (!zu(e, t)) {
          if (So(e)) throw Error(o(418));
          t = Wn(n.nextSibling);
          var i = Bt;
          t && zu(e, t) ? Pu(i, n) : (e.flags = e.flags & -4097 | 2, $e = !1, Bt = e);
        }
      } else {
        if (So(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, $e = !1, Bt = e;
      }
    }
  }
  function $u(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Bt = e;
  }
  function Fl(e) {
    if (e !== Bt) return !1;
    if (!$e) return $u(e), $e = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !mo(e.type, e.memoizedProps)), t && (t = Pt)) {
      if (So(e)) throw Lu(), Error(o(418));
      for (; t; ) Pu(e, t), t = Wn(t.nextSibling);
    }
    if ($u(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Pt = Wn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Pt = null;
      }
    } else Pt = Bt ? Wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Lu() {
    for (var e = Pt; e; ) e = Wn(e.nextSibling);
  }
  function Mr() {
    Pt = Bt = null, $e = !1;
  }
  function bo(e) {
    Kt === null ? Kt = [e] : Kt.push(e);
  }
  var dp = se.ReactCurrentBatchConfig;
  function ws(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var a = i, d = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function(p) {
          var m = a.refs;
          p === null ? delete m[d] : m[d] = p;
        }, t._stringRef = d, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Wl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Tu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ru(e) {
    function t(A, k) {
      if (e) {
        var D = A.deletions;
        D === null ? (A.deletions = [k], A.flags |= 16) : D.push(k);
      }
    }
    function n(A, k) {
      if (!e) return null;
      for (; k !== null; ) t(A, k), k = k.sibling;
      return null;
    }
    function i(A, k) {
      for (A = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? A.set(k.key, k) : A.set(k.index, k), k = k.sibling;
      return A;
    }
    function a(A, k) {
      return A = On(A, k), A.index = 0, A.sibling = null, A;
    }
    function d(A, k, D) {
      return A.index = D, e ? (D = A.alternate, D !== null ? (D = D.index, D < k ? (A.flags |= 2, k) : D) : (A.flags |= 2, k)) : (A.flags |= 1048576, k);
    }
    function p(A) {
      return e && A.alternate === null && (A.flags |= 2), A;
    }
    function m(A, k, D, R) {
      return k === null || k.tag !== 6 ? (k = ya(D, A.mode, R), k.return = A, k) : (k = a(k, D), k.return = A, k);
    }
    function w(A, k, D, R) {
      var te = D.type;
      return te === ye ? B(A, k, D.props.children, R, D.key) : k !== null && (k.elementType === te || typeof te == "object" && te !== null && te.$$typeof === lt && Tu(te) === k.type) ? (R = a(k, D.props), R.ref = ws(A, k, D), R.return = A, R) : (R = ei(D.type, D.key, D.props, null, A.mode, R), R.ref = ws(A, k, D), R.return = A, R);
    }
    function F(A, k, D, R) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== D.containerInfo || k.stateNode.implementation !== D.implementation ? (k = va(D, A.mode, R), k.return = A, k) : (k = a(k, D.children || []), k.return = A, k);
    }
    function B(A, k, D, R, te) {
      return k === null || k.tag !== 7 ? (k = ur(D, A.mode, R, te), k.return = A, k) : (k = a(k, D), k.return = A, k);
    }
    function L(A, k, D) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = ya("" + k, A.mode, D), k.return = A, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case H:
            return D = ei(k.type, k.key, k.props, null, A.mode, D), D.ref = ws(A, null, k), D.return = A, D;
          case le:
            return k = va(k, A.mode, D), k.return = A, k;
          case lt:
            var R = k._init;
            return L(A, R(k._payload), D);
        }
        if (V(k) || ue(k)) return k = ur(k, A.mode, D, null), k.return = A, k;
        Wl(A, k);
      }
      return null;
    }
    function _(A, k, D, R) {
      var te = k !== null ? k.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number") return te !== null ? null : m(A, k, "" + D, R);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case H:
            return D.key === te ? w(A, k, D, R) : null;
          case le:
            return D.key === te ? F(A, k, D, R) : null;
          case lt:
            return te = D._init, _(
              A,
              k,
              te(D._payload),
              R
            );
        }
        if (V(D) || ue(D)) return te !== null ? null : B(A, k, D, R, null);
        Wl(A, D);
      }
      return null;
    }
    function Y(A, k, D, R, te) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return A = A.get(D) || null, m(k, A, "" + R, te);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case H:
            return A = A.get(R.key === null ? D : R.key) || null, w(k, A, R, te);
          case le:
            return A = A.get(R.key === null ? D : R.key) || null, F(k, A, R, te);
          case lt:
            var ae = R._init;
            return Y(A, k, D, ae(R._payload), te);
        }
        if (V(R) || ue(R)) return A = A.get(D) || null, B(k, A, R, te, null);
        Wl(k, R);
      }
      return null;
    }
    function G(A, k, D, R) {
      for (var te = null, ae = null, ce = k, fe = k = 0, ct = null; ce !== null && fe < D.length; fe++) {
        ce.index > fe ? (ct = ce, ce = null) : ct = ce.sibling;
        var De = _(A, ce, D[fe], R);
        if (De === null) {
          ce === null && (ce = ct);
          break;
        }
        e && ce && De.alternate === null && t(A, ce), k = d(De, k, fe), ae === null ? te = De : ae.sibling = De, ae = De, ce = ct;
      }
      if (fe === D.length) return n(A, ce), $e && nr(A, fe), te;
      if (ce === null) {
        for (; fe < D.length; fe++) ce = L(A, D[fe], R), ce !== null && (k = d(ce, k, fe), ae === null ? te = ce : ae.sibling = ce, ae = ce);
        return $e && nr(A, fe), te;
      }
      for (ce = i(A, ce); fe < D.length; fe++) ct = Y(ce, A, fe, D[fe], R), ct !== null && (e && ct.alternate !== null && ce.delete(ct.key === null ? fe : ct.key), k = d(ct, k, fe), ae === null ? te = ct : ae.sibling = ct, ae = ct);
      return e && ce.forEach(function(In) {
        return t(A, In);
      }), $e && nr(A, fe), te;
    }
    function q(A, k, D, R) {
      var te = ue(D);
      if (typeof te != "function") throw Error(o(150));
      if (D = te.call(D), D == null) throw Error(o(151));
      for (var ae = te = null, ce = k, fe = k = 0, ct = null, De = D.next(); ce !== null && !De.done; fe++, De = D.next()) {
        ce.index > fe ? (ct = ce, ce = null) : ct = ce.sibling;
        var In = _(A, ce, De.value, R);
        if (In === null) {
          ce === null && (ce = ct);
          break;
        }
        e && ce && In.alternate === null && t(A, ce), k = d(In, k, fe), ae === null ? te = In : ae.sibling = In, ae = In, ce = ct;
      }
      if (De.done) return n(
        A,
        ce
      ), $e && nr(A, fe), te;
      if (ce === null) {
        for (; !De.done; fe++, De = D.next()) De = L(A, De.value, R), De !== null && (k = d(De, k, fe), ae === null ? te = De : ae.sibling = De, ae = De);
        return $e && nr(A, fe), te;
      }
      for (ce = i(A, ce); !De.done; fe++, De = D.next()) De = Y(ce, A, fe, De.value, R), De !== null && (e && De.alternate !== null && ce.delete(De.key === null ? fe : De.key), k = d(De, k, fe), ae === null ? te = De : ae.sibling = De, ae = De);
      return e && ce.forEach(function(Hp) {
        return t(A, Hp);
      }), $e && nr(A, fe), te;
    }
    function Xe(A, k, D, R) {
      if (typeof D == "object" && D !== null && D.type === ye && D.key === null && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case H:
            e: {
              for (var te = D.key, ae = k; ae !== null; ) {
                if (ae.key === te) {
                  if (te = D.type, te === ye) {
                    if (ae.tag === 7) {
                      n(A, ae.sibling), k = a(ae, D.props.children), k.return = A, A = k;
                      break e;
                    }
                  } else if (ae.elementType === te || typeof te == "object" && te !== null && te.$$typeof === lt && Tu(te) === ae.type) {
                    n(A, ae.sibling), k = a(ae, D.props), k.ref = ws(A, ae, D), k.return = A, A = k;
                    break e;
                  }
                  n(A, ae);
                  break;
                } else t(A, ae);
                ae = ae.sibling;
              }
              D.type === ye ? (k = ur(D.props.children, A.mode, R, D.key), k.return = A, A = k) : (R = ei(D.type, D.key, D.props, null, A.mode, R), R.ref = ws(A, k, D), R.return = A, A = R);
            }
            return p(A);
          case le:
            e: {
              for (ae = D.key; k !== null; ) {
                if (k.key === ae) if (k.tag === 4 && k.stateNode.containerInfo === D.containerInfo && k.stateNode.implementation === D.implementation) {
                  n(A, k.sibling), k = a(k, D.children || []), k.return = A, A = k;
                  break e;
                } else {
                  n(A, k);
                  break;
                }
                else t(A, k);
                k = k.sibling;
              }
              k = va(D, A.mode, R), k.return = A, A = k;
            }
            return p(A);
          case lt:
            return ae = D._init, Xe(A, k, ae(D._payload), R);
        }
        if (V(D)) return G(A, k, D, R);
        if (ue(D)) return q(A, k, D, R);
        Wl(A, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" ? (D = "" + D, k !== null && k.tag === 6 ? (n(A, k.sibling), k = a(k, D), k.return = A, A = k) : (n(A, k), k = ya(D, A.mode, R), k.return = A, A = k), p(A)) : n(A, k);
    }
    return Xe;
  }
  var _r = Ru(!0), Ou = Ru(!1), Nl = Nn(null), Ml = null, Br = null, Do = null;
  function Fo() {
    Do = Br = Ml = null;
  }
  function Wo(e) {
    var t = Nl.current;
    ze(Nl), e._currentValue = t;
  }
  function No(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Pr(e, t) {
    Ml = e, Do = Br = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Et = !0), e.firstContext = null);
  }
  function Ot(e) {
    var t = e._currentValue;
    if (Do !== e) if (e = { context: e, memoizedValue: t, next: null }, Br === null) {
      if (Ml === null) throw Error(o(308));
      Br = e, Ml.dependencies = { lanes: 0, firstContext: e };
    } else Br = Br.next = e;
    return t;
  }
  var rr = null;
  function Mo(e) {
    rr === null ? rr = [e] : rr.push(e);
  }
  function Iu(e, t, n, i) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Mo(t)) : (n.next = a.next, a.next = n), t.interleaved = n, fn(e, i);
  }
  function fn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Bn = !1;
  function _o(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Uu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function pn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Pn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Se & 2) !== 0) {
      var a = i.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), i.pending = t, fn(e, n);
    }
    return a = i.interleaved, a === null ? (t.next = t, Mo(i)) : (t.next = a.next, a.next = t), i.interleaved = t, fn(e, n);
  }
  function _l(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Yi(e, n);
    }
  }
  function Hu(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var a = null, d = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          d === null ? a = d = p : d = d.next = p, n = n.next;
        } while (n !== null);
        d === null ? a = d = t : d = d.next = t;
      } else a = d = t;
      n = { baseState: i.baseState, firstBaseUpdate: a, lastBaseUpdate: d, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Bl(e, t, n, i) {
    var a = e.updateQueue;
    Bn = !1;
    var d = a.firstBaseUpdate, p = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var w = m, F = w.next;
      w.next = null, p === null ? d = F : p.next = F, p = w;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, m = B.lastBaseUpdate, m !== p && (m === null ? B.firstBaseUpdate = F : m.next = F, B.lastBaseUpdate = w));
    }
    if (d !== null) {
      var L = a.baseState;
      p = 0, B = F = w = null, m = d;
      do {
        var _ = m.lane, Y = m.eventTime;
        if ((i & _) === _) {
          B !== null && (B = B.next = {
            eventTime: Y,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var G = e, q = m;
            switch (_ = t, Y = n, q.tag) {
              case 1:
                if (G = q.payload, typeof G == "function") {
                  L = G.call(Y, L, _);
                  break e;
                }
                L = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = q.payload, _ = typeof G == "function" ? G.call(Y, L, _) : G, _ == null) break e;
                L = Q({}, L, _);
                break e;
              case 2:
                Bn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, _ = a.effects, _ === null ? a.effects = [m] : _.push(m));
        } else Y = { eventTime: Y, lane: _, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, B === null ? (F = B = Y, w = L) : B = B.next = Y, p |= _;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null) break;
          _ = m, m = _.next, _.next = null, a.lastBaseUpdate = _, a.shared.pending = null;
        }
      } while (!0);
      if (B === null && (w = L), a.baseState = w, a.firstBaseUpdate = F, a.lastBaseUpdate = B, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          p |= a.lane, a = a.next;
        while (a !== t);
      } else d === null && (a.shared.lanes = 0);
      ir |= p, e.lanes = p, e.memoizedState = L;
    }
  }
  function Vu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], a = i.callback;
      if (a !== null) {
        if (i.callback = null, i = n, typeof a != "function") throw Error(o(191, a));
        a.call(i);
      }
    }
  }
  var ks = {}, nn = Nn(ks), js = Nn(ks), Cs = Nn(ks);
  function sr(e) {
    if (e === ks) throw Error(o(174));
    return e;
  }
  function Bo(e, t) {
    switch (Be(Cs, t), Be(js, e), Be(nn, ks), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Je(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Je(t, e);
    }
    ze(nn), Be(nn, t);
  }
  function zr() {
    ze(nn), ze(js), ze(Cs);
  }
  function Yu(e) {
    sr(Cs.current);
    var t = sr(nn.current), n = Je(t, e.type);
    t !== n && (Be(js, e), Be(nn, n));
  }
  function Po(e) {
    js.current === e && (ze(nn), ze(js));
  }
  var Re = Nn(0);
  function Pl(e) {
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
  var zo = [];
  function $o() {
    for (var e = 0; e < zo.length; e++) zo[e]._workInProgressVersionPrimary = null;
    zo.length = 0;
  }
  var zl = se.ReactCurrentDispatcher, Lo = se.ReactCurrentBatchConfig, lr = 0, Oe = null, et = null, ot = null, $l = !1, Es = !1, Ss = 0, hp = 0;
  function xt() {
    throw Error(o(321));
  }
  function To(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Xt(e[n], t[n])) return !1;
    return !0;
  }
  function Ro(e, t, n, i, a, d) {
    if (lr = d, Oe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zl.current = e === null || e.memoizedState === null ? gp : mp, e = n(i, a), Es) {
      d = 0;
      do {
        if (Es = !1, Ss = 0, 25 <= d) throw Error(o(301));
        d += 1, ot = et = null, t.updateQueue = null, zl.current = yp, e = n(i, a);
      } while (Es);
    }
    if (zl.current = Rl, t = et !== null && et.next !== null, lr = 0, ot = et = Oe = null, $l = !1, t) throw Error(o(300));
    return e;
  }
  function Oo() {
    var e = Ss !== 0;
    return Ss = 0, e;
  }
  function rn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return ot === null ? Oe.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function It() {
    if (et === null) {
      var e = Oe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = et.next;
    var t = ot === null ? Oe.memoizedState : ot.next;
    if (t !== null) ot = t, et = e;
    else {
      if (e === null) throw Error(o(310));
      et = e, e = { memoizedState: et.memoizedState, baseState: et.baseState, baseQueue: et.baseQueue, queue: et.queue, next: null }, ot === null ? Oe.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function As(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Io(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = et, a = i.baseQueue, d = n.pending;
    if (d !== null) {
      if (a !== null) {
        var p = a.next;
        a.next = d.next, d.next = p;
      }
      i.baseQueue = a = d, n.pending = null;
    }
    if (a !== null) {
      d = a.next, i = i.baseState;
      var m = p = null, w = null, F = d;
      do {
        var B = F.lane;
        if ((lr & B) === B) w !== null && (w = w.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), i = F.hasEagerState ? F.eagerState : e(i, F.action);
        else {
          var L = {
            lane: B,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          w === null ? (m = w = L, p = i) : w = w.next = L, Oe.lanes |= B, ir |= B;
        }
        F = F.next;
      } while (F !== null && F !== d);
      w === null ? p = i : w.next = m, Xt(i, t.memoizedState) || (Et = !0), t.memoizedState = i, t.baseState = p, t.baseQueue = w, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        d = a.lane, Oe.lanes |= d, ir |= d, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Uo(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, a = n.pending, d = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = a = a.next;
      do
        d = e(d, p.action), p = p.next;
      while (p !== a);
      Xt(d, t.memoizedState) || (Et = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, i];
  }
  function Qu() {
  }
  function Xu(e, t) {
    var n = Oe, i = It(), a = t(), d = !Xt(i.memoizedState, a);
    if (d && (i.memoizedState = a, Et = !0), i = i.queue, Ho(Zu.bind(null, n, i, e), [e]), i.getSnapshot !== t || d || ot !== null && ot.memoizedState.tag & 1) {
      if (n.flags |= 2048, bs(9, Gu.bind(null, n, i, a, t), void 0, null), at === null) throw Error(o(349));
      (lr & 30) !== 0 || Ku(n, t, a);
    }
    return a;
  }
  function Ku(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Oe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Oe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Gu(e, t, n, i) {
    t.value = n, t.getSnapshot = i, qu(t) && Ju(e);
  }
  function Zu(e, t, n) {
    return n(function() {
      qu(t) && Ju(e);
    });
  }
  function qu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Xt(e, n);
    } catch {
      return !0;
    }
  }
  function Ju(e) {
    var t = fn(e, 1);
    t !== null && Jt(t, e, 1, -1);
  }
  function ed(e) {
    var t = rn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: As, lastRenderedState: e }, t.queue = e, e = e.dispatch = xp.bind(null, Oe, e), [t.memoizedState, e];
  }
  function bs(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = Oe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Oe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function td() {
    return It().memoizedState;
  }
  function Ll(e, t, n, i) {
    var a = rn();
    Oe.flags |= e, a.memoizedState = bs(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Tl(e, t, n, i) {
    var a = It();
    i = i === void 0 ? null : i;
    var d = void 0;
    if (et !== null) {
      var p = et.memoizedState;
      if (d = p.destroy, i !== null && To(i, p.deps)) {
        a.memoizedState = bs(t, n, d, i);
        return;
      }
    }
    Oe.flags |= e, a.memoizedState = bs(1 | t, n, d, i);
  }
  function nd(e, t) {
    return Ll(8390656, 8, e, t);
  }
  function Ho(e, t) {
    return Tl(2048, 8, e, t);
  }
  function rd(e, t) {
    return Tl(4, 2, e, t);
  }
  function sd(e, t) {
    return Tl(4, 4, e, t);
  }
  function ld(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function id(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Tl(4, 4, ld.bind(null, t, e), n);
  }
  function Vo() {
  }
  function od(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && To(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function ad(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && To(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function cd(e, t, n) {
    return (lr & 21) === 0 ? (e.baseState && (e.baseState = !1, Et = !0), e.memoizedState = n) : (Xt(n, t) || (n = Tc(), Oe.lanes |= n, ir |= n, e.baseState = !0), t);
  }
  function fp(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Lo.transition;
    Lo.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Lo.transition = i;
    }
  }
  function ud() {
    return It().memoizedState;
  }
  function pp(e, t, n) {
    var i = Tn(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, dd(e)) hd(t, n);
    else if (n = Iu(e, t, n, i), n !== null) {
      var a = vt();
      Jt(n, e, i, a), fd(n, t, i);
    }
  }
  function xp(e, t, n) {
    var i = Tn(e), a = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (dd(e)) hd(t, a);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var p = t.lastRenderedState, m = d(p, n);
        if (a.hasEagerState = !0, a.eagerState = m, Xt(m, p)) {
          var w = t.interleaved;
          w === null ? (a.next = a, Mo(t)) : (a.next = w.next, w.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = Iu(e, t, a, i), n !== null && (a = vt(), Jt(n, e, i, a), fd(n, t, i));
    }
  }
  function dd(e) {
    var t = e.alternate;
    return e === Oe || t !== null && t === Oe;
  }
  function hd(e, t) {
    Es = $l = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function fd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Yi(e, n);
    }
  }
  var Rl = { readContext: Ot, useCallback: xt, useContext: xt, useEffect: xt, useImperativeHandle: xt, useInsertionEffect: xt, useLayoutEffect: xt, useMemo: xt, useReducer: xt, useRef: xt, useState: xt, useDebugValue: xt, useDeferredValue: xt, useTransition: xt, useMutableSource: xt, useSyncExternalStore: xt, useId: xt, unstable_isNewReconciler: !1 }, gp = { readContext: Ot, useCallback: function(e, t) {
    return rn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Ot, useEffect: nd, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ll(
      4194308,
      4,
      ld.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Ll(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ll(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = rn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = rn();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = pp.bind(null, Oe, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = rn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: ed, useDebugValue: Vo, useDeferredValue: function(e) {
    return rn().memoizedState = e;
  }, useTransition: function() {
    var e = ed(!1), t = e[0];
    return e = fp.bind(null, e[1]), rn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = Oe, a = rn();
    if ($e) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), at === null) throw Error(o(349));
      (lr & 30) !== 0 || Ku(i, t, n);
    }
    a.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return a.queue = d, nd(Zu.bind(
      null,
      i,
      d,
      e
    ), [e]), i.flags |= 2048, bs(9, Gu.bind(null, i, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = rn(), t = at.identifierPrefix;
    if ($e) {
      var n = hn, i = dn;
      n = (i & ~(1 << 32 - Qt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ss++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = hp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, mp = {
    readContext: Ot,
    useCallback: od,
    useContext: Ot,
    useEffect: Ho,
    useImperativeHandle: id,
    useInsertionEffect: rd,
    useLayoutEffect: sd,
    useMemo: ad,
    useReducer: Io,
    useRef: td,
    useState: function() {
      return Io(As);
    },
    useDebugValue: Vo,
    useDeferredValue: function(e) {
      var t = It();
      return cd(t, et.memoizedState, e);
    },
    useTransition: function() {
      var e = Io(As)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Qu,
    useSyncExternalStore: Xu,
    useId: ud,
    unstable_isNewReconciler: !1
  }, yp = { readContext: Ot, useCallback: od, useContext: Ot, useEffect: Ho, useImperativeHandle: id, useInsertionEffect: rd, useLayoutEffect: sd, useMemo: ad, useReducer: Uo, useRef: td, useState: function() {
    return Uo(As);
  }, useDebugValue: Vo, useDeferredValue: function(e) {
    var t = It();
    return et === null ? t.memoizedState = e : cd(t, et.memoizedState, e);
  }, useTransition: function() {
    var e = Uo(As)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Qu, useSyncExternalStore: Xu, useId: ud, unstable_isNewReconciler: !1 };
  function Gt(e, t) {
    if (e && e.defaultProps) {
      t = Q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Yo(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : Q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ol = { isMounted: function(e) {
    return (e = e._reactInternals) ? qn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = vt(), a = Tn(e), d = pn(i, a);
    d.payload = t, n != null && (d.callback = n), t = Pn(e, d, a), t !== null && (Jt(t, e, a, i), _l(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = vt(), a = Tn(e), d = pn(i, a);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = Pn(e, d, a), t !== null && (Jt(t, e, a, i), _l(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = vt(), i = Tn(e), a = pn(n, i);
    a.tag = 2, t != null && (a.callback = t), t = Pn(e, a, i), t !== null && (Jt(t, e, i, n), _l(t, e, i));
  } };
  function pd(e, t, n, i, a, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, d, p) : t.prototype && t.prototype.isPureReactComponent ? !fs(n, i) || !fs(a, d) : !0;
  }
  function xd(e, t, n) {
    var i = !1, a = Mn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = Ot(d) : (a = Ct(t) ? er : pt.current, i = t.contextTypes, d = (i = i != null) ? Fr(e, a) : Mn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ol, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function gd(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Ol.enqueueReplaceState(t, t.state, null);
  }
  function Qo(e, t, n, i) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, _o(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? a.context = Ot(d) : (d = Ct(t) ? er : pt.current, a.context = Fr(e, d)), a.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Yo(e, t, d, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Ol.enqueueReplaceState(a, a.state, null), Bl(e, n, a, i), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function $r(e, t) {
    try {
      var n = "", i = t;
      do
        n += we(i), i = i.return;
      while (i);
      var a = n;
    } catch (d) {
      a = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Xo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ko(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var vp = typeof WeakMap == "function" ? WeakMap : Map;
  function md(e, t, n) {
    n = pn(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      Xl || (Xl = !0, ua = i), Ko(e, t);
    }, n;
  }
  function yd(e, t, n) {
    n = pn(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var a = t.value;
      n.payload = function() {
        return i(a);
      }, n.callback = function() {
        Ko(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (n.callback = function() {
      Ko(e, t), typeof i != "function" && ($n === null ? $n = /* @__PURE__ */ new Set([this]) : $n.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function vd(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new vp();
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(n) || (a.add(n), e = _p.bind(null, e, t, n), t.then(e, e));
  }
  function wd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function kd(e, t, n, i, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = pn(-1, 1), t.tag = 2, Pn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var wp = se.ReactCurrentOwner, Et = !1;
  function yt(e, t, n, i) {
    t.child = e === null ? Ou(t, null, n, i) : _r(t, e.child, n, i);
  }
  function jd(e, t, n, i, a) {
    n = n.render;
    var d = t.ref;
    return Pr(t, a), i = Ro(e, t, n, i, d, a), n = Oo(), e !== null && !Et ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, xn(e, t, a)) : ($e && n && Co(t), t.flags |= 1, yt(e, t, i, a), t.child);
  }
  function Cd(e, t, n, i, a) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !ma(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, Ed(e, t, d, i, a)) : (e = ei(n.type, null, i, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & a) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fs, n(p, i) && e.ref === t.ref) return xn(e, t, a);
    }
    return t.flags |= 1, e = On(d, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ed(e, t, n, i, a) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (fs(d, i) && e.ref === t.ref) if (Et = !1, t.pendingProps = i = d, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Et = !0);
      else return t.lanes = e.lanes, xn(e, t, a);
    }
    return Go(e, t, n, i, a);
  }
  function Sd(e, t, n) {
    var i = t.pendingProps, a = i.children, d = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Be(Tr, zt), zt |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Be(Tr, zt), zt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = d !== null ? d.baseLanes : n, Be(Tr, zt), zt |= i;
    }
    else d !== null ? (i = d.baseLanes | n, t.memoizedState = null) : i = n, Be(Tr, zt), zt |= i;
    return yt(e, t, a, n), t.child;
  }
  function Ad(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Go(e, t, n, i, a) {
    var d = Ct(n) ? er : pt.current;
    return d = Fr(t, d), Pr(t, a), n = Ro(e, t, n, i, d, a), i = Oo(), e !== null && !Et ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, xn(e, t, a)) : ($e && i && Co(t), t.flags |= 1, yt(e, t, n, a), t.child);
  }
  function bd(e, t, n, i, a) {
    if (Ct(n)) {
      var d = !0;
      Sl(t);
    } else d = !1;
    if (Pr(t, a), t.stateNode === null) Ul(e, t), xd(t, n, i), Qo(t, n, i, a), i = !0;
    else if (e === null) {
      var p = t.stateNode, m = t.memoizedProps;
      p.props = m;
      var w = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = Ot(F) : (F = Ct(n) ? er : pt.current, F = Fr(t, F));
      var B = n.getDerivedStateFromProps, L = typeof B == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      L || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== i || w !== F) && gd(t, p, i, F), Bn = !1;
      var _ = t.memoizedState;
      p.state = _, Bl(t, i, p, a), w = t.memoizedState, m !== i || _ !== w || jt.current || Bn ? (typeof B == "function" && (Yo(t, n, B, i), w = t.memoizedState), (m = Bn || pd(t, n, m, i, _, w, F)) ? (L || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = w), p.props = i, p.state = w, p.context = F, i = m) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      p = t.stateNode, Uu(e, t), m = t.memoizedProps, F = t.type === t.elementType ? m : Gt(t.type, m), p.props = F, L = t.pendingProps, _ = p.context, w = n.contextType, typeof w == "object" && w !== null ? w = Ot(w) : (w = Ct(n) ? er : pt.current, w = Fr(t, w));
      var Y = n.getDerivedStateFromProps;
      (B = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== L || _ !== w) && gd(t, p, i, w), Bn = !1, _ = t.memoizedState, p.state = _, Bl(t, i, p, a);
      var G = t.memoizedState;
      m !== L || _ !== G || jt.current || Bn ? (typeof Y == "function" && (Yo(t, n, Y, i), G = t.memoizedState), (F = Bn || pd(t, n, F, i, _, G, w) || !1) ? (B || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(i, G, w), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(i, G, w)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = G), p.props = i, p.state = G, p.context = w, i = F) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Zo(e, t, n, i, d, a);
  }
  function Zo(e, t, n, i, a, d) {
    Ad(e, t);
    var p = (t.flags & 128) !== 0;
    if (!i && !p) return a && Mu(t, n, !1), xn(e, t, d);
    i = t.stateNode, wp.current = t;
    var m = p && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && p ? (t.child = _r(t, e.child, null, d), t.child = _r(t, null, m, d)) : yt(e, t, m, d), t.memoizedState = i.state, a && Mu(t, n, !0), t.child;
  }
  function Dd(e) {
    var t = e.stateNode;
    t.pendingContext ? Wu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Wu(e, t.context, !1), Bo(e, t.containerInfo);
  }
  function Fd(e, t, n, i, a) {
    return Mr(), bo(a), t.flags |= 256, yt(e, t, n, i), t.child;
  }
  var qo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Wd(e, t, n) {
    var i = t.pendingProps, a = Re.current, d = !1, p = (t.flags & 128) !== 0, m;
    if ((m = p) || (m = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), m ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Be(Re, a & 1), e === null)
      return Ao(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = i.children, e = i.fallback, d ? (i = t.mode, d = t.child, p = { mode: "hidden", children: p }, (i & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = ti(p, i, 0, null), e = ur(e, i, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = Jo(n), t.memoizedState = qo, e) : ea(t, p));
    if (a = e.memoizedState, a !== null && (m = a.dehydrated, m !== null)) return kp(e, t, p, i, m, a, n);
    if (d) {
      d = i.fallback, p = t.mode, a = e.child, m = a.sibling;
      var w = { mode: "hidden", children: i.children };
      return (p & 1) === 0 && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = w, t.deletions = null) : (i = On(a, w), i.subtreeFlags = a.subtreeFlags & 14680064), m !== null ? d = On(m, d) : (d = ur(d, p, n, null), d.flags |= 2), d.return = t, i.return = t, i.sibling = d, t.child = i, i = d, d = t.child, p = e.child.memoizedState, p = p === null ? Jo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = qo, i;
    }
    return d = e.child, e = d.sibling, i = On(d, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function ea(e, t) {
    return t = ti({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Il(e, t, n, i) {
    return i !== null && bo(i), _r(t, e.child, null, n), e = ea(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function kp(e, t, n, i, a, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Xo(Error(o(422))), Il(e, t, p, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = i.fallback, a = t.mode, i = ti({ mode: "visible", children: i.children }, a, 0, null), d = ur(d, a, p, null), d.flags |= 2, i.return = t, d.return = t, i.sibling = d, t.child = i, (t.mode & 1) !== 0 && _r(t, e.child, null, p), t.child.memoizedState = Jo(p), t.memoizedState = qo, d);
    if ((t.mode & 1) === 0) return Il(e, t, p, null);
    if (a.data === "$!") {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var m = i.dgst;
      return i = m, d = Error(o(419)), i = Xo(d, i, void 0), Il(e, t, p, i);
    }
    if (m = (p & e.childLanes) !== 0, Et || m) {
      if (i = at, i !== null) {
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
        a = (a & (i.suspendedLanes | p)) !== 0 ? 0 : a, a !== 0 && a !== d.retryLane && (d.retryLane = a, fn(e, a), Jt(i, e, a, -1));
      }
      return ga(), i = Xo(Error(o(421))), Il(e, t, p, i);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bp.bind(null, e), a._reactRetry = t, null) : (e = d.treeContext, Pt = Wn(a.nextSibling), Bt = t, $e = !0, Kt = null, e !== null && (Tt[Rt++] = dn, Tt[Rt++] = hn, Tt[Rt++] = tr, dn = e.id, hn = e.overflow, tr = t), t = ea(t, i.children), t.flags |= 4096, t);
  }
  function Nd(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), No(e.return, t, n);
  }
  function ta(e, t, n, i, a) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: a } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = i, d.tail = n, d.tailMode = a);
  }
  function Md(e, t, n) {
    var i = t.pendingProps, a = i.revealOrder, d = i.tail;
    if (yt(e, t, i.children, n), i = Re.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Nd(e, n, t);
        else if (e.tag === 19) Nd(e, n, t);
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
    if (Be(Re, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Pl(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), ta(t, !1, a, n, d);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Pl(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        ta(t, !0, n, null, d);
        break;
      case "together":
        ta(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ul(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function xn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ir |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = On(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = On(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function jp(e, t, n) {
    switch (t.tag) {
      case 3:
        Dd(t), Mr();
        break;
      case 5:
        Yu(t);
        break;
      case 1:
        Ct(t.type) && Sl(t);
        break;
      case 4:
        Bo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, a = t.memoizedProps.value;
        Be(Nl, i._currentValue), i._currentValue = a;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (Be(Re, Re.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Wd(e, t, n) : (Be(Re, Re.current & 1), e = xn(e, t, n), e !== null ? e.sibling : null);
        Be(Re, Re.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return Md(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Be(Re, Re.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Sd(e, t, n);
    }
    return xn(e, t, n);
  }
  var _d, na, Bd, Pd;
  _d = function(e, t) {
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
  }, na = function() {
  }, Bd = function(e, t, n, i) {
    var a = e.memoizedProps;
    if (a !== i) {
      e = t.stateNode, sr(nn.current);
      var d = null;
      switch (n) {
        case "input":
          a = $(e, a), i = $(e, i), d = [];
          break;
        case "select":
          a = Q({}, a, { value: void 0 }), i = Q({}, i, { value: void 0 }), d = [];
          break;
        case "textarea":
          a = _e(e, a), i = _e(e, i), d = [];
          break;
        default:
          typeof a.onClick != "function" && typeof i.onClick == "function" && (e.onclick = jl);
      }
      Pi(n, i);
      var p;
      n = null;
      for (F in a) if (!i.hasOwnProperty(F) && a.hasOwnProperty(F) && a[F] != null) if (F === "style") {
        var m = a[F];
        for (p in m) m.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (u.hasOwnProperty(F) ? d || (d = []) : (d = d || []).push(F, null));
      for (F in i) {
        var w = i[F];
        if (m = a != null ? a[F] : void 0, i.hasOwnProperty(F) && w !== m && (w != null || m != null)) if (F === "style") if (m) {
          for (p in m) !m.hasOwnProperty(p) || w && w.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in w) w.hasOwnProperty(p) && m[p] !== w[p] && (n || (n = {}), n[p] = w[p]);
        } else n || (d || (d = []), d.push(
          F,
          n
        )), n = w;
        else F === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, m = m ? m.__html : void 0, w != null && m !== w && (d = d || []).push(F, w)) : F === "children" ? typeof w != "string" && typeof w != "number" || (d = d || []).push(F, "" + w) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (u.hasOwnProperty(F) ? (w != null && F === "onScroll" && Pe("scroll", e), d || m === w || (d = [])) : (d = d || []).push(F, w));
      }
      n && (d = d || []).push("style", n);
      var F = d;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, Pd = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function Ds(e, t) {
    if (!$e) switch (e.tailMode) {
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
  function gt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags & 14680064, i |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags, i |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Cp(e, t, n) {
    var i = t.pendingProps;
    switch (Eo(t), t.tag) {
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
        return gt(t), null;
      case 1:
        return Ct(t.type) && El(), gt(t), null;
      case 3:
        return i = t.stateNode, zr(), ze(jt), ze(pt), $o(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Fl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Kt !== null && (fa(Kt), Kt = null))), na(e, t), gt(t), null;
      case 5:
        Po(t);
        var a = sr(Cs.current);
        if (n = t.type, e !== null && t.stateNode != null) Bd(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return gt(t), null;
          }
          if (e = sr(nn.current), Fl(t)) {
            i = t.stateNode, n = t.type;
            var d = t.memoizedProps;
            switch (i[tn] = t, i[ys] = d, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Pe("cancel", i), Pe("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                Pe("load", i);
                break;
              case "video":
              case "audio":
                for (a = 0; a < xs.length; a++) Pe(xs[a], i);
                break;
              case "source":
                Pe("error", i);
                break;
              case "img":
              case "image":
              case "link":
                Pe(
                  "error",
                  i
                ), Pe("load", i);
                break;
              case "details":
                Pe("toggle", i);
                break;
              case "input":
                T(i, d), Pe("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!d.multiple }, Pe("invalid", i);
                break;
              case "textarea":
                qe(i, d), Pe("invalid", i);
            }
            Pi(n, d), a = null;
            for (var p in d) if (d.hasOwnProperty(p)) {
              var m = d[p];
              p === "children" ? typeof m == "string" ? i.textContent !== m && (d.suppressHydrationWarning !== !0 && kl(i.textContent, m, e), a = ["children", m]) : typeof m == "number" && i.textContent !== "" + m && (d.suppressHydrationWarning !== !0 && kl(
                i.textContent,
                m,
                e
              ), a = ["children", "" + m]) : u.hasOwnProperty(p) && m != null && p === "onScroll" && Pe("scroll", i);
            }
            switch (n) {
              case "input":
                Gn(i), ne(i, d, !0);
                break;
              case "textarea":
                Gn(i), me(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (i.onclick = jl);
            }
            i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            p = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Me(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = p.createElement(n, { is: i.is }) : (e = p.createElement(n), n === "select" && (p = e, i.multiple ? p.multiple = !0 : i.size && (p.size = i.size))) : e = p.createElementNS(e, n), e[tn] = t, e[ys] = i, _d(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = zi(n, i), n) {
                case "dialog":
                  Pe("cancel", e), Pe("close", e), a = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Pe("load", e), a = i;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < xs.length; a++) Pe(xs[a], e);
                  a = i;
                  break;
                case "source":
                  Pe("error", e), a = i;
                  break;
                case "img":
                case "image":
                case "link":
                  Pe(
                    "error",
                    e
                  ), Pe("load", e), a = i;
                  break;
                case "details":
                  Pe("toggle", e), a = i;
                  break;
                case "input":
                  T(e, i), a = $(e, i), Pe("invalid", e);
                  break;
                case "option":
                  a = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, a = Q({}, i, { value: void 0 }), Pe("invalid", e);
                  break;
                case "textarea":
                  qe(e, i), a = _e(e, i), Pe("invalid", e);
                  break;
                default:
                  a = i;
              }
              Pi(n, a), m = a;
              for (d in m) if (m.hasOwnProperty(d)) {
                var w = m[d];
                d === "style" ? Ec(e, w) : d === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, w != null && Mt(e, w)) : d === "children" ? typeof w == "string" ? (n !== "textarea" || w !== "") && ft(e, w) : typeof w == "number" && ft(e, "" + w) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (u.hasOwnProperty(d) ? w != null && d === "onScroll" && Pe("scroll", e) : w != null && he(e, d, w, p));
              }
              switch (n) {
                case "input":
                  Gn(e), ne(e, i, !1);
                  break;
                case "textarea":
                  Gn(e), me(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + be(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, d = i.value, d != null ? ge(e, !!i.multiple, d, !1) : i.defaultValue != null && ge(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = jl);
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
        return gt(t), null;
      case 6:
        if (e && t.stateNode != null) Pd(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = sr(Cs.current), sr(nn.current), Fl(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[tn] = t, (d = i.nodeValue !== n) && (e = Bt, e !== null)) switch (e.tag) {
              case 3:
                kl(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && kl(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[tn] = t, t.stateNode = i;
        }
        return gt(t), null;
      case 13:
        if (ze(Re), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if ($e && Pt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Lu(), Mr(), t.flags |= 98560, d = !1;
          else if (d = Fl(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[tn] = t;
            } else Mr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gt(t), d = !1;
          } else Kt !== null && (fa(Kt), Kt = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Re.current & 1) !== 0 ? tt === 0 && (tt = 3) : ga())), t.updateQueue !== null && (t.flags |= 4), gt(t), null);
      case 4:
        return zr(), na(e, t), e === null && gs(t.stateNode.containerInfo), gt(t), null;
      case 10:
        return Wo(t.type._context), gt(t), null;
      case 17:
        return Ct(t.type) && El(), gt(t), null;
      case 19:
        if (ze(Re), d = t.memoizedState, d === null) return gt(t), null;
        if (i = (t.flags & 128) !== 0, p = d.rendering, p === null) if (i) Ds(d, !1);
        else {
          if (tt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Pl(e), p !== null) {
              for (t.flags |= 128, Ds(d, !1), i = p.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) d = n, e = i, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Be(Re, Re.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && Qe() > Rr && (t.flags |= 128, i = !0, Ds(d, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Pl(p), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ds(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !$e) return gt(t), null;
          } else 2 * Qe() - d.renderingStartTime > Rr && n !== 1073741824 && (t.flags |= 128, i = !0, Ds(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = Qe(), t.sibling = null, n = Re.current, Be(Re, i ? n & 1 | 2 : n & 1), t) : (gt(t), null);
      case 22:
      case 23:
        return xa(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (zt & 1073741824) !== 0 && (gt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : gt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Ep(e, t) {
    switch (Eo(t), t.tag) {
      case 1:
        return Ct(t.type) && El(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return zr(), ze(jt), ze(pt), $o(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Po(t), null;
      case 13:
        if (ze(Re), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Mr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ze(Re), null;
      case 4:
        return zr(), null;
      case 10:
        return Wo(t.type._context), null;
      case 22:
      case 23:
        return xa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Hl = !1, mt = !1, Sp = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Lr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Ue(e, t, i);
    }
    else n.current = null;
  }
  function ra(e, t, n) {
    try {
      n();
    } catch (i) {
      Ue(e, t, i);
    }
  }
  var zd = !1;
  function Ap(e, t) {
    if (xo = ul, e = pu(), io(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset, d = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, d.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, m = -1, w = -1, F = 0, B = 0, L = e, _ = null;
          t: for (; ; ) {
            for (var Y; L !== n || a !== 0 && L.nodeType !== 3 || (m = p + a), L !== d || i !== 0 && L.nodeType !== 3 || (w = p + i), L.nodeType === 3 && (p += L.nodeValue.length), (Y = L.firstChild) !== null; )
              _ = L, L = Y;
            for (; ; ) {
              if (L === e) break t;
              if (_ === n && ++F === a && (m = p), _ === d && ++B === i && (w = p), (Y = L.nextSibling) !== null) break;
              L = _, _ = L.parentNode;
            }
            L = Y;
          }
          n = m === -1 || w === -1 ? null : { start: m, end: w };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (go = { focusedElem: e, selectionRange: n }, ul = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var G = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (G !== null) {
              var q = G.memoizedProps, Xe = G.memoizedState, A = t.stateNode, k = A.getSnapshotBeforeUpdate(t.elementType === t.type ? q : Gt(t.type, q), Xe);
              A.__reactInternalSnapshotBeforeUpdate = k;
            }
            break;
          case 3:
            var D = t.stateNode.containerInfo;
            D.nodeType === 1 ? D.textContent = "" : D.nodeType === 9 && D.documentElement && D.removeChild(D.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (R) {
        Ue(t, t.return, R);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return G = zd, zd = !1, G;
  }
  function Fs(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & e) === e) {
          var d = a.destroy;
          a.destroy = void 0, d !== void 0 && ra(t, n, d);
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function Vl(e, t) {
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
  function sa(e) {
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
  function $d(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, $d(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[tn], delete t[ys], delete t[wo], delete t[ap], delete t[cp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Ld(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Td(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ld(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function la(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = jl));
    else if (i !== 4 && (e = e.child, e !== null)) for (la(e, t, n), e = e.sibling; e !== null; ) la(e, t, n), e = e.sibling;
  }
  function ia(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (ia(e, t, n), e = e.sibling; e !== null; ) ia(e, t, n), e = e.sibling;
  }
  var dt = null, Zt = !1;
  function zn(e, t, n) {
    for (n = n.child; n !== null; ) Rd(e, t, n), n = n.sibling;
  }
  function Rd(e, t, n) {
    if (en && typeof en.onCommitFiberUnmount == "function") try {
      en.onCommitFiberUnmount(sl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || Lr(n, t);
      case 6:
        var i = dt, a = Zt;
        dt = null, zn(e, t, n), dt = i, Zt = a, dt !== null && (Zt ? (e = dt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : dt.removeChild(n.stateNode));
        break;
      case 18:
        dt !== null && (Zt ? (e = dt, n = n.stateNode, e.nodeType === 8 ? vo(e.parentNode, n) : e.nodeType === 1 && vo(e, n), os(e)) : vo(dt, n.stateNode));
        break;
      case 4:
        i = dt, a = Zt, dt = n.stateNode.containerInfo, Zt = !0, zn(e, t, n), dt = i, Zt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          a = i = i.next;
          do {
            var d = a, p = d.destroy;
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && ra(n, t, p), a = a.next;
          } while (a !== i);
        }
        zn(e, t, n);
        break;
      case 1:
        if (!mt && (Lr(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (m) {
          Ue(n, t, m);
        }
        zn(e, t, n);
        break;
      case 21:
        zn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (i = mt) || n.memoizedState !== null, zn(e, t, n), mt = i) : zn(e, t, n);
        break;
      default:
        zn(e, t, n);
    }
  }
  function Od(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Sp()), t.forEach(function(i) {
        var a = Pp.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(a, a));
      });
    }
  }
  function qt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var a = n[i];
      try {
        var d = e, p = t, m = p;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              dt = m.stateNode, Zt = !1;
              break e;
            case 3:
              dt = m.stateNode.containerInfo, Zt = !0;
              break e;
            case 4:
              dt = m.stateNode.containerInfo, Zt = !0;
              break e;
          }
          m = m.return;
        }
        if (dt === null) throw Error(o(160));
        Rd(d, p, a), dt = null, Zt = !1;
        var w = a.alternate;
        w !== null && (w.return = null), a.return = null;
      } catch (F) {
        Ue(a, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Id(t, e), t = t.sibling;
  }
  function Id(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (qt(t, e), sn(e), i & 4) {
          try {
            Fs(3, e, e.return), Vl(3, e);
          } catch (q) {
            Ue(e, e.return, q);
          }
          try {
            Fs(5, e, e.return);
          } catch (q) {
            Ue(e, e.return, q);
          }
        }
        break;
      case 1:
        qt(t, e), sn(e), i & 512 && n !== null && Lr(n, n.return);
        break;
      case 5:
        if (qt(t, e), sn(e), i & 512 && n !== null && Lr(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            ft(a, "");
          } catch (q) {
            Ue(e, e.return, q);
          }
        }
        if (i & 4 && (a = e.stateNode, a != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, m = e.type, w = e.updateQueue;
          if (e.updateQueue = null, w !== null) try {
            m === "input" && d.type === "radio" && d.name != null && re(a, d), zi(m, p);
            var F = zi(m, d);
            for (p = 0; p < w.length; p += 2) {
              var B = w[p], L = w[p + 1];
              B === "style" ? Ec(a, L) : B === "dangerouslySetInnerHTML" ? Mt(a, L) : B === "children" ? ft(a, L) : he(a, B, L, F);
            }
            switch (m) {
              case "input":
                oe(a, d);
                break;
              case "textarea":
                je(a, d);
                break;
              case "select":
                var _ = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!d.multiple;
                var Y = d.value;
                Y != null ? ge(a, !!d.multiple, Y, !1) : _ !== !!d.multiple && (d.defaultValue != null ? ge(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : ge(a, !!d.multiple, d.multiple ? [] : "", !1));
            }
            a[ys] = d;
          } catch (q) {
            Ue(e, e.return, q);
          }
        }
        break;
      case 6:
        if (qt(t, e), sn(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, d = e.memoizedProps;
          try {
            a.nodeValue = d;
          } catch (q) {
            Ue(e, e.return, q);
          }
        }
        break;
      case 3:
        if (qt(t, e), sn(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          os(t.containerInfo);
        } catch (q) {
          Ue(e, e.return, q);
        }
        break;
      case 4:
        qt(t, e), sn(e);
        break;
      case 13:
        qt(t, e), sn(e), a = e.child, a.flags & 8192 && (d = a.memoizedState !== null, a.stateNode.isHidden = d, !d || a.alternate !== null && a.alternate.memoizedState !== null || (ca = Qe())), i & 4 && Od(e);
        break;
      case 22:
        if (B = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (F = mt) || B, qt(t, e), mt = F) : qt(t, e), sn(e), i & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !B && (e.mode & 1) !== 0) for (K = e, B = e.child; B !== null; ) {
            for (L = K = B; K !== null; ) {
              switch (_ = K, Y = _.child, _.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fs(4, _, _.return);
                  break;
                case 1:
                  Lr(_, _.return);
                  var G = _.stateNode;
                  if (typeof G.componentWillUnmount == "function") {
                    i = _, n = _.return;
                    try {
                      t = i, G.props = t.memoizedProps, G.state = t.memoizedState, G.componentWillUnmount();
                    } catch (q) {
                      Ue(i, n, q);
                    }
                  }
                  break;
                case 5:
                  Lr(_, _.return);
                  break;
                case 22:
                  if (_.memoizedState !== null) {
                    Vd(L);
                    continue;
                  }
              }
              Y !== null ? (Y.return = _, K = Y) : Vd(L);
            }
            B = B.sibling;
          }
          e: for (B = null, L = e; ; ) {
            if (L.tag === 5) {
              if (B === null) {
                B = L;
                try {
                  a = L.stateNode, F ? (d = a.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (m = L.stateNode, w = L.memoizedProps.style, p = w != null && w.hasOwnProperty("display") ? w.display : null, m.style.display = Cc("display", p));
                } catch (q) {
                  Ue(e, e.return, q);
                }
              }
            } else if (L.tag === 6) {
              if (B === null) try {
                L.stateNode.nodeValue = F ? "" : L.memoizedProps;
              } catch (q) {
                Ue(e, e.return, q);
              }
            } else if ((L.tag !== 22 && L.tag !== 23 || L.memoizedState === null || L === e) && L.child !== null) {
              L.child.return = L, L = L.child;
              continue;
            }
            if (L === e) break e;
            for (; L.sibling === null; ) {
              if (L.return === null || L.return === e) break e;
              B === L && (B = null), L = L.return;
            }
            B === L && (B = null), L.sibling.return = L.return, L = L.sibling;
          }
        }
        break;
      case 19:
        qt(t, e), sn(e), i & 4 && Od(e);
        break;
      case 21:
        break;
      default:
        qt(
          t,
          e
        ), sn(e);
    }
  }
  function sn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Ld(n)) {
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
            i.flags & 32 && (ft(a, ""), i.flags &= -33);
            var d = Td(e);
            ia(e, d, a);
            break;
          case 3:
          case 4:
            var p = i.stateNode.containerInfo, m = Td(e);
            la(e, m, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (w) {
        Ue(e, e.return, w);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function bp(e, t, n) {
    K = e, Ud(e);
  }
  function Ud(e, t, n) {
    for (var i = (e.mode & 1) !== 0; K !== null; ) {
      var a = K, d = a.child;
      if (a.tag === 22 && i) {
        var p = a.memoizedState !== null || Hl;
        if (!p) {
          var m = a.alternate, w = m !== null && m.memoizedState !== null || mt;
          m = Hl;
          var F = mt;
          if (Hl = p, (mt = w) && !F) for (K = a; K !== null; ) p = K, w = p.child, p.tag === 22 && p.memoizedState !== null ? Yd(a) : w !== null ? (w.return = p, K = w) : Yd(a);
          for (; d !== null; ) K = d, Ud(d), d = d.sibling;
          K = a, Hl = m, mt = F;
        }
        Hd(e);
      } else (a.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = a, K = d) : Hd(e);
    }
  }
  function Hd(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || Vl(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) i.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : Gt(t.type, n.memoizedProps);
                i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && Vu(t, d, i);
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
                Vu(t, p, n);
              }
              break;
            case 5:
              var m = t.stateNode;
              if (n === null && t.flags & 4) {
                n = m;
                var w = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    w.autoFocus && n.focus();
                    break;
                  case "img":
                    w.src && (n.src = w.src);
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
                  var B = F.memoizedState;
                  if (B !== null) {
                    var L = B.dehydrated;
                    L !== null && os(L);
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
          mt || t.flags & 512 && sa(t);
        } catch (_) {
          Ue(t, t.return, _);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Vd(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Yd(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Vl(4, t);
            } catch (w) {
              Ue(t, n, w);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var a = t.return;
              try {
                i.componentDidMount();
              } catch (w) {
                Ue(t, a, w);
              }
            }
            var d = t.return;
            try {
              sa(t);
            } catch (w) {
              Ue(t, d, w);
            }
            break;
          case 5:
            var p = t.return;
            try {
              sa(t);
            } catch (w) {
              Ue(t, p, w);
            }
        }
      } catch (w) {
        Ue(t, t.return, w);
      }
      if (t === e) {
        K = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, K = m;
        break;
      }
      K = t.return;
    }
  }
  var Dp = Math.ceil, Yl = se.ReactCurrentDispatcher, oa = se.ReactCurrentOwner, Ut = se.ReactCurrentBatchConfig, Se = 0, at = null, Ze = null, ht = 0, zt = 0, Tr = Nn(0), tt = 0, Ws = null, ir = 0, Ql = 0, aa = 0, Ns = null, St = null, ca = 0, Rr = 1 / 0, gn = null, Xl = !1, ua = null, $n = null, Kl = !1, Ln = null, Gl = 0, Ms = 0, da = null, Zl = -1, ql = 0;
  function vt() {
    return (Se & 6) !== 0 ? Qe() : Zl !== -1 ? Zl : Zl = Qe();
  }
  function Tn(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && ht !== 0 ? ht & -ht : dp.transition !== null ? (ql === 0 && (ql = Tc()), ql) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Xc(e.type)), e);
  }
  function Jt(e, t, n, i) {
    if (50 < Ms) throw Ms = 0, da = null, Error(o(185));
    ns(e, n, i), ((Se & 2) === 0 || e !== at) && (e === at && ((Se & 2) === 0 && (Ql |= n), tt === 4 && Rn(e, ht)), At(e, i), n === 1 && Se === 0 && (t.mode & 1) === 0 && (Rr = Qe() + 500, Al && _n()));
  }
  function At(e, t) {
    var n = e.callbackNode;
    d0(e, t);
    var i = ol(e, e === at ? ht : 0);
    if (i === 0) n !== null && zc(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && zc(n), t === 1) e.tag === 0 ? up(Xd.bind(null, e)) : _u(Xd.bind(null, e)), ip(function() {
        (Se & 6) === 0 && _n();
      }), n = null;
      else {
        switch (Rc(i)) {
          case 1:
            n = Ui;
            break;
          case 4:
            n = $c;
            break;
          case 16:
            n = rl;
            break;
          case 536870912:
            n = Lc;
            break;
          default:
            n = rl;
        }
        n = nh(n, Qd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Qd(e, t) {
    if (Zl = -1, ql = 0, (Se & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (Or() && e.callbackNode !== n) return null;
    var i = ol(e, e === at ? ht : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Jl(e, i);
    else {
      t = i;
      var a = Se;
      Se |= 2;
      var d = Gd();
      (at !== e || ht !== t) && (gn = null, Rr = Qe() + 500, ar(e, t));
      do
        try {
          Np();
          break;
        } catch (m) {
          Kd(e, m);
        }
      while (!0);
      Fo(), Yl.current = d, Se = a, Ze !== null ? t = 0 : (at = null, ht = 0, t = tt);
    }
    if (t !== 0) {
      if (t === 2 && (a = Hi(e), a !== 0 && (i = a, t = ha(e, a))), t === 1) throw n = Ws, ar(e, 0), Rn(e, i), At(e, Qe()), n;
      if (t === 6) Rn(e, i);
      else {
        if (a = e.current.alternate, (i & 30) === 0 && !Fp(a) && (t = Jl(e, i), t === 2 && (d = Hi(e), d !== 0 && (i = d, t = ha(e, d))), t === 1)) throw n = Ws, ar(e, 0), Rn(e, i), At(e, Qe()), n;
        switch (e.finishedWork = a, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            cr(e, St, gn);
            break;
          case 3:
            if (Rn(e, i), (i & 130023424) === i && (t = ca + 500 - Qe(), 10 < t)) {
              if (ol(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & i) !== i) {
                vt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = yo(cr.bind(null, e, St, gn), t);
              break;
            }
            cr(e, St, gn);
            break;
          case 4:
            if (Rn(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, a = -1; 0 < i; ) {
              var p = 31 - Qt(i);
              d = 1 << p, p = t[p], p > a && (a = p), i &= ~d;
            }
            if (i = a, i = Qe() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Dp(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = yo(cr.bind(null, e, St, gn), i);
              break;
            }
            cr(e, St, gn);
            break;
          case 5:
            cr(e, St, gn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return At(e, Qe()), e.callbackNode === n ? Qd.bind(null, e) : null;
  }
  function ha(e, t) {
    var n = Ns;
    return e.current.memoizedState.isDehydrated && (ar(e, t).flags |= 256), e = Jl(e, t), e !== 2 && (t = St, St = n, t !== null && fa(t)), e;
  }
  function fa(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function Fp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var a = n[i], d = a.getSnapshot;
          a = a.value;
          try {
            if (!Xt(d(), a)) return !1;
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
  function Rn(e, t) {
    for (t &= ~aa, t &= ~Ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Qt(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function Xd(e) {
    if ((Se & 6) !== 0) throw Error(o(327));
    Or();
    var t = ol(e, 0);
    if ((t & 1) === 0) return At(e, Qe()), null;
    var n = Jl(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Hi(e);
      i !== 0 && (t = i, n = ha(e, i));
    }
    if (n === 1) throw n = Ws, ar(e, 0), Rn(e, t), At(e, Qe()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, cr(e, St, gn), At(e, Qe()), null;
  }
  function pa(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (Rr = Qe() + 500, Al && _n());
    }
  }
  function or(e) {
    Ln !== null && Ln.tag === 0 && (Se & 6) === 0 && Or();
    var t = Se;
    Se |= 1;
    var n = Ut.transition, i = We;
    try {
      if (Ut.transition = null, We = 1, e) return e();
    } finally {
      We = i, Ut.transition = n, Se = t, (Se & 6) === 0 && _n();
    }
  }
  function xa() {
    zt = Tr.current, ze(Tr);
  }
  function ar(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, lp(n)), Ze !== null) for (n = Ze.return; n !== null; ) {
      var i = n;
      switch (Eo(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && El();
          break;
        case 3:
          zr(), ze(jt), ze(pt), $o();
          break;
        case 5:
          Po(i);
          break;
        case 4:
          zr();
          break;
        case 13:
          ze(Re);
          break;
        case 19:
          ze(Re);
          break;
        case 10:
          Wo(i.type._context);
          break;
        case 22:
        case 23:
          xa();
      }
      n = n.return;
    }
    if (at = e, Ze = e = On(e.current, null), ht = zt = t, tt = 0, Ws = null, aa = Ql = ir = 0, St = Ns = null, rr !== null) {
      for (t = 0; t < rr.length; t++) if (n = rr[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var a = i.next, d = n.pending;
        if (d !== null) {
          var p = d.next;
          d.next = a, i.next = p;
        }
        n.pending = i;
      }
      rr = null;
    }
    return e;
  }
  function Kd(e, t) {
    do {
      var n = Ze;
      try {
        if (Fo(), zl.current = Rl, $l) {
          for (var i = Oe.memoizedState; i !== null; ) {
            var a = i.queue;
            a !== null && (a.pending = null), i = i.next;
          }
          $l = !1;
        }
        if (lr = 0, ot = et = Oe = null, Es = !1, Ss = 0, oa.current = null, n === null || n.return === null) {
          tt = 1, Ws = t, Ze = null;
          break;
        }
        e: {
          var d = e, p = n.return, m = n, w = t;
          if (t = ht, m.flags |= 32768, w !== null && typeof w == "object" && typeof w.then == "function") {
            var F = w, B = m, L = B.tag;
            if ((B.mode & 1) === 0 && (L === 0 || L === 11 || L === 15)) {
              var _ = B.alternate;
              _ ? (B.updateQueue = _.updateQueue, B.memoizedState = _.memoizedState, B.lanes = _.lanes) : (B.updateQueue = null, B.memoizedState = null);
            }
            var Y = wd(p);
            if (Y !== null) {
              Y.flags &= -257, kd(Y, p, m, d, t), Y.mode & 1 && vd(d, F, t), t = Y, w = F;
              var G = t.updateQueue;
              if (G === null) {
                var q = /* @__PURE__ */ new Set();
                q.add(w), t.updateQueue = q;
              } else G.add(w);
              break e;
            } else {
              if ((t & 1) === 0) {
                vd(d, F, t), ga();
                break e;
              }
              w = Error(o(426));
            }
          } else if ($e && m.mode & 1) {
            var Xe = wd(p);
            if (Xe !== null) {
              (Xe.flags & 65536) === 0 && (Xe.flags |= 256), kd(Xe, p, m, d, t), bo($r(w, m));
              break e;
            }
          }
          d = w = $r(w, m), tt !== 4 && (tt = 2), Ns === null ? Ns = [d] : Ns.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var A = md(d, w, t);
                Hu(d, A);
                break e;
              case 1:
                m = w;
                var k = d.type, D = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || D !== null && typeof D.componentDidCatch == "function" && ($n === null || !$n.has(D)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var R = yd(d, m, t);
                  Hu(d, R);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        qd(n);
      } catch (te) {
        t = te, Ze === n && n !== null && (Ze = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Gd() {
    var e = Yl.current;
    return Yl.current = Rl, e === null ? Rl : e;
  }
  function ga() {
    (tt === 0 || tt === 3 || tt === 2) && (tt = 4), at === null || (ir & 268435455) === 0 && (Ql & 268435455) === 0 || Rn(at, ht);
  }
  function Jl(e, t) {
    var n = Se;
    Se |= 2;
    var i = Gd();
    (at !== e || ht !== t) && (gn = null, ar(e, t));
    do
      try {
        Wp();
        break;
      } catch (a) {
        Kd(e, a);
      }
    while (!0);
    if (Fo(), Se = n, Yl.current = i, Ze !== null) throw Error(o(261));
    return at = null, ht = 0, tt;
  }
  function Wp() {
    for (; Ze !== null; ) Zd(Ze);
  }
  function Np() {
    for (; Ze !== null && !n0(); ) Zd(Ze);
  }
  function Zd(e) {
    var t = th(e.alternate, e, zt);
    e.memoizedProps = e.pendingProps, t === null ? qd(e) : Ze = t, oa.current = null;
  }
  function qd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Cp(n, t, zt), n !== null) {
          Ze = n;
          return;
        }
      } else {
        if (n = Ep(n, t), n !== null) {
          n.flags &= 32767, Ze = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          tt = 6, Ze = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ze = t;
        return;
      }
      Ze = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function cr(e, t, n) {
    var i = We, a = Ut.transition;
    try {
      Ut.transition = null, We = 1, Mp(e, t, n, i);
    } finally {
      Ut.transition = a, We = i;
    }
    return null;
  }
  function Mp(e, t, n, i) {
    do
      Or();
    while (Ln !== null);
    if ((Se & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (h0(e, d), e === at && (Ze = at = null, ht = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Kl || (Kl = !0, nh(rl, function() {
      return Or(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = Ut.transition, Ut.transition = null;
      var p = We;
      We = 1;
      var m = Se;
      Se |= 4, oa.current = null, Ap(e, n), Id(n, e), q0(go), ul = !!xo, go = xo = null, e.current = n, bp(n), r0(), Se = m, We = p, Ut.transition = d;
    } else e.current = n;
    if (Kl && (Kl = !1, Ln = e, Gl = a), d = e.pendingLanes, d === 0 && ($n = null), i0(n.stateNode), At(e, Qe()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, { componentStack: a.stack, digest: a.digest });
    if (Xl) throw Xl = !1, e = ua, ua = null, e;
    return (Gl & 1) !== 0 && e.tag !== 0 && Or(), d = e.pendingLanes, (d & 1) !== 0 ? e === da ? Ms++ : (Ms = 0, da = e) : Ms = 0, _n(), null;
  }
  function Or() {
    if (Ln !== null) {
      var e = Rc(Gl), t = Ut.transition, n = We;
      try {
        if (Ut.transition = null, We = 16 > e ? 16 : e, Ln === null) var i = !1;
        else {
          if (e = Ln, Ln = null, Gl = 0, (Se & 6) !== 0) throw Error(o(331));
          var a = Se;
          for (Se |= 4, K = e.current; K !== null; ) {
            var d = K, p = d.child;
            if ((K.flags & 16) !== 0) {
              var m = d.deletions;
              if (m !== null) {
                for (var w = 0; w < m.length; w++) {
                  var F = m[w];
                  for (K = F; K !== null; ) {
                    var B = K;
                    switch (B.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fs(8, B, d);
                    }
                    var L = B.child;
                    if (L !== null) L.return = B, K = L;
                    else for (; K !== null; ) {
                      B = K;
                      var _ = B.sibling, Y = B.return;
                      if ($d(B), B === F) {
                        K = null;
                        break;
                      }
                      if (_ !== null) {
                        _.return = Y, K = _;
                        break;
                      }
                      K = Y;
                    }
                  }
                }
                var G = d.alternate;
                if (G !== null) {
                  var q = G.child;
                  if (q !== null) {
                    G.child = null;
                    do {
                      var Xe = q.sibling;
                      q.sibling = null, q = Xe;
                    } while (q !== null);
                  }
                }
                K = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && p !== null) p.return = d, K = p;
            else e: for (; K !== null; ) {
              if (d = K, (d.flags & 2048) !== 0) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  Fs(9, d, d.return);
              }
              var A = d.sibling;
              if (A !== null) {
                A.return = d.return, K = A;
                break e;
              }
              K = d.return;
            }
          }
          var k = e.current;
          for (K = k; K !== null; ) {
            p = K;
            var D = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && D !== null) D.return = p, K = D;
            else e: for (p = k; K !== null; ) {
              if (m = K, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Vl(9, m);
                }
              } catch (te) {
                Ue(m, m.return, te);
              }
              if (m === p) {
                K = null;
                break e;
              }
              var R = m.sibling;
              if (R !== null) {
                R.return = m.return, K = R;
                break e;
              }
              K = m.return;
            }
          }
          if (Se = a, _n(), en && typeof en.onPostCommitFiberRoot == "function") try {
            en.onPostCommitFiberRoot(sl, e);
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
  function Jd(e, t, n) {
    t = $r(n, t), t = md(e, t, 1), e = Pn(e, t, 1), t = vt(), e !== null && (ns(e, 1, t), At(e, t));
  }
  function Ue(e, t, n) {
    if (e.tag === 3) Jd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Jd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && ($n === null || !$n.has(i))) {
          e = $r(n, e), e = yd(t, e, 1), t = Pn(t, e, 1), e = vt(), t !== null && (ns(t, 1, e), At(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function _p(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = vt(), e.pingedLanes |= e.suspendedLanes & n, at === e && (ht & n) === n && (tt === 4 || tt === 3 && (ht & 130023424) === ht && 500 > Qe() - ca ? ar(e, 0) : aa |= n), At(e, t);
  }
  function eh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = il, il <<= 1, (il & 130023424) === 0 && (il = 4194304)));
    var n = vt();
    e = fn(e, t), e !== null && (ns(e, t, n), At(e, n));
  }
  function Bp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), eh(e, n);
  }
  function Pp(e, t) {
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
    i !== null && i.delete(t), eh(e, n);
  }
  var th;
  th = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || jt.current) Et = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Et = !1, jp(e, t, n);
      Et = (e.flags & 131072) !== 0;
    }
    else Et = !1, $e && (t.flags & 1048576) !== 0 && Bu(t, Dl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        Ul(e, t), e = t.pendingProps;
        var a = Fr(t, pt.current);
        Pr(t, n), a = Ro(null, t, i, e, a, n);
        var d = Oo();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ct(i) ? (d = !0, Sl(t)) : d = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, _o(t), a.updater = Ol, t.stateNode = a, a._reactInternals = t, Qo(t, i, e, n), t = Zo(null, t, i, !0, d, n)) : (t.tag = 0, $e && d && Co(t), yt(null, t, a, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (Ul(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = $p(i), e = Gt(i, e), a) {
            case 0:
              t = Go(null, t, i, e, n);
              break e;
            case 1:
              t = bd(null, t, i, e, n);
              break e;
            case 11:
              t = jd(null, t, i, e, n);
              break e;
            case 14:
              t = Cd(null, t, i, Gt(i.type, e), n);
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
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Gt(i, a), Go(e, t, i, a, n);
      case 1:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Gt(i, a), bd(e, t, i, a, n);
      case 3:
        e: {
          if (Dd(t), e === null) throw Error(o(387));
          i = t.pendingProps, d = t.memoizedState, a = d.element, Uu(e, t), Bl(t, i, null, n);
          var p = t.memoizedState;
          if (i = p.element, d.isDehydrated) if (d = { element: i, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            a = $r(Error(o(423)), t), t = Fd(e, t, i, n, a);
            break e;
          } else if (i !== a) {
            a = $r(Error(o(424)), t), t = Fd(e, t, i, n, a);
            break e;
          } else for (Pt = Wn(t.stateNode.containerInfo.firstChild), Bt = t, $e = !0, Kt = null, n = Ou(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Mr(), i === a) {
              t = xn(e, t, n);
              break e;
            }
            yt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Yu(t), e === null && Ao(t), i = t.type, a = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = a.children, mo(i, a) ? p = null : d !== null && mo(i, d) && (t.flags |= 32), Ad(e, t), yt(e, t, p, n), t.child;
      case 6:
        return e === null && Ao(t), null;
      case 13:
        return Wd(e, t, n);
      case 4:
        return Bo(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = _r(t, null, i, n) : yt(e, t, i, n), t.child;
      case 11:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Gt(i, a), jd(e, t, i, a, n);
      case 7:
        return yt(e, t, t.pendingProps, n), t.child;
      case 8:
        return yt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return yt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, a = t.pendingProps, d = t.memoizedProps, p = a.value, Be(Nl, i._currentValue), i._currentValue = p, d !== null) if (Xt(d.value, p)) {
            if (d.children === a.children && !jt.current) {
              t = xn(e, t, n);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var m = d.dependencies;
            if (m !== null) {
              p = d.child;
              for (var w = m.firstContext; w !== null; ) {
                if (w.context === i) {
                  if (d.tag === 1) {
                    w = pn(-1, n & -n), w.tag = 2;
                    var F = d.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var B = F.pending;
                      B === null ? w.next = w : (w.next = B.next, B.next = w), F.pending = w;
                    }
                  }
                  d.lanes |= n, w = d.alternate, w !== null && (w.lanes |= n), No(
                    d.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                w = w.next;
              }
            } else if (d.tag === 10) p = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (p = d.return, p === null) throw Error(o(341));
              p.lanes |= n, m = p.alternate, m !== null && (m.lanes |= n), No(p, n, t), p = d.sibling;
            } else p = d.child;
            if (p !== null) p.return = d;
            else for (p = d; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (d = p.sibling, d !== null) {
                d.return = p.return, p = d;
                break;
              }
              p = p.return;
            }
            d = p;
          }
          yt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, i = t.pendingProps.children, Pr(t, n), a = Ot(a), i = i(a), t.flags |= 1, yt(e, t, i, n), t.child;
      case 14:
        return i = t.type, a = Gt(i, t.pendingProps), a = Gt(i.type, a), Cd(e, t, i, a, n);
      case 15:
        return Ed(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Gt(i, a), Ul(e, t), t.tag = 1, Ct(i) ? (e = !0, Sl(t)) : e = !1, Pr(t, n), xd(t, i, a), Qo(t, i, a, n), Zo(null, t, i, !0, e, n);
      case 19:
        return Md(e, t, n);
      case 22:
        return Sd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function nh(e, t) {
    return Pc(e, t);
  }
  function zp(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ht(e, t, n, i) {
    return new zp(e, t, n, i);
  }
  function ma(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function $p(e) {
    if (typeof e == "function") return ma(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ye) return 11;
      if (e === Nt) return 14;
    }
    return 2;
  }
  function On(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ht(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ei(e, t, n, i, a, d) {
    var p = 2;
    if (i = e, typeof e == "function") ma(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case ye:
        return ur(n.children, a, d, t);
      case ie:
        p = 8, a |= 8;
        break;
      case rt:
        return e = Ht(12, n, t, a | 2), e.elementType = rt, e.lanes = d, e;
      case Ge:
        return e = Ht(13, n, t, a), e.elementType = Ge, e.lanes = d, e;
      case Ie:
        return e = Ht(19, n, t, a), e.elementType = Ie, e.lanes = d, e;
      case Ce:
        return ti(n, a, d, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case st:
            p = 10;
            break e;
          case Ve:
            p = 9;
            break e;
          case Ye:
            p = 11;
            break e;
          case Nt:
            p = 14;
            break e;
          case lt:
            p = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Ht(p, n, t, a), t.elementType = e, t.type = i, t.lanes = d, t;
  }
  function ur(e, t, n, i) {
    return e = Ht(7, e, i, t), e.lanes = n, e;
  }
  function ti(e, t, n, i) {
    return e = Ht(22, e, i, t), e.elementType = Ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ya(e, t, n) {
    return e = Ht(6, e, null, t), e.lanes = n, e;
  }
  function va(e, t, n) {
    return t = Ht(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Lp(e, t, n, i, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Vi(0), this.expirationTimes = Vi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Vi(0), this.identifierPrefix = i, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function wa(e, t, n, i, a, d, p, m, w) {
    return e = new Lp(e, t, n, m, w), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = Ht(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _o(d), e;
  }
  function Tp(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: le, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function rh(e) {
    if (!e) return Mn;
    e = e._reactInternals;
    e: {
      if (qn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ct(t.type)) {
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
      if (Ct(n)) return Nu(e, n, t);
    }
    return t;
  }
  function sh(e, t, n, i, a, d, p, m, w) {
    return e = wa(n, i, !0, e, a, d, p, m, w), e.context = rh(null), n = e.current, i = vt(), a = Tn(n), d = pn(i, a), d.callback = t ?? null, Pn(n, d, a), e.current.lanes = a, ns(e, a, i), At(e, i), e;
  }
  function ni(e, t, n, i) {
    var a = t.current, d = vt(), p = Tn(a);
    return n = rh(n), t.context === null ? t.context = n : t.pendingContext = n, t = pn(d, p), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Pn(a, t, p), e !== null && (Jt(e, a, p, d), _l(e, a, p)), p;
  }
  function ri(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function lh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ka(e, t) {
    lh(e, t), (e = e.alternate) && lh(e, t);
  }
  function Rp() {
    return null;
  }
  var ih = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ja(e) {
    this._internalRoot = e;
  }
  si.prototype.render = ja.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ni(e, t, null, null);
  }, si.prototype.unmount = ja.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      or(function() {
        ni(null, e, null, null);
      }), t[cn] = null;
    }
  };
  function si(e) {
    this._internalRoot = e;
  }
  si.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Uc();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < bn.length && t !== 0 && t < bn[n].priority; n++) ;
      bn.splice(n, 0, e), n === 0 && Yc(e);
    }
  };
  function Ca(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function li(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function oh() {
  }
  function Op(e, t, n, i, a) {
    if (a) {
      if (typeof i == "function") {
        var d = i;
        i = function() {
          var F = ri(p);
          d.call(F);
        };
      }
      var p = sh(t, i, e, 0, null, !1, !1, "", oh);
      return e._reactRootContainer = p, e[cn] = p.current, gs(e.nodeType === 8 ? e.parentNode : e), or(), p;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof i == "function") {
      var m = i;
      i = function() {
        var F = ri(w);
        m.call(F);
      };
    }
    var w = wa(e, 0, !1, null, null, !1, !1, "", oh);
    return e._reactRootContainer = w, e[cn] = w.current, gs(e.nodeType === 8 ? e.parentNode : e), or(function() {
      ni(t, w, n, i);
    }), w;
  }
  function ii(e, t, n, i, a) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof a == "function") {
        var m = a;
        a = function() {
          var w = ri(p);
          m.call(w);
        };
      }
      ni(t, p, e, a);
    } else p = Op(n, t, e, a, i);
    return ri(p);
  }
  Oc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ts(t.pendingLanes);
          n !== 0 && (Yi(t, n | 1), At(t, Qe()), (Se & 6) === 0 && (Rr = Qe() + 500, _n()));
        }
        break;
      case 13:
        or(function() {
          var i = fn(e, 1);
          if (i !== null) {
            var a = vt();
            Jt(i, e, 1, a);
          }
        }), ka(e, 1);
    }
  }, Qi = function(e) {
    if (e.tag === 13) {
      var t = fn(e, 134217728);
      if (t !== null) {
        var n = vt();
        Jt(t, e, 134217728, n);
      }
      ka(e, 134217728);
    }
  }, Ic = function(e) {
    if (e.tag === 13) {
      var t = Tn(e), n = fn(e, t);
      if (n !== null) {
        var i = vt();
        Jt(n, e, t, i);
      }
      ka(e, t);
    }
  }, Uc = function() {
    return We;
  }, Hc = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, Ti = function(e, t, n) {
    switch (t) {
      case "input":
        if (oe(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var a = Cl(i);
              if (!a) throw Error(o(90));
              O(i), oe(i, a);
            }
          }
        }
        break;
      case "textarea":
        je(e, n);
        break;
      case "select":
        t = n.value, t != null && ge(e, !!n.multiple, t, !1);
    }
  }, Dc = pa, Fc = or;
  var Ip = { usingClientEntryPoint: !1, Events: [vs, br, Cl, Ac, bc, pa] }, _s = { findFiberByHostInstance: Jn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Up = { bundleType: _s.bundleType, version: _s.version, rendererPackageName: _s.rendererPackageName, rendererConfig: _s.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: se.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = _c(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: _s.findFiberByHostInstance || Rp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var oi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!oi.isDisabled && oi.supportsFiber) try {
      sl = oi.inject(Up), en = oi;
    } catch {
    }
  }
  return bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ip, bt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ca(t)) throw Error(o(200));
    return Tp(e, t, null, n);
  }, bt.createRoot = function(e, t) {
    if (!Ca(e)) throw Error(o(299));
    var n = !1, i = "", a = ih;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = wa(e, 1, !1, null, null, n, !1, i, a), e[cn] = t.current, gs(e.nodeType === 8 ? e.parentNode : e), new ja(t);
  }, bt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = _c(t), e = e === null ? null : e.stateNode, e;
  }, bt.flushSync = function(e) {
    return or(e);
  }, bt.hydrate = function(e, t, n) {
    if (!li(t)) throw Error(o(200));
    return ii(null, e, t, !0, n);
  }, bt.hydrateRoot = function(e, t, n) {
    if (!Ca(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, a = !1, d = "", p = ih;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = sh(t, null, e, 1, n ?? null, a, !1, d, p), e[cn] = t.current, gs(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new si(t);
  }, bt.render = function(e, t, n) {
    if (!li(t)) throw Error(o(200));
    return ii(null, e, t, !1, n);
  }, bt.unmountComponentAtNode = function(e) {
    if (!li(e)) throw Error(o(40));
    return e._reactRootContainer ? (or(function() {
      ii(null, null, e, !1, function() {
        e._reactRootContainer = null, e[cn] = null;
      });
    }), !0) : !1;
  }, bt.unstable_batchedUpdates = pa, bt.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!li(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ii(e, t, n, !1, i);
  }, bt.version = "18.3.1-next-f1338f8080-20240426", bt;
}
var xh;
function Jp() {
  if (xh) return Aa.exports;
  xh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (l) {
        console.error(l);
      }
  }
  return r(), Aa.exports = qp(), Aa.exports;
}
var gh;
function ex() {
  if (gh) return ai;
  gh = 1;
  var r = Jp();
  return ai.createRoot = r.createRoot, ai.hydrateRoot = r.hydrateRoot, ai;
}
var tx = ex();
let Yn = null, Vh;
const $a = new Promise((r) => Vh = r), nx = (r) => {
  Yn || Vh(r.connection), Yn = r;
}, rx = (r) => {
  var l;
  return ((l = Yn == null ? void 0 : Yn.states[r]) == null ? void 0 : l.attributes.friendly_name) ?? r;
};
class Rs extends Error {
  constructor(l, o) {
    super(l), this.code = o;
  }
}
const Yh = (r) => {
  const { message: l, code: o } = r ?? {};
  return o === "unknown_command" || o === "not_found" ? new Rs("Presence Pro is not running yet", o) : !l || typeof o != "string" ? new Rs("The connection to Home Assistant was lost", "connection") : new Rs(l, o);
}, Un = async (r, l = {}) => {
  try {
    return await ((Yn == null ? void 0 : Yn.connection) ?? await $a).sendMessagePromise({ type: r, ...l });
  } catch (o) {
    throw Yh(o);
  }
}, ci = (r, l, o, c = {}) => Un("call_service", { domain: r, service: l, service_data: c, target: { entity_id: o } }), kt = {
  onConnection: async (r, l) => (await $a).addEventListener(r, l),
  /** Has to be called again after a lost connection. */
  subscribe: async (r) => {
    try {
      await (await $a).subscribeMessage(r, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (l) {
      throw Yh(l);
    }
  },
  getPlan: () => Un("presence_pro/plan/get"),
  savePlan: (r, l, o = !1) => Un("presence_pro/plan/save", { plan: r, revision: l, replace: o }),
  applyPlan: (r) => Un("presence_pro/plan/apply", { revision: r }),
  importable: () => Un("presence_pro/import"),
  areas: () => Un("config/area_registry/list"),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (r) => {
    const l = await Un("search/related", { item_type: "entity", item_id: r });
    return ["automation", "script", "scene", "group"].flatMap((o) => l[o] ?? []);
  },
  changeSetting: (r, l, o) => {
    const c = r.entities[l.key];
    switch (l.control) {
      case "number":
        return ci("number", "set_value", c, { value: o });
      case "select":
        return ci("select", "select_option", c, { option: o });
      case "button":
        return ci("button", "press", c);
      default:
        return ci(l.control, o ? "turn_on" : "turn_off", c);
    }
  },
  history: async (r, l, o) => {
    const c = await Un("history/history_during_period", {
      start_time: new Date(l).toISOString(),
      end_time: new Date(o).toISOString(),
      entity_ids: r,
      include_start_time_state: !0,
      significant_changes_only: !1,
      minimal_response: !0,
      no_attributes: !0
    });
    return Object.fromEntries(Object.entries(c).map(([u, h]) => [u, h.map((f) => [f.lc ?? f.lu, f.s])]));
  }
};
var X = Za();
const Qh = ["regular", "exclusion"], sx = ["single", "double", "sliding", "opening"], bi = ["updateSpeed", "targetUpdateRate", "trackingBehaviour", "staleTargetReset", "staleTargetResetTimeout"], lx = (r, l) => ({
  id: r,
  name: l,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class ix extends Error {
}
const hr = 100, Fa = 15, yi = 3600, Wa = 120, vi = 720, mh = 1e6, Vt = (r, l) => {
  throw new ix(`${r} ${l}`);
}, on = (r, l) => r !== null && typeof r == "object" && !Array.isArray(r) ? r : Vt(l, "must be an object"), Hn = (r, l, o, c) => Array.isArray(r) ? r.length > o ? Vt(l, `has more than ${o} items`) : r.map((u, h) => c(u, `${l}[${h}]`)) : Vt(l, "must be a list"), dr = (r, l, o = 100) => typeof r == "string" && r.length <= o ? r : Vt(l, `must be text of at most ${o} characters`), pi = (r, l) => dr(r, l) || Vt(l, "must not be empty"), wt = (r, l, o = -mh, c = mh) => typeof r == "number" && Number.isFinite(r) && r >= o && r <= c ? r : Vt(l, `must be a number between ${o} and ${c}`), ui = (r, l, o) => o.includes(r) ? r : Vt(l, `must be one of ${o.join(", ")}`), ox = (r, l) => {
  const o = on(r, l);
  return { x: wt(o.x, `${l}.x`), y: wt(o.y, `${l}.y`) };
}, yh = (r, l, o) => {
  const c = Hn(r, l, o, ox);
  return c.length >= 3 ? c : Vt(l, "needs at least 3 points");
}, vh = (r, l) => {
  const o = r === void 0 ? {} : on(r, l);
  return Object.fromEntries(
    bi.filter((c) => o[c] !== void 0).map((c) => {
      const u = o[c];
      return [c, typeof u == "boolean" ? u : typeof u == "number" ? wt(u, `${l}.${c}`, 0) : pi(u, `${l}.${c}`)];
    })
  );
}, Xh = (r) => {
  const l = on(r, "plan");
  l.version !== 2 && Vt("plan.version", "must be 2");
  const o = l.delays === void 0, c = o ? {} : on(l.delays, "plan.delays"), u = (v, j, C, P) => {
    const b = v == null ? null : wt(v, j, 0, C);
    return o && b === P ? null : b;
  }, h = (v, j) => ({
    areaId: v.areaId == null ? null : dr(v.areaId, `${j}.areaId`),
    offDelay: u(v.offDelay, `${j}.offDelay`, yi, Fa)
  }), f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), x = (v, j) => {
    const C = pi(v, j);
    return f.has(C) && Vt(j, "is used twice"), f.add(C), C;
  }, y = Hn(l.floors, "plan.floors", 50, (v, j) => {
    const C = on(v, j), P = Hn(C.sensors, `${j}.sensors`, 100, (b, E) => {
      const W = on(b, E), N = pi(W.id, `${E}.id`);
      return g.has(N) && Vt(`${E}.id`, "is placed twice"), g.add(N), {
        id: N,
        x: wt(W.x, `${E}.x`),
        y: wt(W.y, `${E}.y`),
        rotation: wt(W.rotation, `${E}.rotation`, -360, 360),
        settings: vh(W.settings, `${E}.settings`)
      };
    });
    return {
      id: x(C.id, `${j}.id`),
      name: dr(C.name, `${j}.name`),
      rooms: Hn(C.rooms, `${j}.rooms`, 200, (b, E) => {
        const W = on(b, E), N = yh(W.points, `${E}.points`, hr);
        return {
          id: x(W.id, `${E}.id`),
          name: dr(W.name, `${E}.name`),
          points: N,
          material: dr(W.material, `${E}.material`),
          doors: Hn(W.doors, `${E}.doors`, 100, (J, he) => {
            const se = on(J, he), H = wt(se.segment, `${he}.segment`, 0, N.length - 1);
            return Number.isInteger(H) || Vt(`${he}.segment`, "must be a whole number"), {
              id: x(se.id, `${he}.id`),
              segment: H,
              position: wt(se.position, `${he}.position`, 0, 1),
              width: wt(se.width, `${he}.width`, 100, 2e4),
              style: ui(se.style, `${he}.style`, sx),
              swing: ui(se.swing, `${he}.swing`, ["in", "out"]),
              hinge: ui(se.hinge, `${he}.hinge`, ["left", "right"])
            };
          }),
          hold: u(W.hold, `${E}.hold`, vi, Wa),
          ...h(W, E)
        };
      }),
      furniture: Hn(C.furniture, `${j}.furniture`, 1e3, (b, E) => {
        const W = on(b, E);
        return {
          id: x(W.id, `${E}.id`),
          typeId: dr(W.typeId, `${E}.typeId`),
          x: wt(W.x, `${E}.x`),
          y: wt(W.y, `${E}.y`),
          width: wt(W.width, `${E}.width`, 10, 5e4),
          depth: wt(W.depth, `${E}.depth`, 10, 5e4),
          rotation: wt(W.rotation, `${E}.rotation`, -360, 360),
          mirrored: W.mirrored === !0
        };
      }),
      sensors: P,
      zones: Hn(C.zones, `${j}.zones`, 1e3, (b, E) => {
        const W = on(b, E);
        return {
          id: x(W.id, `${E}.id`),
          name: dr(W.name, `${E}.name`),
          type: ui(W.type, `${E}.type`, Qh),
          points: yh(W.points, `${E}.points`, hr),
          sensorIds: W.sensorIds == null ? null : Hn(W.sensorIds, `${E}.sensorIds`, 100, pi),
          ...h(W, E)
        };
      })
    };
  });
  return {
    version: 2,
    delays: {
      offDelay: u(c.offDelay, "plan.delays.offDelay", yi, Fa) ?? Fa,
      hold: u(c.hold, "plan.delays.hold", vi, Wa) ?? Wa
    },
    settings: vh(l.settings, "plan.settings"),
    floors: y
  };
}, Ne = (r, l) => ({ x: r.x + l.x, y: r.y + l.y }), Ke = (r, l) => ({ x: r.x - l.x, y: r.y - l.y }), Fe = (r, l) => Math.hypot(r.x - l.x, r.y - l.y), Dt = (r, l) => {
  const o = l * Math.PI / 180, c = Math.cos(o), u = Math.sin(o);
  return { x: r.x * c - r.y * u, y: r.x * u + r.y * c };
}, ax = (r, l, o) => Ne(Dt(Ke(r, l), o), l), xr = (r) => {
  const l = (r % 360 + 360) % 360;
  return l > 180 ? l - 360 : l;
}, cx = (r, l, o) => Ne(Dt(o, r.rotation + l), r), qa = (r) => Dt({ x: 0, y: 1 }, r), an = (r) => {
  let l = 1 / 0, o = 1 / 0, c = -1 / 0, u = -1 / 0;
  for (const h of r)
    l = Math.min(l, h.x), o = Math.min(o, h.y), c = Math.max(c, h.x), u = Math.max(u, h.y);
  return { minX: l, minY: o, maxX: c, maxY: u };
}, kn = (r) => {
  let l = 0;
  return r.forEach((o, c) => {
    const u = r[(c + 1) % r.length];
    l += o.x * u.y - u.x * o.y;
  }), l / 2;
}, Yr = (r, l) => {
  let o = !1;
  for (let c = 0, u = l.length - 1; c < l.length; u = c++) {
    const h = l[c], f = l[u];
    h.y > r.y != f.y > r.y && r.x < (f.x - h.x) * (r.y - h.y) / (f.y - h.y) + h.x && (o = !o);
  }
  return o;
}, Os = (r, l, o) => {
  const c = Ke(o, l), u = c.x * c.x + c.y * c.y, h = u === 0 ? 0 : Math.min(1, Math.max(0, ((r.x - l.x) * c.x + (r.y - l.y) * c.y) / u)), f = { x: l.x + c.x * h, y: l.y + c.y * h };
  return { point: f, t: h, distance: Fe(r, f) };
}, Kh = (r) => {
  const l = kn(r);
  if (Math.abs(l) > 1) {
    let h = 0, f = 0;
    r.forEach((x, y) => {
      const v = r[(y + 1) % r.length], j = x.x * v.y - v.x * x.y;
      h += (x.x + v.x) * j, f += (x.y + v.y) * j;
    });
    const g = { x: h / (6 * l), y: f / (6 * l) };
    if (Yr(g, r)) return g;
  }
  const o = an(r);
  let c = { x: (o.minX + o.maxX) / 2, y: (o.minY + o.maxY) / 2 }, u = 0;
  for (let h = 1; h < 10; h++) {
    const f = o.minY + (o.maxY - o.minY) * h / 10, g = [];
    r.forEach((x, y) => {
      const v = r[(y + 1) % r.length];
      x.y > f != v.y > f && g.push(x.x + (f - x.y) / (v.y - x.y) * (v.x - x.x));
    }), g.sort((x, y) => x - y);
    for (let x = 0; x + 1 < g.length; x += 2)
      g[x + 1] - g[x] > u && (u = g[x + 1] - g[x], c = { x: (g[x] + g[x + 1]) / 2, y: f });
  }
  return c;
}, ux = (r, l, o, c) => {
  const u = Dt(Ke(r, l), -l.rotation), h = Math.hypot(u.x, u.y);
  return h > o ? !1 : h < 1 ? !0 : Math.abs(Math.atan2(u.x, u.y) * 180 / Math.PI) <= c / 2;
}, Gh = (r, l = 20) => {
  const o = an(r), c = [];
  for (let u = 0; u < l; u++)
    for (let h = 0; h < l; h++) {
      const f = {
        x: o.minX + (u + 0.5) / l * (o.maxX - o.minX),
        y: o.minY + (h + 0.5) / l * (o.maxY - o.minY)
      };
      Yr(f, r) && c.push(f);
    }
  return c;
}, dx = (r, l, o, c) => {
  const u = Gh(r);
  return u.length === 0 ? 0 : u.filter((h) => ux(h, l, o, c)).length / u.length;
}, di = (r, l, o) => (l.x - r.x) * (o.y - r.y) - (l.y - r.y) * (o.x - r.x), hx = (r) => {
  const l = r.length;
  for (let o = 0; o < l; o++)
    for (let c = o + 2; c < l; c++) {
      if (o === 0 && c === l - 1) continue;
      const u = r[o], h = r[(o + 1) % l], f = r[c], g = r[(c + 1) % l];
      if (di(u, h, f) * di(u, h, g) < 0 && di(f, g, u) * di(f, g, h) < 0) return !0;
    }
  return !1;
}, Ja = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => c.id === l ? o(c) : c)
}), Us = (r, l, o) => ({
  ...r,
  zones: r.zones.map((c) => c.id === l ? { ...c, ...o } : c)
}), Hs = (r, l, o) => ({
  ...r,
  sensors: r.sensors.map((c) => c.id === l ? { ...c, ...o } : c)
}), Is = (r, l, o) => ({
  ...r,
  furniture: r.furniture.map((c) => c.id === l ? { ...c, ...o } : c)
}), fx = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => ({ ...c, doors: c.doors.map((u) => u.id === l ? { ...u, ...o } : u) }))
}), Lt = (r, l) => {
  const o = r.points[l], c = r.points[(l + 1) % r.points.length];
  return { a: o, b: c, length: Fe(o, c) };
}, ec = (r, l, o) => {
  const c = o > 0 ? l / o / 2 : 1;
  return c >= 0.5 ? 0.5 : Math.min(1 - c, Math.max(c, r));
}, Vs = (r, l) => {
  const { a: o, b: c } = Lt(r, l.segment);
  return { x: o.x + (c.x - o.x) * l.position, y: o.y + (c.y - o.y) * l.position };
}, Qs = (r, l, o) => {
  let c = null;
  const u = (h) => h.id === o ? 2 : Yr(l, h.points) ? 1 : 0;
  for (const h of [...r].sort((f, g) => u(g) - u(f)))
    h.points.forEach((f, g) => {
      const { a: x, b: y } = Lt(h, g), v = Os(l, x, y);
      (!c || v.distance < c.distance - 1) && (c = { room: h, segment: g, position: v.t, point: v.point, distance: v.distance });
    });
  return c;
}, Zh = (r, l, o, c) => {
  const u = r.rooms.find((x) => x.doors.some((y) => y.id === l.id)), h = Qs(r.rooms, o, u == null ? void 0 : u.id);
  if (!h || h.distance > c) return null;
  const { length: f } = Lt(h.room, h.segment), g = { ...l, segment: h.segment, position: ec(h.position, l.width, f) };
  return {
    ...r,
    rooms: r.rooms.map((x) => {
      const y = x.doors.filter((v) => v.id !== l.id);
      return x.id === h.room.id ? { ...x, doors: [...y, g] } : { ...x, doors: y };
    })
  };
}, tc = (r, l) => {
  const o = { ...r, points: l }, c = l.length === r.points.length;
  return {
    ...o,
    doors: r.doors.map((u) => {
      const h = c ? { segment: u.segment, position: u.position } : Qs([o], Vs(r, u)), { length: f } = Lt(o, h.segment);
      return { ...u, segment: h.segment, position: ec(h.position, u.width, f) };
    })
  };
}, px = (r, l, o) => [...r.slice(0, l + 1), o, ...r.slice(l + 1)], wh = (r, l) => r.length <= 3 ? r : r.filter((o, c) => c !== l), wi = (r, l) => {
  const o = Fe(r, l) || 1;
  return { x: (l.x - r.x) / o, y: (l.y - r.y) / o };
}, kh = (r, l, o) => {
  const c = (l + 1) % r.length, u = wi(r[l], r[c]), h = o.x * -u.y + o.y * u.x, f = { x: -u.y * h, y: u.x * h };
  return r.map((g, x) => x === l || x === c ? Ne(g, f) : g);
}, xx = (r, l, o) => {
  const c = r.length, u = (l + 1) % c, h = (l + 2) % c, f = wi(r[l], r[u]), g = o - Fe(r[l], r[u]), x = { x: f.x * g, y: f.y * g }, y = wi(r[u], r[h]), v = Math.abs(f.x * y.x + f.y * y.y) < 0.01;
  return r.map((j, C) => C === u || v && c > 3 && C === h ? Ne(j, x) : j);
}, qh = (r, l) => {
  const o = an([r, l]);
  return [
    { x: o.minX, y: o.minY },
    { x: o.maxX, y: o.minY },
    { x: o.maxX, y: o.maxY },
    { x: o.minX, y: o.maxY }
  ];
}, Jh = (r) => r.toSorted((l, o) => Math.abs(kn(l.points)) - Math.abs(kn(o.points))), xi = (r, l) => Jh(r.rooms).find((o) => Yr(l, o.points)), ef = (r, l) => {
  const o = qa(l.rotation);
  return xi(r, { x: l.x + o.x * 300, y: l.y + o.y * 300 });
}, Xs = (r, l) => {
  const o = Gh(l.points);
  let c, u = 0;
  for (const h of Jh(r.rooms)) {
    const f = o.filter((g) => Yr(g, h.points)).length;
    f > u && ([c, u] = [h, f]);
  }
  return c;
}, nc = (r, l) => ({
  furniture: new Set(r.furniture.filter((o) => Yr(o, l.points)).map((o) => o.id)),
  sensors: new Set(r.sensors.filter((o) => {
    var c;
    return ((c = ef(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id)),
  zones: new Set(r.zones.filter((o) => {
    var c;
    return ((c = Xs(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id))
}), tf = (r, l, o, c, u) => ({
  ...r,
  rooms: r.rooms.map((h) => h.id === l ? { ...h, points: h.points.map(c) } : h),
  furniture: r.furniture.map(
    (h) => o.furniture.has(h.id) ? { ...h, ...c(h), rotation: xr(h.rotation + u) } : h
  ),
  sensors: r.sensors.map(
    (h) => o.sensors.has(h.id) ? { ...h, ...c(h), rotation: xr(h.rotation + u) } : h
  ),
  zones: r.zones.map((h) => o.zones.has(h.id) ? { ...h, points: h.points.map(c) } : h)
}), rc = (r, l, o, c) => tf(r, l, o, (u) => ({ x: u.x + c.x, y: u.y + c.y }), 0), jh = 1e3, gx = (r, l, o) => {
  const c = new Set(o);
  return l.reduce((u, h) => {
    const [f] = h.rooms, g = an(u.rooms.length > 0 ? u.rooms.flatMap((C) => C.points) : [{ x: -jh, y: 0 }]), x = an(f.points), y = { furniture: new Set(h.furniture.map((C) => C.id)), sensors: new Set(h.sensors.map((C) => C.id)), zones: new Set(h.zones.map((C) => C.id)) }, v = rc(h, f.id, y, { x: g.maxX + jh - x.minX, y: g.minY - x.minY }), j = v.sensors.some((C) => c.has(C.id));
    return v.sensors.forEach((C) => c.add(C.id)), {
      ...u,
      rooms: [...u.rooms, ...v.rooms],
      furniture: [...u.furniture, ...v.furniture],
      sensors: j ? u.sensors : [...u.sensors, ...v.sensors],
      zones: j ? u.zones : [...u.zones, ...v.zones]
    };
  }, r);
}, mx = (r, l, o) => {
  const c = r.rooms.find((g) => g.id === l);
  if (!c) return r;
  const u = an(c.points), h = { x: (u.minX + u.maxX) / 2, y: (u.minY + u.maxY) / 2 }, f = (g) => ({ x: Math.round(g.x * 10) / 10, y: Math.round(g.y * 10) / 10 });
  return tf(r, l, nc(r, c), (g) => f(ax(g, h, o)), o);
}, nf = (r, l, o) => {
  const c = Qs(r, l);
  if (!c || c.distance > o) return null;
  const { room: u, segment: h } = c, f = kn(u.points) > 0 ? 1 : -1, g = u.points.length, x = (C) => {
    const { a: P, b } = Lt(u, C), E = wi(P, b);
    return { x: -E.y * f, y: E.x * f };
  }, y = [h, (h + 1) % g].find((C) => Fe(u.points[C], c.point) <= o), v = y === void 0 ? c.point : u.points[y], j = y === void 0 ? x(h) : Ne(x((y + g - 1) % g), x(y));
  return { x: v.x, y: v.y, rotation: xr(Math.atan2(-j.x, j.y) * 180 / Math.PI) };
}, yx = { regular: "Zone", exclusion: "Exclusion" }, sc = (r) => yx[r], Qr = (r) => {
  let l = r;
  const o = /* @__PURE__ */ new Set(), c = (u) => (o.add(u), () => o.delete(u));
  return {
    get: () => l,
    set: (u) => {
      l = { ...l, ...u }, o.forEach((h) => h());
    },
    subscribe: c,
    use: (u) => X.useSyncExternalStore(c, () => u(l))
  };
}, Xr = () => (
  // crypto.randomUUID only exists on https, and many Home Assistant installs are plain http.
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (r) => r.toString(16).padStart(2, "0")).join("")
), vx = 500, wx = 5e3, ee = Qr({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let Qn = 0, jn = null, La, zs = null, gr = null;
const Ta = "presence-pro-unsaved", kx = () => {
  try {
    const r = JSON.parse(localStorage.getItem(Ta) ?? "null");
    return r && { plan: Xh(r.plan), revision: r.revision };
  } catch {
    return null;
  }
}, Di = () => {
  try {
    const { plan: r } = ee.get();
    Ks() ? localStorage.setItem(Ta, JSON.stringify({ plan: r, revision: Qn })) : localStorage.removeItem(Ta);
  } catch {
  }
}, ki = async (r = !1) => {
  const { plan: l, save: o } = ee.get();
  if (zs) return zs;
  if (!(gr || !l || o === "conflict")) {
    if (l === jn) {
      o === "failed" && ee.set({ save: "saved", error: null });
      return;
    }
    zs = jx(l, r).finally(() => zs = null), await zs, ee.get().save === "saved" && ee.get().plan !== jn && Kr();
  }
}, jx = async (r, l) => {
  ee.set({ save: "saving" });
  try {
    Qn = (await kt.savePlan(r, Qn, l)).revision, jn = r, ee.set({ save: "saved", error: null });
  } catch (o) {
    const c = o instanceof Rs && o.code === "conflict";
    ee.set({ save: c ? "conflict" : "failed", error: o.message }), c || Kr(wx);
  }
  Di();
}, lc = async () => {
  clearTimeout(La), await ki(), Ks() && await ki();
}, Cx = (r) => ee.set({ applied: r }), Ex = async () => {
  await lc();
  const { plan: r, error: l } = ee.get();
  if (!r || Ks()) throw new Error(l ?? "The plan could not be saved");
  try {
    await kt.applyPlan(Qn);
  } catch (o) {
    throw o instanceof Rs && o.code === "conflict" && (jn = null, ee.set({ save: "conflict", error: o.message })), o;
  }
  ee.set({ applied: r });
}, Kr = (r = vx) => {
  clearTimeout(La), La = setTimeout(() => void ki(), r);
}, Ks = () => ee.get().plan !== jn, ji = async () => {
  try {
    const r = await kt.getPlan();
    Qn = r.revision, jn = r.plan, ee.set({ plan: r.plan, applied: r.applied, save: "saved", error: null, past: [], future: [] });
    const l = kx();
    if (!l) return;
    l.revision === Qn ? (ee.set({ plan: l.plan, past: [r.plan] }), Kr()) : (jn = null, ee.set({ plan: l.plan, save: "conflict" }));
  } catch (r) {
    ee.set({ save: "failed", error: r.message });
  }
}, rf = async () => {
  if (!ee.get().plan) return ji();
  const r = await kt.getPlan();
  if (r.revision !== Qn && !Ks()) return ji();
  ee.set({ applied: r.applied });
}, Sx = async () => {
  jn = ee.get().plan, Di(), await ji();
}, Ax = async () => {
  Qn = (await kt.getPlan()).revision, jn = null, ee.set({ save: "failed" }), await ki(!0);
}, Xn = (r) => {
  const { plan: l, past: o } = ee.get();
  if (!l) return;
  const c = r(l);
  c !== l && (ee.set({ plan: c, past: [...o, l].slice(-100), future: [] }), Kr());
}, He = (r, l) => Xn((o) => sf(o, r, l)), sf = (r, l, o) => {
  const c = r.floors.map((u) => u.id === l ? o(u) : u);
  return c.some((u, h) => u !== r.floors[h]) ? { ...r, floors: c } : r;
}, bx = () => {
  gr = ee.get().plan;
}, Dx = (r, l) => {
  gr && ee.set({ plan: sf(gr, r, l) });
}, Ch = (r) => {
  const l = gr;
  if (gr = null, !l) return;
  const { plan: o, past: c } = ee.get();
  r ? o !== l && ee.set({ past: [...c, l].slice(-100), future: [] }) : ee.set({ plan: l }), Kr();
}, lf = (r, l) => {
  const o = ee.get(), c = o[r].at(-1);
  !c || !o.plan || gr || (ee.set({
    plan: c,
    [r]: o[r].slice(0, -1),
    [l]: [...o[l], o.plan]
  }), Kr());
}, of = () => lf("past", "future"), Ra = () => lf("future", "past"), Fx = (r, l) => Xn((o) => ({ ...o, floors: [...o.floors, lx(r, l)] })), Wx = 3e3, Nx = { people: [], ghosts: [], areas: {} }, de = Qr({ online: !1, error: null, sensors: null, states: {}, tracking: Nx, entities: {} }), Mx = (r) => {
  switch (r.type) {
    case "init":
      return de.set({ online: !0, error: null, sensors: r.sensors, states: r.states, tracking: r.live, entities: r.entities });
    case "states": {
      const l = { ...de.get().states };
      for (const [o, c] of Object.entries(r.states))
        c ? l[o] = c : delete l[o];
      return de.set({ states: l });
    }
    case "live":
      return de.set({ tracking: r });
    case "applied":
      return Cx(r.plan), void rf().catch(() => {
      });
    case "stopped":
      return de.set({ online: !1 }), void Ci();
  }
};
let Ts = 0;
const Ci = async () => {
  const r = ++Ts;
  try {
    await kt.subscribe((l) => r === Ts && Mx(l)), await rf();
  } catch (l) {
    if (r !== Ts) return;
    de.set({ online: !1, error: l.message }), setTimeout(() => r === Ts && void Ci(), Wx);
  }
}, _x = async () => {
  await kt.onConnection("disconnected", () => {
    Ts++, de.set({ online: !1, error: null });
  }), await kt.onConnection("ready", () => void Ci()), await Ci();
}, Bx = (r) => de.use((l) => r ? l.states[r] : void 0), ic = (r) => de.use((l) => {
  var o;
  return (o = l.sensors) == null ? void 0 : o.find((c) => c.id === r);
}), Px = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, Oa = (r) => {
  const l = Number(r == null ? void 0 : r.state);
  return r && r.state !== "" && Number.isFinite(l) ? l * (Px[r.unit ?? "mm"] ?? 1) : null;
}, af = (r) => !r || r.state === "unavailable", Kn = (r, l) => !r.online || !l || af(r.states[l.entities.presence ?? l.entities.target1X]), cf = (r) => r.disabled.includes("installationAngle"), Ei = (r, l) => {
  var u;
  const o = l.entities.installationAngle;
  if (!o) return cf(l) ? null : 0;
  const c = Number((u = r[o]) == null ? void 0 : u.state);
  return r[o] && Number.isFinite(c) ? c : null;
}, oc = (r, l) => Oa(r[l.entities.maxDistance]) || l.maxRangeMm, zx = 0.6, Ia = (r, l) => {
  var f, g, x, y, v;
  const o = (j) => r[l.entities[j]], c = (j, C, P) => {
    var W, N;
    const b = l.settings.find((J) => J.key === j), E = (N = (W = o(j)) == null ? void 0 : W.options) == null ? void 0 : N.find((J) => C.test(J));
    return b && E ? [{ setting: b, value: E, why: P }] : [];
  }, u = Number(((g = /\d+/.exec(((f = o("targetUpdateRate")) == null ? void 0 : f.state) ?? "")) == null ? void 0 : g[0]) ?? 1), h = Number(((y = /[\d.]+(?=s)/.exec(((x = o("updateSpeed")) == null ? void 0 : x.state) ?? "")) == null ? void 0 : y[0]) ?? 0.3);
  return [
    ...((v = o("trackingBehaviour")) == null ? void 0 : v.state) === "None" ? c("trackingBehaviour", /position/i, "It does not send positions, so Presence Pro sees nobody here.") : [],
    ...u * h > zx ? c("targetUpdateRate", /^every update$/i, "It sends positions too slowly to follow someone who walks.") : []
  ];
}, uf = (r, l, o, c) => {
  const u = [];
  for (let h = 1; h <= l.targets; h++) {
    const { [`target${h}X`]: f, [`target${h}Y`]: g } = l.entities, x = f ? Oa(c(f)) : null, y = g ? Oa(c(g)) : null;
    x === null || y === null || x === 0 && y === 0 || u.push({ key: `${r.id}-${h}`, sensorId: r.id, at: cx(r, o, { x, y }) });
  }
  return u;
}, ac = (r, l) => r.flatMap((o) => {
  var h;
  const c = (h = l.sensors) == null ? void 0 : h.find((f) => f.id === o.id), u = c ? Ei(l.states, c) : null;
  return !c || u === null || Kn(l, c) ? [] : uf(o, c, u, (f) => l.states[f]);
}), $x = (r, l) => r.online ? r.tracking.people.filter((o) => o.floor === l) : [], Lx = 36e5, Tx = 6e4, Rx = 9 * 6e4, cc = {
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
}, Le = Qr(cc);
let yn = null, Ua = [], gi = 0, Vn = null;
const Ox = 200, uc = () => {
  clearTimeout(Vn == null ? void 0 : Vn.timer), Vn == null || Vn.abort.abort(), Vn = null;
}, Ix = (r) => (de.get().sensors ?? []).filter((l) => r.sensors.some((o) => o.id === l.id)), Ux = (r, l) => {
  var u;
  if (!r) return;
  let o = 0, c = r.length;
  for (; o < c; ) {
    const h = o + c >> 1;
    r[h][0] * 1e3 <= l ? o = h + 1 : c = h;
  }
  return (u = r[o - 1]) == null ? void 0 : u[1];
}, df = (r, l) => {
  const o = [];
  return (r ?? []).forEach(([c, u], h) => {
    u === "on" && o.push([c * 1e3, r[h + 1] ? r[h + 1][0] * 1e3 : l]);
  }), o;
}, Ha = async (r, l = 24) => {
  const o = Ix(r), c = [r, ...r.rooms, ...r.zones].flatMap((g) => de.get().entities[`${g.id}-occupancy`] ?? []);
  Ua = o.flatMap(
    (g) => Object.entries(g.entities).flatMap(([x, y]) => /^(target\d+(X|Y)|installationAngle)$/.test(x) ? [y] : [])
  ), yn = null, uc();
  const u = ++gi, h = Date.now(), f = h - l * Lx;
  if (Le.set({ ...cc, open: !0, loading: c.length > 0, hours: l, start: f, end: h }), c.length !== 0)
    try {
      const g = await kt.history(c, f, h);
      u === gi && Le.set({ occupancy: g, loading: !1 });
    } catch (g) {
      u === gi && Le.set({ error: g.message, loading: !1 });
    }
}, Fi = () => {
  Le.get().open && (gi++, uc(), yn = null, Le.set(cc));
}, Eh = (r) => {
  var c;
  const l = de.get().states, o = {};
  for (const u of [Le.get().occupancy, (yn == null ? void 0 : yn.rows) ?? {}])
    for (const h of Object.keys(u)) o[h] = { unit: (c = l[h]) == null ? void 0 : c.unit, state: Ux(u[h], r) ?? "unknown" };
  Le.set({ at: r, states: o });
}, Ir = (r) => {
  const { start: l, end: o } = Le.get(), c = Math.min(o, Math.max(l, r));
  if (Eh(c), yn && c >= yn.from && c <= yn.to) return;
  uc();
  const u = c - Tx, h = Math.max(Math.min(o, c + Rx), u + 1e3), f = new AbortController();
  Le.set({ loading: !0, error: null }), Vn = { timer: setTimeout(async () => {
    try {
      const x = Ua.length > 0 ? await kt.history(Ua, u, h) : {};
      if (f.signal.aborted) return;
      yn = { from: u, to: h, rows: x }, Le.set({ loading: !1 }), Eh(Le.get().at ?? c);
    } catch (x) {
      f.signal.aborted || Le.set({ error: x.message, loading: !1, playing: !1 });
    }
  }, Ox), abort: f };
}, Na = (r) => {
  const { occupancy: l, end: o, at: c } = Le.get(), u = c ?? o, f = Object.values(l).flatMap((g) => df(g, o).map(([x]) => x)).filter((g) => r === 1 ? g > u + 500 : g < u - 500);
  return f.length === 0 ? null : r === 1 ? Math.min(...f) : Math.max(...f);
};
setInterval(() => {
  const { playing: r, loading: l, at: o, end: c, speed: u } = Le.get();
  !r || l || o === null || (o >= c ? Le.set({ playing: !1 }) : Ir(o + 100 * u));
}, 100);
const Gr = (r) => {
  const l = de.use((u) => u.entities[`${r}-occupancy`]), o = Le.use((u) => {
    var h;
    return u.states ? ((h = u.states[l ?? ""]) == null ? void 0 : h.state) ?? "unknown" : void 0;
  }), c = de.use((u) => u.online ? u.tracking.areas[r] ?? null : null);
  return o === void 0 ? c : o === "on" ? 1 : o === "off" ? 0 : null;
}, Va = {
  live: [],
  layout: ["room", "door", "furniture"],
  sensors: ["sensor"],
  zones: ["zone"]
}, dc = (r) => Va[U.get().mode].includes(r), Gs = { kind: "select" }, hf = "presence-pro-view", Hx = () => {
  try {
    return JSON.parse(localStorage.getItem(hf) ?? "{}");
  } catch {
    return {};
  }
}, U = Qr({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...Hx(),
  selection: null,
  corner: null,
  tool: Gs,
  draft: [],
  dialog: null,
  trails: !1,
  raw: !1,
  menuButton: !1,
  fit: 0,
  notice: null
});
U.subscribe(() => {
  const { mode: r, floorId: l, snap: o, coverage: c, furniture: u } = U.get();
  try {
    localStorage.setItem(hf, JSON.stringify({ mode: r, floorId: l, snap: o, coverage: c, furniture: u }));
  } catch {
  }
});
const Cn = (r) => {
  r !== "live" && Fi(), U.set({ mode: r, tool: Gs, draft: [], selection: null, corner: null });
}, mr = (r) => U.set({ tool: r, draft: [], selection: null, corner: null }), Zs = () => U.set({ tool: Gs, draft: [] }), Wt = (r, l) => U.set({ selection: { kind: r, id: l }, corner: null, tool: Gs, draft: [] }), hc = (r, l) => {
  Cn(Object.keys(Va).find((o) => Va[o].includes(r))), Wt(r, l);
}, Hr = () => U.set({ selection: null, corner: null }), fc = (r) => {
  Fi(), U.set({ floorId: r, selection: null, corner: null, tool: Gs, draft: [], fit: U.get().fit + 1 });
};
let Sh;
const nt = (r, l = !1) => {
  clearTimeout(Sh), U.set({ notice: { text: r, bad: l } }), Sh = setTimeout(() => U.set({ notice: null }), l ? 9e3 : 4e3);
}, ff = (r, l) => (r == null ? void 0 : r.floors.find((o) => o.id === l)) ?? (r == null ? void 0 : r.floors[0]) ?? null, mi = () => ff(ee.get().plan, U.get().floorId), pf = () => {
  const r = U.use((l) => l.floorId);
  return ee.use((l) => ff(l.plan, r));
}, Ah = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], Wi = (r, l) => {
  const o = (r == null ? void 0 : r.floors.flatMap((c) => c.sensors).findIndex((c) => c.id === l)) ?? -1;
  return o < 0 ? "#80868f" : Ah[o % Ah.length];
}, xf = (r, l) => {
  const o = Xr();
  He(r.id, (c) => ({
    ...c,
    rooms: [...c.rooms, { id: o, name: `Room ${c.rooms.length + 1}`, points: l, material: "none", doors: [], areaId: null, offDelay: null, hold: null }]
  })), Wt("room", o);
}, gf = (r, l, o) => {
  const c = Xr(), u = `${sc(l)} ${r.zones.filter((h) => h.type === l).length + 1}`;
  He(r.id, (h) => ({
    ...h,
    zones: [...h.zones, { id: c, name: u, type: l, points: o, areaId: null, offDelay: null, sensorIds: null }]
  })), Wt("zone", c);
}, Vx = (r, l, o, c) => {
  var h;
  if ((h = ee.get().plan) != null && h.floors.some((f) => f.sensors.some((g) => g.id === l))) return Wt("sensor", l);
  const u = nf(r.rooms, o, c) ?? { x: o.x, y: o.y, rotation: 0 };
  He(r.id, (f) => ({ ...f, sensors: [...f.sensors, { id: l, ...u, settings: {} }] })), Wt("sensor", l);
}, Yx = (r, l, o, c) => {
  const u = Xr(), h = U.get().snap ? 50 : 1, [f, g] = [c.x, c.y].map((x) => Math.round(x / h) * h);
  He(r.id, (x) => ({
    ...x,
    furniture: [...x.furniture, { id: u, typeId: l, x: f, y: g, ...o, rotation: 0, mirrored: !1 }]
  })), Wt("furniture", u);
}, Qx = (r, l, o) => {
  const c = Xr(), u = Zh(r, { id: c, width: 800, style: "single", swing: "in", hinge: "left" }, l, o);
  return u ? (He(r.id, () => u), Wt("door", c), !0) : !1;
}, mf = (r, l) => {
  const o = r.furniture.find((u) => u.id === l);
  if (!o) return;
  const c = { ...o, id: Xr(), x: o.x + 200, y: o.y + 200 };
  He(r.id, (u) => ({ ...u, furniture: [...u.furniture, c] })), Wt("furniture", c.id);
}, pc = [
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
], Xx = new Map(pc.map((r) => [r.id, r])), yf = (r) => {
  var l;
  return ((l = Xx.get(r)) == null ? void 0 : l.label) ?? "Furniture";
}, Kx = [
  { id: "living-room", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "office", label: "Office" },
  { id: "dining", label: "Kitchen and dining" },
  { id: "all", label: "Other" }
], $s = (r, l, o) => {
  const c = [
    ...r.rooms.filter((u) => !l.has(u.id)).flatMap((u) => u.points),
    ...o ? r.zones.filter((u) => !l.has(u.id)).flatMap((u) => u.points) : []
  ];
  return { xs: c.map((u) => u.x), ys: c.map((u) => u.y) };
}, bh = (r, l) => r.rooms.filter((o) => l(o.id)).flatMap((o) => o.doors.map((c) => Vs(o, c))), Dh = (r, l, o) => {
  let c = null;
  for (const u of r)
    for (const h of l) {
      const f = h - u;
      Math.abs(f) <= o && (!c || Math.abs(f) < Math.abs(c.shift)) && (c = { shift: f, line: h });
    }
  return c;
}, Fh = (r, l) => l > 0 ? Math.round(r / l) * l - r : 0, Gx = (r, l, o, c) => {
  const u = Dh(r.map((f) => f.x), l.xs, o), h = Dh(r.map((f) => f.y), l.ys, o);
  return {
    delta: { x: (u == null ? void 0 : u.shift) ?? Fh(r[0].x, c), y: (h == null ? void 0 : h.shift) ?? Fh(r[0].y, c) },
    x: (u == null ? void 0 : u.line) ?? null,
    y: (h == null ? void 0 : h.line) ?? null
  };
}, vf = { spots: [], busy: null, picked: null, skipped: [], cross: !1, checked: !1 }, Te = Qr(vf), Zx = 55, qx = 36, Jx = 42, wf = 500, Ni = (r) => Math.abs(Math.atan2(r.x, r.y) * 180 / Math.PI), xc = (r, l, o, c = !1) => {
  if (Ni(Dt(Ke(o, l), -l.rotation)) > Zx) return !1;
  const u = qa(l.rotation), h = Ne(l, { x: u.x * 50, y: u.y * 50 }), f = r.rooms.flatMap(
    (x) => x.doors.filter((y) => !c || y.style === "opening").map((y) => {
      const { a: v, b: j, length: C } = Lt(x, y.segment);
      return { at: Vs(x, y), half: y.width / 2 + 100, along: { x: (j.x - v.x) / (C || 1), y: (j.y - v.y) / (C || 1) } };
    })
  ), g = (x, y) => f.some(({ at: v, half: j, along: C }) => {
    const P = Ke(x, v);
    return Math.abs(y.x * C.y - y.y * C.x) < 0.3 * Math.hypot(y.x, y.y) && Math.abs(P.x * C.x + P.y * C.y) <= j && Math.abs(P.x * C.y - P.y * C.x) < wf;
  });
  return r.rooms.every(
    (x) => x.points.every((y, v) => {
      const j = x.points[(v + 1) % x.points.length], C = eg(h, o, y, j);
      return !C || Fe(C, o) < 50 || g(C, Ke(j, y));
    })
  );
}, eg = (r, l, o, c) => {
  const u = Ke(l, r), h = Ke(c, o), f = u.x * h.y - u.y * h.x;
  if (Math.abs(f) < 1e-9) return null;
  const g = ((o.x - r.x) * h.y - (o.y - r.y) * h.x) / f, x = ((o.x - r.x) * u.y - (o.y - r.y) * u.x) / f;
  return g > 0 && g < 1 && x >= 0 && x <= 1 ? { x: r.x + u.x * g, y: r.y + u.y * g } : null;
}, hi = (r, l) => {
  const o = r.reduce((y, v) => y + v.weight, 0), c = (y) => ({
    x: r.reduce((v, j) => v + j.weight * y(j).x, 0) / o,
    y: r.reduce((v, j) => v + j.weight * y(j).y, 0) / o
  }), u = l ? { x: 0, y: 0 } : c((y) => y.from), h = l ?? c((y) => y.to);
  let f = 0, g = 0;
  for (const y of r) {
    const v = Ke(y.from, u), j = Ke(y.to, h);
    f += y.weight * (v.x * j.x + v.y * j.y), g += y.weight * (v.x * j.y - v.y * j.x);
  }
  const x = Math.atan2(g, f) * 180 / Math.PI;
  return { ...Ke(h, Dt(u, x)), rotation: x };
}, tg = (r) => 100 + 0.04 * Math.hypot(r.x, r.y) + 12 * Math.max(0, Ni(r) - 30), Wh = 150, ng = 3, rg = 150, sg = 6, lg = 60, ig = 500, og = 900, ag = 45, cg = 600, ug = (r, l) => {
  const o = l.map((u) => Ne(Dt(u.from, r.rotation), r)), c = (u) => {
    const h = (y) => y.reduce((v, j) => v + j[u], 0) / y.length, [f, g] = [h(l.map((y) => y.to)), h(o)], x = l.reduce((y, v) => y + (v.to[u] - f) ** 2, 0);
    return l.length < 3 || Math.sqrt(x / l.length) < cg ? 1 : l.reduce((y, v, j) => y + (v.to[u] - f) * (o[j][u] - g), 0) / x;
  };
  return { x: c("x"), y: c("y") };
}, dg = 1.2, hg = 0.83, fg = 400, kf = ({ stretch: r, odd: l, spots: o, error: c }) => {
  const u = ["x", "y"].filter((f) => r[f] > dg || r[f] < hg);
  return u.length === 0 ? l ? "One place does not fit the others. Was it the right one, and is the room drawn in the right size?" : o > 1 && c > fg ? `The places do not fit together, ${(c / 10).toFixed(0)} cm off. Were they the right ones, and is the room drawn in the right size?` : null : `This looks about ${u.map((f) => `${Math.round(Math.abs(r[f] - 1) * 20) * 5}% ${r[f] > 1 ? "larger" : "smaller"} from ${f === "x" ? "left to right" : "top to bottom"}`).join(" and ")} than you drew it. Check the wall lengths in Layout.`;
}, pg = (r, l, o) => {
  let c = o.flatMap((b) => b.seen[l.id] ? [{ from: b.seen[l.id], to: b.at, weight: tg(b.seen[l.id]) ** -2 }] : []);
  if (c.length === 0) return null;
  const u = (b, E) => Fe(Ne(Dt(E.from, b.rotation), b), E.to), h = { from: { x: 0, y: 0 }, to: { x: l.x, y: l.y }, weight: Wh ** -2 }, f = () => {
    let b = hi([...c, h]);
    for (let E = 0; c.length >= 3 && E < 10; E++) {
      const W = Fe(hi(c), l);
      b = hi([...c, { ...h, weight: h.weight / (1 + (W / (ng * Wh)) ** 4) }]);
    }
    return b;
  };
  let g = f(), x = !1;
  const y = c.toSorted((b, E) => u(g, E) - u(g, b))[0];
  c.length >= 3 && u(g, y) > og && (c = c.filter((b) => b !== y), x = !0, g = f());
  const v = Qs(r.rooms, l);
  if (v && v.distance <= lg) {
    const { a: b, b: E } = Lt(v.room, v.segment), W = Os(g, b, E);
    W.distance <= ig && (g = hi(c, W.point));
  }
  const j = (b) => c.reduce((E, W) => E + (u(b, W) / rg) ** 2, 0), C = j(l) - j(g) < sg;
  C && (g = { x: l.x, y: l.y, rotation: l.rotation });
  const P = Math.sqrt(c.reduce((b, E) => b + u(g, E) ** 2, 0) / c.length);
  return {
    ...C ? g : { x: Math.round(g.x), y: Math.round(g.y), rotation: Math.round(xr(g.rotation) * 10) / 10 },
    kept: C,
    error: P,
    spots: c.length,
    sure: c.length > 1 || Math.abs(xr(g.rotation - l.rotation)) <= ag,
    odd: x,
    stretch: ug(g, c)
  };
}, fi = 300, xg = 600, Ya = 500, Nh = 400, gg = 1500, mg = 1500, yg = /^(bed-(single|double|queen|king|super-king)|sofa-[23]seat|armchair|recliner|toilet)$/, jf = (r) => {
  const l = [], o = r.rooms.flatMap(
    (h) => h.doors.map((f) => {
      const { a: g, b: x, length: y } = Lt(h, f.segment), v = Vs(h, f), j = { x: (x.x - g.x) / (y || 1) * (f.width / 2), y: (x.y - g.y) / (y || 1) * (f.width / 2) };
      return [Ke(v, j), Ne(v, j)];
    })
  ), c = (h) => l.every((f) => Fe(f.at, h.at) >= Ya) && l.push(h);
  for (const h of r.rooms)
    for (const f of h.doors) {
      if (f.width > gg) continue;
      const g = Vs(h, f), x = r.rooms.filter((v) => v === h || v.points.some((j, C) => Os(g, Lt(v, C).a, Lt(v, C).b).distance < wf)), y = x.length > 1 ? `between ${x[0].name} and ${x[1].name}` : `of ${h.name}`;
      c({ id: f.id, at: g, name: `Stand in the middle of the doorway ${y}`, rooms: x.map((v) => v.id), rough: !1 });
    }
  const u = (h) => r.furniture.some((f) => {
    const g = Dt(Ke(h, f), -f.rotation);
    return !f.typeId.startsWith("rug") && Math.abs(g.x) < f.width / 2 + 200 && Math.abs(g.y) < f.depth / 2 + 200;
  });
  for (const h of r.rooms)
    h.points.forEach((f, g) => {
      const x = [h.points.at(g - 1), h.points[(g + 1) % h.points.length]].map((C) => ({ length: Fe(C, f), to: Ke(C, f) }));
      if (x.some((C) => C.length < xg) || o.some(([C, P]) => Os(f, C, P).distance < Nh)) return;
      const [y, v] = x.map((C) => ({ x: C.to.x / C.length, y: C.to.y / C.length }));
      if (Math.abs(y.x * v.x + y.y * v.y) > 0.3) return;
      const j = { x: f.x + (y.x + v.x) * fi, y: f.y + (y.y + v.y) * fi };
      !u(j) && xi(r, j) === h && c({ id: `${h.id}/${g}`, at: j, name: `Stand with your back in the marked corner of ${h.name}`, rooms: [h.id], rough: !1 });
    });
  for (const h of r.rooms)
    h.points.forEach((f, g) => {
      const { a: x, b: y, length: v } = Lt(h, g), j = { x: (x.x + y.x) / 2, y: (x.y + y.y) / 2 };
      if (v < mg || o.some(([b, E]) => Os(j, b, E).distance < Nh)) return;
      const C = { x: (x.y - y.y) / v * fi, y: (y.x - x.x) / v * fi }, P = [Ne(j, C), Ke(j, C)].find((b) => xi(r, b) === h);
      P && !u(P) && c({ id: `${h.id}/wall${g}`, at: P, name: `Stand with your back against the middle of the marked wall of ${h.name}`, rooms: [h.id], rough: !0 });
    });
  for (const h of r.furniture) {
    const f = yg.test(h.typeId) && xi(r, h);
    f && c({ id: h.id, at: { x: h.x, y: h.y }, name: `Sit in the middle of the marked ${yf(h.typeId).toLowerCase()} in ${f.name}`, rooms: [f.id], rough: !0 });
  }
  return l;
}, vg = 4, Cf = 700, Mh = 3e3, Ef = (r, l, o, c) => {
  const u = Fe(l, o);
  return u >= Cf && u <= c(l) && xc(r, l, o);
}, Sf = (r, l, o, c) => Ef(r, l, o, c) && xc(r, l, o, !0) && Ni(Dt(Ke(o, l), -l.rotation)) <= qx, Af = (r, l, o) => jf(r).filter((c) => l.some((u) => Sf(r, u, c.at, o))), wg = (r, l, { spots: o, skipped: c }, u) => {
  var v, j;
  const h = (v = o.at(-1)) == null ? void 0 : v.at;
  let f = null, g = 0.15;
  const x = jf(r), y = ((j = x.find((C) => h && Fe(C.at, h) < Ya)) == null ? void 0 : j.rooms) ?? [];
  for (const C of x) {
    if (c.includes(C.id) || o.some((E) => Fe(E.at, C.at) < Ya)) continue;
    const b = l.reduce((E, W) => {
      const N = o.filter((he) => he.seen[W.id]);
      if (N.length >= vg || !Sf(r, W, C.at, u)) return E;
      const J = Math.min(Mh, ...N.map((he) => Fe(he.at, C.at))) / Mh;
      return E + J * 3 / (2 + N.length);
    }, 0) * (C.rooms.some((E) => y.includes(E)) ? 1.3 : 1) * (C.rough ? 0.6 : 1);
    b > g && ([f, g] = [C, b]);
  }
  return f;
}, Mi = (r, l) => l ? r.sensors.filter((o) => o.id === l) : r.sensors, Si = (r, l, o = de.get()) => Mi(r, l).filter((c) => {
  var h;
  const u = (h = o.sensors) == null ? void 0 : h.find((f) => f.id === c.id);
  return u && !Kn(o, u) && Ei(o.states, u) !== null;
}), bf = (r, l) => {
  const { spots: o, skipped: c, picked: u } = Te.use((f) => f), h = de.use((f) => Si(r, l, f).map((g) => g.id).join());
  return X.useMemo(() => {
    const f = Si(r, l), g = Af(r, f, Ai);
    return { next: g.find((x) => x.id === u) ?? wg(r, f, { spots: o, skipped: c }, Ai), places: g, sensors: f };
  }, [r, l, h, o, c, u]);
}, gc = () => {
  const { spots: r, busy: l } = Te.get();
  l || Te.set({ spots: r.slice(0, -1) });
}, Ai = (r) => {
  const { sensors: l, states: o } = de.get(), c = l == null ? void 0 : l.find((u) => u.id === r.id);
  return c ? oc(o, c) : 6e3;
}, kg = 1500, Ma = 3e3, _h = 100, jg = 400, Cg = async (r, l, o = r.sensors) => {
  var y;
  Te.set({ busy: l });
  const c = {}, u = Date.now() + kg + Ma;
  for (; Date.now() < u; ) {
    if (await new Promise((v) => setTimeout(v, _h)), Te.get().busy !== l) return "stopped";
    if (!(Date.now() < u - Ma))
      for (const v of o) {
        const j = ac([v], de.get());
        j.length === 1 && Fe(v, l) >= Cf && xc(r, v, l) && (c[y = v.id] ?? (c[y] = [])).push(Dt(Ke(j[0].at, v), -v.rotation));
      }
  }
  Te.set({ busy: null });
  const h = (v) => v.toSorted((j, C) => j - C)[v.length >> 1], f = {};
  let g = !1, x = !1;
  for (const [v, j] of Object.entries(c)) {
    if (j.length < Ma / _h / 2) continue;
    const C = { x: h(j.map((P) => P.x)), y: h(j.map((P) => P.y)) };
    j.filter((P) => Fe(P, C) > jg).length > j.length / 4 ? g = !0 : Ni(C) > Jx ? x = !0 : f[v] = C;
  }
  return Object.keys(f).length === 0 ? g ? "moved" : x ? "edge" : "nobody" : (Te.set({ spots: [...Te.get().spots, { at: l, seen: f }] }), "ok");
}, _a = {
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
}, Df = (r) => {
  var o;
  const l = (o = _a[r]) == null ? void 0 : o.call(_a, {});
  return (l == null ? void 0 : l.props.children) ?? /* @__PURE__ */ s.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, Ff = [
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
], Eg = new Map(Ff.map((r) => [r.id, r.color])), Sg = (r) => Eg.get(r) ?? null, Ur = 90, vn = (r, l = !0) => r.map((o, c) => `${c === 0 ? "M" : "L"}${o.x} ${o.y}`).join("") + (l ? "Z" : ""), _i = ({ at: r, px: l, size: o = 12, className: c = "", children: u }) => /* @__PURE__ */ s.jsx("text", { x: r.x, y: r.y, fontSize: o * l, strokeWidth: 3 * l, className: `label ${c}`, children: u }), Ag = X.memo(({ room: r, selected: l, active: o, live: c }) => {
  const u = (Gr(r.id) ?? 0) > 0 && c, h = Sg(r.material);
  return /* @__PURE__ */ s.jsxs("g", { "data-hit": o ? "room" : void 0, "data-id": r.id, className: o ? "hit" : "quiet", children: [
    /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room" }),
    h && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), fill: h, opacity: 0.3 }),
    u && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room-occupied" }),
    l && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room-selected" })
  ] });
}), bg = ({ floor: r, selected: l, active: o, live: c }) => /* @__PURE__ */ s.jsx("g", { children: r.rooms.map((u) => /* @__PURE__ */ s.jsx(Ag, { room: u, selected: u.id === l, active: o, live: c }, u.id)) }), Dg = ({ room: r, index: l, px: o, selected: c, active: u }) => {
  const h = r.doors[l], { a: f, b: g } = Lt(r, h.segment), x = Math.atan2(g.y - f.y, g.x - f.x) * 180 / Math.PI, y = f.x + (g.x - f.x) * h.position, v = f.y + (g.y - f.y) * h.position, j = h.width / 2, C = kn(r.points) > 0 ? 1 : -1, P = h.swing === "in" ? C : -C, b = (E, W, N) => /* @__PURE__ */ s.jsx(
    "path",
    {
      d: `M${E} ${P * W}L${E} 0M${E} ${P * W}A${W} ${W} 0 0 ${E * P < 0 ? 0 : 1} ${E < 0 ? E + W : E - W} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * o
    },
    N
  );
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${y} ${v}) rotate(${x})`, "data-hit": u ? "door" : void 0, "data-id": h.id, className: `${u ? "hit" : "quiet"} ${c ? "selected" : ""}`, children: [
    /* @__PURE__ */ s.jsx("rect", { x: -j, y: -Ur / 2 - 2, width: h.width, height: Ur + 4, className: "door-gap" }),
    h.style === "single" && b(h.hinge === "left" ? -j : j, h.width, "leaf"),
    h.style === "double" && [b(-j, j, "l"), b(j, j, "r")],
    h.style === "sliding" && /* @__PURE__ */ s.jsx("path", { d: `M${h.hinge === "left" ? -j : 0} ${C * 20}h${j}`, className: "door-leaf", strokeWidth: 4 * o }),
    u && /* @__PURE__ */ s.jsx("rect", { x: -j, y: -Math.max(150, 12 * o), width: h.width, height: 2 * Math.max(150, 12 * o), fill: "transparent" }),
    c && /* @__PURE__ */ s.jsx("rect", { x: -j, y: -Ur, width: h.width, height: Ur * 2, className: "outline", strokeWidth: 2 * o })
  ] });
}, Fg = X.memo(({ floor: r, px: l, selected: o, active: c }) => /* @__PURE__ */ s.jsxs("g", { children: [
  r.rooms.map((u) => /* @__PURE__ */ s.jsx("path", { d: vn(u.points), className: "wall", strokeWidth: Math.max(Ur, 2 * l) }, u.id)),
  r.rooms.flatMap(
    (u) => u.doors.map((h, f) => /* @__PURE__ */ s.jsx(Dg, { room: u, index: f, px: l, selected: h.id === o, active: c }, h.id))
  ),
  r.rooms.map((u) => {
    const h = an(u.points);
    return (h.maxX - h.minX) / l < 60 ? null : /* @__PURE__ */ s.jsx(_i, { at: { x: Kh(u.points).x, y: h.minY + 18 * l + Ur / 2 }, px: l, size: 12, className: "room-name", children: u.name }, u.id);
  })
] })), Wg = X.memo(({ floor: r, px: l, selected: o, active: c }) => /* @__PURE__ */ s.jsx("g", { opacity: c ? 1 : 0.55, children: r.furniture.map((u) => /* @__PURE__ */ s.jsxs(
  "g",
  {
    transform: `translate(${u.x} ${u.y}) rotate(${u.rotation})`,
    "data-hit": c ? "furniture" : void 0,
    "data-id": u.id,
    className: c ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ s.jsx("g", { transform: `scale(${(u.mirrored ? -1 : 1) * (u.width / 100)} ${u.depth / 100}) translate(-50 -50)`, children: Df(u.typeId) }),
      u.id === o && /* @__PURE__ */ s.jsx("rect", { x: -u.width / 2, y: -u.depth / 2, width: u.width, height: u.depth, className: "outline", strokeWidth: 2 * l })
    ]
  },
  u.id
)) })), Ng = X.memo(({ zone: r, px: l, selected: o, active: c, labels: u }) => {
  const h = (Gr(r.id) ?? 0) > 0, f = an(r.points), g = (f.maxX - f.minX) / l;
  return /* @__PURE__ */ s.jsxs(
    "g",
    {
      "data-hit": c ? "zone" : void 0,
      "data-id": r.id,
      className: `zone zone-${r.type} ${h ? "occupied" : ""} ${o ? "selected" : ""} ${c ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "zone-fill", strokeWidth: (o || h ? 2.5 : 1.5) * l }),
        r.type === "exclusion" && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), fill: "url(#hatch)" }),
        u && g > 34 && /* @__PURE__ */ s.jsx(_i, { at: Kh(r.points), px: l, size: 12, className: "zone-name", children: r.name.length * 7 > g ? `${r.name.slice(0, Math.max(2, Math.floor(g / 7) - 1))}…` : r.name })
      ]
    }
  );
}), Bh = ({ floor: r, px: l, selected: o, active: c, labels: u }) => {
  const h = [...r.zones].sort(
    (f, g) => +(f.id === o) - +(g.id === o) || Math.abs(kn(g.points)) - Math.abs(kn(f.points))
  );
  return /* @__PURE__ */ s.jsx("g", { children: h.map((f) => /* @__PURE__ */ s.jsx(
    Ng,
    {
      zone: f,
      px: l,
      selected: f.id === o,
      active: c,
      labels: u
    },
    f.id
  )) });
}, Mg = ({ sensor: r, px: l, strong: o }) => {
  const c = ic(r.id), u = de.use((x) => c ? oc(x.states, c) : 6e3), h = ((c == null ? void 0 : c.fovDeg) ?? 120) / 2 * Math.PI / 180, f = Math.sin(h) * u, g = Math.cos(h) * u;
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${r.x} ${r.y}) rotate(${r.rotation})`, className: `coverage quiet ${o ? "strong" : ""}`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 0L${f} ${g}A${u} ${u} 0 0 1 ${-f} ${g}Z`, strokeWidth: l }),
    o && /* @__PURE__ */ s.jsx("path", { d: `M0 0V${u}`, strokeWidth: l, strokeDasharray: `${6 * l} ${4 * l}`, fill: "none" })
  ] });
}, Ph = ({ floor: r, px: l, selected: o, active: c, coverage: u, part: h }) => {
  const f = ee.use((x) => x.plan), g = de.use((x) => x.sensors);
  return /* @__PURE__ */ s.jsx("g", { children: r.sensors.map((x) => {
    var P;
    const y = x.id === o, v = Wi(f, x.id);
    if (h === "coverage")
      return u || y ? /* @__PURE__ */ s.jsx("g", { style: { color: v }, children: /* @__PURE__ */ s.jsx(Mg, { sensor: x, px: l, strong: y }) }, x.id) : null;
    const j = qa(x.rotation), C = (P = g == null ? void 0 : g.find((b) => b.id === x.id)) == null ? void 0 : P.name;
    return /* @__PURE__ */ s.jsxs("g", { style: { color: v }, "data-hit": c ? "sensor" : void 0, "data-id": x.id, className: `sensor ${c ? "hit" : "quiet"} ${y ? "selected" : ""}`, children: [
      /* @__PURE__ */ s.jsx("circle", { cx: x.x, cy: x.y, r: 16 * l, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${x.x} ${x.y}l${j.x * 14 * l} ${j.y * 14 * l}`, strokeWidth: 4 * l, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ s.jsx("circle", { cx: x.x, cy: x.y, r: 7 * l, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * l }),
      y && C && /* @__PURE__ */ s.jsx(_i, { at: { x: x.x - j.x * 26 * l, y: x.y - j.y * 22 * l }, px: l, children: C })
    ] }, x.id);
  }) });
}, _g = 5 * 6e4, Bg = ({ floor: r, px: l }) => {
  const o = ee.use((b) => b.plan), c = de.use((b) => b), u = Le.use((b) => b.states), h = Le.use((b) => b.at), f = U.use((b) => b.trails), g = U.use((b) => b.raw), x = U.use((b) => b.mode) === "live" && u === null, y = X.useRef(/* @__PURE__ */ new Map()), v = u ? r.sensors.flatMap((b) => {
    var N;
    const E = (N = c.sensors) == null ? void 0 : N.find((J) => J.id === b.id), W = E ? Ei(u, E) ?? Ei(c.states, E) : null;
    return E && W !== null ? uf(b, E, W, (J) => u[J]) : [];
  }) : x && !g ? [] : ac(r.sensors, c), j = x ? $x(c, r.id).map((b) => ({ key: b.id, at: { x: b.x, y: b.y }, sensorId: null, waits: b.waits })) : v;
  X.useEffect(() => y.current.clear(), [f, r.id, u === null, x]);
  const C = h ?? Date.now();
  if (f)
    for (const b of j) {
      const E = y.current.get(b.key) ?? [], W = E.at(-1);
      if (!W || Fe(W.p, b.at) > 60) {
        const N = W && C - W.time < 1500 && Fe(W.p, b.at) < 1500;
        E.push({ p: b.at, time: C, from: N ? W.from : C });
      } else W.time = C;
      y.current.set(b.key, E.filter((N) => C - N.time < _g && N.time <= C));
    }
  const P = (b) => b ? Wi(o, b) : "var(--accent)";
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet", children: [
    f && [...y.current].map(([b, E]) => /* @__PURE__ */ s.jsx(
      "path",
      {
        d: E.map(({ p: W, from: N }, J) => {
          var he;
          return `${((he = E[J - 1]) == null ? void 0 : he.from) === N ? "L" : "M"}${W.x} ${W.y}`;
        }).join(""),
        className: "trail",
        style: { color: P(x ? null : b.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * l
      },
      b
    )),
    x && v.map((b) => /* @__PURE__ */ s.jsx("circle", { cx: b.at.x, cy: b.at.y, r: 5 * l, fill: P(b.sensorId), opacity: 0.7 }, b.key)),
    j.map((b) => /* @__PURE__ */ s.jsxs("g", { className: b.waits ? "person waits" : "person", style: { color: P(b.sensorId), transform: `translate(${b.at.x}px, ${b.at.y}px)` }, children: [
      b.waits && /* @__PURE__ */ s.jsx("title", { children: "Still here: nobody saw them leave" }),
      /* @__PURE__ */ s.jsx("circle", { r: 17 * l, className: "person-halo" }),
      /* @__PURE__ */ s.jsx("circle", { r: 9 * l, className: "person-dot", strokeWidth: 2.5 * l })
    ] }, b.key))
  ] });
}, Pg = ({ floor: r, px: l, sensorId: o }) => {
  const { spots: c, busy: u, cross: h, checked: f } = Te.use((y) => y), { next: g, places: x } = bf(r, o);
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet calibration", children: [
    f && !h && x.map((y) => /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 16 * l, className: "doorway", strokeWidth: 2 * l, strokeDasharray: `${5 * l} ${4 * l}` }, y.id)),
    f && !h && !u && g && /* @__PURE__ */ s.jsx("circle", { cx: g.at.x, cy: g.at.y, r: 16 * l, className: "target", strokeWidth: 3 * l }),
    c.map((y, v) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 11 * l, className: "spot" }),
      /* @__PURE__ */ s.jsx("text", { x: y.at.x, y: y.at.y + 4 * l, fontSize: 12 * l, textAnchor: "middle", className: "spot-number", children: v + 1 })
    ] }, v)),
    u && /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: 14 * l, className: "measuring", strokeWidth: 4 * l })
  ] });
}, Ba = 4e-3, zh = 1.5, $h = 50, zg = 10, Qa = 40;
let Wf = { x: 0, y: 0 };
const $g = () => Wf, Ls = { x: null, y: null }, Nf = window.matchMedia("(pointer: coarse)").matches, fr = Nf ? 22 : 12, Lg = Nf ? 10 : 4, Tg = () => {
  var r;
  return U.get().dialog !== null || ((r = document.activeElement) == null ? void 0 : r.closest("input, select")) != null;
}, Mf = (r) => {
  const l = pc.find((o) => o.id === r);
  return { width: (l == null ? void 0 : l.defaultWidth) ?? 600, depth: (l == null ? void 0 : l.defaultDepth) ?? 600 };
}, Rg = () => {
  const r = pf(), { mode: l, selection: o, corner: c, tool: u, draft: h, coverage: f, furniture: g, fit: x } = U.use((O) => O), y = X.useRef(null), [v, j] = X.useState({ width: 0, height: 0 }), [C, P] = X.useState({ x: 0, y: 0, scale: 0.08 }), [b, E] = X.useState(null), [W, N] = X.useState(null), [J, he] = X.useState(Ls), se = X.useRef(C);
  se.current = C, Wf = { x: (v.width / 2 - C.x) / C.scale, y: (v.height / 2 - C.y) / C.scale };
  const H = X.useRef(/* @__PURE__ */ new Map()), le = X.useRef(null), ye = X.useRef(!1), ie = 1 / C.scale;
  X.useEffect(() => {
    const O = new ResizeObserver(([z]) => j({ width: z.contentRect.width, height: z.contentRect.height }));
    return O.observe(y.current), () => O.disconnect();
  }, []);
  const rt = X.useRef(!1), st = X.useRef({ request: "", size: v });
  X.useEffect(() => {
    if (!r || v.width === 0) return;
    const O = `${r.id}/${x}`, z = st.current;
    if (z.request === O && (z.size === v || rt.current)) return;
    st.current = { request: O, size: v }, rt.current = !1;
    const $ = [...r.rooms.flatMap((ne) => ne.points), ...r.zones.flatMap((ne) => ne.points), ...r.sensors], T = $.length > 0 ? an($) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, re = Math.min(60, v.width * 0.08), oe = Math.min(
      0.4,
      Math.max(Ba, Math.min((v.width - 2 * re) / Math.max(1, T.maxX - T.minX), (v.height - 2 * re) / Math.max(1, T.maxY - T.minY)))
    );
    P({
      scale: oe,
      x: v.width / 2 - (T.minX + T.maxX) / 2 * oe,
      y: v.height / 2 - (T.minY + T.maxY) / 2 * oe
    });
  }, [r, v, x]);
  const Ve = (O) => {
    const z = y.current.getBoundingClientRect();
    return { x: O.clientX - z.left, y: O.clientY - z.top };
  }, Ye = (O) => {
    const z = se.current;
    return { x: (O.x - z.x) / z.scale, y: (O.y - z.y) / z.scale };
  }, Ge = X.useCallback((O, z) => {
    rt.current = !0, P(($) => {
      const T = Math.min(zh, Math.max(Ba, $.scale * z)), re = T / $.scale;
      return { scale: T, x: O.x - (O.x - $.x) * re, y: O.y - (O.y - $.y) * re };
    });
  }, []);
  X.useEffect(() => {
    const O = y.current, z = ($) => {
      $.preventDefault(), Ge(Ve($), Math.exp(-$.deltaY * ($.ctrlKey ? 0.01 : 15e-4)));
    };
    return O.addEventListener("wheel", z, { passive: !1 }), () => O.removeEventListener("wheel", z);
  }, [Ge]);
  const Ie = (O, z, $) => {
    if (!U.get().snap || $.altKey)
      return he(Ls), { x: 0, y: 0 };
    const T = Gx(O, z, zg / se.current.scale, $h);
    return he({ x: T.x, y: T.y }), T.delta;
  }, Nt = (O) => {
    const z = $s(mi(), /* @__PURE__ */ new Set(), O === "zone"), $ = U.get().draft;
    return { xs: [...z.xs, ...$.map((T) => T.x)], ys: [...z.ys, ...$.map((T) => T.y)] };
  }, lt = (O, z, $) => {
    const T = Ve(O), re = Ye(T);
    let oe = !1;
    return {
      move: (ne, Z) => {
        var V;
        !oe && Fe(Ve(Z), T) < Lg || (oe || (V = $.begin) == null || V.call($), oe = !0, z(ne, Ke(ne, re), Z));
      },
      end: (ne) => {
        var Z, V;
        return oe ? (Z = $.done) == null ? void 0 : Z.call($, ne) : (V = $.click) == null ? void 0 : V.call($, ne);
      },
      cancel: () => {
        var ne;
        oe && ((ne = $.cancel) == null || ne.call($));
      }
    };
  }, Ce = (O, z) => {
    const $ = Ve(O), T = se.current;
    return lt(
      O,
      (re, oe, ne) => {
        const Z = Ve(ne);
        rt.current = !0, P({ ...T, x: T.x + Z.x - $.x, y: T.y + Z.y - $.y });
      },
      { click: z }
    );
  }, I = (O, z, $, T) => lt(O, (re, oe, ne) => Dx(z, (Z) => $(Z, oe, re, ne)), {
    begin: bx,
    click: T,
    done: () => Ch(!0),
    cancel: () => Ch(!1)
  }), ue = (O, z, $, T, re) => {
    const oe = $.kind === "room", ne = oe ? z.rooms.find((je) => je.id === $.id) : z.zones.find((je) => je.id === $.id);
    if (!ne) return null;
    const Z = $s(z, /* @__PURE__ */ new Set([$.id]), !oe), V = ne.points, ge = (je) => {
      const me = V.filter((Me, Je) => !je.includes(Je));
      return { xs: [...Z.xs, ...me.map((Me) => Me.x)], ys: [...Z.ys, ...me.map((Me) => Me.y)] };
    }, _e = (je, me) => oe ? Ja(je, $.id, (Me) => tc(Me, me)) : Us(je, $.id, { points: me });
    if (T === "wall") {
      const je = (re + 1) % V.length;
      return I(O, z.id, (me, Me, Je, ut) => {
        const Mt = kh(V, re, Me), ft = Ie([Mt[re]], ge([re, je]), ut);
        return _e(me, kh(V, re, Ne(Me, ft)));
      });
    }
    if (T === "middle" && V.length >= hr)
      return nt(`At most ${hr} corners.`, !0), null;
    const qe = T === "middle" ? re + 1 : re;
    return I(
      O,
      z.id,
      (je, me, Me, Je) => {
        const ut = Ne(Me, Ie([Me], ge(T === "middle" ? [] : [re]), Je));
        return _e(je, T === "middle" ? px(V, re, ut) : V.map((Mt, ft) => ft === qe ? ut : Mt));
      },
      () => U.set({ corner: T === "corner" && U.get().corner !== re ? re : null })
    );
  }, Q = (O, z, $, T, re) => {
    const oe = () => Wt($, T), ne = (o == null ? void 0 : o.id) === T && o.kind === $;
    if ($ === "room" || $ === "zone") {
      if (!ne) return Ce(O, oe);
      const Z = $s(z, /* @__PURE__ */ new Set([T]), $ === "zone");
      if ($ === "zone") {
        const me = z.zones.find((Me) => Me.id === T).points;
        return I(O, z.id, (Me, Je, ut, Mt) => {
          const ft = me.map((Zr) => Ne(Zr, Je)), Zn = Ie(ft, Z, Mt);
          return Us(Me, T, { points: ft.map((Zr) => Ne(Zr, Zn)) });
        });
      }
      const V = z.rooms.find((me) => me.id === T), ge = nc(z, V), _e = bh(z, (me) => me !== T), qe = { xs: [...Z.xs, ..._e.map((me) => me.x)], ys: [...Z.ys, ..._e.map((me) => me.y)] }, je = [...V.points, ...bh(z, (me) => me === T)];
      return I(O, z.id, (me, Me, Je, ut) => {
        const Mt = Ie(je.map((ft) => Ne(ft, Me)), qe, ut);
        return rc(me, T, ge, Ne(Me, Mt));
      });
    }
    if ($ === "door") {
      const Z = z.rooms.flatMap((V) => V.doors).find((V) => V.id === T);
      return I(O, z.id, (V, ge, _e) => Zh(V, Z, _e, 1 / 0) ?? V, oe);
    }
    if ($ === "sensor") {
      const Z = z.sensors.find((V) => V.id === T);
      return re === "turn" ? I(O, z.id, (V, ge, _e, qe) => {
        const je = Ke(_e, Z);
        let me = Math.atan2(-je.x, je.y) * 180 / Math.PI;
        return U.get().snap && !qe.altKey && (me = Math.round(me / 5) * 5), Hs(V, T, { rotation: xr(Math.round(me * 10) / 10) });
      }) : I(
        O,
        z.id,
        (V, ge, _e, qe) => {
          const je = Ne(Z, ge), me = Ie([je], $s(z, /* @__PURE__ */ new Set(), !1), qe);
          return Hs(V, T, Ne(je, me));
        },
        oe
      );
    }
    if ($ === "furniture") {
      const Z = z.furniture.find((V) => V.id === T);
      if (re === "turn")
        return I(O, z.id, (V, ge, _e, qe) => {
          const je = Ke(_e, Z);
          let me = Math.atan2(je.x, -je.y) * 180 / Math.PI;
          return U.get().snap && !qe.altKey && (me = Math.round(me / 15) * 15), Is(V, T, { rotation: xr(Math.round(me)) });
        });
      if (re === "size") {
        const [V, ge] = [Number(O.target instanceof Element && O.target.getAttribute("data-sx")), Number(O.target instanceof Element && O.target.getAttribute("data-sy"))], _e = Ne(Z, Dt({ x: -V * Z.width / 2, y: -ge * Z.depth / 2 }, Z.rotation));
        return I(O, z.id, (qe, je, me) => {
          const Me = Dt(Ke(me, _e), -Z.rotation), Je = U.get().snap ? $h : 10, ut = Math.max(100, Math.round(Me.x * V / Je) * Je), Mt = Math.max(100, Math.round(Me.y * ge / Je) * Je), ft = Ne(_e, Dt({ x: V * ut / 2, y: ge * Mt / 2 }, Z.rotation));
          return Is(qe, T, { ...ft, width: ut, depth: Mt });
        });
      }
      return I(
        O,
        z.id,
        (V, ge, _e, qe) => {
          const je = Ne(Z, ge), me = Math.abs(Z.rotation % 180) === 90, [Me, Je] = me ? [Z.depth, Z.width] : [Z.width, Z.depth], ut = [{ x: je.x - Me / 2, y: je.y - Je / 2 }, { x: je.x + Me / 2, y: je.y + Je / 2 }];
          return Is(V, T, Ne(je, Ie(ut, $s(z, /* @__PURE__ */ new Set(), !1), qe)));
        },
        oe
      );
    }
    return null;
  }, S = (O, z, $) => {
    const T = Qa / se.current.scale;
    switch ($.kind) {
      case "draw": {
        const re = $.what, oe = (Z) => re === "room" ? xf(z, Z) : gf(z, re, Z), ne = Nt(re === "room" ? "room" : "zone");
        if ($.shape === "box") {
          const Z = Ye(Ve(O)), V = Ne(Z, Ie([Z], ne, O));
          let ge = V;
          return lt(
            O,
            (_e, qe, je) => {
              ge = Ne(_e, Ie([_e], ne, je)), N({ a: V, b: ge });
            },
            {
              done: () => {
                N(null), Math.min(Math.abs(ge.x - V.x), Math.abs(ge.y - V.y)) >= 100 && oe(qh(V, ge));
              },
              cancel: () => N(null),
              click: () => nt("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return Ce(O, (Z) => {
          const V = U.get().draft;
          if (V.length >= 3 && Fe(Z, V[0]) * se.current.scale < fr) return oe(V);
          if (V.length >= hr) return nt(`At most ${hr} corners.`, !0);
          U.set({ draft: [...V, Ne(Z, Ie([Z], ne, O))] });
        });
      }
      case "door":
        return Ce(O, (re) => {
          Qx(z, re, T) || nt("Click on a wall to put a door there.");
        });
      case "furniture":
        return Ce(O, (re) => Yx(z, $.typeId, Mf($.typeId), re));
      case "sensor":
        return Ce(O, (re) => Vx(z, $.sensorId, re, T));
      case "calibrate":
        return Ce(O, (re) => {
          const { checked: oe, cross: ne, busy: Z, skipped: V } = Te.get();
          if (!oe || ne || Z) return;
          const ge = Af(z, Si(z, $.sensorId), Ai).toSorted((_e, qe) => Fe(_e.at, re) - Fe(qe.at, re))[0];
          ge && Fe(ge.at, re) <= T ? Te.set({ picked: ge.id, skipped: V.filter((_e) => _e !== ge.id) }) : nt("Tap a dashed circle, or choose Another place.");
        });
      default:
        return Ce(O, Hr);
    }
  }, M = () => {
    const [O, z] = [...H.current.values()], $ = se.current, T = { x: (O.x + z.x) / 2, y: (O.y + z.y) / 2 }, re = Math.max(1, Fe(O, z));
    return {
      move: () => {
        const [oe, ne] = [...H.current.values()];
        if (!oe || !ne) return;
        const Z = Math.min(zh, Math.max(Ba, $.scale * Fe(oe, ne) / re)), V = Z / $.scale;
        rt.current = !0, P({ scale: Z, x: (oe.x + ne.x) / 2 - (T.x - $.x) * V, y: (oe.y + ne.y) / 2 - (T.y - $.y) * V });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, pe = (O) => {
    var V, ge;
    const z = O.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const $ = mi();
    if (!$ || z.button > 1) return;
    try {
      y.current.setPointerCapture(z.pointerId);
    } catch {
    }
    if (H.current.set(z.pointerId, Ve(z)), H.current.size > 1) {
      (V = le.current) == null || V.cancel(), le.current = H.current.size === 2 ? M() : null;
      return;
    }
    if ((ge = le.current) == null || ge.cancel(), z.button === 1 || ye.current) {
      le.current = Ce(z);
      return;
    }
    const { tool: T, selection: re } = U.get();
    if (T.kind !== "select") {
      le.current = S(z, $, T);
      return;
    }
    const oe = z.target.closest("[data-hit]"), ne = oe == null ? void 0 : oe.getAttribute("data-hit"), Z = oe == null ? void 0 : oe.getAttribute("data-id");
    ne === "outline" && re ? le.current = ue(z, $, re, oe.getAttribute("data-part"), Number(oe.getAttribute("data-i"))) : ne && Z ? le.current = dc(ne) ? Q(z, $, ne, Z, oe.getAttribute("data-part") ?? void 0) : Ce(z, () => Wt(ne, Z)) : le.current = Ce(z, Hr);
  }, xe = (O) => {
    var re;
    const z = O.nativeEvent, $ = Ye(Ve(z));
    if (H.current.has(z.pointerId) && z.pointerType === "mouse" && z.buttons === 0) return we(O, !1);
    if (H.current.has(z.pointerId)) {
      H.current.set(z.pointerId, Ve(z)), (re = le.current) == null || re.move($, z);
      return;
    }
    const T = U.get().tool;
    T.kind === "draw" ? E(Ne($, Ie([$], Nt(T.what === "room" ? "room" : "zone"), z))) : T.kind !== "select" && E($);
  }, we = (O, z) => {
    const $ = O.nativeEvent;
    if (!H.current.delete($.pointerId)) return;
    const T = le.current;
    le.current = null, z ? T == null || T.cancel() : T == null || T.end(Ye(Ve($))), he(Ls);
  };
  if (X.useEffect(() => {
    u.kind === "select" && (E(null), he(Ls));
  }, [u]), X.useEffect(() => {
    const O = ($) => {
      var Z;
      if (Tg()) return;
      const T = U.get(), re = mi(), oe = $.metaKey || $.ctrlKey, ne = $.key.toLowerCase();
      if (ne === " ") {
        ye.current = !0, document.activeElement === document.body && $.preventDefault();
        return;
      }
      if (oe && (ne === "z" || ne === "y") && T.mode === "live")
        $.preventDefault();
      else if (oe && (ne === "z" || ne === "y") && T.tool.kind === "calibrate")
        $.preventDefault(), ne === "z" && !$.shiftKey && gc();
      else if (oe && ne === "z")
        $.preventDefault(), $.shiftKey ? Ra() : of();
      else if (oe && ne === "y")
        $.preventDefault(), Ra();
      else if (oe && ne === "d")
        $.preventDefault(), re && T.mode === "layout" && ((Z = T.selection) == null ? void 0 : Z.kind) === "furniture" && mf(re, T.selection.id);
      else {
        if (oe)
          return;
        if (ne === "escape")
          le.current ? (le.current.cancel(), le.current = null, he(Ls)) : T.tool.kind !== "select" ? Zs() : Hr();
        else if (ne === "enter" && T.tool.kind === "draw") Xa();
        else if ((ne === "backspace" || ne === "delete") && T.draft.length > 0) U.set({ draft: T.draft.slice(0, -1) });
        else if (ne === "backspace" || ne === "delete")
          re && T.selection && mc(re, T.selection);
        else if (ne.startsWith("arrow") && re && T.selection) {
          const V = $.shiftKey ? 100 : 10, ge = { arrowleft: { x: -V, y: 0 }, arrowright: { x: V, y: 0 }, arrowup: { x: 0, y: -V }, arrowdown: { x: 0, y: V } }[ne];
          ge && Og(re, T.selection, ge) && $.preventDefault();
        }
      }
    }, z = ($) => {
      $.key === " " && (ye.current = !1);
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", z), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", z);
    };
  }, []), !r) return /* @__PURE__ */ s.jsx("svg", { ref: y, className: "canvas" });
  const ke = (o == null ? void 0 : o.kind) === "room" && l === "layout" ? r.rooms.find((O) => O.id === o.id) : (o == null ? void 0 : o.kind) === "zone" && l === "zones" ? r.zones.find((O) => O.id === o.id) : void 0, Ae = (O) => (o == null ? void 0 : o.kind) === O ? o.id : null, be = u.kind === "calibrate" ? u.sensorId : Ae("sensor"), Ee = u.kind === "select", it = 1e3, Gn = l === "layout" || l === "sensors";
  return /* @__PURE__ */ s.jsxs(
    "svg",
    {
      ref: y,
      className: `canvas ${Ee ? "" : "drawing"}`,
      onPointerDown: pe,
      onPointerMove: xe,
      onPointerUp: (O) => we(O, !1),
      onPointerCancel: (O) => we(O, !0),
      onPointerLeave: () => H.current.size === 0 && E(null),
      onDoubleClick: () => u.kind === "draw" && Xa(),
      role: "application",
      "aria-label": `Floor plan of ${r.name}`,
      children: [
        /* @__PURE__ */ s.jsxs("defs", { children: [
          /* @__PURE__ */ s.jsx("pattern", { id: "grid", width: it, height: it, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("path", { d: `M${it} 0H0V${it}`, className: "grid-line", strokeWidth: ie }) }),
          /* @__PURE__ */ s.jsx("pattern", { id: "hatch", width: 9 * ie, height: 9 * ie, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ s.jsx("path", { d: `M0 0V${9 * ie}`, stroke: "currentColor", strokeWidth: 2.5 * ie, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ s.jsxs("g", { transform: `translate(${C.x} ${C.y}) scale(${C.scale})`, children: [
          C.scale > 0.012 && /* @__PURE__ */ s.jsx("rect", { x: -C.x * ie, y: -C.y * ie, width: v.width * ie, height: v.height * ie, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ s.jsx(bg, { floor: r, px: ie, selected: Ae("room"), active: Ee && l === "layout", live: l === "live" }),
          /* @__PURE__ */ s.jsx(Ph, { part: "coverage", floor: r, px: ie, selected: be, active: !1, coverage: f }),
          g && /* @__PURE__ */ s.jsx(Wg, { floor: r, px: ie, selected: Ae("furniture"), active: Ee && l === "layout" }),
          !Gn && /* @__PURE__ */ s.jsx(Bh, { floor: r, px: ie, selected: Ae("zone"), active: Ee, labels: !0 }),
          /* @__PURE__ */ s.jsx(Fg, { floor: r, px: ie, selected: Ae("door"), active: Ee && l === "layout" }),
          Gn && /* @__PURE__ */ s.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ s.jsx(Bh, { floor: r, px: ie, selected: null, active: !1, labels: !1 }) }),
          ke && /* @__PURE__ */ s.jsx(Ug, { points: ke.points, px: ie, walls: o.kind === "room", chosen: c }),
          /* @__PURE__ */ s.jsx(Ph, { part: "icons", floor: r, px: ie, selected: be, active: Ee && l === "sensors", coverage: f }),
          Ee && l === "layout" && (o == null ? void 0 : o.kind) === "furniture" && /* @__PURE__ */ s.jsx(Hg, { floor: r, id: o.id, px: ie }),
          Ee && l === "sensors" && (o == null ? void 0 : o.kind) === "sensor" && /* @__PURE__ */ s.jsx(Vg, { floor: r, id: o.id, px: ie }),
          /* @__PURE__ */ s.jsx(Bg, { floor: r, px: ie }),
          u.kind === "calibrate" && /* @__PURE__ */ s.jsx(Pg, { floor: r, px: ie, sensorId: u.sensorId }),
          /* @__PURE__ */ s.jsx(Yg, { tool: u, draft: h, hover: b, box: W, floor: r, px: ie }),
          J.x !== null && /* @__PURE__ */ s.jsx("path", { d: `M${J.x} ${-C.y * ie}v${v.height * ie}`, className: "guide", strokeWidth: ie }),
          J.y !== null && /* @__PURE__ */ s.jsx("path", { d: `M${-C.x * ie} ${J.y}h${v.width * ie}`, className: "guide", strokeWidth: ie })
        ] }),
        u.kind === "calibrate" && /* @__PURE__ */ s.jsx(Qg, { x: v.width / 2, y: v.height / 2 }),
        /* @__PURE__ */ s.jsx(Xg, { scale: C.scale, height: v.height })
      ]
    }
  );
}, Xa = () => {
  const { tool: r, draft: l } = U.get(), o = mi(), c = l.filter((u, h) => h === 0 || Fe(u, l[h - 1]) > 20);
  r.kind !== "draw" || !o || c.length < 3 || (r.what === "room" ? xf(o, c) : gf(o, r.what, c));
}, _f = (r) => {
  const { selection: l, corner: o } = U.get();
  !l || o === null || (He(r.id, (c) => {
    if (l.kind === "room") return Ja(c, l.id, (h) => tc(h, wh(h.points, o)));
    const u = c.zones.find((h) => h.id === l.id);
    return u ? Us(c, u.id, { points: wh(u.points, o) }) : c;
  }), U.set({ corner: null }));
}, mc = (r, { kind: l, id: o }) => {
  const { corner: c } = U.get();
  if (dc(l)) {
    if (c !== null) return _f(r);
    He(r.id, (u) => {
      switch (l) {
        case "room":
          return { ...u, rooms: u.rooms.filter((h) => h.id !== o) };
        case "door":
          return { ...u, rooms: u.rooms.map((h) => ({ ...h, doors: h.doors.filter((f) => f.id !== o) })) };
        case "furniture":
          return { ...u, furniture: u.furniture.filter((h) => h.id !== o) };
        case "sensor":
          return { ...u, sensors: u.sensors.filter((h) => h.id !== o) };
        case "zone":
          return { ...u, zones: u.zones.filter((h) => h.id !== o) };
      }
    }), Hr();
  }
}, Og = (r, { kind: l, id: o }, c) => {
  if (!dc(l)) return !1;
  if (l === "zone")
    He(r.id, (u) => Us(u, o, { points: u.zones.find((h) => h.id === o).points.map((h) => Ne(h, c)) }));
  else if (l === "furniture")
    He(r.id, (u) => Is(u, o, Ne(u.furniture.find((h) => h.id === o), c)));
  else if (l === "sensor")
    He(r.id, (u) => {
      const h = u.sensors.find((f) => f.id === o);
      return Hs(u, o, Ne(h, c));
    });
  else if (l === "room")
    He(r.id, (u) => rc(u, o, nc(u, u.rooms.find((h) => h.id === o)), c));
  else return !1;
  return !0;
}, Ig = (r) => `${(r / 1e3).toFixed(2)} m`, Ka = ({ points: r, px: l, closed: o }) => /* @__PURE__ */ s.jsx(s.Fragment, { children: r.slice(0, o ? void 0 : -1).map((c, u) => {
  const h = r[(u + 1) % r.length], f = Fe(c, h);
  return f / l < 44 ? null : /* @__PURE__ */ s.jsx(_i, { at: { x: (c.x + h.x) / 2, y: (c.y + h.y) / 2 - 10 * l }, px: l, size: 11, children: Ig(f) }, u);
}) }), Ug = ({ points: r, px: l, walls: o, chosen: c }) => /* @__PURE__ */ s.jsxs("g", { className: "handles", children: [
  r.map((u, h) => {
    const f = r[(h + 1) % r.length];
    return /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${u.x} ${u.y}L${f.x} ${f.y}`, className: "edge-hit", strokeWidth: fr * l, "data-hit": "outline", "data-part": "wall", "data-i": h }),
      Fe(u, f) / l > 40 && /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": h, className: "handle middle", children: [
        /* @__PURE__ */ s.jsx("circle", { cx: (u.x + f.x) / 2, cy: (u.y + f.y) / 2, r: fr * l, fill: "transparent" }),
        /* @__PURE__ */ s.jsx("circle", { cx: (u.x + f.x) / 2, cy: (u.y + f.y) / 2, r: 3.5 * l, strokeWidth: 1.5 * l })
      ] })
    ] }, h);
  }),
  r.map((u, h) => /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": h, className: `handle ${h === c ? "chosen" : ""}`, children: [
    /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: fr * l, fill: "transparent" }),
    /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: 5.5 * l, strokeWidth: 2 * l })
  ] }, h)),
  o && /* @__PURE__ */ s.jsx(Ka, { points: r, px: l, closed: !0 })
] }), Hg = ({ floor: r, id: l, px: o }) => {
  const c = r.furniture.find((h) => h.id === l);
  if (!c) return null;
  const u = -c.depth / 2 - 26 * o;
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 ${-c.depth / 2}V${u}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ s.jsxs("g", { "data-hit": "furniture", "data-id": l, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: u, r: fr * o, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: u, r: 5.5 * o, strokeWidth: 2 * o })
    ] }),
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([h, f]) => /* @__PURE__ */ s.jsxs("g", { className: "handle", "data-hit": "furniture", "data-id": l, "data-part": "size", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: h * c.width / 2, cy: f * c.depth / 2, r: fr * o, fill: "transparent", "data-sx": h, "data-sy": f }),
      /* @__PURE__ */ s.jsx("circle", { cx: h * c.width / 2, cy: f * c.depth / 2, r: 5 * o, strokeWidth: 2 * o, "data-sx": h, "data-sy": f })
    ] }, `${h}${f}`))
  ] });
}, Vg = ({ floor: r, id: l, px: o }) => {
  const c = r.sensors.find((u) => u.id === l);
  return c ? /* @__PURE__ */ s.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 ${14 * o}V${64 * o}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ s.jsxs("g", { "data-hit": "sensor", "data-id": l, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: fr * o, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: 5.5 * o, strokeWidth: 2 * o })
    ] })
  ] }) : null;
}, Yg = ({ tool: r, draft: l, hover: o, box: c, floor: u, px: h }) => {
  if (c) {
    const f = qh(c.a, c.b);
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: vn(f), strokeWidth: 2 * h }),
      /* @__PURE__ */ s.jsx(Ka, { points: f, px: h, closed: !0 })
    ] });
  }
  if (r.kind === "draw" && r.shape === "corners") {
    const f = o ? [...l, o] : l;
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      f.length > 1 && /* @__PURE__ */ s.jsx("path", { d: vn(f, !1), strokeWidth: 2 * h }),
      /* @__PURE__ */ s.jsx(Ka, { points: f, px: h, closed: !1 }),
      l.map((g, x) => /* @__PURE__ */ s.jsx("circle", { cx: g.x, cy: g.y, r: (x === 0 && l.length > 2 ? 8 : 4) * h, strokeWidth: 2 * h }, x))
    ] });
  }
  if (!o) return null;
  if (r.kind === "door") {
    const f = Qs(u.rooms, o);
    return f && f.distance < Qa * h ? /* @__PURE__ */ s.jsx("circle", { cx: f.point.x, cy: f.point.y, r: 9 * h, className: "ghost quiet", strokeWidth: 2 * h }) : null;
  }
  if (r.kind === "sensor") {
    const f = nf(u.rooms, o, Qa * h) ?? { ...o, rotation: 0 };
    return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${f.x} ${f.y}) rotate(${f.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: h }),
      /* @__PURE__ */ s.jsx("circle", { r: 7 * h, strokeWidth: 2 * h })
    ] });
  }
  if (r.kind === "furniture") {
    const { width: f, depth: g } = Mf(r.typeId);
    return /* @__PURE__ */ s.jsx("rect", { x: o.x - f / 2, y: o.y - g / 2, width: f, height: g, className: "ghost quiet", strokeWidth: 2 * h });
  }
  return null;
}, Qg = ({ x: r, y: l }) => Te.use((o) => o.cross && !o.busy) ? /* @__PURE__ */ s.jsxs("g", { className: "cross quiet", transform: `translate(${r} ${l})`, children: [
  /* @__PURE__ */ s.jsx("circle", { r: 16 }),
  /* @__PURE__ */ s.jsx("path", { d: "M-26 0H-5M5 0H26M0 -26V-5M0 5V26" })
] }) : null, Xg = ({ scale: r, height: l }) => {
  const o = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((c) => c * r >= 50) ?? 2e4;
  return /* @__PURE__ */ s.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${l - 16})`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 -5V0H${o * r}V-5` }),
    /* @__PURE__ */ s.jsx("text", { x: o * r / 2, y: -6, children: o < 1e3 ? `${o / 10} cm` : `${o / 1e3} m` })
  ] });
}, Bf = (r) => r.map((l) => `${l.x},${l.y}`).join(), Kg = (r, l, o) => ({
  name: r.name,
  shape: Bf(r.points),
  doors: r.doors.map((c) => `${c.segment}/${c.position}/${c.width}`).sort().join(),
  area: r.areaId,
  delay: r.offDelay ?? o.offDelay,
  "sitting still": r.hold ?? o.hold,
  floor: l.id
}), Gg = (r, l, o) => {
  var c;
  return {
    name: r.name,
    shape: Bf(r.points),
    floor: l.id,
    ...r.type === "regular" ? { area: r.areaId, delay: r.offDelay ?? o.offDelay } : { sensors: ((c = r.sensorIds) == null ? void 0 : c.toSorted().join()) ?? null }
  };
}, Zg = (r, l, o) => ({
  place: `${r.x},${r.y}`,
  direction: r.rotation,
  floor: l.id,
  settings: JSON.stringify(bi.map((c) => r.settings[c] ?? o.settings[c] ?? null))
}), Lh = (r) => {
  const l = r.floors.flatMap((o) => [
    // A floor without rooms or zones has no entities.
    ...o.rooms.length > 0 || o.zones.some((c) => c.type === "regular") ? [{ kind: "floor", id: o.id, name: o.name, aspects: { name: o.name } }] : [],
    ...o.rooms.map((c) => ({ kind: "room", id: c.id, name: c.name, aspects: Kg(c, o, r.delays) })),
    ...o.zones.map((c) => ({ kind: c.type === "regular" ? "zone" : "exclusion", id: c.id, name: c.name, aspects: Gg(c, o, r.delays) })),
    ...o.sensors.map((c) => ({ kind: "sensor", id: c.id, name: null, aspects: Zg(c, o, r) }))
  ]);
  return new Map(l.map((o) => [`${o.kind}/${o.id}`, o]));
}, qg = (r, l) => {
  const o = Lh(r), c = Lh(l), u = [];
  for (const [h, { kind: f, id: g, name: x, aspects: y }] of c) {
    const v = o.get(h), j = v ? Object.keys(y).filter((C) => y[C] !== v.aspects[C]) : [];
    (!v || j.length > 0) && u.push({ kind: f, id: g, name: x, what: v ? "change" : "add", how: j });
  }
  for (const [h, { kind: f, id: g, name: x }] of o)
    c.has(h) || u.push({ kind: f, id: g, name: x, what: "remove", how: [] });
  return u;
}, Pf = () => {
  const r = ee.use((o) => o.plan), l = ee.use((o) => o.applied);
  return X.useMemo(() => r && l && r !== l ? qg(l, r) : [], [r, l]);
}, Jg = {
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
}, mn = ({ name: r }) => /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("path", { d: Jg[r] }) }), wn = ({ icon: r, label: l, onClick: o, active: c, disabled: u }) => /* @__PURE__ */ s.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": l, title: l, "aria-pressed": c, disabled: u, onClick: o, children: /* @__PURE__ */ s.jsx(mn, { name: r }) }), qs = () => {
  const r = X.useRef(null);
  return X.useEffect(() => {
    r.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ s.jsxs("button", { ref: r, type: "button", className: "back", onClick: Hr, children: [
    /* @__PURE__ */ s.jsx(mn, { name: "back" }),
    "Back"
  ] });
}, yc = ({ label: r, value: l, onSave: o, autoFocus: c }) => {
  const [u, h] = X.useState(l), f = X.useRef(!1);
  X.useEffect(() => h(l), [l]);
  const g = () => {
    const x = u.trim().slice(0, 100), y = !f.current;
    f.current = !1, y && x && x !== l ? o(x) : h(l);
  };
  return /* @__PURE__ */ s.jsxs("label", { className: "field", children: [
    /* @__PURE__ */ s.jsx("span", { children: r }),
    /* @__PURE__ */ s.jsx(
      "input",
      {
        value: u,
        maxLength: 100,
        autoFocus: c,
        onFocus: (x) => c && x.target.select(),
        onChange: (x) => h(x.target.value),
        onBlur: g,
        onKeyDown: (x) => {
          const y = (x.metaKey || x.ctrlKey) && x.key === "z";
          (x.key === "Enter" || y && u === l) && x.currentTarget.blur(), x.key === "Escape" && (f.current = !0, x.currentTarget.blur());
        }
      }
    )
  ] });
}, Yt = ({ label: r, value: l, unit: o, onSave: c, min: u = -1 / 0, max: h = 1 / 0, step: f = 1, decimals: g = 0, disabled: x }) => {
  const y = String(Number(l.toFixed(g))), [v, j] = X.useState(y), [C, P] = X.useState(!1);
  X.useEffect(() => {
    j(y), P(!1);
  }, [y]);
  const b = X.useRef(!1), E = async (J) => {
    if (!b.current) {
      b.current = !0;
      try {
        await c(J);
      } catch {
        j(y);
      } finally {
        b.current = !1;
      }
    }
  }, W = () => {
    const J = Number(v.replace(",", "."));
    if (v.trim() === y) return P(!1);
    if (v.trim() === "" || !Number.isFinite(J) || J < u || J > h) return P(!0);
    P(!1), E(J);
  }, N = `Enter a number${u > -1 / 0 ? ` from ${u}` : ""}${h < 1 / 0 ? ` up to ${h}` : ""}`;
  return /* @__PURE__ */ s.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ s.jsx("span", { children: r }),
    /* @__PURE__ */ s.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ s.jsx(
        "input",
        {
          inputMode: "decimal",
          value: v,
          disabled: x,
          "aria-invalid": C,
          title: C ? N : void 0,
          onChange: (J) => j(J.target.value),
          onBlur: W,
          onKeyDown: (J) => {
            if (J.key === "Enter" && W(), J.key === "Escape" && (j(y), P(!1)), J.key === "ArrowUp" || J.key === "ArrowDown") {
              J.preventDefault();
              const he = Math.min(h, Math.max(u, l + (J.key === "ArrowUp" ? f : -f)));
              he !== l && E(he);
            }
          }
        }
      ),
      /* @__PURE__ */ s.jsx("small", { children: o })
    ] }),
    C && /* @__PURE__ */ s.jsx("em", { className: "problem", children: N })
  ] });
}, Js = ({ label: r, value: l, options: o, onChange: c, disabled: u }) => /* @__PURE__ */ s.jsxs("label", { className: "field", children: [
  /* @__PURE__ */ s.jsx("span", { children: r }),
  /* @__PURE__ */ s.jsx("select", { value: l, disabled: u, onChange: (h) => c(h.target.value), children: o.map((h) => /* @__PURE__ */ s.jsx("option", { value: h.value, disabled: h.disabled, children: h.label }, h.value)) })
] }), $t = ({ label: r, hint: l, checked: o, onChange: c, disabled: u }) => /* @__PURE__ */ s.jsxs("label", { className: "toggle", children: [
  /* @__PURE__ */ s.jsx("input", { type: "checkbox", role: "switch", checked: o, disabled: u, onChange: (h) => c(h.target.checked) }),
  /* @__PURE__ */ s.jsxs("span", { children: [
    r,
    l && /* @__PURE__ */ s.jsx("small", { children: l })
  ] })
] }), Ft = ({ title: r, children: l, action: o }) => /* @__PURE__ */ s.jsxs("section", { children: [
  /* @__PURE__ */ s.jsxs("header", { children: [
    /* @__PURE__ */ s.jsx("h3", { children: r }),
    o
  ] }),
  l
] }), Bi = ({ title: r, onClose: l, children: o, footer: c, wide: u }) => {
  const h = X.useRef(null), f = X.useId();
  return X.useEffect(() => {
    const g = h.current;
    g.open || g.showModal();
    const x = () => g.showModal();
    return g.addEventListener("close", x), () => {
      g.removeEventListener("close", x), g.close();
    };
  }, []), /* @__PURE__ */ s.jsx(
    "dialog",
    {
      ref: h,
      className: u ? "wide" : "",
      "aria-labelledby": f,
      onCancel: (g) => {
        g.preventDefault(), l();
      },
      onPointerDown: (g) => g.target === h.current && l(),
      children: /* @__PURE__ */ s.jsxs("div", { className: "dialog-body", children: [
        /* @__PURE__ */ s.jsxs("header", { children: [
          /* @__PURE__ */ s.jsx("h2", { id: f, children: r }),
          /* @__PURE__ */ s.jsx(wn, { icon: "close", label: "Close", onClick: l })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "dialog-content", children: o }),
        c && /* @__PURE__ */ s.jsx("footer", { children: c })
      ] })
    }
  );
}, Th = ({ icon: r, label: l, children: o }) => {
  const [c, u] = X.useState(!1), h = X.useRef(null);
  return X.useEffect(() => {
    if (!c) return;
    const f = (x) => {
      var y;
      (y = h.current) != null && y.contains(x.target) || u(!1);
    }, g = (x) => x.key === "Escape" && u(!1);
    return window.addEventListener("pointerdown", f, !0), window.addEventListener("keydown", g), () => {
      window.removeEventListener("pointerdown", f, !0), window.removeEventListener("keydown", g);
    };
  }, [c]), /* @__PURE__ */ s.jsxs("div", { className: "menu", ref: h, children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": l, title: l, "aria-expanded": c, onClick: () => u(!c), children: /* @__PURE__ */ s.jsx(mn, { name: r }) }),
    c && /* @__PURE__ */ s.jsx("div", { className: "menu-items", children: o(() => u(!1)) })
  ] });
}, Ys = (r) => bi.includes(r.key), Ga = (r, l) => ({ ...r.settings, ...l.settings }), zf = (r, l) => {
  const { [l]: o, ...c } = r;
  return c;
}, el = (r, l) => !l || af(l) || l.state === "unknown" ? null : r.control === "number" ? Number(l.state) : r.control === "select" ? l.state : l.state === "on", Vr = (r, l = "") => typeof r == "boolean" ? r ? "On" : "Off" : typeof r == "number" ? `${r} ${l}`.trim() : r.trim(), $f = (r, l, o) => {
  var h;
  const c = el(r, l);
  if (c === null || c === o) return null;
  if (r.control === "select") return (h = l.options) != null && h.includes(String(o)) ? o : null;
  if (typeof o != "number" || typeof c != "number") return o;
  const u = Math.max(l.min ?? o, Math.min(l.max ?? o, o));
  return Math.abs(u - c) > (l.step ?? 1) / 2 ? u : null;
}, Lf = (r, l, o, c) => {
  const u = Ga(r, l);
  return o.settings.filter(Ys).flatMap((h) => {
    const f = c[o.entities[h.key]], g = u[h.key];
    if (g === void 0) return [];
    const x = el(h, f), y = x === null ? g : $f(h, f, g);
    return y === null ? [] : [{ key: h.key, label: h.label, from: x, to: y, unit: f == null ? void 0 : f.unit }];
  });
}, pr = () => U.set({ dialog: null }), em = { add: "New", change: "Change", remove: "Remove" }, tm = { floor: "Floor", room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, nm = ({ id: r }) => {
  const l = de.use((u) => u.entities), [o, c] = X.useState([]);
  return X.useEffect(() => {
    let u = !0;
    const h = ["occupancy", "people"].flatMap((f) => l[`${r}-${f}`] ?? []);
    return Promise.all(h.map((f) => kt.usedBy(f))).then(
      (f) => u && c([...new Set(f.flat())]),
      () => {
      }
    ), () => {
      u = !1;
    };
  }, [r, l]), o.length === 0 ? null : /* @__PURE__ */ s.jsxs("em", { className: "problem", children: [
    "Still used by ",
    o.map(rx).join(", "),
    "."
  ] });
}, rm = ({ change: r }) => {
  var g;
  const l = de.use((x) => {
    var y, v;
    return r.kind === "sensor" ? (v = (y = x.sensors) == null ? void 0 : y.find((j) => j.id === r.id)) == null ? void 0 : v.name : void 0;
  }), o = ee.use((x) => x.plan), c = de.use((x) => x), u = r.kind === "sensor" && r.what !== "remove" && o.floors.flatMap((x) => x.sensors).find((x) => x.id === r.id), h = (g = c.sensors) == null ? void 0 : g.find((x) => x.id === r.id), f = r.kind === "floor" || r.kind === "room" || r.kind === "zone";
  return /* @__PURE__ */ s.jsxs("li", { children: [
    /* @__PURE__ */ s.jsx("strong", { children: em[r.what] }),
    /* @__PURE__ */ s.jsxs("span", { children: [
      tm[r.kind],
      " ",
      r.name ?? l ?? "that is not in Home Assistant",
      r.how.length > 0 && /* @__PURE__ */ s.jsx("small", { children: r.how.join(", ") }),
      u && h && Lf(o, u, h, c.states).map((x) => /* @__PURE__ */ s.jsxs("small", { children: [
        x.label,
        ": ",
        x.from === null ? "" : `${Vr(x.from, x.unit)} → `,
        Vr(x.to, x.unit),
        x.from === null && ", once it is back online"
      ] }, x.key)),
      r.what === "remove" && f && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ s.jsx(nm, { id: r.id })
      ] })
    ] })
  ] });
}, sm = () => {
  const [r, l] = X.useState(!1), [o, c] = X.useState(null), u = Pf(), h = async () => {
    l(!0), c(null);
    try {
      await Ex(), pr(), nt("Applied. Home Assistant uses this plan now.");
    } catch (f) {
      c(f.message);
    }
    l(!1);
  };
  return /* @__PURE__ */ s.jsxs(
    Bi,
    {
      title: "Apply to Home Assistant",
      onClose: () => !r && pr(),
      footer: /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: pr, disabled: r, children: "Not now" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: h, disabled: r || u.length === 0, children: r ? "Applying…" : "Apply" })
      ] }),
      children: [
        u.length === 0 && /* @__PURE__ */ s.jsx("p", { children: "Home Assistant already uses this plan." }),
        o && /* @__PURE__ */ s.jsx("p", { className: "problem", children: o }),
        /* @__PURE__ */ s.jsx("ul", { className: "changes", children: u.map((f) => /* @__PURE__ */ s.jsx(rm, { change: f }, `${f.kind}/${f.id}`)) })
      ]
    }
  );
}, lm = () => {
  const [r, l] = X.useState(""), o = X.useMemo(() => pc.filter((c) => c.label.toLowerCase().includes(r.trim().toLowerCase())), [r]);
  return /* @__PURE__ */ s.jsxs(Bi, { title: "Add furniture", onClose: pr, wide: !0, children: [
    /* @__PURE__ */ s.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: r, onChange: (c) => l(c.target.value) }),
    Kx.map((c) => {
      const u = o.filter((h) => h.category === c.id);
      return u.length === 0 ? null : /* @__PURE__ */ s.jsxs("section", { children: [
        /* @__PURE__ */ s.jsx("h3", { children: c.label }),
        /* @__PURE__ */ s.jsx("div", { className: "catalog", children: u.map((h) => /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              pr(), mr({ kind: "furniture", typeId: h.id });
            },
            children: [
              /* @__PURE__ */ s.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: Df(h.id) }),
              h.label
            ]
          },
          h.id
        )) })
      ] }, c.id);
    }),
    o.length === 0 && /* @__PURE__ */ s.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, im = () => {
  const r = ee.use((o) => o.plan);
  if (!r) return null;
  const l = (o, c) => Xn((u) => {
    const h = [...u.floors], [f] = h.splice(o, 1);
    return h.splice(o + c, 0, f), { ...u, floors: h };
  });
  return /* @__PURE__ */ s.jsx(
    Bi,
    {
      title: "Floors",
      onClose: pr,
      footer: /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: "primary",
          onClick: () => {
            const o = Xr();
            Fx(o, `Floor ${r.floors.length + 1}`), fc(o);
          },
          children: "Add a floor"
        }
      ),
      children: r.floors.map((o, c) => /* @__PURE__ */ s.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ s.jsx(yc, { label: `${o.rooms.length} rooms, ${o.sensors.length} sensors`, value: o.name, onSave: (u) => He(o.id, (h) => ({ ...h, name: u })) }),
        /* @__PURE__ */ s.jsx(wn, { icon: "up", label: `Move ${o.name} up`, disabled: c === 0, onClick: () => l(c, -1) }),
        /* @__PURE__ */ s.jsx(wn, { icon: "down", label: `Move ${o.name} down`, disabled: c === r.floors.length - 1, onClick: () => l(c, 1) }),
        /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: r.floors.length === 1,
            onClick: () => {
              Xn((u) => ({ ...u, floors: u.floors.filter((h) => h.id !== o.id) })), Cn("layout"), nt(`Removed ${o.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, o.id))
    }
  );
}, Rh = () => {
  var r;
  return new Set((r = ee.get().plan) == null ? void 0 : r.floors.flatMap((l) => l.sensors.map((o) => o.id)));
}, Oh = (r) => {
  const { sensors: l, states: o } = de.get(), c = l == null ? void 0 : l.find((h) => h.id === r.id), u = (c ? Lf(ee.get().plan, r, c, o) : []).filter((h) => h.from !== null);
  return u.length > 0 ? { ...r, settings: Object.fromEntries(u.map((h) => [h.key, h.from])) } : r;
}, om = (r, { offDelay: l }) => {
  const o = (c) => c.offDelay === l ? { ...c, offDelay: null } : c;
  return { ...r, rooms: r.rooms.map(o), zones: r.zones.map(o) };
}, am = ({ floor: r }) => {
  const [l, o] = X.useState(null), [c, u] = X.useState(null), [h, f] = X.useState(/* @__PURE__ */ new Set()), [g] = X.useState(Rh);
  X.useEffect(() => {
    kt.importable().then(
      (E) => {
        o(E), f(new Set(E.filter((W) => !W.floor.sensors.some((N) => g.has(N.id))).map((W) => W.floor.id)));
      },
      (E) => u(E.message)
    );
  }, []);
  const [x, y] = X.useState(!1), v = ee.use((E) => Object.keys(E.plan.settings).length > 0), j = (l == null ? void 0 : l.filter((E) => h.has(E.floor.id))) ?? [], C = j.some((E) => E.floor.sensors.some((W) => !g.has(W.id) && Oh(W) !== W)), P = () => {
    const { delays: E } = ee.get().plan, W = j.map((N) => ({ ...om(N.floor, E), sensors: x ? N.floor.sensors : N.floor.sensors.map(Oh) }));
    He(r.id, (N) => gx(N, W, Rh())), Cn("layout"), U.set({ dialog: null, fit: U.get().fit + 1 }), nt(j.length > 1 ? "Imported. Click a room, then drag it into place: walls and doors line up by themselves." : "Imported.");
  }, b = (E) => {
    const [W] = E.floor.sensors;
    if (E.problem === "ceiling") return "Without its sensor: Presence Pro cannot use sensors on the ceiling";
    if (!W) return "Without a sensor";
    if (g.has(W.id)) return "Its sensor is already on the plan, so only the room is copied";
    const N = j.find((he) => {
      var se;
      return ((se = he.floor.sensors[0]) == null ? void 0 : se.id) === W.id;
    });
    if (N && N !== E) return `Its sensor goes to ${N.floor.name}, so only the room is copied`;
    if (E.problem === "offline") return `Its sensor is offline, so its zones cannot be copied now${v ? ", and it gets your settings for all sensors when it is back" : ""}`;
    const J = E.floor.zones.length;
    return `With its sensor and ${J} zone${J === 1 ? "" : "s"}`;
  };
  return /* @__PURE__ */ s.jsxs(
    Bi,
    {
      title: "Import from Zone Configurator",
      onClose: pr,
      footer: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", disabled: j.length === 0, onClick: P, children: [
        "Import ",
        j.length,
        " room",
        j.length === 1 ? "" : "s"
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
        l == null ? void 0 : l.map((E) => /* @__PURE__ */ s.jsx(
          $t,
          {
            label: E.floor.name,
            hint: b(E),
            checked: h.has(E.floor.id),
            onChange: (W) => f((N) => new Set(W ? [...N, E.floor.id] : [...N].filter((J) => J !== E.floor.id)))
          },
          E.floor.id
        )),
        C && /* @__PURE__ */ s.jsx($t, { label: "Use your settings for all sensors", hint: "Otherwise these sensors keep the ones they have, as their own.", checked: x, onChange: y }),
        l && l.length > 1 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room." })
      ]
    }
  );
}, Tf = 3, Rf = (r = null) => {
  Cn("sensors"), mr({ kind: "calibrate", sensorId: r });
}, Of = (r) => r ? Wt("sensor", r) : Zs();
let Ih = !1;
U.subscribe(() => {
  const r = U.get().tool.kind === "calibrate";
  Ih && !r && Te.set(vf), Ih = r;
});
const cm = async (r, l, o, c) => {
  const u = Si(r, o);
  if (!u.some((f) => Ef(r, f, l, Ai)))
    return nt(`${o ? "The sensor" : "No sensor"} can${o ? "not" : ""} see you well there: it is too close, too far, behind a wall or at the edge of the view. Choose another place.`, !0);
  const h = await Cg(r, l, u);
  h === "ok" && Te.set({ picked: null }), h === "moved" && nt("You moved, or someone else did. Stand still and try again.", !0), h === "edge" && (c && Te.set({ picked: null, skipped: [...Te.get().skipped, c.id] }), nt("You are at the edge of the view there, where radar can be half a metre off, so that place does not count.", !0)), h === "nobody" && nt(`${o ? "This sensor did not see" : "No sensor that can see this place saw"} exactly one person. Are you alone, and is this the right place? Otherwise choose another.`, !0);
}, If = (r, l) => {
  const o = Te.use((c) => c.spots);
  return X.useMemo(
    () => new Map(
      Mi(r, l).flatMap((c) => {
        const u = pg(r, c, o);
        return u ? [[c.id, u]] : [];
      })
    ),
    [r, l, o]
  );
}, um = (r, l, o) => {
  const c = new Map([...l].filter(([, g]) => g.sure)), u = [...c].filter(([, g]) => !g.kept);
  u.length > 0 && He(r.id, (g) => u.reduce((x, [y, { x: v, y: j, rotation: C }]) => Hs(x, y, { x: v, y: j, rotation: C }), g)), Of(o);
  const h = c.size - u.length, f = h > 0 ? `${h} ${h === 1 ? "hangs" : "hang"} the way you drew ${h === 1 ? "it" : "them"}.` : "";
  nt(u.length > 0 ? `Corrected ${u.length} sensor${u.length === 1 ? "" : "s"}. ${f} Walk around to check, then press Apply.` : `Nothing to change: ${f}`);
}, dm = (r) => {
  const [l, o, c] = r.points, u = an(r.points), h = r.points.length === 4 ? [Fe(l, o), Fe(o, c)] : [u.maxX - u.minX, u.maxY - u.minY];
  return `${r.name} ${h.map((f) => (f / 1e3).toFixed(2)).join(" × ")} m`;
}, hm = ({ floor: r, sensorId: l }) => {
  const { spots: o, busy: c, cross: u, checked: h, skipped: f } = Te.use((se) => se), { next: g, sensors: x } = bf(r, l), y = If(r, l), v = Mi(r, l), j = de.use((se) => se.sensors), C = v.length === 0;
  X.useEffect(() => {
    C && Zs();
  }, [C]);
  const P = /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Of(l), children: "Cancel" });
  if (!h) {
    const se = l && !C ? ef(r, v[0]) : null;
    return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        "Are the rooms the right size? ",
        (se ? [se] : r.rooms).map(dm).join(", "),
        ". Everything is measured from the walls you drew."
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => Te.set({ checked: !0 }), children: "Yes, start" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => se ? (Cn("layout"), Wt("room", se.id)) : Cn("layout"), children: "Change the size" }),
      P
    ] });
  }
  const b = (se) => {
    var H;
    return ((H = j == null ? void 0 : j.find((le) => le.id === se.id)) == null ? void 0 : H.name) ?? "an unknown sensor";
  }, E = x.filter((se) => o.filter((H) => H.seen[se.id]).length < Tf).map(b), W = v.filter((se) => !x.includes(se)).map(b), N = x.length === 0 ? "Waiting for the sensor to come back online." : c ? "Stay still, with the phone against your chest…" : u ? "Move and zoom the map until the cross is exactly where you stand." : g ? `${g.name}.` : E.length === 0 ? "That is enough." : `No other place in the drawing helps. Still ${o.length > 0 ? "few spots" : "no spots"} for ${E.join(", ")}: stand anywhere in view and choose Another place.`, J = [...y.values()].map(kf).find(Boolean), he = x.length > 0 && (u || g !== null);
  return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      N,
      W.length > 0 && x.length > 0 && ` Without ${W.join(", ")}, which does not answer now.`
    ] }),
    J && !c && /* @__PURE__ */ s.jsx("span", { className: "problem", children: J }),
    he && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c !== null, onClick: () => void cm(r, u ? $g() : g.at, l, u ? null : g), children: "I'm here" }),
    he && !u && g && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Te.set({ picked: null, skipped: [...f, g.id] }), children: "Skip" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Te.set({ cross: !u, picked: null }), children: u ? "Suggest a place" : "Another place" }),
    o.length > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: he ? "" : "primary", disabled: c !== null || ![...y.values()].some((se) => se.sure), onClick: () => um(r, y, l), children: [
      "Use ",
      o.length,
      " spot",
      o.length === 1 ? "" : "s"
    ] }),
    P
  ] });
}, fm = ({ floor: r, sensorId: l }) => {
  const o = Te.use((g) => g.spots), c = Te.use((g) => g.busy !== null), u = de.use((g) => g.sensors), h = de.use((g) => r.sensors.filter((x) => {
    var y;
    return !Kn(g, (y = g.sensors) == null ? void 0 : y.find((v) => v.id === x.id));
  }).map((x) => x.id).join()), f = If(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: l ? "Calibrate position" : "Calibrate all positions" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "Finds out how ",
      l ? "this sensor really hangs" : "the sensors really hang",
      ". Take your phone with you and go to the places it names. Press the button when you are there, and stay still for 5 seconds, with the phone against your chest. Nobody else should walk around."
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Would you rather stand somewhere else? Tap another dashed circle, or skip the place. Three or four places per sensor are enough. Radar sees one point of your whole body, so 10 or 20 cm does not matter: a sensor only moves when it is clearly drawn wrong." }),
    /* @__PURE__ */ s.jsx(Ft, { title: l ? "Sensor" : "Sensors on this floor", children: Mi(r, l).map((g) => {
      var C;
      const x = f.get(g.id), y = x && Math.hypot(x.x - g.x, x.y - g.y) / 10, v = x && Math.abs((x.rotation - g.rotation + 540) % 360 - 180), j = x && kf(x);
      return /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
        /* @__PURE__ */ s.jsx("span", { className: `dot ${x && x.spots >= Tf ? "on" : ""}` }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          ((C = u == null ? void 0 : u.find((P) => P.id === g.id)) == null ? void 0 : C.name) ?? "Unknown sensor",
          /* @__PURE__ */ s.jsx("small", { children: h.split(",").includes(g.id) ? x ? x.sure ? `${x.spots} spot${x.spots === 1 ? "" : "s"}: ${x.kept ? "hangs the way you drew it" : `turns ${v.toFixed(0)}°, moves ${y.toFixed(0)} cm`}${x.spots > 1 && !j ? `. They fit within ${Math.max(5, Math.round(x.error / 50) * 5)} cm` : ""}` : "One spot does not fit how it is drawn. Add another to be sure." : "No spots yet" : "Offline" }),
          j && /* @__PURE__ */ s.jsx("small", { className: "problem", children: j })
        ] })
      ] }, g.id);
    }) }),
    o.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "row", children: /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c, onClick: gc, children: "Remove the last spot" }) })
  ] });
}, Pa = (r, l = !1) => new Date(r).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: l ? "2-digit" : void 0 }), pm = Array.from({ length: 7 }, (r, l) => l / 6), xm = ({ floor: r }) => {
  const { open: l, loading: o, error: c, hours: u, start: h, end: f, occupancy: g, at: x, playing: y, speed: v } = Le.use((H) => H), j = de.use((H) => H.entities), C = X.useRef(null), P = X.useMemo(() => {
    const H = r.zones.filter((ye) => ye.type === "regular").map((ye) => {
      var ie;
      return { zone: ye, room: (ie = Xs(r, ye)) == null ? void 0 : ie.id };
    });
    return [
      ...r.rooms.flatMap((ye) => [{ item: ye, isZone: !1 }, ...H.filter((ie) => ie.room === ye.id).map(({ zone: ie }) => ({ item: ie, isZone: !0 }))]),
      ...H.filter((ye) => !ye.room).map(({ zone: ye }) => ({ item: ye, isZone: !0 }))
    ].map(({ item: ye, isZone: ie }) => ({
      key: ye.id,
      label: ye.name,
      zone: ie,
      spans: df(g[j[`${ye.id}-occupancy`]], f)
    }));
  }, [r, j, g, f]);
  if (!l) return null;
  const b = f - h, E = (H) => `${(H - h) / b * 100}%`, W = (H) => {
    const le = H.currentTarget.getBoundingClientRect();
    return { time: h + (H.clientX - le.left) / le.width * b, perPixel: b / le.width };
  }, N = (H) => {
    var Ve;
    const { time: le, perPixel: ye } = W(H);
    C.current = H.clientX;
    const ie = [...H.currentTarget.querySelectorAll(".history-row")].findIndex((Ye) => Ye.contains(H.target)), rt = ([Ye, Ge]) => Math.max(Ye - le, le - Ge, 0), [st] = [...((Ve = P[ie]) == null ? void 0 : Ve.spans) ?? []].sort((Ye, Ge) => rt(Ye) - rt(Ge));
    if (st && rt(st) <= 8 * ye) return Ir(Math.min(Math.max(le, st[0] + 200), Math.max(st[0] + 200, st[1] - 200)));
    Ir(le);
  }, J = (H) => {
    H.buttons === 0 && (C.current = null), !(C.current === null || Math.abs(H.clientX - C.current) < 4) && (C.current = -1 / 0, Ir(W(H).time));
  }, he = (H) => {
    const le = Na(H);
    le !== null && Ir(le);
  }, se = (H) => {
    const le = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    H.key in le && (H.preventDefault(), H.stopPropagation(), Ir((x ?? f) + le[H.key]));
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ s.jsx(wn, { icon: "previous", label: "Previous detection", onClick: () => he(-1), disabled: Na(-1) === null }),
      /* @__PURE__ */ s.jsx(wn, { icon: y ? "pause" : "play", label: y ? "Pause" : "Play", onClick: () => Le.set({ playing: !y }), disabled: x === null }),
      /* @__PURE__ */ s.jsx(wn, { icon: "next", label: "Next detection", onClick: () => he(1), disabled: Na(1) === null }),
      /* @__PURE__ */ s.jsx("select", { "aria-label": "Playback speed", value: v, onChange: (H) => Le.set({ speed: Number(H.target.value) }), children: [1, 5, 20].map((H) => /* @__PURE__ */ s.jsxs("option", { value: H, children: [
        H,
        "×"
      ] }, H)) }),
      /* @__PURE__ */ s.jsx("strong", { className: "time", children: x === null ? "Click a detection" : `${new Date(x).toLocaleDateString(void 0, { weekday: "short" })} ${Pa(x, !0)}` }),
      /* @__PURE__ */ s.jsx("span", { className: "hint", role: "status", children: c ?? (o ? "Loading…" : "") }),
      /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ s.jsxs("select", { "aria-label": "Period", value: u, onChange: (H) => void Ha(r, Number(H.target.value)), children: [
        /* @__PURE__ */ s.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Ha(r, u), children: "Refresh" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Fi, children: "Back to live" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ s.jsx("div", { className: "history-labels", children: P.map((H) => /* @__PURE__ */ s.jsx("span", { className: H.zone ? "" : "strong", children: H.label }, H.key)) }),
      /* @__PURE__ */ s.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: N,
          onPointerMove: J,
          onKeyDown: se,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": h,
          "aria-valuemax": f,
          "aria-valuenow": x ?? f,
          "aria-valuetext": x === null ? "Live" : Pa(x, !0),
          children: [
            P.map((H) => /* @__PURE__ */ s.jsx("div", { className: "history-row", children: H.spans.map(([le, ye]) => /* @__PURE__ */ s.jsx("i", { style: { left: E(Math.max(le, h)), width: `${(ye - Math.max(le, h)) / b * 100}%`, background: "var(--accent)", opacity: H.zone ? 0.6 : 1 } }, le)) }, H.key)),
            x !== null && /* @__PURE__ */ s.jsx("b", { className: "history-cursor", style: { left: E(x) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ s.jsx("span", {}),
      /* @__PURE__ */ s.jsx("div", { children: pm.map((H) => /* @__PURE__ */ s.jsx("span", { style: { left: `${H * 100}%` }, children: Pa(h + H * b) }, H)) })
    ] })
  ] });
}, Uh = Qr({ areas: [] }), za = "", Uf = "Someone who is seen walking away does not have to wait for this.", Hf = "Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off.", Vf = ({ item: r, onChange: l }) => {
  const o = Uh.use((h) => h.areas), c = ee.use((h) => h.plan.delays);
  X.useEffect(() => {
    kt.areas().then((h) => Uh.set({ areas: [...h].sort((f, g) => f.name.localeCompare(g.name)) }), () => {
    });
  }, []);
  const u = r.areaId !== null && o.length > 0 && !o.some((h) => h.area_id === r.areaId);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      Js,
      {
        label: "Area in Home Assistant",
        value: r.areaId ?? za,
        options: [
          { value: za, label: "Not set here" },
          ...o.map((h) => ({ value: h.area_id, label: h.name })),
          ...u || o.length === 0 ? r.areaId ? [{ value: r.areaId, label: u ? "Removed area" : r.areaId }] : [] : []
        ],
        onChange: (h) => l({ areaId: h === za ? null : h })
      }
    ),
    /* @__PURE__ */ s.jsx(
      $t,
      {
        label: "Own delay after losing someone",
        hint: `All rooms and zones: ${c.offDelay} s`,
        checked: r.offDelay !== null,
        onChange: (h) => l({ offDelay: h ? c.offDelay : null })
      }
    ),
    r.offDelay !== null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Stays occupied after losing someone", value: r.offDelay, unit: "s", min: 0, max: yi, onSave: (h) => l({ offDelay: h }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Uf })
    ] }),
    r.hold !== void 0 && /* @__PURE__ */ s.jsx(
      $t,
      {
        label: "Own time for someone who sits still",
        hint: `All rooms: ${c.hold} min`,
        checked: r.hold !== null,
        onChange: (h) => l({ hold: h ? c.hold : null })
      }
    ),
    r.hold != null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Stays occupied for someone who sits still", value: r.hold, unit: "min", min: 0, max: vi, onSave: (h) => l({ hold: h }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Hf })
    ] })
  ] });
}, Yf = ({ id: r }) => {
  const l = de.use((u) => u.entities[`${r}-occupancy`]), o = de.use((u) => u.entities[`${r}-people`]), c = Gr(r);
  return l ? /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ s.jsx("span", { className: `dot ${c ? "on" : ""}` }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("code", { children: l }),
      o && /* @__PURE__ */ s.jsx("code", { children: o })
    ] })
  ] }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, vc = ({ floor: r, selection: l, label: o }) => /* @__PURE__ */ s.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      U.set({ corner: null }), mc(r, l);
    },
    children: o
  }
), Qf = ({ floor: r, count: l }) => U.use((c) => c.corner) === null ? null : /* @__PURE__ */ s.jsx("button", { type: "button", disabled: l <= 3, title: l <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => _f(r), children: "Remove this corner" }), gm = ({ floor: r, room: l }) => {
  const o = (c) => He(r.id, (u) => Ja(u, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(qs, {}),
    /* @__PURE__ */ s.jsx(yc, { label: "Room name", value: l.name, onSave: (c) => o((u) => ({ ...u, name: c })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      (Math.abs(kn(l.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ s.jsx(Yf, { id: l.id }),
    /* @__PURE__ */ s.jsx(Vf, { item: l, onChange: (c) => o((u) => ({ ...u, ...c })) }),
    /* @__PURE__ */ s.jsx(Js, { label: "Floor", value: l.material, options: Ff.map((c) => ({ value: c.id, label: c.label })), onChange: (c) => o((u) => ({ ...u, material: c })) }),
    /* @__PURE__ */ s.jsx(Ft, { title: "Wall lengths", children: /* @__PURE__ */ s.jsx("div", { className: "grid-2", children: l.points.map((c, u) => /* @__PURE__ */ s.jsx(
      Yt,
      {
        label: `Wall ${u + 1}`,
        value: Fe(c, l.points[(u + 1) % l.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (h) => o((f) => tc(f, xx(f.points, u, h * 10)))
      },
      `${l.id}${u}`
    )) }) }),
    /* @__PURE__ */ s.jsx(Qf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => He(r.id, (c) => mx(c, l.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ s.jsx(vc, { floor: r, selection: { kind: "room", id: l.id }, label: "Remove room" })
    ] })
  ] });
}, mm = ({ floor: r, door: l, room: o }) => {
  const c = (f) => He(r.id, (g) => fx(g, l.id, f)), { length: u } = Lt(o, l.segment), h = l.style === "single" || l.style === "double";
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(qs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "In ",
      o.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ s.jsx(
      Js,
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
    /* @__PURE__ */ s.jsx(Yt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(u / 10)), onSave: (f) => c({ width: f * 10, position: ec(l.position, f * 10, u) }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      h && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ swing: l.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (l.style === "single" || l.style === "sliding") && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ hinge: l.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ s.jsx(vc, { floor: r, selection: { kind: "door", id: l.id }, label: "Remove door" })
  ] });
}, ym = ({ floor: r, item: l }) => {
  const o = (c) => He(r.id, (u) => Is(u, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(qs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: yf(l.typeId) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx(Yt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ width: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Yt, { label: "Depth", value: l.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ depth: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Yt, { label: "Turned", value: l.rotation, unit: "°", min: -360, max: 360, onSave: (c) => o({ rotation: c }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => o({ mirrored: !l.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => mf(r, l.id), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ s.jsx(vc, { floor: r, selection: { kind: "furniture", id: l.id }, label: "Remove" })
  ] });
}, vm = ({ floor: r }) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
  /* @__PURE__ */ s.jsx("h2", { children: "Layout" }),
  /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and click one to change it. Doors matter: they tell how people can leave a room. Sensors have their own tab." }),
  r.rooms.length > 0 && /* @__PURE__ */ s.jsx(Ft, { title: "Rooms", children: r.rooms.map((l) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Wt("room", l.id), children: [
    /* @__PURE__ */ s.jsx("span", { children: l.name }),
    /* @__PURE__ */ s.jsxs("small", { children: [
      (Math.abs(kn(l.points)) / 1e6).toFixed(1),
      " m²"
    ] })
  ] }, l.id)) })
] }), wm = ({ floor: r }) => {
  const l = U.use((h) => h.selection), o = (l == null ? void 0 : l.kind) === "room" && r.rooms.find((h) => h.id === l.id);
  if (o) return /* @__PURE__ */ s.jsx(gm, { floor: r, room: o });
  const c = (l == null ? void 0 : l.kind) === "door" && r.rooms.find((h) => h.doors.some((f) => f.id === l.id));
  if (c) return /* @__PURE__ */ s.jsx(mm, { floor: r, room: c, door: c.doors.find((h) => h.id === l.id) });
  const u = (l == null ? void 0 : l.kind) === "furniture" && r.furniture.find((h) => h.id === l.id);
  return u ? /* @__PURE__ */ s.jsx(ym, { floor: r, item: u }) : /* @__PURE__ */ s.jsx(vm, { floor: r });
}, wc = ({ setting: r, entity: l, value: o, disabled: c, onSave: u }) => {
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
          onSave: u
        }
      );
    case "select": {
      const h = String(o ?? ""), f = (l == null ? void 0 : l.options) ?? [];
      return /* @__PURE__ */ s.jsx(
        Js,
        {
          label: r.label,
          value: h,
          options: (f.includes(h) ? f : [h, ...f]).map((g) => ({ value: g, label: g })),
          disabled: c,
          onChange: u
        }
      );
    }
    case "button":
      return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c, onClick: () => u(!0), children: r.label });
    default:
      return /* @__PURE__ */ s.jsx($t, { label: r.label, hint: r.description, checked: o === !0, disabled: c, onChange: u });
  }
}, km = ({ info: r, setting: l, offline: o }) => {
  const c = Bx(r.entities[l.key]), u = X.useRef(!1), h = async (g) => {
    try {
      await kt.changeSetting(r, l, g);
    } catch (x) {
      throw nt(`${l.label}: ${x.message}`, !0), x;
    }
  }, f = (g) => {
    u.current || (u.current = !0, h(g).catch(() => {
    }).finally(() => u.current = !1));
  };
  return /* @__PURE__ */ s.jsx(wc, { setting: l, entity: c, value: el(l, c), disabled: o, onSave: l.control === "number" ? h : f });
}, jm = ({ info: r, sensor: l, pose: o }) => {
  const { plan: c, applied: u } = ee.use((y) => y);
  if (!de.use((y) => !Kn(y, r) && Ia(y.states, r).length)) return null;
  const f = Ga(c, l), g = u == null ? void 0 : u.floors.flatMap((y) => y.sensors).find((y) => y.id === l.id), x = { ...g && Ga(u, g), ...f };
  return Ia(de.get().states, r).map(({ setting: y, value: v, why: j }) => {
    const C = () => {
      if (!Ys(y) || x[y.key] === void 0)
        return void kt.changeSetting(r, y, v).catch((P) => nt(`${y.label}: ${P.message}`, !0));
      o({ settings: { ...l.settings, [y.key]: v } }), nt("Press Apply to change it on the sensor.");
    };
    return /* @__PURE__ */ s.jsxs("div", { className: "warning", children: [
      /* @__PURE__ */ s.jsx("p", { children: j }),
      Ys(y) && f[y.key] === v ? /* @__PURE__ */ s.jsx("p", { children: "Press Apply to fix it." }) : /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: C, children: [
        "Set ",
        y.label,
        " to ",
        v
      ] })
    ] }, y.key);
  });
}, Cm = ({ info: r, sensor: l, pose: o }) => {
  const c = ee.use((f) => f.plan), u = de.use((f) => f.states), h = r.settings.filter(Ys);
  return h.length === 0 ? null : /* @__PURE__ */ s.jsxs(Ft, { title: "Tracking", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to give this sensor its own value. Counts after you press Apply." }),
    h.map((f) => {
      const { key: g } = f, x = u[r.entities[g]], y = el(f, x), [v, j] = [l.settings[g], c.settings[g]], C = v ?? j, P = j ?? y, b = [
        j === void 0 ? v === void 0 ? `Stays as it is${y === null ? "" : `: ${Vr(y, x == null ? void 0 : x.unit)}`}` : "" : `All sensors: ${Vr(j, x == null ? void 0 : x.unit)}`,
        C !== void 0 && $f(f, x, C) !== null ? `Now on the sensor: ${Vr(y, x == null ? void 0 : x.unit)}` : ""
      ];
      return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
        /* @__PURE__ */ s.jsx(
          $t,
          {
            label: `Own ${f.label.toLowerCase()}`,
            hint: b.filter(Boolean).join(". "),
            checked: v !== void 0,
            disabled: v === void 0 && P === null,
            onChange: (E) => o({ settings: E ? { ...l.settings, [g]: P } : zf(l.settings, g) })
          }
        ),
        v !== void 0 && /* @__PURE__ */ s.jsx(wc, { setting: f, entity: x, value: v, onSave: (E) => o({ settings: { ...l.settings, [g]: E } }) })
      ] }, g);
    })
  ] });
}, Em = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/, Sm = ({ info: r }) => {
  const l = de.use((u) => Kn(u, r)), o = r.settings.filter((u) => !/^zone\d+OffDelay$/.test(u.key) && u.key !== "polygonZonesEnabled" && !Ys(u)).map((u) => Em.test(u.key) ? { ...u, group: "Not used by Presence Pro" } : u), c = [...new Set(o.map((u) => u.group))].sort((u, h) => Number(u.startsWith("Not")) - Number(h.startsWith("Not")));
  return /* @__PURE__ */ s.jsxs(Ft, { title: "Only on this sensor", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: l ? "The sensor is offline." : "Changes take effect right away." }),
    c.map((u, h) => /* @__PURE__ */ s.jsxs("details", { open: h === 0, children: [
      /* @__PURE__ */ s.jsx("summary", { children: u }),
      o.filter((f) => f.group === u).map((f) => /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(km, { info: r, setting: f, offline: l }),
        f.description && f.control !== "switch" && /* @__PURE__ */ s.jsx("p", { className: "hint", children: f.description })
      ] }, f.key))
    ] }, u))
  ] });
}, Am = ({ floor: r, sensor: l }) => {
  const o = ic(l.id), c = de.use((h) => Kn(h, o)), u = (h) => He(r.id, (f) => Hs(f, l.id, h));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(qs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: (o == null ? void 0 : o.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      o ? [o.model, o.firmware && `firmware ${o.firmware}`, o.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      o && c && " Offline right now."
    ] }),
    o && cf(o) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    o && /* @__PURE__ */ s.jsx(jm, { info: o, sensor: l, pose: u }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Position", children: [
      r.rooms.length > 0 ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c, onClick: () => Rf(l.id), children: "Calibrate position" }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw its room in Layout first. Then you can calibrate its position here." }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Drag the sensor on the map, or type where it hangs." }),
      /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ s.jsx(Yt, { label: "Across", value: l.x / 10, unit: "cm", onSave: (h) => u({ x: h * 10 }) }),
        /* @__PURE__ */ s.jsx(Yt, { label: "Down", value: l.y / 10, unit: "cm", onSave: (h) => u({ y: h * 10 }) }),
        /* @__PURE__ */ s.jsx(Yt, { label: "Turned", value: l.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (h) => u({ rotation: h }) })
      ] })
    ] }),
    o && /* @__PURE__ */ s.jsx(Cm, { info: o, sensor: l, pose: u }),
    o && /* @__PURE__ */ s.jsx(Sm, { info: o }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          He(r.id, (h) => ({ ...h, sensors: h.sensors.filter((f) => f.id !== l.id) })), Hr();
        },
        children: "Remove from plan"
      }
    )
  ] });
}, kc = () => {
  const r = ee.use((c) => c.plan), l = de.use((c) => c.sensors), o = new Set(r == null ? void 0 : r.floors.flatMap((c) => c.sensors.map((u) => u.id)));
  return (l ?? []).filter((c) => !o.has(c.id));
}, Xf = ({ sensor: r }) => {
  const l = ic(r.id), o = ee.use((u) => u.plan), c = de.use((u) => Kn(u, l) ? "Offline" : Ia(u.states, l).length > 0 ? "Check its settings" : "Online");
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => hc("sensor", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: Wi(o, r.id) } }),
      (l == null ? void 0 : l.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ s.jsx("small", { className: c === "Online" ? "" : "problem", children: c })
  ] });
}, bm = (r) => {
  const l = (o) => r.filter((c) => c === o).length;
  return r.toSorted((o, c) => l(c) - l(o))[0];
}, Dm = ({ name: r }) => {
  var P;
  const l = ee.use((b) => b.plan), { sensors: o, states: c } = de.use((b) => b), u = l.floors.flatMap((b) => b.sensors).flatMap((b) => {
    const E = o == null ? void 0 : o.find((N) => N.id === b.id), W = E == null ? void 0 : E.settings.find((N) => N.key === r);
    return E && W ? [{ placed: b, setting: W, name: E.name, entity: c[E.entities[r]] }] : [];
  });
  if (u.length === 0) return null;
  const { setting: h } = u[0], f = (P = u.find((b) => b.entity)) == null ? void 0 : P.entity, g = f && { ...f, options: f.options && [...new Set(u.flatMap((b) => {
    var E;
    return ((E = b.entity) == null ? void 0 : E.options) ?? [];
  }))] }, x = l.settings[r], y = u.map((b) => el(b.setting, b.entity)).filter((b) => b !== null), v = bm(y), j = u.filter((b) => b.placed.settings[r] !== void 0).map((b) => b.name), C = x !== void 0 ? j.length > 0 ? `Except ${j.join(", ")}` : null : y.length > 0 ? `Now: ${[...new Set(y.map((b) => Vr(b, g == null ? void 0 : g.unit)))].join(", ")}` : "No sensor is online";
  return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
    /* @__PURE__ */ s.jsx(
      $t,
      {
        label: `Same ${h.label.toLowerCase()}`,
        hint: C,
        checked: x !== void 0,
        disabled: x === void 0 && v === void 0,
        onChange: (b) => Xn((E) => ({ ...E, settings: b ? { ...E.settings, [r]: v } : zf(E.settings, r) }))
      }
    ),
    x !== void 0 && /* @__PURE__ */ s.jsx(wc, { setting: h, entity: g, value: x, onSave: (b) => Xn((E) => ({ ...E, settings: { ...E.settings, [r]: b } })) })
  ] });
}, Hh = ({ name: r, label: l, unit: o, max: c, help: u }) => {
  const h = ee.use((g) => g.plan), f = h.floors.flatMap((g) => [...g.rooms, ...r === "offDelay" ? g.zones.filter((x) => x.type === "regular") : []]).filter((g) => g[r] !== null);
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(Yt, { label: l, value: h.delays[r], unit: o, min: 0, max: c, onSave: (g) => Xn((x) => ({ ...x, delays: { ...x.delays, [r]: g } })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      f.length > 0 && `Except ${f.map((g) => g.name).join(", ")}. `,
      u
    ] })
  ] });
}, Fm = ({ floor: r }) => {
  const l = kc(), o = de.use((h) => {
    var f;
    return (f = h.sensors) == null ? void 0 : f.length;
  }), c = de.use((h) => h.online), u = ee.use((h) => h.plan.floors.some((f) => f.sensors.length > 0));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Sensors" }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: r.rooms.length > 0 ? "Put each sensor where it hangs, then calibrate to find out how it really hangs." : "Draw your rooms in Layout first. Then put each sensor where it hangs and calibrate it here." }),
    r.sensors.length > 0 && r.rooms.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !c, onClick: () => Rf(), children: "Calibrate all positions" }),
    r.sensors.map((h) => /* @__PURE__ */ s.jsx(Xf, { sensor: h }, h.id)),
    (l.length > 0 || !o || !c) && /* @__PURE__ */ s.jsxs(Ft, { title: "Not on the plan yet", children: [
      l.map((h) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => mr({ kind: "sensor", sensorId: h.id }), children: [
        /* @__PURE__ */ s.jsx("span", { children: h.name }),
        /* @__PURE__ */ s.jsx("small", { children: Kn(de.get(), h) ? "Offline" : h.area ?? "Place" })
      ] }, h.id)),
      l.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: o === void 0 || !c ? "Looking for sensors…" : "No sensors with position tracking found in Home Assistant." })
    ] }),
    u && /* @__PURE__ */ s.jsxs(Ft, { title: "Settings for all sensors", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to keep it the same on every sensor. A sensor can still get its own value: click it above. Counts after you press Apply." }),
      bi.map((h) => /* @__PURE__ */ s.jsx(Dm, { name: h }, h))
    ] }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Delays for all rooms and zones", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "A room or zone can still get its own, in Layout or Zones." }),
      /* @__PURE__ */ s.jsx(Hh, { name: "offDelay", label: "Stays occupied after losing someone", unit: "s", max: yi, help: Uf }),
      /* @__PURE__ */ s.jsx(Hh, { name: "hold", label: "Stays occupied for someone who sits still", unit: "min", max: vi, help: Hf })
    ] })
  ] });
}, Wm = ({ floor: r }) => {
  const l = U.use((u) => u.selection), o = U.use((u) => u.tool);
  if (o.kind === "calibrate") return /* @__PURE__ */ s.jsx(fm, { floor: r, sensorId: o.sensorId });
  const c = (l == null ? void 0 : l.kind) === "sensor" && r.sensors.find((u) => u.id === l.id);
  return c ? /* @__PURE__ */ s.jsx(Am, { floor: r, sensor: c }, c.id) : /* @__PURE__ */ s.jsx(Fm, { floor: r });
}, jc = ({ id: r }) => {
  const l = Gr(r), o = Le.use((u) => u.states !== null);
  return de.use((u) => `${r}-occupancy` in u.entities) ? l === null ? /* @__PURE__ */ s.jsx("small", { children: "Unknown" }) : l === 0 ? /* @__PURE__ */ s.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ s.jsx("small", { className: "strong", children: o ? "Someone" : l === 1 ? "1 person" : `${l} people` }) : /* @__PURE__ */ s.jsx("small", { children: "Not applied" });
}, Kf = ({ zone: r }) => {
  const l = Gr(r.id), o = U.use((c) => {
    var u;
    return ((u = c.selection) == null ? void 0 : u.id) === r.id;
  });
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: `list-item ${o ? "selected" : ""}`, onClick: () => hc("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    /* @__PURE__ */ s.jsx(jc, { id: r.id })
  ] });
}, Nm = ({ room: r, zones: l }) => /* @__PURE__ */ s.jsxs("section", { children: [
  /* @__PURE__ */ s.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => hc("room", r.id), children: [
    /* @__PURE__ */ s.jsx("h3", { children: r.name }),
    /* @__PURE__ */ s.jsx(jc, { id: r.id })
  ] }),
  l.map((o) => /* @__PURE__ */ s.jsx(Kf, { zone: o }, o.id))
] }), Mm = ({ floor: r }) => {
  const l = r.zones.filter((c) => c.type === "regular").map((c) => {
    var u;
    return { zone: c, room: (u = Xs(r, c)) == null ? void 0 : u.id };
  }), o = l.filter((c) => !c.room);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("header", { children: [
      /* @__PURE__ */ s.jsx("h2", { children: r.name }),
      r.rooms.length > 0 && /* @__PURE__ */ s.jsx(jc, { id: r.id })
    ] }),
    r.rooms.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    r.rooms.map((c) => /* @__PURE__ */ s.jsx(Nm, { room: c, zones: l.filter((u) => u.room === c.id).map((u) => u.zone) }, c.id)),
    o.length > 0 && /* @__PURE__ */ s.jsx(Ft, { title: "Not in a room", children: o.map(({ zone: c }) => /* @__PURE__ */ s.jsx(Kf, { zone: c }, c.id)) }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Sensors", children: [
      r.sensors.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Put a sensor on the plan in Sensors to see people here." }),
      r.sensors.map((c) => /* @__PURE__ */ s.jsx(Xf, { sensor: c }, c.id))
    ] })
  ] });
}, _m = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, Bm = ({ floor: r, zone: l }) => {
  const o = de.use((f) => f.sensors) ?? [], c = ee.use((f) => f.plan), u = de.get().states, h = r.sensors.flatMap((f) => {
    const g = o.find((y) => y.id === f.id), x = g ? Math.round(dx(l.points, f, oc(u, g), g.fovDeg) * 100) : 0;
    return g && x > 0 ? [{ id: f.id, name: g.name, share: x }] : [];
  });
  return o.length === 0 ? null : /* @__PURE__ */ s.jsxs(Ft, { title: "Watched by", children: [
    h.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    h.sort((f, g) => g.share - f.share).map((f) => /* @__PURE__ */ s.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: Wi(c, f.id) } }),
      /* @__PURE__ */ s.jsx("span", { children: f.name }),
      /* @__PURE__ */ s.jsxs("small", { children: [
        "sees ",
        f.share,
        "%"
      ] })
    ] }, f.id))
  ] });
}, Pm = ({ floor: r, zone: l, edit: o }) => {
  const c = de.use((g) => g.sensors) ?? [], u = r.sensors.map((g) => g.id), h = l.sensorIds ?? u, f = (g, x) => {
    const y = x ? [...h, g] : h.filter((v) => v !== g);
    o({ sensorIds: u.every((v) => y.includes(v)) ? null : y });
  };
  return /* @__PURE__ */ s.jsx(Ft, { title: "Sensors that ignore this", children: r.sensors.map((g) => {
    var x;
    return /* @__PURE__ */ s.jsx($t, { label: ((x = c.find((y) => y.id === g.id)) == null ? void 0 : x.name) ?? "Unknown sensor", checked: h.includes(g.id), onChange: (y) => f(g.id, y) }, g.id);
  }) });
}, zm = ({ floor: r, zone: l, isNew: o }) => {
  const c = (h) => He(r.id, (f) => Us(f, l.id, h)), u = Xs(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(qs, {}),
    /* @__PURE__ */ s.jsx(yc, { label: "Zone name", value: l.name, autoFocus: o, onSave: (h) => c({ name: h }) }, l.id),
    /* @__PURE__ */ s.jsx(Js, { label: "Kind", value: l.type, options: Qh.map((h) => ({ value: h, label: sc(h) })), onChange: (h) => c({ type: h, sensorIds: null }) }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: _m[l.type] }),
    l.type === "regular" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: u ? `Part of ${u.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ s.jsx(Yf, { id: l.id }),
      /* @__PURE__ */ s.jsx(Vf, { item: l, onChange: c }),
      /* @__PURE__ */ s.jsx(Bm, { floor: r, zone: l })
    ] }) : r.sensors.length > 0 && /* @__PURE__ */ s.jsx(Pm, { floor: r, zone: l, edit: c }),
    hx(l.points) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ s.jsx(Qf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          U.set({ corner: null }), mc(r, { kind: "zone", id: l.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, $m = ({ zone: r }) => {
  const l = Gr(r.id);
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Wt("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r.type === "regular" && /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    r.type === "exclusion" && /* @__PURE__ */ s.jsx("small", { children: "Exclusion" })
  ] });
}, Lm = (r) => {
  const l = new Map(r.zones.map((o) => {
    var c;
    return [o.id, (c = Xs(r, o)) == null ? void 0 : c.id];
  }));
  return [
    ...r.rooms.map((o) => ({ id: o.id, name: o.name, zones: r.zones.filter((c) => l.get(c.id) === o.id) })),
    { id: "", name: "Not in a room", zones: r.zones.filter((o) => !l.get(o.id)) }
  ].filter((o) => o.zones.length > 0);
}, Tm = ({ floor: r }) => {
  const l = U.use((c) => c.selection), o = (l == null ? void 0 : l.kind) === "zone" && r.zones.find((c) => c.id === l.id);
  return o ? /* @__PURE__ */ s.jsx(zm, { floor: r, zone: o, isNew: /^(Zone|Exclusion) \d+$/.test(o.name) && window.innerWidth > 760 }, o.id) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together." }),
    Lm(r).map((c) => /* @__PURE__ */ s.jsx(Ft, { title: c.name, children: c.zones.map((u) => /* @__PURE__ */ s.jsx($m, { zone: u }, u.id)) }, c.id))
  ] });
}, Rm = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "sensors", label: "Sensors" },
  { id: "zones", label: "Zones" }
], Om = () => {
  const r = URL.createObjectURL(new Blob([JSON.stringify(ee.get().plan, null, 1)], { type: "application/json" })), l = document.createElement("a");
  l.href = r, l.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, l.click(), URL.revokeObjectURL(r);
}, Im = async (r) => {
  try {
    const l = Xh(JSON.parse(await r.text()));
    if (l.floors.length === 0) throw new Error("it has no floors");
    Xn(() => l), fc(l.floors[0].id), Cn("layout"), nt("Plan loaded. Undo brings the previous one back.");
  } catch (l) {
    nt(`This file cannot be used: ${l.message}`, !0);
  }
}, Um = ({ floor: r, onMenu: l }) => {
  const o = ee.use((N) => N.plan), c = ee.use((N) => N.save), u = ee.use((N) => N.past.length > 0), h = ee.use((N) => N.future.length > 0), { mode: f, coverage: g, furniture: x, snap: y, trails: v, raw: j, menuButton: C } = U.use((N) => N), P = Pf().length, b = U.use((N) => N.tool.kind === "calibrate"), E = Te.use((N) => N.spots.length > 0 && !N.busy), W = X.useRef(null);
  return /* @__PURE__ */ s.jsxs("header", { className: "topbar", children: [
    C && /* @__PURE__ */ s.jsx(wn, { icon: "menu", label: "Home Assistant menu", onClick: l }),
    /* @__PURE__ */ s.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: r.id,
        onChange: (N) => {
          N.target.value === "edit" ? U.set({ dialog: "floors" }) : fc(N.target.value);
        },
        children: [
          o.floors.map((N) => /* @__PURE__ */ s.jsx("option", { value: N.id, children: N.name }, N.id)),
          /* @__PURE__ */ s.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ s.jsx("nav", { className: "modes", "aria-label": "Mode", children: Rm.map((N) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": f === N.id,
        onClick: () => Cn(N.id),
        children: N.label
      },
      N.id
    )) }),
    /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ s.jsx("span", { className: `save-state ${c}`, role: "status", children: c === "saving" ? "Saving…" : c === "failed" ? "Not saved" : "" }),
    f !== "live" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(wn, { icon: "undo", label: b ? "Remove the last spot" : "Undo", onClick: b ? gc : of, disabled: b ? !E : !u }),
      /* @__PURE__ */ s.jsx(wn, { icon: "redo", label: "Redo", onClick: Ra, disabled: b || !h })
    ] }),
    P > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", onClick: () => U.set({ dialog: "apply" }), children: [
      "Apply (",
      P,
      ")"
    ] }),
    /* @__PURE__ */ s.jsx(Th, { icon: "view", label: "View", children: () => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx($t, { label: "What sensors can see", checked: g, onChange: (N) => U.set({ coverage: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Furniture", checked: x, onChange: (N) => U.set({ furniture: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: j, onChange: (N) => U.set({ raw: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: v, onChange: (N) => U.set({ trails: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: y, onChange: (N) => U.set({ snap: N }) })
    ] }) }),
    /* @__PURE__ */ s.jsx(Th, { icon: "more", label: "More", children: (N) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (N(), U.set({ dialog: "import" })), children: "Import from Zone Configurator" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (N(), Om()), children: "Save plan to a file" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
        var J;
        return (J = W.current) == null ? void 0 : J.click();
      }, children: "Load plan from a file" }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          ref: W,
          type: "file",
          accept: "application/json,.json",
          hidden: !0,
          onChange: (J) => {
            var se;
            const he = (se = J.target.files) == null ? void 0 : se[0];
            J.target.value = "", N(), he && Im(he);
          }
        }
      )
    ] }) })
  ] });
}, ln = ({ icon: r, label: l, tool: o, active: c }) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => c && o.kind !== "select" ? Zs() : mr(o), children: [
  /* @__PURE__ */ s.jsx(mn, { name: r }),
  /* @__PURE__ */ s.jsx("span", { children: l })
] }), Hm = ({ floor: r }) => {
  const l = U.use((v) => v.mode), o = U.use((v) => v.tool), c = U.use((v) => v.trails), u = Le.use((v) => v.open), h = kc(), [f, g] = X.useState("box"), x = (v, j) => o.kind === "draw" && o.what === v && (!j || o.shape === j), y = (v) => {
    g(v), o.kind === "draw" && mr({ ...o, shape: v });
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    l === "live" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": u, onClick: () => u ? Fi() : void Ha(r), children: [
        /* @__PURE__ */ s.jsx(mn, { name: "history" }),
        /* @__PURE__ */ s.jsx("span", { children: "History" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => U.set({ trails: !c }), children: [
        /* @__PURE__ */ s.jsx(mn, { name: "trail" }),
        /* @__PURE__ */ s.jsx("span", { children: "Trails" })
      ] })
    ] }),
    l === "layout" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ln, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ s.jsx(ln, { icon: "box", label: "Room", tool: { kind: "draw", what: "room", shape: "box" }, active: x("room", "box") }),
      /* @__PURE__ */ s.jsx(ln, { icon: "corners", label: "By corner", tool: { kind: "draw", what: "room", shape: "corners" }, active: x("room", "corners") }),
      /* @__PURE__ */ s.jsx(ln, { icon: "door", label: "Door", tool: { kind: "door" }, active: o.kind === "door" }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": o.kind === "furniture", onClick: () => U.set({ dialog: "furniture" }), children: [
        /* @__PURE__ */ s.jsx(mn, { name: "sofa" }),
        /* @__PURE__ */ s.jsx("span", { children: "Furniture" })
      ] })
    ] }),
    l === "sensors" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ln, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      h.length > 0 && /* @__PURE__ */ s.jsx(ln, { icon: "sensor", label: "Place", tool: { kind: "sensor", sensorId: h[0].id }, active: o.kind === "sensor" }),
      r.sensors.length > 0 && r.rooms.length > 0 && /* @__PURE__ */ s.jsx(ln, { icon: "target", label: "Calibrate", tool: { kind: "calibrate", sensorId: null }, active: o.kind === "calibrate" })
    ] }),
    l === "zones" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ln, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ s.jsx(ln, { icon: "box", label: "Zone", tool: { kind: "draw", what: "regular", shape: f }, active: x("regular") }),
      /* @__PURE__ */ s.jsx(ln, { icon: "exclude", label: "Exclude", tool: { kind: "draw", what: "exclusion", shape: f }, active: x("exclusion") }),
      /* @__PURE__ */ s.jsx("hr", {}),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": f === "corners", onClick: () => y(f === "box" ? "corners" : "box"), children: [
        /* @__PURE__ */ s.jsx(mn, { name: "corners" }),
        /* @__PURE__ */ s.jsx("span", { children: "By corner" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", onClick: () => U.set({ fit: U.get().fit + 1 }), children: [
      /* @__PURE__ */ s.jsx(mn, { name: "fit" }),
      /* @__PURE__ */ s.jsx("span", { children: "Show all" })
    ] })
  ] });
}, Vm = 1500, Ym = 900, Qm = ({ floor: r, full: l }) => {
  const o = de.use((x) => x), c = X.useRef([]), u = ac(r.sensors, o).map((x) => x.at), h = u.length > 0 && u.every((x) => Fe(x, u[0]) < Ym), f = Date.now();
  c.current = h ? [...c.current.filter((x) => f - x.time < Vm), ...u.map((x) => ({ p: x, time: f }))] : [];
  const g = () => {
    const x = c.current, y = (v) => Math.round(x.reduce((j, C) => j + C.p[v], 0) / x.length);
    U.set({ draft: [...U.get().draft, { x: y("x"), y: y("y") }] });
  };
  return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !h || l, title: h ? void 0 : u.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: g, children: "Add corner where I stand" });
}, Xm = ({ floor: r }) => {
  const l = U.use((f) => f.tool), o = U.use((f) => f.draft), c = kc();
  if (l.kind === "select") return null;
  if (l.kind === "calibrate") return /* @__PURE__ */ s.jsx(hm, { floor: r, sensorId: l.sensorId });
  const u = l.kind === "draw" ? l.what === "room" ? "room" : sc(l.what).toLowerCase() : "", h = {
    draw: l.kind === "draw" && l.shape === "box" ? `Drag from corner to corner to draw the ${u}.` : o.length < 3 ? `Click each corner of the ${u}.` : "Click the first corner, or press Finish.",
    door: "Click on a wall.",
    furniture: "Click where it stands.",
    sensor: "Click where the sensor hangs. On a wall it turns into the room by itself.",
    calibrate: ""
  }[l.kind];
  return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint", children: [
    /* @__PURE__ */ s.jsx("span", { children: h }),
    l.kind === "sensor" && c.length > 1 && /* @__PURE__ */ s.jsx("select", { "aria-label": "Sensor", value: l.sensorId, onChange: (f) => mr({ kind: "sensor", sensorId: f.target.value }), children: c.map((f) => /* @__PURE__ */ s.jsx("option", { value: f.id, children: f.name }, f.id)) }),
    l.kind === "draw" && l.shape === "corners" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Qm, { floor: r, full: o.length >= hr }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: o.length < 3, onClick: Xa, children: "Finish" })
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Zs, children: "Cancel" })
  ] });
}, Km = () => {
  const r = ee.use((c) => c.plan), l = U.use((c) => c.tool);
  return !r.floors.every((c) => c.rooms.length === 0 && c.sensors.length === 0 && c.zones.length === 0) || l.kind !== "select" ? null : /* @__PURE__ */ s.jsxs("div", { className: "welcome", children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Your whole floor on one map" }),
    /* @__PURE__ */ s.jsx("p", { children: "Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it." }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "primary",
        onClick: () => {
          Cn("layout"), mr({ kind: "draw", what: "room", shape: "box" });
        },
        children: "Draw the first room"
      }
    ),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U.set({ dialog: "import" }), children: "Import from Zone Configurator" })
  ] });
}, Gm = () => {
  const r = de.use((h) => h.online), l = de.use((h) => h.error), o = de.use((h) => h.sensors !== null), { save: c, error: u } = ee.use((h) => h);
  return c === "conflict" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ s.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Sx(), children: "Load that version" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Ax().catch((h) => nt(h.message, !0)), children: "Keep mine" })
  ] }) : c === "failed" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    u
  ] }) : o && !r ? /* @__PURE__ */ s.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : l ? /* @__PURE__ */ s.jsx("div", { className: "banner bad", role: "alert", children: l }) : null;
}, Zm = () => {
  const r = U.use((l) => l.notice);
  return /* @__PURE__ */ s.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: r && /* @__PURE__ */ s.jsx("div", { className: `notice ${r.bad ? "bad" : ""}`, children: r.text }) });
}, qm = ({ onMenu: r }) => {
  const l = ee.use((P) => P.plan !== null), o = ee.use((P) => P.error), c = de.use((P) => P.error), u = o ?? c, h = pf(), f = U.use((P) => P.mode), g = U.use((P) => P.dialog), x = U.use((P) => P.selection), [y, v] = X.useState(!0), j = Le.use((P) => P.open);
  X.useEffect(() => {
    x && v(!0);
  }, [x]), X.useEffect(() => {
    j && window.innerWidth <= 760 && v(!1);
  }, [j]);
  const C = U.use((P) => P.tool.kind === "calibrate");
  return X.useEffect(() => {
    window.innerWidth <= 760 && v(!C);
  }, [C]), !l || !h ? /* @__PURE__ */ s.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ s.jsx("p", { children: u ?? "Loading…" }),
    u && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void ji(), children: "Try again" })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: `app mode-${f}`, children: [
    /* @__PURE__ */ s.jsx(Um, { floor: h, onMenu: r }),
    /* @__PURE__ */ s.jsx(Hm, { floor: h }),
    /* @__PURE__ */ s.jsxs("main", { children: [
      /* @__PURE__ */ s.jsx(Rg, {}),
      /* @__PURE__ */ s.jsx(Gm, {}),
      /* @__PURE__ */ s.jsx(Xm, { floor: h }),
      /* @__PURE__ */ s.jsx(Km, {}),
      /* @__PURE__ */ s.jsx(Zm, {})
    ] }),
    /* @__PURE__ */ s.jsxs("aside", { className: y ? "" : "closed", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": y, onClick: () => v(!y), children: y ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ s.jsxs("div", { className: "panel", children: [
        f === "live" && /* @__PURE__ */ s.jsx(Mm, { floor: h }),
        f === "layout" && /* @__PURE__ */ s.jsx(wm, { floor: h }),
        f === "sensors" && /* @__PURE__ */ s.jsx(Wm, { floor: h }),
        f === "zones" && /* @__PURE__ */ s.jsx(Tm, { floor: h })
      ] })
    ] }),
    f === "live" && /* @__PURE__ */ s.jsx(xm, { floor: h }),
    g === "apply" && /* @__PURE__ */ s.jsx(sm, {}),
    g === "furniture" && /* @__PURE__ */ s.jsx(lm, {}),
    g === "floors" && /* @__PURE__ */ s.jsx(im, {}),
    g === "import" && /* @__PURE__ */ s.jsx(am, { floor: h })
  ] });
}, Jm = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.own .field{position:relative}.own .field>span:first-child{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small,.entity small{display:block;color:var(--soft)}.entity small.problem,.list-item small.problem{color:var(--bad)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;min-width:0;flex:0 1 auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel header{display:flex;justify-content:space-between;align-items:baseline}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.person.waits .person-dot{fill:var(--surface);stroke:currentColor}.calibration .doorway{fill:none;stroke:var(--accent)}.calibration .spot{fill:var(--accent)}.calibration .spot-number{fill:var(--surface);font-weight:700}.calibration .target{fill:var(--accent);fill-opacity:.25;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}.cross{stroke:var(--accent);stroke-width:2;fill:none}.calibration .measuring{fill:none;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}@keyframes measuring{0%{opacity:.3}to{opacity:1}}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}main:has(>.calibrating){display:flex;flex-direction:column}main:has(>.calibrating) .canvas{flex:1;min-height:0;height:auto}.tool-hint.calibrating{position:static;transform:none;width:auto;max-width:none;border-width:1px 0 0;border-radius:0;box-shadow:none}main:has(>.calibrating) .notice-area{top:10px;bottom:auto}.calibrating>span{flex-basis:100%}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class ey extends HTMLElement {
  constructor() {
    super(...arguments);
    Bs(this, "root", null);
    Bs(this, "started", !1);
    Bs(this, "isNarrow", !1);
    Bs(this, "sidebar");
  }
  set hass(o) {
    var c;
    nx(o), document.documentElement.dataset.theme = (c = o.themes) != null && c.darkMode ? "dark" : "light", this.sidebar = o.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, _x());
  }
  set narrow(o) {
    this.isNarrow = o, this.updateMenuButton();
  }
  updateMenuButton() {
    const o = this.isNarrow || this.sidebar === "always_hidden";
    U.get().menuButton !== o && U.set({ menuButton: o });
  }
  connectedCallback() {
    const o = document.createElement("style");
    o.textContent = Jm, document.head.append(o), this.root = tx.createRoot(this), this.root.render(/* @__PURE__ */ s.jsx(qm, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var o;
    Di(), lc(), (o = this.root) == null || o.unmount();
  }
}
customElements.define("presence-pro-panel", ey);
window.addEventListener("pagehide", () => {
  Di(), lc();
});
window.addEventListener("beforeunload", (r) => {
  Ks() && r.preventDefault();
});

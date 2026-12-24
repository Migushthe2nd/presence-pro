var Op = Object.defineProperty;
var Ip = (r, l, o) => l in r ? Op(r, l, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[l] = o;
var Bs = (r, l, o) => Ip(r, typeof l != "symbol" ? l + "" : l, o);
var ka = { exports: {} }, Ps = {}, ja = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ih;
function Up() {
  if (ih) return ve;
  ih = 1;
  var r = Symbol.for("react.element"), l = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), h = Symbol.for("react.provider"), f = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), x = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), A = Symbol.iterator;
  function j(C) {
    return C === null || typeof C != "object" ? null : (C = A && C[A] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var z = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, F = Object.assign, D = {};
  function W(C, M, pe) {
    this.props = C, this.context = M, this.refs = D, this.updater = pe || z;
  }
  W.prototype.isReactComponent = {}, W.prototype.setState = function(C, M) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, M, "setState");
  }, W.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function N() {
  }
  N.prototype = W.prototype;
  function J(C, M, pe) {
    this.props = C, this.context = M, this.refs = D, this.updater = pe || z;
  }
  var he = J.prototype = new N();
  he.constructor = J, F(he, W.prototype), he.isPureReactComponent = !0;
  var ee = Array.isArray, H = Object.prototype.hasOwnProperty, le = { current: null }, ye = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ie(C, M, pe) {
    var xe, we = {}, ke = null, De = null;
    if (M != null) for (xe in M.ref !== void 0 && (De = M.ref), M.key !== void 0 && (ke = "" + M.key), M) H.call(M, xe) && !ye.hasOwnProperty(xe) && (we[xe] = M[xe]);
    var be = arguments.length - 2;
    if (be === 1) we.children = pe;
    else if (1 < be) {
      for (var Ee = Array(be), st = 0; st < be; st++) Ee[st] = arguments[st + 2];
      we.children = Ee;
    }
    if (C && C.defaultProps) for (xe in be = C.defaultProps, be) we[xe] === void 0 && (we[xe] = be[xe]);
    return { $$typeof: r, type: C, key: ke, ref: De, props: we, _owner: le.current };
  }
  function tt(C, M) {
    return { $$typeof: r, type: C.type, key: M, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function nt(C) {
    return typeof C == "object" && C !== null && C.$$typeof === r;
  }
  function Ve(C) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(pe) {
      return M[pe];
    });
  }
  var Ye = /\/+/g;
  function Ke(C, M) {
    return typeof C == "object" && C !== null && C.key != null ? Ve("" + C.key) : M.toString(36);
  }
  function Oe(C, M, pe, xe, we) {
    var ke = typeof C;
    (ke === "undefined" || ke === "boolean") && (C = null);
    var De = !1;
    if (C === null) De = !0;
    else switch (ke) {
      case "string":
      case "number":
        De = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case r:
          case l:
            De = !0;
        }
    }
    if (De) return De = C, we = we(De), C = xe === "" ? "." + Ke(De, 0) : xe, ee(we) ? (pe = "", C != null && (pe = C.replace(Ye, "$&/") + "/"), Oe(we, M, pe, "", function(st) {
      return st;
    })) : we != null && (nt(we) && (we = tt(we, pe + (!we.key || De && De.key === we.key ? "" : ("" + we.key).replace(Ye, "$&/") + "/") + C)), M.push(we)), 1;
    if (De = 0, xe = xe === "" ? "." : xe + ":", ee(C)) for (var be = 0; be < C.length; be++) {
      ke = C[be];
      var Ee = xe + Ke(ke, be);
      De += Oe(ke, M, pe, Ee, we);
    }
    else if (Ee = j(C), typeof Ee == "function") for (C = Ee.call(C), be = 0; !(ke = C.next()).done; ) ke = ke.value, Ee = xe + Ke(ke, be++), De += Oe(ke, M, pe, Ee, we);
    else if (ke === "object") throw M = String(C), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return De;
  }
  function Nt(C, M, pe) {
    if (C == null) return C;
    var xe = [], we = 0;
    return Oe(C, xe, "", "", function(ke) {
      return M.call(pe, ke, we++);
    }), xe;
  }
  function rt(C) {
    if (C._status === -1) {
      var M = C._result;
      M = M(), M.then(function(pe) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = pe);
      }, function(pe) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = pe);
      }), C._status === -1 && (C._status = 0, C._result = M);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var Ce = { current: null }, I = { transition: null }, ue = { ReactCurrentDispatcher: Ce, ReactCurrentBatchConfig: I, ReactCurrentOwner: le };
  function Q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ve.Children = { map: Nt, forEach: function(C, M, pe) {
    Nt(C, function() {
      M.apply(this, arguments);
    }, pe);
  }, count: function(C) {
    var M = 0;
    return Nt(C, function() {
      M++;
    }), M;
  }, toArray: function(C) {
    return Nt(C, function(M) {
      return M;
    }) || [];
  }, only: function(C) {
    if (!nt(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, ve.Component = W, ve.Fragment = o, ve.Profiler = u, ve.PureComponent = J, ve.StrictMode = c, ve.Suspense = x, ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ue, ve.act = Q, ve.cloneElement = function(C, M, pe) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var xe = F({}, C.props), we = C.key, ke = C.ref, De = C._owner;
    if (M != null) {
      if (M.ref !== void 0 && (ke = M.ref, De = le.current), M.key !== void 0 && (we = "" + M.key), C.type && C.type.defaultProps) var be = C.type.defaultProps;
      for (Ee in M) H.call(M, Ee) && !ye.hasOwnProperty(Ee) && (xe[Ee] = M[Ee] === void 0 && be !== void 0 ? be[Ee] : M[Ee]);
    }
    var Ee = arguments.length - 2;
    if (Ee === 1) xe.children = pe;
    else if (1 < Ee) {
      be = Array(Ee);
      for (var st = 0; st < Ee; st++) be[st] = arguments[st + 2];
      xe.children = be;
    }
    return { $$typeof: r, type: C.type, key: we, ref: ke, props: xe, _owner: De };
  }, ve.createContext = function(C) {
    return C = { $$typeof: f, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: h, _context: C }, C.Consumer = C;
  }, ve.createElement = ie, ve.createFactory = function(C) {
    var M = ie.bind(null, C);
    return M.type = C, M;
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(C) {
    return { $$typeof: g, render: C };
  }, ve.isValidElement = nt, ve.lazy = function(C) {
    return { $$typeof: w, _payload: { _status: -1, _result: C }, _init: rt };
  }, ve.memo = function(C, M) {
    return { $$typeof: y, type: C, compare: M === void 0 ? null : M };
  }, ve.startTransition = function(C) {
    var M = I.transition;
    I.transition = {};
    try {
      C();
    } finally {
      I.transition = M;
    }
  }, ve.unstable_act = Q, ve.useCallback = function(C, M) {
    return Ce.current.useCallback(C, M);
  }, ve.useContext = function(C) {
    return Ce.current.useContext(C);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(C) {
    return Ce.current.useDeferredValue(C);
  }, ve.useEffect = function(C, M) {
    return Ce.current.useEffect(C, M);
  }, ve.useId = function() {
    return Ce.current.useId();
  }, ve.useImperativeHandle = function(C, M, pe) {
    return Ce.current.useImperativeHandle(C, M, pe);
  }, ve.useInsertionEffect = function(C, M) {
    return Ce.current.useInsertionEffect(C, M);
  }, ve.useLayoutEffect = function(C, M) {
    return Ce.current.useLayoutEffect(C, M);
  }, ve.useMemo = function(C, M) {
    return Ce.current.useMemo(C, M);
  }, ve.useReducer = function(C, M, pe) {
    return Ce.current.useReducer(C, M, pe);
  }, ve.useRef = function(C) {
    return Ce.current.useRef(C);
  }, ve.useState = function(C) {
    return Ce.current.useState(C);
  }, ve.useSyncExternalStore = function(C, M, pe) {
    return Ce.current.useSyncExternalStore(C, M, pe);
  }, ve.useTransition = function() {
    return Ce.current.useTransition();
  }, ve.version = "18.3.1", ve;
}
var oh;
function Xa() {
  return oh || (oh = 1, ja.exports = Up()), ja.exports;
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
var ah;
function Hp() {
  if (ah) return Ps;
  ah = 1;
  var r = Xa(), l = Symbol.for("react.element"), o = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, u = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(g, x, y) {
    var w, A = {}, j = null, z = null;
    y !== void 0 && (j = "" + y), x.key !== void 0 && (j = "" + x.key), x.ref !== void 0 && (z = x.ref);
    for (w in x) c.call(x, w) && !h.hasOwnProperty(w) && (A[w] = x[w]);
    if (g && g.defaultProps) for (w in x = g.defaultProps, x) A[w] === void 0 && (A[w] = x[w]);
    return { $$typeof: l, type: g, key: j, ref: z, props: A, _owner: u.current };
  }
  return Ps.Fragment = o, Ps.jsx = f, Ps.jsxs = f, Ps;
}
var ch;
function Vp() {
  return ch || (ch = 1, ka.exports = Hp()), ka.exports;
}
var s = Vp(), oi = {}, Ca = { exports: {} }, Dt = {}, Ea = { exports: {} }, Sa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uh;
function Yp() {
  return uh || (uh = 1, (function(r) {
    function l(I, ue) {
      var Q = I.length;
      I.push(ue);
      e: for (; 0 < Q; ) {
        var C = Q - 1 >>> 1, M = I[C];
        if (0 < u(M, ue)) I[C] = ue, I[Q] = M, Q = C;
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
        e: for (var C = 0, M = I.length, pe = M >>> 1; C < pe; ) {
          var xe = 2 * (C + 1) - 1, we = I[xe], ke = xe + 1, De = I[ke];
          if (0 > u(we, Q)) ke < M && 0 > u(De, we) ? (I[C] = De, I[ke] = Q, C = ke) : (I[C] = we, I[xe] = Q, C = xe);
          else if (ke < M && 0 > u(De, Q)) I[C] = De, I[ke] = Q, C = ke;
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
    var x = [], y = [], w = 1, A = null, j = 3, z = !1, F = !1, D = !1, W = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function he(I) {
      for (var ue = o(y); ue !== null; ) {
        if (ue.callback === null) c(y);
        else if (ue.startTime <= I) c(y), ue.sortIndex = ue.expirationTime, l(x, ue);
        else break;
        ue = o(y);
      }
    }
    function ee(I) {
      if (D = !1, he(I), !F) if (o(x) !== null) F = !0, rt(H);
      else {
        var ue = o(y);
        ue !== null && Ce(ee, ue.startTime - I);
      }
    }
    function H(I, ue) {
      F = !1, D && (D = !1, N(ie), ie = -1), z = !0;
      var Q = j;
      try {
        for (he(ue), A = o(x); A !== null && (!(A.expirationTime > ue) || I && !Ve()); ) {
          var C = A.callback;
          if (typeof C == "function") {
            A.callback = null, j = A.priorityLevel;
            var M = C(A.expirationTime <= ue);
            ue = r.unstable_now(), typeof M == "function" ? A.callback = M : A === o(x) && c(x), he(ue);
          } else c(x);
          A = o(x);
        }
        if (A !== null) var pe = !0;
        else {
          var xe = o(y);
          xe !== null && Ce(ee, xe.startTime - ue), pe = !1;
        }
        return pe;
      } finally {
        A = null, j = Q, z = !1;
      }
    }
    var le = !1, ye = null, ie = -1, tt = 5, nt = -1;
    function Ve() {
      return !(r.unstable_now() - nt < tt);
    }
    function Ye() {
      if (ye !== null) {
        var I = r.unstable_now();
        nt = I;
        var ue = !0;
        try {
          ue = ye(!0, I);
        } finally {
          ue ? Ke() : (le = !1, ye = null);
        }
      } else le = !1;
    }
    var Ke;
    if (typeof J == "function") Ke = function() {
      J(Ye);
    };
    else if (typeof MessageChannel < "u") {
      var Oe = new MessageChannel(), Nt = Oe.port2;
      Oe.port1.onmessage = Ye, Ke = function() {
        Nt.postMessage(null);
      };
    } else Ke = function() {
      W(Ye, 0);
    };
    function rt(I) {
      ye = I, le || (le = !0, Ke());
    }
    function Ce(I, ue) {
      ie = W(function() {
        I(r.unstable_now());
      }, ue);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(I) {
      I.callback = null;
    }, r.unstable_continueExecution = function() {
      F || z || (F = !0, rt(H));
    }, r.unstable_forceFrameRate = function(I) {
      0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : tt = 0 < I ? Math.floor(1e3 / I) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(x);
    }, r.unstable_next = function(I) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var ue = 3;
          break;
        default:
          ue = j;
      }
      var Q = j;
      j = ue;
      try {
        return I();
      } finally {
        j = Q;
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
      var Q = j;
      j = I;
      try {
        return ue();
      } finally {
        j = Q;
      }
    }, r.unstable_scheduleCallback = function(I, ue, Q) {
      var C = r.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? C + Q : C) : Q = C, I) {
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
      return M = Q + M, I = { id: w++, callback: ue, priorityLevel: I, startTime: Q, expirationTime: M, sortIndex: -1 }, Q > C ? (I.sortIndex = Q, l(y, I), o(x) === null && I === o(y) && (D ? (N(ie), ie = -1) : D = !0, Ce(ee, Q - C))) : (I.sortIndex = M, l(x, I), F || z || (F = !0, rt(H))), I;
    }, r.unstable_shouldYield = Ve, r.unstable_wrapCallback = function(I) {
      var ue = j;
      return function() {
        var Q = j;
        j = ue;
        try {
          return I.apply(this, arguments);
        } finally {
          j = Q;
        }
      };
    };
  })(Sa)), Sa;
}
var dh;
function Qp() {
  return dh || (dh = 1, Ea.exports = Yp()), Ea.exports;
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
var hh;
function Xp() {
  if (hh) return Dt;
  hh = 1;
  var r = Xa(), l = Qp();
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
  var g = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), x = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, w = {}, A = {};
  function j(e) {
    return x.call(A, e) ? !0 : x.call(w, e) ? !1 : y.test(e) ? A[e] = !0 : (w[e] = !0, !1);
  }
  function z(e, t, n, i) {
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
  function F(e, t, n, i) {
    if (t === null || typeof t > "u" || z(e, t, n, i)) return !0;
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
  function D(e, t, n, i, a, d, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = p;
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
  var N = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      N,
      J
    );
    W[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(N, J);
    W[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(N, J);
    W[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    W[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), W.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    W[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function he(e, t, n, i) {
    var a = W.hasOwnProperty(t) ? W[t] : null;
    (a !== null ? a.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (F(t, n, a, i) && (n = null), i || a === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, i = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var ee = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, H = Symbol.for("react.element"), le = Symbol.for("react.portal"), ye = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), tt = Symbol.for("react.profiler"), nt = Symbol.for("react.provider"), Ve = Symbol.for("react.context"), Ye = Symbol.for("react.forward_ref"), Ke = Symbol.for("react.suspense"), Oe = Symbol.for("react.suspense_list"), Nt = Symbol.for("react.memo"), rt = Symbol.for("react.lazy"), Ce = Symbol.for("react.offscreen"), I = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Q = Object.assign, C;
  function M(e) {
    if (C === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      C = t && t[1] || "";
    }
    return `
` + C + e;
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
        } catch (b) {
          var i = b;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (b) {
          i = b;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (b) {
          i = b;
        }
        e();
      }
    } catch (b) {
      if (b && i && typeof b.stack == "string") {
        for (var a = b.stack.split(`
`), d = i.stack.split(`
`), p = a.length - 1, m = d.length - 1; 1 <= p && 0 <= m && a[p] !== d[m]; ) m--;
        for (; 1 <= p && 0 <= m; p--, m--) if (a[p] !== d[m]) {
          if (p !== 1 || m !== 1)
            do
              if (p--, m--, 0 > m || a[p] !== d[m]) {
                var v = `
` + a[p].replace(" at new ", " at ");
                return e.displayName && v.includes("<anonymous>") && (v = v.replace("<anonymous>", e.displayName)), v;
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
      case tt:
        return "Profiler";
      case ie:
        return "StrictMode";
      case Ke:
        return "Suspense";
      case Oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ve:
        return (e.displayName || "Context") + ".Consumer";
      case nt:
        return (e._context.displayName || "Context") + ".Provider";
      case Ye:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Nt:
        return t = e.displayName || null, t !== null ? t : ke(e.type) || "Memo";
      case rt:
        t = e._payload, e = e._init;
        try {
          return ke(e(t));
        } catch {
        }
    }
    return null;
  }
  function De(e) {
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
  function st(e) {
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
  function Zn(e) {
    e._valueTracker || (e._valueTracker = st(e));
  }
  function O(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Ee(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function P(e) {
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
  function L(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = be(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function se(e, t) {
    t = t.checked, t != null && he(e, "checked", t, !1);
  }
  function oe(e, t) {
    se(e, t);
    var n = be(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? G(e, t.type, n) : t.hasOwnProperty("defaultValue") && G(e, t.type, be(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function re(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function G(e, t, n) {
    (t !== "number" || P(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
  function Ge(e, t) {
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
  function Ne(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function qe(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ne(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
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
  var Gn = {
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
  }, Gr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Gn).forEach(function(e) {
    Gr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Gn[t] = Gn[e];
    });
  });
  function kc(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Gn.hasOwnProperty(e) && Gn[e] ? ("" + t).trim() : t + "px";
  }
  function jc(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, a = kc(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Yf = Q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Mi(e, t) {
    if (t) {
      if (Yf[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function _i(e, t) {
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
  var Bi = null;
  function Pi(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var zi = null, yr = null, vr = null;
  function Cc(e) {
    if (e = vs(e)) {
      if (typeof zi != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = jl(t), zi(e.stateNode, e.type, t));
    }
  }
  function Ec(e) {
    yr ? vr ? vr.push(e) : vr = [e] : yr = e;
  }
  function Sc() {
    if (yr) {
      var e = yr, t = vr;
      if (vr = yr = null, Cc(e), t) for (e = 0; e < t.length; e++) Cc(t[e]);
    }
  }
  function Ac(e, t) {
    return e(t);
  }
  function Dc() {
  }
  var $i = !1;
  function bc(e, t, n) {
    if ($i) return e(t, n);
    $i = !0;
    try {
      return Ac(e, t, n);
    } finally {
      $i = !1, (yr !== null || vr !== null) && (Dc(), Sc());
    }
  }
  function qr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = jl(n);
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
  var Ti = !1;
  if (g) try {
    var Jr = {};
    Object.defineProperty(Jr, "passive", { get: function() {
      Ti = !0;
    } }), window.addEventListener("test", Jr, Jr), window.removeEventListener("test", Jr, Jr);
  } catch {
    Ti = !1;
  }
  function Qf(e, t, n, i, a, d, p, m, v) {
    var b = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, b);
    } catch (B) {
      this.onError(B);
    }
  }
  var es = !1, el = null, tl = !1, Li = null, Xf = { onError: function(e) {
    es = !0, el = e;
  } };
  function Kf(e, t, n, i, a, d, p, m, v) {
    es = !1, el = null, Qf.apply(Xf, arguments);
  }
  function Zf(e, t, n, i, a, d, p, m, v) {
    if (Kf.apply(this, arguments), es) {
      if (es) {
        var b = el;
        es = !1, el = null;
      } else throw Error(o(198));
      tl || (tl = !0, Li = b);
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
  function Fc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Wc(e) {
    if (qn(e) !== e) throw Error(o(188));
  }
  function Gf(e) {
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
          if (d === n) return Wc(a), e;
          if (d === i) return Wc(a), t;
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
  function Nc(e) {
    return e = Gf(e), e !== null ? Mc(e) : null;
  }
  function Mc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Mc(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var _c = l.unstable_scheduleCallback, Bc = l.unstable_cancelCallback, qf = l.unstable_shouldYield, Jf = l.unstable_requestPaint, Qe = l.unstable_now, e0 = l.unstable_getCurrentPriorityLevel, Ri = l.unstable_ImmediatePriority, Pc = l.unstable_UserBlockingPriority, nl = l.unstable_NormalPriority, t0 = l.unstable_LowPriority, zc = l.unstable_IdlePriority, rl = null, en = null;
  function n0(e) {
    if (en && typeof en.onCommitFiberRoot == "function") try {
      en.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Yt = Math.clz32 ? Math.clz32 : l0, r0 = Math.log, s0 = Math.LN2;
  function l0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (r0(e) / s0 | 0) | 0;
  }
  var sl = 64, ll = 4194304;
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
  function il(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, a = e.suspendedLanes, d = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var m = p & ~a;
      m !== 0 ? i = ts(m) : (d &= p, d !== 0 && (i = ts(d)));
    } else p = n & ~a, p !== 0 ? i = ts(p) : d !== 0 && (i = ts(d));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, d = t & -t, a >= d || a === 16 && (d & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - Yt(t), a = 1 << n, i |= e[n], t &= ~a;
    return i;
  }
  function i0(e, t) {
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
  function o0(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - Yt(d), m = 1 << p, v = a[p];
      v === -1 ? ((m & n) === 0 || (m & i) !== 0) && (a[p] = i0(m, t)) : v <= t && (e.expiredLanes |= m), d &= ~m;
    }
  }
  function Oi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function $c() {
    var e = sl;
    return sl <<= 1, (sl & 4194240) === 0 && (sl = 64), e;
  }
  function Ii(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ns(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Yt(t), e[t] = n;
  }
  function a0(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - Yt(n), d = 1 << a;
      t[a] = 0, i[a] = -1, e[a] = -1, n &= ~d;
    }
  }
  function Ui(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - Yt(n), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), n &= ~a;
    }
  }
  var We = 0;
  function Tc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Lc, Hi, Rc, Oc, Ic, Vi = !1, ol = [], En = null, Sn = null, An = null, rs = /* @__PURE__ */ new Map(), ss = /* @__PURE__ */ new Map(), Dn = [], c0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Uc(e, t) {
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
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: d, targetContainers: [a] }, t !== null && (t = vs(t), t !== null && Hi(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function u0(e, t, n, i, a) {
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
  function Hc(e) {
    var t = Jn(e.target);
    if (t !== null) {
      var n = qn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Fc(n), t !== null) {
            e.blockedOn = t, Ic(e.priority, function() {
              Rc(n);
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
  function al(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Qi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        Bi = i, n.target.dispatchEvent(i), Bi = null;
      } else return t = vs(n), t !== null && Hi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Vc(e, t, n) {
    al(e) && n.delete(t);
  }
  function d0() {
    Vi = !1, En !== null && al(En) && (En = null), Sn !== null && al(Sn) && (Sn = null), An !== null && al(An) && (An = null), rs.forEach(Vc), ss.forEach(Vc);
  }
  function is(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Vi || (Vi = !0, l.unstable_scheduleCallback(l.unstable_NormalPriority, d0)));
  }
  function os(e) {
    function t(a) {
      return is(a, e);
    }
    if (0 < ol.length) {
      is(ol[0], e);
      for (var n = 1; n < ol.length; n++) {
        var i = ol[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (En !== null && is(En, e), Sn !== null && is(Sn, e), An !== null && is(An, e), rs.forEach(t), ss.forEach(t), n = 0; n < Dn.length; n++) i = Dn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < Dn.length && (n = Dn[0], n.blockedOn === null); ) Hc(n), n.blockedOn === null && Dn.shift();
  }
  var wr = ee.ReactCurrentBatchConfig, cl = !0;
  function h0(e, t, n, i) {
    var a = We, d = wr.transition;
    wr.transition = null;
    try {
      We = 1, Yi(e, t, n, i);
    } finally {
      We = a, wr.transition = d;
    }
  }
  function f0(e, t, n, i) {
    var a = We, d = wr.transition;
    wr.transition = null;
    try {
      We = 4, Yi(e, t, n, i);
    } finally {
      We = a, wr.transition = d;
    }
  }
  function Yi(e, t, n, i) {
    if (cl) {
      var a = Qi(e, t, n, i);
      if (a === null) uo(e, t, i, ul, n), Uc(e, i);
      else if (u0(a, e, t, n, i)) i.stopPropagation();
      else if (Uc(e, i), t & 4 && -1 < c0.indexOf(e)) {
        for (; a !== null; ) {
          var d = vs(a);
          if (d !== null && Lc(d), d = Qi(e, t, n, i), d === null && uo(e, t, i, ul, n), d === a) break;
          a = d;
        }
        a !== null && i.stopPropagation();
      } else uo(e, t, i, null, n);
    }
  }
  var ul = null;
  function Qi(e, t, n, i) {
    if (ul = null, e = Pi(i), e = Jn(e), e !== null) if (t = qn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Fc(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ul = e, null;
  }
  function Yc(e) {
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
        switch (e0()) {
          case Ri:
            return 1;
          case Pc:
            return 4;
          case nl:
          case t0:
            return 16;
          case zc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var bn = null, Xi = null, dl = null;
  function Qc() {
    if (dl) return dl;
    var e, t = Xi, n = t.length, i, a = "value" in bn ? bn.value : bn.textContent, d = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var p = n - e;
    for (i = 1; i <= p && t[n - i] === a[d - i]; i++) ;
    return dl = a.slice(e, 1 < i ? 1 - i : void 0);
  }
  function hl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function fl() {
    return !0;
  }
  function Xc() {
    return !1;
  }
  function _t(e) {
    function t(n, i, a, d, p) {
      this._reactName = n, this._targetInst = a, this.type = i, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(d) : d[m]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? fl : Xc, this.isPropagationStopped = Xc, this;
    }
    return Q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = fl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = fl);
    }, persist: function() {
    }, isPersistent: fl }), t;
  }
  var kr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ki = _t(kr), as = Q({}, kr, { view: 0, detail: 0 }), p0 = _t(as), Zi, Gi, cs, pl = Q({}, as, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ji, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== cs && (cs && e.type === "mousemove" ? (Zi = e.screenX - cs.screenX, Gi = e.screenY - cs.screenY) : Gi = Zi = 0, cs = e), Zi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Gi;
  } }), Kc = _t(pl), x0 = Q({}, pl, { dataTransfer: 0 }), g0 = _t(x0), m0 = Q({}, as, { relatedTarget: 0 }), qi = _t(m0), y0 = Q({}, kr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), v0 = _t(y0), w0 = Q({}, kr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), k0 = _t(w0), j0 = Q({}, kr, { data: 0 }), Zc = _t(j0), C0 = {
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
  }, E0 = {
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
  }, S0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function A0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = S0[e]) ? !!t[e] : !1;
  }
  function Ji() {
    return A0;
  }
  var D0 = Q({}, as, { key: function(e) {
    if (e.key) {
      var t = C0[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = hl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? E0[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ji, charCode: function(e) {
    return e.type === "keypress" ? hl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? hl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), b0 = _t(D0), F0 = Q({}, pl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Gc = _t(F0), W0 = Q({}, as, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ji }), N0 = _t(W0), M0 = Q({}, kr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), _0 = _t(M0), B0 = Q({}, pl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), P0 = _t(B0), z0 = [9, 13, 27, 32], eo = g && "CompositionEvent" in window, us = null;
  g && "documentMode" in document && (us = document.documentMode);
  var $0 = g && "TextEvent" in window && !us, qc = g && (!eo || us && 8 < us && 11 >= us), Jc = " ", eu = !1;
  function tu(e, t) {
    switch (e) {
      case "keyup":
        return z0.indexOf(t.keyCode) !== -1;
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
  function nu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var jr = !1;
  function T0(e, t) {
    switch (e) {
      case "compositionend":
        return nu(t);
      case "keypress":
        return t.which !== 32 ? null : (eu = !0, Jc);
      case "textInput":
        return e = t.data, e === Jc && eu ? null : e;
      default:
        return null;
    }
  }
  function L0(e, t) {
    if (jr) return e === "compositionend" || !eo && tu(e, t) ? (e = Qc(), dl = Xi = bn = null, jr = !1, e) : null;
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
        return qc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var R0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ru(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!R0[e.type] : t === "textarea";
  }
  function su(e, t, n, i) {
    Ec(i), t = vl(t, "onChange"), 0 < t.length && (n = new Ki("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var ds = null, hs = null;
  function O0(e) {
    ju(e, 0);
  }
  function xl(e) {
    var t = Dr(e);
    if (O(t)) return e;
  }
  function I0(e, t) {
    if (e === "change") return t;
  }
  var lu = !1;
  if (g) {
    var to;
    if (g) {
      var no = "oninput" in document;
      if (!no) {
        var iu = document.createElement("div");
        iu.setAttribute("oninput", "return;"), no = typeof iu.oninput == "function";
      }
      to = no;
    } else to = !1;
    lu = to && (!document.documentMode || 9 < document.documentMode);
  }
  function ou() {
    ds && (ds.detachEvent("onpropertychange", au), hs = ds = null);
  }
  function au(e) {
    if (e.propertyName === "value" && xl(hs)) {
      var t = [];
      su(t, hs, e, Pi(e)), bc(O0, t);
    }
  }
  function U0(e, t, n) {
    e === "focusin" ? (ou(), ds = t, hs = n, ds.attachEvent("onpropertychange", au)) : e === "focusout" && ou();
  }
  function H0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return xl(hs);
  }
  function V0(e, t) {
    if (e === "click") return xl(t);
  }
  function Y0(e, t) {
    if (e === "input" || e === "change") return xl(t);
  }
  function Q0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Qt = typeof Object.is == "function" ? Object.is : Q0;
  function fs(e, t) {
    if (Qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var a = n[i];
      if (!x.call(t, a) || !Qt(e[a], t[a])) return !1;
    }
    return !0;
  }
  function cu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function uu(e, t) {
    var n = cu(e);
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
      n = cu(n);
    }
  }
  function du(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? du(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function hu() {
    for (var e = window, t = P(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = P(e.document);
    }
    return t;
  }
  function ro(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function X0(e) {
    var t = hu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && du(n.ownerDocument.documentElement, n)) {
      if (i !== null && ro(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, d = Math.min(i.start, a);
          i = i.end === void 0 ? d : Math.min(i.end, a), !e.extend && d > i && (a = i, i = d, d = a), a = uu(n, d);
          var p = uu(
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
  var K0 = g && "documentMode" in document && 11 >= document.documentMode, Cr = null, so = null, ps = null, lo = !1;
  function fu(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    lo || Cr == null || Cr !== P(i) || (i = Cr, "selectionStart" in i && ro(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), ps && fs(ps, i) || (ps = i, i = vl(so, "onSelect"), 0 < i.length && (t = new Ki("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = Cr)));
  }
  function gl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Er = { animationend: gl("Animation", "AnimationEnd"), animationiteration: gl("Animation", "AnimationIteration"), animationstart: gl("Animation", "AnimationStart"), transitionend: gl("Transition", "TransitionEnd") }, io = {}, pu = {};
  g && (pu = document.createElement("div").style, "AnimationEvent" in window || (delete Er.animationend.animation, delete Er.animationiteration.animation, delete Er.animationstart.animation), "TransitionEvent" in window || delete Er.transitionend.transition);
  function ml(e) {
    if (io[e]) return io[e];
    if (!Er[e]) return e;
    var t = Er[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in pu) return io[e] = t[n];
    return e;
  }
  var xu = ml("animationend"), gu = ml("animationiteration"), mu = ml("animationstart"), yu = ml("transitionend"), vu = /* @__PURE__ */ new Map(), wu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Fn(e, t) {
    vu.set(e, t), h(t, [e]);
  }
  for (var oo = 0; oo < wu.length; oo++) {
    var ao = wu[oo], Z0 = ao.toLowerCase(), G0 = ao[0].toUpperCase() + ao.slice(1);
    Fn(Z0, "on" + G0);
  }
  Fn(xu, "onAnimationEnd"), Fn(gu, "onAnimationIteration"), Fn(mu, "onAnimationStart"), Fn("dblclick", "onDoubleClick"), Fn("focusin", "onFocus"), Fn("focusout", "onBlur"), Fn(yu, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var xs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), q0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(xs));
  function ku(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, Zf(i, t, void 0, e), e.currentTarget = null;
  }
  function ju(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], a = i.event;
      i = i.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = i.length - 1; 0 <= p; p--) {
          var m = i[p], v = m.instance, b = m.currentTarget;
          if (m = m.listener, v !== d && a.isPropagationStopped()) break e;
          ku(a, m, b), d = v;
        }
        else for (p = 0; p < i.length; p++) {
          if (m = i[p], v = m.instance, b = m.currentTarget, m = m.listener, v !== d && a.isPropagationStopped()) break e;
          ku(a, m, b), d = v;
        }
      }
    }
    if (tl) throw e = Li, tl = !1, Li = null, e;
  }
  function Pe(e, t) {
    var n = t[mo];
    n === void 0 && (n = t[mo] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Cu(t, e, 2, !1), n.add(i));
  }
  function co(e, t, n) {
    var i = 0;
    t && (i |= 4), Cu(n, e, i, t);
  }
  var yl = "_reactListening" + Math.random().toString(36).slice(2);
  function gs(e) {
    if (!e[yl]) {
      e[yl] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (q0.has(n) || co(n, !1, e), co(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[yl] || (t[yl] = !0, co("selectionchange", !1, t));
    }
  }
  function Cu(e, t, n, i) {
    switch (Yc(t)) {
      case 1:
        var a = h0;
        break;
      case 4:
        a = f0;
        break;
      default:
        a = Yi;
    }
    n = a.bind(null, t, n, e), a = void 0, !Ti || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function uo(e, t, n, i, a) {
    var d = i;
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
          if (p = Jn(m), p === null) return;
          if (v = p.tag, v === 5 || v === 6) {
            i = d = p;
            continue e;
          }
          m = m.parentNode;
        }
      }
      i = i.return;
    }
    bc(function() {
      var b = d, B = Pi(n), T = [];
      e: {
        var _ = vu.get(e);
        if (_ !== void 0) {
          var Y = Ki, Z = e;
          switch (e) {
            case "keypress":
              if (hl(n) === 0) break e;
            case "keydown":
            case "keyup":
              Y = b0;
              break;
            case "focusin":
              Z = "focus", Y = qi;
              break;
            case "focusout":
              Z = "blur", Y = qi;
              break;
            case "beforeblur":
            case "afterblur":
              Y = qi;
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
              Y = Kc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = g0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = N0;
              break;
            case xu:
            case gu:
            case mu:
              Y = v0;
              break;
            case yu:
              Y = _0;
              break;
            case "scroll":
              Y = p0;
              break;
            case "wheel":
              Y = P0;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = k0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Gc;
          }
          var q = (t & 4) !== 0, Xe = !q && e === "scroll", E = q ? _ !== null ? _ + "Capture" : null : _;
          q = [];
          for (var k = b, S; k !== null; ) {
            S = k;
            var R = S.stateNode;
            if (S.tag === 5 && R !== null && (S = R, E !== null && (R = qr(k, E), R != null && q.push(ms(k, R, S)))), Xe) break;
            k = k.return;
          }
          0 < q.length && (_ = new Y(_, Z, null, n, B), T.push({ event: _, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", _ && n !== Bi && (Z = n.relatedTarget || n.fromElement) && (Jn(Z) || Z[cn])) break e;
          if ((Y || _) && (_ = B.window === B ? B : (_ = B.ownerDocument) ? _.defaultView || _.parentWindow : window, Y ? (Z = n.relatedTarget || n.toElement, Y = b, Z = Z ? Jn(Z) : null, Z !== null && (Xe = qn(Z), Z !== Xe || Z.tag !== 5 && Z.tag !== 6) && (Z = null)) : (Y = null, Z = b), Y !== Z)) {
            if (q = Kc, R = "onMouseLeave", E = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (q = Gc, R = "onPointerLeave", E = "onPointerEnter", k = "pointer"), Xe = Y == null ? _ : Dr(Y), S = Z == null ? _ : Dr(Z), _ = new q(R, k + "leave", Y, n, B), _.target = Xe, _.relatedTarget = S, R = null, Jn(B) === b && (q = new q(E, k + "enter", Z, n, B), q.target = S, q.relatedTarget = Xe, R = q), Xe = R, Y && Z) t: {
              for (q = Y, E = Z, k = 0, S = q; S; S = Sr(S)) k++;
              for (S = 0, R = E; R; R = Sr(R)) S++;
              for (; 0 < k - S; ) q = Sr(q), k--;
              for (; 0 < S - k; ) E = Sr(E), S--;
              for (; k--; ) {
                if (q === E || E !== null && q === E.alternate) break t;
                q = Sr(q), E = Sr(E);
              }
              q = null;
            }
            else q = null;
            Y !== null && Eu(T, _, Y, q, !1), Z !== null && Xe !== null && Eu(T, Xe, Z, q, !0);
          }
        }
        e: {
          if (_ = b ? Dr(b) : window, Y = _.nodeName && _.nodeName.toLowerCase(), Y === "select" || Y === "input" && _.type === "file") var ne = I0;
          else if (ru(_)) if (lu) ne = Y0;
          else {
            ne = H0;
            var ae = U0;
          }
          else (Y = _.nodeName) && Y.toLowerCase() === "input" && (_.type === "checkbox" || _.type === "radio") && (ne = V0);
          if (ne && (ne = ne(e, b))) {
            su(T, ne, n, B);
            break e;
          }
          ae && ae(e, _, b), e === "focusout" && (ae = _._wrapperState) && ae.controlled && _.type === "number" && G(_, "number", _.value);
        }
        switch (ae = b ? Dr(b) : window, e) {
          case "focusin":
            (ru(ae) || ae.contentEditable === "true") && (Cr = ae, so = b, ps = null);
            break;
          case "focusout":
            ps = so = Cr = null;
            break;
          case "mousedown":
            lo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lo = !1, fu(T, n, B);
            break;
          case "selectionchange":
            if (K0) break;
          case "keydown":
          case "keyup":
            fu(T, n, B);
        }
        var ce;
        if (eo) e: {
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
        else jr ? tu(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (qc && n.locale !== "ko" && (jr || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && jr && (ce = Qc()) : (bn = B, Xi = "value" in bn ? bn.value : bn.textContent, jr = !0)), ae = vl(b, fe), 0 < ae.length && (fe = new Zc(fe, e, null, n, B), T.push({ event: fe, listeners: ae }), ce ? fe.data = ce : (ce = nu(n), ce !== null && (fe.data = ce)))), (ce = $0 ? T0(e, n) : L0(e, n)) && (b = vl(b, "onBeforeInput"), 0 < b.length && (B = new Zc("onBeforeInput", "beforeinput", null, n, B), T.push({ event: B, listeners: b }), B.data = ce));
      }
      ju(T, t);
    });
  }
  function ms(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function vl(e, t) {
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
  function Eu(e, t, n, i, a) {
    for (var d = t._reactName, p = []; n !== null && n !== i; ) {
      var m = n, v = m.alternate, b = m.stateNode;
      if (v !== null && v === i) break;
      m.tag === 5 && b !== null && (m = b, a ? (v = qr(n, d), v != null && p.unshift(ms(n, v, m))) : a || (v = qr(n, d), v != null && p.push(ms(n, v, m)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var J0 = /\r\n?/g, ep = /\u0000|\uFFFD/g;
  function Su(e) {
    return (typeof e == "string" ? e : "" + e).replace(J0, `
`).replace(ep, "");
  }
  function wl(e, t, n) {
    if (t = Su(t), Su(e) !== t && n) throw Error(o(425));
  }
  function kl() {
  }
  var ho = null, fo = null;
  function po(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var xo = typeof setTimeout == "function" ? setTimeout : void 0, tp = typeof clearTimeout == "function" ? clearTimeout : void 0, Au = typeof Promise == "function" ? Promise : void 0, np = typeof queueMicrotask == "function" ? queueMicrotask : typeof Au < "u" ? function(e) {
    return Au.resolve(null).then(e).catch(rp);
  } : xo;
  function rp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function go(e, t) {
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
  function Du(e) {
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
  var Ar = Math.random().toString(36).slice(2), tn = "__reactFiber$" + Ar, ys = "__reactProps$" + Ar, cn = "__reactContainer$" + Ar, mo = "__reactEvents$" + Ar, sp = "__reactListeners$" + Ar, lp = "__reactHandles$" + Ar;
  function Jn(e) {
    var t = e[tn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[cn] || n[tn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Du(e); e !== null; ) {
          if (n = e[tn]) return n;
          e = Du(e);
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
  function Dr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function jl(e) {
    return e[ys] || null;
  }
  var yo = [], br = -1;
  function Nn(e) {
    return { current: e };
  }
  function ze(e) {
    0 > br || (e.current = yo[br], yo[br] = null, br--);
  }
  function Be(e, t) {
    br++, yo[br] = e.current, e.current = t;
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
  function Cl() {
    ze(jt), ze(pt);
  }
  function bu(e, t, n) {
    if (pt.current !== Mn) throw Error(o(168));
    Be(pt, t), Be(jt, n);
  }
  function Fu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var a in i) if (!(a in t)) throw Error(o(108, De(e) || "Unknown", a));
    return Q({}, n, i);
  }
  function El(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Mn, er = pt.current, Be(pt, e), Be(jt, jt.current), !0;
  }
  function Wu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = Fu(e, t, er), i.__reactInternalMemoizedMergedChildContext = e, ze(jt), ze(pt), Be(pt, e)) : ze(jt), Be(jt, n);
  }
  var un = null, Sl = !1, vo = !1;
  function Nu(e) {
    un === null ? un = [e] : un.push(e);
  }
  function ip(e) {
    Sl = !0, Nu(e);
  }
  function _n() {
    if (!vo && un !== null) {
      vo = !0;
      var e = 0, t = We;
      try {
        var n = un;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        un = null, Sl = !1;
      } catch (a) {
        throw un !== null && (un = un.slice(e + 1)), _c(Ri, _n), a;
      } finally {
        We = t, vo = !1;
      }
    }
    return null;
  }
  var Wr = [], Nr = 0, Al = null, Dl = 0, Tt = [], Lt = 0, tr = null, dn = 1, hn = "";
  function nr(e, t) {
    Wr[Nr++] = Dl, Wr[Nr++] = Al, Al = e, Dl = t;
  }
  function Mu(e, t, n) {
    Tt[Lt++] = dn, Tt[Lt++] = hn, Tt[Lt++] = tr, tr = e;
    var i = dn;
    e = hn;
    var a = 32 - Yt(i) - 1;
    i &= ~(1 << a), n += 1;
    var d = 32 - Yt(t) + a;
    if (30 < d) {
      var p = a - a % 5;
      d = (i & (1 << p) - 1).toString(32), i >>= p, a -= p, dn = 1 << 32 - Yt(t) + a | n << a | i, hn = d + e;
    } else dn = 1 << d | n << a | i, hn = e;
  }
  function wo(e) {
    e.return !== null && (nr(e, 1), Mu(e, 1, 0));
  }
  function ko(e) {
    for (; e === Al; ) Al = Wr[--Nr], Wr[Nr] = null, Dl = Wr[--Nr], Wr[Nr] = null;
    for (; e === tr; ) tr = Tt[--Lt], Tt[Lt] = null, hn = Tt[--Lt], Tt[Lt] = null, dn = Tt[--Lt], Tt[Lt] = null;
  }
  var Bt = null, Pt = null, $e = !1, Xt = null;
  function _u(e, t) {
    var n = Ut(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Bu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = Wn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Bt = e, Pt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = tr !== null ? { id: dn, overflow: hn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ut(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Bt = e, Pt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function jo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Co(e) {
    if ($e) {
      var t = Pt;
      if (t) {
        var n = t;
        if (!Bu(e, t)) {
          if (jo(e)) throw Error(o(418));
          t = Wn(n.nextSibling);
          var i = Bt;
          t && Bu(e, t) ? _u(i, n) : (e.flags = e.flags & -4097 | 2, $e = !1, Bt = e);
        }
      } else {
        if (jo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, $e = !1, Bt = e;
      }
    }
  }
  function Pu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Bt = e;
  }
  function bl(e) {
    if (e !== Bt) return !1;
    if (!$e) return Pu(e), $e = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !po(e.type, e.memoizedProps)), t && (t = Pt)) {
      if (jo(e)) throw zu(), Error(o(418));
      for (; t; ) _u(e, t), t = Wn(t.nextSibling);
    }
    if (Pu(e), e.tag === 13) {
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
  function zu() {
    for (var e = Pt; e; ) e = Wn(e.nextSibling);
  }
  function Mr() {
    Pt = Bt = null, $e = !1;
  }
  function Eo(e) {
    Xt === null ? Xt = [e] : Xt.push(e);
  }
  var op = ee.ReactCurrentBatchConfig;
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
  function Fl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function $u(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Tu(e) {
    function t(E, k) {
      if (e) {
        var S = E.deletions;
        S === null ? (E.deletions = [k], E.flags |= 16) : S.push(k);
      }
    }
    function n(E, k) {
      if (!e) return null;
      for (; k !== null; ) t(E, k), k = k.sibling;
      return null;
    }
    function i(E, k) {
      for (E = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? E.set(k.key, k) : E.set(k.index, k), k = k.sibling;
      return E;
    }
    function a(E, k) {
      return E = On(E, k), E.index = 0, E.sibling = null, E;
    }
    function d(E, k, S) {
      return E.index = S, e ? (S = E.alternate, S !== null ? (S = S.index, S < k ? (E.flags |= 2, k) : S) : (E.flags |= 2, k)) : (E.flags |= 1048576, k);
    }
    function p(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function m(E, k, S, R) {
      return k === null || k.tag !== 6 ? (k = xa(S, E.mode, R), k.return = E, k) : (k = a(k, S), k.return = E, k);
    }
    function v(E, k, S, R) {
      var ne = S.type;
      return ne === ye ? B(E, k, S.props.children, R, S.key) : k !== null && (k.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === rt && $u(ne) === k.type) ? (R = a(k, S.props), R.ref = ws(E, k, S), R.return = E, R) : (R = Jl(S.type, S.key, S.props, null, E.mode, R), R.ref = ws(E, k, S), R.return = E, R);
    }
    function b(E, k, S, R) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== S.containerInfo || k.stateNode.implementation !== S.implementation ? (k = ga(S, E.mode, R), k.return = E, k) : (k = a(k, S.children || []), k.return = E, k);
    }
    function B(E, k, S, R, ne) {
      return k === null || k.tag !== 7 ? (k = ur(S, E.mode, R, ne), k.return = E, k) : (k = a(k, S), k.return = E, k);
    }
    function T(E, k, S) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = xa("" + k, E.mode, S), k.return = E, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case H:
            return S = Jl(k.type, k.key, k.props, null, E.mode, S), S.ref = ws(E, null, k), S.return = E, S;
          case le:
            return k = ga(k, E.mode, S), k.return = E, k;
          case rt:
            var R = k._init;
            return T(E, R(k._payload), S);
        }
        if (V(k) || ue(k)) return k = ur(k, E.mode, S, null), k.return = E, k;
        Fl(E, k);
      }
      return null;
    }
    function _(E, k, S, R) {
      var ne = k !== null ? k.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number") return ne !== null ? null : m(E, k, "" + S, R);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case H:
            return S.key === ne ? v(E, k, S, R) : null;
          case le:
            return S.key === ne ? b(E, k, S, R) : null;
          case rt:
            return ne = S._init, _(
              E,
              k,
              ne(S._payload),
              R
            );
        }
        if (V(S) || ue(S)) return ne !== null ? null : B(E, k, S, R, null);
        Fl(E, S);
      }
      return null;
    }
    function Y(E, k, S, R, ne) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return E = E.get(S) || null, m(k, E, "" + R, ne);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case H:
            return E = E.get(R.key === null ? S : R.key) || null, v(k, E, R, ne);
          case le:
            return E = E.get(R.key === null ? S : R.key) || null, b(k, E, R, ne);
          case rt:
            var ae = R._init;
            return Y(E, k, S, ae(R._payload), ne);
        }
        if (V(R) || ue(R)) return E = E.get(S) || null, B(k, E, R, ne, null);
        Fl(k, R);
      }
      return null;
    }
    function Z(E, k, S, R) {
      for (var ne = null, ae = null, ce = k, fe = k = 0, ot = null; ce !== null && fe < S.length; fe++) {
        ce.index > fe ? (ot = ce, ce = null) : ot = ce.sibling;
        var Fe = _(E, ce, S[fe], R);
        if (Fe === null) {
          ce === null && (ce = ot);
          break;
        }
        e && ce && Fe.alternate === null && t(E, ce), k = d(Fe, k, fe), ae === null ? ne = Fe : ae.sibling = Fe, ae = Fe, ce = ot;
      }
      if (fe === S.length) return n(E, ce), $e && nr(E, fe), ne;
      if (ce === null) {
        for (; fe < S.length; fe++) ce = T(E, S[fe], R), ce !== null && (k = d(ce, k, fe), ae === null ? ne = ce : ae.sibling = ce, ae = ce);
        return $e && nr(E, fe), ne;
      }
      for (ce = i(E, ce); fe < S.length; fe++) ot = Y(ce, E, fe, S[fe], R), ot !== null && (e && ot.alternate !== null && ce.delete(ot.key === null ? fe : ot.key), k = d(ot, k, fe), ae === null ? ne = ot : ae.sibling = ot, ae = ot);
      return e && ce.forEach(function(In) {
        return t(E, In);
      }), $e && nr(E, fe), ne;
    }
    function q(E, k, S, R) {
      var ne = ue(S);
      if (typeof ne != "function") throw Error(o(150));
      if (S = ne.call(S), S == null) throw Error(o(151));
      for (var ae = ne = null, ce = k, fe = k = 0, ot = null, Fe = S.next(); ce !== null && !Fe.done; fe++, Fe = S.next()) {
        ce.index > fe ? (ot = ce, ce = null) : ot = ce.sibling;
        var In = _(E, ce, Fe.value, R);
        if (In === null) {
          ce === null && (ce = ot);
          break;
        }
        e && ce && In.alternate === null && t(E, ce), k = d(In, k, fe), ae === null ? ne = In : ae.sibling = In, ae = In, ce = ot;
      }
      if (Fe.done) return n(
        E,
        ce
      ), $e && nr(E, fe), ne;
      if (ce === null) {
        for (; !Fe.done; fe++, Fe = S.next()) Fe = T(E, Fe.value, R), Fe !== null && (k = d(Fe, k, fe), ae === null ? ne = Fe : ae.sibling = Fe, ae = Fe);
        return $e && nr(E, fe), ne;
      }
      for (ce = i(E, ce); !Fe.done; fe++, Fe = S.next()) Fe = Y(ce, E, fe, Fe.value, R), Fe !== null && (e && Fe.alternate !== null && ce.delete(Fe.key === null ? fe : Fe.key), k = d(Fe, k, fe), ae === null ? ne = Fe : ae.sibling = Fe, ae = Fe);
      return e && ce.forEach(function(Rp) {
        return t(E, Rp);
      }), $e && nr(E, fe), ne;
    }
    function Xe(E, k, S, R) {
      if (typeof S == "object" && S !== null && S.type === ye && S.key === null && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case H:
            e: {
              for (var ne = S.key, ae = k; ae !== null; ) {
                if (ae.key === ne) {
                  if (ne = S.type, ne === ye) {
                    if (ae.tag === 7) {
                      n(E, ae.sibling), k = a(ae, S.props.children), k.return = E, E = k;
                      break e;
                    }
                  } else if (ae.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === rt && $u(ne) === ae.type) {
                    n(E, ae.sibling), k = a(ae, S.props), k.ref = ws(E, ae, S), k.return = E, E = k;
                    break e;
                  }
                  n(E, ae);
                  break;
                } else t(E, ae);
                ae = ae.sibling;
              }
              S.type === ye ? (k = ur(S.props.children, E.mode, R, S.key), k.return = E, E = k) : (R = Jl(S.type, S.key, S.props, null, E.mode, R), R.ref = ws(E, k, S), R.return = E, E = R);
            }
            return p(E);
          case le:
            e: {
              for (ae = S.key; k !== null; ) {
                if (k.key === ae) if (k.tag === 4 && k.stateNode.containerInfo === S.containerInfo && k.stateNode.implementation === S.implementation) {
                  n(E, k.sibling), k = a(k, S.children || []), k.return = E, E = k;
                  break e;
                } else {
                  n(E, k);
                  break;
                }
                else t(E, k);
                k = k.sibling;
              }
              k = ga(S, E.mode, R), k.return = E, E = k;
            }
            return p(E);
          case rt:
            return ae = S._init, Xe(E, k, ae(S._payload), R);
        }
        if (V(S)) return Z(E, k, S, R);
        if (ue(S)) return q(E, k, S, R);
        Fl(E, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" ? (S = "" + S, k !== null && k.tag === 6 ? (n(E, k.sibling), k = a(k, S), k.return = E, E = k) : (n(E, k), k = xa(S, E.mode, R), k.return = E, E = k), p(E)) : n(E, k);
    }
    return Xe;
  }
  var _r = Tu(!0), Lu = Tu(!1), Wl = Nn(null), Nl = null, Br = null, So = null;
  function Ao() {
    So = Br = Nl = null;
  }
  function Do(e) {
    var t = Wl.current;
    ze(Wl), e._currentValue = t;
  }
  function bo(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Pr(e, t) {
    Nl = e, So = Br = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Et = !0), e.firstContext = null);
  }
  function Rt(e) {
    var t = e._currentValue;
    if (So !== e) if (e = { context: e, memoizedValue: t, next: null }, Br === null) {
      if (Nl === null) throw Error(o(308));
      Br = e, Nl.dependencies = { lanes: 0, firstContext: e };
    } else Br = Br.next = e;
    return t;
  }
  var rr = null;
  function Fo(e) {
    rr === null ? rr = [e] : rr.push(e);
  }
  function Ru(e, t, n, i) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Fo(t)) : (n.next = a.next, a.next = n), t.interleaved = n, fn(e, i);
  }
  function fn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Bn = !1;
  function Wo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ou(e, t) {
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
    return a = i.interleaved, a === null ? (t.next = t, Fo(i)) : (t.next = a.next, a.next = t), i.interleaved = t, fn(e, n);
  }
  function Ml(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ui(e, n);
    }
  }
  function Iu(e, t) {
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
  function _l(e, t, n, i) {
    var a = e.updateQueue;
    Bn = !1;
    var d = a.firstBaseUpdate, p = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var v = m, b = v.next;
      v.next = null, p === null ? d = b : p.next = b, p = v;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, m = B.lastBaseUpdate, m !== p && (m === null ? B.firstBaseUpdate = b : m.next = b, B.lastBaseUpdate = v));
    }
    if (d !== null) {
      var T = a.baseState;
      p = 0, B = b = v = null, m = d;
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
            var Z = e, q = m;
            switch (_ = t, Y = n, q.tag) {
              case 1:
                if (Z = q.payload, typeof Z == "function") {
                  T = Z.call(Y, T, _);
                  break e;
                }
                T = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = q.payload, _ = typeof Z == "function" ? Z.call(Y, T, _) : Z, _ == null) break e;
                T = Q({}, T, _);
                break e;
              case 2:
                Bn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, _ = a.effects, _ === null ? a.effects = [m] : _.push(m));
        } else Y = { eventTime: Y, lane: _, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, B === null ? (b = B = Y, v = T) : B = B.next = Y, p |= _;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null) break;
          _ = m, m = _.next, _.next = null, a.lastBaseUpdate = _, a.shared.pending = null;
        }
      } while (!0);
      if (B === null && (v = T), a.baseState = v, a.firstBaseUpdate = b, a.lastBaseUpdate = B, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          p |= a.lane, a = a.next;
        while (a !== t);
      } else d === null && (a.shared.lanes = 0);
      ir |= p, e.lanes = p, e.memoizedState = T;
    }
  }
  function Uu(e, t, n) {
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
  function No(e, t) {
    switch (Be(Cs, t), Be(js, e), Be(nn, ks), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : qe(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = qe(t, e);
    }
    ze(nn), Be(nn, t);
  }
  function zr() {
    ze(nn), ze(js), ze(Cs);
  }
  function Hu(e) {
    sr(Cs.current);
    var t = sr(nn.current), n = qe(t, e.type);
    t !== n && (Be(js, e), Be(nn, n));
  }
  function Mo(e) {
    js.current === e && (ze(nn), ze(js));
  }
  var Le = Nn(0);
  function Bl(e) {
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
  var _o = [];
  function Bo() {
    for (var e = 0; e < _o.length; e++) _o[e]._workInProgressVersionPrimary = null;
    _o.length = 0;
  }
  var Pl = ee.ReactCurrentDispatcher, Po = ee.ReactCurrentBatchConfig, lr = 0, Re = null, Je = null, lt = null, zl = !1, Es = !1, Ss = 0, ap = 0;
  function xt() {
    throw Error(o(321));
  }
  function zo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Qt(e[n], t[n])) return !1;
    return !0;
  }
  function $o(e, t, n, i, a, d) {
    if (lr = d, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Pl.current = e === null || e.memoizedState === null ? hp : fp, e = n(i, a), Es) {
      d = 0;
      do {
        if (Es = !1, Ss = 0, 25 <= d) throw Error(o(301));
        d += 1, lt = Je = null, t.updateQueue = null, Pl.current = pp, e = n(i, a);
      } while (Es);
    }
    if (Pl.current = Ll, t = Je !== null && Je.next !== null, lr = 0, lt = Je = Re = null, zl = !1, t) throw Error(o(300));
    return e;
  }
  function To() {
    var e = Ss !== 0;
    return Ss = 0, e;
  }
  function rn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return lt === null ? Re.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function Ot() {
    if (Je === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = lt === null ? Re.memoizedState : lt.next;
    if (t !== null) lt = t, Je = e;
    else {
      if (e === null) throw Error(o(310));
      Je = e, e = { memoizedState: Je.memoizedState, baseState: Je.baseState, baseQueue: Je.baseQueue, queue: Je.queue, next: null }, lt === null ? Re.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function As(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Lo(e) {
    var t = Ot(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = Je, a = i.baseQueue, d = n.pending;
    if (d !== null) {
      if (a !== null) {
        var p = a.next;
        a.next = d.next, d.next = p;
      }
      i.baseQueue = a = d, n.pending = null;
    }
    if (a !== null) {
      d = a.next, i = i.baseState;
      var m = p = null, v = null, b = d;
      do {
        var B = b.lane;
        if ((lr & B) === B) v !== null && (v = v.next = { lane: 0, action: b.action, hasEagerState: b.hasEagerState, eagerState: b.eagerState, next: null }), i = b.hasEagerState ? b.eagerState : e(i, b.action);
        else {
          var T = {
            lane: B,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          };
          v === null ? (m = v = T, p = i) : v = v.next = T, Re.lanes |= B, ir |= B;
        }
        b = b.next;
      } while (b !== null && b !== d);
      v === null ? p = i : v.next = m, Qt(i, t.memoizedState) || (Et = !0), t.memoizedState = i, t.baseState = p, t.baseQueue = v, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        d = a.lane, Re.lanes |= d, ir |= d, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ro(e) {
    var t = Ot(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, a = n.pending, d = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = a = a.next;
      do
        d = e(d, p.action), p = p.next;
      while (p !== a);
      Qt(d, t.memoizedState) || (Et = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, i];
  }
  function Vu() {
  }
  function Yu(e, t) {
    var n = Re, i = Ot(), a = t(), d = !Qt(i.memoizedState, a);
    if (d && (i.memoizedState = a, Et = !0), i = i.queue, Oo(Ku.bind(null, n, i, e), [e]), i.getSnapshot !== t || d || lt !== null && lt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ds(9, Xu.bind(null, n, i, a, t), void 0, null), it === null) throw Error(o(349));
      (lr & 30) !== 0 || Qu(n, t, a);
    }
    return a;
  }
  function Qu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Xu(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Zu(t) && Gu(e);
  }
  function Ku(e, t, n) {
    return n(function() {
      Zu(t) && Gu(e);
    });
  }
  function Zu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Qt(e, n);
    } catch {
      return !0;
    }
  }
  function Gu(e) {
    var t = fn(e, 1);
    t !== null && qt(t, e, 1, -1);
  }
  function qu(e) {
    var t = rn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: As, lastRenderedState: e }, t.queue = e, e = e.dispatch = dp.bind(null, Re, e), [t.memoizedState, e];
  }
  function Ds(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Ju() {
    return Ot().memoizedState;
  }
  function $l(e, t, n, i) {
    var a = rn();
    Re.flags |= e, a.memoizedState = Ds(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Tl(e, t, n, i) {
    var a = Ot();
    i = i === void 0 ? null : i;
    var d = void 0;
    if (Je !== null) {
      var p = Je.memoizedState;
      if (d = p.destroy, i !== null && zo(i, p.deps)) {
        a.memoizedState = Ds(t, n, d, i);
        return;
      }
    }
    Re.flags |= e, a.memoizedState = Ds(1 | t, n, d, i);
  }
  function ed(e, t) {
    return $l(8390656, 8, e, t);
  }
  function Oo(e, t) {
    return Tl(2048, 8, e, t);
  }
  function td(e, t) {
    return Tl(4, 2, e, t);
  }
  function nd(e, t) {
    return Tl(4, 4, e, t);
  }
  function rd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function sd(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Tl(4, 4, rd.bind(null, t, e), n);
  }
  function Io() {
  }
  function ld(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && zo(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function id(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && zo(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function od(e, t, n) {
    return (lr & 21) === 0 ? (e.baseState && (e.baseState = !1, Et = !0), e.memoizedState = n) : (Qt(n, t) || (n = $c(), Re.lanes |= n, ir |= n, e.baseState = !0), t);
  }
  function cp(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Po.transition;
    Po.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Po.transition = i;
    }
  }
  function ad() {
    return Ot().memoizedState;
  }
  function up(e, t, n) {
    var i = Ln(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, cd(e)) ud(t, n);
    else if (n = Ru(e, t, n, i), n !== null) {
      var a = vt();
      qt(n, e, i, a), dd(n, t, i);
    }
  }
  function dp(e, t, n) {
    var i = Ln(e), a = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (cd(e)) ud(t, a);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var p = t.lastRenderedState, m = d(p, n);
        if (a.hasEagerState = !0, a.eagerState = m, Qt(m, p)) {
          var v = t.interleaved;
          v === null ? (a.next = a, Fo(t)) : (a.next = v.next, v.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = Ru(e, t, a, i), n !== null && (a = vt(), qt(n, e, i, a), dd(n, t, i));
    }
  }
  function cd(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function ud(e, t) {
    Es = zl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function dd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ui(e, n);
    }
  }
  var Ll = { readContext: Rt, useCallback: xt, useContext: xt, useEffect: xt, useImperativeHandle: xt, useInsertionEffect: xt, useLayoutEffect: xt, useMemo: xt, useReducer: xt, useRef: xt, useState: xt, useDebugValue: xt, useDeferredValue: xt, useTransition: xt, useMutableSource: xt, useSyncExternalStore: xt, useId: xt, unstable_isNewReconciler: !1 }, hp = { readContext: Rt, useCallback: function(e, t) {
    return rn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Rt, useEffect: ed, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, $l(
      4194308,
      4,
      rd.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return $l(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return $l(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = rn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = rn();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = up.bind(null, Re, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = rn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: qu, useDebugValue: Io, useDeferredValue: function(e) {
    return rn().memoizedState = e;
  }, useTransition: function() {
    var e = qu(!1), t = e[0];
    return e = cp.bind(null, e[1]), rn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = Re, a = rn();
    if ($e) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), it === null) throw Error(o(349));
      (lr & 30) !== 0 || Qu(i, t, n);
    }
    a.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return a.queue = d, ed(Ku.bind(
      null,
      i,
      d,
      e
    ), [e]), i.flags |= 2048, Ds(9, Xu.bind(null, i, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = rn(), t = it.identifierPrefix;
    if ($e) {
      var n = hn, i = dn;
      n = (i & ~(1 << 32 - Yt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ss++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ap++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, fp = {
    readContext: Rt,
    useCallback: ld,
    useContext: Rt,
    useEffect: Oo,
    useImperativeHandle: sd,
    useInsertionEffect: td,
    useLayoutEffect: nd,
    useMemo: id,
    useReducer: Lo,
    useRef: Ju,
    useState: function() {
      return Lo(As);
    },
    useDebugValue: Io,
    useDeferredValue: function(e) {
      var t = Ot();
      return od(t, Je.memoizedState, e);
    },
    useTransition: function() {
      var e = Lo(As)[0], t = Ot().memoizedState;
      return [e, t];
    },
    useMutableSource: Vu,
    useSyncExternalStore: Yu,
    useId: ad,
    unstable_isNewReconciler: !1
  }, pp = { readContext: Rt, useCallback: ld, useContext: Rt, useEffect: Oo, useImperativeHandle: sd, useInsertionEffect: td, useLayoutEffect: nd, useMemo: id, useReducer: Ro, useRef: Ju, useState: function() {
    return Ro(As);
  }, useDebugValue: Io, useDeferredValue: function(e) {
    var t = Ot();
    return Je === null ? t.memoizedState = e : od(t, Je.memoizedState, e);
  }, useTransition: function() {
    var e = Ro(As)[0], t = Ot().memoizedState;
    return [e, t];
  }, useMutableSource: Vu, useSyncExternalStore: Yu, useId: ad, unstable_isNewReconciler: !1 };
  function Kt(e, t) {
    if (e && e.defaultProps) {
      t = Q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Uo(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : Q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Rl = { isMounted: function(e) {
    return (e = e._reactInternals) ? qn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = vt(), a = Ln(e), d = pn(i, a);
    d.payload = t, n != null && (d.callback = n), t = Pn(e, d, a), t !== null && (qt(t, e, a, i), Ml(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = vt(), a = Ln(e), d = pn(i, a);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = Pn(e, d, a), t !== null && (qt(t, e, a, i), Ml(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = vt(), i = Ln(e), a = pn(n, i);
    a.tag = 2, t != null && (a.callback = t), t = Pn(e, a, i), t !== null && (qt(t, e, i, n), Ml(t, e, i));
  } };
  function hd(e, t, n, i, a, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, d, p) : t.prototype && t.prototype.isPureReactComponent ? !fs(n, i) || !fs(a, d) : !0;
  }
  function fd(e, t, n) {
    var i = !1, a = Mn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = Rt(d) : (a = Ct(t) ? er : pt.current, i = t.contextTypes, d = (i = i != null) ? Fr(e, a) : Mn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Rl, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function pd(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Rl.enqueueReplaceState(t, t.state, null);
  }
  function Ho(e, t, n, i) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, Wo(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? a.context = Rt(d) : (d = Ct(t) ? er : pt.current, a.context = Fr(e, d)), a.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Uo(e, t, d, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Rl.enqueueReplaceState(a, a.state, null), _l(e, n, a, i), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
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
  function Vo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var xp = typeof WeakMap == "function" ? WeakMap : Map;
  function xd(e, t, n) {
    n = pn(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      Ql || (Ql = !0, oa = i), Yo(e, t);
    }, n;
  }
  function gd(e, t, n) {
    n = pn(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var a = t.value;
      n.payload = function() {
        return i(a);
      }, n.callback = function() {
        Yo(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (n.callback = function() {
      Yo(e, t), typeof i != "function" && ($n === null ? $n = /* @__PURE__ */ new Set([this]) : $n.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function md(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new xp();
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(n) || (a.add(n), e = Fp.bind(null, e, t, n), t.then(e, e));
  }
  function yd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function vd(e, t, n, i, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = pn(-1, 1), t.tag = 2, Pn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var gp = ee.ReactCurrentOwner, Et = !1;
  function yt(e, t, n, i) {
    t.child = e === null ? Lu(t, null, n, i) : _r(t, e.child, n, i);
  }
  function wd(e, t, n, i, a) {
    n = n.render;
    var d = t.ref;
    return Pr(t, a), i = $o(e, t, n, i, d, a), n = To(), e !== null && !Et ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, xn(e, t, a)) : ($e && n && wo(t), t.flags |= 1, yt(e, t, i, a), t.child);
  }
  function kd(e, t, n, i, a) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !pa(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, jd(e, t, d, i, a)) : (e = Jl(n.type, null, i, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & a) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fs, n(p, i) && e.ref === t.ref) return xn(e, t, a);
    }
    return t.flags |= 1, e = On(d, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function jd(e, t, n, i, a) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (fs(d, i) && e.ref === t.ref) if (Et = !1, t.pendingProps = i = d, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Et = !0);
      else return t.lanes = e.lanes, xn(e, t, a);
    }
    return Qo(e, t, n, i, a);
  }
  function Cd(e, t, n) {
    var i = t.pendingProps, a = i.children, d = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Be(Lr, zt), zt |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Be(Lr, zt), zt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = d !== null ? d.baseLanes : n, Be(Lr, zt), zt |= i;
    }
    else d !== null ? (i = d.baseLanes | n, t.memoizedState = null) : i = n, Be(Lr, zt), zt |= i;
    return yt(e, t, a, n), t.child;
  }
  function Ed(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Qo(e, t, n, i, a) {
    var d = Ct(n) ? er : pt.current;
    return d = Fr(t, d), Pr(t, a), n = $o(e, t, n, i, d, a), i = To(), e !== null && !Et ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, xn(e, t, a)) : ($e && i && wo(t), t.flags |= 1, yt(e, t, n, a), t.child);
  }
  function Sd(e, t, n, i, a) {
    if (Ct(n)) {
      var d = !0;
      El(t);
    } else d = !1;
    if (Pr(t, a), t.stateNode === null) Il(e, t), fd(t, n, i), Ho(t, n, i, a), i = !0;
    else if (e === null) {
      var p = t.stateNode, m = t.memoizedProps;
      p.props = m;
      var v = p.context, b = n.contextType;
      typeof b == "object" && b !== null ? b = Rt(b) : (b = Ct(n) ? er : pt.current, b = Fr(t, b));
      var B = n.getDerivedStateFromProps, T = typeof B == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      T || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== i || v !== b) && pd(t, p, i, b), Bn = !1;
      var _ = t.memoizedState;
      p.state = _, _l(t, i, p, a), v = t.memoizedState, m !== i || _ !== v || jt.current || Bn ? (typeof B == "function" && (Uo(t, n, B, i), v = t.memoizedState), (m = Bn || hd(t, n, m, i, _, v, b)) ? (T || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = v), p.props = i, p.state = v, p.context = b, i = m) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      p = t.stateNode, Ou(e, t), m = t.memoizedProps, b = t.type === t.elementType ? m : Kt(t.type, m), p.props = b, T = t.pendingProps, _ = p.context, v = n.contextType, typeof v == "object" && v !== null ? v = Rt(v) : (v = Ct(n) ? er : pt.current, v = Fr(t, v));
      var Y = n.getDerivedStateFromProps;
      (B = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (m !== T || _ !== v) && pd(t, p, i, v), Bn = !1, _ = t.memoizedState, p.state = _, _l(t, i, p, a);
      var Z = t.memoizedState;
      m !== T || _ !== Z || jt.current || Bn ? (typeof Y == "function" && (Uo(t, n, Y, i), Z = t.memoizedState), (b = Bn || hd(t, n, b, i, _, Z, v) || !1) ? (B || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(i, Z, v), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(i, Z, v)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = Z), p.props = i, p.state = Z, p.context = v, i = b) : (typeof p.componentDidUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Xo(e, t, n, i, d, a);
  }
  function Xo(e, t, n, i, a, d) {
    Ed(e, t);
    var p = (t.flags & 128) !== 0;
    if (!i && !p) return a && Wu(t, n, !1), xn(e, t, d);
    i = t.stateNode, gp.current = t;
    var m = p && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && p ? (t.child = _r(t, e.child, null, d), t.child = _r(t, null, m, d)) : yt(e, t, m, d), t.memoizedState = i.state, a && Wu(t, n, !0), t.child;
  }
  function Ad(e) {
    var t = e.stateNode;
    t.pendingContext ? bu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && bu(e, t.context, !1), No(e, t.containerInfo);
  }
  function Dd(e, t, n, i, a) {
    return Mr(), Eo(a), t.flags |= 256, yt(e, t, n, i), t.child;
  }
  var Ko = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Zo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function bd(e, t, n) {
    var i = t.pendingProps, a = Le.current, d = !1, p = (t.flags & 128) !== 0, m;
    if ((m = p) || (m = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), m ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Be(Le, a & 1), e === null)
      return Co(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = i.children, e = i.fallback, d ? (i = t.mode, d = t.child, p = { mode: "hidden", children: p }, (i & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = ei(p, i, 0, null), e = ur(e, i, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = Zo(n), t.memoizedState = Ko, e) : Go(t, p));
    if (a = e.memoizedState, a !== null && (m = a.dehydrated, m !== null)) return mp(e, t, p, i, m, a, n);
    if (d) {
      d = i.fallback, p = t.mode, a = e.child, m = a.sibling;
      var v = { mode: "hidden", children: i.children };
      return (p & 1) === 0 && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = v, t.deletions = null) : (i = On(a, v), i.subtreeFlags = a.subtreeFlags & 14680064), m !== null ? d = On(m, d) : (d = ur(d, p, n, null), d.flags |= 2), d.return = t, i.return = t, i.sibling = d, t.child = i, i = d, d = t.child, p = e.child.memoizedState, p = p === null ? Zo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = Ko, i;
    }
    return d = e.child, e = d.sibling, i = On(d, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function Go(e, t) {
    return t = ei({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ol(e, t, n, i) {
    return i !== null && Eo(i), _r(t, e.child, null, n), e = Go(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function mp(e, t, n, i, a, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Vo(Error(o(422))), Ol(e, t, p, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = i.fallback, a = t.mode, i = ei({ mode: "visible", children: i.children }, a, 0, null), d = ur(d, a, p, null), d.flags |= 2, i.return = t, d.return = t, i.sibling = d, t.child = i, (t.mode & 1) !== 0 && _r(t, e.child, null, p), t.child.memoizedState = Zo(p), t.memoizedState = Ko, d);
    if ((t.mode & 1) === 0) return Ol(e, t, p, null);
    if (a.data === "$!") {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var m = i.dgst;
      return i = m, d = Error(o(419)), i = Vo(d, i, void 0), Ol(e, t, p, i);
    }
    if (m = (p & e.childLanes) !== 0, Et || m) {
      if (i = it, i !== null) {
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
        a = (a & (i.suspendedLanes | p)) !== 0 ? 0 : a, a !== 0 && a !== d.retryLane && (d.retryLane = a, fn(e, a), qt(i, e, a, -1));
      }
      return fa(), i = Vo(Error(o(421))), Ol(e, t, p, i);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Wp.bind(null, e), a._reactRetry = t, null) : (e = d.treeContext, Pt = Wn(a.nextSibling), Bt = t, $e = !0, Xt = null, e !== null && (Tt[Lt++] = dn, Tt[Lt++] = hn, Tt[Lt++] = tr, dn = e.id, hn = e.overflow, tr = t), t = Go(t, i.children), t.flags |= 4096, t);
  }
  function Fd(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), bo(e.return, t, n);
  }
  function qo(e, t, n, i, a) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: a } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = i, d.tail = n, d.tailMode = a);
  }
  function Wd(e, t, n) {
    var i = t.pendingProps, a = i.revealOrder, d = i.tail;
    if (yt(e, t, i.children, n), i = Le.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Fd(e, n, t);
        else if (e.tag === 19) Fd(e, n, t);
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
    if (Be(Le, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Bl(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), qo(t, !1, a, n, d);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Bl(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        qo(t, !0, n, null, d);
        break;
      case "together":
        qo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Il(e, t) {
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
  function yp(e, t, n) {
    switch (t.tag) {
      case 3:
        Ad(t), Mr();
        break;
      case 5:
        Hu(t);
        break;
      case 1:
        Ct(t.type) && El(t);
        break;
      case 4:
        No(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, a = t.memoizedProps.value;
        Be(Wl, i._currentValue), i._currentValue = a;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (Be(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? bd(e, t, n) : (Be(Le, Le.current & 1), e = xn(e, t, n), e !== null ? e.sibling : null);
        Be(Le, Le.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return Wd(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Be(Le, Le.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Cd(e, t, n);
    }
    return xn(e, t, n);
  }
  var Nd, Jo, Md, _d;
  Nd = function(e, t) {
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
  }, Jo = function() {
  }, Md = function(e, t, n, i) {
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
          typeof a.onClick != "function" && typeof i.onClick == "function" && (e.onclick = kl);
      }
      Mi(n, i);
      var p;
      n = null;
      for (b in a) if (!i.hasOwnProperty(b) && a.hasOwnProperty(b) && a[b] != null) if (b === "style") {
        var m = a[b];
        for (p in m) m.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else b !== "dangerouslySetInnerHTML" && b !== "children" && b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && b !== "autoFocus" && (u.hasOwnProperty(b) ? d || (d = []) : (d = d || []).push(b, null));
      for (b in i) {
        var v = i[b];
        if (m = a != null ? a[b] : void 0, i.hasOwnProperty(b) && v !== m && (v != null || m != null)) if (b === "style") if (m) {
          for (p in m) !m.hasOwnProperty(p) || v && v.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in v) v.hasOwnProperty(p) && m[p] !== v[p] && (n || (n = {}), n[p] = v[p]);
        } else n || (d || (d = []), d.push(
          b,
          n
        )), n = v;
        else b === "dangerouslySetInnerHTML" ? (v = v ? v.__html : void 0, m = m ? m.__html : void 0, v != null && m !== v && (d = d || []).push(b, v)) : b === "children" ? typeof v != "string" && typeof v != "number" || (d = d || []).push(b, "" + v) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && (u.hasOwnProperty(b) ? (v != null && b === "onScroll" && Pe("scroll", e), d || m === v || (d = [])) : (d = d || []).push(b, v));
      }
      n && (d = d || []).push("style", n);
      var b = d;
      (t.updateQueue = b) && (t.flags |= 4);
    }
  }, _d = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function bs(e, t) {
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
  function vp(e, t, n) {
    var i = t.pendingProps;
    switch (ko(t), t.tag) {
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
        return Ct(t.type) && Cl(), gt(t), null;
      case 3:
        return i = t.stateNode, zr(), ze(jt), ze(pt), Bo(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (bl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Xt !== null && (ua(Xt), Xt = null))), Jo(e, t), gt(t), null;
      case 5:
        Mo(t);
        var a = sr(Cs.current);
        if (n = t.type, e !== null && t.stateNode != null) Md(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return gt(t), null;
          }
          if (e = sr(nn.current), bl(t)) {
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
                L(i, d), Pe("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!d.multiple }, Pe("invalid", i);
                break;
              case "textarea":
                Ge(i, d), Pe("invalid", i);
            }
            Mi(n, d), a = null;
            for (var p in d) if (d.hasOwnProperty(p)) {
              var m = d[p];
              p === "children" ? typeof m == "string" ? i.textContent !== m && (d.suppressHydrationWarning !== !0 && wl(i.textContent, m, e), a = ["children", m]) : typeof m == "number" && i.textContent !== "" + m && (d.suppressHydrationWarning !== !0 && wl(
                i.textContent,
                m,
                e
              ), a = ["children", "" + m]) : u.hasOwnProperty(p) && m != null && p === "onScroll" && Pe("scroll", i);
            }
            switch (n) {
              case "input":
                Zn(i), re(i, d, !0);
                break;
              case "textarea":
                Zn(i), me(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (i.onclick = kl);
            }
            i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            p = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ne(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = p.createElement(n, { is: i.is }) : (e = p.createElement(n), n === "select" && (p = e, i.multiple ? p.multiple = !0 : i.size && (p.size = i.size))) : e = p.createElementNS(e, n), e[tn] = t, e[ys] = i, Nd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = _i(n, i), n) {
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
                  L(e, i), a = $(e, i), Pe("invalid", e);
                  break;
                case "option":
                  a = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, a = Q({}, i, { value: void 0 }), Pe("invalid", e);
                  break;
                case "textarea":
                  Ge(e, i), a = _e(e, i), Pe("invalid", e);
                  break;
                default:
                  a = i;
              }
              Mi(n, a), m = a;
              for (d in m) if (m.hasOwnProperty(d)) {
                var v = m[d];
                d === "style" ? jc(e, v) : d === "dangerouslySetInnerHTML" ? (v = v ? v.__html : void 0, v != null && Mt(e, v)) : d === "children" ? typeof v == "string" ? (n !== "textarea" || v !== "") && ft(e, v) : typeof v == "number" && ft(e, "" + v) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (u.hasOwnProperty(d) ? v != null && d === "onScroll" && Pe("scroll", e) : v != null && he(e, d, v, p));
              }
              switch (n) {
                case "input":
                  Zn(e), re(e, i, !1);
                  break;
                case "textarea":
                  Zn(e), me(e);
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
                  typeof a.onClick == "function" && (e.onclick = kl);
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
        if (e && t.stateNode != null) _d(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = sr(Cs.current), sr(nn.current), bl(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[tn] = t, (d = i.nodeValue !== n) && (e = Bt, e !== null)) switch (e.tag) {
              case 3:
                wl(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && wl(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[tn] = t, t.stateNode = i;
        }
        return gt(t), null;
      case 13:
        if (ze(Le), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if ($e && Pt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) zu(), Mr(), t.flags |= 98560, d = !1;
          else if (d = bl(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[tn] = t;
            } else Mr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gt(t), d = !1;
          } else Xt !== null && (ua(Xt), Xt = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? et === 0 && (et = 3) : fa())), t.updateQueue !== null && (t.flags |= 4), gt(t), null);
      case 4:
        return zr(), Jo(e, t), e === null && gs(t.stateNode.containerInfo), gt(t), null;
      case 10:
        return Do(t.type._context), gt(t), null;
      case 17:
        return Ct(t.type) && Cl(), gt(t), null;
      case 19:
        if (ze(Le), d = t.memoizedState, d === null) return gt(t), null;
        if (i = (t.flags & 128) !== 0, p = d.rendering, p === null) if (i) bs(d, !1);
        else {
          if (et !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Bl(e), p !== null) {
              for (t.flags |= 128, bs(d, !1), i = p.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) d = n, e = i, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Be(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && Qe() > Rr && (t.flags |= 128, i = !0, bs(d, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Bl(p), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), bs(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !$e) return gt(t), null;
          } else 2 * Qe() - d.renderingStartTime > Rr && n !== 1073741824 && (t.flags |= 128, i = !0, bs(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = Qe(), t.sibling = null, n = Le.current, Be(Le, i ? n & 1 | 2 : n & 1), t) : (gt(t), null);
      case 22:
      case 23:
        return ha(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (zt & 1073741824) !== 0 && (gt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : gt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function wp(e, t) {
    switch (ko(t), t.tag) {
      case 1:
        return Ct(t.type) && Cl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return zr(), ze(jt), ze(pt), Bo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Mo(t), null;
      case 13:
        if (ze(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Mr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ze(Le), null;
      case 4:
        return zr(), null;
      case 10:
        return Do(t.type._context), null;
      case 22:
      case 23:
        return ha(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ul = !1, mt = !1, kp = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Tr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Ie(e, t, i);
    }
    else n.current = null;
  }
  function ea(e, t, n) {
    try {
      n();
    } catch (i) {
      Ie(e, t, i);
    }
  }
  var Bd = !1;
  function jp(e, t) {
    if (ho = cl, e = hu(), ro(e)) {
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
          var p = 0, m = -1, v = -1, b = 0, B = 0, T = e, _ = null;
          t: for (; ; ) {
            for (var Y; T !== n || a !== 0 && T.nodeType !== 3 || (m = p + a), T !== d || i !== 0 && T.nodeType !== 3 || (v = p + i), T.nodeType === 3 && (p += T.nodeValue.length), (Y = T.firstChild) !== null; )
              _ = T, T = Y;
            for (; ; ) {
              if (T === e) break t;
              if (_ === n && ++b === a && (m = p), _ === d && ++B === i && (v = p), (Y = T.nextSibling) !== null) break;
              T = _, _ = T.parentNode;
            }
            T = Y;
          }
          n = m === -1 || v === -1 ? null : { start: m, end: v };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (fo = { focusedElem: e, selectionRange: n }, cl = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var Z = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Z !== null) {
              var q = Z.memoizedProps, Xe = Z.memoizedState, E = t.stateNode, k = E.getSnapshotBeforeUpdate(t.elementType === t.type ? q : Kt(t.type, q), Xe);
              E.__reactInternalSnapshotBeforeUpdate = k;
            }
            break;
          case 3:
            var S = t.stateNode.containerInfo;
            S.nodeType === 1 ? S.textContent = "" : S.nodeType === 9 && S.documentElement && S.removeChild(S.documentElement);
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
        Ie(t, t.return, R);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return Z = Bd, Bd = !1, Z;
  }
  function Fs(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & e) === e) {
          var d = a.destroy;
          a.destroy = void 0, d !== void 0 && ea(t, n, d);
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function Hl(e, t) {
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
  function ta(e) {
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
  function Pd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[tn], delete t[ys], delete t[mo], delete t[sp], delete t[lp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function zd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function $d(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || zd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function na(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = kl));
    else if (i !== 4 && (e = e.child, e !== null)) for (na(e, t, n), e = e.sibling; e !== null; ) na(e, t, n), e = e.sibling;
  }
  function ra(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (ra(e, t, n), e = e.sibling; e !== null; ) ra(e, t, n), e = e.sibling;
  }
  var dt = null, Zt = !1;
  function zn(e, t, n) {
    for (n = n.child; n !== null; ) Td(e, t, n), n = n.sibling;
  }
  function Td(e, t, n) {
    if (en && typeof en.onCommitFiberUnmount == "function") try {
      en.onCommitFiberUnmount(rl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || Tr(n, t);
      case 6:
        var i = dt, a = Zt;
        dt = null, zn(e, t, n), dt = i, Zt = a, dt !== null && (Zt ? (e = dt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : dt.removeChild(n.stateNode));
        break;
      case 18:
        dt !== null && (Zt ? (e = dt, n = n.stateNode, e.nodeType === 8 ? go(e.parentNode, n) : e.nodeType === 1 && go(e, n), os(e)) : go(dt, n.stateNode));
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
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && ea(n, t, p), a = a.next;
          } while (a !== i);
        }
        zn(e, t, n);
        break;
      case 1:
        if (!mt && (Tr(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (m) {
          Ie(n, t, m);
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
  function Ld(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new kp()), t.forEach(function(i) {
        var a = Np.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(a, a));
      });
    }
  }
  function Gt(e, t) {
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
        Td(d, p, a), dt = null, Zt = !1;
        var v = a.alternate;
        v !== null && (v.return = null), a.return = null;
      } catch (b) {
        Ie(a, t, b);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Rd(t, e), t = t.sibling;
  }
  function Rd(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Gt(t, e), sn(e), i & 4) {
          try {
            Fs(3, e, e.return), Hl(3, e);
          } catch (q) {
            Ie(e, e.return, q);
          }
          try {
            Fs(5, e, e.return);
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        break;
      case 1:
        Gt(t, e), sn(e), i & 512 && n !== null && Tr(n, n.return);
        break;
      case 5:
        if (Gt(t, e), sn(e), i & 512 && n !== null && Tr(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            ft(a, "");
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        if (i & 4 && (a = e.stateNode, a != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, m = e.type, v = e.updateQueue;
          if (e.updateQueue = null, v !== null) try {
            m === "input" && d.type === "radio" && d.name != null && se(a, d), _i(m, p);
            var b = _i(m, d);
            for (p = 0; p < v.length; p += 2) {
              var B = v[p], T = v[p + 1];
              B === "style" ? jc(a, T) : B === "dangerouslySetInnerHTML" ? Mt(a, T) : B === "children" ? ft(a, T) : he(a, B, T, b);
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
            Ie(e, e.return, q);
          }
        }
        break;
      case 6:
        if (Gt(t, e), sn(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, d = e.memoizedProps;
          try {
            a.nodeValue = d;
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        break;
      case 3:
        if (Gt(t, e), sn(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          os(t.containerInfo);
        } catch (q) {
          Ie(e, e.return, q);
        }
        break;
      case 4:
        Gt(t, e), sn(e);
        break;
      case 13:
        Gt(t, e), sn(e), a = e.child, a.flags & 8192 && (d = a.memoizedState !== null, a.stateNode.isHidden = d, !d || a.alternate !== null && a.alternate.memoizedState !== null || (ia = Qe())), i & 4 && Ld(e);
        break;
      case 22:
        if (B = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (b = mt) || B, Gt(t, e), mt = b) : Gt(t, e), sn(e), i & 8192) {
          if (b = e.memoizedState !== null, (e.stateNode.isHidden = b) && !B && (e.mode & 1) !== 0) for (K = e, B = e.child; B !== null; ) {
            for (T = K = B; K !== null; ) {
              switch (_ = K, Y = _.child, _.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fs(4, _, _.return);
                  break;
                case 1:
                  Tr(_, _.return);
                  var Z = _.stateNode;
                  if (typeof Z.componentWillUnmount == "function") {
                    i = _, n = _.return;
                    try {
                      t = i, Z.props = t.memoizedProps, Z.state = t.memoizedState, Z.componentWillUnmount();
                    } catch (q) {
                      Ie(i, n, q);
                    }
                  }
                  break;
                case 5:
                  Tr(_, _.return);
                  break;
                case 22:
                  if (_.memoizedState !== null) {
                    Ud(T);
                    continue;
                  }
              }
              Y !== null ? (Y.return = _, K = Y) : Ud(T);
            }
            B = B.sibling;
          }
          e: for (B = null, T = e; ; ) {
            if (T.tag === 5) {
              if (B === null) {
                B = T;
                try {
                  a = T.stateNode, b ? (d = a.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (m = T.stateNode, v = T.memoizedProps.style, p = v != null && v.hasOwnProperty("display") ? v.display : null, m.style.display = kc("display", p));
                } catch (q) {
                  Ie(e, e.return, q);
                }
              }
            } else if (T.tag === 6) {
              if (B === null) try {
                T.stateNode.nodeValue = b ? "" : T.memoizedProps;
              } catch (q) {
                Ie(e, e.return, q);
              }
            } else if ((T.tag !== 22 && T.tag !== 23 || T.memoizedState === null || T === e) && T.child !== null) {
              T.child.return = T, T = T.child;
              continue;
            }
            if (T === e) break e;
            for (; T.sibling === null; ) {
              if (T.return === null || T.return === e) break e;
              B === T && (B = null), T = T.return;
            }
            B === T && (B = null), T.sibling.return = T.return, T = T.sibling;
          }
        }
        break;
      case 19:
        Gt(t, e), sn(e), i & 4 && Ld(e);
        break;
      case 21:
        break;
      default:
        Gt(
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
            if (zd(n)) {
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
            var d = $d(e);
            ra(e, d, a);
            break;
          case 3:
          case 4:
            var p = i.stateNode.containerInfo, m = $d(e);
            na(e, m, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (v) {
        Ie(e, e.return, v);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Cp(e, t, n) {
    K = e, Od(e);
  }
  function Od(e, t, n) {
    for (var i = (e.mode & 1) !== 0; K !== null; ) {
      var a = K, d = a.child;
      if (a.tag === 22 && i) {
        var p = a.memoizedState !== null || Ul;
        if (!p) {
          var m = a.alternate, v = m !== null && m.memoizedState !== null || mt;
          m = Ul;
          var b = mt;
          if (Ul = p, (mt = v) && !b) for (K = a; K !== null; ) p = K, v = p.child, p.tag === 22 && p.memoizedState !== null ? Hd(a) : v !== null ? (v.return = p, K = v) : Hd(a);
          for (; d !== null; ) K = d, Od(d), d = d.sibling;
          K = a, Ul = m, mt = b;
        }
        Id(e);
      } else (a.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = a, K = d) : Id(e);
    }
  }
  function Id(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || Hl(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) i.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : Kt(t.type, n.memoizedProps);
                i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && Uu(t, d, i);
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
                Uu(t, p, n);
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
                var b = t.alternate;
                if (b !== null) {
                  var B = b.memoizedState;
                  if (B !== null) {
                    var T = B.dehydrated;
                    T !== null && os(T);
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
          mt || t.flags & 512 && ta(t);
        } catch (_) {
          Ie(t, t.return, _);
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
  function Ud(e) {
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
  function Hd(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Hl(4, t);
            } catch (v) {
              Ie(t, n, v);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var a = t.return;
              try {
                i.componentDidMount();
              } catch (v) {
                Ie(t, a, v);
              }
            }
            var d = t.return;
            try {
              ta(t);
            } catch (v) {
              Ie(t, d, v);
            }
            break;
          case 5:
            var p = t.return;
            try {
              ta(t);
            } catch (v) {
              Ie(t, p, v);
            }
        }
      } catch (v) {
        Ie(t, t.return, v);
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
  var Ep = Math.ceil, Vl = ee.ReactCurrentDispatcher, sa = ee.ReactCurrentOwner, It = ee.ReactCurrentBatchConfig, Se = 0, it = null, Ze = null, ht = 0, zt = 0, Lr = Nn(0), et = 0, Ws = null, ir = 0, Yl = 0, la = 0, Ns = null, St = null, ia = 0, Rr = 1 / 0, gn = null, Ql = !1, oa = null, $n = null, Xl = !1, Tn = null, Kl = 0, Ms = 0, aa = null, Zl = -1, Gl = 0;
  function vt() {
    return (Se & 6) !== 0 ? Qe() : Zl !== -1 ? Zl : Zl = Qe();
  }
  function Ln(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && ht !== 0 ? ht & -ht : op.transition !== null ? (Gl === 0 && (Gl = $c()), Gl) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Yc(e.type)), e);
  }
  function qt(e, t, n, i) {
    if (50 < Ms) throw Ms = 0, aa = null, Error(o(185));
    ns(e, n, i), ((Se & 2) === 0 || e !== it) && (e === it && ((Se & 2) === 0 && (Yl |= n), et === 4 && Rn(e, ht)), At(e, i), n === 1 && Se === 0 && (t.mode & 1) === 0 && (Rr = Qe() + 500, Sl && _n()));
  }
  function At(e, t) {
    var n = e.callbackNode;
    o0(e, t);
    var i = il(e, e === it ? ht : 0);
    if (i === 0) n !== null && Bc(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && Bc(n), t === 1) e.tag === 0 ? ip(Yd.bind(null, e)) : Nu(Yd.bind(null, e)), np(function() {
        (Se & 6) === 0 && _n();
      }), n = null;
      else {
        switch (Tc(i)) {
          case 1:
            n = Ri;
            break;
          case 4:
            n = Pc;
            break;
          case 16:
            n = nl;
            break;
          case 536870912:
            n = zc;
            break;
          default:
            n = nl;
        }
        n = eh(n, Vd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Vd(e, t) {
    if (Zl = -1, Gl = 0, (Se & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (Or() && e.callbackNode !== n) return null;
    var i = il(e, e === it ? ht : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = ql(e, i);
    else {
      t = i;
      var a = Se;
      Se |= 2;
      var d = Xd();
      (it !== e || ht !== t) && (gn = null, Rr = Qe() + 500, ar(e, t));
      do
        try {
          Dp();
          break;
        } catch (m) {
          Qd(e, m);
        }
      while (!0);
      Ao(), Vl.current = d, Se = a, Ze !== null ? t = 0 : (it = null, ht = 0, t = et);
    }
    if (t !== 0) {
      if (t === 2 && (a = Oi(e), a !== 0 && (i = a, t = ca(e, a))), t === 1) throw n = Ws, ar(e, 0), Rn(e, i), At(e, Qe()), n;
      if (t === 6) Rn(e, i);
      else {
        if (a = e.current.alternate, (i & 30) === 0 && !Sp(a) && (t = ql(e, i), t === 2 && (d = Oi(e), d !== 0 && (i = d, t = ca(e, d))), t === 1)) throw n = Ws, ar(e, 0), Rn(e, i), At(e, Qe()), n;
        switch (e.finishedWork = a, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            cr(e, St, gn);
            break;
          case 3:
            if (Rn(e, i), (i & 130023424) === i && (t = ia + 500 - Qe(), 10 < t)) {
              if (il(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & i) !== i) {
                vt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = xo(cr.bind(null, e, St, gn), t);
              break;
            }
            cr(e, St, gn);
            break;
          case 4:
            if (Rn(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, a = -1; 0 < i; ) {
              var p = 31 - Yt(i);
              d = 1 << p, p = t[p], p > a && (a = p), i &= ~d;
            }
            if (i = a, i = Qe() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Ep(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = xo(cr.bind(null, e, St, gn), i);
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
    return At(e, Qe()), e.callbackNode === n ? Vd.bind(null, e) : null;
  }
  function ca(e, t) {
    var n = Ns;
    return e.current.memoizedState.isDehydrated && (ar(e, t).flags |= 256), e = ql(e, t), e !== 2 && (t = St, St = n, t !== null && ua(t)), e;
  }
  function ua(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function Sp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var a = n[i], d = a.getSnapshot;
          a = a.value;
          try {
            if (!Qt(d(), a)) return !1;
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
    for (t &= ~la, t &= ~Yl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Yt(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function Yd(e) {
    if ((Se & 6) !== 0) throw Error(o(327));
    Or();
    var t = il(e, 0);
    if ((t & 1) === 0) return At(e, Qe()), null;
    var n = ql(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Oi(e);
      i !== 0 && (t = i, n = ca(e, i));
    }
    if (n === 1) throw n = Ws, ar(e, 0), Rn(e, t), At(e, Qe()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, cr(e, St, gn), At(e, Qe()), null;
  }
  function da(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (Rr = Qe() + 500, Sl && _n());
    }
  }
  function or(e) {
    Tn !== null && Tn.tag === 0 && (Se & 6) === 0 && Or();
    var t = Se;
    Se |= 1;
    var n = It.transition, i = We;
    try {
      if (It.transition = null, We = 1, e) return e();
    } finally {
      We = i, It.transition = n, Se = t, (Se & 6) === 0 && _n();
    }
  }
  function ha() {
    zt = Lr.current, ze(Lr);
  }
  function ar(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, tp(n)), Ze !== null) for (n = Ze.return; n !== null; ) {
      var i = n;
      switch (ko(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Cl();
          break;
        case 3:
          zr(), ze(jt), ze(pt), Bo();
          break;
        case 5:
          Mo(i);
          break;
        case 4:
          zr();
          break;
        case 13:
          ze(Le);
          break;
        case 19:
          ze(Le);
          break;
        case 10:
          Do(i.type._context);
          break;
        case 22:
        case 23:
          ha();
      }
      n = n.return;
    }
    if (it = e, Ze = e = On(e.current, null), ht = zt = t, et = 0, Ws = null, la = Yl = ir = 0, St = Ns = null, rr !== null) {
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
  function Qd(e, t) {
    do {
      var n = Ze;
      try {
        if (Ao(), Pl.current = Ll, zl) {
          for (var i = Re.memoizedState; i !== null; ) {
            var a = i.queue;
            a !== null && (a.pending = null), i = i.next;
          }
          zl = !1;
        }
        if (lr = 0, lt = Je = Re = null, Es = !1, Ss = 0, sa.current = null, n === null || n.return === null) {
          et = 1, Ws = t, Ze = null;
          break;
        }
        e: {
          var d = e, p = n.return, m = n, v = t;
          if (t = ht, m.flags |= 32768, v !== null && typeof v == "object" && typeof v.then == "function") {
            var b = v, B = m, T = B.tag;
            if ((B.mode & 1) === 0 && (T === 0 || T === 11 || T === 15)) {
              var _ = B.alternate;
              _ ? (B.updateQueue = _.updateQueue, B.memoizedState = _.memoizedState, B.lanes = _.lanes) : (B.updateQueue = null, B.memoizedState = null);
            }
            var Y = yd(p);
            if (Y !== null) {
              Y.flags &= -257, vd(Y, p, m, d, t), Y.mode & 1 && md(d, b, t), t = Y, v = b;
              var Z = t.updateQueue;
              if (Z === null) {
                var q = /* @__PURE__ */ new Set();
                q.add(v), t.updateQueue = q;
              } else Z.add(v);
              break e;
            } else {
              if ((t & 1) === 0) {
                md(d, b, t), fa();
                break e;
              }
              v = Error(o(426));
            }
          } else if ($e && m.mode & 1) {
            var Xe = yd(p);
            if (Xe !== null) {
              (Xe.flags & 65536) === 0 && (Xe.flags |= 256), vd(Xe, p, m, d, t), Eo($r(v, m));
              break e;
            }
          }
          d = v = $r(v, m), et !== 4 && (et = 2), Ns === null ? Ns = [d] : Ns.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var E = xd(d, v, t);
                Iu(d, E);
                break e;
              case 1:
                m = v;
                var k = d.type, S = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || S !== null && typeof S.componentDidCatch == "function" && ($n === null || !$n.has(S)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var R = gd(d, m, t);
                  Iu(d, R);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        Zd(n);
      } catch (ne) {
        t = ne, Ze === n && n !== null && (Ze = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Xd() {
    var e = Vl.current;
    return Vl.current = Ll, e === null ? Ll : e;
  }
  function fa() {
    (et === 0 || et === 3 || et === 2) && (et = 4), it === null || (ir & 268435455) === 0 && (Yl & 268435455) === 0 || Rn(it, ht);
  }
  function ql(e, t) {
    var n = Se;
    Se |= 2;
    var i = Xd();
    (it !== e || ht !== t) && (gn = null, ar(e, t));
    do
      try {
        Ap();
        break;
      } catch (a) {
        Qd(e, a);
      }
    while (!0);
    if (Ao(), Se = n, Vl.current = i, Ze !== null) throw Error(o(261));
    return it = null, ht = 0, et;
  }
  function Ap() {
    for (; Ze !== null; ) Kd(Ze);
  }
  function Dp() {
    for (; Ze !== null && !qf(); ) Kd(Ze);
  }
  function Kd(e) {
    var t = Jd(e.alternate, e, zt);
    e.memoizedProps = e.pendingProps, t === null ? Zd(e) : Ze = t, sa.current = null;
  }
  function Zd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = vp(n, t, zt), n !== null) {
          Ze = n;
          return;
        }
      } else {
        if (n = wp(n, t), n !== null) {
          n.flags &= 32767, Ze = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          et = 6, Ze = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ze = t;
        return;
      }
      Ze = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function cr(e, t, n) {
    var i = We, a = It.transition;
    try {
      It.transition = null, We = 1, bp(e, t, n, i);
    } finally {
      It.transition = a, We = i;
    }
    return null;
  }
  function bp(e, t, n, i) {
    do
      Or();
    while (Tn !== null);
    if ((Se & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (a0(e, d), e === it && (Ze = it = null, ht = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Xl || (Xl = !0, eh(nl, function() {
      return Or(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = It.transition, It.transition = null;
      var p = We;
      We = 1;
      var m = Se;
      Se |= 4, sa.current = null, jp(e, n), Rd(n, e), X0(fo), cl = !!ho, fo = ho = null, e.current = n, Cp(n), Jf(), Se = m, We = p, It.transition = d;
    } else e.current = n;
    if (Xl && (Xl = !1, Tn = e, Kl = a), d = e.pendingLanes, d === 0 && ($n = null), n0(n.stateNode), At(e, Qe()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ql) throw Ql = !1, e = oa, oa = null, e;
    return (Kl & 1) !== 0 && e.tag !== 0 && Or(), d = e.pendingLanes, (d & 1) !== 0 ? e === aa ? Ms++ : (Ms = 0, aa = e) : Ms = 0, _n(), null;
  }
  function Or() {
    if (Tn !== null) {
      var e = Tc(Kl), t = It.transition, n = We;
      try {
        if (It.transition = null, We = 16 > e ? 16 : e, Tn === null) var i = !1;
        else {
          if (e = Tn, Tn = null, Kl = 0, (Se & 6) !== 0) throw Error(o(331));
          var a = Se;
          for (Se |= 4, K = e.current; K !== null; ) {
            var d = K, p = d.child;
            if ((K.flags & 16) !== 0) {
              var m = d.deletions;
              if (m !== null) {
                for (var v = 0; v < m.length; v++) {
                  var b = m[v];
                  for (K = b; K !== null; ) {
                    var B = K;
                    switch (B.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fs(8, B, d);
                    }
                    var T = B.child;
                    if (T !== null) T.return = B, K = T;
                    else for (; K !== null; ) {
                      B = K;
                      var _ = B.sibling, Y = B.return;
                      if (Pd(B), B === b) {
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
                var Z = d.alternate;
                if (Z !== null) {
                  var q = Z.child;
                  if (q !== null) {
                    Z.child = null;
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
              var E = d.sibling;
              if (E !== null) {
                E.return = d.return, K = E;
                break e;
              }
              K = d.return;
            }
          }
          var k = e.current;
          for (K = k; K !== null; ) {
            p = K;
            var S = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && S !== null) S.return = p, K = S;
            else e: for (p = k; K !== null; ) {
              if (m = K, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Hl(9, m);
                }
              } catch (ne) {
                Ie(m, m.return, ne);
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
            en.onPostCommitFiberRoot(rl, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        We = n, It.transition = t;
      }
    }
    return !1;
  }
  function Gd(e, t, n) {
    t = $r(n, t), t = xd(e, t, 1), e = Pn(e, t, 1), t = vt(), e !== null && (ns(e, 1, t), At(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Gd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Gd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && ($n === null || !$n.has(i))) {
          e = $r(n, e), e = gd(t, e, 1), t = Pn(t, e, 1), e = vt(), t !== null && (ns(t, 1, e), At(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Fp(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = vt(), e.pingedLanes |= e.suspendedLanes & n, it === e && (ht & n) === n && (et === 4 || et === 3 && (ht & 130023424) === ht && 500 > Qe() - ia ? ar(e, 0) : la |= n), At(e, t);
  }
  function qd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ll, ll <<= 1, (ll & 130023424) === 0 && (ll = 4194304)));
    var n = vt();
    e = fn(e, t), e !== null && (ns(e, t, n), At(e, n));
  }
  function Wp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), qd(e, n);
  }
  function Np(e, t) {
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
    i !== null && i.delete(t), qd(e, n);
  }
  var Jd;
  Jd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || jt.current) Et = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Et = !1, yp(e, t, n);
      Et = (e.flags & 131072) !== 0;
    }
    else Et = !1, $e && (t.flags & 1048576) !== 0 && Mu(t, Dl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        Il(e, t), e = t.pendingProps;
        var a = Fr(t, pt.current);
        Pr(t, n), a = $o(null, t, i, e, a, n);
        var d = To();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ct(i) ? (d = !0, El(t)) : d = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Wo(t), a.updater = Rl, t.stateNode = a, a._reactInternals = t, Ho(t, i, e, n), t = Xo(null, t, i, !0, d, n)) : (t.tag = 0, $e && d && wo(t), yt(null, t, a, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (Il(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = _p(i), e = Kt(i, e), a) {
            case 0:
              t = Qo(null, t, i, e, n);
              break e;
            case 1:
              t = Sd(null, t, i, e, n);
              break e;
            case 11:
              t = wd(null, t, i, e, n);
              break e;
            case 14:
              t = kd(null, t, i, Kt(i.type, e), n);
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
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Kt(i, a), Qo(e, t, i, a, n);
      case 1:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Kt(i, a), Sd(e, t, i, a, n);
      case 3:
        e: {
          if (Ad(t), e === null) throw Error(o(387));
          i = t.pendingProps, d = t.memoizedState, a = d.element, Ou(e, t), _l(t, i, null, n);
          var p = t.memoizedState;
          if (i = p.element, d.isDehydrated) if (d = { element: i, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            a = $r(Error(o(423)), t), t = Dd(e, t, i, n, a);
            break e;
          } else if (i !== a) {
            a = $r(Error(o(424)), t), t = Dd(e, t, i, n, a);
            break e;
          } else for (Pt = Wn(t.stateNode.containerInfo.firstChild), Bt = t, $e = !0, Xt = null, n = Lu(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Hu(t), e === null && Co(t), i = t.type, a = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = a.children, po(i, a) ? p = null : d !== null && po(i, d) && (t.flags |= 32), Ed(e, t), yt(e, t, p, n), t.child;
      case 6:
        return e === null && Co(t), null;
      case 13:
        return bd(e, t, n);
      case 4:
        return No(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = _r(t, null, i, n) : yt(e, t, i, n), t.child;
      case 11:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Kt(i, a), wd(e, t, i, a, n);
      case 7:
        return yt(e, t, t.pendingProps, n), t.child;
      case 8:
        return yt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return yt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, a = t.pendingProps, d = t.memoizedProps, p = a.value, Be(Wl, i._currentValue), i._currentValue = p, d !== null) if (Qt(d.value, p)) {
            if (d.children === a.children && !jt.current) {
              t = xn(e, t, n);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var m = d.dependencies;
            if (m !== null) {
              p = d.child;
              for (var v = m.firstContext; v !== null; ) {
                if (v.context === i) {
                  if (d.tag === 1) {
                    v = pn(-1, n & -n), v.tag = 2;
                    var b = d.updateQueue;
                    if (b !== null) {
                      b = b.shared;
                      var B = b.pending;
                      B === null ? v.next = v : (v.next = B.next, B.next = v), b.pending = v;
                    }
                  }
                  d.lanes |= n, v = d.alternate, v !== null && (v.lanes |= n), bo(
                    d.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                v = v.next;
              }
            } else if (d.tag === 10) p = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (p = d.return, p === null) throw Error(o(341));
              p.lanes |= n, m = p.alternate, m !== null && (m.lanes |= n), bo(p, n, t), p = d.sibling;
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
        return a = t.type, i = t.pendingProps.children, Pr(t, n), a = Rt(a), i = i(a), t.flags |= 1, yt(e, t, i, n), t.child;
      case 14:
        return i = t.type, a = Kt(i, t.pendingProps), a = Kt(i.type, a), kd(e, t, i, a, n);
      case 15:
        return jd(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Kt(i, a), Il(e, t), t.tag = 1, Ct(i) ? (e = !0, El(t)) : e = !1, Pr(t, n), fd(t, i, a), Ho(t, i, a, n), Xo(null, t, i, !0, e, n);
      case 19:
        return Wd(e, t, n);
      case 22:
        return Cd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function eh(e, t) {
    return _c(e, t);
  }
  function Mp(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ut(e, t, n, i) {
    return new Mp(e, t, n, i);
  }
  function pa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function _p(e) {
    if (typeof e == "function") return pa(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ye) return 11;
      if (e === Nt) return 14;
    }
    return 2;
  }
  function On(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ut(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Jl(e, t, n, i, a, d) {
    var p = 2;
    if (i = e, typeof e == "function") pa(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case ye:
        return ur(n.children, a, d, t);
      case ie:
        p = 8, a |= 8;
        break;
      case tt:
        return e = Ut(12, n, t, a | 2), e.elementType = tt, e.lanes = d, e;
      case Ke:
        return e = Ut(13, n, t, a), e.elementType = Ke, e.lanes = d, e;
      case Oe:
        return e = Ut(19, n, t, a), e.elementType = Oe, e.lanes = d, e;
      case Ce:
        return ei(n, a, d, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case nt:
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
          case rt:
            p = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Ut(p, n, t, a), t.elementType = e, t.type = i, t.lanes = d, t;
  }
  function ur(e, t, n, i) {
    return e = Ut(7, e, i, t), e.lanes = n, e;
  }
  function ei(e, t, n, i) {
    return e = Ut(22, e, i, t), e.elementType = Ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function xa(e, t, n) {
    return e = Ut(6, e, null, t), e.lanes = n, e;
  }
  function ga(e, t, n) {
    return t = Ut(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Bp(e, t, n, i, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ii(0), this.expirationTimes = Ii(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ii(0), this.identifierPrefix = i, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function ma(e, t, n, i, a, d, p, m, v) {
    return e = new Bp(e, t, n, m, v), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = Ut(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Wo(d), e;
  }
  function Pp(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: le, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function th(e) {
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
      if (Ct(n)) return Fu(e, n, t);
    }
    return t;
  }
  function nh(e, t, n, i, a, d, p, m, v) {
    return e = ma(n, i, !0, e, a, d, p, m, v), e.context = th(null), n = e.current, i = vt(), a = Ln(n), d = pn(i, a), d.callback = t ?? null, Pn(n, d, a), e.current.lanes = a, ns(e, a, i), At(e, i), e;
  }
  function ti(e, t, n, i) {
    var a = t.current, d = vt(), p = Ln(a);
    return n = th(n), t.context === null ? t.context = n : t.pendingContext = n, t = pn(d, p), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Pn(a, t, p), e !== null && (qt(e, a, p, d), Ml(e, a, p)), p;
  }
  function ni(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function rh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ya(e, t) {
    rh(e, t), (e = e.alternate) && rh(e, t);
  }
  function zp() {
    return null;
  }
  var sh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function va(e) {
    this._internalRoot = e;
  }
  ri.prototype.render = va.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ti(e, t, null, null);
  }, ri.prototype.unmount = va.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      or(function() {
        ti(null, e, null, null);
      }), t[cn] = null;
    }
  };
  function ri(e) {
    this._internalRoot = e;
  }
  ri.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Oc();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Dn.length && t !== 0 && t < Dn[n].priority; n++) ;
      Dn.splice(n, 0, e), n === 0 && Hc(e);
    }
  };
  function wa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function si(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function lh() {
  }
  function $p(e, t, n, i, a) {
    if (a) {
      if (typeof i == "function") {
        var d = i;
        i = function() {
          var b = ni(p);
          d.call(b);
        };
      }
      var p = nh(t, i, e, 0, null, !1, !1, "", lh);
      return e._reactRootContainer = p, e[cn] = p.current, gs(e.nodeType === 8 ? e.parentNode : e), or(), p;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof i == "function") {
      var m = i;
      i = function() {
        var b = ni(v);
        m.call(b);
      };
    }
    var v = ma(e, 0, !1, null, null, !1, !1, "", lh);
    return e._reactRootContainer = v, e[cn] = v.current, gs(e.nodeType === 8 ? e.parentNode : e), or(function() {
      ti(t, v, n, i);
    }), v;
  }
  function li(e, t, n, i, a) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof a == "function") {
        var m = a;
        a = function() {
          var v = ni(p);
          m.call(v);
        };
      }
      ti(t, p, e, a);
    } else p = $p(n, t, e, a, i);
    return ni(p);
  }
  Lc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ts(t.pendingLanes);
          n !== 0 && (Ui(t, n | 1), At(t, Qe()), (Se & 6) === 0 && (Rr = Qe() + 500, _n()));
        }
        break;
      case 13:
        or(function() {
          var i = fn(e, 1);
          if (i !== null) {
            var a = vt();
            qt(i, e, 1, a);
          }
        }), ya(e, 1);
    }
  }, Hi = function(e) {
    if (e.tag === 13) {
      var t = fn(e, 134217728);
      if (t !== null) {
        var n = vt();
        qt(t, e, 134217728, n);
      }
      ya(e, 134217728);
    }
  }, Rc = function(e) {
    if (e.tag === 13) {
      var t = Ln(e), n = fn(e, t);
      if (n !== null) {
        var i = vt();
        qt(n, e, t, i);
      }
      ya(e, t);
    }
  }, Oc = function() {
    return We;
  }, Ic = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, zi = function(e, t, n) {
    switch (t) {
      case "input":
        if (oe(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var a = jl(i);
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
  }, Ac = da, Dc = or;
  var Tp = { usingClientEntryPoint: !1, Events: [vs, Dr, jl, Ec, Sc, da] }, _s = { findFiberByHostInstance: Jn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Lp = { bundleType: _s.bundleType, version: _s.version, rendererPackageName: _s.rendererPackageName, rendererConfig: _s.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ee.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Nc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: _s.findFiberByHostInstance || zp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ii = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ii.isDisabled && ii.supportsFiber) try {
      rl = ii.inject(Lp), en = ii;
    } catch {
    }
  }
  return Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tp, Dt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!wa(t)) throw Error(o(200));
    return Pp(e, t, null, n);
  }, Dt.createRoot = function(e, t) {
    if (!wa(e)) throw Error(o(299));
    var n = !1, i = "", a = sh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = ma(e, 1, !1, null, null, n, !1, i, a), e[cn] = t.current, gs(e.nodeType === 8 ? e.parentNode : e), new va(t);
  }, Dt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Nc(t), e = e === null ? null : e.stateNode, e;
  }, Dt.flushSync = function(e) {
    return or(e);
  }, Dt.hydrate = function(e, t, n) {
    if (!si(t)) throw Error(o(200));
    return li(null, e, t, !0, n);
  }, Dt.hydrateRoot = function(e, t, n) {
    if (!wa(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, a = !1, d = "", p = sh;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = nh(t, null, e, 1, n ?? null, a, !1, d, p), e[cn] = t.current, gs(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new ri(t);
  }, Dt.render = function(e, t, n) {
    if (!si(t)) throw Error(o(200));
    return li(null, e, t, !1, n);
  }, Dt.unmountComponentAtNode = function(e) {
    if (!si(e)) throw Error(o(40));
    return e._reactRootContainer ? (or(function() {
      li(null, null, e, !1, function() {
        e._reactRootContainer = null, e[cn] = null;
      });
    }), !0) : !1;
  }, Dt.unstable_batchedUpdates = da, Dt.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!si(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return li(e, t, n, !1, i);
  }, Dt.version = "18.3.1-next-f1338f8080-20240426", Dt;
}
var fh;
function Kp() {
  if (fh) return Ca.exports;
  fh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (l) {
        console.error(l);
      }
  }
  return r(), Ca.exports = Xp(), Ca.exports;
}
var ph;
function Zp() {
  if (ph) return oi;
  ph = 1;
  var r = Kp();
  return oi.createRoot = r.createRoot, oi.hydrateRoot = r.hydrateRoot, oi;
}
var Gp = Zp();
let Yn = null, Uh;
const Ba = new Promise((r) => Uh = r), qp = (r) => {
  Yn || Uh(r.connection), Yn = r;
}, Jp = (r) => {
  var l;
  return ((l = Yn == null ? void 0 : Yn.states[r]) == null ? void 0 : l.attributes.friendly_name) ?? r;
};
class Rs extends Error {
  constructor(l, o) {
    super(l), this.code = o;
  }
}
const Hh = (r) => {
  const { message: l, code: o } = r ?? {};
  return o === "unknown_command" || o === "not_found" ? new Rs("Presence Pro is not running yet", o) : !l || typeof o != "string" ? new Rs("The connection to Home Assistant was lost", "connection") : new Rs(l, o);
}, Un = async (r, l = {}) => {
  try {
    return await ((Yn == null ? void 0 : Yn.connection) ?? await Ba).sendMessagePromise({ type: r, ...l });
  } catch (o) {
    throw Hh(o);
  }
}, ai = (r, l, o, c = {}) => Un("call_service", { domain: r, service: l, service_data: c, target: { entity_id: o } }), kt = {
  onConnection: async (r, l) => (await Ba).addEventListener(r, l),
  /** Has to be called again after a lost connection. */
  subscribe: async (r) => {
    try {
      await (await Ba).subscribeMessage(r, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (l) {
      throw Hh(l);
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
        return ai("number", "set_value", c, { value: o });
      case "select":
        return ai("select", "select_option", c, { option: o });
      case "button":
        return ai("button", "press", c);
      default:
        return ai(l.control, o ? "turn_on" : "turn_off", c);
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
var X = Xa();
const Vh = ["regular", "exclusion"], ex = ["single", "double", "sliding", "opening"], Si = ["updateSpeed", "targetUpdateRate", "trackingBehaviour", "staleTargetReset", "staleTargetResetTimeout"], tx = (r, l) => ({
  id: r,
  name: l,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class nx extends Error {
}
const hr = 100, Aa = 15, xi = 3600, Da = 120, gi = 720, xh = 1e6, Ht = (r, l) => {
  throw new nx(`${r} ${l}`);
}, on = (r, l) => r !== null && typeof r == "object" && !Array.isArray(r) ? r : Ht(l, "must be an object"), Hn = (r, l, o, c) => Array.isArray(r) ? r.length > o ? Ht(l, `has more than ${o} items`) : r.map((u, h) => c(u, `${l}[${h}]`)) : Ht(l, "must be a list"), dr = (r, l, o = 100) => typeof r == "string" && r.length <= o ? r : Ht(l, `must be text of at most ${o} characters`), hi = (r, l) => dr(r, l) || Ht(l, "must not be empty"), wt = (r, l, o = -xh, c = xh) => typeof r == "number" && Number.isFinite(r) && r >= o && r <= c ? r : Ht(l, `must be a number between ${o} and ${c}`), ci = (r, l, o) => o.includes(r) ? r : Ht(l, `must be one of ${o.join(", ")}`), rx = (r, l) => {
  const o = on(r, l);
  return { x: wt(o.x, `${l}.x`), y: wt(o.y, `${l}.y`) };
}, gh = (r, l, o) => {
  const c = Hn(r, l, o, rx);
  return c.length >= 3 ? c : Ht(l, "needs at least 3 points");
}, mh = (r, l) => {
  const o = r === void 0 ? {} : on(r, l);
  return Object.fromEntries(
    Si.filter((c) => o[c] !== void 0).map((c) => {
      const u = o[c];
      return [c, typeof u == "boolean" ? u : typeof u == "number" ? wt(u, `${l}.${c}`, 0) : hi(u, `${l}.${c}`)];
    })
  );
}, Yh = (r) => {
  const l = on(r, "plan");
  l.version !== 2 && Ht("plan.version", "must be 2");
  const o = l.delays === void 0, c = o ? {} : on(l.delays, "plan.delays"), u = (w, A, j, z) => {
    const F = w == null ? null : wt(w, A, 0, j);
    return o && F === z ? null : F;
  }, h = (w, A) => ({
    areaId: w.areaId == null ? null : dr(w.areaId, `${A}.areaId`),
    offDelay: u(w.offDelay, `${A}.offDelay`, xi, Aa)
  }), f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), x = (w, A) => {
    const j = hi(w, A);
    return f.has(j) && Ht(A, "is used twice"), f.add(j), j;
  }, y = Hn(l.floors, "plan.floors", 50, (w, A) => {
    const j = on(w, A), z = Hn(j.sensors, `${A}.sensors`, 100, (F, D) => {
      const W = on(F, D), N = hi(W.id, `${D}.id`);
      return g.has(N) && Ht(`${D}.id`, "is placed twice"), g.add(N), {
        id: N,
        x: wt(W.x, `${D}.x`),
        y: wt(W.y, `${D}.y`),
        rotation: wt(W.rotation, `${D}.rotation`, -360, 360),
        settings: mh(W.settings, `${D}.settings`)
      };
    });
    return {
      id: x(j.id, `${A}.id`),
      name: dr(j.name, `${A}.name`),
      rooms: Hn(j.rooms, `${A}.rooms`, 200, (F, D) => {
        const W = on(F, D), N = gh(W.points, `${D}.points`, hr);
        return {
          id: x(W.id, `${D}.id`),
          name: dr(W.name, `${D}.name`),
          points: N,
          material: dr(W.material, `${D}.material`),
          doors: Hn(W.doors, `${D}.doors`, 100, (J, he) => {
            const ee = on(J, he), H = wt(ee.segment, `${he}.segment`, 0, N.length - 1);
            return Number.isInteger(H) || Ht(`${he}.segment`, "must be a whole number"), {
              id: x(ee.id, `${he}.id`),
              segment: H,
              position: wt(ee.position, `${he}.position`, 0, 1),
              width: wt(ee.width, `${he}.width`, 100, 2e4),
              style: ci(ee.style, `${he}.style`, ex),
              swing: ci(ee.swing, `${he}.swing`, ["in", "out"]),
              hinge: ci(ee.hinge, `${he}.hinge`, ["left", "right"])
            };
          }),
          hold: u(W.hold, `${D}.hold`, gi, Da),
          ...h(W, D)
        };
      }),
      furniture: Hn(j.furniture, `${A}.furniture`, 1e3, (F, D) => {
        const W = on(F, D);
        return {
          id: x(W.id, `${D}.id`),
          typeId: dr(W.typeId, `${D}.typeId`),
          x: wt(W.x, `${D}.x`),
          y: wt(W.y, `${D}.y`),
          width: wt(W.width, `${D}.width`, 10, 5e4),
          depth: wt(W.depth, `${D}.depth`, 10, 5e4),
          rotation: wt(W.rotation, `${D}.rotation`, -360, 360),
          mirrored: W.mirrored === !0
        };
      }),
      sensors: z,
      zones: Hn(j.zones, `${A}.zones`, 1e3, (F, D) => {
        const W = on(F, D);
        return {
          id: x(W.id, `${D}.id`),
          name: dr(W.name, `${D}.name`),
          type: ci(W.type, `${D}.type`, Vh),
          points: gh(W.points, `${D}.points`, hr),
          sensorIds: W.sensorIds == null ? null : Hn(W.sensorIds, `${D}.sensorIds`, 100, hi),
          ...h(W, D)
        };
      })
    };
  });
  return {
    version: 2,
    delays: {
      offDelay: u(c.offDelay, "plan.delays.offDelay", xi, Aa) ?? Aa,
      hold: u(c.hold, "plan.delays.hold", gi, Da) ?? Da
    },
    settings: mh(l.settings, "plan.settings"),
    floors: y
  };
}, Me = (r, l) => ({ x: r.x + l.x, y: r.y + l.y }), ct = (r, l) => ({ x: r.x - l.x, y: r.y - l.y }), Ae = (r, l) => Math.hypot(r.x - l.x, r.y - l.y), bt = (r, l) => {
  const o = l * Math.PI / 180, c = Math.cos(o), u = Math.sin(o);
  return { x: r.x * c - r.y * u, y: r.x * u + r.y * c };
}, sx = (r, l, o) => Me(bt(ct(r, l), o), l), xr = (r) => {
  const l = (r % 360 + 360) % 360;
  return l > 180 ? l - 360 : l;
}, lx = (r, l, o) => Me(bt(o, r.rotation + l), r), Ka = (r) => bt({ x: 0, y: 1 }, r), an = (r) => {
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
}, mi = (r, l, o) => {
  const c = ct(o, l), u = c.x * c.x + c.y * c.y, h = u === 0 ? 0 : Math.min(1, Math.max(0, ((r.x - l.x) * c.x + (r.y - l.y) * c.y) / u)), f = { x: l.x + c.x * h, y: l.y + c.y * h };
  return { point: f, t: h, distance: Ae(r, f) };
}, Qh = (r) => {
  const l = kn(r);
  if (Math.abs(l) > 1) {
    let h = 0, f = 0;
    r.forEach((x, y) => {
      const w = r[(y + 1) % r.length], A = x.x * w.y - w.x * x.y;
      h += (x.x + w.x) * A, f += (x.y + w.y) * A;
    });
    const g = { x: h / (6 * l), y: f / (6 * l) };
    if (Yr(g, r)) return g;
  }
  const o = an(r);
  let c = { x: (o.minX + o.maxX) / 2, y: (o.minY + o.maxY) / 2 }, u = 0;
  for (let h = 1; h < 10; h++) {
    const f = o.minY + (o.maxY - o.minY) * h / 10, g = [];
    r.forEach((x, y) => {
      const w = r[(y + 1) % r.length];
      x.y > f != w.y > f && g.push(x.x + (f - x.y) / (w.y - x.y) * (w.x - x.x));
    }), g.sort((x, y) => x - y);
    for (let x = 0; x + 1 < g.length; x += 2)
      g[x + 1] - g[x] > u && (u = g[x + 1] - g[x], c = { x: (g[x] + g[x + 1]) / 2, y: f });
  }
  return c;
}, ix = (r, l, o, c) => {
  const u = bt(ct(r, l), -l.rotation), h = Math.hypot(u.x, u.y);
  return h > o ? !1 : h < 1 ? !0 : Math.abs(Math.atan2(u.x, u.y) * 180 / Math.PI) <= c / 2;
}, Xh = (r, l = 20) => {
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
}, ox = (r, l, o, c) => {
  const u = Xh(r);
  return u.length === 0 ? 0 : u.filter((h) => ix(h, l, o, c)).length / u.length;
}, ui = (r, l, o) => (l.x - r.x) * (o.y - r.y) - (l.y - r.y) * (o.x - r.x), ax = (r) => {
  const l = r.length;
  for (let o = 0; o < l; o++)
    for (let c = o + 2; c < l; c++) {
      if (o === 0 && c === l - 1) continue;
      const u = r[o], h = r[(o + 1) % l], f = r[c], g = r[(c + 1) % l];
      if (ui(u, h, f) * ui(u, h, g) < 0 && ui(f, g, u) * ui(f, g, h) < 0) return !0;
    }
  return !1;
}, Za = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => c.id === l ? o(c) : c)
}), Is = (r, l, o) => ({
  ...r,
  zones: r.zones.map((c) => c.id === l ? { ...c, ...o } : c)
}), Us = (r, l, o) => ({
  ...r,
  sensors: r.sensors.map((c) => c.id === l ? { ...c, ...o } : c)
}), Os = (r, l, o) => ({
  ...r,
  furniture: r.furniture.map((c) => c.id === l ? { ...c, ...o } : c)
}), cx = (r, l, o) => ({
  ...r,
  rooms: r.rooms.map((c) => ({ ...c, doors: c.doors.map((u) => u.id === l ? { ...u, ...o } : u) }))
}), Jt = (r, l) => {
  const o = r.points[l], c = r.points[(l + 1) % r.points.length];
  return { a: o, b: c, length: Ae(o, c) };
}, Ga = (r, l, o) => {
  const c = o > 0 ? l / o / 2 : 1;
  return c >= 0.5 ? 0.5 : Math.min(1 - c, Math.max(c, r));
}, Hs = (r, l) => {
  const { a: o, b: c } = Jt(r, l.segment);
  return { x: o.x + (c.x - o.x) * l.position, y: o.y + (c.y - o.y) * l.position };
}, Ys = (r, l, o) => {
  let c = null;
  const u = (h) => h.id === o ? 2 : Yr(l, h.points) ? 1 : 0;
  for (const h of [...r].sort((f, g) => u(g) - u(f)))
    h.points.forEach((f, g) => {
      const { a: x, b: y } = Jt(h, g), w = mi(l, x, y);
      (!c || w.distance < c.distance - 1) && (c = { room: h, segment: g, position: w.t, point: w.point, distance: w.distance });
    });
  return c;
}, Kh = (r, l, o, c) => {
  const u = r.rooms.find((x) => x.doors.some((y) => y.id === l.id)), h = Ys(r.rooms, o, u == null ? void 0 : u.id);
  if (!h || h.distance > c) return null;
  const { length: f } = Jt(h.room, h.segment), g = { ...l, segment: h.segment, position: Ga(h.position, l.width, f) };
  return {
    ...r,
    rooms: r.rooms.map((x) => {
      const y = x.doors.filter((w) => w.id !== l.id);
      return x.id === h.room.id ? { ...x, doors: [...y, g] } : { ...x, doors: y };
    })
  };
}, qa = (r, l) => {
  const o = { ...r, points: l }, c = l.length === r.points.length;
  return {
    ...o,
    doors: r.doors.map((u) => {
      const h = c ? { segment: u.segment, position: u.position } : Ys([o], Hs(r, u)), { length: f } = Jt(o, h.segment);
      return { ...u, segment: h.segment, position: Ga(h.position, u.width, f) };
    })
  };
}, ux = (r, l, o) => [...r.slice(0, l + 1), o, ...r.slice(l + 1)], yh = (r, l) => r.length <= 3 ? r : r.filter((o, c) => c !== l), yi = (r, l) => {
  const o = Ae(r, l) || 1;
  return { x: (l.x - r.x) / o, y: (l.y - r.y) / o };
}, vh = (r, l, o) => {
  const c = (l + 1) % r.length, u = yi(r[l], r[c]), h = o.x * -u.y + o.y * u.x, f = { x: -u.y * h, y: u.x * h };
  return r.map((g, x) => x === l || x === c ? Me(g, f) : g);
}, dx = (r, l, o) => {
  const c = r.length, u = (l + 1) % c, h = (l + 2) % c, f = yi(r[l], r[u]), g = o - Ae(r[l], r[u]), x = { x: f.x * g, y: f.y * g }, y = yi(r[u], r[h]), w = Math.abs(f.x * y.x + f.y * y.y) < 0.01;
  return r.map((A, j) => j === u || w && c > 3 && j === h ? Me(A, x) : A);
}, Zh = (r, l) => {
  const o = an([r, l]);
  return [
    { x: o.minX, y: o.minY },
    { x: o.maxX, y: o.minY },
    { x: o.maxX, y: o.maxY },
    { x: o.minX, y: o.maxY }
  ];
}, Gh = (r) => r.toSorted((l, o) => Math.abs(kn(l.points)) - Math.abs(kn(o.points))), qh = (r, l) => Gh(r.rooms).find((o) => Yr(l, o.points)), Jh = (r, l) => {
  const o = Ka(l.rotation);
  return qh(r, { x: l.x + o.x * 300, y: l.y + o.y * 300 });
}, Qs = (r, l) => {
  const o = Xh(l.points);
  let c, u = 0;
  for (const h of Gh(r.rooms)) {
    const f = o.filter((g) => Yr(g, h.points)).length;
    f > u && ([c, u] = [h, f]);
  }
  return c;
}, Ja = (r, l) => ({
  furniture: new Set(r.furniture.filter((o) => Yr(o, l.points)).map((o) => o.id)),
  sensors: new Set(r.sensors.filter((o) => {
    var c;
    return ((c = Jh(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id)),
  zones: new Set(r.zones.filter((o) => {
    var c;
    return ((c = Qs(r, o)) == null ? void 0 : c.id) === l.id;
  }).map((o) => o.id))
}), ef = (r, l, o, c, u) => ({
  ...r,
  rooms: r.rooms.map((h) => h.id === l ? { ...h, points: h.points.map(c) } : h),
  furniture: r.furniture.map(
    (h) => o.furniture.has(h.id) ? { ...h, ...c(h), rotation: xr(h.rotation + u) } : h
  ),
  sensors: r.sensors.map(
    (h) => o.sensors.has(h.id) ? { ...h, ...c(h), rotation: xr(h.rotation + u) } : h
  ),
  zones: r.zones.map((h) => o.zones.has(h.id) ? { ...h, points: h.points.map(c) } : h)
}), ec = (r, l, o, c) => ef(r, l, o, (u) => ({ x: u.x + c.x, y: u.y + c.y }), 0), wh = 1e3, hx = (r, l, o) => {
  const c = new Set(o);
  return l.reduce((u, h) => {
    const [f] = h.rooms, g = an(u.rooms.length > 0 ? u.rooms.flatMap((j) => j.points) : [{ x: -wh, y: 0 }]), x = an(f.points), y = { furniture: new Set(h.furniture.map((j) => j.id)), sensors: new Set(h.sensors.map((j) => j.id)), zones: new Set(h.zones.map((j) => j.id)) }, w = ec(h, f.id, y, { x: g.maxX + wh - x.minX, y: g.minY - x.minY }), A = w.sensors.some((j) => c.has(j.id));
    return w.sensors.forEach((j) => c.add(j.id)), {
      ...u,
      rooms: [...u.rooms, ...w.rooms],
      furniture: [...u.furniture, ...w.furniture],
      sensors: A ? u.sensors : [...u.sensors, ...w.sensors],
      zones: A ? u.zones : [...u.zones, ...w.zones]
    };
  }, r);
}, fx = (r, l, o) => {
  const c = r.rooms.find((g) => g.id === l);
  if (!c) return r;
  const u = an(c.points), h = { x: (u.minX + u.maxX) / 2, y: (u.minY + u.maxY) / 2 }, f = (g) => ({ x: Math.round(g.x * 10) / 10, y: Math.round(g.y * 10) / 10 });
  return ef(r, l, Ja(r, c), (g) => f(sx(g, h, o)), o);
}, tf = (r, l, o) => {
  const c = Ys(r, l);
  if (!c || c.distance > o) return null;
  const { room: u, segment: h } = c, f = kn(u.points) > 0 ? 1 : -1, g = u.points.length, x = (j) => {
    const { a: z, b: F } = Jt(u, j), D = yi(z, F);
    return { x: -D.y * f, y: D.x * f };
  }, y = [h, (h + 1) % g].find((j) => Ae(u.points[j], c.point) <= o), w = y === void 0 ? c.point : u.points[y], A = y === void 0 ? x(h) : Me(x((y + g - 1) % g), x(y));
  return { x: w.x, y: w.y, rotation: xr(Math.atan2(-A.x, A.y) * 180 / Math.PI) };
}, px = { regular: "Zone", exclusion: "Exclusion" }, tc = (r) => px[r], Qr = (r) => {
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
), xx = 500, gx = 5e3, te = Qr({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let Qn = 0, jn = null, Pa, zs = null, gr = null;
const za = "presence-pro-unsaved", mx = () => {
  try {
    const r = JSON.parse(localStorage.getItem(za) ?? "null");
    return r && { plan: Yh(r.plan), revision: r.revision };
  } catch {
    return null;
  }
}, Ai = () => {
  try {
    const { plan: r } = te.get();
    Xs() ? localStorage.setItem(za, JSON.stringify({ plan: r, revision: Qn })) : localStorage.removeItem(za);
  } catch {
  }
}, vi = async (r = !1) => {
  const { plan: l, save: o } = te.get();
  if (zs) return zs;
  if (!(gr || !l || o === "conflict")) {
    if (l === jn) {
      o === "failed" && te.set({ save: "saved", error: null });
      return;
    }
    zs = yx(l, r).finally(() => zs = null), await zs, te.get().save === "saved" && te.get().plan !== jn && Kr();
  }
}, yx = async (r, l) => {
  te.set({ save: "saving" });
  try {
    Qn = (await kt.savePlan(r, Qn, l)).revision, jn = r, te.set({ save: "saved", error: null });
  } catch (o) {
    const c = o instanceof Rs && o.code === "conflict";
    te.set({ save: c ? "conflict" : "failed", error: o.message }), c || Kr(gx);
  }
  Ai();
}, nc = async () => {
  clearTimeout(Pa), await vi(), Xs() && await vi();
}, vx = (r) => te.set({ applied: r }), wx = async () => {
  await nc();
  const { plan: r, error: l } = te.get();
  if (!r || Xs()) throw new Error(l ?? "The plan could not be saved");
  try {
    await kt.applyPlan(Qn);
  } catch (o) {
    throw o instanceof Rs && o.code === "conflict" && (jn = null, te.set({ save: "conflict", error: o.message })), o;
  }
  te.set({ applied: r });
}, Kr = (r = xx) => {
  clearTimeout(Pa), Pa = setTimeout(() => void vi(), r);
}, Xs = () => te.get().plan !== jn, wi = async () => {
  try {
    const r = await kt.getPlan();
    Qn = r.revision, jn = r.plan, te.set({ plan: r.plan, applied: r.applied, save: "saved", error: null, past: [], future: [] });
    const l = mx();
    if (!l) return;
    l.revision === Qn ? (te.set({ plan: l.plan, past: [r.plan] }), Kr()) : (jn = null, te.set({ plan: l.plan, save: "conflict" }));
  } catch (r) {
    te.set({ save: "failed", error: r.message });
  }
}, nf = async () => {
  if (!te.get().plan) return wi();
  const r = await kt.getPlan();
  if (r.revision !== Qn && !Xs()) return wi();
  te.set({ applied: r.applied });
}, kx = async () => {
  jn = te.get().plan, Ai(), await wi();
}, jx = async () => {
  Qn = (await kt.getPlan()).revision, jn = null, te.set({ save: "failed" }), await vi(!0);
}, Xn = (r) => {
  const { plan: l, past: o } = te.get();
  if (!l) return;
  const c = r(l);
  c !== l && (te.set({ plan: c, past: [...o, l].slice(-100), future: [] }), Kr());
}, He = (r, l) => Xn((o) => rf(o, r, l)), rf = (r, l, o) => {
  const c = r.floors.map((u) => u.id === l ? o(u) : u);
  return c.some((u, h) => u !== r.floors[h]) ? { ...r, floors: c } : r;
}, Cx = () => {
  gr = te.get().plan;
}, Ex = (r, l) => {
  gr && te.set({ plan: rf(gr, r, l) });
}, kh = (r) => {
  const l = gr;
  if (gr = null, !l) return;
  const { plan: o, past: c } = te.get();
  r ? o !== l && te.set({ past: [...c, l].slice(-100), future: [] }) : te.set({ plan: l }), Kr();
}, sf = (r, l) => {
  const o = te.get(), c = o[r].at(-1);
  !c || !o.plan || gr || (te.set({
    plan: c,
    [r]: o[r].slice(0, -1),
    [l]: [...o[l], o.plan]
  }), Kr());
}, lf = () => sf("past", "future"), $a = () => sf("future", "past"), Sx = (r, l) => Xn((o) => ({ ...o, floors: [...o.floors, tx(r, l)] })), Ax = 3e3, Dx = { people: [], ghosts: [], areas: {} }, de = Qr({ online: !1, error: null, sensors: null, states: {}, tracking: Dx, entities: {} }), bx = (r) => {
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
      return vx(r.plan), void nf().catch(() => {
      });
    case "stopped":
      return de.set({ online: !1 }), void ki();
  }
};
let Ls = 0;
const ki = async () => {
  const r = ++Ls;
  try {
    await kt.subscribe((l) => r === Ls && bx(l)), await nf();
  } catch (l) {
    if (r !== Ls) return;
    de.set({ online: !1, error: l.message }), setTimeout(() => r === Ls && void ki(), Ax);
  }
}, Fx = async () => {
  await kt.onConnection("disconnected", () => {
    Ls++, de.set({ online: !1, error: null });
  }), await kt.onConnection("ready", () => void ki()), await ki();
}, Wx = (r) => de.use((l) => r ? l.states[r] : void 0), rc = (r) => de.use((l) => {
  var o;
  return (o = l.sensors) == null ? void 0 : o.find((c) => c.id === r);
}), Nx = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, Ta = (r) => {
  const l = Number(r == null ? void 0 : r.state);
  return r && r.state !== "" && Number.isFinite(l) ? l * (Nx[r.unit ?? "mm"] ?? 1) : null;
}, of = (r) => !r || r.state === "unavailable", Kn = (r, l) => !r.online || !l || of(r.states[l.entities.presence ?? l.entities.target1X]), af = (r) => r.disabled.includes("installationAngle"), ji = (r, l) => {
  var u;
  const o = l.entities.installationAngle;
  if (!o) return af(l) ? null : 0;
  const c = Number((u = r[o]) == null ? void 0 : u.state);
  return r[o] && Number.isFinite(c) ? c : null;
}, sc = (r, l) => Ta(r[l.entities.maxDistance]) || l.maxRangeMm, Mx = 0.6, La = (r, l) => {
  var f, g, x, y, w;
  const o = (A) => r[l.entities[A]], c = (A, j, z) => {
    var W, N;
    const F = l.settings.find((J) => J.key === A), D = (N = (W = o(A)) == null ? void 0 : W.options) == null ? void 0 : N.find((J) => j.test(J));
    return F && D ? [{ setting: F, value: D, why: z }] : [];
  }, u = Number(((g = /\d+/.exec(((f = o("targetUpdateRate")) == null ? void 0 : f.state) ?? "")) == null ? void 0 : g[0]) ?? 1), h = Number(((y = /[\d.]+(?=s)/.exec(((x = o("updateSpeed")) == null ? void 0 : x.state) ?? "")) == null ? void 0 : y[0]) ?? 0.3);
  return [
    ...((w = o("trackingBehaviour")) == null ? void 0 : w.state) === "None" ? c("trackingBehaviour", /position/i, "It does not send positions, so Presence Pro sees nobody here.") : [],
    ...u * h > Mx ? c("targetUpdateRate", /^every update$/i, "It sends positions too slowly to follow someone who walks.") : []
  ];
}, cf = (r, l, o, c) => {
  const u = [];
  for (let h = 1; h <= l.targets; h++) {
    const { [`target${h}X`]: f, [`target${h}Y`]: g } = l.entities, x = f ? Ta(c(f)) : null, y = g ? Ta(c(g)) : null;
    x === null || y === null || x === 0 && y === 0 || u.push({ key: `${r.id}-${h}`, sensorId: r.id, at: lx(r, o, { x, y }) });
  }
  return u;
}, lc = (r, l) => r.flatMap((o) => {
  var h;
  const c = (h = l.sensors) == null ? void 0 : h.find((f) => f.id === o.id), u = c ? ji(l.states, c) : null;
  return !c || u === null || Kn(l, c) ? [] : cf(o, c, u, (f) => l.states[f]);
}), _x = (r, l) => r.online ? r.tracking.people.filter((o) => o.floor === l) : [], Bx = 36e5, Px = 6e4, zx = 9 * 6e4, ic = {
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
}, Te = Qr(ic);
let yn = null, Ra = [], fi = 0, Vn = null;
const $x = 200, oc = () => {
  clearTimeout(Vn == null ? void 0 : Vn.timer), Vn == null || Vn.abort.abort(), Vn = null;
}, Tx = (r) => (de.get().sensors ?? []).filter((l) => r.sensors.some((o) => o.id === l.id)), Lx = (r, l) => {
  var u;
  if (!r) return;
  let o = 0, c = r.length;
  for (; o < c; ) {
    const h = o + c >> 1;
    r[h][0] * 1e3 <= l ? o = h + 1 : c = h;
  }
  return (u = r[o - 1]) == null ? void 0 : u[1];
}, uf = (r, l) => {
  const o = [];
  return (r ?? []).forEach(([c, u], h) => {
    u === "on" && o.push([c * 1e3, r[h + 1] ? r[h + 1][0] * 1e3 : l]);
  }), o;
}, Oa = async (r, l = 24) => {
  const o = Tx(r), c = [r, ...r.rooms, ...r.zones].flatMap((g) => de.get().entities[`${g.id}-occupancy`] ?? []);
  Ra = o.flatMap(
    (g) => Object.entries(g.entities).flatMap(([x, y]) => /^(target\d+(X|Y)|installationAngle)$/.test(x) ? [y] : [])
  ), yn = null, oc();
  const u = ++fi, h = Date.now(), f = h - l * Bx;
  if (Te.set({ ...ic, open: !0, loading: c.length > 0, hours: l, start: f, end: h }), c.length !== 0)
    try {
      const g = await kt.history(c, f, h);
      u === fi && Te.set({ occupancy: g, loading: !1 });
    } catch (g) {
      u === fi && Te.set({ error: g.message, loading: !1 });
    }
}, Di = () => {
  Te.get().open && (fi++, oc(), yn = null, Te.set(ic));
}, jh = (r) => {
  var c;
  const l = de.get().states, o = {};
  for (const u of [Te.get().occupancy, (yn == null ? void 0 : yn.rows) ?? {}])
    for (const h of Object.keys(u)) o[h] = { unit: (c = l[h]) == null ? void 0 : c.unit, state: Lx(u[h], r) ?? "unknown" };
  Te.set({ at: r, states: o });
}, Ir = (r) => {
  const { start: l, end: o } = Te.get(), c = Math.min(o, Math.max(l, r));
  if (jh(c), yn && c >= yn.from && c <= yn.to) return;
  oc();
  const u = c - Px, h = Math.max(Math.min(o, c + zx), u + 1e3), f = new AbortController();
  Te.set({ loading: !0, error: null }), Vn = { timer: setTimeout(async () => {
    try {
      const x = Ra.length > 0 ? await kt.history(Ra, u, h) : {};
      if (f.signal.aborted) return;
      yn = { from: u, to: h, rows: x }, Te.set({ loading: !1 }), jh(Te.get().at ?? c);
    } catch (x) {
      f.signal.aborted || Te.set({ error: x.message, loading: !1, playing: !1 });
    }
  }, $x), abort: f };
}, ba = (r) => {
  const { occupancy: l, end: o, at: c } = Te.get(), u = c ?? o, f = Object.values(l).flatMap((g) => uf(g, o).map(([x]) => x)).filter((g) => r === 1 ? g > u + 500 : g < u - 500);
  return f.length === 0 ? null : r === 1 ? Math.min(...f) : Math.max(...f);
};
setInterval(() => {
  const { playing: r, loading: l, at: o, end: c, speed: u } = Te.get();
  !r || l || o === null || (o >= c ? Te.set({ playing: !1 }) : Ir(o + 100 * u));
}, 100);
const Zr = (r) => {
  const l = de.use((u) => u.entities[`${r}-occupancy`]), o = Te.use((u) => {
    var h;
    return u.states ? ((h = u.states[l ?? ""]) == null ? void 0 : h.state) ?? "unknown" : void 0;
  }), c = de.use((u) => u.online ? u.tracking.areas[r] ?? null : null);
  return o === void 0 ? c : o === "on" ? 1 : o === "off" ? 0 : null;
}, Ia = {
  live: [],
  layout: ["room", "door", "furniture"],
  sensors: ["sensor"],
  zones: ["zone"]
}, ac = (r) => Ia[U.get().mode].includes(r), Ks = { kind: "select" }, df = "presence-pro-view", Rx = () => {
  try {
    return JSON.parse(localStorage.getItem(df) ?? "{}");
  } catch {
    return {};
  }
}, U = Qr({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...Rx(),
  selection: null,
  corner: null,
  tool: Ks,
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
    localStorage.setItem(df, JSON.stringify({ mode: r, floorId: l, snap: o, coverage: c, furniture: u }));
  } catch {
  }
});
const Cn = (r) => {
  r !== "live" && Di(), U.set({ mode: r, tool: Ks, draft: [], selection: null, corner: null });
}, mr = (r) => U.set({ tool: r, draft: [], selection: null, corner: null }), Zs = () => U.set({ tool: Ks, draft: [] }), Wt = (r, l) => U.set({ selection: { kind: r, id: l }, corner: null, tool: Ks, draft: [] }), cc = (r, l) => {
  Cn(Object.keys(Ia).find((o) => Ia[o].includes(r))), Wt(r, l);
}, Hr = () => U.set({ selection: null, corner: null }), uc = (r) => {
  Di(), U.set({ floorId: r, selection: null, corner: null, tool: Ks, draft: [], fit: U.get().fit + 1 });
};
let Ch;
const at = (r, l = !1) => {
  clearTimeout(Ch), U.set({ notice: { text: r, bad: l } }), Ch = setTimeout(() => U.set({ notice: null }), l ? 9e3 : 4e3);
}, hf = (r, l) => (r == null ? void 0 : r.floors.find((o) => o.id === l)) ?? (r == null ? void 0 : r.floors[0]) ?? null, pi = () => hf(te.get().plan, U.get().floorId), ff = () => {
  const r = U.use((l) => l.floorId);
  return te.use((l) => hf(l.plan, r));
}, Eh = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], bi = (r, l) => {
  const o = (r == null ? void 0 : r.floors.flatMap((c) => c.sensors).findIndex((c) => c.id === l)) ?? -1;
  return o < 0 ? "#80868f" : Eh[o % Eh.length];
}, pf = (r, l) => {
  const o = Xr();
  He(r.id, (c) => ({
    ...c,
    rooms: [...c.rooms, { id: o, name: `Room ${c.rooms.length + 1}`, points: l, material: "none", doors: [], areaId: null, offDelay: null, hold: null }]
  })), Wt("room", o);
}, xf = (r, l, o) => {
  const c = Xr(), u = `${tc(l)} ${r.zones.filter((h) => h.type === l).length + 1}`;
  He(r.id, (h) => ({
    ...h,
    zones: [...h.zones, { id: c, name: u, type: l, points: o, areaId: null, offDelay: null, sensorIds: null }]
  })), Wt("zone", c);
}, Ox = (r, l, o, c) => {
  var h;
  if ((h = te.get().plan) != null && h.floors.some((f) => f.sensors.some((g) => g.id === l))) return Wt("sensor", l);
  const u = tf(r.rooms, o, c) ?? { x: o.x, y: o.y, rotation: 0 };
  He(r.id, (f) => ({ ...f, sensors: [...f.sensors, { id: l, ...u, settings: {} }] })), Wt("sensor", l);
}, Ix = (r, l, o, c) => {
  const u = Xr(), h = U.get().snap ? 50 : 1, [f, g] = [c.x, c.y].map((x) => Math.round(x / h) * h);
  He(r.id, (x) => ({
    ...x,
    furniture: [...x.furniture, { id: u, typeId: l, x: f, y: g, ...o, rotation: 0, mirrored: !1 }]
  })), Wt("furniture", u);
}, Ux = (r, l, o) => {
  const c = Xr(), u = Kh(r, { id: c, width: 800, style: "single", swing: "in", hinge: "left" }, l, o);
  return u ? (He(r.id, () => u), Wt("door", c), !0) : !1;
}, gf = (r, l) => {
  const o = r.furniture.find((u) => u.id === l);
  if (!o) return;
  const c = { ...o, id: Xr(), x: o.x + 200, y: o.y + 200 };
  He(r.id, (u) => ({ ...u, furniture: [...u.furniture, c] })), Wt("furniture", c.id);
}, dc = [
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
], Hx = new Map(dc.map((r) => [r.id, r])), Vx = (r) => {
  var l;
  return ((l = Hx.get(r)) == null ? void 0 : l.label) ?? "Furniture";
}, Yx = [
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
}, Sh = (r, l) => r.rooms.filter((o) => l(o.id)).flatMap((o) => o.doors.map((c) => Hs(o, c))), Ah = (r, l, o) => {
  let c = null;
  for (const u of r)
    for (const h of l) {
      const f = h - u;
      Math.abs(f) <= o && (!c || Math.abs(f) < Math.abs(c.shift)) && (c = { shift: f, line: h });
    }
  return c;
}, Dh = (r, l) => l > 0 ? Math.round(r / l) * l - r : 0, Qx = (r, l, o, c) => {
  const u = Ah(r.map((f) => f.x), l.xs, o), h = Ah(r.map((f) => f.y), l.ys, o);
  return {
    delta: { x: (u == null ? void 0 : u.shift) ?? Dh(r[0].x, c), y: (h == null ? void 0 : h.shift) ?? Dh(r[0].y, c) },
    x: (u == null ? void 0 : u.line) ?? null,
    y: (h == null ? void 0 : h.line) ?? null
  };
}, mf = { spots: [], busy: null, picked: null, skipped: [], cross: !1, checked: !1 }, Ue = Qr(mf), Xx = 55, hc = (r) => Math.abs(Math.atan2(r.x, r.y) * 180 / Math.PI), yf = (r, l, o) => {
  if (hc(bt(ct(o, l), -l.rotation)) > Xx) return !1;
  const c = Ka(l.rotation), u = Me(l, { x: c.x * 50, y: c.y * 50 }), h = r.rooms.flatMap((f) => f.doors.map((g) => ({ at: Hs(f, g), half: g.width / 2 + 100 })));
  return r.rooms.every(
    (f) => f.points.every((g, x) => {
      const y = Kx(u, o, g, f.points[(x + 1) % f.points.length]);
      return !y || Ae(y, o) < 50 || h.some((w) => Ae(w.at, y) <= w.half);
    })
  );
}, Kx = (r, l, o, c) => {
  const u = ct(l, r), h = ct(c, o), f = u.x * h.y - u.y * h.x;
  if (Math.abs(f) < 1e-9) return null;
  const g = ((o.x - r.x) * h.y - (o.y - r.y) * h.x) / f, x = ((o.x - r.x) * u.y - (o.y - r.y) * u.x) / f;
  return g > 0 && g < 1 && x >= 0 && x <= 1 ? { x: r.x + u.x * g, y: r.y + u.y * g } : null;
}, di = (r, l) => {
  const o = r.reduce((y, w) => y + w.weight, 0), c = (y) => ({
    x: r.reduce((w, A) => w + A.weight * y(A).x, 0) / o,
    y: r.reduce((w, A) => w + A.weight * y(A).y, 0) / o
  }), u = l ? { x: 0, y: 0 } : c((y) => y.from), h = l ?? c((y) => y.to);
  let f = 0, g = 0;
  for (const y of r) {
    const w = ct(y.from, u), A = ct(y.to, h);
    f += y.weight * (w.x * A.x + w.y * A.y), g += y.weight * (w.x * A.y - w.y * A.x);
  }
  const x = Math.atan2(g, f) * 180 / Math.PI;
  return { ...ct(h, bt(u, x)), rotation: x };
}, Zx = (r) => 100 + 0.04 * Math.hypot(r.x, r.y) + 12 * Math.max(0, hc(r) - 30), bh = 150, Gx = 60, qx = 500, Jx = 900, eg = 45, tg = 600, ng = (r, l) => {
  const o = l.map((u) => Me(bt(u.from, r.rotation), r)), c = (u) => {
    const h = (y) => y.reduce((w, A) => w + A[u], 0) / y.length, [f, g] = [h(l.map((y) => y.to)), h(o)], x = l.reduce((y, w) => y + (w.to[u] - f) ** 2, 0);
    return l.length < 3 || Math.sqrt(x / l.length) < tg ? 1 : l.reduce((y, w, A) => y + (w.to[u] - f) * (o[A][u] - g), 0) / x;
  };
  return { x: c("x"), y: c("y") };
}, rg = 1.2, sg = 0.83, lg = 400, vf = ({ stretch: r, odd: l, spots: o, error: c }) => {
  const u = ["x", "y"].filter((f) => r[f] > rg || r[f] < sg);
  return u.length === 0 ? l ? "One place does not fit the others. Was it the right one, and is the room drawn in the right size?" : o > 1 && c > lg ? `The places do not fit together, ${(c / 10).toFixed(0)} cm off. Were they the right ones, and is the room drawn in the right size?` : null : `This looks about ${u.map((f) => `${Math.round(Math.abs(r[f] - 1) * 20) * 5}% ${r[f] > 1 ? "larger" : "smaller"} from ${f === "x" ? "left to right" : "top to bottom"}`).join(" and ")} than you drew it. Check the wall lengths in Layout.`;
}, ig = (r, l, o) => {
  let c = o.flatMap((j) => j.seen[l.id] ? [{ from: j.seen[l.id], to: j.at, weight: Zx(j.seen[l.id]) ** -2 }] : []);
  if (c.length === 0) return null;
  const u = (j, z) => Ae(Me(bt(z.from, j.rotation), j), z.to), h = { from: { x: 0, y: 0 }, to: { x: l.x, y: l.y }, weight: bh ** -2 }, f = () => {
    let j = di([...c, h]);
    for (let z = 0; c.length >= 3 && z < 10; z++) {
      const F = Ae(di(c), l);
      j = di([...c, { ...h, weight: h.weight / (1 + (F / (1.5 * bh)) ** 4) }]);
    }
    return j;
  };
  let g = f(), x = !1;
  const y = c.toSorted((j, z) => u(g, z) - u(g, j))[0];
  c.length >= 3 && u(g, y) > Jx && (c = c.filter((j) => j !== y), x = !0, g = f());
  const w = Ys(r.rooms, l);
  if (w && w.distance <= Gx) {
    const { a: j, b: z } = Jt(w.room, w.segment), F = mi(g, j, z);
    F.distance <= qx && (g = di(c, F.point));
  }
  const A = Math.sqrt(c.reduce((j, z) => j + u(g, z) ** 2, 0) / c.length);
  return {
    x: Math.round(g.x),
    y: Math.round(g.y),
    rotation: Math.round(xr(g.rotation) * 10) / 10,
    error: A,
    spots: c.length,
    sure: c.length > 1 || Math.abs(xr(g.rotation - l.rotation)) <= eg,
    odd: x,
    stretch: ng(g, c)
  };
}, Fh = 300, og = 600, Ua = 500, ag = 250, cg = 400, ug = 1500, wf = (r) => {
  const l = [], o = r.rooms.flatMap(
    (u) => u.doors.map((h) => {
      const { a: f, b: g, length: x } = Jt(u, h.segment), y = Hs(u, h), w = { x: (g.x - f.x) / (x || 1) * (h.width / 2), y: (g.y - f.y) / (x || 1) * (h.width / 2) };
      return [ct(y, w), Me(y, w)];
    })
  ), c = (u) => l.every((h) => Ae(h.at, u.at) >= Ua) && l.push(u);
  for (const u of r.rooms)
    for (const h of u.doors) {
      if (h.width > ug) continue;
      const f = Hs(u, h), g = r.rooms.filter((y) => y === u || y.points.some((w, A) => mi(f, Jt(y, A).a, Jt(y, A).b).distance < ag)), x = g.length > 1 ? `between ${g[0].name} and ${g[1].name}` : `of ${u.name}`;
      c({ id: h.id, at: f, name: `in the middle of the doorway ${x}`, rooms: g.map((y) => y.id) });
    }
  for (const u of r.rooms)
    u.points.forEach((h, f) => {
      const g = [u.points.at(f - 1), u.points[(f + 1) % u.points.length]].map((j) => ({ length: Ae(j, h), to: ct(j, h) }));
      if (g.some((j) => j.length < og) || o.some(([j, z]) => mi(h, j, z).distance < cg)) return;
      const [x, y] = g.map((j) => ({ x: j.to.x / j.length, y: j.to.y / j.length }));
      if (Math.abs(x.x * y.x + x.y * y.y) > 0.3) return;
      const w = { x: h.x + (x.x + y.x) * Fh, y: h.y + (x.y + y.y) * Fh };
      !r.furniture.some((j) => {
        const z = bt(ct(w, j), -j.rotation);
        return Math.abs(z.x) < j.width / 2 + 200 && Math.abs(z.y) < j.depth / 2 + 200;
      }) && qh(r, w) === u && c({ id: `${u.id}/${f}`, at: w, name: `with your back in the marked corner of ${u.name}`, rooms: [u.id] });
    });
  return l;
}, dg = 4, kf = 700, Wh = 3e3, fc = (r, l, o, c) => {
  const u = Ae(l, o);
  return u >= kf && u <= c(l) && yf(r, l, o);
}, jf = (r, l, o) => wf(r).filter((c) => l.some((u) => fc(r, u, c.at, o))), hg = (r, l, { spots: o, skipped: c }, u) => {
  var w, A;
  const h = (w = o.at(-1)) == null ? void 0 : w.at;
  let f = null, g = 0.15;
  const x = wf(r), y = ((A = x.find((j) => h && Ae(j.at, h) < Ua)) == null ? void 0 : A.rooms) ?? [];
  for (const j of x) {
    if (c.includes(j.id) || o.some((D) => Ae(D.at, j.at) < Ua)) continue;
    const F = l.reduce((D, W) => {
      const N = o.filter((ee) => ee.seen[W.id]);
      if (N.length >= dg || !fc(r, W, j.at, u)) return D;
      const J = Math.min(Wh, ...N.map((ee) => Ae(ee.at, j.at))) / Wh, he = hc(bt(ct(j.at, W), -W.rotation));
      return D + J * (he > 45 ? 0.5 : 1) * 3 / (2 + N.length);
    }, 0) * (j.rooms.some((D) => y.includes(D)) ? 1.3 : 1);
    F > g && ([f, g] = [j, F]);
  }
  return f;
}, Fi = (r, l) => l ? r.sensors.filter((o) => o.id === l) : r.sensors, Ci = (r, l, o = de.get()) => Fi(r, l).filter((c) => {
  var h;
  const u = (h = o.sensors) == null ? void 0 : h.find((f) => f.id === c.id);
  return u && !Kn(o, u) && ji(o.states, u) !== null;
}), Cf = (r, l) => {
  const { spots: o, skipped: c, picked: u } = Ue.use((f) => f), h = de.use((f) => Ci(r, l, f).map((g) => g.id).join());
  return X.useMemo(() => {
    const f = Ci(r, l), g = jf(r, f, Ei);
    return { next: g.find((x) => x.id === u) ?? hg(r, f, { spots: o, skipped: c }, Ei), places: g, sensors: f };
  }, [r, l, h, o, c, u]);
}, pc = () => {
  const { spots: r, busy: l } = Ue.get();
  l || Ue.set({ spots: r.slice(0, -1) });
}, Ei = (r) => {
  const { sensors: l, states: o } = de.get(), c = l == null ? void 0 : l.find((u) => u.id === r.id);
  return c ? sc(o, c) : 6e3;
}, fg = 1500, Fa = 3e3, Nh = 100, pg = 400, xg = async (r, l, o = r.sensors) => {
  var x;
  Ue.set({ busy: l });
  const c = {}, u = Date.now() + fg + Fa;
  for (; Date.now() < u; ) {
    if (await new Promise((y) => setTimeout(y, Nh)), Ue.get().busy !== l) return "stopped";
    if (!(Date.now() < u - Fa))
      for (const y of o) {
        const w = lc([y], de.get());
        w.length === 1 && Ae(y, l) >= kf && yf(r, y, l) && (c[x = y.id] ?? (c[x] = [])).push(bt(ct(w[0].at, y), -y.rotation));
      }
  }
  Ue.set({ busy: null });
  const h = (y) => y.toSorted((w, A) => w - A)[y.length >> 1], f = {};
  let g = !1;
  for (const [y, w] of Object.entries(c)) {
    if (w.length < Fa / Nh / 2) continue;
    const A = { x: h(w.map((j) => j.x)), y: h(w.map((j) => j.y)) };
    w.filter((j) => Ae(j, A) > pg).length > w.length / 4 ? g = !0 : f[y] = A;
  }
  return Object.keys(f).length === 0 ? g ? "moved" : "nobody" : (Ue.set({ spots: [...Ue.get().spots, { at: l, seen: f }] }), "ok");
}, Wa = {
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
}, Ef = (r) => {
  var o;
  const l = (o = Wa[r]) == null ? void 0 : o.call(Wa, {});
  return (l == null ? void 0 : l.props.children) ?? /* @__PURE__ */ s.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, Sf = [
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
], gg = new Map(Sf.map((r) => [r.id, r.color])), mg = (r) => gg.get(r) ?? null, Ur = 90, vn = (r, l = !0) => r.map((o, c) => `${c === 0 ? "M" : "L"}${o.x} ${o.y}`).join("") + (l ? "Z" : ""), Wi = ({ at: r, px: l, size: o = 12, className: c = "", children: u }) => /* @__PURE__ */ s.jsx("text", { x: r.x, y: r.y, fontSize: o * l, strokeWidth: 3 * l, className: `label ${c}`, children: u }), yg = X.memo(({ room: r, selected: l, active: o, live: c }) => {
  const u = (Zr(r.id) ?? 0) > 0 && c, h = mg(r.material);
  return /* @__PURE__ */ s.jsxs("g", { "data-hit": o ? "room" : void 0, "data-id": r.id, className: o ? "hit" : "quiet", children: [
    /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room" }),
    h && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), fill: h, opacity: 0.3 }),
    u && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room-occupied" }),
    l && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "room-selected" })
  ] });
}), vg = ({ floor: r, selected: l, active: o, live: c }) => /* @__PURE__ */ s.jsx("g", { children: r.rooms.map((u) => /* @__PURE__ */ s.jsx(yg, { room: u, selected: u.id === l, active: o, live: c }, u.id)) }), wg = ({ room: r, index: l, px: o, selected: c, active: u }) => {
  const h = r.doors[l], { a: f, b: g } = Jt(r, h.segment), x = Math.atan2(g.y - f.y, g.x - f.x) * 180 / Math.PI, y = f.x + (g.x - f.x) * h.position, w = f.y + (g.y - f.y) * h.position, A = h.width / 2, j = kn(r.points) > 0 ? 1 : -1, z = h.swing === "in" ? j : -j, F = (D, W, N) => /* @__PURE__ */ s.jsx(
    "path",
    {
      d: `M${D} ${z * W}L${D} 0M${D} ${z * W}A${W} ${W} 0 0 ${D * z < 0 ? 0 : 1} ${D < 0 ? D + W : D - W} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * o
    },
    N
  );
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${y} ${w}) rotate(${x})`, "data-hit": u ? "door" : void 0, "data-id": h.id, className: `${u ? "hit" : "quiet"} ${c ? "selected" : ""}`, children: [
    /* @__PURE__ */ s.jsx("rect", { x: -A, y: -Ur / 2 - 2, width: h.width, height: Ur + 4, className: "door-gap" }),
    h.style === "single" && F(h.hinge === "left" ? -A : A, h.width, "leaf"),
    h.style === "double" && [F(-A, A, "l"), F(A, A, "r")],
    h.style === "sliding" && /* @__PURE__ */ s.jsx("path", { d: `M${h.hinge === "left" ? -A : 0} ${j * 20}h${A}`, className: "door-leaf", strokeWidth: 4 * o }),
    u && /* @__PURE__ */ s.jsx("rect", { x: -A, y: -Math.max(150, 12 * o), width: h.width, height: 2 * Math.max(150, 12 * o), fill: "transparent" }),
    c && /* @__PURE__ */ s.jsx("rect", { x: -A, y: -Ur, width: h.width, height: Ur * 2, className: "outline", strokeWidth: 2 * o })
  ] });
}, kg = X.memo(({ floor: r, px: l, selected: o, active: c }) => /* @__PURE__ */ s.jsxs("g", { children: [
  r.rooms.map((u) => /* @__PURE__ */ s.jsx("path", { d: vn(u.points), className: "wall", strokeWidth: Math.max(Ur, 2 * l) }, u.id)),
  r.rooms.flatMap(
    (u) => u.doors.map((h, f) => /* @__PURE__ */ s.jsx(wg, { room: u, index: f, px: l, selected: h.id === o, active: c }, h.id))
  ),
  r.rooms.map((u) => {
    const h = an(u.points);
    return (h.maxX - h.minX) / l < 60 ? null : /* @__PURE__ */ s.jsx(Wi, { at: { x: Qh(u.points).x, y: h.minY + 18 * l + Ur / 2 }, px: l, size: 12, className: "room-name", children: u.name }, u.id);
  })
] })), jg = X.memo(({ floor: r, px: l, selected: o, active: c }) => /* @__PURE__ */ s.jsx("g", { opacity: c ? 1 : 0.55, children: r.furniture.map((u) => /* @__PURE__ */ s.jsxs(
  "g",
  {
    transform: `translate(${u.x} ${u.y}) rotate(${u.rotation})`,
    "data-hit": c ? "furniture" : void 0,
    "data-id": u.id,
    className: c ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ s.jsx("g", { transform: `scale(${(u.mirrored ? -1 : 1) * (u.width / 100)} ${u.depth / 100}) translate(-50 -50)`, children: Ef(u.typeId) }),
      u.id === o && /* @__PURE__ */ s.jsx("rect", { x: -u.width / 2, y: -u.depth / 2, width: u.width, height: u.depth, className: "outline", strokeWidth: 2 * l })
    ]
  },
  u.id
)) })), Cg = X.memo(({ zone: r, px: l, selected: o, active: c, labels: u }) => {
  const h = (Zr(r.id) ?? 0) > 0, f = an(r.points), g = (f.maxX - f.minX) / l;
  return /* @__PURE__ */ s.jsxs(
    "g",
    {
      "data-hit": c ? "zone" : void 0,
      "data-id": r.id,
      className: `zone zone-${r.type} ${h ? "occupied" : ""} ${o ? "selected" : ""} ${c ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ s.jsx("path", { d: vn(r.points), className: "zone-fill", strokeWidth: (o || h ? 2.5 : 1.5) * l }),
        r.type === "exclusion" && /* @__PURE__ */ s.jsx("path", { d: vn(r.points), fill: "url(#hatch)" }),
        u && g > 34 && /* @__PURE__ */ s.jsx(Wi, { at: Qh(r.points), px: l, size: 12, className: "zone-name", children: r.name.length * 7 > g ? `${r.name.slice(0, Math.max(2, Math.floor(g / 7) - 1))}…` : r.name })
      ]
    }
  );
}), Mh = ({ floor: r, px: l, selected: o, active: c, labels: u }) => {
  const h = [...r.zones].sort(
    (f, g) => +(f.id === o) - +(g.id === o) || Math.abs(kn(g.points)) - Math.abs(kn(f.points))
  );
  return /* @__PURE__ */ s.jsx("g", { children: h.map((f) => /* @__PURE__ */ s.jsx(
    Cg,
    {
      zone: f,
      px: l,
      selected: f.id === o,
      active: c,
      labels: u
    },
    f.id
  )) });
}, Eg = ({ sensor: r, px: l, strong: o }) => {
  const c = rc(r.id), u = de.use((x) => c ? sc(x.states, c) : 6e3), h = ((c == null ? void 0 : c.fovDeg) ?? 120) / 2 * Math.PI / 180, f = Math.sin(h) * u, g = Math.cos(h) * u;
  return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${r.x} ${r.y}) rotate(${r.rotation})`, className: `coverage quiet ${o ? "strong" : ""}`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 0L${f} ${g}A${u} ${u} 0 0 1 ${-f} ${g}Z`, strokeWidth: l }),
    o && /* @__PURE__ */ s.jsx("path", { d: `M0 0V${u}`, strokeWidth: l, strokeDasharray: `${6 * l} ${4 * l}`, fill: "none" })
  ] });
}, _h = ({ floor: r, px: l, selected: o, active: c, coverage: u, part: h }) => {
  const f = te.use((x) => x.plan), g = de.use((x) => x.sensors);
  return /* @__PURE__ */ s.jsx("g", { children: r.sensors.map((x) => {
    var z;
    const y = x.id === o, w = bi(f, x.id);
    if (h === "coverage")
      return u || y ? /* @__PURE__ */ s.jsx("g", { style: { color: w }, children: /* @__PURE__ */ s.jsx(Eg, { sensor: x, px: l, strong: y }) }, x.id) : null;
    const A = Ka(x.rotation), j = (z = g == null ? void 0 : g.find((F) => F.id === x.id)) == null ? void 0 : z.name;
    return /* @__PURE__ */ s.jsxs("g", { style: { color: w }, "data-hit": c ? "sensor" : void 0, "data-id": x.id, className: `sensor ${c ? "hit" : "quiet"} ${y ? "selected" : ""}`, children: [
      /* @__PURE__ */ s.jsx("circle", { cx: x.x, cy: x.y, r: 16 * l, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${x.x} ${x.y}l${A.x * 14 * l} ${A.y * 14 * l}`, strokeWidth: 4 * l, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ s.jsx("circle", { cx: x.x, cy: x.y, r: 7 * l, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * l }),
      y && j && /* @__PURE__ */ s.jsx(Wi, { at: { x: x.x - A.x * 26 * l, y: x.y - A.y * 22 * l }, px: l, children: j })
    ] }, x.id);
  }) });
}, Sg = 5 * 6e4, Ag = ({ floor: r, px: l }) => {
  const o = te.use((F) => F.plan), c = de.use((F) => F), u = Te.use((F) => F.states), h = Te.use((F) => F.at), f = U.use((F) => F.trails), g = U.use((F) => F.raw), x = U.use((F) => F.mode) === "live" && u === null, y = X.useRef(/* @__PURE__ */ new Map()), w = u ? r.sensors.flatMap((F) => {
    var N;
    const D = (N = c.sensors) == null ? void 0 : N.find((J) => J.id === F.id), W = D ? ji(u, D) ?? ji(c.states, D) : null;
    return D && W !== null ? cf(F, D, W, (J) => u[J]) : [];
  }) : x && !g ? [] : lc(r.sensors, c), A = x ? _x(c, r.id).map((F) => ({ key: F.id, at: { x: F.x, y: F.y }, sensorId: null, waits: F.waits })) : w;
  X.useEffect(() => y.current.clear(), [f, r.id, u === null, x]);
  const j = h ?? Date.now();
  if (f)
    for (const F of A) {
      const D = y.current.get(F.key) ?? [], W = D.at(-1);
      if (!W || Ae(W.p, F.at) > 60) {
        const N = W && j - W.time < 1500 && Ae(W.p, F.at) < 1500;
        D.push({ p: F.at, time: j, from: N ? W.from : j });
      } else W.time = j;
      y.current.set(F.key, D.filter((N) => j - N.time < Sg && N.time <= j));
    }
  const z = (F) => F ? bi(o, F) : "var(--accent)";
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet", children: [
    f && [...y.current].map(([F, D]) => /* @__PURE__ */ s.jsx(
      "path",
      {
        d: D.map(({ p: W, from: N }, J) => {
          var he;
          return `${((he = D[J - 1]) == null ? void 0 : he.from) === N ? "L" : "M"}${W.x} ${W.y}`;
        }).join(""),
        className: "trail",
        style: { color: z(x ? null : F.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * l
      },
      F
    )),
    x && w.map((F) => /* @__PURE__ */ s.jsx("circle", { cx: F.at.x, cy: F.at.y, r: 5 * l, fill: z(F.sensorId), opacity: 0.7 }, F.key)),
    A.map((F) => /* @__PURE__ */ s.jsxs("g", { className: F.waits ? "person waits" : "person", style: { color: z(F.sensorId), transform: `translate(${F.at.x}px, ${F.at.y}px)` }, children: [
      F.waits && /* @__PURE__ */ s.jsx("title", { children: "Still here: nobody saw them leave" }),
      /* @__PURE__ */ s.jsx("circle", { r: 17 * l, className: "person-halo" }),
      /* @__PURE__ */ s.jsx("circle", { r: 9 * l, className: "person-dot", strokeWidth: 2.5 * l })
    ] }, F.key))
  ] });
}, Dg = ({ floor: r, px: l, sensorId: o }) => {
  const { spots: c, busy: u, cross: h, checked: f } = Ue.use((y) => y), { next: g, places: x } = Cf(r, o);
  return /* @__PURE__ */ s.jsxs("g", { className: "quiet calibration", children: [
    f && !h && x.map((y) => /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 16 * l, className: "doorway", strokeWidth: 2 * l, strokeDasharray: `${5 * l} ${4 * l}` }, y.id)),
    f && !h && !u && g && /* @__PURE__ */ s.jsx("circle", { cx: g.at.x, cy: g.at.y, r: 16 * l, className: "target", strokeWidth: 3 * l }),
    c.map((y, w) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("circle", { cx: y.at.x, cy: y.at.y, r: 11 * l, className: "spot" }),
      /* @__PURE__ */ s.jsx("text", { x: y.at.x, y: y.at.y + 4 * l, fontSize: 12 * l, textAnchor: "middle", className: "spot-number", children: w + 1 })
    ] }, w)),
    u && /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: 14 * l, className: "measuring", strokeWidth: 4 * l })
  ] });
}, Na = 4e-3, Bh = 1.5, Ph = 50, bg = 10, Ha = 40;
let Af = { x: 0, y: 0 };
const Fg = () => Af, Ts = { x: null, y: null }, Df = window.matchMedia("(pointer: coarse)").matches, fr = Df ? 22 : 12, Wg = Df ? 10 : 4, Ng = () => {
  var r;
  return U.get().dialog !== null || ((r = document.activeElement) == null ? void 0 : r.closest("input, select")) != null;
}, bf = (r) => {
  const l = dc.find((o) => o.id === r);
  return { width: (l == null ? void 0 : l.defaultWidth) ?? 600, depth: (l == null ? void 0 : l.defaultDepth) ?? 600 };
}, Mg = () => {
  const r = ff(), { mode: l, selection: o, corner: c, tool: u, draft: h, coverage: f, furniture: g, fit: x } = U.use((O) => O), y = X.useRef(null), [w, A] = X.useState({ width: 0, height: 0 }), [j, z] = X.useState({ x: 0, y: 0, scale: 0.08 }), [F, D] = X.useState(null), [W, N] = X.useState(null), [J, he] = X.useState(Ts), ee = X.useRef(j);
  ee.current = j, Af = { x: (w.width / 2 - j.x) / j.scale, y: (w.height / 2 - j.y) / j.scale };
  const H = X.useRef(/* @__PURE__ */ new Map()), le = X.useRef(null), ye = X.useRef(!1), ie = 1 / j.scale;
  X.useEffect(() => {
    const O = new ResizeObserver(([P]) => A({ width: P.contentRect.width, height: P.contentRect.height }));
    return O.observe(y.current), () => O.disconnect();
  }, []);
  const tt = X.useRef(!1), nt = X.useRef({ request: "", size: w });
  X.useEffect(() => {
    if (!r || w.width === 0) return;
    const O = `${r.id}/${x}`, P = nt.current;
    if (P.request === O && (P.size === w || tt.current)) return;
    nt.current = { request: O, size: w }, tt.current = !1;
    const $ = [...r.rooms.flatMap((re) => re.points), ...r.zones.flatMap((re) => re.points), ...r.sensors], L = $.length > 0 ? an($) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, se = Math.min(60, w.width * 0.08), oe = Math.min(
      0.4,
      Math.max(Na, Math.min((w.width - 2 * se) / Math.max(1, L.maxX - L.minX), (w.height - 2 * se) / Math.max(1, L.maxY - L.minY)))
    );
    z({
      scale: oe,
      x: w.width / 2 - (L.minX + L.maxX) / 2 * oe,
      y: w.height / 2 - (L.minY + L.maxY) / 2 * oe
    });
  }, [r, w, x]);
  const Ve = (O) => {
    const P = y.current.getBoundingClientRect();
    return { x: O.clientX - P.left, y: O.clientY - P.top };
  }, Ye = (O) => {
    const P = ee.current;
    return { x: (O.x - P.x) / P.scale, y: (O.y - P.y) / P.scale };
  }, Ke = X.useCallback((O, P) => {
    tt.current = !0, z(($) => {
      const L = Math.min(Bh, Math.max(Na, $.scale * P)), se = L / $.scale;
      return { scale: L, x: O.x - (O.x - $.x) * se, y: O.y - (O.y - $.y) * se };
    });
  }, []);
  X.useEffect(() => {
    const O = y.current, P = ($) => {
      $.preventDefault(), Ke(Ve($), Math.exp(-$.deltaY * ($.ctrlKey ? 0.01 : 15e-4)));
    };
    return O.addEventListener("wheel", P, { passive: !1 }), () => O.removeEventListener("wheel", P);
  }, [Ke]);
  const Oe = (O, P, $) => {
    if (!U.get().snap || $.altKey)
      return he(Ts), { x: 0, y: 0 };
    const L = Qx(O, P, bg / ee.current.scale, Ph);
    return he({ x: L.x, y: L.y }), L.delta;
  }, Nt = (O) => {
    const P = $s(pi(), /* @__PURE__ */ new Set(), O === "zone"), $ = U.get().draft;
    return { xs: [...P.xs, ...$.map((L) => L.x)], ys: [...P.ys, ...$.map((L) => L.y)] };
  }, rt = (O, P, $) => {
    const L = Ve(O), se = Ye(L);
    let oe = !1;
    return {
      move: (re, G) => {
        var V;
        !oe && Ae(Ve(G), L) < Wg || (oe || (V = $.begin) == null || V.call($), oe = !0, P(re, ct(re, se), G));
      },
      end: (re) => {
        var G, V;
        return oe ? (G = $.done) == null ? void 0 : G.call($, re) : (V = $.click) == null ? void 0 : V.call($, re);
      },
      cancel: () => {
        var re;
        oe && ((re = $.cancel) == null || re.call($));
      }
    };
  }, Ce = (O, P) => {
    const $ = Ve(O), L = ee.current;
    return rt(
      O,
      (se, oe, re) => {
        const G = Ve(re);
        tt.current = !0, z({ ...L, x: L.x + G.x - $.x, y: L.y + G.y - $.y });
      },
      { click: P }
    );
  }, I = (O, P, $, L) => rt(O, (se, oe, re) => Ex(P, (G) => $(G, oe, se, re)), {
    begin: Cx,
    click: L,
    done: () => kh(!0),
    cancel: () => kh(!1)
  }), ue = (O, P, $, L, se) => {
    const oe = $.kind === "room", re = oe ? P.rooms.find((je) => je.id === $.id) : P.zones.find((je) => je.id === $.id);
    if (!re) return null;
    const G = $s(P, /* @__PURE__ */ new Set([$.id]), !oe), V = re.points, ge = (je) => {
      const me = V.filter((Ne, qe) => !je.includes(qe));
      return { xs: [...G.xs, ...me.map((Ne) => Ne.x)], ys: [...G.ys, ...me.map((Ne) => Ne.y)] };
    }, _e = (je, me) => oe ? Za(je, $.id, (Ne) => qa(Ne, me)) : Is(je, $.id, { points: me });
    if (L === "wall") {
      const je = (se + 1) % V.length;
      return I(O, P.id, (me, Ne, qe, ut) => {
        const Mt = vh(V, se, Ne), ft = Oe([Mt[se]], ge([se, je]), ut);
        return _e(me, vh(V, se, Me(Ne, ft)));
      });
    }
    if (L === "middle" && V.length >= hr)
      return at(`At most ${hr} corners.`, !0), null;
    const Ge = L === "middle" ? se + 1 : se;
    return I(
      O,
      P.id,
      (je, me, Ne, qe) => {
        const ut = Me(Ne, Oe([Ne], ge(L === "middle" ? [] : [se]), qe));
        return _e(je, L === "middle" ? ux(V, se, ut) : V.map((Mt, ft) => ft === Ge ? ut : Mt));
      },
      () => U.set({ corner: L === "corner" && U.get().corner !== se ? se : null })
    );
  }, Q = (O, P, $, L, se) => {
    const oe = () => Wt($, L), re = (o == null ? void 0 : o.id) === L && o.kind === $;
    if ($ === "room" || $ === "zone") {
      if (!re) return Ce(O, oe);
      const G = $s(P, /* @__PURE__ */ new Set([L]), $ === "zone");
      if ($ === "zone") {
        const me = P.zones.find((Ne) => Ne.id === L).points;
        return I(O, P.id, (Ne, qe, ut, Mt) => {
          const ft = me.map((Gr) => Me(Gr, qe)), Gn = Oe(ft, G, Mt);
          return Is(Ne, L, { points: ft.map((Gr) => Me(Gr, Gn)) });
        });
      }
      const V = P.rooms.find((me) => me.id === L), ge = Ja(P, V), _e = Sh(P, (me) => me !== L), Ge = { xs: [...G.xs, ..._e.map((me) => me.x)], ys: [...G.ys, ..._e.map((me) => me.y)] }, je = [...V.points, ...Sh(P, (me) => me === L)];
      return I(O, P.id, (me, Ne, qe, ut) => {
        const Mt = Oe(je.map((ft) => Me(ft, Ne)), Ge, ut);
        return ec(me, L, ge, Me(Ne, Mt));
      });
    }
    if ($ === "door") {
      const G = P.rooms.flatMap((V) => V.doors).find((V) => V.id === L);
      return I(O, P.id, (V, ge, _e) => Kh(V, G, _e, 1 / 0) ?? V, oe);
    }
    if ($ === "sensor") {
      const G = P.sensors.find((V) => V.id === L);
      return se === "turn" ? I(O, P.id, (V, ge, _e, Ge) => {
        const je = ct(_e, G);
        let me = Math.atan2(-je.x, je.y) * 180 / Math.PI;
        return U.get().snap && !Ge.altKey && (me = Math.round(me / 5) * 5), Us(V, L, { rotation: xr(Math.round(me * 10) / 10) });
      }) : I(
        O,
        P.id,
        (V, ge, _e, Ge) => {
          const je = Me(G, ge), me = Oe([je], $s(P, /* @__PURE__ */ new Set(), !1), Ge);
          return Us(V, L, Me(je, me));
        },
        oe
      );
    }
    if ($ === "furniture") {
      const G = P.furniture.find((V) => V.id === L);
      if (se === "turn")
        return I(O, P.id, (V, ge, _e, Ge) => {
          const je = ct(_e, G);
          let me = Math.atan2(je.x, -je.y) * 180 / Math.PI;
          return U.get().snap && !Ge.altKey && (me = Math.round(me / 15) * 15), Os(V, L, { rotation: xr(Math.round(me)) });
        });
      if (se === "size") {
        const [V, ge] = [Number(O.target instanceof Element && O.target.getAttribute("data-sx")), Number(O.target instanceof Element && O.target.getAttribute("data-sy"))], _e = Me(G, bt({ x: -V * G.width / 2, y: -ge * G.depth / 2 }, G.rotation));
        return I(O, P.id, (Ge, je, me) => {
          const Ne = bt(ct(me, _e), -G.rotation), qe = U.get().snap ? Ph : 10, ut = Math.max(100, Math.round(Ne.x * V / qe) * qe), Mt = Math.max(100, Math.round(Ne.y * ge / qe) * qe), ft = Me(_e, bt({ x: V * ut / 2, y: ge * Mt / 2 }, G.rotation));
          return Os(Ge, L, { ...ft, width: ut, depth: Mt });
        });
      }
      return I(
        O,
        P.id,
        (V, ge, _e, Ge) => {
          const je = Me(G, ge), me = Math.abs(G.rotation % 180) === 90, [Ne, qe] = me ? [G.depth, G.width] : [G.width, G.depth], ut = [{ x: je.x - Ne / 2, y: je.y - qe / 2 }, { x: je.x + Ne / 2, y: je.y + qe / 2 }];
          return Os(V, L, Me(je, Oe(ut, $s(P, /* @__PURE__ */ new Set(), !1), Ge)));
        },
        oe
      );
    }
    return null;
  }, C = (O, P, $) => {
    const L = Ha / ee.current.scale;
    switch ($.kind) {
      case "draw": {
        const se = $.what, oe = (G) => se === "room" ? pf(P, G) : xf(P, se, G), re = Nt(se === "room" ? "room" : "zone");
        if ($.shape === "box") {
          const G = Ye(Ve(O)), V = Me(G, Oe([G], re, O));
          let ge = V;
          return rt(
            O,
            (_e, Ge, je) => {
              ge = Me(_e, Oe([_e], re, je)), N({ a: V, b: ge });
            },
            {
              done: () => {
                N(null), Math.min(Math.abs(ge.x - V.x), Math.abs(ge.y - V.y)) >= 100 && oe(Zh(V, ge));
              },
              cancel: () => N(null),
              click: () => at("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return Ce(O, (G) => {
          const V = U.get().draft;
          if (V.length >= 3 && Ae(G, V[0]) * ee.current.scale < fr) return oe(V);
          if (V.length >= hr) return at(`At most ${hr} corners.`, !0);
          U.set({ draft: [...V, Me(G, Oe([G], re, O))] });
        });
      }
      case "door":
        return Ce(O, (se) => {
          Ux(P, se, L) || at("Click on a wall to put a door there.");
        });
      case "furniture":
        return Ce(O, (se) => Ix(P, $.typeId, bf($.typeId), se));
      case "sensor":
        return Ce(O, (se) => Ox(P, $.sensorId, se, L));
      case "calibrate":
        return Ce(O, (se) => {
          const { checked: oe, cross: re, busy: G, skipped: V } = Ue.get();
          if (!oe || re || G) return;
          const ge = jf(P, Ci(P, $.sensorId), Ei).toSorted((_e, Ge) => Ae(_e.at, se) - Ae(Ge.at, se))[0];
          ge && Ae(ge.at, se) <= L ? Ue.set({ picked: ge.id, skipped: V.filter((_e) => _e !== ge.id) }) : at("Tap a dashed circle, or choose Another place.");
        });
      default:
        return Ce(O, Hr);
    }
  }, M = () => {
    const [O, P] = [...H.current.values()], $ = ee.current, L = { x: (O.x + P.x) / 2, y: (O.y + P.y) / 2 }, se = Math.max(1, Ae(O, P));
    return {
      move: () => {
        const [oe, re] = [...H.current.values()];
        if (!oe || !re) return;
        const G = Math.min(Bh, Math.max(Na, $.scale * Ae(oe, re) / se)), V = G / $.scale;
        tt.current = !0, z({ scale: G, x: (oe.x + re.x) / 2 - (L.x - $.x) * V, y: (oe.y + re.y) / 2 - (L.y - $.y) * V });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, pe = (O) => {
    var V, ge;
    const P = O.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const $ = pi();
    if (!$ || P.button > 1) return;
    try {
      y.current.setPointerCapture(P.pointerId);
    } catch {
    }
    if (H.current.set(P.pointerId, Ve(P)), H.current.size > 1) {
      (V = le.current) == null || V.cancel(), le.current = H.current.size === 2 ? M() : null;
      return;
    }
    if ((ge = le.current) == null || ge.cancel(), P.button === 1 || ye.current) {
      le.current = Ce(P);
      return;
    }
    const { tool: L, selection: se } = U.get();
    if (L.kind !== "select") {
      le.current = C(P, $, L);
      return;
    }
    const oe = P.target.closest("[data-hit]"), re = oe == null ? void 0 : oe.getAttribute("data-hit"), G = oe == null ? void 0 : oe.getAttribute("data-id");
    re === "outline" && se ? le.current = ue(P, $, se, oe.getAttribute("data-part"), Number(oe.getAttribute("data-i"))) : re && G ? le.current = ac(re) ? Q(P, $, re, G, oe.getAttribute("data-part") ?? void 0) : Ce(P, () => Wt(re, G)) : le.current = Ce(P, Hr);
  }, xe = (O) => {
    var se;
    const P = O.nativeEvent, $ = Ye(Ve(P));
    if (H.current.has(P.pointerId) && P.pointerType === "mouse" && P.buttons === 0) return we(O, !1);
    if (H.current.has(P.pointerId)) {
      H.current.set(P.pointerId, Ve(P)), (se = le.current) == null || se.move($, P);
      return;
    }
    const L = U.get().tool;
    L.kind === "draw" ? D(Me($, Oe([$], Nt(L.what === "room" ? "room" : "zone"), P))) : L.kind !== "select" && D($);
  }, we = (O, P) => {
    const $ = O.nativeEvent;
    if (!H.current.delete($.pointerId)) return;
    const L = le.current;
    le.current = null, P ? L == null || L.cancel() : L == null || L.end(Ye(Ve($))), he(Ts);
  };
  if (X.useEffect(() => {
    u.kind === "select" && (D(null), he(Ts));
  }, [u]), X.useEffect(() => {
    const O = ($) => {
      var G;
      if (Ng()) return;
      const L = U.get(), se = pi(), oe = $.metaKey || $.ctrlKey, re = $.key.toLowerCase();
      if (re === " ") {
        ye.current = !0, document.activeElement === document.body && $.preventDefault();
        return;
      }
      if (oe && (re === "z" || re === "y") && L.mode === "live")
        $.preventDefault();
      else if (oe && (re === "z" || re === "y") && L.tool.kind === "calibrate")
        $.preventDefault(), re === "z" && !$.shiftKey && pc();
      else if (oe && re === "z")
        $.preventDefault(), $.shiftKey ? $a() : lf();
      else if (oe && re === "y")
        $.preventDefault(), $a();
      else if (oe && re === "d")
        $.preventDefault(), se && L.mode === "layout" && ((G = L.selection) == null ? void 0 : G.kind) === "furniture" && gf(se, L.selection.id);
      else {
        if (oe)
          return;
        if (re === "escape")
          le.current ? (le.current.cancel(), le.current = null, he(Ts)) : L.tool.kind !== "select" ? Zs() : Hr();
        else if (re === "enter" && L.tool.kind === "draw") Va();
        else if ((re === "backspace" || re === "delete") && L.draft.length > 0) U.set({ draft: L.draft.slice(0, -1) });
        else if (re === "backspace" || re === "delete")
          se && L.selection && xc(se, L.selection);
        else if (re.startsWith("arrow") && se && L.selection) {
          const V = $.shiftKey ? 100 : 10, ge = { arrowleft: { x: -V, y: 0 }, arrowright: { x: V, y: 0 }, arrowup: { x: 0, y: -V }, arrowdown: { x: 0, y: V } }[re];
          ge && _g(se, L.selection, ge) && $.preventDefault();
        }
      }
    }, P = ($) => {
      $.key === " " && (ye.current = !1);
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", P), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", P);
    };
  }, []), !r) return /* @__PURE__ */ s.jsx("svg", { ref: y, className: "canvas" });
  const ke = (o == null ? void 0 : o.kind) === "room" && l === "layout" ? r.rooms.find((O) => O.id === o.id) : (o == null ? void 0 : o.kind) === "zone" && l === "zones" ? r.zones.find((O) => O.id === o.id) : void 0, De = (O) => (o == null ? void 0 : o.kind) === O ? o.id : null, be = u.kind === "calibrate" ? u.sensorId : De("sensor"), Ee = u.kind === "select", st = 1e3, Zn = l === "layout" || l === "sensors";
  return /* @__PURE__ */ s.jsxs(
    "svg",
    {
      ref: y,
      className: `canvas ${Ee ? "" : "drawing"}`,
      onPointerDown: pe,
      onPointerMove: xe,
      onPointerUp: (O) => we(O, !1),
      onPointerCancel: (O) => we(O, !0),
      onPointerLeave: () => H.current.size === 0 && D(null),
      onDoubleClick: () => u.kind === "draw" && Va(),
      role: "application",
      "aria-label": `Floor plan of ${r.name}`,
      children: [
        /* @__PURE__ */ s.jsxs("defs", { children: [
          /* @__PURE__ */ s.jsx("pattern", { id: "grid", width: st, height: st, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("path", { d: `M${st} 0H0V${st}`, className: "grid-line", strokeWidth: ie }) }),
          /* @__PURE__ */ s.jsx("pattern", { id: "hatch", width: 9 * ie, height: 9 * ie, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ s.jsx("path", { d: `M0 0V${9 * ie}`, stroke: "currentColor", strokeWidth: 2.5 * ie, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ s.jsxs("g", { transform: `translate(${j.x} ${j.y}) scale(${j.scale})`, children: [
          j.scale > 0.012 && /* @__PURE__ */ s.jsx("rect", { x: -j.x * ie, y: -j.y * ie, width: w.width * ie, height: w.height * ie, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ s.jsx(vg, { floor: r, px: ie, selected: De("room"), active: Ee && l === "layout", live: l === "live" }),
          /* @__PURE__ */ s.jsx(_h, { part: "coverage", floor: r, px: ie, selected: be, active: !1, coverage: f }),
          g && /* @__PURE__ */ s.jsx(jg, { floor: r, px: ie, selected: De("furniture"), active: Ee && l === "layout" }),
          !Zn && /* @__PURE__ */ s.jsx(Mh, { floor: r, px: ie, selected: De("zone"), active: Ee, labels: !0 }),
          /* @__PURE__ */ s.jsx(kg, { floor: r, px: ie, selected: De("door"), active: Ee && l === "layout" }),
          Zn && /* @__PURE__ */ s.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ s.jsx(Mh, { floor: r, px: ie, selected: null, active: !1, labels: !1 }) }),
          ke && /* @__PURE__ */ s.jsx(Pg, { points: ke.points, px: ie, walls: o.kind === "room", chosen: c }),
          /* @__PURE__ */ s.jsx(_h, { part: "icons", floor: r, px: ie, selected: be, active: Ee && l === "sensors", coverage: f }),
          Ee && l === "layout" && (o == null ? void 0 : o.kind) === "furniture" && /* @__PURE__ */ s.jsx(zg, { floor: r, id: o.id, px: ie }),
          Ee && l === "sensors" && (o == null ? void 0 : o.kind) === "sensor" && /* @__PURE__ */ s.jsx($g, { floor: r, id: o.id, px: ie }),
          /* @__PURE__ */ s.jsx(Ag, { floor: r, px: ie }),
          u.kind === "calibrate" && /* @__PURE__ */ s.jsx(Dg, { floor: r, px: ie, sensorId: u.sensorId }),
          /* @__PURE__ */ s.jsx(Tg, { tool: u, draft: h, hover: F, box: W, floor: r, px: ie }),
          J.x !== null && /* @__PURE__ */ s.jsx("path", { d: `M${J.x} ${-j.y * ie}v${w.height * ie}`, className: "guide", strokeWidth: ie }),
          J.y !== null && /* @__PURE__ */ s.jsx("path", { d: `M${-j.x * ie} ${J.y}h${w.width * ie}`, className: "guide", strokeWidth: ie })
        ] }),
        u.kind === "calibrate" && /* @__PURE__ */ s.jsx(Lg, { x: w.width / 2, y: w.height / 2 }),
        /* @__PURE__ */ s.jsx(Rg, { scale: j.scale, height: w.height })
      ]
    }
  );
}, Va = () => {
  const { tool: r, draft: l } = U.get(), o = pi(), c = l.filter((u, h) => h === 0 || Ae(u, l[h - 1]) > 20);
  r.kind !== "draw" || !o || c.length < 3 || (r.what === "room" ? pf(o, c) : xf(o, r.what, c));
}, Ff = (r) => {
  const { selection: l, corner: o } = U.get();
  !l || o === null || (He(r.id, (c) => {
    if (l.kind === "room") return Za(c, l.id, (h) => qa(h, yh(h.points, o)));
    const u = c.zones.find((h) => h.id === l.id);
    return u ? Is(c, u.id, { points: yh(u.points, o) }) : c;
  }), U.set({ corner: null }));
}, xc = (r, { kind: l, id: o }) => {
  const { corner: c } = U.get();
  if (ac(l)) {
    if (c !== null) return Ff(r);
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
}, _g = (r, { kind: l, id: o }, c) => {
  if (!ac(l)) return !1;
  if (l === "zone")
    He(r.id, (u) => Is(u, o, { points: u.zones.find((h) => h.id === o).points.map((h) => Me(h, c)) }));
  else if (l === "furniture")
    He(r.id, (u) => Os(u, o, Me(u.furniture.find((h) => h.id === o), c)));
  else if (l === "sensor")
    He(r.id, (u) => {
      const h = u.sensors.find((f) => f.id === o);
      return Us(u, o, Me(h, c));
    });
  else if (l === "room")
    He(r.id, (u) => ec(u, o, Ja(u, u.rooms.find((h) => h.id === o)), c));
  else return !1;
  return !0;
}, Bg = (r) => `${(r / 1e3).toFixed(2)} m`, Ya = ({ points: r, px: l, closed: o }) => /* @__PURE__ */ s.jsx(s.Fragment, { children: r.slice(0, o ? void 0 : -1).map((c, u) => {
  const h = r[(u + 1) % r.length], f = Ae(c, h);
  return f / l < 44 ? null : /* @__PURE__ */ s.jsx(Wi, { at: { x: (c.x + h.x) / 2, y: (c.y + h.y) / 2 - 10 * l }, px: l, size: 11, children: Bg(f) }, u);
}) }), Pg = ({ points: r, px: l, walls: o, chosen: c }) => /* @__PURE__ */ s.jsxs("g", { className: "handles", children: [
  r.map((u, h) => {
    const f = r[(h + 1) % r.length];
    return /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${u.x} ${u.y}L${f.x} ${f.y}`, className: "edge-hit", strokeWidth: fr * l, "data-hit": "outline", "data-part": "wall", "data-i": h }),
      Ae(u, f) / l > 40 && /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": h, className: "handle middle", children: [
        /* @__PURE__ */ s.jsx("circle", { cx: (u.x + f.x) / 2, cy: (u.y + f.y) / 2, r: fr * l, fill: "transparent" }),
        /* @__PURE__ */ s.jsx("circle", { cx: (u.x + f.x) / 2, cy: (u.y + f.y) / 2, r: 3.5 * l, strokeWidth: 1.5 * l })
      ] })
    ] }, h);
  }),
  r.map((u, h) => /* @__PURE__ */ s.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": h, className: `handle ${h === c ? "chosen" : ""}`, children: [
    /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: fr * l, fill: "transparent" }),
    /* @__PURE__ */ s.jsx("circle", { cx: u.x, cy: u.y, r: 5.5 * l, strokeWidth: 2 * l })
  ] }, h)),
  o && /* @__PURE__ */ s.jsx(Ya, { points: r, px: l, closed: !0 })
] }), zg = ({ floor: r, id: l, px: o }) => {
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
}, $g = ({ floor: r, id: l, px: o }) => {
  const c = r.sensors.find((u) => u.id === l);
  return c ? /* @__PURE__ */ s.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 ${14 * o}V${64 * o}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ s.jsxs("g", { "data-hit": "sensor", "data-id": l, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: fr * o, fill: "transparent" }),
      /* @__PURE__ */ s.jsx("circle", { cx: 0, cy: 64 * o, r: 5.5 * o, strokeWidth: 2 * o })
    ] })
  ] }) : null;
}, Tg = ({ tool: r, draft: l, hover: o, box: c, floor: u, px: h }) => {
  if (c) {
    const f = Zh(c.a, c.b);
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: vn(f), strokeWidth: 2 * h }),
      /* @__PURE__ */ s.jsx(Ya, { points: f, px: h, closed: !0 })
    ] });
  }
  if (r.kind === "draw" && r.shape === "corners") {
    const f = o ? [...l, o] : l;
    return /* @__PURE__ */ s.jsxs("g", { className: "draft quiet", children: [
      f.length > 1 && /* @__PURE__ */ s.jsx("path", { d: vn(f, !1), strokeWidth: 2 * h }),
      /* @__PURE__ */ s.jsx(Ya, { points: f, px: h, closed: !1 }),
      l.map((g, x) => /* @__PURE__ */ s.jsx("circle", { cx: g.x, cy: g.y, r: (x === 0 && l.length > 2 ? 8 : 4) * h, strokeWidth: 2 * h }, x))
    ] });
  }
  if (!o) return null;
  if (r.kind === "door") {
    const f = Ys(u.rooms, o);
    return f && f.distance < Ha * h ? /* @__PURE__ */ s.jsx("circle", { cx: f.point.x, cy: f.point.y, r: 9 * h, className: "ghost quiet", strokeWidth: 2 * h }) : null;
  }
  if (r.kind === "sensor") {
    const f = tf(u.rooms, o, Ha * h) ?? { ...o, rotation: 0 };
    return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${f.x} ${f.y}) rotate(${f.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ s.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: h }),
      /* @__PURE__ */ s.jsx("circle", { r: 7 * h, strokeWidth: 2 * h })
    ] });
  }
  if (r.kind === "furniture") {
    const { width: f, depth: g } = bf(r.typeId);
    return /* @__PURE__ */ s.jsx("rect", { x: o.x - f / 2, y: o.y - g / 2, width: f, height: g, className: "ghost quiet", strokeWidth: 2 * h });
  }
  return null;
}, Lg = ({ x: r, y: l }) => Ue.use((o) => o.cross && !o.busy) ? /* @__PURE__ */ s.jsxs("g", { className: "cross quiet", transform: `translate(${r} ${l})`, children: [
  /* @__PURE__ */ s.jsx("circle", { r: 16 }),
  /* @__PURE__ */ s.jsx("path", { d: "M-26 0H-5M5 0H26M0 -26V-5M0 5V26" })
] }) : null, Rg = ({ scale: r, height: l }) => {
  const o = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((c) => c * r >= 50) ?? 2e4;
  return /* @__PURE__ */ s.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${l - 16})`, children: [
    /* @__PURE__ */ s.jsx("path", { d: `M0 -5V0H${o * r}V-5` }),
    /* @__PURE__ */ s.jsx("text", { x: o * r / 2, y: -6, children: o < 1e3 ? `${o / 10} cm` : `${o / 1e3} m` })
  ] });
}, Wf = (r) => r.map((l) => `${l.x},${l.y}`).join(), Og = (r, l, o) => ({
  name: r.name,
  shape: Wf(r.points),
  doors: r.doors.map((c) => `${c.segment}/${c.position}/${c.width}`).sort().join(),
  area: r.areaId,
  delay: r.offDelay ?? o.offDelay,
  "sitting still": r.hold ?? o.hold,
  floor: l.id
}), Ig = (r, l, o) => {
  var c;
  return {
    name: r.name,
    shape: Wf(r.points),
    floor: l.id,
    ...r.type === "regular" ? { area: r.areaId, delay: r.offDelay ?? o.offDelay } : { sensors: ((c = r.sensorIds) == null ? void 0 : c.toSorted().join()) ?? null }
  };
}, Ug = (r, l, o) => ({
  place: `${r.x},${r.y}`,
  direction: r.rotation,
  floor: l.id,
  settings: JSON.stringify(Si.map((c) => r.settings[c] ?? o.settings[c] ?? null))
}), zh = (r) => {
  const l = r.floors.flatMap((o) => [
    // A floor without rooms or zones has no entities.
    ...o.rooms.length > 0 || o.zones.some((c) => c.type === "regular") ? [{ kind: "floor", id: o.id, name: o.name, aspects: { name: o.name } }] : [],
    ...o.rooms.map((c) => ({ kind: "room", id: c.id, name: c.name, aspects: Og(c, o, r.delays) })),
    ...o.zones.map((c) => ({ kind: c.type === "regular" ? "zone" : "exclusion", id: c.id, name: c.name, aspects: Ig(c, o, r.delays) })),
    ...o.sensors.map((c) => ({ kind: "sensor", id: c.id, name: null, aspects: Ug(c, o, r) }))
  ]);
  return new Map(l.map((o) => [`${o.kind}/${o.id}`, o]));
}, Hg = (r, l) => {
  const o = zh(r), c = zh(l), u = [];
  for (const [h, { kind: f, id: g, name: x, aspects: y }] of c) {
    const w = o.get(h), A = w ? Object.keys(y).filter((j) => y[j] !== w.aspects[j]) : [];
    (!w || A.length > 0) && u.push({ kind: f, id: g, name: x, what: w ? "change" : "add", how: A });
  }
  for (const [h, { kind: f, id: g, name: x }] of o)
    c.has(h) || u.push({ kind: f, id: g, name: x, what: "remove", how: [] });
  return u;
}, Nf = () => {
  const r = te.use((o) => o.plan), l = te.use((o) => o.applied);
  return X.useMemo(() => r && l && r !== l ? Hg(l, r) : [], [r, l]);
}, Vg = {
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
}, mn = ({ name: r }) => /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("path", { d: Vg[r] }) }), wn = ({ icon: r, label: l, onClick: o, active: c, disabled: u }) => /* @__PURE__ */ s.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": l, title: l, "aria-pressed": c, disabled: u, onClick: o, children: /* @__PURE__ */ s.jsx(mn, { name: r }) }), Gs = () => {
  const r = X.useRef(null);
  return X.useEffect(() => {
    r.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ s.jsxs("button", { ref: r, type: "button", className: "back", onClick: Hr, children: [
    /* @__PURE__ */ s.jsx(mn, { name: "back" }),
    "Back"
  ] });
}, gc = ({ label: r, value: l, onSave: o, autoFocus: c }) => {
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
}, Vt = ({ label: r, value: l, unit: o, onSave: c, min: u = -1 / 0, max: h = 1 / 0, step: f = 1, decimals: g = 0, disabled: x }) => {
  const y = String(Number(l.toFixed(g))), [w, A] = X.useState(y), [j, z] = X.useState(!1);
  X.useEffect(() => {
    A(y), z(!1);
  }, [y]);
  const F = X.useRef(!1), D = async (J) => {
    if (!F.current) {
      F.current = !0;
      try {
        await c(J);
      } catch {
        A(y);
      } finally {
        F.current = !1;
      }
    }
  }, W = () => {
    const J = Number(w.replace(",", "."));
    if (w.trim() === y) return z(!1);
    if (w.trim() === "" || !Number.isFinite(J) || J < u || J > h) return z(!0);
    z(!1), D(J);
  }, N = `Enter a number${u > -1 / 0 ? ` from ${u}` : ""}${h < 1 / 0 ? ` up to ${h}` : ""}`;
  return /* @__PURE__ */ s.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ s.jsx("span", { children: r }),
    /* @__PURE__ */ s.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ s.jsx(
        "input",
        {
          inputMode: "decimal",
          value: w,
          disabled: x,
          "aria-invalid": j,
          title: j ? N : void 0,
          onChange: (J) => A(J.target.value),
          onBlur: W,
          onKeyDown: (J) => {
            if (J.key === "Enter" && W(), J.key === "Escape" && (A(y), z(!1)), J.key === "ArrowUp" || J.key === "ArrowDown") {
              J.preventDefault();
              const he = Math.min(h, Math.max(u, l + (J.key === "ArrowUp" ? f : -f)));
              he !== l && D(he);
            }
          }
        }
      ),
      /* @__PURE__ */ s.jsx("small", { children: o })
    ] }),
    j && /* @__PURE__ */ s.jsx("em", { className: "problem", children: N })
  ] });
}, qs = ({ label: r, value: l, options: o, onChange: c, disabled: u }) => /* @__PURE__ */ s.jsxs("label", { className: "field", children: [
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
] }), Ni = ({ title: r, onClose: l, children: o, footer: c, wide: u }) => {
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
}, $h = ({ icon: r, label: l, children: o }) => {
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
}, Vs = (r) => Si.includes(r.key), Qa = (r, l) => ({ ...r.settings, ...l.settings }), Mf = (r, l) => {
  const { [l]: o, ...c } = r;
  return c;
}, Js = (r, l) => !l || of(l) || l.state === "unknown" ? null : r.control === "number" ? Number(l.state) : r.control === "select" ? l.state : l.state === "on", Vr = (r, l = "") => typeof r == "boolean" ? r ? "On" : "Off" : typeof r == "number" ? `${r} ${l}`.trim() : r.trim(), _f = (r, l, o) => {
  var h;
  const c = Js(r, l);
  if (c === null || c === o) return null;
  if (r.control === "select") return (h = l.options) != null && h.includes(String(o)) ? o : null;
  if (typeof o != "number" || typeof c != "number") return o;
  const u = Math.max(l.min ?? o, Math.min(l.max ?? o, o));
  return Math.abs(u - c) > (l.step ?? 1) / 2 ? u : null;
}, Bf = (r, l, o, c) => {
  const u = Qa(r, l);
  return o.settings.filter(Vs).flatMap((h) => {
    const f = c[o.entities[h.key]], g = u[h.key];
    if (g === void 0) return [];
    const x = Js(h, f), y = x === null ? g : _f(h, f, g);
    return y === null ? [] : [{ key: h.key, label: h.label, from: x, to: y, unit: f == null ? void 0 : f.unit }];
  });
}, pr = () => U.set({ dialog: null }), Yg = { add: "New", change: "Change", remove: "Remove" }, Qg = { floor: "Floor", room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, Xg = ({ id: r }) => {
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
    o.map(Jp).join(", "),
    "."
  ] });
}, Kg = ({ change: r }) => {
  var g;
  const l = de.use((x) => {
    var y, w;
    return r.kind === "sensor" ? (w = (y = x.sensors) == null ? void 0 : y.find((A) => A.id === r.id)) == null ? void 0 : w.name : void 0;
  }), o = te.use((x) => x.plan), c = de.use((x) => x), u = r.kind === "sensor" && r.what !== "remove" && o.floors.flatMap((x) => x.sensors).find((x) => x.id === r.id), h = (g = c.sensors) == null ? void 0 : g.find((x) => x.id === r.id), f = r.kind === "floor" || r.kind === "room" || r.kind === "zone";
  return /* @__PURE__ */ s.jsxs("li", { children: [
    /* @__PURE__ */ s.jsx("strong", { children: Yg[r.what] }),
    /* @__PURE__ */ s.jsxs("span", { children: [
      Qg[r.kind],
      " ",
      r.name ?? l ?? "that is not in Home Assistant",
      r.how.length > 0 && /* @__PURE__ */ s.jsx("small", { children: r.how.join(", ") }),
      u && h && Bf(o, u, h, c.states).map((x) => /* @__PURE__ */ s.jsxs("small", { children: [
        x.label,
        ": ",
        x.from === null ? "" : `${Vr(x.from, x.unit)} → `,
        Vr(x.to, x.unit),
        x.from === null && ", once it is back online"
      ] }, x.key)),
      r.what === "remove" && f && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ s.jsx(Xg, { id: r.id })
      ] })
    ] })
  ] });
}, Zg = () => {
  const [r, l] = X.useState(!1), [o, c] = X.useState(null), u = Nf(), h = async () => {
    l(!0), c(null);
    try {
      await wx(), pr(), at("Applied. Home Assistant uses this plan now.");
    } catch (f) {
      c(f.message);
    }
    l(!1);
  };
  return /* @__PURE__ */ s.jsxs(
    Ni,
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
        /* @__PURE__ */ s.jsx("ul", { className: "changes", children: u.map((f) => /* @__PURE__ */ s.jsx(Kg, { change: f }, `${f.kind}/${f.id}`)) })
      ]
    }
  );
}, Gg = () => {
  const [r, l] = X.useState(""), o = X.useMemo(() => dc.filter((c) => c.label.toLowerCase().includes(r.trim().toLowerCase())), [r]);
  return /* @__PURE__ */ s.jsxs(Ni, { title: "Add furniture", onClose: pr, wide: !0, children: [
    /* @__PURE__ */ s.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: r, onChange: (c) => l(c.target.value) }),
    Yx.map((c) => {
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
              /* @__PURE__ */ s.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: Ef(h.id) }),
              h.label
            ]
          },
          h.id
        )) })
      ] }, c.id);
    }),
    o.length === 0 && /* @__PURE__ */ s.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, qg = () => {
  const r = te.use((o) => o.plan);
  if (!r) return null;
  const l = (o, c) => Xn((u) => {
    const h = [...u.floors], [f] = h.splice(o, 1);
    return h.splice(o + c, 0, f), { ...u, floors: h };
  });
  return /* @__PURE__ */ s.jsx(
    Ni,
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
            Sx(o, `Floor ${r.floors.length + 1}`), uc(o);
          },
          children: "Add a floor"
        }
      ),
      children: r.floors.map((o, c) => /* @__PURE__ */ s.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ s.jsx(gc, { label: `${o.rooms.length} rooms, ${o.sensors.length} sensors`, value: o.name, onSave: (u) => He(o.id, (h) => ({ ...h, name: u })) }),
        /* @__PURE__ */ s.jsx(wn, { icon: "up", label: `Move ${o.name} up`, disabled: c === 0, onClick: () => l(c, -1) }),
        /* @__PURE__ */ s.jsx(wn, { icon: "down", label: `Move ${o.name} down`, disabled: c === r.floors.length - 1, onClick: () => l(c, 1) }),
        /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: r.floors.length === 1,
            onClick: () => {
              Xn((u) => ({ ...u, floors: u.floors.filter((h) => h.id !== o.id) })), Cn("layout"), at(`Removed ${o.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, o.id))
    }
  );
}, Th = () => {
  var r;
  return new Set((r = te.get().plan) == null ? void 0 : r.floors.flatMap((l) => l.sensors.map((o) => o.id)));
}, Lh = (r) => {
  const { sensors: l, states: o } = de.get(), c = l == null ? void 0 : l.find((h) => h.id === r.id), u = (c ? Bf(te.get().plan, r, c, o) : []).filter((h) => h.from !== null);
  return u.length > 0 ? { ...r, settings: Object.fromEntries(u.map((h) => [h.key, h.from])) } : r;
}, Jg = (r, { offDelay: l }) => {
  const o = (c) => c.offDelay === l ? { ...c, offDelay: null } : c;
  return { ...r, rooms: r.rooms.map(o), zones: r.zones.map(o) };
}, em = ({ floor: r }) => {
  const [l, o] = X.useState(null), [c, u] = X.useState(null), [h, f] = X.useState(/* @__PURE__ */ new Set()), [g] = X.useState(Th);
  X.useEffect(() => {
    kt.importable().then(
      (D) => {
        o(D), f(new Set(D.filter((W) => !W.floor.sensors.some((N) => g.has(N.id))).map((W) => W.floor.id)));
      },
      (D) => u(D.message)
    );
  }, []);
  const [x, y] = X.useState(!1), w = te.use((D) => Object.keys(D.plan.settings).length > 0), A = (l == null ? void 0 : l.filter((D) => h.has(D.floor.id))) ?? [], j = A.some((D) => D.floor.sensors.some((W) => !g.has(W.id) && Lh(W) !== W)), z = () => {
    const { delays: D } = te.get().plan, W = A.map((N) => ({ ...Jg(N.floor, D), sensors: x ? N.floor.sensors : N.floor.sensors.map(Lh) }));
    He(r.id, (N) => hx(N, W, Th())), Cn("layout"), U.set({ dialog: null, fit: U.get().fit + 1 }), at(A.length > 1 ? "Imported. Click a room, then drag it into place: walls and doors line up by themselves." : "Imported.");
  }, F = (D) => {
    const [W] = D.floor.sensors;
    if (D.problem === "ceiling") return "Without its sensor: Presence Pro cannot use sensors on the ceiling";
    if (!W) return "Without a sensor";
    if (g.has(W.id)) return "Its sensor is already on the plan, so only the room is copied";
    const N = A.find((he) => {
      var ee;
      return ((ee = he.floor.sensors[0]) == null ? void 0 : ee.id) === W.id;
    });
    if (N && N !== D) return `Its sensor goes to ${N.floor.name}, so only the room is copied`;
    if (D.problem === "offline") return `Its sensor is offline, so its zones cannot be copied now${w ? ", and it gets your settings for all sensors when it is back" : ""}`;
    const J = D.floor.zones.length;
    return `With its sensor and ${J} zone${J === 1 ? "" : "s"}`;
  };
  return /* @__PURE__ */ s.jsxs(
    Ni,
    {
      title: "Import from Zone Configurator",
      onClose: pr,
      footer: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", disabled: A.length === 0, onClick: z, children: [
        "Import ",
        A.length,
        " room",
        A.length === 1 ? "" : "s"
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
          $t,
          {
            label: D.floor.name,
            hint: F(D),
            checked: h.has(D.floor.id),
            onChange: (W) => f((N) => new Set(W ? [...N, D.floor.id] : [...N].filter((J) => J !== D.floor.id)))
          },
          D.floor.id
        )),
        j && /* @__PURE__ */ s.jsx($t, { label: "Use your settings for all sensors", hint: "Otherwise these sensors keep the ones they have, as their own.", checked: x, onChange: y }),
        l && l.length > 1 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room." })
      ]
    }
  );
}, Pf = 3, zf = (r = null) => {
  Cn("sensors"), mr({ kind: "calibrate", sensorId: r });
}, $f = (r) => r ? Wt("sensor", r) : Zs();
let Rh = !1;
U.subscribe(() => {
  const r = U.get().tool.kind === "calibrate";
  Rh && !r && Ue.set(mf), Rh = r;
});
const tm = async (r, l, o) => {
  const c = Ci(r, o);
  if (!c.some((h) => fc(r, h, l, Ei)))
    return at(`${o ? "The sensor" : "No sensor"} can${o ? "not" : ""} see you well there: it is too close, too far, behind a wall or at the edge of the view. Choose another place.`, !0);
  const u = await xg(r, l, c);
  u === "ok" && Ue.set({ picked: null }), u === "moved" && at("You moved, or someone else did. Stand still and try again.", !0), u === "nobody" && at(`${o ? "This sensor did not see" : "No sensor that can see this place saw"} exactly one person. Are you alone, and is this the right place? Otherwise choose another.`, !0);
}, Tf = (r, l) => {
  const o = Ue.use((c) => c.spots);
  return X.useMemo(
    () => new Map(
      Fi(r, l).flatMap((c) => {
        const u = ig(r, c, o);
        return u ? [[c.id, u]] : [];
      })
    ),
    [r, l, o]
  );
}, nm = (r, l, o) => {
  const c = new Map([...l].filter(([, u]) => u.sure));
  He(r.id, (u) => [...c].reduce((h, [f, { x: g, y: x, rotation: y }]) => Us(h, f, { x: g, y: x, rotation: y }), u)), $f(o), at(`Calibrated ${c.size} sensor${c.size === 1 ? "" : "s"}. Walk around to check, then press Apply.`);
}, rm = (r) => {
  const [l, o, c] = r.points, u = an(r.points), h = r.points.length === 4 ? [Ae(l, o), Ae(o, c)] : [u.maxX - u.minX, u.maxY - u.minY];
  return `${r.name} ${h.map((f) => (f / 1e3).toFixed(2)).join(" × ")} m`;
}, sm = ({ floor: r, sensorId: l }) => {
  const { spots: o, busy: c, cross: u, checked: h, skipped: f } = Ue.use((ee) => ee), { next: g, sensors: x } = Cf(r, l), y = Tf(r, l), w = Fi(r, l), A = de.use((ee) => ee.sensors), j = w.length === 0;
  X.useEffect(() => {
    j && Zs();
  }, [j]);
  const z = /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => $f(l), children: "Cancel" });
  if (!h) {
    const ee = l && !j ? Jh(r, w[0]) : null;
    return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        "Are the rooms the right size? ",
        (ee ? [ee] : r.rooms).map(rm).join(", "),
        ". Everything is measured from the walls you drew."
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => Ue.set({ checked: !0 }), children: "Yes, start" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ee ? (Cn("layout"), Wt("room", ee.id)) : Cn("layout"), children: "Change the size" }),
      z
    ] });
  }
  const F = (ee) => {
    var H;
    return ((H = A == null ? void 0 : A.find((le) => le.id === ee.id)) == null ? void 0 : H.name) ?? "an unknown sensor";
  }, D = x.filter((ee) => o.filter((H) => H.seen[ee.id]).length < Pf).map(F), W = w.filter((ee) => !x.includes(ee)).map(F), N = x.length === 0 ? "Waiting for the sensor to come back online." : c ? "Stand still…" : u ? "Move and zoom the map until the cross is exactly where you stand." : g ? `Stand ${g.name}.` : D.length === 0 ? "That is enough." : `No other doorway or free corner helps. Still ${o.length > 0 ? "few spots" : "no spots"} for ${D.join(", ")}: stand anywhere in view and choose Another place.`, J = [...y.values()].map(vf).find(Boolean), he = x.length > 0 && (u || g !== null);
  return /* @__PURE__ */ s.jsxs("div", { className: "tool-hint calibrating", role: "status", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      N,
      W.length > 0 && x.length > 0 && ` Without ${W.join(", ")}, which does not answer now.`
    ] }),
    J && !c && /* @__PURE__ */ s.jsx("span", { className: "problem", children: J }),
    he && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c !== null, onClick: () => void tm(r, u ? Fg() : g.at, l), children: "I'm standing here" }),
    he && !u && g && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Ue.set({ picked: null, skipped: [...f, g.id] }), children: "Skip" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c !== null, onClick: () => Ue.set({ cross: !u, picked: null }), children: u ? "Suggest a place" : "Another place" }),
    o.length > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: he ? "" : "primary", disabled: c !== null || ![...y.values()].some((ee) => ee.sure), onClick: () => nm(r, y, l), children: [
      "Use ",
      o.length,
      " spot",
      o.length === 1 ? "" : "s"
    ] }),
    z
  ] });
}, lm = ({ floor: r, sensorId: l }) => {
  const o = Ue.use((g) => g.spots), c = Ue.use((g) => g.busy !== null), u = de.use((g) => g.sensors), h = de.use((g) => r.sensors.filter((x) => {
    var y;
    return !Kn(g, (y = g.sensors) == null ? void 0 : y.find((w) => w.id === x.id));
  }).map((x) => x.id).join()), f = Tf(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: l ? "Calibrate position" : "Calibrate all positions" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "Finds out how ",
      l ? "this sensor really hangs" : "the sensors really hang",
      ". Take your phone with you and go to the places it names. Press the button when you are there, and stand still for 5 seconds. Nobody else should walk around."
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Would you rather stand somewhere else? Tap another dashed circle, or skip the place. Three or four places per sensor are enough." }),
    /* @__PURE__ */ s.jsx(Ft, { title: l ? "Sensor" : "Sensors on this floor", children: Fi(r, l).map((g) => {
      var j;
      const x = f.get(g.id), y = x && Math.hypot(x.x - g.x, x.y - g.y) / 10, w = x && Math.abs((x.rotation - g.rotation + 540) % 360 - 180), A = x && vf(x);
      return /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
        /* @__PURE__ */ s.jsx("span", { className: `dot ${x && x.spots >= Pf ? "on" : ""}` }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          ((j = u == null ? void 0 : u.find((z) => z.id === g.id)) == null ? void 0 : j.name) ?? "Unknown sensor",
          /* @__PURE__ */ s.jsx("small", { children: h.split(",").includes(g.id) ? x ? x.sure ? `${x.spots} spot${x.spots === 1 ? "" : "s"}: turns ${w.toFixed(0)}°, moves ${y.toFixed(0)} cm` : "One spot does not fit how it is drawn. Add another to be sure." : "No spots yet" : "Offline" }),
          A && /* @__PURE__ */ s.jsx("small", { className: "problem", children: A })
        ] })
      ] }, g.id);
    }) }),
    o.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "row", children: /* @__PURE__ */ s.jsx("button", { type: "button", disabled: c, onClick: pc, children: "Remove the last spot" }) })
  ] });
}, Ma = (r, l = !1) => new Date(r).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: l ? "2-digit" : void 0 }), im = Array.from({ length: 7 }, (r, l) => l / 6), om = ({ floor: r }) => {
  const { open: l, loading: o, error: c, hours: u, start: h, end: f, occupancy: g, at: x, playing: y, speed: w } = Te.use((H) => H), A = de.use((H) => H.entities), j = X.useRef(null), z = X.useMemo(() => {
    const H = r.zones.filter((ye) => ye.type === "regular").map((ye) => {
      var ie;
      return { zone: ye, room: (ie = Qs(r, ye)) == null ? void 0 : ie.id };
    });
    return [
      ...r.rooms.flatMap((ye) => [{ item: ye, isZone: !1 }, ...H.filter((ie) => ie.room === ye.id).map(({ zone: ie }) => ({ item: ie, isZone: !0 }))]),
      ...H.filter((ye) => !ye.room).map(({ zone: ye }) => ({ item: ye, isZone: !0 }))
    ].map(({ item: ye, isZone: ie }) => ({
      key: ye.id,
      label: ye.name,
      zone: ie,
      spans: uf(g[A[`${ye.id}-occupancy`]], f)
    }));
  }, [r, A, g, f]);
  if (!l) return null;
  const F = f - h, D = (H) => `${(H - h) / F * 100}%`, W = (H) => {
    const le = H.currentTarget.getBoundingClientRect();
    return { time: h + (H.clientX - le.left) / le.width * F, perPixel: F / le.width };
  }, N = (H) => {
    var Ve;
    const { time: le, perPixel: ye } = W(H);
    j.current = H.clientX;
    const ie = [...H.currentTarget.querySelectorAll(".history-row")].findIndex((Ye) => Ye.contains(H.target)), tt = ([Ye, Ke]) => Math.max(Ye - le, le - Ke, 0), [nt] = [...((Ve = z[ie]) == null ? void 0 : Ve.spans) ?? []].sort((Ye, Ke) => tt(Ye) - tt(Ke));
    if (nt && tt(nt) <= 8 * ye) return Ir(Math.min(Math.max(le, nt[0] + 200), Math.max(nt[0] + 200, nt[1] - 200)));
    Ir(le);
  }, J = (H) => {
    H.buttons === 0 && (j.current = null), !(j.current === null || Math.abs(H.clientX - j.current) < 4) && (j.current = -1 / 0, Ir(W(H).time));
  }, he = (H) => {
    const le = ba(H);
    le !== null && Ir(le);
  }, ee = (H) => {
    const le = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    H.key in le && (H.preventDefault(), H.stopPropagation(), Ir((x ?? f) + le[H.key]));
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ s.jsx(wn, { icon: "previous", label: "Previous detection", onClick: () => he(-1), disabled: ba(-1) === null }),
      /* @__PURE__ */ s.jsx(wn, { icon: y ? "pause" : "play", label: y ? "Pause" : "Play", onClick: () => Te.set({ playing: !y }), disabled: x === null }),
      /* @__PURE__ */ s.jsx(wn, { icon: "next", label: "Next detection", onClick: () => he(1), disabled: ba(1) === null }),
      /* @__PURE__ */ s.jsx("select", { "aria-label": "Playback speed", value: w, onChange: (H) => Te.set({ speed: Number(H.target.value) }), children: [1, 5, 20].map((H) => /* @__PURE__ */ s.jsxs("option", { value: H, children: [
        H,
        "×"
      ] }, H)) }),
      /* @__PURE__ */ s.jsx("strong", { className: "time", children: x === null ? "Click a detection" : `${new Date(x).toLocaleDateString(void 0, { weekday: "short" })} ${Ma(x, !0)}` }),
      /* @__PURE__ */ s.jsx("span", { className: "hint", role: "status", children: c ?? (o ? "Loading…" : "") }),
      /* @__PURE__ */ s.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ s.jsxs("select", { "aria-label": "Period", value: u, onChange: (H) => void Oa(r, Number(H.target.value)), children: [
        /* @__PURE__ */ s.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ s.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void Oa(r, u), children: "Refresh" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Di, children: "Back to live" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ s.jsx("div", { className: "history-labels", children: z.map((H) => /* @__PURE__ */ s.jsx("span", { className: H.zone ? "" : "strong", children: H.label }, H.key)) }),
      /* @__PURE__ */ s.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: N,
          onPointerMove: J,
          onKeyDown: ee,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": h,
          "aria-valuemax": f,
          "aria-valuenow": x ?? f,
          "aria-valuetext": x === null ? "Live" : Ma(x, !0),
          children: [
            z.map((H) => /* @__PURE__ */ s.jsx("div", { className: "history-row", children: H.spans.map(([le, ye]) => /* @__PURE__ */ s.jsx("i", { style: { left: D(Math.max(le, h)), width: `${(ye - Math.max(le, h)) / F * 100}%`, background: "var(--accent)", opacity: H.zone ? 0.6 : 1 } }, le)) }, H.key)),
            x !== null && /* @__PURE__ */ s.jsx("b", { className: "history-cursor", style: { left: D(x) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ s.jsx("span", {}),
      /* @__PURE__ */ s.jsx("div", { children: im.map((H) => /* @__PURE__ */ s.jsx("span", { style: { left: `${H * 100}%` }, children: Ma(h + H * F) }, H)) })
    ] })
  ] });
}, Oh = Qr({ areas: [] }), _a = "", Lf = "Someone who is seen walking away does not have to wait for this.", Rf = "Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off.", Of = ({ item: r, onChange: l }) => {
  const o = Oh.use((h) => h.areas), c = te.use((h) => h.plan.delays);
  X.useEffect(() => {
    kt.areas().then((h) => Oh.set({ areas: [...h].sort((f, g) => f.name.localeCompare(g.name)) }), () => {
    });
  }, []);
  const u = r.areaId !== null && o.length > 0 && !o.some((h) => h.area_id === r.areaId);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      qs,
      {
        label: "Area in Home Assistant",
        value: r.areaId ?? _a,
        options: [
          { value: _a, label: "Not set here" },
          ...o.map((h) => ({ value: h.area_id, label: h.name })),
          ...u || o.length === 0 ? r.areaId ? [{ value: r.areaId, label: u ? "Removed area" : r.areaId }] : [] : []
        ],
        onChange: (h) => l({ areaId: h === _a ? null : h })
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
      /* @__PURE__ */ s.jsx(Vt, { label: "Stays occupied after losing someone", value: r.offDelay, unit: "s", min: 0, max: xi, onSave: (h) => l({ offDelay: h }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Lf })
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
      /* @__PURE__ */ s.jsx(Vt, { label: "Stays occupied for someone who sits still", value: r.hold, unit: "min", min: 0, max: gi, onSave: (h) => l({ hold: h }) }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: Rf })
    ] })
  ] });
}, If = ({ id: r }) => {
  const l = de.use((u) => u.entities[`${r}-occupancy`]), o = de.use((u) => u.entities[`${r}-people`]), c = Zr(r);
  return l ? /* @__PURE__ */ s.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ s.jsx("span", { className: `dot ${c ? "on" : ""}` }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("code", { children: l }),
      o && /* @__PURE__ */ s.jsx("code", { children: o })
    ] })
  ] }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, mc = ({ floor: r, selection: l, label: o }) => /* @__PURE__ */ s.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      U.set({ corner: null }), xc(r, l);
    },
    children: o
  }
), Uf = ({ floor: r, count: l }) => U.use((c) => c.corner) === null ? null : /* @__PURE__ */ s.jsx("button", { type: "button", disabled: l <= 3, title: l <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => Ff(r), children: "Remove this corner" }), am = ({ floor: r, room: l }) => {
  const o = (c) => He(r.id, (u) => Za(u, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Gs, {}),
    /* @__PURE__ */ s.jsx(gc, { label: "Room name", value: l.name, onSave: (c) => o((u) => ({ ...u, name: c })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      (Math.abs(kn(l.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ s.jsx(If, { id: l.id }),
    /* @__PURE__ */ s.jsx(Of, { item: l, onChange: (c) => o((u) => ({ ...u, ...c })) }),
    /* @__PURE__ */ s.jsx(qs, { label: "Floor", value: l.material, options: Sf.map((c) => ({ value: c.id, label: c.label })), onChange: (c) => o((u) => ({ ...u, material: c })) }),
    /* @__PURE__ */ s.jsx(Ft, { title: "Wall lengths", children: /* @__PURE__ */ s.jsx("div", { className: "grid-2", children: l.points.map((c, u) => /* @__PURE__ */ s.jsx(
      Vt,
      {
        label: `Wall ${u + 1}`,
        value: Ae(c, l.points[(u + 1) % l.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (h) => o((f) => qa(f, dx(f.points, u, h * 10)))
      },
      `${l.id}${u}`
    )) }) }),
    /* @__PURE__ */ s.jsx(Uf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => He(r.id, (c) => fx(c, l.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ s.jsx(mc, { floor: r, selection: { kind: "room", id: l.id }, label: "Remove room" })
    ] })
  ] });
}, cm = ({ floor: r, door: l, room: o }) => {
  const c = (f) => He(r.id, (g) => cx(g, l.id, f)), { length: u } = Jt(o, l.segment), h = l.style === "single" || l.style === "double";
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Gs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      "In ",
      o.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ s.jsx(
      qs,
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
    /* @__PURE__ */ s.jsx(Vt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(u / 10)), onSave: (f) => c({ width: f * 10, position: Ga(l.position, f * 10, u) }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      h && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ swing: l.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (l.style === "single" || l.style === "sliding") && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c({ hinge: l.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ s.jsx(mc, { floor: r, selection: { kind: "door", id: l.id }, label: "Remove door" })
  ] });
}, um = ({ floor: r, item: l }) => {
  const o = (c) => He(r.id, (u) => Os(u, l.id, c));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Gs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: Vx(l.typeId) }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx(Vt, { label: "Width", value: l.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ width: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Vt, { label: "Depth", value: l.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ depth: c * 10 }) }),
      /* @__PURE__ */ s.jsx(Vt, { label: "Turned", value: l.rotation, unit: "°", min: -360, max: 360, onSave: (c) => o({ rotation: c }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => o({ mirrored: !l.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => gf(r, l.id), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ s.jsx(mc, { floor: r, selection: { kind: "furniture", id: l.id }, label: "Remove" })
  ] });
}, dm = ({ floor: r }) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
  /* @__PURE__ */ s.jsx("h2", { children: "Layout" }),
  /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and click one to change it. Doors matter: they tell how people can leave a room. Sensors have their own tab." }),
  r.rooms.length > 0 && /* @__PURE__ */ s.jsx(Ft, { title: "Rooms", children: r.rooms.map((l) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Wt("room", l.id), children: [
    /* @__PURE__ */ s.jsx("span", { children: l.name }),
    /* @__PURE__ */ s.jsxs("small", { children: [
      (Math.abs(kn(l.points)) / 1e6).toFixed(1),
      " m²"
    ] })
  ] }, l.id)) })
] }), hm = ({ floor: r }) => {
  const l = U.use((h) => h.selection), o = (l == null ? void 0 : l.kind) === "room" && r.rooms.find((h) => h.id === l.id);
  if (o) return /* @__PURE__ */ s.jsx(am, { floor: r, room: o });
  const c = (l == null ? void 0 : l.kind) === "door" && r.rooms.find((h) => h.doors.some((f) => f.id === l.id));
  if (c) return /* @__PURE__ */ s.jsx(cm, { floor: r, room: c, door: c.doors.find((h) => h.id === l.id) });
  const u = (l == null ? void 0 : l.kind) === "furniture" && r.furniture.find((h) => h.id === l.id);
  return u ? /* @__PURE__ */ s.jsx(um, { floor: r, item: u }) : /* @__PURE__ */ s.jsx(dm, { floor: r });
}, yc = ({ setting: r, entity: l, value: o, disabled: c, onSave: u }) => {
  switch (r.control) {
    case "number":
      return /* @__PURE__ */ s.jsx(
        Vt,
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
        qs,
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
}, fm = ({ info: r, setting: l, offline: o }) => {
  const c = Wx(r.entities[l.key]), u = X.useRef(!1), h = async (g) => {
    try {
      await kt.changeSetting(r, l, g);
    } catch (x) {
      throw at(`${l.label}: ${x.message}`, !0), x;
    }
  }, f = (g) => {
    u.current || (u.current = !0, h(g).catch(() => {
    }).finally(() => u.current = !1));
  };
  return /* @__PURE__ */ s.jsx(yc, { setting: l, entity: c, value: Js(l, c), disabled: o, onSave: l.control === "number" ? h : f });
}, pm = ({ info: r, sensor: l, pose: o }) => {
  const { plan: c, applied: u } = te.use((y) => y);
  if (!de.use((y) => !Kn(y, r) && La(y.states, r).length)) return null;
  const f = Qa(c, l), g = u == null ? void 0 : u.floors.flatMap((y) => y.sensors).find((y) => y.id === l.id), x = { ...g && Qa(u, g), ...f };
  return La(de.get().states, r).map(({ setting: y, value: w, why: A }) => {
    const j = () => {
      if (!Vs(y) || x[y.key] === void 0)
        return void kt.changeSetting(r, y, w).catch((z) => at(`${y.label}: ${z.message}`, !0));
      o({ settings: { ...l.settings, [y.key]: w } }), at("Press Apply to change it on the sensor.");
    };
    return /* @__PURE__ */ s.jsxs("div", { className: "warning", children: [
      /* @__PURE__ */ s.jsx("p", { children: A }),
      Vs(y) && f[y.key] === w ? /* @__PURE__ */ s.jsx("p", { children: "Press Apply to fix it." }) : /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: j, children: [
        "Set ",
        y.label,
        " to ",
        w
      ] })
    ] }, y.key);
  });
}, xm = ({ info: r, sensor: l, pose: o }) => {
  const c = te.use((f) => f.plan), u = de.use((f) => f.states), h = r.settings.filter(Vs);
  return h.length === 0 ? null : /* @__PURE__ */ s.jsxs(Ft, { title: "Tracking", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to give this sensor its own value. Counts after you press Apply." }),
    h.map((f) => {
      const { key: g } = f, x = u[r.entities[g]], y = Js(f, x), [w, A] = [l.settings[g], c.settings[g]], j = w ?? A, z = A ?? y, F = [
        A === void 0 ? w === void 0 ? `Stays as it is${y === null ? "" : `: ${Vr(y, x == null ? void 0 : x.unit)}`}` : "" : `All sensors: ${Vr(A, x == null ? void 0 : x.unit)}`,
        j !== void 0 && _f(f, x, j) !== null ? `Now on the sensor: ${Vr(y, x == null ? void 0 : x.unit)}` : ""
      ];
      return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
        /* @__PURE__ */ s.jsx(
          $t,
          {
            label: `Own ${f.label.toLowerCase()}`,
            hint: F.filter(Boolean).join(". "),
            checked: w !== void 0,
            disabled: w === void 0 && z === null,
            onChange: (D) => o({ settings: D ? { ...l.settings, [g]: z } : Mf(l.settings, g) })
          }
        ),
        w !== void 0 && /* @__PURE__ */ s.jsx(yc, { setting: f, entity: x, value: w, onSave: (D) => o({ settings: { ...l.settings, [g]: D } }) })
      ] }, g);
    })
  ] });
}, gm = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/, mm = ({ info: r }) => {
  const l = de.use((u) => Kn(u, r)), o = r.settings.filter((u) => !/^zone\d+OffDelay$/.test(u.key) && u.key !== "polygonZonesEnabled" && !Vs(u)).map((u) => gm.test(u.key) ? { ...u, group: "Not used by Presence Pro" } : u), c = [...new Set(o.map((u) => u.group))].sort((u, h) => Number(u.startsWith("Not")) - Number(h.startsWith("Not")));
  return /* @__PURE__ */ s.jsxs(Ft, { title: "Only on this sensor", children: [
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: l ? "The sensor is offline." : "Changes take effect right away." }),
    c.map((u, h) => /* @__PURE__ */ s.jsxs("details", { open: h === 0, children: [
      /* @__PURE__ */ s.jsx("summary", { children: u }),
      o.filter((f) => f.group === u).map((f) => /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(fm, { info: r, setting: f, offline: l }),
        f.description && f.control !== "switch" && /* @__PURE__ */ s.jsx("p", { className: "hint", children: f.description })
      ] }, f.key))
    ] }, u))
  ] });
}, ym = ({ floor: r, sensor: l }) => {
  const o = rc(l.id), c = de.use((h) => Kn(h, o)), u = (h) => He(r.id, (f) => Us(f, l.id, h));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Gs, {}),
    /* @__PURE__ */ s.jsx("h2", { children: (o == null ? void 0 : o.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      o ? [o.model, o.firmware && `firmware ${o.firmware}`, o.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      o && c && " Offline right now."
    ] }),
    o && af(o) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    o && /* @__PURE__ */ s.jsx(pm, { info: o, sensor: l, pose: u }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Position", children: [
      r.rooms.length > 0 ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: c, onClick: () => zf(l.id), children: "Calibrate position" }) : /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw its room in Layout first. Then you can calibrate its position here." }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Drag the sensor on the map, or type where it hangs." }),
      /* @__PURE__ */ s.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ s.jsx(Vt, { label: "Across", value: l.x / 10, unit: "cm", onSave: (h) => u({ x: h * 10 }) }),
        /* @__PURE__ */ s.jsx(Vt, { label: "Down", value: l.y / 10, unit: "cm", onSave: (h) => u({ y: h * 10 }) }),
        /* @__PURE__ */ s.jsx(Vt, { label: "Turned", value: l.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (h) => u({ rotation: h }) })
      ] })
    ] }),
    o && /* @__PURE__ */ s.jsx(xm, { info: o, sensor: l, pose: u }),
    o && /* @__PURE__ */ s.jsx(mm, { info: o }),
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
}, vc = () => {
  const r = te.use((c) => c.plan), l = de.use((c) => c.sensors), o = new Set(r == null ? void 0 : r.floors.flatMap((c) => c.sensors.map((u) => u.id)));
  return (l ?? []).filter((c) => !o.has(c.id));
}, Hf = ({ sensor: r }) => {
  const l = rc(r.id), o = te.use((u) => u.plan), c = de.use((u) => Kn(u, l) ? "Offline" : La(u.states, l).length > 0 ? "Check its settings" : "Online");
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => cc("sensor", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: bi(o, r.id) } }),
      (l == null ? void 0 : l.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ s.jsx("small", { className: c === "Online" ? "" : "problem", children: c })
  ] });
}, vm = (r) => {
  const l = (o) => r.filter((c) => c === o).length;
  return r.toSorted((o, c) => l(c) - l(o))[0];
}, wm = ({ name: r }) => {
  var z;
  const l = te.use((F) => F.plan), { sensors: o, states: c } = de.use((F) => F), u = l.floors.flatMap((F) => F.sensors).flatMap((F) => {
    const D = o == null ? void 0 : o.find((N) => N.id === F.id), W = D == null ? void 0 : D.settings.find((N) => N.key === r);
    return D && W ? [{ placed: F, setting: W, name: D.name, entity: c[D.entities[r]] }] : [];
  });
  if (u.length === 0) return null;
  const { setting: h } = u[0], f = (z = u.find((F) => F.entity)) == null ? void 0 : z.entity, g = f && { ...f, options: f.options && [...new Set(u.flatMap((F) => {
    var D;
    return ((D = F.entity) == null ? void 0 : D.options) ?? [];
  }))] }, x = l.settings[r], y = u.map((F) => Js(F.setting, F.entity)).filter((F) => F !== null), w = vm(y), A = u.filter((F) => F.placed.settings[r] !== void 0).map((F) => F.name), j = x !== void 0 ? A.length > 0 ? `Except ${A.join(", ")}` : null : y.length > 0 ? `Now: ${[...new Set(y.map((F) => Vr(F, g == null ? void 0 : g.unit)))].join(", ")}` : "No sensor is online";
  return /* @__PURE__ */ s.jsxs("div", { className: "own", children: [
    /* @__PURE__ */ s.jsx(
      $t,
      {
        label: `Same ${h.label.toLowerCase()}`,
        hint: j,
        checked: x !== void 0,
        disabled: x === void 0 && w === void 0,
        onChange: (F) => Xn((D) => ({ ...D, settings: F ? { ...D.settings, [r]: w } : Mf(D.settings, r) }))
      }
    ),
    x !== void 0 && /* @__PURE__ */ s.jsx(yc, { setting: h, entity: g, value: x, onSave: (F) => Xn((D) => ({ ...D, settings: { ...D.settings, [r]: F } })) })
  ] });
}, Ih = ({ name: r, label: l, unit: o, max: c, help: u }) => {
  const h = te.use((g) => g.plan), f = h.floors.flatMap((g) => [...g.rooms, ...r === "offDelay" ? g.zones.filter((x) => x.type === "regular") : []]).filter((g) => g[r] !== null);
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(Vt, { label: l, value: h.delays[r], unit: o, min: 0, max: c, onSave: (g) => Xn((x) => ({ ...x, delays: { ...x.delays, [r]: g } })) }),
    /* @__PURE__ */ s.jsxs("p", { className: "hint", children: [
      f.length > 0 && `Except ${f.map((g) => g.name).join(", ")}. `,
      u
    ] })
  ] });
}, km = ({ floor: r }) => {
  const l = vc(), o = de.use((h) => {
    var f;
    return (f = h.sensors) == null ? void 0 : f.length;
  }), c = de.use((h) => h.online), u = te.use((h) => h.plan.floors.some((f) => f.sensors.length > 0));
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Sensors" }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: r.rooms.length > 0 ? "Put each sensor where it hangs, then calibrate to find out how it really hangs." : "Draw your rooms in Layout first. Then put each sensor where it hangs and calibrate it here." }),
    r.sensors.length > 0 && r.rooms.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !c, onClick: () => zf(), children: "Calibrate all positions" }),
    r.sensors.map((h) => /* @__PURE__ */ s.jsx(Hf, { sensor: h }, h.id)),
    (l.length > 0 || !o || !c) && /* @__PURE__ */ s.jsxs(Ft, { title: "Not on the plan yet", children: [
      l.map((h) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => mr({ kind: "sensor", sensorId: h.id }), children: [
        /* @__PURE__ */ s.jsx("span", { children: h.name }),
        /* @__PURE__ */ s.jsx("small", { children: Kn(de.get(), h) ? "Offline" : h.area ?? "Place" })
      ] }, h.id)),
      l.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: o === void 0 || !c ? "Looking for sensors…" : "No sensors with position tracking found in Home Assistant." })
    ] }),
    u && /* @__PURE__ */ s.jsxs(Ft, { title: "Settings for all sensors", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Turn one on to keep it the same on every sensor. A sensor can still get its own value: click it above. Counts after you press Apply." }),
      Si.map((h) => /* @__PURE__ */ s.jsx(wm, { name: h }, h))
    ] }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Delays for all rooms and zones", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: "A room or zone can still get its own, in Layout or Zones." }),
      /* @__PURE__ */ s.jsx(Ih, { name: "offDelay", label: "Stays occupied after losing someone", unit: "s", max: xi, help: Lf }),
      /* @__PURE__ */ s.jsx(Ih, { name: "hold", label: "Stays occupied for someone who sits still", unit: "min", max: gi, help: Rf })
    ] })
  ] });
}, jm = ({ floor: r }) => {
  const l = U.use((u) => u.selection), o = U.use((u) => u.tool);
  if (o.kind === "calibrate") return /* @__PURE__ */ s.jsx(lm, { floor: r, sensorId: o.sensorId });
  const c = (l == null ? void 0 : l.kind) === "sensor" && r.sensors.find((u) => u.id === l.id);
  return c ? /* @__PURE__ */ s.jsx(ym, { floor: r, sensor: c }, c.id) : /* @__PURE__ */ s.jsx(km, { floor: r });
}, wc = ({ id: r }) => {
  const l = Zr(r), o = Te.use((u) => u.states !== null);
  return de.use((u) => `${r}-occupancy` in u.entities) ? l === null ? /* @__PURE__ */ s.jsx("small", { children: "Unknown" }) : l === 0 ? /* @__PURE__ */ s.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ s.jsx("small", { className: "strong", children: o ? "Someone" : l === 1 ? "1 person" : `${l} people` }) : /* @__PURE__ */ s.jsx("small", { children: "Not applied" });
}, Vf = ({ zone: r }) => {
  const l = Zr(r.id), o = U.use((c) => {
    var u;
    return ((u = c.selection) == null ? void 0 : u.id) === r.id;
  });
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: `list-item ${o ? "selected" : ""}`, onClick: () => cc("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    /* @__PURE__ */ s.jsx(wc, { id: r.id })
  ] });
}, Cm = ({ room: r, zones: l }) => /* @__PURE__ */ s.jsxs("section", { children: [
  /* @__PURE__ */ s.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => cc("room", r.id), children: [
    /* @__PURE__ */ s.jsx("h3", { children: r.name }),
    /* @__PURE__ */ s.jsx(wc, { id: r.id })
  ] }),
  l.map((o) => /* @__PURE__ */ s.jsx(Vf, { zone: o }, o.id))
] }), Em = ({ floor: r }) => {
  const l = r.zones.filter((c) => c.type === "regular").map((c) => {
    var u;
    return { zone: c, room: (u = Qs(r, c)) == null ? void 0 : u.id };
  }), o = l.filter((c) => !c.room);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("header", { children: [
      /* @__PURE__ */ s.jsx("h2", { children: r.name }),
      r.rooms.length > 0 && /* @__PURE__ */ s.jsx(wc, { id: r.id })
    ] }),
    r.rooms.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    r.rooms.map((c) => /* @__PURE__ */ s.jsx(Cm, { room: c, zones: l.filter((u) => u.room === c.id).map((u) => u.zone) }, c.id)),
    o.length > 0 && /* @__PURE__ */ s.jsx(Ft, { title: "Not in a room", children: o.map(({ zone: c }) => /* @__PURE__ */ s.jsx(Vf, { zone: c }, c.id)) }),
    /* @__PURE__ */ s.jsxs(Ft, { title: "Sensors", children: [
      r.sensors.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Put a sensor on the plan in Sensors to see people here." }),
      r.sensors.map((c) => /* @__PURE__ */ s.jsx(Hf, { sensor: c }, c.id))
    ] })
  ] });
}, Sm = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, Am = ({ floor: r, zone: l }) => {
  const o = de.use((f) => f.sensors) ?? [], c = te.use((f) => f.plan), u = de.get().states, h = r.sensors.flatMap((f) => {
    const g = o.find((y) => y.id === f.id), x = g ? Math.round(ox(l.points, f, sc(u, g), g.fovDeg) * 100) : 0;
    return g && x > 0 ? [{ id: f.id, name: g.name, share: x }] : [];
  });
  return o.length === 0 ? null : /* @__PURE__ */ s.jsxs(Ft, { title: "Watched by", children: [
    h.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    h.sort((f, g) => g.share - f.share).map((f) => /* @__PURE__ */ s.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: bi(c, f.id) } }),
      /* @__PURE__ */ s.jsx("span", { children: f.name }),
      /* @__PURE__ */ s.jsxs("small", { children: [
        "sees ",
        f.share,
        "%"
      ] })
    ] }, f.id))
  ] });
}, Dm = ({ floor: r, zone: l, edit: o }) => {
  const c = de.use((g) => g.sensors) ?? [], u = r.sensors.map((g) => g.id), h = l.sensorIds ?? u, f = (g, x) => {
    const y = x ? [...h, g] : h.filter((w) => w !== g);
    o({ sensorIds: u.every((w) => y.includes(w)) ? null : y });
  };
  return /* @__PURE__ */ s.jsx(Ft, { title: "Sensors that ignore this", children: r.sensors.map((g) => {
    var x;
    return /* @__PURE__ */ s.jsx($t, { label: ((x = c.find((y) => y.id === g.id)) == null ? void 0 : x.name) ?? "Unknown sensor", checked: h.includes(g.id), onChange: (y) => f(g.id, y) }, g.id);
  }) });
}, bm = ({ floor: r, zone: l, isNew: o }) => {
  const c = (h) => He(r.id, (f) => Is(f, l.id, h)), u = Qs(r, l);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Gs, {}),
    /* @__PURE__ */ s.jsx(gc, { label: "Zone name", value: l.name, autoFocus: o, onSave: (h) => c({ name: h }) }, l.id),
    /* @__PURE__ */ s.jsx(qs, { label: "Kind", value: l.type, options: Vh.map((h) => ({ value: h, label: tc(h) })), onChange: (h) => c({ type: h, sensorIds: null }) }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: Sm[l.type] }),
    l.type === "regular" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", children: u ? `Part of ${u.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ s.jsx(If, { id: l.id }),
      /* @__PURE__ */ s.jsx(Of, { item: l, onChange: c }),
      /* @__PURE__ */ s.jsx(Am, { floor: r, zone: l })
    ] }) : r.sensors.length > 0 && /* @__PURE__ */ s.jsx(Dm, { floor: r, zone: l, edit: c }),
    ax(l.points) && /* @__PURE__ */ s.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ s.jsx(Uf, { floor: r, count: l.points.length }),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          U.set({ corner: null }), xc(r, { kind: "zone", id: l.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, Fm = ({ zone: r }) => {
  const l = Zr(r.id);
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "list-item", onClick: () => Wt("zone", r.id), children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r.type === "regular" && /* @__PURE__ */ s.jsx("span", { className: `dot ${l ? "on" : ""}` }),
      r.name
    ] }),
    r.type === "exclusion" && /* @__PURE__ */ s.jsx("small", { children: "Exclusion" })
  ] });
}, Wm = (r) => {
  const l = new Map(r.zones.map((o) => {
    var c;
    return [o.id, (c = Qs(r, o)) == null ? void 0 : c.id];
  }));
  return [
    ...r.rooms.map((o) => ({ id: o.id, name: o.name, zones: r.zones.filter((c) => l.get(c.id) === o.id) })),
    { id: "", name: "Not in a room", zones: r.zones.filter((o) => !l.get(o.id)) }
  ].filter((o) => o.zones.length > 0);
}, Nm = ({ floor: r }) => {
  const l = U.use((c) => c.selection), o = (l == null ? void 0 : l.kind) === "zone" && r.zones.find((c) => c.id === l.id);
  return o ? /* @__PURE__ */ s.jsx(bm, { floor: r, zone: o, isNew: /^(Zone|Exclusion) \d+$/.test(o.name) && window.innerWidth > 760 }, o.id) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ s.jsx("p", { className: "hint", children: "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together." }),
    Wm(r).map((c) => /* @__PURE__ */ s.jsx(Ft, { title: c.name, children: c.zones.map((u) => /* @__PURE__ */ s.jsx(Fm, { zone: u }, u.id)) }, c.id))
  ] });
}, Mm = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "sensors", label: "Sensors" },
  { id: "zones", label: "Zones" }
], _m = () => {
  const r = URL.createObjectURL(new Blob([JSON.stringify(te.get().plan, null, 1)], { type: "application/json" })), l = document.createElement("a");
  l.href = r, l.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, l.click(), URL.revokeObjectURL(r);
}, Bm = async (r) => {
  try {
    const l = Yh(JSON.parse(await r.text()));
    if (l.floors.length === 0) throw new Error("it has no floors");
    Xn(() => l), uc(l.floors[0].id), Cn("layout"), at("Plan loaded. Undo brings the previous one back.");
  } catch (l) {
    at(`This file cannot be used: ${l.message}`, !0);
  }
}, Pm = ({ floor: r, onMenu: l }) => {
  const o = te.use((N) => N.plan), c = te.use((N) => N.save), u = te.use((N) => N.past.length > 0), h = te.use((N) => N.future.length > 0), { mode: f, coverage: g, furniture: x, snap: y, trails: w, raw: A, menuButton: j } = U.use((N) => N), z = Nf().length, F = U.use((N) => N.tool.kind === "calibrate"), D = Ue.use((N) => N.spots.length > 0 && !N.busy), W = X.useRef(null);
  return /* @__PURE__ */ s.jsxs("header", { className: "topbar", children: [
    j && /* @__PURE__ */ s.jsx(wn, { icon: "menu", label: "Home Assistant menu", onClick: l }),
    /* @__PURE__ */ s.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: r.id,
        onChange: (N) => {
          N.target.value === "edit" ? U.set({ dialog: "floors" }) : uc(N.target.value);
        },
        children: [
          o.floors.map((N) => /* @__PURE__ */ s.jsx("option", { value: N.id, children: N.name }, N.id)),
          /* @__PURE__ */ s.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ s.jsx("nav", { className: "modes", "aria-label": "Mode", children: Mm.map((N) => /* @__PURE__ */ s.jsx(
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
      /* @__PURE__ */ s.jsx(wn, { icon: "undo", label: F ? "Remove the last spot" : "Undo", onClick: F ? pc : lf, disabled: F ? !D : !u }),
      /* @__PURE__ */ s.jsx(wn, { icon: "redo", label: "Redo", onClick: $a, disabled: F || !h })
    ] }),
    z > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "primary", onClick: () => U.set({ dialog: "apply" }), children: [
      "Apply (",
      z,
      ")"
    ] }),
    /* @__PURE__ */ s.jsx($h, { icon: "view", label: "View", children: () => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx($t, { label: "What sensors can see", checked: g, onChange: (N) => U.set({ coverage: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Furniture", checked: x, onChange: (N) => U.set({ furniture: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: A, onChange: (N) => U.set({ raw: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: w, onChange: (N) => U.set({ trails: N }) }),
      /* @__PURE__ */ s.jsx($t, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: y, onChange: (N) => U.set({ snap: N }) })
    ] }) }),
    /* @__PURE__ */ s.jsx($h, { icon: "more", label: "More", children: (N) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (N(), U.set({ dialog: "import" })), children: "Import from Zone Configurator" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => (N(), _m()), children: "Save plan to a file" }),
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
            var ee;
            const he = (ee = J.target.files) == null ? void 0 : ee[0];
            J.target.value = "", N(), he && Bm(he);
          }
        }
      )
    ] }) })
  ] });
}, ln = ({ icon: r, label: l, tool: o, active: c }) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => c && o.kind !== "select" ? Zs() : mr(o), children: [
  /* @__PURE__ */ s.jsx(mn, { name: r }),
  /* @__PURE__ */ s.jsx("span", { children: l })
] }), zm = ({ floor: r }) => {
  const l = U.use((w) => w.mode), o = U.use((w) => w.tool), c = U.use((w) => w.trails), u = Te.use((w) => w.open), h = vc(), [f, g] = X.useState("box"), x = (w, A) => o.kind === "draw" && o.what === w && (!A || o.shape === A), y = (w) => {
    g(w), o.kind === "draw" && mr({ ...o, shape: w });
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    l === "live" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "tool", "aria-pressed": u, onClick: () => u ? Di() : void Oa(r), children: [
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
}, $m = 1500, Tm = 900, Lm = ({ floor: r, full: l }) => {
  const o = de.use((x) => x), c = X.useRef([]), u = lc(r.sensors, o).map((x) => x.at), h = u.length > 0 && u.every((x) => Ae(x, u[0]) < Tm), f = Date.now();
  c.current = h ? [...c.current.filter((x) => f - x.time < $m), ...u.map((x) => ({ p: x, time: f }))] : [];
  const g = () => {
    const x = c.current, y = (w) => Math.round(x.reduce((A, j) => A + j.p[w], 0) / x.length);
    U.set({ draft: [...U.get().draft, { x: y("x"), y: y("y") }] });
  };
  return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !h || l, title: h ? void 0 : u.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: g, children: "Add corner where I stand" });
}, Rm = ({ floor: r }) => {
  const l = U.use((f) => f.tool), o = U.use((f) => f.draft), c = vc();
  if (l.kind === "select") return null;
  if (l.kind === "calibrate") return /* @__PURE__ */ s.jsx(sm, { floor: r, sensorId: l.sensorId });
  const u = l.kind === "draw" ? l.what === "room" ? "room" : tc(l.what).toLowerCase() : "", h = {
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
      /* @__PURE__ */ s.jsx(Lm, { floor: r, full: o.length >= hr }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: o.length < 3, onClick: Va, children: "Finish" })
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Zs, children: "Cancel" })
  ] });
}, Om = () => {
  const r = te.use((c) => c.plan), l = U.use((c) => c.tool);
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
}, Im = () => {
  const r = de.use((h) => h.online), l = de.use((h) => h.error), o = de.use((h) => h.sensors !== null), { save: c, error: u } = te.use((h) => h);
  return c === "conflict" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ s.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void kx(), children: "Load that version" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void jx().catch((h) => at(h.message, !0)), children: "Keep mine" })
  ] }) : c === "failed" ? /* @__PURE__ */ s.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    u
  ] }) : o && !r ? /* @__PURE__ */ s.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : l ? /* @__PURE__ */ s.jsx("div", { className: "banner bad", role: "alert", children: l }) : null;
}, Um = () => {
  const r = U.use((l) => l.notice);
  return /* @__PURE__ */ s.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: r && /* @__PURE__ */ s.jsx("div", { className: `notice ${r.bad ? "bad" : ""}`, children: r.text }) });
}, Hm = ({ onMenu: r }) => {
  const l = te.use((z) => z.plan !== null), o = te.use((z) => z.error), c = de.use((z) => z.error), u = o ?? c, h = ff(), f = U.use((z) => z.mode), g = U.use((z) => z.dialog), x = U.use((z) => z.selection), [y, w] = X.useState(!0), A = Te.use((z) => z.open);
  X.useEffect(() => {
    x && w(!0);
  }, [x]), X.useEffect(() => {
    A && window.innerWidth <= 760 && w(!1);
  }, [A]);
  const j = U.use((z) => z.tool.kind === "calibrate");
  return X.useEffect(() => {
    window.innerWidth <= 760 && w(!j);
  }, [j]), !l || !h ? /* @__PURE__ */ s.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ s.jsx("p", { children: u ?? "Loading…" }),
    u && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => void wi(), children: "Try again" })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: `app mode-${f}`, children: [
    /* @__PURE__ */ s.jsx(Pm, { floor: h, onMenu: r }),
    /* @__PURE__ */ s.jsx(zm, { floor: h }),
    /* @__PURE__ */ s.jsxs("main", { children: [
      /* @__PURE__ */ s.jsx(Mg, {}),
      /* @__PURE__ */ s.jsx(Im, {}),
      /* @__PURE__ */ s.jsx(Rm, { floor: h }),
      /* @__PURE__ */ s.jsx(Om, {}),
      /* @__PURE__ */ s.jsx(Um, {})
    ] }),
    /* @__PURE__ */ s.jsxs("aside", { className: y ? "" : "closed", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": y, onClick: () => w(!y), children: y ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ s.jsxs("div", { className: "panel", children: [
        f === "live" && /* @__PURE__ */ s.jsx(Em, { floor: h }),
        f === "layout" && /* @__PURE__ */ s.jsx(hm, { floor: h }),
        f === "sensors" && /* @__PURE__ */ s.jsx(jm, { floor: h }),
        f === "zones" && /* @__PURE__ */ s.jsx(Nm, { floor: h })
      ] })
    ] }),
    f === "live" && /* @__PURE__ */ s.jsx(om, { floor: h }),
    g === "apply" && /* @__PURE__ */ s.jsx(Zg, {}),
    g === "furniture" && /* @__PURE__ */ s.jsx(Gg, {}),
    g === "floors" && /* @__PURE__ */ s.jsx(qg, {}),
    g === "import" && /* @__PURE__ */ s.jsx(em, { floor: h })
  ] });
}, Vm = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.own .field{position:relative}.own .field>span:first-child{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small,.entity small{display:block;color:var(--soft)}.entity small.problem,.list-item small.problem{color:var(--bad)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;min-width:0;flex:0 1 auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel header{display:flex;justify-content:space-between;align-items:baseline}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.person.waits .person-dot{fill:var(--surface);stroke:currentColor}.calibration .doorway{fill:none;stroke:var(--accent)}.calibration .spot{fill:var(--accent)}.calibration .spot-number{fill:var(--surface);font-weight:700}.calibration .target{fill:var(--accent);fill-opacity:.25;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}.cross{stroke:var(--accent);stroke-width:2;fill:none}.calibration .measuring{fill:none;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}@keyframes measuring{0%{opacity:.3}to{opacity:1}}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}main:has(>.calibrating){display:flex;flex-direction:column}main:has(>.calibrating) .canvas{flex:1;min-height:0;height:auto}.tool-hint.calibrating{position:static;transform:none;width:auto;max-width:none;border-width:1px 0 0;border-radius:0;box-shadow:none}main:has(>.calibrating) .notice-area{top:10px;bottom:auto}.calibrating>span{flex-basis:100%}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class Ym extends HTMLElement {
  constructor() {
    super(...arguments);
    Bs(this, "root", null);
    Bs(this, "started", !1);
    Bs(this, "isNarrow", !1);
    Bs(this, "sidebar");
  }
  set hass(o) {
    var c;
    qp(o), document.documentElement.dataset.theme = (c = o.themes) != null && c.darkMode ? "dark" : "light", this.sidebar = o.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, Fx());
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
    o.textContent = Vm, document.head.append(o), this.root = Gp.createRoot(this), this.root.render(/* @__PURE__ */ s.jsx(Hm, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var o;
    Ai(), nc(), (o = this.root) == null || o.unmount();
  }
}
customElements.define("presence-pro-panel", Ym);
window.addEventListener("pagehide", () => {
  Ai(), nc();
});
window.addEventListener("beforeunload", (r) => {
  Xs() && r.preventDefault();
});

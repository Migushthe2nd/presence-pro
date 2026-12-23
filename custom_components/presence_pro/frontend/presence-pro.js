var Xh = Object.defineProperty;
var Kh = (l, s, o) => s in l ? Xh(l, s, { enumerable: !0, configurable: !0, writable: !0, value: o }) : l[s] = o;
var Dl = (l, s, o) => Kh(l, typeof s != "symbol" ? s + "" : s, o);
var la = { exports: {} }, Wl = {}, ia = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bd;
function Zh() {
  if (bd) return ge;
  bd = 1;
  var l = Symbol.for("react.element"), s = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), p = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), F = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), S = Symbol.iterator;
  function C(w) {
    return w === null || typeof w != "object" ? null : (w = S && w[S] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var G = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, R = Object.assign, D = {};
  function I(w, W, ce) {
    this.props = w, this.context = W, this.refs = D, this.updater = ce || G;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(w, W) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, W, "setState");
  }, I.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function fe() {
  }
  fe.prototype = I.prototype;
  function ue(w, W, ce) {
    this.props = w, this.context = W, this.refs = D, this.updater = ce || G;
  }
  var Ne = ue.prototype = new fe();
  Ne.constructor = ue, R(Ne, I.prototype), Ne.isPureReactComponent = !0;
  var Be = Array.isArray, O = Object.prototype.hasOwnProperty, oe = { current: null }, xe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function re(w, W, ce) {
    var he, we = {}, me = null, Ae = null;
    if (W != null) for (he in W.ref !== void 0 && (Ae = W.ref), W.key !== void 0 && (me = "" + W.key), W) O.call(W, he) && !xe.hasOwnProperty(he) && (we[he] = W[he]);
    var ye = arguments.length - 2;
    if (ye === 1) we.children = ce;
    else if (1 < ye) {
      for (var je = Array(ye), et = 0; et < ye; et++) je[et] = arguments[et + 2];
      we.children = je;
    }
    if (w && w.defaultProps) for (he in ye = w.defaultProps, ye) we[he] === void 0 && (we[he] = ye[he]);
    return { $$typeof: l, type: w, key: me, ref: Ae, props: we, _owner: oe.current };
  }
  function Ge(w, W) {
    return { $$typeof: l, type: w.type, key: W, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function Je(w) {
    return typeof w == "object" && w !== null && w.$$typeof === l;
  }
  function Ue(w) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ce) {
      return W[ce];
    });
  }
  var He = /\/+/g;
  function Ye(w, W) {
    return typeof w == "object" && w !== null && w.key != null ? Ue("" + w.key) : W.toString(36);
  }
  function $e(w, W, ce, he, we) {
    var me = typeof w;
    (me === "undefined" || me === "boolean") && (w = null);
    var Ae = !1;
    if (w === null) Ae = !0;
    else switch (me) {
      case "string":
      case "number":
        Ae = !0;
        break;
      case "object":
        switch (w.$$typeof) {
          case l:
          case s:
            Ae = !0;
        }
    }
    if (Ae) return Ae = w, we = we(Ae), w = he === "" ? "." + Ye(Ae, 0) : he, Be(we) ? (ce = "", w != null && (ce = w.replace(He, "$&/") + "/"), $e(we, W, ce, "", function(et) {
      return et;
    })) : we != null && (Je(we) && (we = Ge(we, ce + (!we.key || Ae && Ae.key === we.key ? "" : ("" + we.key).replace(He, "$&/") + "/") + w)), W.push(we)), 1;
    if (Ae = 0, he = he === "" ? "." : he + ":", Be(w)) for (var ye = 0; ye < w.length; ye++) {
      me = w[ye];
      var je = he + Ye(me, ye);
      Ae += $e(me, W, ce, je, we);
    }
    else if (je = C(w), typeof je == "function") for (w = je.call(w), ye = 0; !(me = w.next()).done; ) me = me.value, je = he + Ye(me, ye++), Ae += $e(me, W, ce, je, we);
    else if (me === "object") throw W = String(w), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return Ae;
  }
  function Ft(w, W, ce) {
    if (w == null) return w;
    var he = [], we = 0;
    return $e(w, he, "", "", function(me) {
      return W.call(ce, me, we++);
    }), he;
  }
  function qe(w) {
    if (w._status === -1) {
      var W = w._result;
      W = W(), W.then(function(ce) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ce);
      }, function(ce) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ce);
      }), w._status === -1 && (w._status = 0, w._result = W);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var ke = { current: null }, T = { transition: null }, le = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: T, ReactCurrentOwner: oe };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ge.Children = { map: Ft, forEach: function(w, W, ce) {
    Ft(w, function() {
      W.apply(this, arguments);
    }, ce);
  }, count: function(w) {
    var W = 0;
    return Ft(w, function() {
      W++;
    }), W;
  }, toArray: function(w) {
    return Ft(w, function(W) {
      return W;
    }) || [];
  }, only: function(w) {
    if (!Je(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, ge.Component = I, ge.Fragment = o, ge.Profiler = d, ge.PureComponent = ue, ge.StrictMode = c, ge.Suspense = g, ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, ge.act = H, ge.cloneElement = function(w, W, ce) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var he = R({}, w.props), we = w.key, me = w.ref, Ae = w._owner;
    if (W != null) {
      if (W.ref !== void 0 && (me = W.ref, Ae = oe.current), W.key !== void 0 && (we = "" + W.key), w.type && w.type.defaultProps) var ye = w.type.defaultProps;
      for (je in W) O.call(W, je) && !xe.hasOwnProperty(je) && (he[je] = W[je] === void 0 && ye !== void 0 ? ye[je] : W[je]);
    }
    var je = arguments.length - 2;
    if (je === 1) he.children = ce;
    else if (1 < je) {
      ye = Array(je);
      for (var et = 0; et < je; et++) ye[et] = arguments[et + 2];
      he.children = ye;
    }
    return { $$typeof: l, type: w.type, key: we, ref: me, props: he, _owner: Ae };
  }, ge.createContext = function(w) {
    return w = { $$typeof: p, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: f, _context: w }, w.Consumer = w;
  }, ge.createElement = re, ge.createFactory = function(w) {
    var W = re.bind(null, w);
    return W.type = w, W;
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(w) {
    return { $$typeof: m, render: w };
  }, ge.isValidElement = Je, ge.lazy = function(w) {
    return { $$typeof: A, _payload: { _status: -1, _result: w }, _init: qe };
  }, ge.memo = function(w, W) {
    return { $$typeof: F, type: w, compare: W === void 0 ? null : W };
  }, ge.startTransition = function(w) {
    var W = T.transition;
    T.transition = {};
    try {
      w();
    } finally {
      T.transition = W;
    }
  }, ge.unstable_act = H, ge.useCallback = function(w, W) {
    return ke.current.useCallback(w, W);
  }, ge.useContext = function(w) {
    return ke.current.useContext(w);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(w) {
    return ke.current.useDeferredValue(w);
  }, ge.useEffect = function(w, W) {
    return ke.current.useEffect(w, W);
  }, ge.useId = function() {
    return ke.current.useId();
  }, ge.useImperativeHandle = function(w, W, ce) {
    return ke.current.useImperativeHandle(w, W, ce);
  }, ge.useInsertionEffect = function(w, W) {
    return ke.current.useInsertionEffect(w, W);
  }, ge.useLayoutEffect = function(w, W) {
    return ke.current.useLayoutEffect(w, W);
  }, ge.useMemo = function(w, W) {
    return ke.current.useMemo(w, W);
  }, ge.useReducer = function(w, W, ce) {
    return ke.current.useReducer(w, W, ce);
  }, ge.useRef = function(w) {
    return ke.current.useRef(w);
  }, ge.useState = function(w) {
    return ke.current.useState(w);
  }, ge.useSyncExternalStore = function(w, W, ce) {
    return ke.current.useSyncExternalStore(w, W, ce);
  }, ge.useTransition = function() {
    return ke.current.useTransition();
  }, ge.version = "18.3.1", ge;
}
var Pd;
function Fa() {
  return Pd || (Pd = 1, ia.exports = Zh()), ia.exports;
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
var zd;
function Gh() {
  if (zd) return Wl;
  zd = 1;
  var l = Fa(), s = Symbol.for("react.element"), o = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, g, F) {
    var A, S = {}, C = null, G = null;
    F !== void 0 && (C = "" + F), g.key !== void 0 && (C = "" + g.key), g.ref !== void 0 && (G = g.ref);
    for (A in g) c.call(g, A) && !f.hasOwnProperty(A) && (S[A] = g[A]);
    if (m && m.defaultProps) for (A in g = m.defaultProps, g) S[A] === void 0 && (S[A] = g[A]);
    return { $$typeof: s, type: m, key: C, ref: G, props: S, _owner: d.current };
  }
  return Wl.Fragment = o, Wl.jsx = p, Wl.jsxs = p, Wl;
}
var Rd;
function Jh() {
  return Rd || (Rd = 1, la.exports = Gh()), la.exports;
}
var r = Jh(), qi = {}, sa = { exports: {} }, St = {}, oa = { exports: {} }, aa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ld;
function qh() {
  return Ld || (Ld = 1, (function(l) {
    function s(T, le) {
      var H = T.length;
      T.push(le);
      e: for (; 0 < H; ) {
        var w = H - 1 >>> 1, W = T[w];
        if (0 < d(W, le)) T[w] = le, T[H] = W, H = w;
        else break e;
      }
    }
    function o(T) {
      return T.length === 0 ? null : T[0];
    }
    function c(T) {
      if (T.length === 0) return null;
      var le = T[0], H = T.pop();
      if (H !== le) {
        T[0] = H;
        e: for (var w = 0, W = T.length, ce = W >>> 1; w < ce; ) {
          var he = 2 * (w + 1) - 1, we = T[he], me = he + 1, Ae = T[me];
          if (0 > d(we, H)) me < W && 0 > d(Ae, we) ? (T[w] = Ae, T[me] = H, w = me) : (T[w] = we, T[he] = H, w = he);
          else if (me < W && 0 > d(Ae, H)) T[w] = Ae, T[me] = H, w = me;
          else break e;
        }
      }
      return le;
    }
    function d(T, le) {
      var H = T.sortIndex - le.sortIndex;
      return H !== 0 ? H : T.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, m = p.now();
      l.unstable_now = function() {
        return p.now() - m;
      };
    }
    var g = [], F = [], A = 1, S = null, C = 3, G = !1, R = !1, D = !1, I = typeof setTimeout == "function" ? setTimeout : null, fe = typeof clearTimeout == "function" ? clearTimeout : null, ue = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ne(T) {
      for (var le = o(F); le !== null; ) {
        if (le.callback === null) c(F);
        else if (le.startTime <= T) c(F), le.sortIndex = le.expirationTime, s(g, le);
        else break;
        le = o(F);
      }
    }
    function Be(T) {
      if (D = !1, Ne(T), !R) if (o(g) !== null) R = !0, qe(O);
      else {
        var le = o(F);
        le !== null && ke(Be, le.startTime - T);
      }
    }
    function O(T, le) {
      R = !1, D && (D = !1, fe(re), re = -1), G = !0;
      var H = C;
      try {
        for (Ne(le), S = o(g); S !== null && (!(S.expirationTime > le) || T && !Ue()); ) {
          var w = S.callback;
          if (typeof w == "function") {
            S.callback = null, C = S.priorityLevel;
            var W = w(S.expirationTime <= le);
            le = l.unstable_now(), typeof W == "function" ? S.callback = W : S === o(g) && c(g), Ne(le);
          } else c(g);
          S = o(g);
        }
        if (S !== null) var ce = !0;
        else {
          var he = o(F);
          he !== null && ke(Be, he.startTime - le), ce = !1;
        }
        return ce;
      } finally {
        S = null, C = H, G = !1;
      }
    }
    var oe = !1, xe = null, re = -1, Ge = 5, Je = -1;
    function Ue() {
      return !(l.unstable_now() - Je < Ge);
    }
    function He() {
      if (xe !== null) {
        var T = l.unstable_now();
        Je = T;
        var le = !0;
        try {
          le = xe(!0, T);
        } finally {
          le ? Ye() : (oe = !1, xe = null);
        }
      } else oe = !1;
    }
    var Ye;
    if (typeof ue == "function") Ye = function() {
      ue(He);
    };
    else if (typeof MessageChannel < "u") {
      var $e = new MessageChannel(), Ft = $e.port2;
      $e.port1.onmessage = He, Ye = function() {
        Ft.postMessage(null);
      };
    } else Ye = function() {
      I(He, 0);
    };
    function qe(T) {
      xe = T, oe || (oe = !0, Ye());
    }
    function ke(T, le) {
      re = I(function() {
        T(l.unstable_now());
      }, le);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(T) {
      T.callback = null;
    }, l.unstable_continueExecution = function() {
      R || G || (R = !0, qe(O));
    }, l.unstable_forceFrameRate = function(T) {
      0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ge = 0 < T ? Math.floor(1e3 / T) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, l.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, l.unstable_next = function(T) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = C;
      }
      var H = C;
      C = le;
      try {
        return T();
      } finally {
        C = H;
      }
    }, l.unstable_pauseExecution = function() {
    }, l.unstable_requestPaint = function() {
    }, l.unstable_runWithPriority = function(T, le) {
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
      var H = C;
      C = T;
      try {
        return le();
      } finally {
        C = H;
      }
    }, l.unstable_scheduleCallback = function(T, le, H) {
      var w = l.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? w + H : w) : H = w, T) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return W = H + W, T = { id: A++, callback: le, priorityLevel: T, startTime: H, expirationTime: W, sortIndex: -1 }, H > w ? (T.sortIndex = H, s(F, T), o(g) === null && T === o(F) && (D ? (fe(re), re = -1) : D = !0, ke(Be, H - w))) : (T.sortIndex = W, s(g, T), R || G || (R = !0, qe(O))), T;
    }, l.unstable_shouldYield = Ue, l.unstable_wrapCallback = function(T) {
      var le = C;
      return function() {
        var H = C;
        C = le;
        try {
          return T.apply(this, arguments);
        } finally {
          C = H;
        }
      };
    };
  })(aa)), aa;
}
var Td;
function ep() {
  return Td || (Td = 1, oa.exports = qh()), oa.exports;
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
var $d;
function tp() {
  if ($d) return St;
  $d = 1;
  var l = Fa(), s = ep();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, F = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, A = {}, S = {};
  function C(e) {
    return g.call(S, e) ? !0 : g.call(A, e) ? !1 : F.test(e) ? S[e] = !0 : (A[e] = !0, !1);
  }
  function G(e, t, n, i) {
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
  function R(e, t, n, i) {
    if (t === null || typeof t > "u" || G(e, t, n, i)) return !0;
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
  function D(e, t, n, i, a, u, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = h;
  }
  var I = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    I[e] = new D(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    I[t] = new D(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    I[e] = new D(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    I[e] = new D(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    I[e] = new D(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    I[e] = new D(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    I[e] = new D(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    I[e] = new D(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    I[e] = new D(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var fe = /[\-:]([a-z])/g;
  function ue(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      fe,
      ue
    );
    I[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(fe, ue);
    I[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(fe, ue);
    I[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ne(e, t, n, i) {
    var a = I.hasOwnProperty(t) ? I[t] : null;
    (a !== null ? a.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (R(t, n, a, i) && (n = null), i || a === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, i = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var Be = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, O = Symbol.for("react.element"), oe = Symbol.for("react.portal"), xe = Symbol.for("react.fragment"), re = Symbol.for("react.strict_mode"), Ge = Symbol.for("react.profiler"), Je = Symbol.for("react.provider"), Ue = Symbol.for("react.context"), He = Symbol.for("react.forward_ref"), Ye = Symbol.for("react.suspense"), $e = Symbol.for("react.suspense_list"), Ft = Symbol.for("react.memo"), qe = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), T = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = T && e[T] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, w;
  function W(e) {
    if (w === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      w = t && t[1] || "";
    }
    return `
` + w + e;
  }
  var ce = !1;
  function he(e, t) {
    if (!e || ce) return "";
    ce = !0;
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
        } catch (E) {
          var i = E;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (E) {
          i = E;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (E) {
          i = E;
        }
        e();
      }
    } catch (E) {
      if (E && i && typeof E.stack == "string") {
        for (var a = E.stack.split(`
`), u = i.stack.split(`
`), h = a.length - 1, x = u.length - 1; 1 <= h && 0 <= x && a[h] !== u[x]; ) x--;
        for (; 1 <= h && 0 <= x; h--, x--) if (a[h] !== u[x]) {
          if (h !== 1 || x !== 1)
            do
              if (h--, x--, 0 > x || a[h] !== u[x]) {
                var y = `
` + a[h].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= h && 0 <= x);
          break;
        }
      }
    } finally {
      ce = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? W(e) : "";
  }
  function we(e) {
    switch (e.tag) {
      case 5:
        return W(e.type);
      case 16:
        return W("Lazy");
      case 13:
        return W("Suspense");
      case 19:
        return W("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = he(e.type, !1), e;
      case 11:
        return e = he(e.type.render, !1), e;
      case 1:
        return e = he(e.type, !0), e;
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case xe:
        return "Fragment";
      case oe:
        return "Portal";
      case Ge:
        return "Profiler";
      case re:
        return "StrictMode";
      case Ye:
        return "Suspense";
      case $e:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ue:
        return (e.displayName || "Context") + ".Consumer";
      case Je:
        return (e._context.displayName || "Context") + ".Provider";
      case He:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ft:
        return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
      case qe:
        t = e._payload, e = e._init;
        try {
          return me(e(t));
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
        return me(t);
      case 8:
        return t === re ? "StrictMode" : "Mode";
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
  function ye(e) {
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
  function je(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function et(e) {
    var t = je(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(h) {
        i = "" + h, u.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(h) {
        i = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function z(e) {
    e._valueTracker || (e._valueTracker = et(e));
  }
  function B(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = je(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function _(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function b(e, t) {
    var n = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function J(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = ye(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ie(e, t) {
    t = t.checked, t != null && Ne(e, "checked", t, !1);
  }
  function ee(e, t) {
    ie(e, t);
    var n = ye(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Q(e, t.type, n) : t.hasOwnProperty("defaultValue") && Q(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function V(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Q(e, t, n) {
    (t !== "number" || _(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Ce = Array.isArray;
  function De(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ye(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, i && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function tt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ve(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (Ce(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ye(n) };
  }
  function pe(e, t) {
    var n = ye(t.value), i = ye(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function We(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function nt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function at(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? nt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var pt, Dt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (pt = pt || document.createElement("div"), pt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = pt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Hn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var en = {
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
  }, G0 = ["Webkit", "ms", "Moz", "O"];
  Object.keys(en).forEach(function(e) {
    G0.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), en[t] = en[e];
    });
  });
  function Ka(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || en.hasOwnProperty(e) && en[e] ? ("" + t).trim() : t + "px";
  }
  function Za(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, a = Ka(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var J0 = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function xs(e, t) {
    if (t) {
      if (J0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function gs(e, t) {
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
  var ms = null;
  function ys(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var vs = null, hr = null, pr = null;
  function Ga(e) {
    if (e = hl(e)) {
      if (typeof vs != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = pi(t), vs(e.stateNode, e.type, t));
    }
  }
  function Ja(e) {
    hr ? pr ? pr.push(e) : pr = [e] : hr = e;
  }
  function qa() {
    if (hr) {
      var e = hr, t = pr;
      if (pr = hr = null, Ga(e), t) for (e = 0; e < t.length; e++) Ga(t[e]);
    }
  }
  function eu(e, t) {
    return e(t);
  }
  function tu() {
  }
  var ws = !1;
  function nu(e, t, n) {
    if (ws) return e(t, n);
    ws = !0;
    try {
      return eu(e, t, n);
    } finally {
      ws = !1, (hr !== null || pr !== null) && (tu(), qa());
    }
  }
  function Qr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = pi(n);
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
  var ks = !1;
  if (m) try {
    var Yr = {};
    Object.defineProperty(Yr, "passive", { get: function() {
      ks = !0;
    } }), window.addEventListener("test", Yr, Yr), window.removeEventListener("test", Yr, Yr);
  } catch {
    ks = !1;
  }
  function q0(e, t, n, i, a, u, h, x, y) {
    var E = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, E);
    } catch (M) {
      this.onError(M);
    }
  }
  var Xr = !1, Ql = null, Yl = !1, js = null, ef = { onError: function(e) {
    Xr = !0, Ql = e;
  } };
  function tf(e, t, n, i, a, u, h, x, y) {
    Xr = !1, Ql = null, q0.apply(ef, arguments);
  }
  function nf(e, t, n, i, a, u, h, x, y) {
    if (tf.apply(this, arguments), Xr) {
      if (Xr) {
        var E = Ql;
        Xr = !1, Ql = null;
      } else throw Error(o(198));
      Yl || (Yl = !0, js = E);
    }
  }
  function Vn(e) {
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
  function ru(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function lu(e) {
    if (Vn(e) !== e) throw Error(o(188));
  }
  function rf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Vn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (i = a.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u; ) {
          if (u === n) return lu(a), e;
          if (u === i) return lu(a), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = a, i = u;
      else {
        for (var h = !1, x = a.child; x; ) {
          if (x === n) {
            h = !0, n = a, i = u;
            break;
          }
          if (x === i) {
            h = !0, i = a, n = u;
            break;
          }
          x = x.sibling;
        }
        if (!h) {
          for (x = u.child; x; ) {
            if (x === n) {
              h = !0, n = u, i = a;
              break;
            }
            if (x === i) {
              h = !0, i = u, n = a;
              break;
            }
            x = x.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function iu(e) {
    return e = rf(e), e !== null ? su(e) : null;
  }
  function su(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = su(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ou = s.unstable_scheduleCallback, au = s.unstable_cancelCallback, lf = s.unstable_shouldYield, sf = s.unstable_requestPaint, Ve = s.unstable_now, of = s.unstable_getCurrentPriorityLevel, Cs = s.unstable_ImmediatePriority, uu = s.unstable_UserBlockingPriority, Xl = s.unstable_NormalPriority, af = s.unstable_LowPriority, cu = s.unstable_IdlePriority, Kl = null, Xt = null;
  function uf(e) {
    if (Xt && typeof Xt.onCommitFiberRoot == "function") try {
      Xt.onCommitFiberRoot(Kl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : ff, cf = Math.log, df = Math.LN2;
  function ff(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (cf(e) / df | 0) | 0;
  }
  var Zl = 64, Gl = 4194304;
  function Kr(e) {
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
  function Jl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, a = e.suspendedLanes, u = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var x = h & ~a;
      x !== 0 ? i = Kr(x) : (u &= h, u !== 0 && (i = Kr(u)));
    } else h = n & ~a, h !== 0 ? i = Kr(h) : u !== 0 && (i = Kr(u));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, u = t & -t, a >= u || a === 16 && (u & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - $t(t), a = 1 << n, i |= e[n], t &= ~a;
    return i;
  }
  function hf(e, t) {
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
  function pf(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var h = 31 - $t(u), x = 1 << h, y = a[h];
      y === -1 ? ((x & n) === 0 || (x & i) !== 0) && (a[h] = hf(x, t)) : y <= t && (e.expiredLanes |= x), u &= ~x;
    }
  }
  function Es(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function du() {
    var e = Zl;
    return Zl <<= 1, (Zl & 4194240) === 0 && (Zl = 64), e;
  }
  function Ss(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Zr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function xf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - $t(n), u = 1 << a;
      t[a] = 0, i[a] = -1, e[a] = -1, n &= ~u;
    }
  }
  function As(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - $t(n), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), n &= ~a;
    }
  }
  var Fe = 0;
  function fu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hu, Fs, pu, xu, gu, Ds = !1, ql = [], mn = null, yn = null, vn = null, Gr = /* @__PURE__ */ new Map(), Jr = /* @__PURE__ */ new Map(), wn = [], gf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function mu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        mn = null;
        break;
      case "dragenter":
      case "dragleave":
        yn = null;
        break;
      case "mouseover":
      case "mouseout":
        vn = null;
        break;
      case "pointerover":
      case "pointerout":
        Gr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Jr.delete(t.pointerId);
    }
  }
  function qr(e, t, n, i, a, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: u, targetContainers: [a] }, t !== null && (t = hl(t), t !== null && Fs(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function mf(e, t, n, i, a) {
    switch (t) {
      case "focusin":
        return mn = qr(mn, e, t, n, i, a), !0;
      case "dragenter":
        return yn = qr(yn, e, t, n, i, a), !0;
      case "mouseover":
        return vn = qr(vn, e, t, n, i, a), !0;
      case "pointerover":
        var u = a.pointerId;
        return Gr.set(u, qr(Gr.get(u) || null, e, t, n, i, a)), !0;
      case "gotpointercapture":
        return u = a.pointerId, Jr.set(u, qr(Jr.get(u) || null, e, t, n, i, a)), !0;
    }
    return !1;
  }
  function yu(e) {
    var t = Qn(e.target);
    if (t !== null) {
      var n = Vn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ru(n), t !== null) {
            e.blockedOn = t, gu(e.priority, function() {
              pu(n);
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
  function ei(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ns(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        ms = i, n.target.dispatchEvent(i), ms = null;
      } else return t = hl(n), t !== null && Fs(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function vu(e, t, n) {
    ei(e) && n.delete(t);
  }
  function yf() {
    Ds = !1, mn !== null && ei(mn) && (mn = null), yn !== null && ei(yn) && (yn = null), vn !== null && ei(vn) && (vn = null), Gr.forEach(vu), Jr.forEach(vu);
  }
  function el(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ds || (Ds = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, yf)));
  }
  function tl(e) {
    function t(a) {
      return el(a, e);
    }
    if (0 < ql.length) {
      el(ql[0], e);
      for (var n = 1; n < ql.length; n++) {
        var i = ql[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (mn !== null && el(mn, e), yn !== null && el(yn, e), vn !== null && el(vn, e), Gr.forEach(t), Jr.forEach(t), n = 0; n < wn.length; n++) i = wn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < wn.length && (n = wn[0], n.blockedOn === null); ) yu(n), n.blockedOn === null && wn.shift();
  }
  var xr = Be.ReactCurrentBatchConfig, ti = !0;
  function vf(e, t, n, i) {
    var a = Fe, u = xr.transition;
    xr.transition = null;
    try {
      Fe = 1, Ws(e, t, n, i);
    } finally {
      Fe = a, xr.transition = u;
    }
  }
  function wf(e, t, n, i) {
    var a = Fe, u = xr.transition;
    xr.transition = null;
    try {
      Fe = 4, Ws(e, t, n, i);
    } finally {
      Fe = a, xr.transition = u;
    }
  }
  function Ws(e, t, n, i) {
    if (ti) {
      var a = Ns(e, t, n, i);
      if (a === null) Ys(e, t, i, ni, n), mu(e, i);
      else if (mf(a, e, t, n, i)) i.stopPropagation();
      else if (mu(e, i), t & 4 && -1 < gf.indexOf(e)) {
        for (; a !== null; ) {
          var u = hl(a);
          if (u !== null && hu(u), u = Ns(e, t, n, i), u === null && Ys(e, t, i, ni, n), u === a) break;
          a = u;
        }
        a !== null && i.stopPropagation();
      } else Ys(e, t, i, null, n);
    }
  }
  var ni = null;
  function Ns(e, t, n, i) {
    if (ni = null, e = ys(i), e = Qn(e), e !== null) if (t = Vn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ru(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ni = e, null;
  }
  function wu(e) {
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
        switch (of()) {
          case Cs:
            return 1;
          case uu:
            return 4;
          case Xl:
          case af:
            return 16;
          case cu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var kn = null, Bs = null, ri = null;
  function ku() {
    if (ri) return ri;
    var e, t = Bs, n = t.length, i, a = "value" in kn ? kn.value : kn.textContent, u = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === a[u - i]; i++) ;
    return ri = a.slice(e, 1 < i ? 1 - i : void 0);
  }
  function li(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ii() {
    return !0;
  }
  function ju() {
    return !1;
  }
  function Wt(e) {
    function t(n, i, a, u, h) {
      this._reactName = n, this._targetInst = a, this.type = i, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ii : ju, this.isPropagationStopped = ju, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ii);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ii);
    }, persist: function() {
    }, isPersistent: ii }), t;
  }
  var gr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ms = Wt(gr), nl = H({}, gr, { view: 0, detail: 0 }), kf = Wt(nl), _s, bs, rl, si = H({}, nl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== rl && (rl && e.type === "mousemove" ? (_s = e.screenX - rl.screenX, bs = e.screenY - rl.screenY) : bs = _s = 0, rl = e), _s);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : bs;
  } }), Cu = Wt(si), jf = H({}, si, { dataTransfer: 0 }), Cf = Wt(jf), Ef = H({}, nl, { relatedTarget: 0 }), Ps = Wt(Ef), Sf = H({}, gr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Af = Wt(Sf), Ff = H({}, gr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Df = Wt(Ff), Wf = H({}, gr, { data: 0 }), Eu = Wt(Wf), Nf = {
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
  }, Bf = {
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
  }, Mf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function _f(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Mf[e]) ? !!t[e] : !1;
  }
  function zs() {
    return _f;
  }
  var bf = H({}, nl, { key: function(e) {
    if (e.key) {
      var t = Nf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = li(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Bf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zs, charCode: function(e) {
    return e.type === "keypress" ? li(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? li(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Pf = Wt(bf), zf = H({}, si, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Su = Wt(zf), Rf = H({}, nl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zs }), Lf = Wt(Rf), Tf = H({}, gr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), $f = Wt(Tf), If = H({}, si, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Of = Wt(If), Uf = [9, 13, 27, 32], Rs = m && "CompositionEvent" in window, ll = null;
  m && "documentMode" in document && (ll = document.documentMode);
  var Hf = m && "TextEvent" in window && !ll, Au = m && (!Rs || ll && 8 < ll && 11 >= ll), Fu = " ", Du = !1;
  function Wu(e, t) {
    switch (e) {
      case "keyup":
        return Uf.indexOf(t.keyCode) !== -1;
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
  function Nu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var mr = !1;
  function Vf(e, t) {
    switch (e) {
      case "compositionend":
        return Nu(t);
      case "keypress":
        return t.which !== 32 ? null : (Du = !0, Fu);
      case "textInput":
        return e = t.data, e === Fu && Du ? null : e;
      default:
        return null;
    }
  }
  function Qf(e, t) {
    if (mr) return e === "compositionend" || !Rs && Wu(e, t) ? (e = ku(), ri = Bs = kn = null, mr = !1, e) : null;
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
        return Au && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Yf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Bu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yf[e.type] : t === "textarea";
  }
  function Mu(e, t, n, i) {
    Ja(i), t = di(t, "onChange"), 0 < t.length && (n = new Ms("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var il = null, sl = null;
  function Xf(e) {
    Zu(e, 0);
  }
  function oi(e) {
    var t = jr(e);
    if (B(t)) return e;
  }
  function Kf(e, t) {
    if (e === "change") return t;
  }
  var _u = !1;
  if (m) {
    var Ls;
    if (m) {
      var Ts = "oninput" in document;
      if (!Ts) {
        var bu = document.createElement("div");
        bu.setAttribute("oninput", "return;"), Ts = typeof bu.oninput == "function";
      }
      Ls = Ts;
    } else Ls = !1;
    _u = Ls && (!document.documentMode || 9 < document.documentMode);
  }
  function Pu() {
    il && (il.detachEvent("onpropertychange", zu), sl = il = null);
  }
  function zu(e) {
    if (e.propertyName === "value" && oi(sl)) {
      var t = [];
      Mu(t, sl, e, ys(e)), nu(Xf, t);
    }
  }
  function Zf(e, t, n) {
    e === "focusin" ? (Pu(), il = t, sl = n, il.attachEvent("onpropertychange", zu)) : e === "focusout" && Pu();
  }
  function Gf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return oi(sl);
  }
  function Jf(e, t) {
    if (e === "click") return oi(t);
  }
  function qf(e, t) {
    if (e === "input" || e === "change") return oi(t);
  }
  function eh(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : eh;
  function ol(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var a = n[i];
      if (!g.call(t, a) || !It(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Ru(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Lu(e, t) {
    var n = Ru(e);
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
      n = Ru(n);
    }
  }
  function Tu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function $u() {
    for (var e = window, t = _(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = _(e.document);
    }
    return t;
  }
  function $s(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function th(e) {
    var t = $u(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Tu(n.ownerDocument.documentElement, n)) {
      if (i !== null && $s(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, u = Math.min(i.start, a);
          i = i.end === void 0 ? u : Math.min(i.end, a), !e.extend && u > i && (a = i, i = u, u = a), a = Lu(n, u);
          var h = Lu(
            n,
            i
          );
          a && h && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), u > i ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var nh = m && "documentMode" in document && 11 >= document.documentMode, yr = null, Is = null, al = null, Os = !1;
  function Iu(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Os || yr == null || yr !== _(i) || (i = yr, "selectionStart" in i && $s(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), al && ol(al, i) || (al = i, i = di(Is, "onSelect"), 0 < i.length && (t = new Ms("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = yr)));
  }
  function ai(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var vr = { animationend: ai("Animation", "AnimationEnd"), animationiteration: ai("Animation", "AnimationIteration"), animationstart: ai("Animation", "AnimationStart"), transitionend: ai("Transition", "TransitionEnd") }, Us = {}, Ou = {};
  m && (Ou = document.createElement("div").style, "AnimationEvent" in window || (delete vr.animationend.animation, delete vr.animationiteration.animation, delete vr.animationstart.animation), "TransitionEvent" in window || delete vr.transitionend.transition);
  function ui(e) {
    if (Us[e]) return Us[e];
    if (!vr[e]) return e;
    var t = vr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ou) return Us[e] = t[n];
    return e;
  }
  var Uu = ui("animationend"), Hu = ui("animationiteration"), Vu = ui("animationstart"), Qu = ui("transitionend"), Yu = /* @__PURE__ */ new Map(), Xu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function jn(e, t) {
    Yu.set(e, t), f(t, [e]);
  }
  for (var Hs = 0; Hs < Xu.length; Hs++) {
    var Vs = Xu[Hs], rh = Vs.toLowerCase(), lh = Vs[0].toUpperCase() + Vs.slice(1);
    jn(rh, "on" + lh);
  }
  jn(Uu, "onAnimationEnd"), jn(Hu, "onAnimationIteration"), jn(Vu, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(Qu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ul = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ih = new Set("cancel close invalid load scroll toggle".split(" ").concat(ul));
  function Ku(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, nf(i, t, void 0, e), e.currentTarget = null;
  }
  function Zu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], a = i.event;
      i = i.listeners;
      e: {
        var u = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var x = i[h], y = x.instance, E = x.currentTarget;
          if (x = x.listener, y !== u && a.isPropagationStopped()) break e;
          Ku(a, x, E), u = y;
        }
        else for (h = 0; h < i.length; h++) {
          if (x = i[h], y = x.instance, E = x.currentTarget, x = x.listener, y !== u && a.isPropagationStopped()) break e;
          Ku(a, x, E), u = y;
        }
      }
    }
    if (Yl) throw e = js, Yl = !1, js = null, e;
  }
  function _e(e, t) {
    var n = t[qs];
    n === void 0 && (n = t[qs] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Gu(t, e, 2, !1), n.add(i));
  }
  function Qs(e, t, n) {
    var i = 0;
    t && (i |= 4), Gu(n, e, i, t);
  }
  var ci = "_reactListening" + Math.random().toString(36).slice(2);
  function cl(e) {
    if (!e[ci]) {
      e[ci] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (ih.has(n) || Qs(n, !1, e), Qs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ci] || (t[ci] = !0, Qs("selectionchange", !1, t));
    }
  }
  function Gu(e, t, n, i) {
    switch (wu(t)) {
      case 1:
        var a = vf;
        break;
      case 4:
        a = wf;
        break;
      default:
        a = Ws;
    }
    n = a.bind(null, t, n, e), a = void 0, !ks || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function Ys(e, t, n, i, a) {
    var u = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var x = i.stateNode.containerInfo;
        if (x === a || x.nodeType === 8 && x.parentNode === a) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var y = h.tag;
          if ((y === 3 || y === 4) && (y = h.stateNode.containerInfo, y === a || y.nodeType === 8 && y.parentNode === a)) return;
          h = h.return;
        }
        for (; x !== null; ) {
          if (h = Qn(x), h === null) return;
          if (y = h.tag, y === 5 || y === 6) {
            i = u = h;
            continue e;
          }
          x = x.parentNode;
        }
      }
      i = i.return;
    }
    nu(function() {
      var E = u, M = ys(n), P = [];
      e: {
        var N = Yu.get(e);
        if (N !== void 0) {
          var U = Ms, X = e;
          switch (e) {
            case "keypress":
              if (li(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = Pf;
              break;
            case "focusin":
              X = "focus", U = Ps;
              break;
            case "focusout":
              X = "blur", U = Ps;
              break;
            case "beforeblur":
            case "afterblur":
              U = Ps;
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
              U = Cu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Cf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = Lf;
              break;
            case Uu:
            case Hu:
            case Vu:
              U = Af;
              break;
            case Qu:
              U = $f;
              break;
            case "scroll":
              U = kf;
              break;
            case "wheel":
              U = Of;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Df;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = Su;
          }
          var K = (t & 4) !== 0, Qe = !K && e === "scroll", k = K ? N !== null ? N + "Capture" : null : N;
          K = [];
          for (var v = E, j; v !== null; ) {
            j = v;
            var L = j.stateNode;
            if (j.tag === 5 && L !== null && (j = L, k !== null && (L = Qr(v, k), L != null && K.push(dl(v, L, j)))), Qe) break;
            v = v.return;
          }
          0 < K.length && (N = new U(N, X, null, n, M), P.push({ event: N, listeners: K }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", N && n !== ms && (X = n.relatedTarget || n.fromElement) && (Qn(X) || X[tn])) break e;
          if ((U || N) && (N = M.window === M ? M : (N = M.ownerDocument) ? N.defaultView || N.parentWindow : window, U ? (X = n.relatedTarget || n.toElement, U = E, X = X ? Qn(X) : null, X !== null && (Qe = Vn(X), X !== Qe || X.tag !== 5 && X.tag !== 6) && (X = null)) : (U = null, X = E), U !== X)) {
            if (K = Cu, L = "onMouseLeave", k = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (K = Su, L = "onPointerLeave", k = "onPointerEnter", v = "pointer"), Qe = U == null ? N : jr(U), j = X == null ? N : jr(X), N = new K(L, v + "leave", U, n, M), N.target = Qe, N.relatedTarget = j, L = null, Qn(M) === E && (K = new K(k, v + "enter", X, n, M), K.target = j, K.relatedTarget = Qe, L = K), Qe = L, U && X) t: {
              for (K = U, k = X, v = 0, j = K; j; j = wr(j)) v++;
              for (j = 0, L = k; L; L = wr(L)) j++;
              for (; 0 < v - j; ) K = wr(K), v--;
              for (; 0 < j - v; ) k = wr(k), j--;
              for (; v--; ) {
                if (K === k || k !== null && K === k.alternate) break t;
                K = wr(K), k = wr(k);
              }
              K = null;
            }
            else K = null;
            U !== null && Ju(P, N, U, K, !1), X !== null && Qe !== null && Ju(P, Qe, X, K, !0);
          }
        }
        e: {
          if (N = E ? jr(E) : window, U = N.nodeName && N.nodeName.toLowerCase(), U === "select" || U === "input" && N.type === "file") var q = Kf;
          else if (Bu(N)) if (_u) q = qf;
          else {
            q = Gf;
            var te = Zf;
          }
          else (U = N.nodeName) && U.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (q = Jf);
          if (q && (q = q(e, E))) {
            Mu(P, q, n, M);
            break e;
          }
          te && te(e, N, E), e === "focusout" && (te = N._wrapperState) && te.controlled && N.type === "number" && Q(N, "number", N.value);
        }
        switch (te = E ? jr(E) : window, e) {
          case "focusin":
            (Bu(te) || te.contentEditable === "true") && (yr = te, Is = E, al = null);
            break;
          case "focusout":
            al = Is = yr = null;
            break;
          case "mousedown":
            Os = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Os = !1, Iu(P, n, M);
            break;
          case "selectionchange":
            if (nh) break;
          case "keydown":
          case "keyup":
            Iu(P, n, M);
        }
        var ne;
        if (Rs) e: {
          switch (e) {
            case "compositionstart":
              var ae = "onCompositionStart";
              break e;
            case "compositionend":
              ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ae = "onCompositionUpdate";
              break e;
          }
          ae = void 0;
        }
        else mr ? Wu(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (Au && n.locale !== "ko" && (mr || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && mr && (ne = ku()) : (kn = M, Bs = "value" in kn ? kn.value : kn.textContent, mr = !0)), te = di(E, ae), 0 < te.length && (ae = new Eu(ae, e, null, n, M), P.push({ event: ae, listeners: te }), ne ? ae.data = ne : (ne = Nu(n), ne !== null && (ae.data = ne)))), (ne = Hf ? Vf(e, n) : Qf(e, n)) && (E = di(E, "onBeforeInput"), 0 < E.length && (M = new Eu("onBeforeInput", "beforeinput", null, n, M), P.push({ event: M, listeners: E }), M.data = ne));
      }
      Zu(P, t);
    });
  }
  function dl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function di(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var a = e, u = a.stateNode;
      a.tag === 5 && u !== null && (a = u, u = Qr(e, n), u != null && i.unshift(dl(e, u, a)), u = Qr(e, t), u != null && i.push(dl(e, u, a))), e = e.return;
    }
    return i;
  }
  function wr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ju(e, t, n, i, a) {
    for (var u = t._reactName, h = []; n !== null && n !== i; ) {
      var x = n, y = x.alternate, E = x.stateNode;
      if (y !== null && y === i) break;
      x.tag === 5 && E !== null && (x = E, a ? (y = Qr(n, u), y != null && h.unshift(dl(n, y, x))) : a || (y = Qr(n, u), y != null && h.push(dl(n, y, x)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var sh = /\r\n?/g, oh = /\u0000|\uFFFD/g;
  function qu(e) {
    return (typeof e == "string" ? e : "" + e).replace(sh, `
`).replace(oh, "");
  }
  function fi(e, t, n) {
    if (t = qu(t), qu(e) !== t && n) throw Error(o(425));
  }
  function hi() {
  }
  var Xs = null, Ks = null;
  function Zs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Gs = typeof setTimeout == "function" ? setTimeout : void 0, ah = typeof clearTimeout == "function" ? clearTimeout : void 0, ec = typeof Promise == "function" ? Promise : void 0, uh = typeof queueMicrotask == "function" ? queueMicrotask : typeof ec < "u" ? function(e) {
    return ec.resolve(null).then(e).catch(ch);
  } : Gs;
  function ch(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Js(e, t) {
    var n = t, i = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (i === 0) {
          e.removeChild(a), tl(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = a;
    } while (n);
    tl(t);
  }
  function Cn(e) {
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
  function tc(e) {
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
  var kr = Math.random().toString(36).slice(2), Kt = "__reactFiber$" + kr, fl = "__reactProps$" + kr, tn = "__reactContainer$" + kr, qs = "__reactEvents$" + kr, dh = "__reactListeners$" + kr, fh = "__reactHandles$" + kr;
  function Qn(e) {
    var t = e[Kt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[tn] || n[Kt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = tc(e); e !== null; ) {
          if (n = e[Kt]) return n;
          e = tc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function hl(e) {
    return e = e[Kt] || e[tn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function jr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function pi(e) {
    return e[fl] || null;
  }
  var eo = [], Cr = -1;
  function En(e) {
    return { current: e };
  }
  function be(e) {
    0 > Cr || (e.current = eo[Cr], eo[Cr] = null, Cr--);
  }
  function Me(e, t) {
    Cr++, eo[Cr] = e.current, e.current = t;
  }
  var Sn = {}, ut = En(Sn), wt = En(!1), Yn = Sn;
  function Er(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Sn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var a = {}, u;
    for (u in n) a[u] = t[u];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function kt(e) {
    return e = e.childContextTypes, e != null;
  }
  function xi() {
    be(wt), be(ut);
  }
  function nc(e, t, n) {
    if (ut.current !== Sn) throw Error(o(168));
    Me(ut, t), Me(wt, n);
  }
  function rc(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var a in i) if (!(a in t)) throw Error(o(108, Ae(e) || "Unknown", a));
    return H({}, n, i);
  }
  function gi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Sn, Yn = ut.current, Me(ut, e), Me(wt, wt.current), !0;
  }
  function lc(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = rc(e, t, Yn), i.__reactInternalMemoizedMergedChildContext = e, be(wt), be(ut), Me(ut, e)) : be(wt), Me(wt, n);
  }
  var nn = null, mi = !1, to = !1;
  function ic(e) {
    nn === null ? nn = [e] : nn.push(e);
  }
  function hh(e) {
    mi = !0, ic(e);
  }
  function An() {
    if (!to && nn !== null) {
      to = !0;
      var e = 0, t = Fe;
      try {
        var n = nn;
        for (Fe = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        nn = null, mi = !1;
      } catch (a) {
        throw nn !== null && (nn = nn.slice(e + 1)), ou(Cs, An), a;
      } finally {
        Fe = t, to = !1;
      }
    }
    return null;
  }
  var Sr = [], Ar = 0, yi = null, vi = 0, _t = [], bt = 0, Xn = null, rn = 1, ln = "";
  function Kn(e, t) {
    Sr[Ar++] = vi, Sr[Ar++] = yi, yi = e, vi = t;
  }
  function sc(e, t, n) {
    _t[bt++] = rn, _t[bt++] = ln, _t[bt++] = Xn, Xn = e;
    var i = rn;
    e = ln;
    var a = 32 - $t(i) - 1;
    i &= ~(1 << a), n += 1;
    var u = 32 - $t(t) + a;
    if (30 < u) {
      var h = a - a % 5;
      u = (i & (1 << h) - 1).toString(32), i >>= h, a -= h, rn = 1 << 32 - $t(t) + a | n << a | i, ln = u + e;
    } else rn = 1 << u | n << a | i, ln = e;
  }
  function no(e) {
    e.return !== null && (Kn(e, 1), sc(e, 1, 0));
  }
  function ro(e) {
    for (; e === yi; ) yi = Sr[--Ar], Sr[Ar] = null, vi = Sr[--Ar], Sr[Ar] = null;
    for (; e === Xn; ) Xn = _t[--bt], _t[bt] = null, ln = _t[--bt], _t[bt] = null, rn = _t[--bt], _t[bt] = null;
  }
  var Nt = null, Bt = null, Pe = !1, Ot = null;
  function oc(e, t) {
    var n = Lt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ac(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Nt = e, Bt = Cn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Nt = e, Bt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Xn !== null ? { id: rn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Lt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Nt = e, Bt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function lo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function io(e) {
    if (Pe) {
      var t = Bt;
      if (t) {
        var n = t;
        if (!ac(e, t)) {
          if (lo(e)) throw Error(o(418));
          t = Cn(n.nextSibling);
          var i = Nt;
          t && ac(e, t) ? oc(i, n) : (e.flags = e.flags & -4097 | 2, Pe = !1, Nt = e);
        }
      } else {
        if (lo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Pe = !1, Nt = e;
      }
    }
  }
  function uc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Nt = e;
  }
  function wi(e) {
    if (e !== Nt) return !1;
    if (!Pe) return uc(e), Pe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Zs(e.type, e.memoizedProps)), t && (t = Bt)) {
      if (lo(e)) throw cc(), Error(o(418));
      for (; t; ) oc(e, t), t = Cn(t.nextSibling);
    }
    if (uc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Bt = Cn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Bt = null;
      }
    } else Bt = Nt ? Cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cc() {
    for (var e = Bt; e; ) e = Cn(e.nextSibling);
  }
  function Fr() {
    Bt = Nt = null, Pe = !1;
  }
  function so(e) {
    Ot === null ? Ot = [e] : Ot.push(e);
  }
  var ph = Be.ReactCurrentBatchConfig;
  function pl(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var a = i, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(h) {
          var x = a.refs;
          h === null ? delete x[u] : x[u] = h;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function ki(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function dc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function fc(e) {
    function t(k, v) {
      if (e) {
        var j = k.deletions;
        j === null ? (k.deletions = [v], k.flags |= 16) : j.push(v);
      }
    }
    function n(k, v) {
      if (!e) return null;
      for (; v !== null; ) t(k, v), v = v.sibling;
      return null;
    }
    function i(k, v) {
      for (k = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? k.set(v.key, v) : k.set(v.index, v), v = v.sibling;
      return k;
    }
    function a(k, v) {
      return k = bn(k, v), k.index = 0, k.sibling = null, k;
    }
    function u(k, v, j) {
      return k.index = j, e ? (j = k.alternate, j !== null ? (j = j.index, j < v ? (k.flags |= 2, v) : j) : (k.flags |= 2, v)) : (k.flags |= 1048576, v);
    }
    function h(k) {
      return e && k.alternate === null && (k.flags |= 2), k;
    }
    function x(k, v, j, L) {
      return v === null || v.tag !== 6 ? (v = Jo(j, k.mode, L), v.return = k, v) : (v = a(v, j), v.return = k, v);
    }
    function y(k, v, j, L) {
      var q = j.type;
      return q === xe ? M(k, v, j.props.children, L, j.key) : v !== null && (v.elementType === q || typeof q == "object" && q !== null && q.$$typeof === qe && dc(q) === v.type) ? (L = a(v, j.props), L.ref = pl(k, v, j), L.return = k, L) : (L = Vi(j.type, j.key, j.props, null, k.mode, L), L.ref = pl(k, v, j), L.return = k, L);
    }
    function E(k, v, j, L) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== j.containerInfo || v.stateNode.implementation !== j.implementation ? (v = qo(j, k.mode, L), v.return = k, v) : (v = a(v, j.children || []), v.return = k, v);
    }
    function M(k, v, j, L, q) {
      return v === null || v.tag !== 7 ? (v = rr(j, k.mode, L, q), v.return = k, v) : (v = a(v, j), v.return = k, v);
    }
    function P(k, v, j) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = Jo("" + v, k.mode, j), v.return = k, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case O:
            return j = Vi(v.type, v.key, v.props, null, k.mode, j), j.ref = pl(k, null, v), j.return = k, j;
          case oe:
            return v = qo(v, k.mode, j), v.return = k, v;
          case qe:
            var L = v._init;
            return P(k, L(v._payload), j);
        }
        if (Ce(v) || le(v)) return v = rr(v, k.mode, j, null), v.return = k, v;
        ki(k, v);
      }
      return null;
    }
    function N(k, v, j, L) {
      var q = v !== null ? v.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number") return q !== null ? null : x(k, v, "" + j, L);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case O:
            return j.key === q ? y(k, v, j, L) : null;
          case oe:
            return j.key === q ? E(k, v, j, L) : null;
          case qe:
            return q = j._init, N(
              k,
              v,
              q(j._payload),
              L
            );
        }
        if (Ce(j) || le(j)) return q !== null ? null : M(k, v, j, L, null);
        ki(k, j);
      }
      return null;
    }
    function U(k, v, j, L, q) {
      if (typeof L == "string" && L !== "" || typeof L == "number") return k = k.get(j) || null, x(v, k, "" + L, q);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case O:
            return k = k.get(L.key === null ? j : L.key) || null, y(v, k, L, q);
          case oe:
            return k = k.get(L.key === null ? j : L.key) || null, E(v, k, L, q);
          case qe:
            var te = L._init;
            return U(k, v, j, te(L._payload), q);
        }
        if (Ce(L) || le(L)) return k = k.get(j) || null, M(v, k, L, q, null);
        ki(v, L);
      }
      return null;
    }
    function X(k, v, j, L) {
      for (var q = null, te = null, ne = v, ae = v = 0, it = null; ne !== null && ae < j.length; ae++) {
        ne.index > ae ? (it = ne, ne = null) : it = ne.sibling;
        var Se = N(k, ne, j[ae], L);
        if (Se === null) {
          ne === null && (ne = it);
          break;
        }
        e && ne && Se.alternate === null && t(k, ne), v = u(Se, v, ae), te === null ? q = Se : te.sibling = Se, te = Se, ne = it;
      }
      if (ae === j.length) return n(k, ne), Pe && Kn(k, ae), q;
      if (ne === null) {
        for (; ae < j.length; ae++) ne = P(k, j[ae], L), ne !== null && (v = u(ne, v, ae), te === null ? q = ne : te.sibling = ne, te = ne);
        return Pe && Kn(k, ae), q;
      }
      for (ne = i(k, ne); ae < j.length; ae++) it = U(ne, k, ae, j[ae], L), it !== null && (e && it.alternate !== null && ne.delete(it.key === null ? ae : it.key), v = u(it, v, ae), te === null ? q = it : te.sibling = it, te = it);
      return e && ne.forEach(function(Pn) {
        return t(k, Pn);
      }), Pe && Kn(k, ae), q;
    }
    function K(k, v, j, L) {
      var q = le(j);
      if (typeof q != "function") throw Error(o(150));
      if (j = q.call(j), j == null) throw Error(o(151));
      for (var te = q = null, ne = v, ae = v = 0, it = null, Se = j.next(); ne !== null && !Se.done; ae++, Se = j.next()) {
        ne.index > ae ? (it = ne, ne = null) : it = ne.sibling;
        var Pn = N(k, ne, Se.value, L);
        if (Pn === null) {
          ne === null && (ne = it);
          break;
        }
        e && ne && Pn.alternate === null && t(k, ne), v = u(Pn, v, ae), te === null ? q = Pn : te.sibling = Pn, te = Pn, ne = it;
      }
      if (Se.done) return n(
        k,
        ne
      ), Pe && Kn(k, ae), q;
      if (ne === null) {
        for (; !Se.done; ae++, Se = j.next()) Se = P(k, Se.value, L), Se !== null && (v = u(Se, v, ae), te === null ? q = Se : te.sibling = Se, te = Se);
        return Pe && Kn(k, ae), q;
      }
      for (ne = i(k, ne); !Se.done; ae++, Se = j.next()) Se = U(ne, k, ae, Se.value, L), Se !== null && (e && Se.alternate !== null && ne.delete(Se.key === null ? ae : Se.key), v = u(Se, v, ae), te === null ? q = Se : te.sibling = Se, te = Se);
      return e && ne.forEach(function(Yh) {
        return t(k, Yh);
      }), Pe && Kn(k, ae), q;
    }
    function Qe(k, v, j, L) {
      if (typeof j == "object" && j !== null && j.type === xe && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case O:
            e: {
              for (var q = j.key, te = v; te !== null; ) {
                if (te.key === q) {
                  if (q = j.type, q === xe) {
                    if (te.tag === 7) {
                      n(k, te.sibling), v = a(te, j.props.children), v.return = k, k = v;
                      break e;
                    }
                  } else if (te.elementType === q || typeof q == "object" && q !== null && q.$$typeof === qe && dc(q) === te.type) {
                    n(k, te.sibling), v = a(te, j.props), v.ref = pl(k, te, j), v.return = k, k = v;
                    break e;
                  }
                  n(k, te);
                  break;
                } else t(k, te);
                te = te.sibling;
              }
              j.type === xe ? (v = rr(j.props.children, k.mode, L, j.key), v.return = k, k = v) : (L = Vi(j.type, j.key, j.props, null, k.mode, L), L.ref = pl(k, v, j), L.return = k, k = L);
            }
            return h(k);
          case oe:
            e: {
              for (te = j.key; v !== null; ) {
                if (v.key === te) if (v.tag === 4 && v.stateNode.containerInfo === j.containerInfo && v.stateNode.implementation === j.implementation) {
                  n(k, v.sibling), v = a(v, j.children || []), v.return = k, k = v;
                  break e;
                } else {
                  n(k, v);
                  break;
                }
                else t(k, v);
                v = v.sibling;
              }
              v = qo(j, k.mode, L), v.return = k, k = v;
            }
            return h(k);
          case qe:
            return te = j._init, Qe(k, v, te(j._payload), L);
        }
        if (Ce(j)) return X(k, v, j, L);
        if (le(j)) return K(k, v, j, L);
        ki(k, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" ? (j = "" + j, v !== null && v.tag === 6 ? (n(k, v.sibling), v = a(v, j), v.return = k, k = v) : (n(k, v), v = Jo(j, k.mode, L), v.return = k, k = v), h(k)) : n(k, v);
    }
    return Qe;
  }
  var Dr = fc(!0), hc = fc(!1), ji = En(null), Ci = null, Wr = null, oo = null;
  function ao() {
    oo = Wr = Ci = null;
  }
  function uo(e) {
    var t = ji.current;
    be(ji), e._currentValue = t;
  }
  function co(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Nr(e, t) {
    Ci = e, oo = Wr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (jt = !0), e.firstContext = null);
  }
  function Pt(e) {
    var t = e._currentValue;
    if (oo !== e) if (e = { context: e, memoizedValue: t, next: null }, Wr === null) {
      if (Ci === null) throw Error(o(308));
      Wr = e, Ci.dependencies = { lanes: 0, firstContext: e };
    } else Wr = Wr.next = e;
    return t;
  }
  var Zn = null;
  function fo(e) {
    Zn === null ? Zn = [e] : Zn.push(e);
  }
  function pc(e, t, n, i) {
    var a = t.interleaved;
    return a === null ? (n.next = n, fo(t)) : (n.next = a.next, a.next = n), t.interleaved = n, sn(e, i);
  }
  function sn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Fn = !1;
  function ho(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function xc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Dn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Ee & 2) !== 0) {
      var a = i.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), i.pending = t, sn(e, n);
    }
    return a = i.interleaved, a === null ? (t.next = t, fo(i)) : (t.next = a.next, a.next = t), i.interleaved = t, sn(e, n);
  }
  function Ei(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, As(e, n);
    }
  }
  function gc(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var a = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? a = u = h : u = u.next = h, n = n.next;
        } while (n !== null);
        u === null ? a = u = t : u = u.next = t;
      } else a = u = t;
      n = { baseState: i.baseState, firstBaseUpdate: a, lastBaseUpdate: u, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Si(e, t, n, i) {
    var a = e.updateQueue;
    Fn = !1;
    var u = a.firstBaseUpdate, h = a.lastBaseUpdate, x = a.shared.pending;
    if (x !== null) {
      a.shared.pending = null;
      var y = x, E = y.next;
      y.next = null, h === null ? u = E : h.next = E, h = y;
      var M = e.alternate;
      M !== null && (M = M.updateQueue, x = M.lastBaseUpdate, x !== h && (x === null ? M.firstBaseUpdate = E : x.next = E, M.lastBaseUpdate = y));
    }
    if (u !== null) {
      var P = a.baseState;
      h = 0, M = E = y = null, x = u;
      do {
        var N = x.lane, U = x.eventTime;
        if ((i & N) === N) {
          M !== null && (M = M.next = {
            eventTime: U,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var X = e, K = x;
            switch (N = t, U = n, K.tag) {
              case 1:
                if (X = K.payload, typeof X == "function") {
                  P = X.call(U, P, N);
                  break e;
                }
                P = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = K.payload, N = typeof X == "function" ? X.call(U, P, N) : X, N == null) break e;
                P = H({}, P, N);
                break e;
              case 2:
                Fn = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, N = a.effects, N === null ? a.effects = [x] : N.push(x));
        } else U = { eventTime: U, lane: N, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, M === null ? (E = M = U, y = P) : M = M.next = U, h |= N;
        if (x = x.next, x === null) {
          if (x = a.shared.pending, x === null) break;
          N = x, x = N.next, N.next = null, a.lastBaseUpdate = N, a.shared.pending = null;
        }
      } while (!0);
      if (M === null && (y = P), a.baseState = y, a.firstBaseUpdate = E, a.lastBaseUpdate = M, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          h |= a.lane, a = a.next;
        while (a !== t);
      } else u === null && (a.shared.lanes = 0);
      qn |= h, e.lanes = h, e.memoizedState = P;
    }
  }
  function mc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], a = i.callback;
      if (a !== null) {
        if (i.callback = null, i = n, typeof a != "function") throw Error(o(191, a));
        a.call(i);
      }
    }
  }
  var xl = {}, Zt = En(xl), gl = En(xl), ml = En(xl);
  function Gn(e) {
    if (e === xl) throw Error(o(174));
    return e;
  }
  function po(e, t) {
    switch (Me(ml, t), Me(gl, e), Me(Zt, xl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : at(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = at(t, e);
    }
    be(Zt), Me(Zt, t);
  }
  function Br() {
    be(Zt), be(gl), be(ml);
  }
  function yc(e) {
    Gn(ml.current);
    var t = Gn(Zt.current), n = at(t, e.type);
    t !== n && (Me(gl, e), Me(Zt, n));
  }
  function xo(e) {
    gl.current === e && (be(Zt), be(gl));
  }
  var Le = En(0);
  function Ai(e) {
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
  var go = [];
  function mo() {
    for (var e = 0; e < go.length; e++) go[e]._workInProgressVersionPrimary = null;
    go.length = 0;
  }
  var Fi = Be.ReactCurrentDispatcher, yo = Be.ReactCurrentBatchConfig, Jn = 0, Te = null, Ke = null, rt = null, Di = !1, yl = !1, vl = 0, xh = 0;
  function ct() {
    throw Error(o(321));
  }
  function vo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!It(e[n], t[n])) return !1;
    return !0;
  }
  function wo(e, t, n, i, a, u) {
    if (Jn = u, Te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Fi.current = e === null || e.memoizedState === null ? vh : wh, e = n(i, a), yl) {
      u = 0;
      do {
        if (yl = !1, vl = 0, 25 <= u) throw Error(o(301));
        u += 1, rt = Ke = null, t.updateQueue = null, Fi.current = kh, e = n(i, a);
      } while (yl);
    }
    if (Fi.current = Bi, t = Ke !== null && Ke.next !== null, Jn = 0, rt = Ke = Te = null, Di = !1, t) throw Error(o(300));
    return e;
  }
  function ko() {
    var e = vl !== 0;
    return vl = 0, e;
  }
  function Gt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return rt === null ? Te.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function zt() {
    if (Ke === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ke.next;
    var t = rt === null ? Te.memoizedState : rt.next;
    if (t !== null) rt = t, Ke = e;
    else {
      if (e === null) throw Error(o(310));
      Ke = e, e = { memoizedState: Ke.memoizedState, baseState: Ke.baseState, baseQueue: Ke.baseQueue, queue: Ke.queue, next: null }, rt === null ? Te.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function wl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function jo(e) {
    var t = zt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = Ke, a = i.baseQueue, u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var h = a.next;
        a.next = u.next, u.next = h;
      }
      i.baseQueue = a = u, n.pending = null;
    }
    if (a !== null) {
      u = a.next, i = i.baseState;
      var x = h = null, y = null, E = u;
      do {
        var M = E.lane;
        if ((Jn & M) === M) y !== null && (y = y.next = { lane: 0, action: E.action, hasEagerState: E.hasEagerState, eagerState: E.eagerState, next: null }), i = E.hasEagerState ? E.eagerState : e(i, E.action);
        else {
          var P = {
            lane: M,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          };
          y === null ? (x = y = P, h = i) : y = y.next = P, Te.lanes |= M, qn |= M;
        }
        E = E.next;
      } while (E !== null && E !== u);
      y === null ? h = i : y.next = x, It(i, t.memoizedState) || (jt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = y, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        u = a.lane, Te.lanes |= u, qn |= u, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Co(e) {
    var t = zt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, a = n.pending, u = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var h = a = a.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== a);
      It(u, t.memoizedState) || (jt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function vc() {
  }
  function wc(e, t) {
    var n = Te, i = zt(), a = t(), u = !It(i.memoizedState, a);
    if (u && (i.memoizedState = a, jt = !0), i = i.queue, Eo(Cc.bind(null, n, i, e), [e]), i.getSnapshot !== t || u || rt !== null && rt.memoizedState.tag & 1) {
      if (n.flags |= 2048, kl(9, jc.bind(null, n, i, a, t), void 0, null), lt === null) throw Error(o(349));
      (Jn & 30) !== 0 || kc(n, t, a);
    }
    return a;
  }
  function kc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function jc(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Ec(t) && Sc(e);
  }
  function Cc(e, t, n) {
    return n(function() {
      Ec(t) && Sc(e);
    });
  }
  function Ec(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !It(e, n);
    } catch {
      return !0;
    }
  }
  function Sc(e) {
    var t = sn(e, 1);
    t !== null && Qt(t, e, 1, -1);
  }
  function Ac(e) {
    var t = Gt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: wl, lastRenderedState: e }, t.queue = e, e = e.dispatch = yh.bind(null, Te, e), [t.memoizedState, e];
  }
  function kl(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Fc() {
    return zt().memoizedState;
  }
  function Wi(e, t, n, i) {
    var a = Gt();
    Te.flags |= e, a.memoizedState = kl(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Ni(e, t, n, i) {
    var a = zt();
    i = i === void 0 ? null : i;
    var u = void 0;
    if (Ke !== null) {
      var h = Ke.memoizedState;
      if (u = h.destroy, i !== null && vo(i, h.deps)) {
        a.memoizedState = kl(t, n, u, i);
        return;
      }
    }
    Te.flags |= e, a.memoizedState = kl(1 | t, n, u, i);
  }
  function Dc(e, t) {
    return Wi(8390656, 8, e, t);
  }
  function Eo(e, t) {
    return Ni(2048, 8, e, t);
  }
  function Wc(e, t) {
    return Ni(4, 2, e, t);
  }
  function Nc(e, t) {
    return Ni(4, 4, e, t);
  }
  function Bc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Mc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ni(4, 4, Bc.bind(null, t, e), n);
  }
  function So() {
  }
  function _c(e, t) {
    var n = zt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && vo(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function bc(e, t) {
    var n = zt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && vo(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Pc(e, t, n) {
    return (Jn & 21) === 0 ? (e.baseState && (e.baseState = !1, jt = !0), e.memoizedState = n) : (It(n, t) || (n = du(), Te.lanes |= n, qn |= n, e.baseState = !0), t);
  }
  function gh(e, t) {
    var n = Fe;
    Fe = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = yo.transition;
    yo.transition = {};
    try {
      e(!1), t();
    } finally {
      Fe = n, yo.transition = i;
    }
  }
  function zc() {
    return zt().memoizedState;
  }
  function mh(e, t, n) {
    var i = Mn(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Rc(e)) Lc(t, n);
    else if (n = pc(e, t, n, i), n !== null) {
      var a = gt();
      Qt(n, e, i, a), Tc(n, t, i);
    }
  }
  function yh(e, t, n) {
    var i = Mn(e), a = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Rc(e)) Lc(t, a);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var h = t.lastRenderedState, x = u(h, n);
        if (a.hasEagerState = !0, a.eagerState = x, It(x, h)) {
          var y = t.interleaved;
          y === null ? (a.next = a, fo(t)) : (a.next = y.next, y.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = pc(e, t, a, i), n !== null && (a = gt(), Qt(n, e, i, a), Tc(n, t, i));
    }
  }
  function Rc(e) {
    var t = e.alternate;
    return e === Te || t !== null && t === Te;
  }
  function Lc(e, t) {
    yl = Di = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Tc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, As(e, n);
    }
  }
  var Bi = { readContext: Pt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, vh = { readContext: Pt, useCallback: function(e, t) {
    return Gt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Pt, useEffect: Dc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Wi(
      4194308,
      4,
      Bc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Wi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Wi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Gt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = Gt();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = mh.bind(null, Te, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = Gt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ac, useDebugValue: So, useDeferredValue: function(e) {
    return Gt().memoizedState = e;
  }, useTransition: function() {
    var e = Ac(!1), t = e[0];
    return e = gh.bind(null, e[1]), Gt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = Te, a = Gt();
    if (Pe) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(o(349));
      (Jn & 30) !== 0 || kc(i, t, n);
    }
    a.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return a.queue = u, Dc(Cc.bind(
      null,
      i,
      u,
      e
    ), [e]), i.flags |= 2048, kl(9, jc.bind(null, i, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = Gt(), t = lt.identifierPrefix;
    if (Pe) {
      var n = ln, i = rn;
      n = (i & ~(1 << 32 - $t(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = vl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = xh++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, wh = {
    readContext: Pt,
    useCallback: _c,
    useContext: Pt,
    useEffect: Eo,
    useImperativeHandle: Mc,
    useInsertionEffect: Wc,
    useLayoutEffect: Nc,
    useMemo: bc,
    useReducer: jo,
    useRef: Fc,
    useState: function() {
      return jo(wl);
    },
    useDebugValue: So,
    useDeferredValue: function(e) {
      var t = zt();
      return Pc(t, Ke.memoizedState, e);
    },
    useTransition: function() {
      var e = jo(wl)[0], t = zt().memoizedState;
      return [e, t];
    },
    useMutableSource: vc,
    useSyncExternalStore: wc,
    useId: zc,
    unstable_isNewReconciler: !1
  }, kh = { readContext: Pt, useCallback: _c, useContext: Pt, useEffect: Eo, useImperativeHandle: Mc, useInsertionEffect: Wc, useLayoutEffect: Nc, useMemo: bc, useReducer: Co, useRef: Fc, useState: function() {
    return Co(wl);
  }, useDebugValue: So, useDeferredValue: function(e) {
    var t = zt();
    return Ke === null ? t.memoizedState = e : Pc(t, Ke.memoizedState, e);
  }, useTransition: function() {
    var e = Co(wl)[0], t = zt().memoizedState;
    return [e, t];
  }, useMutableSource: vc, useSyncExternalStore: wc, useId: zc, unstable_isNewReconciler: !1 };
  function Ut(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ao(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : H({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Mi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Vn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = gt(), a = Mn(e), u = on(i, a);
    u.payload = t, n != null && (u.callback = n), t = Dn(e, u, a), t !== null && (Qt(t, e, a, i), Ei(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = gt(), a = Mn(e), u = on(i, a);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = Dn(e, u, a), t !== null && (Qt(t, e, a, i), Ei(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = gt(), i = Mn(e), a = on(n, i);
    a.tag = 2, t != null && (a.callback = t), t = Dn(e, a, i), t !== null && (Qt(t, e, i, n), Ei(t, e, i));
  } };
  function $c(e, t, n, i, a, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, u, h) : t.prototype && t.prototype.isPureReactComponent ? !ol(n, i) || !ol(a, u) : !0;
  }
  function Ic(e, t, n) {
    var i = !1, a = Sn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = Pt(u) : (a = kt(t) ? Yn : ut.current, i = t.contextTypes, u = (i = i != null) ? Er(e, a) : Sn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Mi, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Oc(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Mi.enqueueReplaceState(t, t.state, null);
  }
  function Fo(e, t, n, i) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, ho(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? a.context = Pt(u) : (u = kt(t) ? Yn : ut.current, a.context = Er(e, u)), a.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (Ao(e, t, u, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Mi.enqueueReplaceState(a, a.state, null), Si(e, n, a, i), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Mr(e, t) {
    try {
      var n = "", i = t;
      do
        n += we(i), i = i.return;
      while (i);
      var a = n;
    } catch (u) {
      a = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Do(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Wo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var jh = typeof WeakMap == "function" ? WeakMap : Map;
  function Uc(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      Ti || (Ti = !0, Ho = i), Wo(e, t);
    }, n;
  }
  function Hc(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var a = t.value;
      n.payload = function() {
        return i(a);
      }, n.callback = function() {
        Wo(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      Wo(e, t), typeof i != "function" && (Nn === null ? Nn = /* @__PURE__ */ new Set([this]) : Nn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Vc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new jh();
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(n) || (a.add(n), e = zh.bind(null, e, t, n), t.then(e, e));
  }
  function Qc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Yc(e, t, n, i, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, Dn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Ch = Be.ReactCurrentOwner, jt = !1;
  function xt(e, t, n, i) {
    t.child = e === null ? hc(t, null, n, i) : Dr(t, e.child, n, i);
  }
  function Xc(e, t, n, i, a) {
    n = n.render;
    var u = t.ref;
    return Nr(t, a), i = wo(e, t, n, i, u, a), n = ko(), e !== null && !jt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, an(e, t, a)) : (Pe && n && no(t), t.flags |= 1, xt(e, t, i, a), t.child);
  }
  function Kc(e, t, n, i, a) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Go(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Zc(e, t, u, i, a)) : (e = Vi(n.type, null, i, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & a) === 0) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ol, n(h, i) && e.ref === t.ref) return an(e, t, a);
    }
    return t.flags |= 1, e = bn(u, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Zc(e, t, n, i, a) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (ol(u, i) && e.ref === t.ref) if (jt = !1, t.pendingProps = i = u, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (jt = !0);
      else return t.lanes = e.lanes, an(e, t, a);
    }
    return No(e, t, n, i, a);
  }
  function Gc(e, t, n) {
    var i = t.pendingProps, a = i.children, u = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Me(br, Mt), Mt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Me(br, Mt), Mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = u !== null ? u.baseLanes : n, Me(br, Mt), Mt |= i;
    }
    else u !== null ? (i = u.baseLanes | n, t.memoizedState = null) : i = n, Me(br, Mt), Mt |= i;
    return xt(e, t, a, n), t.child;
  }
  function Jc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function No(e, t, n, i, a) {
    var u = kt(n) ? Yn : ut.current;
    return u = Er(t, u), Nr(t, a), n = wo(e, t, n, i, u, a), i = ko(), e !== null && !jt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, an(e, t, a)) : (Pe && i && no(t), t.flags |= 1, xt(e, t, n, a), t.child);
  }
  function qc(e, t, n, i, a) {
    if (kt(n)) {
      var u = !0;
      gi(t);
    } else u = !1;
    if (Nr(t, a), t.stateNode === null) bi(e, t), Ic(t, n, i), Fo(t, n, i, a), i = !0;
    else if (e === null) {
      var h = t.stateNode, x = t.memoizedProps;
      h.props = x;
      var y = h.context, E = n.contextType;
      typeof E == "object" && E !== null ? E = Pt(E) : (E = kt(n) ? Yn : ut.current, E = Er(t, E));
      var M = n.getDerivedStateFromProps, P = typeof M == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      P || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== i || y !== E) && Oc(t, h, i, E), Fn = !1;
      var N = t.memoizedState;
      h.state = N, Si(t, i, h, a), y = t.memoizedState, x !== i || N !== y || wt.current || Fn ? (typeof M == "function" && (Ao(t, n, M, i), y = t.memoizedState), (x = Fn || $c(t, n, x, i, N, y, E)) ? (P || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = y), h.props = i, h.state = y, h.context = E, i = x) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, xc(e, t), x = t.memoizedProps, E = t.type === t.elementType ? x : Ut(t.type, x), h.props = E, P = t.pendingProps, N = h.context, y = n.contextType, typeof y == "object" && y !== null ? y = Pt(y) : (y = kt(n) ? Yn : ut.current, y = Er(t, y));
      var U = n.getDerivedStateFromProps;
      (M = typeof U == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== P || N !== y) && Oc(t, h, i, y), Fn = !1, N = t.memoizedState, h.state = N, Si(t, i, h, a);
      var X = t.memoizedState;
      x !== P || N !== X || wt.current || Fn ? (typeof U == "function" && (Ao(t, n, U, i), X = t.memoizedState), (E = Fn || $c(t, n, E, i, N, X, y) || !1) ? (M || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, X, y), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, X, y)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = X), h.props = i, h.state = X, h.context = y, i = E) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Bo(e, t, n, i, u, a);
  }
  function Bo(e, t, n, i, a, u) {
    Jc(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return a && lc(t, n, !1), an(e, t, u);
    i = t.stateNode, Ch.current = t;
    var x = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = Dr(t, e.child, null, u), t.child = Dr(t, null, x, u)) : xt(e, t, x, u), t.memoizedState = i.state, a && lc(t, n, !0), t.child;
  }
  function ed(e) {
    var t = e.stateNode;
    t.pendingContext ? nc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nc(e, t.context, !1), po(e, t.containerInfo);
  }
  function td(e, t, n, i, a) {
    return Fr(), so(a), t.flags |= 256, xt(e, t, n, i), t.child;
  }
  var Mo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function _o(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function nd(e, t, n) {
    var i = t.pendingProps, a = Le.current, u = !1, h = (t.flags & 128) !== 0, x;
    if ((x = h) || (x = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), x ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Me(Le, a & 1), e === null)
      return io(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, u ? (i = t.mode, u = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = h) : u = Qi(h, i, 0, null), e = rr(e, i, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = _o(n), t.memoizedState = Mo, e) : bo(t, h));
    if (a = e.memoizedState, a !== null && (x = a.dehydrated, x !== null)) return Eh(e, t, h, i, x, a, n);
    if (u) {
      u = i.fallback, h = t.mode, a = e.child, x = a.sibling;
      var y = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = y, t.deletions = null) : (i = bn(a, y), i.subtreeFlags = a.subtreeFlags & 14680064), x !== null ? u = bn(x, u) : (u = rr(u, h, n, null), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, i = u, u = t.child, h = e.child.memoizedState, h = h === null ? _o(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, u.memoizedState = h, u.childLanes = e.childLanes & ~n, t.memoizedState = Mo, i;
    }
    return u = e.child, e = u.sibling, i = bn(u, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function bo(e, t) {
    return t = Qi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function _i(e, t, n, i) {
    return i !== null && so(i), Dr(t, e.child, null, n), e = bo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Eh(e, t, n, i, a, u, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Do(Error(o(422))), _i(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = i.fallback, a = t.mode, i = Qi({ mode: "visible", children: i.children }, a, 0, null), u = rr(u, a, h, null), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, (t.mode & 1) !== 0 && Dr(t, e.child, null, h), t.child.memoizedState = _o(h), t.memoizedState = Mo, u);
    if ((t.mode & 1) === 0) return _i(e, t, h, null);
    if (a.data === "$!") {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var x = i.dgst;
      return i = x, u = Error(o(419)), i = Do(u, i, void 0), _i(e, t, h, i);
    }
    if (x = (h & e.childLanes) !== 0, jt || x) {
      if (i = lt, i !== null) {
        switch (h & -h) {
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
        a = (a & (i.suspendedLanes | h)) !== 0 ? 0 : a, a !== 0 && a !== u.retryLane && (u.retryLane = a, sn(e, a), Qt(i, e, a, -1));
      }
      return Zo(), i = Do(Error(o(421))), _i(e, t, h, i);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Rh.bind(null, e), a._reactRetry = t, null) : (e = u.treeContext, Bt = Cn(a.nextSibling), Nt = t, Pe = !0, Ot = null, e !== null && (_t[bt++] = rn, _t[bt++] = ln, _t[bt++] = Xn, rn = e.id, ln = e.overflow, Xn = t), t = bo(t, i.children), t.flags |= 4096, t);
  }
  function rd(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), co(e.return, t, n);
  }
  function Po(e, t, n, i, a) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: a } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = i, u.tail = n, u.tailMode = a);
  }
  function ld(e, t, n) {
    var i = t.pendingProps, a = i.revealOrder, u = i.tail;
    if (xt(e, t, i.children, n), i = Le.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && rd(e, n, t);
        else if (e.tag === 19) rd(e, n, t);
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
    if (Me(Le, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Ai(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), Po(t, !1, a, n, u);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Ai(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        Po(t, !0, n, null, u);
        break;
      case "together":
        Po(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function bi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function an(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), qn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = bn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = bn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Sh(e, t, n) {
    switch (t.tag) {
      case 3:
        ed(t), Fr();
        break;
      case 5:
        yc(t);
        break;
      case 1:
        kt(t.type) && gi(t);
        break;
      case 4:
        po(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, a = t.memoizedProps.value;
        Me(ji, i._currentValue), i._currentValue = a;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (Me(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? nd(e, t, n) : (Me(Le, Le.current & 1), e = an(e, t, n), e !== null ? e.sibling : null);
        Me(Le, Le.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return ld(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Me(Le, Le.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Gc(e, t, n);
    }
    return an(e, t, n);
  }
  var id, zo, sd, od;
  id = function(e, t) {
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
  }, zo = function() {
  }, sd = function(e, t, n, i) {
    var a = e.memoizedProps;
    if (a !== i) {
      e = t.stateNode, Gn(Zt.current);
      var u = null;
      switch (n) {
        case "input":
          a = b(e, a), i = b(e, i), u = [];
          break;
        case "select":
          a = H({}, a, { value: void 0 }), i = H({}, i, { value: void 0 }), u = [];
          break;
        case "textarea":
          a = tt(e, a), i = tt(e, i), u = [];
          break;
        default:
          typeof a.onClick != "function" && typeof i.onClick == "function" && (e.onclick = hi);
      }
      xs(n, i);
      var h;
      n = null;
      for (E in a) if (!i.hasOwnProperty(E) && a.hasOwnProperty(E) && a[E] != null) if (E === "style") {
        var x = a[E];
        for (h in x) x.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else E !== "dangerouslySetInnerHTML" && E !== "children" && E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && E !== "autoFocus" && (d.hasOwnProperty(E) ? u || (u = []) : (u = u || []).push(E, null));
      for (E in i) {
        var y = i[E];
        if (x = a != null ? a[E] : void 0, i.hasOwnProperty(E) && y !== x && (y != null || x != null)) if (E === "style") if (x) {
          for (h in x) !x.hasOwnProperty(h) || y && y.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in y) y.hasOwnProperty(h) && x[h] !== y[h] && (n || (n = {}), n[h] = y[h]);
        } else n || (u || (u = []), u.push(
          E,
          n
        )), n = y;
        else E === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, x = x ? x.__html : void 0, y != null && x !== y && (u = u || []).push(E, y)) : E === "children" ? typeof y != "string" && typeof y != "number" || (u = u || []).push(E, "" + y) : E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && (d.hasOwnProperty(E) ? (y != null && E === "onScroll" && _e("scroll", e), u || x === y || (u = [])) : (u = u || []).push(E, y));
      }
      n && (u = u || []).push("style", n);
      var E = u;
      (t.updateQueue = E) && (t.flags |= 4);
    }
  }, od = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function jl(e, t) {
    if (!Pe) switch (e.tailMode) {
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
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags & 14680064, i |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags, i |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Ah(e, t, n) {
    var i = t.pendingProps;
    switch (ro(t), t.tag) {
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
        return dt(t), null;
      case 1:
        return kt(t.type) && xi(), dt(t), null;
      case 3:
        return i = t.stateNode, Br(), be(wt), be(ut), mo(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (wi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ot !== null && (Yo(Ot), Ot = null))), zo(e, t), dt(t), null;
      case 5:
        xo(t);
        var a = Gn(ml.current);
        if (n = t.type, e !== null && t.stateNode != null) sd(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return dt(t), null;
          }
          if (e = Gn(Zt.current), wi(t)) {
            i = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (i[Kt] = t, i[fl] = u, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                _e("cancel", i), _e("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", i);
                break;
              case "video":
              case "audio":
                for (a = 0; a < ul.length; a++) _e(ul[a], i);
                break;
              case "source":
                _e("error", i);
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  i
                ), _e("load", i);
                break;
              case "details":
                _e("toggle", i);
                break;
              case "input":
                J(i, u), _e("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!u.multiple }, _e("invalid", i);
                break;
              case "textarea":
                ve(i, u), _e("invalid", i);
            }
            xs(n, u), a = null;
            for (var h in u) if (u.hasOwnProperty(h)) {
              var x = u[h];
              h === "children" ? typeof x == "string" ? i.textContent !== x && (u.suppressHydrationWarning !== !0 && fi(i.textContent, x, e), a = ["children", x]) : typeof x == "number" && i.textContent !== "" + x && (u.suppressHydrationWarning !== !0 && fi(
                i.textContent,
                x,
                e
              ), a = ["children", "" + x]) : d.hasOwnProperty(h) && x != null && h === "onScroll" && _e("scroll", i);
            }
            switch (n) {
              case "input":
                z(i), V(i, u, !0);
                break;
              case "textarea":
                z(i), We(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (i.onclick = hi);
            }
            i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = nt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[Kt] = t, e[fl] = i, id(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = gs(n, i), n) {
                case "dialog":
                  _e("cancel", e), _e("close", e), a = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _e("load", e), a = i;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < ul.length; a++) _e(ul[a], e);
                  a = i;
                  break;
                case "source":
                  _e("error", e), a = i;
                  break;
                case "img":
                case "image":
                case "link":
                  _e(
                    "error",
                    e
                  ), _e("load", e), a = i;
                  break;
                case "details":
                  _e("toggle", e), a = i;
                  break;
                case "input":
                  J(e, i), a = b(e, i), _e("invalid", e);
                  break;
                case "option":
                  a = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, a = H({}, i, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  ve(e, i), a = tt(e, i), _e("invalid", e);
                  break;
                default:
                  a = i;
              }
              xs(n, a), x = a;
              for (u in x) if (x.hasOwnProperty(u)) {
                var y = x[u];
                u === "style" ? Za(e, y) : u === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && Dt(e, y)) : u === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && Hn(e, y) : typeof y == "number" && Hn(e, "" + y) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? y != null && u === "onScroll" && _e("scroll", e) : y != null && Ne(e, u, y, h));
              }
              switch (n) {
                case "input":
                  z(e), V(e, i, !1);
                  break;
                case "textarea":
                  z(e), We(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + ye(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, u = i.value, u != null ? De(e, !!i.multiple, u, !1) : i.defaultValue != null && De(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = hi);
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
        return dt(t), null;
      case 6:
        if (e && t.stateNode != null) od(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Gn(ml.current), Gn(Zt.current), wi(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[Kt] = t, (u = i.nodeValue !== n) && (e = Nt, e !== null)) switch (e.tag) {
              case 3:
                fi(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && fi(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[Kt] = t, t.stateNode = i;
        }
        return dt(t), null;
      case 13:
        if (be(Le), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Pe && Bt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) cc(), Fr(), t.flags |= 98560, u = !1;
          else if (u = wi(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Kt] = t;
            } else Fr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), u = !1;
          } else Ot !== null && (Yo(Ot), Ot = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ze === 0 && (Ze = 3) : Zo())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return Br(), zo(e, t), e === null && cl(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return uo(t.type._context), dt(t), null;
      case 17:
        return kt(t.type) && xi(), dt(t), null;
      case 19:
        if (be(Le), u = t.memoizedState, u === null) return dt(t), null;
        if (i = (t.flags & 128) !== 0, h = u.rendering, h === null) if (i) jl(u, !1);
        else {
          if (Ze !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Ai(e), h !== null) {
              for (t.flags |= 128, jl(u, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) u = n, e = i, u.flags &= 14680066, h = u.alternate, h === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = h.childLanes, u.lanes = h.lanes, u.child = h.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = h.memoizedProps, u.memoizedState = h.memoizedState, u.updateQueue = h.updateQueue, u.type = h.type, e = h.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Me(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && Ve() > Pr && (t.flags |= 128, i = !0, jl(u, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Ai(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), jl(u, !0), u.tail === null && u.tailMode === "hidden" && !h.alternate && !Pe) return dt(t), null;
          } else 2 * Ve() - u.renderingStartTime > Pr && n !== 1073741824 && (t.flags |= 128, i = !0, jl(u, !1), t.lanes = 4194304);
          u.isBackwards ? (h.sibling = t.child, t.child = h) : (n = u.last, n !== null ? n.sibling = h : t.child = h, u.last = h);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = Ve(), t.sibling = null, n = Le.current, Me(Le, i ? n & 1 | 2 : n & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return Ko(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Mt & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Fh(e, t) {
    switch (ro(t), t.tag) {
      case 1:
        return kt(t.type) && xi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Br(), be(wt), be(ut), mo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return xo(t), null;
      case 13:
        if (be(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Fr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return be(Le), null;
      case 4:
        return Br(), null;
      case 10:
        return uo(t.type._context), null;
      case 22:
      case 23:
        return Ko(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Pi = !1, ft = !1, Dh = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
  function _r(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Ie(e, t, i);
    }
    else n.current = null;
  }
  function Ro(e, t, n) {
    try {
      n();
    } catch (i) {
      Ie(e, t, i);
    }
  }
  var ad = !1;
  function Wh(e, t) {
    if (Xs = ti, e = $u(), $s(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset, u = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var h = 0, x = -1, y = -1, E = 0, M = 0, P = e, N = null;
          t: for (; ; ) {
            for (var U; P !== n || a !== 0 && P.nodeType !== 3 || (x = h + a), P !== u || i !== 0 && P.nodeType !== 3 || (y = h + i), P.nodeType === 3 && (h += P.nodeValue.length), (U = P.firstChild) !== null; )
              N = P, P = U;
            for (; ; ) {
              if (P === e) break t;
              if (N === n && ++E === a && (x = h), N === u && ++M === i && (y = h), (U = P.nextSibling) !== null) break;
              P = N, N = P.parentNode;
            }
            P = U;
          }
          n = x === -1 || y === -1 ? null : { start: x, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ks = { focusedElem: e, selectionRange: n }, ti = !1, Y = t; Y !== null; ) if (t = Y, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Y = e;
    else for (; Y !== null; ) {
      t = Y;
      try {
        var X = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (X !== null) {
              var K = X.memoizedProps, Qe = X.memoizedState, k = t.stateNode, v = k.getSnapshotBeforeUpdate(t.elementType === t.type ? K : Ut(t.type, K), Qe);
              k.__reactInternalSnapshotBeforeUpdate = v;
            }
            break;
          case 3:
            var j = t.stateNode.containerInfo;
            j.nodeType === 1 ? j.textContent = "" : j.nodeType === 9 && j.documentElement && j.removeChild(j.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (L) {
        Ie(t, t.return, L);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Y = e;
        break;
      }
      Y = t.return;
    }
    return X = ad, ad = !1, X;
  }
  function Cl(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & e) === e) {
          var u = a.destroy;
          a.destroy = void 0, u !== void 0 && Ro(t, n, u);
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function zi(e, t) {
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
  function Lo(e) {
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
  function ud(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ud(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Kt], delete t[fl], delete t[qs], delete t[dh], delete t[fh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function cd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function dd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || cd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function To(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = hi));
    else if (i !== 4 && (e = e.child, e !== null)) for (To(e, t, n), e = e.sibling; e !== null; ) To(e, t, n), e = e.sibling;
  }
  function $o(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for ($o(e, t, n), e = e.sibling; e !== null; ) $o(e, t, n), e = e.sibling;
  }
  var st = null, Ht = !1;
  function Wn(e, t, n) {
    for (n = n.child; n !== null; ) fd(e, t, n), n = n.sibling;
  }
  function fd(e, t, n) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function") try {
      Xt.onCommitFiberUnmount(Kl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        ft || _r(n, t);
      case 6:
        var i = st, a = Ht;
        st = null, Wn(e, t, n), st = i, Ht = a, st !== null && (Ht ? (e = st, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : st.removeChild(n.stateNode));
        break;
      case 18:
        st !== null && (Ht ? (e = st, n = n.stateNode, e.nodeType === 8 ? Js(e.parentNode, n) : e.nodeType === 1 && Js(e, n), tl(e)) : Js(st, n.stateNode));
        break;
      case 4:
        i = st, a = Ht, st = n.stateNode.containerInfo, Ht = !0, Wn(e, t, n), st = i, Ht = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ft && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          a = i = i.next;
          do {
            var u = a, h = u.destroy;
            u = u.tag, h !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && Ro(n, t, h), a = a.next;
          } while (a !== i);
        }
        Wn(e, t, n);
        break;
      case 1:
        if (!ft && (_r(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (x) {
          Ie(n, t, x);
        }
        Wn(e, t, n);
        break;
      case 21:
        Wn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (ft = (i = ft) || n.memoizedState !== null, Wn(e, t, n), ft = i) : Wn(e, t, n);
        break;
      default:
        Wn(e, t, n);
    }
  }
  function hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Dh()), t.forEach(function(i) {
        var a = Lh.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(a, a));
      });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var a = n[i];
      try {
        var u = e, h = t, x = h;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 5:
              st = x.stateNode, Ht = !1;
              break e;
            case 3:
              st = x.stateNode.containerInfo, Ht = !0;
              break e;
            case 4:
              st = x.stateNode.containerInfo, Ht = !0;
              break e;
          }
          x = x.return;
        }
        if (st === null) throw Error(o(160));
        fd(u, h, a), st = null, Ht = !1;
        var y = a.alternate;
        y !== null && (y.return = null), a.return = null;
      } catch (E) {
        Ie(a, t, E);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) pd(t, e), t = t.sibling;
  }
  function pd(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Jt(e), i & 4) {
          try {
            Cl(3, e, e.return), zi(3, e);
          } catch (K) {
            Ie(e, e.return, K);
          }
          try {
            Cl(5, e, e.return);
          } catch (K) {
            Ie(e, e.return, K);
          }
        }
        break;
      case 1:
        Vt(t, e), Jt(e), i & 512 && n !== null && _r(n, n.return);
        break;
      case 5:
        if (Vt(t, e), Jt(e), i & 512 && n !== null && _r(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Hn(a, "");
          } catch (K) {
            Ie(e, e.return, K);
          }
        }
        if (i & 4 && (a = e.stateNode, a != null)) {
          var u = e.memoizedProps, h = n !== null ? n.memoizedProps : u, x = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            x === "input" && u.type === "radio" && u.name != null && ie(a, u), gs(x, h);
            var E = gs(x, u);
            for (h = 0; h < y.length; h += 2) {
              var M = y[h], P = y[h + 1];
              M === "style" ? Za(a, P) : M === "dangerouslySetInnerHTML" ? Dt(a, P) : M === "children" ? Hn(a, P) : Ne(a, M, P, E);
            }
            switch (x) {
              case "input":
                ee(a, u);
                break;
              case "textarea":
                pe(a, u);
                break;
              case "select":
                var N = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!u.multiple;
                var U = u.value;
                U != null ? De(a, !!u.multiple, U, !1) : N !== !!u.multiple && (u.defaultValue != null ? De(
                  a,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : De(a, !!u.multiple, u.multiple ? [] : "", !1));
            }
            a[fl] = u;
          } catch (K) {
            Ie(e, e.return, K);
          }
        }
        break;
      case 6:
        if (Vt(t, e), Jt(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, u = e.memoizedProps;
          try {
            a.nodeValue = u;
          } catch (K) {
            Ie(e, e.return, K);
          }
        }
        break;
      case 3:
        if (Vt(t, e), Jt(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          tl(t.containerInfo);
        } catch (K) {
          Ie(e, e.return, K);
        }
        break;
      case 4:
        Vt(t, e), Jt(e);
        break;
      case 13:
        Vt(t, e), Jt(e), a = e.child, a.flags & 8192 && (u = a.memoizedState !== null, a.stateNode.isHidden = u, !u || a.alternate !== null && a.alternate.memoizedState !== null || (Uo = Ve())), i & 4 && hd(e);
        break;
      case 22:
        if (M = n !== null && n.memoizedState !== null, e.mode & 1 ? (ft = (E = ft) || M, Vt(t, e), ft = E) : Vt(t, e), Jt(e), i & 8192) {
          if (E = e.memoizedState !== null, (e.stateNode.isHidden = E) && !M && (e.mode & 1) !== 0) for (Y = e, M = e.child; M !== null; ) {
            for (P = Y = M; Y !== null; ) {
              switch (N = Y, U = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Cl(4, N, N.return);
                  break;
                case 1:
                  _r(N, N.return);
                  var X = N.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    i = N, n = N.return;
                    try {
                      t = i, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (K) {
                      Ie(i, n, K);
                    }
                  }
                  break;
                case 5:
                  _r(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    md(P);
                    continue;
                  }
              }
              U !== null ? (U.return = N, Y = U) : md(P);
            }
            M = M.sibling;
          }
          e: for (M = null, P = e; ; ) {
            if (P.tag === 5) {
              if (M === null) {
                M = P;
                try {
                  a = P.stateNode, E ? (u = a.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (x = P.stateNode, y = P.memoizedProps.style, h = y != null && y.hasOwnProperty("display") ? y.display : null, x.style.display = Ka("display", h));
                } catch (K) {
                  Ie(e, e.return, K);
                }
              }
            } else if (P.tag === 6) {
              if (M === null) try {
                P.stateNode.nodeValue = E ? "" : P.memoizedProps;
              } catch (K) {
                Ie(e, e.return, K);
              }
            } else if ((P.tag !== 22 && P.tag !== 23 || P.memoizedState === null || P === e) && P.child !== null) {
              P.child.return = P, P = P.child;
              continue;
            }
            if (P === e) break e;
            for (; P.sibling === null; ) {
              if (P.return === null || P.return === e) break e;
              M === P && (M = null), P = P.return;
            }
            M === P && (M = null), P.sibling.return = P.return, P = P.sibling;
          }
        }
        break;
      case 19:
        Vt(t, e), Jt(e), i & 4 && hd(e);
        break;
      case 21:
        break;
      default:
        Vt(
          t,
          e
        ), Jt(e);
    }
  }
  function Jt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (cd(n)) {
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
            i.flags & 32 && (Hn(a, ""), i.flags &= -33);
            var u = dd(e);
            $o(e, u, a);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, x = dd(e);
            To(e, x, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (y) {
        Ie(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Nh(e, t, n) {
    Y = e, xd(e);
  }
  function xd(e, t, n) {
    for (var i = (e.mode & 1) !== 0; Y !== null; ) {
      var a = Y, u = a.child;
      if (a.tag === 22 && i) {
        var h = a.memoizedState !== null || Pi;
        if (!h) {
          var x = a.alternate, y = x !== null && x.memoizedState !== null || ft;
          x = Pi;
          var E = ft;
          if (Pi = h, (ft = y) && !E) for (Y = a; Y !== null; ) h = Y, y = h.child, h.tag === 22 && h.memoizedState !== null ? yd(a) : y !== null ? (y.return = h, Y = y) : yd(a);
          for (; u !== null; ) Y = u, xd(u), u = u.sibling;
          Y = a, Pi = x, ft = E;
        }
        gd(e);
      } else (a.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = a, Y = u) : gd(e);
    }
  }
  function gd(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ft || zi(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !ft) if (n === null) i.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : Ut(t.type, n.memoizedProps);
                i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && mc(t, u, i);
              break;
            case 3:
              var h = t.updateQueue;
              if (h !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                mc(t, h, n);
              }
              break;
            case 5:
              var x = t.stateNode;
              if (n === null && t.flags & 4) {
                n = x;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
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
                var E = t.alternate;
                if (E !== null) {
                  var M = E.memoizedState;
                  if (M !== null) {
                    var P = M.dehydrated;
                    P !== null && tl(P);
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
          ft || t.flags & 512 && Lo(t);
        } catch (N) {
          Ie(t, t.return, N);
        }
      }
      if (t === e) {
        Y = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, Y = n;
        break;
      }
      Y = t.return;
    }
  }
  function md(e) {
    for (; Y !== null; ) {
      var t = Y;
      if (t === e) {
        Y = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, Y = n;
        break;
      }
      Y = t.return;
    }
  }
  function yd(e) {
    for (; Y !== null; ) {
      var t = Y;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              zi(4, t);
            } catch (y) {
              Ie(t, n, y);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var a = t.return;
              try {
                i.componentDidMount();
              } catch (y) {
                Ie(t, a, y);
              }
            }
            var u = t.return;
            try {
              Lo(t);
            } catch (y) {
              Ie(t, u, y);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Lo(t);
            } catch (y) {
              Ie(t, h, y);
            }
        }
      } catch (y) {
        Ie(t, t.return, y);
      }
      if (t === e) {
        Y = null;
        break;
      }
      var x = t.sibling;
      if (x !== null) {
        x.return = t.return, Y = x;
        break;
      }
      Y = t.return;
    }
  }
  var Bh = Math.ceil, Ri = Be.ReactCurrentDispatcher, Io = Be.ReactCurrentOwner, Rt = Be.ReactCurrentBatchConfig, Ee = 0, lt = null, Xe = null, ot = 0, Mt = 0, br = En(0), Ze = 0, El = null, qn = 0, Li = 0, Oo = 0, Sl = null, Ct = null, Uo = 0, Pr = 1 / 0, un = null, Ti = !1, Ho = null, Nn = null, $i = !1, Bn = null, Ii = 0, Al = 0, Vo = null, Oi = -1, Ui = 0;
  function gt() {
    return (Ee & 6) !== 0 ? Ve() : Oi !== -1 ? Oi : Oi = Ve();
  }
  function Mn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ee & 2) !== 0 && ot !== 0 ? ot & -ot : ph.transition !== null ? (Ui === 0 && (Ui = du()), Ui) : (e = Fe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : wu(e.type)), e);
  }
  function Qt(e, t, n, i) {
    if (50 < Al) throw Al = 0, Vo = null, Error(o(185));
    Zr(e, n, i), ((Ee & 2) === 0 || e !== lt) && (e === lt && ((Ee & 2) === 0 && (Li |= n), Ze === 4 && _n(e, ot)), Et(e, i), n === 1 && Ee === 0 && (t.mode & 1) === 0 && (Pr = Ve() + 500, mi && An()));
  }
  function Et(e, t) {
    var n = e.callbackNode;
    pf(e, t);
    var i = Jl(e, e === lt ? ot : 0);
    if (i === 0) n !== null && au(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && au(n), t === 1) e.tag === 0 ? hh(wd.bind(null, e)) : ic(wd.bind(null, e)), uh(function() {
        (Ee & 6) === 0 && An();
      }), n = null;
      else {
        switch (fu(i)) {
          case 1:
            n = Cs;
            break;
          case 4:
            n = uu;
            break;
          case 16:
            n = Xl;
            break;
          case 536870912:
            n = cu;
            break;
          default:
            n = Xl;
        }
        n = Dd(n, vd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function vd(e, t) {
    if (Oi = -1, Ui = 0, (Ee & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (zr() && e.callbackNode !== n) return null;
    var i = Jl(e, e === lt ? ot : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Hi(e, i);
    else {
      t = i;
      var a = Ee;
      Ee |= 2;
      var u = jd();
      (lt !== e || ot !== t) && (un = null, Pr = Ve() + 500, tr(e, t));
      do
        try {
          bh();
          break;
        } catch (x) {
          kd(e, x);
        }
      while (!0);
      ao(), Ri.current = u, Ee = a, Xe !== null ? t = 0 : (lt = null, ot = 0, t = Ze);
    }
    if (t !== 0) {
      if (t === 2 && (a = Es(e), a !== 0 && (i = a, t = Qo(e, a))), t === 1) throw n = El, tr(e, 0), _n(e, i), Et(e, Ve()), n;
      if (t === 6) _n(e, i);
      else {
        if (a = e.current.alternate, (i & 30) === 0 && !Mh(a) && (t = Hi(e, i), t === 2 && (u = Es(e), u !== 0 && (i = u, t = Qo(e, u))), t === 1)) throw n = El, tr(e, 0), _n(e, i), Et(e, Ve()), n;
        switch (e.finishedWork = a, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            nr(e, Ct, un);
            break;
          case 3:
            if (_n(e, i), (i & 130023424) === i && (t = Uo + 500 - Ve(), 10 < t)) {
              if (Jl(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & i) !== i) {
                gt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Gs(nr.bind(null, e, Ct, un), t);
              break;
            }
            nr(e, Ct, un);
            break;
          case 4:
            if (_n(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, a = -1; 0 < i; ) {
              var h = 31 - $t(i);
              u = 1 << h, h = t[h], h > a && (a = h), i &= ~u;
            }
            if (i = a, i = Ve() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Bh(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = Gs(nr.bind(null, e, Ct, un), i);
              break;
            }
            nr(e, Ct, un);
            break;
          case 5:
            nr(e, Ct, un);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Et(e, Ve()), e.callbackNode === n ? vd.bind(null, e) : null;
  }
  function Qo(e, t) {
    var n = Sl;
    return e.current.memoizedState.isDehydrated && (tr(e, t).flags |= 256), e = Hi(e, t), e !== 2 && (t = Ct, Ct = n, t !== null && Yo(t)), e;
  }
  function Yo(e) {
    Ct === null ? Ct = e : Ct.push.apply(Ct, e);
  }
  function Mh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var a = n[i], u = a.getSnapshot;
          a = a.value;
          try {
            if (!It(u(), a)) return !1;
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
  function _n(e, t) {
    for (t &= ~Oo, t &= ~Li, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function wd(e) {
    if ((Ee & 6) !== 0) throw Error(o(327));
    zr();
    var t = Jl(e, 0);
    if ((t & 1) === 0) return Et(e, Ve()), null;
    var n = Hi(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Es(e);
      i !== 0 && (t = i, n = Qo(e, i));
    }
    if (n === 1) throw n = El, tr(e, 0), _n(e, t), Et(e, Ve()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, nr(e, Ct, un), Et(e, Ve()), null;
  }
  function Xo(e, t) {
    var n = Ee;
    Ee |= 1;
    try {
      return e(t);
    } finally {
      Ee = n, Ee === 0 && (Pr = Ve() + 500, mi && An());
    }
  }
  function er(e) {
    Bn !== null && Bn.tag === 0 && (Ee & 6) === 0 && zr();
    var t = Ee;
    Ee |= 1;
    var n = Rt.transition, i = Fe;
    try {
      if (Rt.transition = null, Fe = 1, e) return e();
    } finally {
      Fe = i, Rt.transition = n, Ee = t, (Ee & 6) === 0 && An();
    }
  }
  function Ko() {
    Mt = br.current, be(br);
  }
  function tr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, ah(n)), Xe !== null) for (n = Xe.return; n !== null; ) {
      var i = n;
      switch (ro(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && xi();
          break;
        case 3:
          Br(), be(wt), be(ut), mo();
          break;
        case 5:
          xo(i);
          break;
        case 4:
          Br();
          break;
        case 13:
          be(Le);
          break;
        case 19:
          be(Le);
          break;
        case 10:
          uo(i.type._context);
          break;
        case 22:
        case 23:
          Ko();
      }
      n = n.return;
    }
    if (lt = e, Xe = e = bn(e.current, null), ot = Mt = t, Ze = 0, El = null, Oo = Li = qn = 0, Ct = Sl = null, Zn !== null) {
      for (t = 0; t < Zn.length; t++) if (n = Zn[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var a = i.next, u = n.pending;
        if (u !== null) {
          var h = u.next;
          u.next = a, i.next = h;
        }
        n.pending = i;
      }
      Zn = null;
    }
    return e;
  }
  function kd(e, t) {
    do {
      var n = Xe;
      try {
        if (ao(), Fi.current = Bi, Di) {
          for (var i = Te.memoizedState; i !== null; ) {
            var a = i.queue;
            a !== null && (a.pending = null), i = i.next;
          }
          Di = !1;
        }
        if (Jn = 0, rt = Ke = Te = null, yl = !1, vl = 0, Io.current = null, n === null || n.return === null) {
          Ze = 1, El = t, Xe = null;
          break;
        }
        e: {
          var u = e, h = n.return, x = n, y = t;
          if (t = ot, x.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var E = y, M = x, P = M.tag;
            if ((M.mode & 1) === 0 && (P === 0 || P === 11 || P === 15)) {
              var N = M.alternate;
              N ? (M.updateQueue = N.updateQueue, M.memoizedState = N.memoizedState, M.lanes = N.lanes) : (M.updateQueue = null, M.memoizedState = null);
            }
            var U = Qc(h);
            if (U !== null) {
              U.flags &= -257, Yc(U, h, x, u, t), U.mode & 1 && Vc(u, E, t), t = U, y = E;
              var X = t.updateQueue;
              if (X === null) {
                var K = /* @__PURE__ */ new Set();
                K.add(y), t.updateQueue = K;
              } else X.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Vc(u, E, t), Zo();
                break e;
              }
              y = Error(o(426));
            }
          } else if (Pe && x.mode & 1) {
            var Qe = Qc(h);
            if (Qe !== null) {
              (Qe.flags & 65536) === 0 && (Qe.flags |= 256), Yc(Qe, h, x, u, t), so(Mr(y, x));
              break e;
            }
          }
          u = y = Mr(y, x), Ze !== 4 && (Ze = 2), Sl === null ? Sl = [u] : Sl.push(u), u = h;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var k = Uc(u, y, t);
                gc(u, k);
                break e;
              case 1:
                x = y;
                var v = u.type, j = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || j !== null && typeof j.componentDidCatch == "function" && (Nn === null || !Nn.has(j)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var L = Hc(u, x, t);
                  gc(u, L);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        Ed(n);
      } catch (q) {
        t = q, Xe === n && n !== null && (Xe = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function jd() {
    var e = Ri.current;
    return Ri.current = Bi, e === null ? Bi : e;
  }
  function Zo() {
    (Ze === 0 || Ze === 3 || Ze === 2) && (Ze = 4), lt === null || (qn & 268435455) === 0 && (Li & 268435455) === 0 || _n(lt, ot);
  }
  function Hi(e, t) {
    var n = Ee;
    Ee |= 2;
    var i = jd();
    (lt !== e || ot !== t) && (un = null, tr(e, t));
    do
      try {
        _h();
        break;
      } catch (a) {
        kd(e, a);
      }
    while (!0);
    if (ao(), Ee = n, Ri.current = i, Xe !== null) throw Error(o(261));
    return lt = null, ot = 0, Ze;
  }
  function _h() {
    for (; Xe !== null; ) Cd(Xe);
  }
  function bh() {
    for (; Xe !== null && !lf(); ) Cd(Xe);
  }
  function Cd(e) {
    var t = Fd(e.alternate, e, Mt);
    e.memoizedProps = e.pendingProps, t === null ? Ed(e) : Xe = t, Io.current = null;
  }
  function Ed(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ah(n, t, Mt), n !== null) {
          Xe = n;
          return;
        }
      } else {
        if (n = Fh(n, t), n !== null) {
          n.flags &= 32767, Xe = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ze = 6, Xe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Xe = t;
        return;
      }
      Xe = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function nr(e, t, n) {
    var i = Fe, a = Rt.transition;
    try {
      Rt.transition = null, Fe = 1, Ph(e, t, n, i);
    } finally {
      Rt.transition = a, Fe = i;
    }
    return null;
  }
  function Ph(e, t, n, i) {
    do
      zr();
    while (Bn !== null);
    if ((Ee & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (xf(e, u), e === lt && (Xe = lt = null, ot = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || $i || ($i = !0, Dd(Xl, function() {
      return zr(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = Rt.transition, Rt.transition = null;
      var h = Fe;
      Fe = 1;
      var x = Ee;
      Ee |= 4, Io.current = null, Wh(e, n), pd(n, e), th(Ks), ti = !!Xs, Ks = Xs = null, e.current = n, Nh(n), sf(), Ee = x, Fe = h, Rt.transition = u;
    } else e.current = n;
    if ($i && ($i = !1, Bn = e, Ii = a), u = e.pendingLanes, u === 0 && (Nn = null), uf(n.stateNode), Et(e, Ve()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ti) throw Ti = !1, e = Ho, Ho = null, e;
    return (Ii & 1) !== 0 && e.tag !== 0 && zr(), u = e.pendingLanes, (u & 1) !== 0 ? e === Vo ? Al++ : (Al = 0, Vo = e) : Al = 0, An(), null;
  }
  function zr() {
    if (Bn !== null) {
      var e = fu(Ii), t = Rt.transition, n = Fe;
      try {
        if (Rt.transition = null, Fe = 16 > e ? 16 : e, Bn === null) var i = !1;
        else {
          if (e = Bn, Bn = null, Ii = 0, (Ee & 6) !== 0) throw Error(o(331));
          var a = Ee;
          for (Ee |= 4, Y = e.current; Y !== null; ) {
            var u = Y, h = u.child;
            if ((Y.flags & 16) !== 0) {
              var x = u.deletions;
              if (x !== null) {
                for (var y = 0; y < x.length; y++) {
                  var E = x[y];
                  for (Y = E; Y !== null; ) {
                    var M = Y;
                    switch (M.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Cl(8, M, u);
                    }
                    var P = M.child;
                    if (P !== null) P.return = M, Y = P;
                    else for (; Y !== null; ) {
                      M = Y;
                      var N = M.sibling, U = M.return;
                      if (ud(M), M === E) {
                        Y = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = U, Y = N;
                        break;
                      }
                      Y = U;
                    }
                  }
                }
                var X = u.alternate;
                if (X !== null) {
                  var K = X.child;
                  if (K !== null) {
                    X.child = null;
                    do {
                      var Qe = K.sibling;
                      K.sibling = null, K = Qe;
                    } while (K !== null);
                  }
                }
                Y = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && h !== null) h.return = u, Y = h;
            else e: for (; Y !== null; ) {
              if (u = Y, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Cl(9, u, u.return);
              }
              var k = u.sibling;
              if (k !== null) {
                k.return = u.return, Y = k;
                break e;
              }
              Y = u.return;
            }
          }
          var v = e.current;
          for (Y = v; Y !== null; ) {
            h = Y;
            var j = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && j !== null) j.return = h, Y = j;
            else e: for (h = v; Y !== null; ) {
              if (x = Y, (x.flags & 2048) !== 0) try {
                switch (x.tag) {
                  case 0:
                  case 11:
                  case 15:
                    zi(9, x);
                }
              } catch (q) {
                Ie(x, x.return, q);
              }
              if (x === h) {
                Y = null;
                break e;
              }
              var L = x.sibling;
              if (L !== null) {
                L.return = x.return, Y = L;
                break e;
              }
              Y = x.return;
            }
          }
          if (Ee = a, An(), Xt && typeof Xt.onPostCommitFiberRoot == "function") try {
            Xt.onPostCommitFiberRoot(Kl, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        Fe = n, Rt.transition = t;
      }
    }
    return !1;
  }
  function Sd(e, t, n) {
    t = Mr(n, t), t = Uc(e, t, 1), e = Dn(e, t, 1), t = gt(), e !== null && (Zr(e, 1, t), Et(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Sd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Sd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Nn === null || !Nn.has(i))) {
          e = Mr(n, e), e = Hc(t, e, 1), t = Dn(t, e, 1), e = gt(), t !== null && (Zr(t, 1, e), Et(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function zh(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = gt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ot & n) === n && (Ze === 4 || Ze === 3 && (ot & 130023424) === ot && 500 > Ve() - Uo ? tr(e, 0) : Oo |= n), Et(e, t);
  }
  function Ad(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Gl, Gl <<= 1, (Gl & 130023424) === 0 && (Gl = 4194304)));
    var n = gt();
    e = sn(e, t), e !== null && (Zr(e, t, n), Et(e, n));
  }
  function Rh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ad(e, n);
  }
  function Lh(e, t) {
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
    i !== null && i.delete(t), Ad(e, n);
  }
  var Fd;
  Fd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || wt.current) jt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return jt = !1, Sh(e, t, n);
      jt = (e.flags & 131072) !== 0;
    }
    else jt = !1, Pe && (t.flags & 1048576) !== 0 && sc(t, vi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        bi(e, t), e = t.pendingProps;
        var a = Er(t, ut.current);
        Nr(t, n), a = wo(null, t, i, e, a, n);
        var u = ko();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, kt(i) ? (u = !0, gi(t)) : u = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, ho(t), a.updater = Mi, t.stateNode = a, a._reactInternals = t, Fo(t, i, e, n), t = Bo(null, t, i, !0, u, n)) : (t.tag = 0, Pe && u && no(t), xt(null, t, a, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (bi(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = $h(i), e = Ut(i, e), a) {
            case 0:
              t = No(null, t, i, e, n);
              break e;
            case 1:
              t = qc(null, t, i, e, n);
              break e;
            case 11:
              t = Xc(null, t, i, e, n);
              break e;
            case 14:
              t = Kc(null, t, i, Ut(i.type, e), n);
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
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ut(i, a), No(e, t, i, a, n);
      case 1:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ut(i, a), qc(e, t, i, a, n);
      case 3:
        e: {
          if (ed(t), e === null) throw Error(o(387));
          i = t.pendingProps, u = t.memoizedState, a = u.element, xc(e, t), Si(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, u.isDehydrated) if (u = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            a = Mr(Error(o(423)), t), t = td(e, t, i, n, a);
            break e;
          } else if (i !== a) {
            a = Mr(Error(o(424)), t), t = td(e, t, i, n, a);
            break e;
          } else for (Bt = Cn(t.stateNode.containerInfo.firstChild), Nt = t, Pe = !0, Ot = null, n = hc(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Fr(), i === a) {
              t = an(e, t, n);
              break e;
            }
            xt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return yc(t), e === null && io(t), i = t.type, a = t.pendingProps, u = e !== null ? e.memoizedProps : null, h = a.children, Zs(i, a) ? h = null : u !== null && Zs(i, u) && (t.flags |= 32), Jc(e, t), xt(e, t, h, n), t.child;
      case 6:
        return e === null && io(t), null;
      case 13:
        return nd(e, t, n);
      case 4:
        return po(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Dr(t, null, i, n) : xt(e, t, i, n), t.child;
      case 11:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ut(i, a), Xc(e, t, i, a, n);
      case 7:
        return xt(e, t, t.pendingProps, n), t.child;
      case 8:
        return xt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return xt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, a = t.pendingProps, u = t.memoizedProps, h = a.value, Me(ji, i._currentValue), i._currentValue = h, u !== null) if (It(u.value, h)) {
            if (u.children === a.children && !wt.current) {
              t = an(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var x = u.dependencies;
            if (x !== null) {
              h = u.child;
              for (var y = x.firstContext; y !== null; ) {
                if (y.context === i) {
                  if (u.tag === 1) {
                    y = on(-1, n & -n), y.tag = 2;
                    var E = u.updateQueue;
                    if (E !== null) {
                      E = E.shared;
                      var M = E.pending;
                      M === null ? y.next = y : (y.next = M.next, M.next = y), E.pending = y;
                    }
                  }
                  u.lanes |= n, y = u.alternate, y !== null && (y.lanes |= n), co(
                    u.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (u.tag === 10) h = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (h = u.return, h === null) throw Error(o(341));
              h.lanes |= n, x = h.alternate, x !== null && (x.lanes |= n), co(h, n, t), h = u.sibling;
            } else h = u.child;
            if (h !== null) h.return = u;
            else for (h = u; h !== null; ) {
              if (h === t) {
                h = null;
                break;
              }
              if (u = h.sibling, u !== null) {
                u.return = h.return, h = u;
                break;
              }
              h = h.return;
            }
            u = h;
          }
          xt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, i = t.pendingProps.children, Nr(t, n), a = Pt(a), i = i(a), t.flags |= 1, xt(e, t, i, n), t.child;
      case 14:
        return i = t.type, a = Ut(i, t.pendingProps), a = Ut(i.type, a), Kc(e, t, i, a, n);
      case 15:
        return Zc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ut(i, a), bi(e, t), t.tag = 1, kt(i) ? (e = !0, gi(t)) : e = !1, Nr(t, n), Ic(t, i, a), Fo(t, i, a, n), Bo(null, t, i, !0, e, n);
      case 19:
        return ld(e, t, n);
      case 22:
        return Gc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Dd(e, t) {
    return ou(e, t);
  }
  function Th(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lt(e, t, n, i) {
    return new Th(e, t, n, i);
  }
  function Go(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function $h(e) {
    if (typeof e == "function") return Go(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === He) return 11;
      if (e === Ft) return 14;
    }
    return 2;
  }
  function bn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Lt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Vi(e, t, n, i, a, u) {
    var h = 2;
    if (i = e, typeof e == "function") Go(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case xe:
        return rr(n.children, a, u, t);
      case re:
        h = 8, a |= 8;
        break;
      case Ge:
        return e = Lt(12, n, t, a | 2), e.elementType = Ge, e.lanes = u, e;
      case Ye:
        return e = Lt(13, n, t, a), e.elementType = Ye, e.lanes = u, e;
      case $e:
        return e = Lt(19, n, t, a), e.elementType = $e, e.lanes = u, e;
      case ke:
        return Qi(n, a, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Je:
            h = 10;
            break e;
          case Ue:
            h = 9;
            break e;
          case He:
            h = 11;
            break e;
          case Ft:
            h = 14;
            break e;
          case qe:
            h = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Lt(h, n, t, a), t.elementType = e, t.type = i, t.lanes = u, t;
  }
  function rr(e, t, n, i) {
    return e = Lt(7, e, i, t), e.lanes = n, e;
  }
  function Qi(e, t, n, i) {
    return e = Lt(22, e, i, t), e.elementType = ke, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Jo(e, t, n) {
    return e = Lt(6, e, null, t), e.lanes = n, e;
  }
  function qo(e, t, n) {
    return t = Lt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Ih(e, t, n, i, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ss(0), this.expirationTimes = Ss(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ss(0), this.identifierPrefix = i, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function ea(e, t, n, i, a, u, h, x, y) {
    return e = new Ih(e, t, n, x, y), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = Lt(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ho(u), e;
  }
  function Oh(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: oe, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function Wd(e) {
    if (!e) return Sn;
    e = e._reactInternals;
    e: {
      if (Vn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (kt(t.type)) {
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
      if (kt(n)) return rc(e, n, t);
    }
    return t;
  }
  function Nd(e, t, n, i, a, u, h, x, y) {
    return e = ea(n, i, !0, e, a, u, h, x, y), e.context = Wd(null), n = e.current, i = gt(), a = Mn(n), u = on(i, a), u.callback = t ?? null, Dn(n, u, a), e.current.lanes = a, Zr(e, a, i), Et(e, i), e;
  }
  function Yi(e, t, n, i) {
    var a = t.current, u = gt(), h = Mn(a);
    return n = Wd(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(u, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Dn(a, t, h), e !== null && (Qt(e, a, h, u), Ei(e, a, h)), h;
  }
  function Xi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Bd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ta(e, t) {
    Bd(e, t), (e = e.alternate) && Bd(e, t);
  }
  function Uh() {
    return null;
  }
  var Md = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function na(e) {
    this._internalRoot = e;
  }
  Ki.prototype.render = na.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Yi(e, t, null, null);
  }, Ki.prototype.unmount = na.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      er(function() {
        Yi(null, e, null, null);
      }), t[tn] = null;
    }
  };
  function Ki(e) {
    this._internalRoot = e;
  }
  Ki.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = xu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < wn.length && t !== 0 && t < wn[n].priority; n++) ;
      wn.splice(n, 0, e), n === 0 && yu(e);
    }
  };
  function ra(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Zi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function _d() {
  }
  function Hh(e, t, n, i, a) {
    if (a) {
      if (typeof i == "function") {
        var u = i;
        i = function() {
          var E = Xi(h);
          u.call(E);
        };
      }
      var h = Nd(t, i, e, 0, null, !1, !1, "", _d);
      return e._reactRootContainer = h, e[tn] = h.current, cl(e.nodeType === 8 ? e.parentNode : e), er(), h;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof i == "function") {
      var x = i;
      i = function() {
        var E = Xi(y);
        x.call(E);
      };
    }
    var y = ea(e, 0, !1, null, null, !1, !1, "", _d);
    return e._reactRootContainer = y, e[tn] = y.current, cl(e.nodeType === 8 ? e.parentNode : e), er(function() {
      Yi(t, y, n, i);
    }), y;
  }
  function Gi(e, t, n, i, a) {
    var u = n._reactRootContainer;
    if (u) {
      var h = u;
      if (typeof a == "function") {
        var x = a;
        a = function() {
          var y = Xi(h);
          x.call(y);
        };
      }
      Yi(t, h, e, a);
    } else h = Hh(n, t, e, a, i);
    return Xi(h);
  }
  hu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Kr(t.pendingLanes);
          n !== 0 && (As(t, n | 1), Et(t, Ve()), (Ee & 6) === 0 && (Pr = Ve() + 500, An()));
        }
        break;
      case 13:
        er(function() {
          var i = sn(e, 1);
          if (i !== null) {
            var a = gt();
            Qt(i, e, 1, a);
          }
        }), ta(e, 1);
    }
  }, Fs = function(e) {
    if (e.tag === 13) {
      var t = sn(e, 134217728);
      if (t !== null) {
        var n = gt();
        Qt(t, e, 134217728, n);
      }
      ta(e, 134217728);
    }
  }, pu = function(e) {
    if (e.tag === 13) {
      var t = Mn(e), n = sn(e, t);
      if (n !== null) {
        var i = gt();
        Qt(n, e, t, i);
      }
      ta(e, t);
    }
  }, xu = function() {
    return Fe;
  }, gu = function(e, t) {
    var n = Fe;
    try {
      return Fe = e, t();
    } finally {
      Fe = n;
    }
  }, vs = function(e, t, n) {
    switch (t) {
      case "input":
        if (ee(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var a = pi(i);
              if (!a) throw Error(o(90));
              B(i), ee(i, a);
            }
          }
        }
        break;
      case "textarea":
        pe(e, n);
        break;
      case "select":
        t = n.value, t != null && De(e, !!n.multiple, t, !1);
    }
  }, eu = Xo, tu = er;
  var Vh = { usingClientEntryPoint: !1, Events: [hl, jr, pi, Ja, qa, Xo] }, Fl = { findFiberByHostInstance: Qn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Qh = { bundleType: Fl.bundleType, version: Fl.version, rendererPackageName: Fl.rendererPackageName, rendererConfig: Fl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Be.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = iu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Fl.findFiberByHostInstance || Uh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ji = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ji.isDisabled && Ji.supportsFiber) try {
      Kl = Ji.inject(Qh), Xt = Ji;
    } catch {
    }
  }
  return St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Vh, St.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ra(t)) throw Error(o(200));
    return Oh(e, t, null, n);
  }, St.createRoot = function(e, t) {
    if (!ra(e)) throw Error(o(299));
    var n = !1, i = "", a = Md;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = ea(e, 1, !1, null, null, n, !1, i, a), e[tn] = t.current, cl(e.nodeType === 8 ? e.parentNode : e), new na(t);
  }, St.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = iu(t), e = e === null ? null : e.stateNode, e;
  }, St.flushSync = function(e) {
    return er(e);
  }, St.hydrate = function(e, t, n) {
    if (!Zi(t)) throw Error(o(200));
    return Gi(null, e, t, !0, n);
  }, St.hydrateRoot = function(e, t, n) {
    if (!ra(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, a = !1, u = "", h = Md;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Nd(t, null, e, 1, n ?? null, a, !1, u, h), e[tn] = t.current, cl(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Ki(t);
  }, St.render = function(e, t, n) {
    if (!Zi(t)) throw Error(o(200));
    return Gi(null, e, t, !1, n);
  }, St.unmountComponentAtNode = function(e) {
    if (!Zi(e)) throw Error(o(40));
    return e._reactRootContainer ? (er(function() {
      Gi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[tn] = null;
      });
    }), !0) : !1;
  }, St.unstable_batchedUpdates = Xo, St.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!Zi(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Gi(e, t, n, !1, i);
  }, St.version = "18.3.1-next-f1338f8080-20240426", St;
}
var Id;
function np() {
  if (Id) return sa.exports;
  Id = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (s) {
        console.error(s);
      }
  }
  return l(), sa.exports = tp(), sa.exports;
}
var Od;
function rp() {
  if (Od) return qi;
  Od = 1;
  var l = np();
  return qi.createRoot = l.createRoot, qi.hydrateRoot = l.hydrateRoot, qi;
}
var lp = rp();
let On = null, c0;
const xa = new Promise((l) => c0 = l), ip = (l) => {
  On || c0(l.connection), On = l;
}, sp = (l) => {
  var s;
  return ((s = On == null ? void 0 : On.states[l]) == null ? void 0 : s.attributes.friendly_name) ?? l;
};
class bl extends Error {
  constructor(s, o) {
    super(s), this.code = o;
  }
}
const d0 = (l) => {
  const { message: s, code: o } = l ?? {};
  return o === "unknown_command" || o === "not_found" ? new bl("Presence Pro is not running yet", o) : !s || typeof o != "string" ? new bl("The connection to Home Assistant was lost", "connection") : new bl(s, o);
}, Rn = async (l, s = {}) => {
  try {
    return await ((On == null ? void 0 : On.connection) ?? await xa).sendMessagePromise({ type: l, ...s });
  } catch (o) {
    throw d0(o);
  }
}, es = (l, s, o, c = {}) => Rn("call_service", { domain: l, service: s, service_data: c, target: { entity_id: o } }), vt = {
  onConnection: async (l, s) => (await xa).addEventListener(l, s),
  /** Has to be called again after a lost connection. */
  subscribe: async (l) => {
    try {
      await (await xa).subscribeMessage(l, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (s) {
      throw d0(s);
    }
  },
  getPlan: () => Rn("presence_pro/plan/get"),
  savePlan: (l, s, o = !1) => Rn("presence_pro/plan/save", { plan: l, revision: s, replace: o }),
  applyPlan: (l) => Rn("presence_pro/plan/apply", { revision: l }),
  importable: () => Rn("presence_pro/import"),
  areas: () => Rn("config/area_registry/list"),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (l) => {
    const s = await Rn("search/related", { item_type: "entity", item_id: l });
    return ["automation", "script", "scene", "group"].flatMap((o) => s[o] ?? []);
  },
  changeSetting: (l, s, o) => {
    const c = l.entities[s.key];
    switch (s.control) {
      case "number":
        return es("number", "set_value", c, { value: o });
      case "select":
        return es("select", "select_option", c, { option: o });
      case "button":
        return es("button", "press", c);
      default:
        return es(s.control, o ? "turn_on" : "turn_off", c);
    }
  },
  history: async (l, s, o) => {
    const c = await Rn("history/history_during_period", {
      start_time: new Date(s).toISOString(),
      end_time: new Date(o).toISOString(),
      entity_ids: l,
      include_start_time_state: !0,
      significant_changes_only: !1,
      minimal_response: !0,
      no_attributes: !0
    });
    return Object.fromEntries(Object.entries(c).map(([d, f]) => [d, f.map((p) => [p.lc ?? p.lu, p.s])]));
  }
};
var Z = Fa();
const f0 = ["regular", "exclusion"], op = ["single", "double", "sliding", "opening"], ap = (l, s) => ({
  id: l,
  name: s,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class up extends Error {
}
const ir = 100, Da = 15, h0 = 3600, p0 = 120, x0 = 720, Ud = 1e6, Tt = (l, s) => {
  throw new up(`${l} ${s}`);
}, Ln = (l, s) => l !== null && typeof l == "object" && !Array.isArray(l) ? l : Tt(s, "must be an object"), Tn = (l, s, o, c) => Array.isArray(l) ? l.length > o ? Tt(s, `has more than ${o} items`) : l.map((d, f) => c(d, `${s}[${f}]`)) : Tt(s, "must be a list"), lr = (l, s, o = 100) => typeof l == "string" && l.length <= o ? l : Tt(s, `must be text of at most ${o} characters`), ua = (l, s) => lr(l, s) || Tt(s, "must not be empty"), mt = (l, s, o = -Ud, c = Ud) => typeof l == "number" && Number.isFinite(l) && l >= o && l <= c ? l : Tt(s, `must be a number between ${o} and ${c}`), ts = (l, s, o) => o.includes(l) ? l : Tt(s, `must be one of ${o.join(", ")}`), cp = (l, s) => {
  const o = Ln(l, s);
  return { x: mt(o.x, `${s}.x`), y: mt(o.y, `${s}.y`) };
}, Hd = (l, s, o) => {
  const c = Tn(l, s, o, cp);
  return c.length >= 3 ? c : Tt(s, "needs at least 3 points");
}, Vd = (l, s) => ({
  areaId: l.areaId == null ? null : lr(l.areaId, `${s}.areaId`),
  offDelay: l.offDelay === void 0 ? Da : mt(l.offDelay, `${s}.offDelay`, 0, h0)
}), g0 = (l) => {
  const s = Ln(l, "plan");
  s.version !== 2 && Tt("plan.version", "must be 2");
  const o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), d = (p, m) => {
    const g = ua(p, m);
    return o.has(g) && Tt(m, "is used twice"), o.add(g), g;
  };
  return { version: 2, floors: Tn(s.floors, "plan.floors", 50, (p, m) => {
    const g = Ln(p, m), F = Tn(g.sensors, `${m}.sensors`, 100, (A, S) => {
      const C = Ln(A, S), G = ua(C.id, `${S}.id`);
      return c.has(G) && Tt(`${S}.id`, "is placed twice"), c.add(G), {
        id: G,
        x: mt(C.x, `${S}.x`),
        y: mt(C.y, `${S}.y`),
        rotation: mt(C.rotation, `${S}.rotation`, -360, 360)
      };
    });
    return {
      id: d(g.id, `${m}.id`),
      name: lr(g.name, `${m}.name`),
      rooms: Tn(g.rooms, `${m}.rooms`, 200, (A, S) => {
        const C = Ln(A, S), G = Hd(C.points, `${S}.points`, ir);
        return {
          id: d(C.id, `${S}.id`),
          name: lr(C.name, `${S}.name`),
          points: G,
          material: lr(C.material, `${S}.material`),
          doors: Tn(C.doors, `${S}.doors`, 100, (R, D) => {
            const I = Ln(R, D), fe = mt(I.segment, `${D}.segment`, 0, G.length - 1);
            return Number.isInteger(fe) || Tt(`${D}.segment`, "must be a whole number"), {
              id: d(I.id, `${D}.id`),
              segment: fe,
              position: mt(I.position, `${D}.position`, 0, 1),
              width: mt(I.width, `${D}.width`, 100, 2e4),
              style: ts(I.style, `${D}.style`, op),
              swing: ts(I.swing, `${D}.swing`, ["in", "out"]),
              hinge: ts(I.hinge, `${D}.hinge`, ["left", "right"])
            };
          }),
          hold: C.hold === void 0 ? p0 : mt(C.hold, `${S}.hold`, 0, x0),
          ...Vd(C, S)
        };
      }),
      furniture: Tn(g.furniture, `${m}.furniture`, 1e3, (A, S) => {
        const C = Ln(A, S);
        return {
          id: d(C.id, `${S}.id`),
          typeId: lr(C.typeId, `${S}.typeId`),
          x: mt(C.x, `${S}.x`),
          y: mt(C.y, `${S}.y`),
          width: mt(C.width, `${S}.width`, 10, 5e4),
          depth: mt(C.depth, `${S}.depth`, 10, 5e4),
          rotation: mt(C.rotation, `${S}.rotation`, -360, 360),
          mirrored: C.mirrored === !0
        };
      }),
      sensors: F,
      zones: Tn(g.zones, `${m}.zones`, 1e3, (A, S) => {
        const C = Ln(A, S);
        return {
          id: d(C.id, `${S}.id`),
          name: lr(C.name, `${S}.name`),
          type: ts(C.type, `${S}.type`, f0),
          points: Hd(C.points, `${S}.points`, ir),
          sensorIds: C.sensorIds == null ? null : Tn(C.sensorIds, `${S}.sensorIds`, 100, ua),
          ...Vd(C, S)
        };
      })
    };
  }) };
}, ze = (l, s) => ({ x: l.x + s.x, y: l.y + s.y }), sr = (l, s) => ({ x: l.x - s.x, y: l.y - s.y }), ht = (l, s) => Math.hypot(l.x - s.x, l.y - s.y), or = (l, s) => {
  const o = s * Math.PI / 180, c = Math.cos(o), d = Math.sin(o);
  return { x: l.x * c - l.y * d, y: l.x * d + l.y * c };
}, dp = (l, s, o) => ze(or(sr(l, s), o), s), Tr = (l) => {
  const s = (l % 360 + 360) % 360;
  return s > 180 ? s - 360 : s;
}, fp = (l, s, o) => ze(or(o, l.rotation + s), l), m0 = (l) => or({ x: 0, y: 1 }, l), pn = (l) => {
  let s = 1 / 0, o = 1 / 0, c = -1 / 0, d = -1 / 0;
  for (const f of l)
    s = Math.min(s, f.x), o = Math.min(o, f.y), c = Math.max(c, f.x), d = Math.max(d, f.y);
  return { minX: s, minY: o, maxX: c, maxY: d };
}, xn = (l) => {
  let s = 0;
  return l.forEach((o, c) => {
    const d = l[(c + 1) % l.length];
    s += o.x * d.y - d.x * o.y;
  }), s / 2;
}, Ir = (l, s) => {
  let o = !1;
  for (let c = 0, d = s.length - 1; c < s.length; d = c++) {
    const f = s[c], p = s[d];
    f.y > l.y != p.y > l.y && l.x < (p.x - f.x) * (l.y - f.y) / (p.y - f.y) + f.x && (o = !o);
  }
  return o;
}, hp = (l, s, o) => {
  const c = sr(o, s), d = c.x * c.x + c.y * c.y, f = d === 0 ? 0 : Math.min(1, Math.max(0, ((l.x - s.x) * c.x + (l.y - s.y) * c.y) / d)), p = { x: s.x + c.x * f, y: s.y + c.y * f };
  return { point: p, t: f, distance: ht(l, p) };
}, y0 = (l) => {
  const s = xn(l);
  if (Math.abs(s) > 1) {
    let f = 0, p = 0;
    l.forEach((g, F) => {
      const A = l[(F + 1) % l.length], S = g.x * A.y - A.x * g.y;
      f += (g.x + A.x) * S, p += (g.y + A.y) * S;
    });
    const m = { x: f / (6 * s), y: p / (6 * s) };
    if (Ir(m, l)) return m;
  }
  const o = pn(l);
  let c = { x: (o.minX + o.maxX) / 2, y: (o.minY + o.maxY) / 2 }, d = 0;
  for (let f = 1; f < 10; f++) {
    const p = o.minY + (o.maxY - o.minY) * f / 10, m = [];
    l.forEach((g, F) => {
      const A = l[(F + 1) % l.length];
      g.y > p != A.y > p && m.push(g.x + (p - g.y) / (A.y - g.y) * (A.x - g.x));
    }), m.sort((g, F) => g - F);
    for (let g = 0; g + 1 < m.length; g += 2)
      m[g + 1] - m[g] > d && (d = m[g + 1] - m[g], c = { x: (m[g] + m[g + 1]) / 2, y: p });
  }
  return c;
}, pp = (l, s, o, c) => {
  const d = or(sr(l, s), -s.rotation), f = Math.hypot(d.x, d.y);
  return f > o ? !1 : f < 1 ? !0 : Math.abs(Math.atan2(d.x, d.y) * 180 / Math.PI) <= c / 2;
}, v0 = (l, s = 20) => {
  const o = pn(l), c = [];
  for (let d = 0; d < s; d++)
    for (let f = 0; f < s; f++) {
      const p = {
        x: o.minX + (d + 0.5) / s * (o.maxX - o.minX),
        y: o.minY + (f + 0.5) / s * (o.maxY - o.minY)
      };
      Ir(p, l) && c.push(p);
    }
  return c;
}, xp = (l, s, o, c) => {
  const d = v0(l);
  return d.length === 0 ? 0 : d.filter((f) => pp(f, s, o, c)).length / d.length;
}, ns = (l, s, o) => (s.x - l.x) * (o.y - l.y) - (s.y - l.y) * (o.x - l.x), gp = (l) => {
  const s = l.length;
  for (let o = 0; o < s; o++)
    for (let c = o + 2; c < s; c++) {
      if (o === 0 && c === s - 1) continue;
      const d = l[o], f = l[(o + 1) % s], p = l[c], m = l[(c + 1) % s];
      if (ns(d, f, p) * ns(d, f, m) < 0 && ns(p, m, d) * ns(p, m, f) < 0) return !0;
    }
  return !1;
}, Wa = (l, s, o) => ({
  ...l,
  rooms: l.rooms.map((c) => c.id === s ? o(c) : c)
}), Rl = (l, s, o) => ({
  ...l,
  zones: l.zones.map((c) => c.id === s ? { ...c, ...o } : c)
}), Pl = (l, s, o) => ({
  ...l,
  sensors: l.sensors.map((c) => c.id === s ? { ...c, ...o } : c)
}), zl = (l, s, o) => ({
  ...l,
  furniture: l.furniture.map((c) => c.id === s ? { ...c, ...o } : c)
}), mp = (l, s, o) => ({
  ...l,
  rooms: l.rooms.map((c) => ({ ...c, doors: c.doors.map((d) => d.id === s ? { ...d, ...o } : d) }))
}), dr = (l, s) => {
  const o = l.points[s], c = l.points[(s + 1) % l.points.length];
  return { a: o, b: c, length: ht(o, c) };
}, Na = (l, s, o) => {
  const c = o > 0 ? s / o / 2 : 1;
  return c >= 0.5 ? 0.5 : Math.min(1 - c, Math.max(c, l));
}, w0 = (l, s) => {
  const { a: o, b: c } = dr(l, s.segment);
  return { x: o.x + (c.x - o.x) * s.position, y: o.y + (c.y - o.y) * s.position };
}, us = (l, s, o) => {
  let c = null;
  const d = (f) => f.id === o ? 2 : Ir(s, f.points) ? 1 : 0;
  for (const f of [...l].sort((p, m) => d(m) - d(p)))
    f.points.forEach((p, m) => {
      const { a: g, b: F } = dr(f, m), A = hp(s, g, F);
      (!c || A.distance < c.distance - 1) && (c = { room: f, segment: m, position: A.t, point: A.point, distance: A.distance });
    });
  return c;
}, k0 = (l, s, o, c) => {
  const d = l.rooms.find((g) => g.doors.some((F) => F.id === s.id)), f = us(l.rooms, o, d == null ? void 0 : d.id);
  if (!f || f.distance > c) return null;
  const { length: p } = dr(f.room, f.segment), m = { ...s, segment: f.segment, position: Na(f.position, s.width, p) };
  return {
    ...l,
    rooms: l.rooms.map((g) => {
      const F = g.doors.filter((A) => A.id !== s.id);
      return g.id === f.room.id ? { ...g, doors: [...F, m] } : { ...g, doors: F };
    })
  };
}, Ba = (l, s) => {
  const o = { ...l, points: s }, c = s.length === l.points.length;
  return {
    ...o,
    doors: l.doors.map((d) => {
      const f = c ? { segment: d.segment, position: d.position } : us([o], w0(l, d)), { length: p } = dr(o, f.segment);
      return { ...d, segment: f.segment, position: Na(f.position, d.width, p) };
    })
  };
}, yp = (l, s, o) => [...l.slice(0, s + 1), o, ...l.slice(s + 1)], Qd = (l, s) => l.length <= 3 ? l : l.filter((o, c) => c !== s), is = (l, s) => {
  const o = ht(l, s) || 1;
  return { x: (s.x - l.x) / o, y: (s.y - l.y) / o };
}, Yd = (l, s, o) => {
  const c = (s + 1) % l.length, d = is(l[s], l[c]), f = o.x * -d.y + o.y * d.x, p = { x: -d.y * f, y: d.x * f };
  return l.map((m, g) => g === s || g === c ? ze(m, p) : m);
}, vp = (l, s, o) => {
  const c = l.length, d = (s + 1) % c, f = (s + 2) % c, p = is(l[s], l[d]), m = o - ht(l[s], l[d]), g = { x: p.x * m, y: p.y * m }, F = is(l[d], l[f]), A = Math.abs(p.x * F.x + p.y * F.y) < 0.01;
  return l.map((S, C) => C === d || A && c > 3 && C === f ? ze(S, g) : S);
}, j0 = (l, s) => {
  const o = pn([l, s]);
  return [
    { x: o.minX, y: o.minY },
    { x: o.maxX, y: o.minY },
    { x: o.maxX, y: o.maxY },
    { x: o.minX, y: o.maxY }
  ];
}, C0 = (l) => l.toSorted((s, o) => Math.abs(xn(s.points)) - Math.abs(xn(o.points))), wp = (l, s) => {
  const o = m0(s.rotation), c = { x: s.x + o.x * 300, y: s.y + o.y * 300 };
  return C0(l.rooms).find((d) => Ir(c, d.points));
}, Tl = (l, s) => {
  const o = v0(s.points);
  let c, d = 0;
  for (const f of C0(l.rooms)) {
    const p = o.filter((m) => Ir(m, f.points)).length;
    p > d && ([c, d] = [f, p]);
  }
  return c;
}, Ma = (l, s) => ({
  furniture: new Set(l.furniture.filter((o) => Ir(o, s.points)).map((o) => o.id)),
  sensors: new Set(l.sensors.filter((o) => {
    var c;
    return ((c = wp(l, o)) == null ? void 0 : c.id) === s.id;
  }).map((o) => o.id)),
  zones: new Set(l.zones.filter((o) => {
    var c;
    return ((c = Tl(l, o)) == null ? void 0 : c.id) === s.id;
  }).map((o) => o.id))
}), E0 = (l, s, o, c, d) => ({
  ...l,
  rooms: l.rooms.map((f) => f.id === s ? { ...f, points: f.points.map(c) } : f),
  furniture: l.furniture.map(
    (f) => o.furniture.has(f.id) ? { ...f, ...c(f), rotation: Tr(f.rotation + d) } : f
  ),
  sensors: l.sensors.map(
    (f) => o.sensors.has(f.id) ? { ...f, ...c(f), rotation: Tr(f.rotation + d) } : f
  ),
  zones: l.zones.map((f) => o.zones.has(f.id) ? { ...f, points: f.points.map(c) } : f)
}), _a = (l, s, o, c) => E0(l, s, o, (d) => ({ x: d.x + c.x, y: d.y + c.y }), 0), Xd = 1e3, kp = (l, s, o) => {
  const c = new Set(o);
  return s.reduce((d, f) => {
    const [p] = f.rooms, m = pn(d.rooms.length > 0 ? d.rooms.flatMap((C) => C.points) : [{ x: -Xd, y: 0 }]), g = pn(p.points), F = { furniture: new Set(f.furniture.map((C) => C.id)), sensors: new Set(f.sensors.map((C) => C.id)), zones: new Set(f.zones.map((C) => C.id)) }, A = _a(f, p.id, F, { x: m.maxX + Xd - g.minX, y: m.minY - g.minY }), S = A.sensors.some((C) => c.has(C.id));
    return A.sensors.forEach((C) => c.add(C.id)), {
      ...d,
      rooms: [...d.rooms, ...A.rooms],
      furniture: [...d.furniture, ...A.furniture],
      sensors: S ? d.sensors : [...d.sensors, ...A.sensors],
      zones: S ? d.zones : [...d.zones, ...A.zones]
    };
  }, l);
}, jp = (l, s, o) => {
  const c = l.rooms.find((m) => m.id === s);
  if (!c) return l;
  const d = pn(c.points), f = { x: (d.minX + d.maxX) / 2, y: (d.minY + d.maxY) / 2 }, p = (m) => ({ x: Math.round(m.x * 10) / 10, y: Math.round(m.y * 10) / 10 });
  return E0(l, s, Ma(l, c), (m) => p(dp(m, f, o)), o);
}, S0 = (l, s, o) => {
  const c = us(l, s);
  if (!c || c.distance > o) return null;
  const { room: d, segment: f } = c, p = xn(d.points) > 0 ? 1 : -1, m = d.points.length, g = (C) => {
    const { a: G, b: R } = dr(d, C), D = is(G, R);
    return { x: -D.y * p, y: D.x * p };
  }, F = [f, (f + 1) % m].find((C) => ht(d.points[C], c.point) <= o), A = F === void 0 ? c.point : d.points[F], S = F === void 0 ? g(f) : ze(g((F + m - 1) % m), g(F));
  return { x: A.x, y: A.y, rotation: Tr(Math.atan2(-S.x, S.y) * 180 / Math.PI) };
}, Cp = { regular: "Zone", exclusion: "Exclusion" }, ba = (l) => Cp[l], $l = (l) => {
  let s = l;
  const o = /* @__PURE__ */ new Set(), c = (d) => (o.add(d), () => o.delete(d));
  return {
    get: () => s,
    set: (d) => {
      s = { ...s, ...d }, o.forEach((f) => f());
    },
    subscribe: c,
    use: (d) => Z.useSyncExternalStore(c, () => d(s))
  };
}, Or = () => (
  // crypto.randomUUID only exists on https, and many Home Assistant installs are plain http.
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (l) => l.toString(16).padStart(2, "0")).join("")
), Ep = 500, Sp = 5e3, se = $l({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let Un = 0, gn = null, ga, Nl = null, cr = null;
const ma = "presence-pro-unsaved", Ap = () => {
  try {
    const l = JSON.parse(localStorage.getItem(ma) ?? "null");
    return l && { plan: g0(l.plan), revision: l.revision };
  } catch {
    return null;
  }
}, cs = () => {
  try {
    const { plan: l } = se.get();
    Il() ? localStorage.setItem(ma, JSON.stringify({ plan: l, revision: Un })) : localStorage.removeItem(ma);
  } catch {
  }
}, ss = async (l = !1) => {
  const { plan: s, save: o } = se.get();
  if (Nl) return Nl;
  if (!(cr || !s || o === "conflict")) {
    if (s === gn) {
      o === "failed" && se.set({ save: "saved", error: null });
      return;
    }
    Nl = Fp(s, l).finally(() => Nl = null), await Nl, se.get().save === "saved" && se.get().plan !== gn && Ur();
  }
}, Fp = async (l, s) => {
  se.set({ save: "saving" });
  try {
    Un = (await vt.savePlan(l, Un, s)).revision, gn = l, se.set({ save: "saved", error: null });
  } catch (o) {
    const c = o instanceof bl && o.code === "conflict";
    se.set({ save: c ? "conflict" : "failed", error: o.message }), c || Ur(Sp);
  }
  cs();
}, Pa = async () => {
  clearTimeout(ga), await ss(), Il() && await ss();
}, Dp = (l) => se.set({ applied: l }), Wp = async () => {
  await Pa();
  const { plan: l, error: s } = se.get();
  if (!l || Il()) throw new Error(s ?? "The plan could not be saved");
  try {
    await vt.applyPlan(Un);
  } catch (o) {
    throw o instanceof bl && o.code === "conflict" && (gn = null, se.set({ save: "conflict", error: o.message })), o;
  }
  se.set({ applied: l });
}, Ur = (l = Ep) => {
  clearTimeout(ga), ga = setTimeout(() => void ss(), l);
}, Il = () => se.get().plan !== gn, os = async () => {
  try {
    const l = await vt.getPlan();
    Un = l.revision, gn = l.plan, se.set({ plan: l.plan, applied: l.applied, save: "saved", error: null, past: [], future: [] });
    const s = Ap();
    if (!s) return;
    s.revision === Un ? (se.set({ plan: s.plan, past: [l.plan] }), Ur()) : (gn = null, se.set({ plan: s.plan, save: "conflict" }));
  } catch (l) {
    se.set({ save: "failed", error: l.message });
  }
}, A0 = async () => {
  if (!se.get().plan) return os();
  const l = await vt.getPlan();
  if (l.revision !== Un && !Il()) return os();
  se.set({ applied: l.applied });
}, Np = async () => {
  gn = se.get().plan, cs(), await os();
}, Bp = async () => {
  Un = (await vt.getPlan()).revision, gn = null, se.set({ save: "failed" }), await ss(!0);
}, Ll = (l) => {
  const { plan: s, past: o } = se.get();
  if (!s) return;
  const c = l(s);
  c !== s && (se.set({ plan: c, past: [...o, s].slice(-100), future: [] }), Ur());
}, Oe = (l, s) => Ll((o) => F0(o, l, s)), F0 = (l, s, o) => {
  const c = l.floors.map((d) => d.id === s ? o(d) : d);
  return c.some((d, f) => d !== l.floors[f]) ? { ...l, floors: c } : l;
}, Mp = () => {
  cr = se.get().plan;
}, _p = (l, s) => {
  cr && se.set({ plan: F0(cr, l, s) });
}, Kd = (l) => {
  const s = cr;
  if (cr = null, !s) return;
  const { plan: o, past: c } = se.get();
  l ? o !== s && se.set({ past: [...c, s].slice(-100), future: [] }) : se.set({ plan: s }), Ur();
}, D0 = (l, s) => {
  const o = se.get(), c = o[l].at(-1);
  !c || !o.plan || cr || (se.set({
    plan: c,
    [l]: o[l].slice(0, -1),
    [s]: [...o[s], o.plan]
  }), Ur());
}, W0 = () => D0("past", "future"), ya = () => D0("future", "past"), bp = (l, s) => Ll((o) => ({ ...o, floors: [...o.floors, ap(l, s)] })), Pp = 3e3, zp = { people: [], ghosts: [], areas: {} }, de = $l({ online: !1, error: null, sensors: null, states: {}, tracking: zp, entities: {} }), Rp = (l) => {
  switch (l.type) {
    case "init":
      return de.set({ online: !0, error: null, sensors: l.sensors, states: l.states, tracking: l.live, entities: l.entities });
    case "states": {
      const s = { ...de.get().states };
      for (const [o, c] of Object.entries(l.states))
        c ? s[o] = c : delete s[o];
      return de.set({ states: s });
    }
    case "live":
      return de.set({ tracking: l });
    case "applied":
      return Dp(l.plan), void A0().catch(() => {
      });
    case "stopped":
      return de.set({ online: !1 }), void as();
  }
};
let _l = 0;
const as = async () => {
  const l = ++_l;
  try {
    await vt.subscribe((s) => l === _l && Rp(s)), await A0();
  } catch (s) {
    if (l !== _l) return;
    de.set({ online: !1, error: s.message }), setTimeout(() => l === _l && void as(), Pp);
  }
}, Lp = async () => {
  await vt.onConnection("disconnected", () => {
    _l++, de.set({ online: !1, error: null });
  }), await vt.onConnection("ready", () => void as()), await as();
}, Tp = (l) => de.use((s) => l ? s.states[l] : void 0), za = (l) => de.use((s) => {
  var o;
  return (o = s.sensors) == null ? void 0 : o.find((c) => c.id === l);
}), $p = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, va = (l) => {
  const s = Number(l == null ? void 0 : l.state);
  return l && l.state !== "" && Number.isFinite(s) ? s * ($p[l.unit ?? "mm"] ?? 1) : null;
}, Ip = (l) => !l || l.state === "unavailable", Hr = (l, s) => !l.online || !s || Ip(l.states[s.entities.presence ?? s.entities.target1X]), N0 = (l) => l.disabled.includes("installationAngle"), wa = (l, s) => {
  var d;
  const o = s.entities.installationAngle;
  if (!o) return N0(s) ? null : 0;
  const c = Number((d = l[o]) == null ? void 0 : d.state);
  return l[o] && Number.isFinite(c) ? c : null;
}, B0 = (l, s) => va(l[s.entities.maxDistance]) || s.maxRangeMm, Op = 0.6, ka = (l, s) => {
  var p, m, g, F, A;
  const o = (S) => l[s.entities[S]], c = (S, C, G) => {
    var I, fe;
    const R = s.settings.find((ue) => ue.key === S), D = (fe = (I = o(S)) == null ? void 0 : I.options) == null ? void 0 : fe.find((ue) => C.test(ue));
    return R && D ? [{ setting: R, value: D, why: G }] : [];
  }, d = Number(((m = /\d+/.exec(((p = o("targetUpdateRate")) == null ? void 0 : p.state) ?? "")) == null ? void 0 : m[0]) ?? 1), f = Number(((F = /[\d.]+(?=s)/.exec(((g = o("updateSpeed")) == null ? void 0 : g.state) ?? "")) == null ? void 0 : F[0]) ?? 0.3);
  return [
    ...((A = o("trackingBehaviour")) == null ? void 0 : A.state) === "None" ? c("trackingBehaviour", /position/i, "It does not send positions, so Presence Pro sees nobody here.") : [],
    ...d * f > Op ? c("targetUpdateRate", /^every update$/i, "It sends positions too slowly to follow someone who walks.") : []
  ];
}, M0 = (l, s, o, c) => {
  const d = [];
  for (let f = 1; f <= s.targets; f++) {
    const { [`target${f}X`]: p, [`target${f}Y`]: m } = s.entities, g = p ? va(c(p)) : null, F = m ? va(c(m)) : null;
    g === null || F === null || g === 0 && F === 0 || d.push({ key: `${l.id}-${f}`, sensorId: l.id, at: fp(l, o, { x: g, y: F }) });
  }
  return d;
}, Ra = (l, s) => l.flatMap((o) => {
  var f;
  const c = (f = s.sensors) == null ? void 0 : f.find((p) => p.id === o.id), d = c ? wa(s.states, c) : null;
  return !c || d === null || Hr(s, c) ? [] : M0(o, c, d, (p) => s.states[p]);
}), Up = (l, s) => l.online ? l.tracking.people.filter((o) => o.floor === s) : [], Hp = 36e5, Vp = 6e4, Qp = 9 * 6e4, La = {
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
}, Re = $l(La);
let dn = null, ja = [], rs = 0, $n = null;
const Yp = 200, Ta = () => {
  clearTimeout($n == null ? void 0 : $n.timer), $n == null || $n.abort.abort(), $n = null;
}, Xp = (l) => (de.get().sensors ?? []).filter((s) => l.sensors.some((o) => o.id === s.id)), Kp = (l, s) => {
  var d;
  if (!l) return;
  let o = 0, c = l.length;
  for (; o < c; ) {
    const f = o + c >> 1;
    l[f][0] * 1e3 <= s ? o = f + 1 : c = f;
  }
  return (d = l[o - 1]) == null ? void 0 : d[1];
}, _0 = (l, s) => {
  const o = [];
  return (l ?? []).forEach(([c, d], f) => {
    d === "on" && o.push([c * 1e3, l[f + 1] ? l[f + 1][0] * 1e3 : s]);
  }), o;
}, Ca = async (l, s = 24) => {
  const o = Xp(l), c = [l, ...l.rooms, ...l.zones].flatMap((m) => de.get().entities[`${m.id}-occupancy`] ?? []);
  ja = o.flatMap(
    (m) => Object.entries(m.entities).flatMap(([g, F]) => /^(target\d+(X|Y)|installationAngle)$/.test(g) ? [F] : [])
  ), dn = null, Ta();
  const d = ++rs, f = Date.now(), p = f - s * Hp;
  if (Re.set({ ...La, open: !0, loading: c.length > 0, hours: s, start: p, end: f }), c.length !== 0)
    try {
      const m = await vt.history(c, p, f);
      d === rs && Re.set({ occupancy: m, loading: !1 });
    } catch (m) {
      d === rs && Re.set({ error: m.message, loading: !1 });
    }
}, ds = () => {
  Re.get().open && (rs++, Ta(), dn = null, Re.set(La));
}, Zd = (l) => {
  var c;
  const s = de.get().states, o = {};
  for (const d of [Re.get().occupancy, (dn == null ? void 0 : dn.rows) ?? {}])
    for (const f of Object.keys(d)) o[f] = { unit: (c = s[f]) == null ? void 0 : c.unit, state: Kp(d[f], l) ?? "unknown" };
  Re.set({ at: l, states: o });
}, Rr = (l) => {
  const { start: s, end: o } = Re.get(), c = Math.min(o, Math.max(s, l));
  if (Zd(c), dn && c >= dn.from && c <= dn.to) return;
  Ta();
  const d = c - Vp, f = Math.max(Math.min(o, c + Qp), d + 1e3), p = new AbortController();
  Re.set({ loading: !0, error: null }), $n = { timer: setTimeout(async () => {
    try {
      const g = ja.length > 0 ? await vt.history(ja, d, f) : {};
      if (p.signal.aborted) return;
      dn = { from: d, to: f, rows: g }, Re.set({ loading: !1 }), Zd(Re.get().at ?? c);
    } catch (g) {
      p.signal.aborted || Re.set({ error: g.message, loading: !1, playing: !1 });
    }
  }, Yp), abort: p };
}, ca = (l) => {
  const { occupancy: s, end: o, at: c } = Re.get(), d = c ?? o, p = Object.values(s).flatMap((m) => _0(m, o).map(([g]) => g)).filter((m) => l === 1 ? m > d + 500 : m < d - 500);
  return p.length === 0 ? null : l === 1 ? Math.min(...p) : Math.max(...p);
};
setInterval(() => {
  const { playing: l, loading: s, at: o, end: c, speed: d } = Re.get();
  !l || s || o === null || (o >= c ? Re.set({ playing: !1 }) : Rr(o + 100 * d));
}, 100);
const Vr = (l) => {
  const s = de.use((d) => d.entities[`${l}-occupancy`]), o = Re.use((d) => {
    var f;
    return d.states ? ((f = d.states[s ?? ""]) == null ? void 0 : f.state) ?? "unknown" : void 0;
  }), c = de.use((d) => d.online ? d.tracking.areas[l] ?? null : null);
  return o === void 0 ? c : o === "on" ? 1 : o === "off" ? 0 : null;
}, Ol = { kind: "select" }, b0 = "presence-pro-view", Zp = () => {
  try {
    return JSON.parse(localStorage.getItem(b0) ?? "{}");
  } catch {
    return {};
  }
}, $ = $l({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...Zp(),
  selection: null,
  corner: null,
  tool: Ol,
  draft: [],
  dialog: null,
  trails: !1,
  raw: !1,
  menuButton: !1,
  fit: 0,
  notice: null
});
$.subscribe(() => {
  const { mode: l, floorId: s, snap: o, coverage: c, furniture: d } = $.get();
  try {
    localStorage.setItem(b0, JSON.stringify({ mode: l, floorId: s, snap: o, coverage: c, furniture: d }));
  } catch {
  }
});
const Ul = (l) => {
  l !== "live" && ds(), $.set({ mode: l, tool: Ol, draft: [], selection: null, corner: null });
}, fr = (l) => $.set({ tool: l, draft: [], selection: null, corner: null }), $a = () => $.set({ tool: Ol, draft: [] }), yt = (l, s) => $.set({ selection: { kind: l, id: s }, corner: null, tool: Ol, draft: [] }), $r = () => $.set({ selection: null, corner: null }), Ia = (l) => {
  ds(), $.set({ floorId: l, selection: null, corner: null, tool: Ol, draft: [], fit: $.get().fit + 1 });
};
let Gd;
const At = (l, s = !1) => {
  clearTimeout(Gd), $.set({ notice: { text: l, bad: s } }), Gd = setTimeout(() => $.set({ notice: null }), s ? 9e3 : 4e3);
}, P0 = (l, s) => (l == null ? void 0 : l.floors.find((o) => o.id === s)) ?? (l == null ? void 0 : l.floors[0]) ?? null, ls = () => P0(se.get().plan, $.get().floorId), z0 = () => {
  const l = $.use((s) => s.floorId);
  return se.use((s) => P0(s.plan, l));
}, Jd = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], fs = (l, s) => {
  const o = (l == null ? void 0 : l.floors.flatMap((c) => c.sensors).findIndex((c) => c.id === s)) ?? -1;
  return o < 0 ? "#80868f" : Jd[o % Jd.length];
}, R0 = (l, s) => {
  const o = Or();
  Oe(l.id, (c) => ({
    ...c,
    rooms: [...c.rooms, { id: o, name: `Room ${c.rooms.length + 1}`, points: s, material: "none", doors: [], areaId: null, offDelay: Da, hold: p0 }]
  })), yt("room", o);
}, L0 = (l, s, o) => {
  const c = Or(), d = `${ba(s)} ${l.zones.filter((f) => f.type === s).length + 1}`;
  Oe(l.id, (f) => ({
    ...f,
    zones: [...f.zones, { id: c, name: d, type: s, points: o, areaId: null, offDelay: Da, sensorIds: null }]
  })), yt("zone", c);
}, Gp = (l, s, o, c) => {
  var f;
  if ((f = se.get().plan) != null && f.floors.some((p) => p.sensors.some((m) => m.id === s))) return yt("sensor", s);
  const d = S0(l.rooms, o, c) ?? { x: o.x, y: o.y, rotation: 0 };
  Oe(l.id, (p) => ({ ...p, sensors: [...p.sensors, { id: s, ...d }] })), yt("sensor", s);
}, Jp = (l, s, o, c) => {
  const d = Or(), f = $.get().snap ? 50 : 1, [p, m] = [c.x, c.y].map((g) => Math.round(g / f) * f);
  Oe(l.id, (g) => ({
    ...g,
    furniture: [...g.furniture, { id: d, typeId: s, x: p, y: m, ...o, rotation: 0, mirrored: !1 }]
  })), yt("furniture", d);
}, qp = (l, s, o) => {
  const c = Or(), d = k0(l, { id: c, width: 800, style: "single", swing: "in", hinge: "left" }, s, o);
  return d ? (Oe(l.id, () => d), yt("door", c), !0) : !1;
}, T0 = (l, s) => {
  const o = l.furniture.find((d) => d.id === s);
  if (!o) return;
  const c = { ...o, id: Or(), x: o.x + 200, y: o.y + 200 };
  Oe(l.id, (d) => ({ ...d, furniture: [...d.furniture, c] })), yt("furniture", c.id);
}, Oa = [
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
], ex = new Map(Oa.map((l) => [l.id, l])), tx = (l) => {
  var s;
  return ((s = ex.get(l)) == null ? void 0 : s.label) ?? "Furniture";
}, nx = [
  { id: "living-room", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "office", label: "Office" },
  { id: "dining", label: "Kitchen and dining" },
  { id: "all", label: "Other" }
], Bl = (l, s, o) => {
  const c = [
    ...l.rooms.filter((d) => !s.has(d.id)).flatMap((d) => d.points),
    ...o ? l.zones.filter((d) => !s.has(d.id)).flatMap((d) => d.points) : []
  ];
  return { xs: c.map((d) => d.x), ys: c.map((d) => d.y) };
}, qd = (l, s) => l.rooms.filter((o) => s(o.id)).flatMap((o) => o.doors.map((c) => w0(o, c))), e0 = (l, s, o) => {
  let c = null;
  for (const d of l)
    for (const f of s) {
      const p = f - d;
      Math.abs(p) <= o && (!c || Math.abs(p) < Math.abs(c.shift)) && (c = { shift: p, line: f });
    }
  return c;
}, t0 = (l, s) => s > 0 ? Math.round(l / s) * s - l : 0, rx = (l, s, o, c) => {
  const d = e0(l.map((p) => p.x), s.xs, o), f = e0(l.map((p) => p.y), s.ys, o);
  return {
    delta: { x: (d == null ? void 0 : d.shift) ?? t0(l[0].x, c), y: (f == null ? void 0 : f.shift) ?? t0(l[0].y, c) },
    x: (d == null ? void 0 : d.line) ?? null,
    y: (f == null ? void 0 : f.line) ?? null
  };
}, da = {
  // ========== BEDROOM ==========
  "bed-single": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "20", width: "70", height: "25", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "3" })
  ] }),
  "bed-double": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "15", width: "94", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "15", x2: "50", y2: "95", stroke: "#D4C2B1", strokeWidth: "1", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-queen": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "14", width: "94", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-king": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "2", y: "14", width: "96", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  nightstand: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "42", width: "50", height: "16", fill: "#8B6F5C", rx: "3" })
  ] }),
  dresser: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "58", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "58", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  wardrobe: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "38", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "bed-super-king": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "14", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "2", y: "12", width: "96", height: "85", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "6", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-bunk": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "10", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "60", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  crib: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "20", width: "84", height: "60", fill: "#FFFAF5", stroke: "#E8E0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "20", y1: "0", x2: "20", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "60", y1: "0", x2: "60", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "80", y1: "0", x2: "80", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" })
  ] }),
  vanity: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "25", rx: "30", ry: "20", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  "chest-of-drawers": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "8", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "32", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "56", width: "84", height: "20", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "80", width: "84", height: "16", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "14", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "38", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "62", width: "16", height: "8", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "84", width: "16", height: "8", fill: "#8B6F5C", rx: "2" })
  ] }),
  "wardrobe-double": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "75", y1: "0", x2: "75", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "32", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "62", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "84", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "ottoman-bedroom": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8B8A8", stroke: "#B0A090", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#D8C8B8", stroke: "#C8B8A8", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "50", r: "3", fill: "#B0A090" })
  ] }),
  "changing-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8D8B8", stroke: "#90C0A0", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "20", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "78", width: "90", height: "18", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== LIVING ROOM ==========
  "sofa-2seat": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#707070", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "88", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "16", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "18", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "56", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" })
  ] }),
  "sofa-3seat": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#707070", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "20", width: "10", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "90", y: "20", width: "10", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "13", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "39", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "65", y: "30", width: "22", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "14", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "66", y: "5", width: "20", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" })
  ] }),
  "sofa-lshaped": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "55", width: "100", height: "45", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "45", height: "100", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "55", width: "100", height: "18", fill: "#3A3A3A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "18", height: "100", fill: "#3A3A3A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "75", width: "24", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "52", y: "75", width: "24", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "78", y: "75", width: "18", height: "20", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "8", width: "20", height: "24", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "35", width: "20", height: "24", fill: "#5A5A5A", stroke: "#4A4A4A", strokeWidth: "1", rx: "2" })
  ] }),
  armchair: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#3D5A87", stroke: "#2C4A6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ r.jsx("rect", { x: "82", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "35", width: "56", height: "60", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "8", width: "50", height: "28", fill: "#7A9BC8", stroke: "#5A7FB5", strokeWidth: "1", rx: "3" })
  ] }),
  "coffee-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "13", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "87", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "13", cy: "87", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "87", cy: "87", r: "4", fill: "#3A2319" })
  ] }),
  "tv-stand": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "57", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  bookshelf: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  recliner: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B5344", stroke: "#5A4234", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "85", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "18", y: "35", width: "64", height: "60", fill: "#7B6454", stroke: "#6B5344", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "8", width: "56", height: "28", fill: "#8B7464", stroke: "#6B5344", strokeWidth: "1", rx: "3" })
  ] }),
  ottoman: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "30", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "70", cy: "50", r: "4", fill: "#6E6E6E" })
  ] }),
  "side-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "80", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "80", r: "6", fill: "#3A2319" })
  ] }),
  "console-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "40", width: "90", height: "20", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "entertainment-center": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "chaise-lounge": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C85A6A", stroke: "#B84A5A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#B84A5A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "20", width: "20", height: "80", fill: "#B84A5A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "30", width: "70", height: "65", fill: "#D86A7A", stroke: "#C85A6A", strokeWidth: "1", rx: "3" })
  ] }),
  "bean-bag": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "40", fill: "#E87A5A", stroke: "#D86A4A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "35", rx: "35", ry: "25", fill: "#F88A6A", stroke: "#E87A5A", strokeWidth: "1" })
  ] }),
  "floor-lamp": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "15", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "30", width: "6", height: "60", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "20", rx: "25", ry: "18", fill: "#F5E6C8", stroke: "#E5D6B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "22", rx: "20", ry: "12", fill: "#FFFAE8" })
  ] }),
  "plant-large": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "60", width: "50", height: "38", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "35", fill: "#228B22", stroke: "#1A6B1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "35", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "65", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "25", rx: "12", ry: "18", fill: "#32AB32" })
  ] }),
  fireplace: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "25", width: "80", height: "70", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "40", width: "60", height: "50", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "75", rx: "20", ry: "15", fill: "#FF6B35" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "45", cy: "70", rx: "10", ry: "12", fill: "#FF8C42" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "55", cy: "72", rx: "8", ry: "10", fill: "#FFD166" })
  ] }),
  "storage-cabinet": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" })
  ] }),
  "room-divider": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "34", y: "0", width: "32", height: "100", fill: "#E4B584", stroke: "#C8A37A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== OFFICE ==========
  "desk-standard": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "67", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "desk-lshaped": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "70", height: "40", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "50", y: "0", width: "50", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "7", y: "10", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "63", y: "68", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" })
  ] }),
  "desk-gaming": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "70", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "8", width: "28", height: "14", fill: "#1C1C1C", rx: "3" })
  ] }),
  "chair-office": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "0", width: "60", height: "40", fill: "#2C3E50", stroke: "#1F2D3D", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "48", rx: "35", ry: "25", fill: "#3D5A7E", stroke: "#2C3E50", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "43", y: "70", width: "14", height: "18", fill: "#2C2C2C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "2", fill: "#3C3C3C" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "88", x2: "50", y2: "78", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "88", x2: "30", y2: "95", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "88", x2: "70", y2: "95", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "88", x2: "35", y2: "82", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "88", x2: "65", y2: "82", stroke: "#3C3C3C", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "30", cy: "96", r: "4", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "70", cy: "96", r: "4", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "35", cy: "81", r: "3", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "65", cy: "81", r: "3", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "76", r: "3", fill: "#1C1C1C" })
  ] }),
  "bookshelf-office": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "desk-standing": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "5", width: "35", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "5", width: "35", height: "10", fill: "#4C4C4C" })
  ] }),
  "filing-cabinet": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "36", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "67", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "15", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "46", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "77", width: "20", height: "6", fill: "#4E4E4E", rx: "2" })
  ] }),
  "printer-stand": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "10", width: "80", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "15", width: "70", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "meeting-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "conference-chair": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "0", width: "70", height: "45", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "52", rx: "38", ry: "22", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "43", y: "72", width: "14", height: "15", fill: "#3A3A3A" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "87", x2: "25", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "87", x2: "75", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "97", r: "4", fill: "#2A2A2A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "97", r: "4", fill: "#2A2A2A" })
  ] }),
  credenza: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "67", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "46", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "77", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  whiteboard: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C8C8C8", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#FFFFFF", stroke: "#D8D8D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "90", width: "100", height: "10", fill: "#A0A0A0" })
  ] }),
  "server-rack": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "26", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "47", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "68", width: "90", height: "18", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "14", r: "3", fill: "#00FF00" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "35", r: "3", fill: "#00FF00" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "56", r: "3", fill: "#FFAA00" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "77", r: "3", fill: "#00FF00" })
  ] }),
  // ========== DINING ==========
  "dining-table-4": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "14", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "86", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "14", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "86", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "dining-table-6": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "chair-dining": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "0", width: "84", height: "50", fill: "#B8936A", stroke: "#A88B6A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "64", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "45", width: "100", height: "55", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "52", width: "84", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "4" })
  ] }),
  "dining-table-8": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "35", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "65", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "14", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "35", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "65", cy: "86", r: "4", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "86", r: "4", fill: "#903000" })
  ] }),
  "dining-table-round": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "#903000" })
  ] }),
  "bar-table": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "20", width: "30", height: "60", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "25", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "bar-stool": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "25", r: "25", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "45", y: "45", width: "10", height: "35", fill: "#3C3C3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "20", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  sideboard: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "dining-bench": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "4", fill: "#B8936A" })
  ] }),
  "china-cabinet": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8C8D8", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "20", x2: "95", y2: "20", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "35", x2: "95", y2: "35", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "70", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "kitchen-island": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "15", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" })
  ] }),
  "breakfast-bar": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "5", width: "25", height: "10", fill: "#6C5043" }),
    /* @__PURE__ */ r.jsx("rect", { x: "65", y: "5", width: "25", height: "10", fill: "#6C5043" })
  ] }),
  // ========== RUGS ==========
  "rug-small-round": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#D9C8B0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#E5D6C0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#CDB8A0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#B8A890", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "none", stroke: "#B8A890", strokeWidth: "0.5" })
  ] }),
  "rug-medium-round": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C85A3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#F4E8D8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#A84832" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#8B3A26", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "30", fill: "none", stroke: "#A84832", strokeWidth: "0.5" })
  ] }),
  "rug-small-rect": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B8CA8", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#7B9CB8", stroke: "#5B7C98", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "15", width: "70", height: "70", fill: "#8BACBE" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "10", x2: "90", y2: "10", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "90", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "10", x2: "10", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "90", y1: "10", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" })
  ] }),
  "rug-medium-rect": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B3A3A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "4", y: "4", width: "92", height: "92", fill: "#D4A574", stroke: "#C09050", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "12", width: "76", height: "76", fill: "#A84848" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "50", rx: "20", ry: "15", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "80", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "80", r: "3", fill: "#D4A574" })
  ] }),
  "rug-large-rect": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C3E50", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "3", width: "94", height: "94", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "10", width: "80", height: "80", fill: "#5A7FB5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "30", width: "40", height: "40", fill: "#3D5A87", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "35", width: "30", height: "30", fill: "#7A9BC8", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "8", width: "84", height: "84", fill: "none", stroke: "#7A9BC8", strokeWidth: "0.5" })
  ] }),
  "rug-runner": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B7355", rx: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "25", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "50", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "75", width: "100", height: "20", fill: "#9A8266" }),
    /* @__PURE__ */ r.jsx("rect", { x: "2", y: "2", width: "96", height: "96", fill: "none", stroke: "#7A6345", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "3", x2: "0", y2: "8", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "12", x2: "0", y2: "17", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "92", x2: "0", y2: "97", stroke: "#6A5335", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "83", x2: "0", y2: "88", stroke: "#6A5335", strokeWidth: "1" })
  ] }),
  // ========== BATHROOM ==========
  bathtub: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "10" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "85", cy: "25", rx: "8", ry: "8", fill: "#C0C0C0" })
  ] }),
  "shower-enclosure": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "50", height: "100", fill: "#B8D8E8", stroke: "#A0C0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "20", r: "12", fill: "#C0C0C0", stroke: "#A0A0A0", strokeWidth: "1" })
  ] }),
  "shower-walk-in": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E0E0E0", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "10", fill: "#C0C0C0" }),
    /* @__PURE__ */ r.jsx("rect", { x: "75", y: "25", width: "3", height: "40", fill: "#A0A0A0" })
  ] }),
  toilet: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "0", width: "60", height: "40", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "5" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "70", rx: "35", ry: "28", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "70", rx: "25", ry: "18", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" })
  ] }),
  "sink-bathroom": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "25", ry: "15", fill: "#E8F4F8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "45", r: "5", fill: "#C0C0C0" }),
    /* @__PURE__ */ r.jsx("rect", { x: "45", y: "10", width: "10", height: "15", fill: "#C0C0C0", rx: "2" })
  ] }),
  "double-vanity": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "25", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "75", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== UTILITY / HALLWAY ==========
  "shoe-rack": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "25", x2: "100", y2: "25", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "50", x2: "100", y2: "50", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "75", x2: "100", y2: "75", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "coat-rack": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "20", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "20", width: "6", height: "70", fill: "#6C5043" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "25", x2: "20", y2: "35", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "25", x2: "80", y2: "35", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "40", x2: "25", y2: "50", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "40", x2: "75", y2: "50", stroke: "#6C5043", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "35", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "35", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "50", r: "4", fill: "#8B6F5C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "50", r: "4", fill: "#8B6F5C" })
  ] }),
  "hallway-console": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "40", width: "90", height: "55", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "65", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "umbrella-stand": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "85", rx: "30", ry: "12", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "20", width: "40", height: "65", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "20", rx: "20", ry: "8", fill: "#5C5C5C", stroke: "#4C4C4C", strokeWidth: "1" })
  ] }),
  "storage-bench": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "50", width: "90", height: "45", fill: "#C4A064", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== APPLIANCES / MISC ==========
  "washing-machine": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "20", fill: "#B8D8E8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#4A90D9" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  dryer: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "22", fill: "#3C3C3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#FF6B35" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  refrigerator: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "35", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "45", width: "90", height: "50", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "80", y: "15", width: "8", height: "15", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "80", y: "60", width: "8", height: "25", fill: "#A0A0A0", rx: "2" })
  ] }),
  "exercise-bike": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "75", x2: "50", y2: "45", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "45", x2: "75", y2: "75", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "45", x2: "50", y2: "20", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "15", width: "20", height: "10", fill: "#FF4444", rx: "3" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "45", rx: "8", ry: "5", fill: "#4C4C4C" })
  ] }),
  treadmill: ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "60", width: "90", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "65", width: "80", height: "25", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "70", y: "10", width: "20", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "75", y: "15", width: "10", height: "20", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "60", x2: "70", y2: "30", stroke: "#3C3C3C", strokeWidth: "3" })
  ] }),
  "piano-upright": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "60", width: "90", height: "35", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "50", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "60", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "70", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "80", y: "65", width: "8", height: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "45", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "65", width: "5", height: "15", fill: "#0A0A0A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "65", y: "65", width: "5", height: "15", fill: "#0A0A0A" })
  ] }),
  "piano-grand": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "50", rx: "48", ry: "45", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "70", width: "80", height: "20", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "23", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "31", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "39", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "63", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "71", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "79", y: "73", width: "6", height: "14", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "0.5" })
  ] }),
  "chest-storage": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#A06A3B", stroke: "#8B5A2B", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "45", width: "30", height: "10", fill: "#6B4A1B", rx: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "5", x2: "50", y2: "95", stroke: "#8B5A2B", strokeWidth: "2" })
  ] }),
  "floor-mirror": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "0", width: "80", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "5", width: "70", height: "90", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "10", width: "60", height: "80", fill: "#D0E8F8" })
  ] }),
  "pet-bed-small": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "35", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "35", ry: "25", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" })
  ] }),
  "pet-bed-large": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "48", ry: "40", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "38", ry: "30", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "45", rx: "25", ry: "15", fill: "#7A9BC8" })
  ] }),
  "baby-gate": ({ className: l, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: l, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "0", x2: "10", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "55", y1: "0", x2: "55", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "70", y1: "0", x2: "70", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "85", y1: "0", x2: "85", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "45", width: "100", height: "10", fill: "#D0C8C0" })
  ] })
}, $0 = (l) => {
  var o;
  const s = (o = da[l]) == null ? void 0 : o.call(da, {});
  return (s == null ? void 0 : s.props.children) ?? /* @__PURE__ */ r.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, I0 = [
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
], lx = new Map(I0.map((l) => [l.id, l.color])), ix = (l) => lx.get(l) ?? null, Lr = 90, fn = (l, s = !0) => l.map((o, c) => `${c === 0 ? "M" : "L"}${o.x} ${o.y}`).join("") + (s ? "Z" : ""), hs = ({ at: l, px: s, size: o = 12, className: c = "", children: d }) => /* @__PURE__ */ r.jsx("text", { x: l.x, y: l.y, fontSize: o * s, strokeWidth: 3 * s, className: `label ${c}`, children: d }), sx = Z.memo(({ room: l, selected: s, active: o, live: c }) => {
  const d = (Vr(l.id) ?? 0) > 0 && c, f = ix(l.material);
  return /* @__PURE__ */ r.jsxs("g", { "data-hit": o ? "room" : void 0, "data-id": l.id, className: o ? "hit" : "quiet", children: [
    /* @__PURE__ */ r.jsx("path", { d: fn(l.points), className: "room" }),
    f && /* @__PURE__ */ r.jsx("path", { d: fn(l.points), fill: f, opacity: 0.3 }),
    d && /* @__PURE__ */ r.jsx("path", { d: fn(l.points), className: "room-occupied" }),
    s && /* @__PURE__ */ r.jsx("path", { d: fn(l.points), className: "room-selected" })
  ] });
}), ox = ({ floor: l, selected: s, active: o, live: c }) => /* @__PURE__ */ r.jsx("g", { children: l.rooms.map((d) => /* @__PURE__ */ r.jsx(sx, { room: d, selected: d.id === s, active: o, live: c }, d.id)) }), ax = ({ room: l, index: s, px: o, selected: c, active: d }) => {
  const f = l.doors[s], { a: p, b: m } = dr(l, f.segment), g = Math.atan2(m.y - p.y, m.x - p.x) * 180 / Math.PI, F = p.x + (m.x - p.x) * f.position, A = p.y + (m.y - p.y) * f.position, S = f.width / 2, C = xn(l.points) > 0 ? 1 : -1, G = f.swing === "in" ? C : -C, R = (D, I, fe) => /* @__PURE__ */ r.jsx(
    "path",
    {
      d: `M${D} ${G * I}L${D} 0M${D} ${G * I}A${I} ${I} 0 0 ${D * G < 0 ? 0 : 1} ${D < 0 ? D + I : D - I} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * o
    },
    fe
  );
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${F} ${A}) rotate(${g})`, "data-hit": d ? "door" : void 0, "data-id": f.id, className: `${d ? "hit" : "quiet"} ${c ? "selected" : ""}`, children: [
    /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Lr / 2 - 2, width: f.width, height: Lr + 4, className: "door-gap" }),
    f.style === "single" && R(f.hinge === "left" ? -S : S, f.width, "leaf"),
    f.style === "double" && [R(-S, S, "l"), R(S, S, "r")],
    f.style === "sliding" && /* @__PURE__ */ r.jsx("path", { d: `M${f.hinge === "left" ? -S : 0} ${C * 20}h${S}`, className: "door-leaf", strokeWidth: 4 * o }),
    d && /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Math.max(150, 12 * o), width: f.width, height: 2 * Math.max(150, 12 * o), fill: "transparent" }),
    c && /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Lr, width: f.width, height: Lr * 2, className: "outline", strokeWidth: 2 * o })
  ] });
}, ux = Z.memo(({ floor: l, px: s, selected: o, active: c }) => /* @__PURE__ */ r.jsxs("g", { children: [
  l.rooms.map((d) => /* @__PURE__ */ r.jsx("path", { d: fn(d.points), className: "wall", strokeWidth: Math.max(Lr, 2 * s) }, d.id)),
  l.rooms.flatMap(
    (d) => d.doors.map((f, p) => /* @__PURE__ */ r.jsx(ax, { room: d, index: p, px: s, selected: f.id === o, active: c }, f.id))
  ),
  l.rooms.map((d) => {
    const f = pn(d.points);
    return (f.maxX - f.minX) / s < 60 ? null : /* @__PURE__ */ r.jsx(hs, { at: { x: y0(d.points).x, y: f.minY + 18 * s + Lr / 2 }, px: s, size: 12, className: "room-name", children: d.name }, d.id);
  })
] })), cx = Z.memo(({ floor: l, px: s, selected: o, active: c }) => /* @__PURE__ */ r.jsx("g", { opacity: c ? 1 : 0.55, children: l.furniture.map((d) => /* @__PURE__ */ r.jsxs(
  "g",
  {
    transform: `translate(${d.x} ${d.y}) rotate(${d.rotation})`,
    "data-hit": c ? "furniture" : void 0,
    "data-id": d.id,
    className: c ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ r.jsx("g", { transform: `scale(${(d.mirrored ? -1 : 1) * (d.width / 100)} ${d.depth / 100}) translate(-50 -50)`, children: $0(d.typeId) }),
      d.id === o && /* @__PURE__ */ r.jsx("rect", { x: -d.width / 2, y: -d.depth / 2, width: d.width, height: d.depth, className: "outline", strokeWidth: 2 * s })
    ]
  },
  d.id
)) })), dx = Z.memo(({ zone: l, px: s, selected: o, active: c, labels: d }) => {
  const f = (Vr(l.id) ?? 0) > 0, p = pn(l.points), m = (p.maxX - p.minX) / s;
  return /* @__PURE__ */ r.jsxs(
    "g",
    {
      "data-hit": c ? "zone" : void 0,
      "data-id": l.id,
      className: `zone zone-${l.type} ${f ? "occupied" : ""} ${o ? "selected" : ""} ${c ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ r.jsx("path", { d: fn(l.points), className: "zone-fill", strokeWidth: (o || f ? 2.5 : 1.5) * s }),
        l.type === "exclusion" && /* @__PURE__ */ r.jsx("path", { d: fn(l.points), fill: "url(#hatch)" }),
        d && m > 34 && /* @__PURE__ */ r.jsx(hs, { at: y0(l.points), px: s, size: 12, className: "zone-name", children: l.name.length * 7 > m ? `${l.name.slice(0, Math.max(2, Math.floor(m / 7) - 1))}…` : l.name })
      ]
    }
  );
}), n0 = ({ floor: l, px: s, selected: o, active: c, labels: d }) => {
  const f = [...l.zones].sort(
    (p, m) => +(p.id === o) - +(m.id === o) || Math.abs(xn(m.points)) - Math.abs(xn(p.points))
  );
  return /* @__PURE__ */ r.jsx("g", { children: f.map((p) => /* @__PURE__ */ r.jsx(
    dx,
    {
      zone: p,
      px: s,
      selected: p.id === o,
      active: c,
      labels: d
    },
    p.id
  )) });
}, fx = ({ sensor: l, px: s, strong: o }) => {
  const c = za(l.id), d = de.use((g) => c ? B0(g.states, c) : 6e3), f = ((c == null ? void 0 : c.fovDeg) ?? 120) / 2 * Math.PI / 180, p = Math.sin(f) * d, m = Math.cos(f) * d;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${l.x} ${l.y}) rotate(${l.rotation})`, className: `coverage quiet ${o ? "strong" : ""}`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 0L${p} ${m}A${d} ${d} 0 0 1 ${-p} ${m}Z`, strokeWidth: s }),
    o && /* @__PURE__ */ r.jsx("path", { d: `M0 0V${d}`, strokeWidth: s, strokeDasharray: `${6 * s} ${4 * s}`, fill: "none" })
  ] });
}, r0 = ({ floor: l, px: s, selected: o, active: c, coverage: d, part: f }) => {
  const p = se.use((g) => g.plan), m = de.use((g) => g.sensors);
  return /* @__PURE__ */ r.jsx("g", { children: l.sensors.map((g) => {
    var G;
    const F = g.id === o, A = fs(p, g.id);
    if (f === "coverage")
      return d || F ? /* @__PURE__ */ r.jsx("g", { style: { color: A }, children: /* @__PURE__ */ r.jsx(fx, { sensor: g, px: s, strong: F }) }, g.id) : null;
    const S = m0(g.rotation), C = (G = m == null ? void 0 : m.find((R) => R.id === g.id)) == null ? void 0 : G.name;
    return /* @__PURE__ */ r.jsxs("g", { style: { color: A }, "data-hit": c ? "sensor" : void 0, "data-id": g.id, className: `sensor ${c ? "hit" : "quiet"} ${F ? "selected" : ""}`, children: [
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 16 * s, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("path", { d: `M${g.x} ${g.y}l${S.x * 14 * s} ${S.y * 14 * s}`, strokeWidth: 4 * s, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 7 * s, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * s }),
      F && C && /* @__PURE__ */ r.jsx(hs, { at: { x: g.x - S.x * 26 * s, y: g.y - S.y * 22 * s }, px: s, children: C })
    ] }, g.id);
  }) });
}, hx = 5 * 6e4, px = ({ floor: l, px: s }) => {
  const o = se.use((R) => R.plan), c = de.use((R) => R), d = Re.use((R) => R.states), f = Re.use((R) => R.at), p = $.use((R) => R.trails), m = $.use((R) => R.raw), g = $.use((R) => R.mode) === "live" && d === null, F = Z.useRef(/* @__PURE__ */ new Map()), A = d ? l.sensors.flatMap((R) => {
    var fe;
    const D = (fe = c.sensors) == null ? void 0 : fe.find((ue) => ue.id === R.id), I = D ? wa(d, D) ?? wa(c.states, D) : null;
    return D && I !== null ? M0(R, D, I, (ue) => d[ue]) : [];
  }) : g && !m ? [] : Ra(l.sensors, c), S = g ? Up(c, l.id).map((R) => ({ key: R.id, at: { x: R.x, y: R.y }, sensorId: null, waits: R.waits })) : A;
  Z.useEffect(() => F.current.clear(), [p, l.id, d === null, g]);
  const C = f ?? Date.now();
  if (p)
    for (const R of S) {
      const D = F.current.get(R.key) ?? [], I = D.at(-1);
      if (!I || ht(I.p, R.at) > 60) {
        const fe = I && C - I.time < 1500 && ht(I.p, R.at) < 1500;
        D.push({ p: R.at, time: C, from: fe ? I.from : C });
      } else I.time = C;
      F.current.set(R.key, D.filter((fe) => C - fe.time < hx && fe.time <= C));
    }
  const G = (R) => R ? fs(o, R) : "var(--accent)";
  return /* @__PURE__ */ r.jsxs("g", { className: "quiet", children: [
    p && [...F.current].map(([R, D]) => /* @__PURE__ */ r.jsx(
      "path",
      {
        d: D.map(({ p: I, from: fe }, ue) => {
          var Ne;
          return `${((Ne = D[ue - 1]) == null ? void 0 : Ne.from) === fe ? "L" : "M"}${I.x} ${I.y}`;
        }).join(""),
        className: "trail",
        style: { color: G(g ? null : R.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * s
      },
      R
    )),
    g && A.map((R) => /* @__PURE__ */ r.jsx("circle", { cx: R.at.x, cy: R.at.y, r: 5 * s, fill: G(R.sensorId), opacity: 0.7 }, R.key)),
    S.map((R) => /* @__PURE__ */ r.jsxs("g", { className: R.waits ? "person waits" : "person", style: { color: G(R.sensorId), transform: `translate(${R.at.x}px, ${R.at.y}px)` }, children: [
      R.waits && /* @__PURE__ */ r.jsx("title", { children: "Still here: nobody saw them leave" }),
      /* @__PURE__ */ r.jsx("circle", { r: 17 * s, className: "person-halo" }),
      /* @__PURE__ */ r.jsx("circle", { r: 9 * s, className: "person-dot", strokeWidth: 2.5 * s })
    ] }, R.key))
  ] });
}, fa = 4e-3, l0 = 1.5, i0 = 50, xx = 10, Ea = 40, Ml = { x: null, y: null }, O0 = window.matchMedia("(pointer: coarse)").matches, ar = O0 ? 22 : 12, gx = O0 ? 10 : 4, mx = () => {
  var l;
  return $.get().dialog !== null || ((l = document.activeElement) == null ? void 0 : l.closest("input, select")) != null;
}, U0 = (l) => {
  const s = Oa.find((o) => o.id === l);
  return { width: (s == null ? void 0 : s.defaultWidth) ?? 600, depth: (s == null ? void 0 : s.defaultDepth) ?? 600 };
}, yx = () => {
  const l = z0(), { mode: s, selection: o, corner: c, tool: d, draft: f, coverage: p, furniture: m, fit: g } = $.use((z) => z), F = Z.useRef(null), [A, S] = Z.useState({ width: 0, height: 0 }), [C, G] = Z.useState({ x: 0, y: 0, scale: 0.08 }), [R, D] = Z.useState(null), [I, fe] = Z.useState(null), [ue, Ne] = Z.useState(Ml), Be = Z.useRef(C);
  Be.current = C;
  const O = Z.useRef(/* @__PURE__ */ new Map()), oe = Z.useRef(null), xe = Z.useRef(!1), re = 1 / C.scale;
  Z.useEffect(() => {
    const z = new ResizeObserver(([B]) => S({ width: B.contentRect.width, height: B.contentRect.height }));
    return z.observe(F.current), () => z.disconnect();
  }, []);
  const Ge = Z.useRef(!1), Je = Z.useRef({ request: "", size: A });
  Z.useEffect(() => {
    if (!l || A.width === 0) return;
    const z = `${l.id}/${g}`, B = Je.current;
    if (B.request === z && (B.size === A || Ge.current)) return;
    Je.current = { request: z, size: A }, Ge.current = !1;
    const _ = [...l.rooms.flatMap((ee) => ee.points), ...l.zones.flatMap((ee) => ee.points), ...l.sensors], b = _.length > 0 ? pn(_) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, J = Math.min(60, A.width * 0.08), ie = Math.min(
      0.4,
      Math.max(fa, Math.min((A.width - 2 * J) / Math.max(1, b.maxX - b.minX), (A.height - 2 * J) / Math.max(1, b.maxY - b.minY)))
    );
    G({
      scale: ie,
      x: A.width / 2 - (b.minX + b.maxX) / 2 * ie,
      y: A.height / 2 - (b.minY + b.maxY) / 2 * ie
    });
  }, [l, A, g]);
  const Ue = (z) => {
    const B = F.current.getBoundingClientRect();
    return { x: z.clientX - B.left, y: z.clientY - B.top };
  }, He = (z) => {
    const B = Be.current;
    return { x: (z.x - B.x) / B.scale, y: (z.y - B.y) / B.scale };
  }, Ye = Z.useCallback((z, B) => {
    Ge.current = !0, G((_) => {
      const b = Math.min(l0, Math.max(fa, _.scale * B)), J = b / _.scale;
      return { scale: b, x: z.x - (z.x - _.x) * J, y: z.y - (z.y - _.y) * J };
    });
  }, []);
  Z.useEffect(() => {
    const z = F.current, B = (_) => {
      _.preventDefault(), Ye(Ue(_), Math.exp(-_.deltaY * (_.ctrlKey ? 0.01 : 15e-4)));
    };
    return z.addEventListener("wheel", B, { passive: !1 }), () => z.removeEventListener("wheel", B);
  }, [Ye]);
  const $e = (z, B, _) => {
    if (!$.get().snap || _.altKey)
      return Ne(Ml), { x: 0, y: 0 };
    const b = rx(z, B, xx / Be.current.scale, i0);
    return Ne({ x: b.x, y: b.y }), b.delta;
  }, Ft = (z) => {
    const B = Bl(ls(), /* @__PURE__ */ new Set(), z === "zone"), _ = $.get().draft;
    return { xs: [...B.xs, ..._.map((b) => b.x)], ys: [...B.ys, ..._.map((b) => b.y)] };
  }, qe = (z, B, _) => {
    const b = Ue(z), J = He(b);
    let ie = !1;
    return {
      move: (ee, V) => {
        var Q;
        !ie && ht(Ue(V), b) < gx || (ie || (Q = _.begin) == null || Q.call(_), ie = !0, B(ee, sr(ee, J), V));
      },
      end: (ee) => {
        var V, Q;
        return ie ? (V = _.done) == null ? void 0 : V.call(_, ee) : (Q = _.click) == null ? void 0 : Q.call(_, ee);
      },
      cancel: () => {
        var ee;
        ie && ((ee = _.cancel) == null || ee.call(_));
      }
    };
  }, ke = (z, B) => {
    const _ = Ue(z), b = Be.current;
    return qe(
      z,
      (J, ie, ee) => {
        const V = Ue(ee);
        Ge.current = !0, G({ ...b, x: b.x + V.x - _.x, y: b.y + V.y - _.y });
      },
      { click: B }
    );
  }, T = (z, B, _, b) => qe(z, (J, ie, ee) => _p(B, (V) => _(V, ie, J, ee)), {
    begin: Mp,
    click: b,
    done: () => Kd(!0),
    cancel: () => Kd(!1)
  }), le = (z, B, _, b, J) => {
    const ie = _.kind === "room", ee = ie ? B.rooms.find((ve) => ve.id === _.id) : B.zones.find((ve) => ve.id === _.id);
    if (!ee) return null;
    const V = Bl(B, /* @__PURE__ */ new Set([_.id]), !ie), Q = ee.points, Ce = (ve) => {
      const pe = Q.filter((We, nt) => !ve.includes(nt));
      return { xs: [...V.xs, ...pe.map((We) => We.x)], ys: [...V.ys, ...pe.map((We) => We.y)] };
    }, De = (ve, pe) => ie ? Wa(ve, _.id, (We) => Ba(We, pe)) : Rl(ve, _.id, { points: pe });
    if (b === "wall") {
      const ve = (J + 1) % Q.length;
      return T(z, B.id, (pe, We, nt, at) => {
        const pt = Yd(Q, J, We), Dt = $e([pt[J]], Ce([J, ve]), at);
        return De(pe, Yd(Q, J, ze(We, Dt)));
      });
    }
    if (b === "middle" && Q.length >= ir)
      return At(`At most ${ir} corners.`, !0), null;
    const tt = b === "middle" ? J + 1 : J;
    return T(
      z,
      B.id,
      (ve, pe, We, nt) => {
        const at = ze(We, $e([We], Ce(b === "middle" ? [] : [J]), nt));
        return De(ve, b === "middle" ? yp(Q, J, at) : Q.map((pt, Dt) => Dt === tt ? at : pt));
      },
      () => $.set({ corner: b === "corner" && $.get().corner !== J ? J : null })
    );
  }, H = (z, B, _, b, J) => {
    const ie = () => yt(_, b), ee = (o == null ? void 0 : o.id) === b && o.kind === _;
    if (_ === "room" || _ === "zone") {
      if (!ee) return ke(z, ie);
      const V = Bl(B, /* @__PURE__ */ new Set([b]), _ === "zone");
      if (_ === "zone") {
        const pe = B.zones.find((We) => We.id === b).points;
        return T(z, B.id, (We, nt, at, pt) => {
          const Dt = pe.map((en) => ze(en, nt)), Hn = $e(Dt, V, pt);
          return Rl(We, b, { points: Dt.map((en) => ze(en, Hn)) });
        });
      }
      const Q = B.rooms.find((pe) => pe.id === b), Ce = Ma(B, Q), De = qd(B, (pe) => pe !== b), tt = { xs: [...V.xs, ...De.map((pe) => pe.x)], ys: [...V.ys, ...De.map((pe) => pe.y)] }, ve = [...Q.points, ...qd(B, (pe) => pe === b)];
      return T(z, B.id, (pe, We, nt, at) => {
        const pt = $e(ve.map((Dt) => ze(Dt, We)), tt, at);
        return _a(pe, b, Ce, ze(We, pt));
      });
    }
    if (_ === "door") {
      const V = B.rooms.flatMap((Q) => Q.doors).find((Q) => Q.id === b);
      return T(z, B.id, (Q, Ce, De) => k0(Q, V, De, 1 / 0) ?? Q, ie);
    }
    if (_ === "sensor") {
      const V = B.sensors.find((Q) => Q.id === b);
      return J === "turn" ? T(z, B.id, (Q, Ce, De, tt) => {
        const ve = sr(De, V);
        let pe = Math.atan2(-ve.x, ve.y) * 180 / Math.PI;
        return $.get().snap && !tt.altKey && (pe = Math.round(pe / 5) * 5), Pl(Q, b, { rotation: Tr(Math.round(pe * 10) / 10) });
      }) : T(
        z,
        B.id,
        (Q, Ce, De, tt) => {
          const ve = ze(V, Ce), pe = $e([ve], Bl(B, /* @__PURE__ */ new Set(), !1), tt);
          return Pl(Q, b, ze(ve, pe));
        },
        ie
      );
    }
    if (_ === "furniture") {
      const V = B.furniture.find((Q) => Q.id === b);
      if (J === "turn")
        return T(z, B.id, (Q, Ce, De, tt) => {
          const ve = sr(De, V);
          let pe = Math.atan2(ve.x, -ve.y) * 180 / Math.PI;
          return $.get().snap && !tt.altKey && (pe = Math.round(pe / 15) * 15), zl(Q, b, { rotation: Tr(Math.round(pe)) });
        });
      if (J === "size") {
        const [Q, Ce] = [Number(z.target instanceof Element && z.target.getAttribute("data-sx")), Number(z.target instanceof Element && z.target.getAttribute("data-sy"))], De = ze(V, or({ x: -Q * V.width / 2, y: -Ce * V.depth / 2 }, V.rotation));
        return T(z, B.id, (tt, ve, pe) => {
          const We = or(sr(pe, De), -V.rotation), nt = $.get().snap ? i0 : 10, at = Math.max(100, Math.round(We.x * Q / nt) * nt), pt = Math.max(100, Math.round(We.y * Ce / nt) * nt), Dt = ze(De, or({ x: Q * at / 2, y: Ce * pt / 2 }, V.rotation));
          return zl(tt, b, { ...Dt, width: at, depth: pt });
        });
      }
      return T(
        z,
        B.id,
        (Q, Ce, De, tt) => {
          const ve = ze(V, Ce), pe = Math.abs(V.rotation % 180) === 90, [We, nt] = pe ? [V.depth, V.width] : [V.width, V.depth], at = [{ x: ve.x - We / 2, y: ve.y - nt / 2 }, { x: ve.x + We / 2, y: ve.y + nt / 2 }];
          return zl(Q, b, ze(ve, $e(at, Bl(B, /* @__PURE__ */ new Set(), !1), tt)));
        },
        ie
      );
    }
    return null;
  }, w = (z, B, _) => {
    const b = Ea / Be.current.scale;
    switch (_.kind) {
      case "draw": {
        const J = _.what, ie = (V) => J === "room" ? R0(B, V) : L0(B, J, V), ee = Ft(J === "room" ? "room" : "zone");
        if (_.shape === "box") {
          const V = He(Ue(z)), Q = ze(V, $e([V], ee, z));
          let Ce = Q;
          return qe(
            z,
            (De, tt, ve) => {
              Ce = ze(De, $e([De], ee, ve)), fe({ a: Q, b: Ce });
            },
            {
              done: () => {
                fe(null), Math.min(Math.abs(Ce.x - Q.x), Math.abs(Ce.y - Q.y)) >= 100 && ie(j0(Q, Ce));
              },
              cancel: () => fe(null),
              click: () => At("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return ke(z, (V) => {
          const Q = $.get().draft;
          if (Q.length >= 3 && ht(V, Q[0]) * Be.current.scale < ar) return ie(Q);
          if (Q.length >= ir) return At(`At most ${ir} corners.`, !0);
          $.set({ draft: [...Q, ze(V, $e([V], ee, z))] });
        });
      }
      case "door":
        return ke(z, (J) => {
          qp(B, J, b) || At("Click on a wall to put a door there.");
        });
      case "furniture":
        return ke(z, (J) => Jp(B, _.typeId, U0(_.typeId), J));
      case "sensor":
        return ke(z, (J) => Gp(B, _.sensorId, J, b));
      case "align":
        return ke(z, (J) => W(B, _.sensorId, J));
      default:
        return ke(z, $r);
    }
  }, W = (z, B, _) => {
    const b = z.sensors.find((V) => V.id === B), J = b ? Ra([b], de.get()) : [];
    if (!b || J.length !== 1) {
      At(J.length === 0 ? "The sensor does not see anyone right now. Move a little and click again." : "The sensor sees more than one person, so it is unclear which one is you.", !0);
      return;
    }
    const ie = (V) => Math.atan2(V.y - b.y, V.x - b.x) * 180 / Math.PI, ee = Math.round(Tr(b.rotation + ie(_) - ie(J[0].at)) * 10) / 10;
    Oe(z.id, (V) => Pl(V, B, { rotation: ee })), yt("sensor", B), At(`Turned the sensor to ${ee}°. Walk around to check it.`);
  }, ce = () => {
    const [z, B] = [...O.current.values()], _ = Be.current, b = { x: (z.x + B.x) / 2, y: (z.y + B.y) / 2 }, J = Math.max(1, ht(z, B));
    return {
      move: () => {
        const [ie, ee] = [...O.current.values()];
        if (!ie || !ee) return;
        const V = Math.min(l0, Math.max(fa, _.scale * ht(ie, ee) / J)), Q = V / _.scale;
        Ge.current = !0, G({ scale: V, x: (ie.x + ee.x) / 2 - (b.x - _.x) * Q, y: (ie.y + ee.y) / 2 - (b.y - _.y) * Q });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, he = (z) => {
    var Q, Ce;
    const B = z.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const _ = ls();
    if (!_ || B.button > 1) return;
    try {
      F.current.setPointerCapture(B.pointerId);
    } catch {
    }
    if (O.current.set(B.pointerId, Ue(B)), O.current.size > 1) {
      (Q = oe.current) == null || Q.cancel(), oe.current = O.current.size === 2 ? ce() : null;
      return;
    }
    if ((Ce = oe.current) == null || Ce.cancel(), B.button === 1 || xe.current) {
      oe.current = ke(B);
      return;
    }
    const { tool: b, selection: J } = $.get();
    if (b.kind !== "select") {
      oe.current = w(B, _, b);
      return;
    }
    const ie = B.target.closest("[data-hit]"), ee = ie == null ? void 0 : ie.getAttribute("data-hit"), V = ie == null ? void 0 : ie.getAttribute("data-id");
    if (ee === "outline" && J)
      oe.current = le(B, _, J, ie.getAttribute("data-part"), Number(ie.getAttribute("data-i")));
    else if (ee && V) {
      const De = $.get().mode !== "live" && !($.get().mode === "zones" && ee === "sensor");
      oe.current = De ? H(B, _, ee, V, ie.getAttribute("data-part") ?? void 0) : ke(B, () => yt(ee, V));
    } else
      oe.current = ke(B, $r);
  }, we = (z) => {
    var J;
    const B = z.nativeEvent, _ = He(Ue(B));
    if (O.current.has(B.pointerId) && B.pointerType === "mouse" && B.buttons === 0) return me(z, !1);
    if (O.current.has(B.pointerId)) {
      O.current.set(B.pointerId, Ue(B)), (J = oe.current) == null || J.move(_, B);
      return;
    }
    const b = $.get().tool;
    b.kind === "draw" ? D(ze(_, $e([_], Ft(b.what === "room" ? "room" : "zone"), B))) : b.kind !== "select" && D(_);
  }, me = (z, B) => {
    const _ = z.nativeEvent;
    if (!O.current.delete(_.pointerId)) return;
    const b = oe.current;
    oe.current = null, B ? b == null || b.cancel() : b == null || b.end(He(Ue(_))), Ne(Ml);
  };
  if (Z.useEffect(() => {
    d.kind === "select" && (D(null), Ne(Ml));
  }, [d]), Z.useEffect(() => {
    const z = (_) => {
      var V;
      if (mx()) return;
      const b = $.get(), J = ls(), ie = _.metaKey || _.ctrlKey, ee = _.key.toLowerCase();
      if (ee === " ") {
        xe.current = !0, document.activeElement === document.body && _.preventDefault();
        return;
      }
      if (ie && (ee === "z" || ee === "y") && b.mode === "live")
        _.preventDefault();
      else if (ie && ee === "z")
        _.preventDefault(), _.shiftKey ? ya() : W0();
      else if (ie && ee === "y")
        _.preventDefault(), ya();
      else if (ie && ee === "d")
        _.preventDefault(), J && b.mode === "layout" && ((V = b.selection) == null ? void 0 : V.kind) === "furniture" && T0(J, b.selection.id);
      else {
        if (ie)
          return;
        if (ee === "escape")
          oe.current ? (oe.current.cancel(), oe.current = null, Ne(Ml)) : b.tool.kind !== "select" ? $a() : $r();
        else if (ee === "enter" && b.tool.kind === "draw") Sa();
        else if ((ee === "backspace" || ee === "delete") && b.draft.length > 0) $.set({ draft: b.draft.slice(0, -1) });
        else if (ee === "backspace" || ee === "delete")
          J && b.selection && Ua(J, b.selection);
        else if (ee.startsWith("arrow") && J && b.selection) {
          const Q = _.shiftKey ? 100 : 10, Ce = { arrowleft: { x: -Q, y: 0 }, arrowright: { x: Q, y: 0 }, arrowup: { x: 0, y: -Q }, arrowdown: { x: 0, y: Q } }[ee];
          Ce && vx(J, b.selection, Ce) && _.preventDefault();
        }
      }
    }, B = (_) => {
      _.key === " " && (xe.current = !1);
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", B), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", B);
    };
  }, []), !l) return /* @__PURE__ */ r.jsx("svg", { ref: F, className: "canvas" });
  const Ae = (o == null ? void 0 : o.kind) === "room" && s === "layout" ? l.rooms.find((z) => z.id === o.id) : (o == null ? void 0 : o.kind) === "zone" && s === "zones" ? l.zones.find((z) => z.id === o.id) : void 0, ye = (z) => (o == null ? void 0 : o.kind) === z ? o.id : null, je = d.kind === "select", et = 1e3;
  return /* @__PURE__ */ r.jsxs(
    "svg",
    {
      ref: F,
      className: `canvas ${je ? "" : "drawing"}`,
      onPointerDown: he,
      onPointerMove: we,
      onPointerUp: (z) => me(z, !1),
      onPointerCancel: (z) => me(z, !0),
      onPointerLeave: () => O.current.size === 0 && D(null),
      onDoubleClick: () => d.kind === "draw" && Sa(),
      role: "application",
      "aria-label": `Floor plan of ${l.name}`,
      children: [
        /* @__PURE__ */ r.jsxs("defs", { children: [
          /* @__PURE__ */ r.jsx("pattern", { id: "grid", width: et, height: et, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ r.jsx("path", { d: `M${et} 0H0V${et}`, className: "grid-line", strokeWidth: re }) }),
          /* @__PURE__ */ r.jsx("pattern", { id: "hatch", width: 9 * re, height: 9 * re, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ r.jsx("path", { d: `M0 0V${9 * re}`, stroke: "currentColor", strokeWidth: 2.5 * re, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ r.jsxs("g", { transform: `translate(${C.x} ${C.y}) scale(${C.scale})`, children: [
          C.scale > 0.012 && /* @__PURE__ */ r.jsx("rect", { x: -C.x * re, y: -C.y * re, width: A.width * re, height: A.height * re, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ r.jsx(ox, { floor: l, px: re, selected: ye("room"), active: je && s === "layout", live: s === "live" }),
          /* @__PURE__ */ r.jsx(r0, { part: "coverage", floor: l, px: re, selected: ye("sensor"), active: !1, coverage: p }),
          m && /* @__PURE__ */ r.jsx(cx, { floor: l, px: re, selected: ye("furniture"), active: je && s === "layout" }),
          s !== "layout" && /* @__PURE__ */ r.jsx(n0, { floor: l, px: re, selected: ye("zone"), active: je, labels: !0 }),
          /* @__PURE__ */ r.jsx(ux, { floor: l, px: re, selected: ye("door"), active: je && s === "layout" }),
          s === "layout" && /* @__PURE__ */ r.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ r.jsx(n0, { floor: l, px: re, selected: null, active: !1, labels: !1 }) }),
          Ae && /* @__PURE__ */ r.jsx(kx, { points: Ae.points, px: re, walls: o.kind === "room", chosen: c }),
          /* @__PURE__ */ r.jsx(r0, { part: "icons", floor: l, px: re, selected: ye("sensor"), active: je, coverage: p }),
          je && s === "layout" && (o == null ? void 0 : o.kind) === "furniture" && /* @__PURE__ */ r.jsx(jx, { floor: l, id: o.id, px: re }),
          je && s === "layout" && (o == null ? void 0 : o.kind) === "sensor" && /* @__PURE__ */ r.jsx(Cx, { floor: l, id: o.id, px: re }),
          /* @__PURE__ */ r.jsx(px, { floor: l, px: re }),
          /* @__PURE__ */ r.jsx(Ex, { tool: d, draft: f, hover: R, box: I, floor: l, px: re }),
          ue.x !== null && /* @__PURE__ */ r.jsx("path", { d: `M${ue.x} ${-C.y * re}v${A.height * re}`, className: "guide", strokeWidth: re }),
          ue.y !== null && /* @__PURE__ */ r.jsx("path", { d: `M${-C.x * re} ${ue.y}h${A.width * re}`, className: "guide", strokeWidth: re })
        ] }),
        /* @__PURE__ */ r.jsx(Sx, { scale: C.scale, height: A.height })
      ]
    }
  );
}, Sa = () => {
  const { tool: l, draft: s } = $.get(), o = ls(), c = s.filter((d, f) => f === 0 || ht(d, s[f - 1]) > 20);
  l.kind !== "draw" || !o || c.length < 3 || (l.what === "room" ? R0(o, c) : L0(o, l.what, c));
}, H0 = (l) => {
  const { selection: s, corner: o } = $.get();
  !s || o === null || (Oe(l.id, (c) => {
    if (s.kind === "room") return Wa(c, s.id, (f) => Ba(f, Qd(f.points, o)));
    const d = c.zones.find((f) => f.id === s.id);
    return d ? Rl(c, d.id, { points: Qd(d.points, o) }) : c;
  }), $.set({ corner: null }));
}, Ua = (l, { kind: s, id: o }) => {
  const { mode: c, corner: d } = $.get();
  if (c === "layout" ? s !== "zone" : c === "zones" && s === "zone") {
    if (d !== null) return H0(l);
    Oe(l.id, (p) => {
      switch (s) {
        case "room":
          return { ...p, rooms: p.rooms.filter((m) => m.id !== o) };
        case "door":
          return { ...p, rooms: p.rooms.map((m) => ({ ...m, doors: m.doors.filter((g) => g.id !== o) })) };
        case "furniture":
          return { ...p, furniture: p.furniture.filter((m) => m.id !== o) };
        case "sensor":
          return { ...p, sensors: p.sensors.filter((m) => m.id !== o) };
        case "zone":
          return { ...p, zones: p.zones.filter((m) => m.id !== o) };
      }
    }), $r();
  }
}, vx = (l, { kind: s, id: o }, c) => {
  const { mode: d } = $.get();
  if (d === "zones" && s === "zone")
    Oe(l.id, (f) => Rl(f, o, { points: f.zones.find((p) => p.id === o).points.map((p) => ze(p, c)) }));
  else if (d === "layout" && s === "furniture")
    Oe(l.id, (f) => zl(f, o, ze(f.furniture.find((p) => p.id === o), c)));
  else if (d === "layout" && s === "sensor")
    Oe(l.id, (f) => {
      const p = f.sensors.find((m) => m.id === o);
      return Pl(f, o, ze(p, c));
    });
  else if (d === "layout" && s === "room")
    Oe(l.id, (f) => _a(f, o, Ma(f, f.rooms.find((p) => p.id === o)), c));
  else return !1;
  return !0;
}, wx = (l) => `${(l / 1e3).toFixed(2)} m`, Aa = ({ points: l, px: s, closed: o }) => /* @__PURE__ */ r.jsx(r.Fragment, { children: l.slice(0, o ? void 0 : -1).map((c, d) => {
  const f = l[(d + 1) % l.length], p = ht(c, f);
  return p / s < 44 ? null : /* @__PURE__ */ r.jsx(hs, { at: { x: (c.x + f.x) / 2, y: (c.y + f.y) / 2 - 10 * s }, px: s, size: 11, children: wx(p) }, d);
}) }), kx = ({ points: l, px: s, walls: o, chosen: c }) => /* @__PURE__ */ r.jsxs("g", { className: "handles", children: [
  l.map((d, f) => {
    const p = l[(f + 1) % l.length];
    return /* @__PURE__ */ r.jsxs("g", { children: [
      /* @__PURE__ */ r.jsx("path", { d: `M${d.x} ${d.y}L${p.x} ${p.y}`, className: "edge-hit", strokeWidth: ar * s, "data-hit": "outline", "data-part": "wall", "data-i": f }),
      ht(d, p) / s > 40 && /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": f, className: "handle middle", children: [
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: ar * s, fill: "transparent" }),
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: 3.5 * s, strokeWidth: 1.5 * s })
      ] })
    ] }, f);
  }),
  l.map((d, f) => /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": f, className: `handle ${f === c ? "chosen" : ""}`, children: [
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: ar * s, fill: "transparent" }),
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: 5.5 * s, strokeWidth: 2 * s })
  ] }, f)),
  o && /* @__PURE__ */ r.jsx(Aa, { points: l, px: s, closed: !0 })
] }), jx = ({ floor: l, id: s, px: o }) => {
  const c = l.furniture.find((f) => f.id === s);
  if (!c) return null;
  const d = -c.depth / 2 - 26 * o;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${-c.depth / 2}V${d}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "furniture", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: ar * o, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: 5.5 * o, strokeWidth: 2 * o })
    ] }),
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([f, p]) => /* @__PURE__ */ r.jsxs("g", { className: "handle", "data-hit": "furniture", "data-id": s, "data-part": "size", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: f * c.width / 2, cy: p * c.depth / 2, r: ar * o, fill: "transparent", "data-sx": f, "data-sy": p }),
      /* @__PURE__ */ r.jsx("circle", { cx: f * c.width / 2, cy: p * c.depth / 2, r: 5 * o, strokeWidth: 2 * o, "data-sx": f, "data-sy": p })
    ] }, `${f}${p}`))
  ] });
}, Cx = ({ floor: l, id: s, px: o }) => {
  const c = l.sensors.find((d) => d.id === s);
  return c ? /* @__PURE__ */ r.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${14 * o}V${64 * o}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "sensor", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * o, r: ar * o, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * o, r: 5.5 * o, strokeWidth: 2 * o })
    ] })
  ] }) : null;
}, Ex = ({ tool: l, draft: s, hover: o, box: c, floor: d, px: f }) => {
  if (c) {
    const p = j0(c.a, c.b);
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: fn(p), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(Aa, { points: p, px: f, closed: !0 })
    ] });
  }
  if (l.kind === "draw" && l.shape === "corners") {
    const p = o ? [...s, o] : s;
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      p.length > 1 && /* @__PURE__ */ r.jsx("path", { d: fn(p, !1), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(Aa, { points: p, px: f, closed: !1 }),
      s.map((m, g) => /* @__PURE__ */ r.jsx("circle", { cx: m.x, cy: m.y, r: (g === 0 && s.length > 2 ? 8 : 4) * f, strokeWidth: 2 * f }, g))
    ] });
  }
  if (!o) return null;
  if (l.kind === "door") {
    const p = us(d.rooms, o);
    return p && p.distance < Ea * f ? /* @__PURE__ */ r.jsx("circle", { cx: p.point.x, cy: p.point.y, r: 9 * f, className: "ghost quiet", strokeWidth: 2 * f }) : null;
  }
  if (l.kind === "sensor") {
    const p = S0(d.rooms, o, Ea * f) ?? { ...o, rotation: 0 };
    return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${p.x} ${p.y}) rotate(${p.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: f }),
      /* @__PURE__ */ r.jsx("circle", { r: 7 * f, strokeWidth: 2 * f })
    ] });
  }
  if (l.kind === "furniture") {
    const { width: p, depth: m } = U0(l.typeId);
    return /* @__PURE__ */ r.jsx("rect", { x: o.x - p / 2, y: o.y - m / 2, width: p, height: m, className: "ghost quiet", strokeWidth: 2 * f });
  }
  return null;
}, Sx = ({ scale: l, height: s }) => {
  const o = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((c) => c * l >= 50) ?? 2e4;
  return /* @__PURE__ */ r.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${s - 16})`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 -5V0H${o * l}V-5` }),
    /* @__PURE__ */ r.jsx("text", { x: o * l / 2, y: -6, children: o < 1e3 ? `${o / 10} cm` : `${o / 1e3} m` })
  ] });
}, V0 = (l) => l.map((s) => `${s.x},${s.y}`).join(), Ax = (l, s) => ({
  name: l.name,
  shape: V0(l.points),
  doors: l.doors.map((o) => `${o.segment}/${o.position}/${o.width}`).sort().join(),
  area: l.areaId,
  delay: l.offDelay,
  "sitting still": l.hold,
  floor: s.id
}), Fx = (l, s) => {
  var o;
  return {
    name: l.name,
    shape: V0(l.points),
    floor: s.id,
    ...l.type === "regular" ? { area: l.areaId, delay: l.offDelay } : { sensors: ((o = l.sensorIds) == null ? void 0 : o.toSorted().join()) ?? null }
  };
}, Dx = (l, s) => ({ place: `${l.x},${l.y}`, direction: l.rotation, floor: s.id }), s0 = (l) => {
  const s = l.floors.flatMap((o) => [
    // A floor without rooms or zones has no entities.
    ...o.rooms.length > 0 || o.zones.some((c) => c.type === "regular") ? [{ kind: "floor", id: o.id, name: o.name, aspects: { name: o.name } }] : [],
    ...o.rooms.map((c) => ({ kind: "room", id: c.id, name: c.name, aspects: Ax(c, o) })),
    ...o.zones.map((c) => ({ kind: c.type === "regular" ? "zone" : "exclusion", id: c.id, name: c.name, aspects: Fx(c, o) })),
    ...o.sensors.map((c) => ({ kind: "sensor", id: c.id, name: null, aspects: Dx(c, o) }))
  ]);
  return new Map(s.map((o) => [`${o.kind}/${o.id}`, o]));
}, Wx = (l, s) => {
  const o = s0(l), c = s0(s), d = [];
  for (const [f, { kind: p, id: m, name: g, aspects: F }] of c) {
    const A = o.get(f), S = A ? Object.keys(F).filter((C) => F[C] !== A.aspects[C]) : [];
    (!A || S.length > 0) && d.push({ kind: p, id: m, name: g, what: A ? "change" : "add", how: S });
  }
  for (const [f, { kind: p, id: m, name: g }] of o)
    c.has(f) || d.push({ kind: p, id: m, name: g, what: "remove", how: [] });
  return d;
}, Q0 = () => {
  const l = se.use((o) => o.plan), s = se.use((o) => o.applied);
  return Z.useMemo(() => l && s && l !== s ? Wx(s, l) : [], [l, s]);
}, Nx = {
  cursor: "M5 3l14 8-6 1.5L10 19z",
  box: "M4 6h16v12H4z",
  corners: "M4 18V9l7-5 9 4v10zM4 18h16",
  door: "M4 20h16M7 20V4a13 13 0 0 1 13 13",
  sofa: "M4 11v6h16v-6M6 11V7h12v4M4 17v2M20 17v2M8 13h8",
  sensor: "M12 20v-4M8.5 12.5a5 5 0 0 1 7 0M5.5 9.5a9.2 9.2 0 0 1 13 0M3 6.5a13 13 0 0 1 18 0",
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
}, cn = ({ name: l }) => /* @__PURE__ */ r.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("path", { d: Nx[l] }) }), hn = ({ icon: l, label: s, onClick: o, active: c, disabled: d }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": s, title: s, "aria-pressed": c, disabled: d, onClick: o, children: /* @__PURE__ */ r.jsx(cn, { name: l }) }), Hl = () => {
  const l = Z.useRef(null);
  return Z.useEffect(() => {
    l.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ r.jsxs("button", { ref: l, type: "button", className: "back", onClick: $r, children: [
    /* @__PURE__ */ r.jsx(cn, { name: "back" }),
    "Back"
  ] });
}, Ha = ({ label: l, value: s, onSave: o, autoFocus: c }) => {
  const [d, f] = Z.useState(s), p = Z.useRef(!1);
  Z.useEffect(() => f(s), [s]);
  const m = () => {
    const g = d.trim().slice(0, 100), F = !p.current;
    p.current = !1, F && g && g !== s ? o(g) : f(s);
  };
  return /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
    /* @__PURE__ */ r.jsx("span", { children: l }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        value: d,
        maxLength: 100,
        autoFocus: c,
        onFocus: (g) => c && g.target.select(),
        onChange: (g) => f(g.target.value),
        onBlur: m,
        onKeyDown: (g) => {
          const F = (g.metaKey || g.ctrlKey) && g.key === "z";
          (g.key === "Enter" || F && d === s) && g.currentTarget.blur(), g.key === "Escape" && (p.current = !0, g.currentTarget.blur());
        }
      }
    )
  ] });
}, Yt = ({ label: l, value: s, unit: o, onSave: c, min: d = -1 / 0, max: f = 1 / 0, step: p = 1, decimals: m = 0, disabled: g }) => {
  const F = String(Number(s.toFixed(m))), [A, S] = Z.useState(F), [C, G] = Z.useState(!1);
  Z.useEffect(() => {
    S(F), G(!1);
  }, [F]);
  const R = Z.useRef(!1), D = async (ue) => {
    if (!R.current) {
      R.current = !0;
      try {
        await c(ue);
      } catch {
        S(F);
      } finally {
        R.current = !1;
      }
    }
  }, I = () => {
    const ue = Number(A.replace(",", "."));
    if (A.trim() === F) return G(!1);
    if (A.trim() === "" || !Number.isFinite(ue) || ue < d || ue > f) return G(!0);
    G(!1), D(ue);
  }, fe = `Enter a number${d > -1 / 0 ? ` from ${d}` : ""}${f < 1 / 0 ? ` up to ${f}` : ""}`;
  return /* @__PURE__ */ r.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ r.jsx("span", { children: l }),
    /* @__PURE__ */ r.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          inputMode: "decimal",
          value: A,
          disabled: g,
          "aria-invalid": C,
          title: C ? fe : void 0,
          onChange: (ue) => S(ue.target.value),
          onBlur: I,
          onKeyDown: (ue) => {
            if (ue.key === "Enter" && I(), ue.key === "Escape" && (S(F), G(!1)), ue.key === "ArrowUp" || ue.key === "ArrowDown") {
              ue.preventDefault();
              const Ne = Math.min(f, Math.max(d, s + (ue.key === "ArrowUp" ? p : -p)));
              Ne !== s && D(Ne);
            }
          }
        }
      ),
      /* @__PURE__ */ r.jsx("small", { children: o })
    ] }),
    C && /* @__PURE__ */ r.jsx("em", { className: "problem", children: fe })
  ] });
}, Vl = ({ label: l, value: s, options: o, onChange: c, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
  /* @__PURE__ */ r.jsx("span", { children: l }),
  /* @__PURE__ */ r.jsx("select", { value: s, disabled: d, onChange: (f) => c(f.target.value), children: o.map((f) => /* @__PURE__ */ r.jsx("option", { value: f.value, disabled: f.disabled, children: f.label }, f.value)) })
] }), In = ({ label: l, hint: s, checked: o, onChange: c, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "toggle", children: [
  /* @__PURE__ */ r.jsx("input", { type: "checkbox", role: "switch", checked: o, disabled: d, onChange: (f) => c(f.target.checked) }),
  /* @__PURE__ */ r.jsxs("span", { children: [
    l,
    s && /* @__PURE__ */ r.jsx("small", { children: s })
  ] })
] }), qt = ({ title: l, children: s, action: o }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("header", { children: [
    /* @__PURE__ */ r.jsx("h3", { children: l }),
    o
  ] }),
  s
] }), ps = ({ title: l, onClose: s, children: o, footer: c, wide: d }) => {
  const f = Z.useRef(null), p = Z.useId();
  return Z.useEffect(() => {
    const m = f.current;
    m.open || m.showModal();
    const g = () => m.showModal();
    return m.addEventListener("close", g), () => {
      m.removeEventListener("close", g), m.close();
    };
  }, []), /* @__PURE__ */ r.jsx(
    "dialog",
    {
      ref: f,
      className: d ? "wide" : "",
      "aria-labelledby": p,
      onCancel: (m) => {
        m.preventDefault(), s();
      },
      onPointerDown: (m) => m.target === f.current && s(),
      children: /* @__PURE__ */ r.jsxs("div", { className: "dialog-body", children: [
        /* @__PURE__ */ r.jsxs("header", { children: [
          /* @__PURE__ */ r.jsx("h2", { id: p, children: l }),
          /* @__PURE__ */ r.jsx(hn, { icon: "close", label: "Close", onClick: s })
        ] }),
        /* @__PURE__ */ r.jsx("div", { className: "dialog-content", children: o }),
        c && /* @__PURE__ */ r.jsx("footer", { children: c })
      ] })
    }
  );
}, o0 = ({ icon: l, label: s, children: o }) => {
  const [c, d] = Z.useState(!1), f = Z.useRef(null);
  return Z.useEffect(() => {
    if (!c) return;
    const p = (g) => {
      var F;
      (F = f.current) != null && F.contains(g.target) || d(!1);
    }, m = (g) => g.key === "Escape" && d(!1);
    return window.addEventListener("pointerdown", p, !0), window.addEventListener("keydown", m), () => {
      window.removeEventListener("pointerdown", p, !0), window.removeEventListener("keydown", m);
    };
  }, [c]), /* @__PURE__ */ r.jsxs("div", { className: "menu", ref: f, children: [
    /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": s, title: s, "aria-expanded": c, onClick: () => d(!c), children: /* @__PURE__ */ r.jsx(cn, { name: l }) }),
    c && /* @__PURE__ */ r.jsx("div", { className: "menu-items", children: o(() => d(!1)) })
  ] });
}, ur = () => $.set({ dialog: null }), Bx = { add: "New", change: "Change", remove: "Remove" }, Mx = { floor: "Floor", room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, _x = ({ id: l }) => {
  const s = de.use((d) => d.entities), [o, c] = Z.useState([]);
  return Z.useEffect(() => {
    let d = !0;
    const f = ["occupancy", "people"].flatMap((p) => s[`${l}-${p}`] ?? []);
    return Promise.all(f.map((p) => vt.usedBy(p))).then(
      (p) => d && c([...new Set(p.flat())]),
      () => {
      }
    ), () => {
      d = !1;
    };
  }, [l, s]), o.length === 0 ? null : /* @__PURE__ */ r.jsxs("em", { className: "problem", children: [
    "Still used by ",
    o.map(sp).join(", "),
    "."
  ] });
}, bx = ({ change: l }) => {
  const s = de.use((c) => {
    var d, f;
    return l.kind === "sensor" ? (f = (d = c.sensors) == null ? void 0 : d.find((p) => p.id === l.id)) == null ? void 0 : f.name : void 0;
  }), o = l.kind === "floor" || l.kind === "room" || l.kind === "zone";
  return /* @__PURE__ */ r.jsxs("li", { children: [
    /* @__PURE__ */ r.jsx("strong", { children: Bx[l.what] }),
    /* @__PURE__ */ r.jsxs("span", { children: [
      Mx[l.kind],
      " ",
      l.name ?? s ?? "that is not in Home Assistant",
      l.how.length > 0 && /* @__PURE__ */ r.jsx("small", { children: l.how.join(", ") }),
      l.what === "remove" && o && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ r.jsx(_x, { id: l.id })
      ] })
    ] })
  ] });
}, Px = () => {
  const [l, s] = Z.useState(!1), [o, c] = Z.useState(null), d = Q0(), f = async () => {
    s(!0), c(null);
    try {
      await Wp(), ur(), At("Applied. Home Assistant uses this plan now.");
    } catch (p) {
      c(p.message);
    }
    s(!1);
  };
  return /* @__PURE__ */ r.jsxs(
    ps,
    {
      title: "Apply to Home Assistant",
      onClose: () => !l && ur(),
      footer: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ur, disabled: l, children: "Not now" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "primary", onClick: f, disabled: l || d.length === 0, children: l ? "Applying…" : "Apply" })
      ] }),
      children: [
        d.length === 0 && /* @__PURE__ */ r.jsx("p", { children: "Home Assistant already uses this plan." }),
        o && /* @__PURE__ */ r.jsx("p", { className: "problem", children: o }),
        /* @__PURE__ */ r.jsx("ul", { className: "changes", children: d.map((p) => /* @__PURE__ */ r.jsx(bx, { change: p }, `${p.kind}/${p.id}`)) })
      ]
    }
  );
}, zx = () => {
  const [l, s] = Z.useState(""), o = Z.useMemo(() => Oa.filter((c) => c.label.toLowerCase().includes(l.trim().toLowerCase())), [l]);
  return /* @__PURE__ */ r.jsxs(ps, { title: "Add furniture", onClose: ur, wide: !0, children: [
    /* @__PURE__ */ r.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: l, onChange: (c) => s(c.target.value) }),
    nx.map((c) => {
      const d = o.filter((f) => f.category === c.id);
      return d.length === 0 ? null : /* @__PURE__ */ r.jsxs("section", { children: [
        /* @__PURE__ */ r.jsx("h3", { children: c.label }),
        /* @__PURE__ */ r.jsx("div", { className: "catalog", children: d.map((f) => /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              ur(), fr({ kind: "furniture", typeId: f.id });
            },
            children: [
              /* @__PURE__ */ r.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: $0(f.id) }),
              f.label
            ]
          },
          f.id
        )) })
      ] }, c.id);
    }),
    o.length === 0 && /* @__PURE__ */ r.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, Rx = () => {
  const l = se.use((o) => o.plan);
  if (!l) return null;
  const s = (o, c) => Ll((d) => {
    const f = [...d.floors], [p] = f.splice(o, 1);
    return f.splice(o + c, 0, p), { ...d, floors: f };
  });
  return /* @__PURE__ */ r.jsx(
    ps,
    {
      title: "Floors",
      onClose: ur,
      footer: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "primary",
          onClick: () => {
            const o = Or();
            bp(o, `Floor ${l.floors.length + 1}`), Ia(o);
          },
          children: "Add a floor"
        }
      ),
      children: l.floors.map((o, c) => /* @__PURE__ */ r.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ r.jsx(Ha, { label: `${o.rooms.length} rooms, ${o.sensors.length} sensors`, value: o.name, onSave: (d) => Oe(o.id, (f) => ({ ...f, name: d })) }),
        /* @__PURE__ */ r.jsx(hn, { icon: "up", label: `Move ${o.name} up`, disabled: c === 0, onClick: () => s(c, -1) }),
        /* @__PURE__ */ r.jsx(hn, { icon: "down", label: `Move ${o.name} down`, disabled: c === l.floors.length - 1, onClick: () => s(c, 1) }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: l.floors.length === 1,
            onClick: () => {
              Ll((d) => ({ ...d, floors: d.floors.filter((f) => f.id !== o.id) })), Ul("layout"), At(`Removed ${o.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, o.id))
    }
  );
}, a0 = () => {
  var l;
  return new Set((l = se.get().plan) == null ? void 0 : l.floors.flatMap((s) => s.sensors.map((o) => o.id)));
}, Lx = ({ floor: l }) => {
  const [s, o] = Z.useState(null), [c, d] = Z.useState(null), [f, p] = Z.useState(/* @__PURE__ */ new Set()), [m] = Z.useState(a0);
  Z.useEffect(() => {
    vt.importable().then(
      (S) => {
        o(S), p(new Set(S.filter((C) => !C.floor.sensors.some((G) => m.has(G.id))).map((C) => C.floor.id)));
      },
      (S) => d(S.message)
    );
  }, []);
  const g = (s == null ? void 0 : s.filter((S) => f.has(S.floor.id))) ?? [], F = () => {
    Oe(l.id, (S) => kp(S, g.map((C) => C.floor), a0())), Ul("layout"), $.set({ dialog: null, fit: $.get().fit + 1 }), At(g.length > 1 ? "Imported. Click a room, then drag it into place: walls and doors line up by themselves." : "Imported.");
  }, A = (S) => {
    const [C] = S.floor.sensors;
    if (S.problem === "ceiling") return "Without its sensor: Presence Pro cannot use sensors on the ceiling";
    if (!C) return "Without a sensor";
    if (m.has(C.id)) return "Its sensor is already on the plan, so only the room is copied";
    const G = g.find((D) => {
      var I;
      return ((I = D.floor.sensors[0]) == null ? void 0 : I.id) === C.id;
    });
    if (G && G !== S) return `Its sensor goes to ${G.floor.name}, so only the room is copied`;
    if (S.problem === "offline") return "Its sensor is offline, so its zones cannot be copied now";
    const R = S.floor.zones.length;
    return `With its sensor and ${R} zone${R === 1 ? "" : "s"}`;
  };
  return /* @__PURE__ */ r.jsxs(
    ps,
    {
      title: "Import from Zone Configurator",
      onClose: ur,
      footer: /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", disabled: g.length === 0, onClick: F, children: [
        "Import ",
        g.length,
        " room",
        g.length === 1 ? "" : "s"
      ] }),
      children: [
        /* @__PURE__ */ r.jsxs("p", { children: [
          "Copies rooms, doors, furniture, sensors and zones from the Everything Presence Zone Configurator to ",
          l.name,
          ". Nothing changes there or on your sensors."
        ] }),
        c && /* @__PURE__ */ r.jsx("p", { className: "problem", children: c }),
        !c && s === null && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Looking…" }),
        (s == null ? void 0 : s.length) === 0 && /* @__PURE__ */ r.jsx("p", { children: "No rooms found." }),
        s == null ? void 0 : s.map((S) => /* @__PURE__ */ r.jsx(
          In,
          {
            label: S.floor.name,
            hint: A(S),
            checked: f.has(S.floor.id),
            onChange: (C) => p((G) => new Set(C ? [...G, S.floor.id] : [...G].filter((R) => R !== S.floor.id)))
          },
          S.floor.id
        )),
        s && s.length > 1 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room." })
      ]
    }
  );
}, ha = (l, s = !1) => new Date(l).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: s ? "2-digit" : void 0 }), Tx = Array.from({ length: 7 }, (l, s) => s / 6), $x = ({ floor: l }) => {
  const { open: s, loading: o, error: c, hours: d, start: f, end: p, occupancy: m, at: g, playing: F, speed: A } = Re.use((O) => O), S = de.use((O) => O.entities), C = Z.useRef(null), G = Z.useMemo(() => {
    const O = l.zones.filter((xe) => xe.type === "regular").map((xe) => {
      var re;
      return { zone: xe, room: (re = Tl(l, xe)) == null ? void 0 : re.id };
    });
    return [
      ...l.rooms.flatMap((xe) => [{ item: xe, isZone: !1 }, ...O.filter((re) => re.room === xe.id).map(({ zone: re }) => ({ item: re, isZone: !0 }))]),
      ...O.filter((xe) => !xe.room).map(({ zone: xe }) => ({ item: xe, isZone: !0 }))
    ].map(({ item: xe, isZone: re }) => ({
      key: xe.id,
      label: xe.name,
      zone: re,
      spans: _0(m[S[`${xe.id}-occupancy`]], p)
    }));
  }, [l, S, m, p]);
  if (!s) return null;
  const R = p - f, D = (O) => `${(O - f) / R * 100}%`, I = (O) => {
    const oe = O.currentTarget.getBoundingClientRect();
    return { time: f + (O.clientX - oe.left) / oe.width * R, perPixel: R / oe.width };
  }, fe = (O) => {
    var Ue;
    const { time: oe, perPixel: xe } = I(O);
    C.current = O.clientX;
    const re = [...O.currentTarget.querySelectorAll(".history-row")].findIndex((He) => He.contains(O.target)), Ge = ([He, Ye]) => Math.max(He - oe, oe - Ye, 0), [Je] = [...((Ue = G[re]) == null ? void 0 : Ue.spans) ?? []].sort((He, Ye) => Ge(He) - Ge(Ye));
    if (Je && Ge(Je) <= 8 * xe) return Rr(Math.min(Math.max(oe, Je[0] + 200), Math.max(Je[0] + 200, Je[1] - 200)));
    Rr(oe);
  }, ue = (O) => {
    O.buttons === 0 && (C.current = null), !(C.current === null || Math.abs(O.clientX - C.current) < 4) && (C.current = -1 / 0, Rr(I(O).time));
  }, Ne = (O) => {
    const oe = ca(O);
    oe !== null && Rr(oe);
  }, Be = (O) => {
    const oe = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    O.key in oe && (O.preventDefault(), O.stopPropagation(), Rr((g ?? p) + oe[O.key]));
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ r.jsx(hn, { icon: "previous", label: "Previous detection", onClick: () => Ne(-1), disabled: ca(-1) === null }),
      /* @__PURE__ */ r.jsx(hn, { icon: F ? "pause" : "play", label: F ? "Pause" : "Play", onClick: () => Re.set({ playing: !F }), disabled: g === null }),
      /* @__PURE__ */ r.jsx(hn, { icon: "next", label: "Next detection", onClick: () => Ne(1), disabled: ca(1) === null }),
      /* @__PURE__ */ r.jsx("select", { "aria-label": "Playback speed", value: A, onChange: (O) => Re.set({ speed: Number(O.target.value) }), children: [1, 5, 20].map((O) => /* @__PURE__ */ r.jsxs("option", { value: O, children: [
        O,
        "×"
      ] }, O)) }),
      /* @__PURE__ */ r.jsx("strong", { className: "time", children: g === null ? "Click a detection" : `${new Date(g).toLocaleDateString(void 0, { weekday: "short" })} ${ha(g, !0)}` }),
      /* @__PURE__ */ r.jsx("span", { className: "hint", role: "status", children: c ?? (o ? "Loading…" : "") }),
      /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ r.jsxs("select", { "aria-label": "Period", value: d, onChange: (O) => void Ca(l, Number(O.target.value)), children: [
        /* @__PURE__ */ r.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Ca(l, d), children: "Refresh" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: ds, children: "Back to live" })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ r.jsx("div", { className: "history-labels", children: G.map((O) => /* @__PURE__ */ r.jsx("span", { className: O.zone ? "" : "strong", children: O.label }, O.key)) }),
      /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: fe,
          onPointerMove: ue,
          onKeyDown: Be,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": f,
          "aria-valuemax": p,
          "aria-valuenow": g ?? p,
          "aria-valuetext": g === null ? "Live" : ha(g, !0),
          children: [
            G.map((O) => /* @__PURE__ */ r.jsx("div", { className: "history-row", children: O.spans.map(([oe, xe]) => /* @__PURE__ */ r.jsx("i", { style: { left: D(Math.max(oe, f)), width: `${(xe - Math.max(oe, f)) / R * 100}%`, background: "var(--accent)", opacity: O.zone ? 0.6 : 1 } }, oe)) }, O.key)),
            g !== null && /* @__PURE__ */ r.jsx("b", { className: "history-cursor", style: { left: D(g) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ r.jsx("span", {}),
      /* @__PURE__ */ r.jsx("div", { children: Tx.map((O) => /* @__PURE__ */ r.jsx("span", { style: { left: `${O * 100}%` }, children: ha(f + O * R) }, O)) })
    ] })
  ] });
}, u0 = $l({ areas: [] }), pa = "", Y0 = ({ item: l, onChange: s }) => {
  const o = u0.use((d) => d.areas);
  Z.useEffect(() => {
    vt.areas().then((d) => u0.set({ areas: [...d].sort((f, p) => f.name.localeCompare(p.name)) }), () => {
    });
  }, []);
  const c = l.areaId !== null && o.length > 0 && !o.some((d) => d.area_id === l.areaId);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      Vl,
      {
        label: "Area in Home Assistant",
        value: l.areaId ?? pa,
        options: [
          { value: pa, label: "Not set here" },
          ...o.map((d) => ({ value: d.area_id, label: d.name })),
          ...c || o.length === 0 ? l.areaId ? [{ value: l.areaId, label: c ? "Removed area" : l.areaId }] : [] : []
        ],
        onChange: (d) => s({ areaId: d === pa ? null : d })
      }
    ),
    /* @__PURE__ */ r.jsx(Yt, { label: "Stays occupied after losing someone", value: l.offDelay, unit: "s", min: 0, max: h0, onSave: (d) => s({ offDelay: d }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Someone who is seen walking away does not have to wait for this." }),
    l.hold !== void 0 && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Yt, { label: "Stays occupied for someone who sits still", value: l.hold, unit: "min", min: 0, max: x0, onSave: (d) => s({ hold: d }) }),
      /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off." })
    ] })
  ] });
}, X0 = ({ id: l }) => {
  const s = de.use((d) => d.entities[`${l}-occupancy`]), o = de.use((d) => d.entities[`${l}-people`]), c = Vr(l);
  return s ? /* @__PURE__ */ r.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ r.jsx("span", { className: `dot ${c ? "on" : ""}` }),
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("code", { children: s }),
      o && /* @__PURE__ */ r.jsx("code", { children: o })
    ] })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, Ix = ({ info: l, setting: s, offline: o }) => {
  const c = Tp(l.entities[s.key]), d = Z.useRef(!1), f = async (g) => {
    try {
      await vt.changeSetting(l, s, g);
    } catch (F) {
      throw At(`${s.label}: ${F.message}`, !0), F;
    }
  }, p = (g) => {
    d.current || (d.current = !0, f(g).catch(() => {
    }).finally(() => d.current = !1));
  }, m = o;
  switch (s.control) {
    case "number":
      return /* @__PURE__ */ r.jsx(
        Yt,
        {
          label: s.label,
          value: Number(c == null ? void 0 : c.state) || 0,
          unit: (c == null ? void 0 : c.unit) ?? "",
          min: c == null ? void 0 : c.min,
          max: c == null ? void 0 : c.max,
          step: c == null ? void 0 : c.step,
          decimals: ((c == null ? void 0 : c.step) ?? 1) < 1 ? 2 : 0,
          disabled: m,
          onSave: f
        }
      );
    case "select":
      return /* @__PURE__ */ r.jsx(
        Vl,
        {
          label: s.label,
          value: (c == null ? void 0 : c.state) ?? "",
          options: ((c == null ? void 0 : c.options) ?? [(c == null ? void 0 : c.state) ?? ""]).map((g) => ({ value: g, label: g })),
          disabled: m,
          onChange: p
        }
      );
    case "button":
      return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: m, onClick: () => p(!0), children: s.label });
    default:
      return /* @__PURE__ */ r.jsx(In, { label: s.label, hint: s.description, checked: (c == null ? void 0 : c.state) === "on", disabled: m, onChange: p });
  }
}, Ox = ({ info: l }) => de.use((o) => !Hr(o, l) && ka(o.states, l).length) ? ka(de.get().states, l).map(({ setting: o, value: c, why: d }) => /* @__PURE__ */ r.jsxs("div", { className: "warning", children: [
  /* @__PURE__ */ r.jsx("p", { children: d }),
  /* @__PURE__ */ r.jsxs("button", { type: "button", onClick: () => void vt.changeSetting(l, o, c).catch((f) => At(`${o.label}: ${f.message}`, !0)), children: [
    "Set ",
    o.label,
    " to ",
    c
  ] })
] }, o.key)) : null, Ux = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/, Hx = ({ info: l }) => {
  const s = de.use((d) => Hr(d, l)), o = l.settings.filter((d) => !/^zone\d+OffDelay$/.test(d.key) && d.key !== "polygonZonesEnabled").map((d) => Ux.test(d.key) ? { ...d, group: "Not used by Presence Pro" } : d), c = [...new Set(o.map((d) => d.group))].sort((d, f) => Number(d.startsWith("Not")) - Number(f.startsWith("Not")));
  return /* @__PURE__ */ r.jsxs(qt, { title: "Settings on the sensor", children: [
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: s ? "The sensor is offline." : "Changes take effect right away." }),
    c.map((d, f) => /* @__PURE__ */ r.jsxs("details", { open: f === 0, children: [
      /* @__PURE__ */ r.jsx("summary", { children: d }),
      o.filter((p) => p.group === d).map((p) => /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx(Ix, { info: l, setting: p, offline: s }),
        p.description && p.control !== "switch" && /* @__PURE__ */ r.jsx("p", { className: "hint", children: p.description })
      ] }, p.key))
    ] }, d))
  ] });
}, Va = ({ floor: l, sensor: s, canMove: o }) => {
  const c = za(s.id), d = de.use((p) => Hr(p, c)), f = (p) => Oe(l.id, (m) => Pl(m, s.id, p));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Hl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: (c == null ? void 0 : c.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      c ? [c.model, c.firmware && `firmware ${c.firmware}`, c.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      c && d && " Offline right now."
    ] }),
    c && N0(c) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    c && /* @__PURE__ */ r.jsx(Ox, { info: c }),
    o && /* @__PURE__ */ r.jsxs(qt, { title: "Place on the map", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx(Yt, { label: "Across", value: s.x / 10, unit: "cm", onSave: (p) => f({ x: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Yt, { label: "Down", value: s.y / 10, unit: "cm", onSave: (p) => f({ y: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Yt, { label: "Turned", value: s.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (p) => f({ rotation: p }) })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", disabled: d, onClick: () => fr({ kind: "align", sensorId: s.id }), children: "Turn it by standing somewhere" }),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "danger",
          onClick: () => {
            Oe(l.id, (p) => ({ ...p, sensors: p.sensors.filter((m) => m.id !== s.id) })), $r();
          },
          children: "Remove from plan"
        }
      )
    ] }),
    c && /* @__PURE__ */ r.jsx(Hx, { info: c })
  ] });
}, Qa = ({ floor: l, selection: s, label: o }) => /* @__PURE__ */ r.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      $.set({ corner: null }), Ua(l, s);
    },
    children: o
  }
), K0 = ({ floor: l, count: s }) => $.use((c) => c.corner) === null ? null : /* @__PURE__ */ r.jsx("button", { type: "button", disabled: s <= 3, title: s <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => H0(l), children: "Remove this corner" }), Vx = ({ floor: l, room: s }) => {
  const o = (c) => Oe(l.id, (d) => Wa(d, s.id, c));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Hl, {}),
    /* @__PURE__ */ r.jsx(Ha, { label: "Room name", value: s.name, onSave: (c) => o((d) => ({ ...d, name: c })) }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      (Math.abs(xn(s.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ r.jsx(X0, { id: s.id }),
    /* @__PURE__ */ r.jsx(Y0, { item: s, onChange: (c) => o((d) => ({ ...d, ...c })) }),
    /* @__PURE__ */ r.jsx(Vl, { label: "Floor", value: s.material, options: I0.map((c) => ({ value: c.id, label: c.label })), onChange: (c) => o((d) => ({ ...d, material: c })) }),
    /* @__PURE__ */ r.jsx(qt, { title: "Wall lengths", children: /* @__PURE__ */ r.jsx("div", { className: "grid-2", children: s.points.map((c, d) => /* @__PURE__ */ r.jsx(
      Yt,
      {
        label: `Wall ${d + 1}`,
        value: ht(c, s.points[(d + 1) % s.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (f) => o((p) => Ba(p, vp(p.points, d, f * 10)))
      },
      `${s.id}${d}`
    )) }) }),
    /* @__PURE__ */ r.jsx(K0, { floor: l, count: s.points.length }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => Oe(l.id, (c) => jp(c, s.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ r.jsx(Qa, { floor: l, selection: { kind: "room", id: s.id }, label: "Remove room" })
    ] })
  ] });
}, Qx = ({ floor: l, door: s, room: o }) => {
  const c = (p) => Oe(l.id, (m) => mp(m, s.id, p)), { length: d } = dr(o, s.segment), f = s.style === "single" || s.style === "double";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Hl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "In ",
      o.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ r.jsx(
      Vl,
      {
        label: "Kind",
        value: s.style,
        options: [
          { value: "single", label: "Door" },
          { value: "double", label: "Double door" },
          { value: "sliding", label: "Sliding door" },
          { value: "opening", label: "Opening without a door" }
        ],
        onChange: (p) => c({ style: p })
      }
    ),
    /* @__PURE__ */ r.jsx(Yt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(d / 10)), onSave: (p) => c({ width: p * 10, position: Na(s.position, p * 10, d) }) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      f && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => c({ swing: s.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (s.style === "single" || s.style === "sliding") && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => c({ hinge: s.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ r.jsx(Qa, { floor: l, selection: { kind: "door", id: s.id }, label: "Remove door" })
  ] });
}, Yx = ({ floor: l, item: s }) => {
  const o = (c) => Oe(l.id, (d) => zl(d, s.id, c));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Hl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: tx(s.typeId) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx(Yt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ width: c * 10 }) }),
      /* @__PURE__ */ r.jsx(Yt, { label: "Depth", value: s.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => o({ depth: c * 10 }) }),
      /* @__PURE__ */ r.jsx(Yt, { label: "Turned", value: s.rotation, unit: "°", min: -360, max: 360, onSave: (c) => o({ rotation: c }) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => o({ mirrored: !s.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => T0(l, s.id), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ r.jsx(Qa, { floor: l, selection: { kind: "furniture", id: s.id }, label: "Remove" })
  ] });
}, Ya = () => {
  const l = se.use((c) => c.plan), s = de.use((c) => c.sensors), o = new Set(l == null ? void 0 : l.floors.flatMap((c) => c.sensors.map((d) => d.id)));
  return (s ?? []).filter((c) => !o.has(c.id));
}, Xx = ({ floor: l }) => {
  const s = Ya(), o = de.use((d) => {
    var f;
    return (f = d.sensors) == null ? void 0 : f.length;
  }), c = de.use((d) => d.online);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Layout" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and put each sensor where it hangs. Click anything on the plan to change it." }),
    /* @__PURE__ */ r.jsxs(qt, { title: "Sensors to place", children: [
      s.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => fr({ kind: "sensor", sensorId: d.id }), children: [
        /* @__PURE__ */ r.jsx("span", { children: d.name }),
        /* @__PURE__ */ r.jsx("small", { children: Hr(de.get(), d) ? "Offline" : d.area ?? "Place" })
      ] }, d.id)),
      s.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: o === void 0 || !c ? "Looking for sensors…" : o > 0 ? "All your sensors are on the plan." : "No sensors with position tracking found in Home Assistant." })
    ] }),
    l.rooms.length > 0 && /* @__PURE__ */ r.jsx(qt, { title: "Rooms", children: l.rooms.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => yt("room", d.id), children: [
      /* @__PURE__ */ r.jsx("span", { children: d.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        (Math.abs(xn(d.points)) / 1e6).toFixed(1),
        " m²"
      ] })
    ] }, d.id)) })
  ] });
}, Kx = ({ floor: l }) => {
  const s = $.use((p) => p.selection), o = (s == null ? void 0 : s.kind) === "room" && l.rooms.find((p) => p.id === s.id);
  if (o) return /* @__PURE__ */ r.jsx(Vx, { floor: l, room: o });
  const c = (s == null ? void 0 : s.kind) === "door" && l.rooms.find((p) => p.doors.some((m) => m.id === s.id));
  if (c) return /* @__PURE__ */ r.jsx(Qx, { floor: l, room: c, door: c.doors.find((p) => p.id === s.id) });
  const d = (s == null ? void 0 : s.kind) === "furniture" && l.furniture.find((p) => p.id === s.id);
  if (d) return /* @__PURE__ */ r.jsx(Yx, { floor: l, item: d });
  const f = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((p) => p.id === s.id);
  return f ? /* @__PURE__ */ r.jsx(Va, { floor: l, sensor: f, canMove: !0 }, f.id) : /* @__PURE__ */ r.jsx(Xx, { floor: l });
}, Xa = ({ id: l }) => {
  const s = Vr(l), o = Re.use((d) => d.states !== null);
  return de.use((d) => `${l}-occupancy` in d.entities) ? s === null ? /* @__PURE__ */ r.jsx("small", { children: "Unknown" }) : s === 0 ? /* @__PURE__ */ r.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ r.jsx("small", { className: "strong", children: o ? "Someone" : s === 1 ? "1 person" : `${s} people` }) : /* @__PURE__ */ r.jsx("small", { children: "Not applied" });
}, Z0 = ({ zone: l }) => {
  const s = Vr(l.id), o = $.use((c) => {
    var d;
    return ((d = c.selection) == null ? void 0 : d.id) === l.id;
  });
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: `list-item ${o ? "selected" : ""}`, onClick: () => yt("zone", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      l.name
    ] }),
    /* @__PURE__ */ r.jsx(Xa, { id: l.id })
  ] });
}, Zx = ({ room: l, zones: s }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => yt("room", l.id), children: [
    /* @__PURE__ */ r.jsx("h3", { children: l.name }),
    /* @__PURE__ */ r.jsx(Xa, { id: l.id })
  ] }),
  s.map((o) => /* @__PURE__ */ r.jsx(Z0, { zone: o }, o.id))
] }), Gx = ({ sensor: l }) => {
  const s = za(l.id), o = se.use((d) => d.plan), c = de.use((d) => Hr(d, s) ? "Offline" : ka(d.states, s).length > 0 ? "Check its settings" : "Online");
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => yt("sensor", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: fs(o, l.id) } }),
      (s == null ? void 0 : s.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ r.jsx("small", { className: c === "Online" ? "" : "problem", children: c })
  ] });
}, Jx = ({ floor: l }) => {
  const s = $.use((f) => f.selection), o = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((f) => f.id === s.id);
  if (o) return /* @__PURE__ */ r.jsx(Va, { floor: l, sensor: o, canMove: !1 }, o.id);
  const c = l.zones.filter((f) => f.type === "regular").map((f) => {
    var p;
    return { zone: f, room: (p = Tl(l, f)) == null ? void 0 : p.id };
  }), d = c.filter((f) => !f.room);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("header", { children: [
      /* @__PURE__ */ r.jsx("h2", { children: l.name }),
      l.rooms.length > 0 && /* @__PURE__ */ r.jsx(Xa, { id: l.id })
    ] }),
    l.rooms.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    l.rooms.map((f) => /* @__PURE__ */ r.jsx(Zx, { room: f, zones: c.filter((p) => p.room === f.id).map((p) => p.zone) }, f.id)),
    d.length > 0 && /* @__PURE__ */ r.jsx(qt, { title: "Not in a room", children: d.map(({ zone: f }) => /* @__PURE__ */ r.jsx(Z0, { zone: f }, f.id)) }),
    /* @__PURE__ */ r.jsxs(qt, { title: "Sensors", children: [
      l.sensors.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Put a sensor on the plan in Layout to see people here." }),
      l.sensors.map((f) => /* @__PURE__ */ r.jsx(Gx, { sensor: f }, f.id))
    ] })
  ] });
}, qx = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, eg = ({ floor: l, zone: s }) => {
  const o = de.use((p) => p.sensors) ?? [], c = se.use((p) => p.plan), d = de.get().states, f = l.sensors.flatMap((p) => {
    const m = o.find((F) => F.id === p.id), g = m ? Math.round(xp(s.points, p, B0(d, m), m.fovDeg) * 100) : 0;
    return m && g > 0 ? [{ id: p.id, name: m.name, share: g }] : [];
  });
  return o.length === 0 ? null : /* @__PURE__ */ r.jsxs(qt, { title: "Watched by", children: [
    f.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    f.sort((p, m) => m.share - p.share).map((p) => /* @__PURE__ */ r.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: fs(c, p.id) } }),
      /* @__PURE__ */ r.jsx("span", { children: p.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        "sees ",
        p.share,
        "%"
      ] })
    ] }, p.id))
  ] });
}, tg = ({ floor: l, zone: s, edit: o }) => {
  const c = de.use((m) => m.sensors) ?? [], d = l.sensors.map((m) => m.id), f = s.sensorIds ?? d, p = (m, g) => {
    const F = g ? [...f, m] : f.filter((A) => A !== m);
    o({ sensorIds: d.every((A) => F.includes(A)) ? null : F });
  };
  return /* @__PURE__ */ r.jsx(qt, { title: "Sensors that ignore this", children: l.sensors.map((m) => {
    var g;
    return /* @__PURE__ */ r.jsx(In, { label: ((g = c.find((F) => F.id === m.id)) == null ? void 0 : g.name) ?? "Unknown sensor", checked: f.includes(m.id), onChange: (F) => p(m.id, F) }, m.id);
  }) });
}, ng = ({ floor: l, zone: s, isNew: o }) => {
  const c = (f) => Oe(l.id, (p) => Rl(p, s.id, f)), d = Tl(l, s);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Hl, {}),
    /* @__PURE__ */ r.jsx(Ha, { label: "Zone name", value: s.name, autoFocus: o, onSave: (f) => c({ name: f }) }, s.id),
    /* @__PURE__ */ r.jsx(Vl, { label: "Kind", value: s.type, options: f0.map((f) => ({ value: f, label: ba(f) })), onChange: (f) => c({ type: f, sensorIds: null }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: qx[s.type] }),
    s.type === "regular" ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("p", { className: "hint", children: d ? `Part of ${d.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ r.jsx(X0, { id: s.id }),
      /* @__PURE__ */ r.jsx(Y0, { item: s, onChange: c }),
      /* @__PURE__ */ r.jsx(eg, { floor: l, zone: s })
    ] }) : l.sensors.length > 0 && /* @__PURE__ */ r.jsx(tg, { floor: l, zone: s, edit: c }),
    gp(s.points) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ r.jsx(K0, { floor: l, count: s.points.length }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          $.set({ corner: null }), Ua(l, { kind: "zone", id: s.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, rg = ({ zone: l }) => {
  const s = Vr(l.id);
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => yt("zone", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      l.type === "regular" && /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      l.name
    ] }),
    l.type === "exclusion" && /* @__PURE__ */ r.jsx("small", { children: "Exclusion" })
  ] });
}, lg = (l) => {
  const s = new Map(l.zones.map((o) => {
    var c;
    return [o.id, (c = Tl(l, o)) == null ? void 0 : c.id];
  }));
  return [
    ...l.rooms.map((o) => ({ id: o.id, name: o.name, zones: l.zones.filter((c) => s.get(c.id) === o.id) })),
    { id: "", name: "Not in a room", zones: l.zones.filter((o) => !s.get(o.id)) }
  ].filter((o) => o.zones.length > 0);
}, ig = ({ floor: l }) => {
  const s = $.use((d) => d.selection), o = (s == null ? void 0 : s.kind) === "zone" && l.zones.find((d) => d.id === s.id);
  if (o) return /* @__PURE__ */ r.jsx(ng, { floor: l, zone: o, isNew: /^(Zone|Exclusion) \d+$/.test(o.name) && window.innerWidth > 760 }, o.id);
  const c = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((d) => d.id === s.id);
  return c ? /* @__PURE__ */ r.jsx(Va, { floor: l, sensor: c, canMove: !1 }, c.id) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together." }),
    lg(l).map((d) => /* @__PURE__ */ r.jsx(qt, { title: d.name, children: d.zones.map((f) => /* @__PURE__ */ r.jsx(rg, { zone: f }, f.id)) }, d.id))
  ] });
}, sg = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "zones", label: "Zones" }
], og = () => {
  const l = URL.createObjectURL(new Blob([JSON.stringify(se.get().plan, null, 1)], { type: "application/json" })), s = document.createElement("a");
  s.href = l, s.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, s.click(), URL.revokeObjectURL(l);
}, ag = async (l) => {
  try {
    const s = g0(JSON.parse(await l.text()));
    if (s.floors.length === 0) throw new Error("it has no floors");
    Ll(() => s), Ia(s.floors[0].id), Ul("layout"), At("Plan loaded. Undo brings the previous one back.");
  } catch (s) {
    At(`This file cannot be used: ${s.message}`, !0);
  }
}, ug = ({ floor: l, onMenu: s }) => {
  const o = se.use((D) => D.plan), c = se.use((D) => D.save), d = se.use((D) => D.past.length > 0), f = se.use((D) => D.future.length > 0), { mode: p, coverage: m, furniture: g, snap: F, trails: A, raw: S, menuButton: C } = $.use((D) => D), G = Q0().length, R = Z.useRef(null);
  return /* @__PURE__ */ r.jsxs("header", { className: "topbar", children: [
    C && /* @__PURE__ */ r.jsx(hn, { icon: "menu", label: "Home Assistant menu", onClick: s }),
    /* @__PURE__ */ r.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: l.id,
        onChange: (D) => {
          D.target.value === "edit" ? $.set({ dialog: "floors" }) : Ia(D.target.value);
        },
        children: [
          o.floors.map((D) => /* @__PURE__ */ r.jsx("option", { value: D.id, children: D.name }, D.id)),
          /* @__PURE__ */ r.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ r.jsx("nav", { className: "modes", "aria-label": "Mode", children: sg.map((D) => /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": p === D.id,
        onClick: () => Ul(D.id),
        children: D.label
      },
      D.id
    )) }),
    /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ r.jsx("span", { className: `save-state ${c}`, role: "status", children: c === "saving" ? "Saving…" : c === "failed" ? "Not saved" : "" }),
    p !== "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(hn, { icon: "undo", label: "Undo", onClick: W0, disabled: !d }),
      /* @__PURE__ */ r.jsx(hn, { icon: "redo", label: "Redo", onClick: ya, disabled: !f })
    ] }),
    G > 0 && /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", onClick: () => $.set({ dialog: "apply" }), children: [
      "Apply (",
      G,
      ")"
    ] }),
    /* @__PURE__ */ r.jsx(o0, { icon: "view", label: "View", children: () => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(In, { label: "What sensors can see", checked: m, onChange: (D) => $.set({ coverage: D }) }),
      /* @__PURE__ */ r.jsx(In, { label: "Furniture", checked: g, onChange: (D) => $.set({ furniture: D }) }),
      /* @__PURE__ */ r.jsx(In, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: S, onChange: (D) => $.set({ raw: D }) }),
      /* @__PURE__ */ r.jsx(In, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: A, onChange: (D) => $.set({ trails: D }) }),
      /* @__PURE__ */ r.jsx(In, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: F, onChange: (D) => $.set({ snap: D }) })
    ] }) }),
    /* @__PURE__ */ r.jsx(o0, { icon: "more", label: "More", children: (D) => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => (D(), $.set({ dialog: "import" })), children: "Import from Zone Configurator" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => (D(), og()), children: "Save plan to a file" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => {
        var I;
        return (I = R.current) == null ? void 0 : I.click();
      }, children: "Load plan from a file" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          ref: R,
          type: "file",
          accept: "application/json,.json",
          hidden: !0,
          onChange: (I) => {
            var ue;
            const fe = (ue = I.target.files) == null ? void 0 : ue[0];
            I.target.value = "", D(), fe && ag(fe);
          }
        }
      )
    ] }) })
  ] });
}, zn = ({ icon: l, label: s, tool: o, active: c }) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => c && o.kind !== "select" ? $a() : fr(o), children: [
  /* @__PURE__ */ r.jsx(cn, { name: l }),
  /* @__PURE__ */ r.jsx("span", { children: s })
] }), cg = ({ floor: l }) => {
  const s = $.use((A) => A.mode), o = $.use((A) => A.tool), c = $.use((A) => A.trails), d = Re.use((A) => A.open), f = Ya(), [p, m] = Z.useState("box"), g = (A, S) => o.kind === "draw" && o.what === A && (!S || o.shape === S), F = (A) => {
    m(A), o.kind === "draw" && fr({ ...o, shape: A });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    s === "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": d, onClick: () => d ? ds() : void Ca(l), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "history" }),
        /* @__PURE__ */ r.jsx("span", { children: "History" })
      ] }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => $.set({ trails: !c }), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "trail" }),
        /* @__PURE__ */ r.jsx("span", { children: "Trails" })
      ] })
    ] }),
    s === "layout" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(zn, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ r.jsx(zn, { icon: "box", label: "Room", tool: { kind: "draw", what: "room", shape: "box" }, active: g("room", "box") }),
      /* @__PURE__ */ r.jsx(zn, { icon: "corners", label: "By corner", tool: { kind: "draw", what: "room", shape: "corners" }, active: g("room", "corners") }),
      /* @__PURE__ */ r.jsx(zn, { icon: "door", label: "Door", tool: { kind: "door" }, active: o.kind === "door" }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": o.kind === "furniture", onClick: () => $.set({ dialog: "furniture" }), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "sofa" }),
        /* @__PURE__ */ r.jsx("span", { children: "Furniture" })
      ] }),
      f.length > 0 && /* @__PURE__ */ r.jsx(zn, { icon: "sensor", label: "Sensor", tool: { kind: "sensor", sensorId: f[0].id }, active: o.kind === "sensor" })
    ] }),
    s === "zones" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(zn, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ r.jsx(zn, { icon: "box", label: "Zone", tool: { kind: "draw", what: "regular", shape: p }, active: g("regular") }),
      /* @__PURE__ */ r.jsx(zn, { icon: "exclude", label: "Exclude", tool: { kind: "draw", what: "exclusion", shape: p }, active: g("exclusion") }),
      /* @__PURE__ */ r.jsx("hr", {}),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": p === "corners", onClick: () => F(p === "box" ? "corners" : "box"), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "corners" }),
        /* @__PURE__ */ r.jsx("span", { children: "By corner" })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", onClick: () => $.set({ fit: $.get().fit + 1 }), children: [
      /* @__PURE__ */ r.jsx(cn, { name: "fit" }),
      /* @__PURE__ */ r.jsx("span", { children: "Show all" })
    ] })
  ] });
}, dg = 1500, fg = 900, hg = ({ floor: l, full: s }) => {
  const o = de.use((g) => g), c = Z.useRef([]), d = Ra(l.sensors, o).map((g) => g.at), f = d.length > 0 && d.every((g) => ht(g, d[0]) < fg), p = Date.now();
  c.current = f ? [...c.current.filter((g) => p - g.time < dg), ...d.map((g) => ({ p: g, time: p }))] : [];
  const m = () => {
    const g = c.current, F = (A) => Math.round(g.reduce((S, C) => S + C.p[A], 0) / g.length);
    $.set({ draft: [...$.get().draft, { x: F("x"), y: F("y") }] });
  };
  return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !f || s, title: f ? void 0 : d.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: m, children: "Add corner where I stand" });
}, pg = ({ floor: l }) => {
  const s = $.use((p) => p.tool), o = $.use((p) => p.draft), c = Ya();
  if (s.kind === "select") return null;
  const d = s.kind === "draw" ? s.what === "room" ? "room" : ba(s.what).toLowerCase() : "", f = {
    draw: s.kind === "draw" && s.shape === "box" ? `Drag from corner to corner to draw the ${d}.` : o.length < 3 ? `Click each corner of the ${d}.` : "Click the first corner, or press Finish.",
    door: "Click on a wall.",
    furniture: "Click where it stands.",
    sensor: "Click where the sensor hangs. On a wall it turns into the room by itself.",
    align: "Stand still where the sensor can see you, then click that spot on the plan."
  }[s.kind];
  return /* @__PURE__ */ r.jsxs("div", { className: "tool-hint", children: [
    /* @__PURE__ */ r.jsx("span", { children: f }),
    s.kind === "sensor" && c.length > 1 && /* @__PURE__ */ r.jsx("select", { "aria-label": "Sensor", value: s.sensorId, onChange: (p) => fr({ kind: "sensor", sensorId: p.target.value }), children: c.map((p) => /* @__PURE__ */ r.jsx("option", { value: p.id, children: p.name }, p.id)) }),
    s.kind === "draw" && s.shape === "corners" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(hg, { floor: l, full: o.length >= ir }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "primary", disabled: o.length < 3, onClick: Sa, children: "Finish" })
    ] }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: $a, children: "Cancel" })
  ] });
}, xg = () => {
  const l = se.use((c) => c.plan), s = $.use((c) => c.tool);
  return !l.floors.every((c) => c.rooms.length === 0 && c.sensors.length === 0 && c.zones.length === 0) || s.kind !== "select" ? null : /* @__PURE__ */ r.jsxs("div", { className: "welcome", children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Your whole floor on one map" }),
    /* @__PURE__ */ r.jsx("p", { children: "Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it." }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "primary",
        onClick: () => {
          Ul("layout"), fr({ kind: "draw", what: "room", shape: "box" });
        },
        children: "Draw the first room"
      }
    ),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => $.set({ dialog: "import" }), children: "Import from Zone Configurator" })
  ] });
}, gg = () => {
  const l = de.use((f) => f.online), s = de.use((f) => f.error), o = de.use((f) => f.sensors !== null), { save: c, error: d } = se.use((f) => f);
  return c === "conflict" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ r.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Np(), children: "Load that version" }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Bp().catch((f) => At(f.message, !0)), children: "Keep mine" })
  ] }) : c === "failed" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    d
  ] }) : o && !l ? /* @__PURE__ */ r.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : s ? /* @__PURE__ */ r.jsx("div", { className: "banner bad", role: "alert", children: s }) : null;
}, mg = () => {
  const l = $.use((s) => s.notice);
  return /* @__PURE__ */ r.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: l && /* @__PURE__ */ r.jsx("div", { className: `notice ${l.bad ? "bad" : ""}`, children: l.text }) });
}, yg = ({ onMenu: l }) => {
  const s = se.use((C) => C.plan !== null), o = se.use((C) => C.error), c = de.use((C) => C.error), d = o ?? c, f = z0(), p = $.use((C) => C.mode), m = $.use((C) => C.dialog), g = $.use((C) => C.selection), [F, A] = Z.useState(!0), S = Re.use((C) => C.open);
  return Z.useEffect(() => {
    g && A(!0);
  }, [g]), Z.useEffect(() => {
    S && window.innerWidth <= 760 && A(!1);
  }, [S]), !s || !f ? /* @__PURE__ */ r.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ r.jsx("p", { children: d ?? "Loading…" }),
    d && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void os(), children: "Try again" })
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `app mode-${p}`, children: [
    /* @__PURE__ */ r.jsx(ug, { floor: f, onMenu: l }),
    /* @__PURE__ */ r.jsx(cg, { floor: f }),
    /* @__PURE__ */ r.jsxs("main", { children: [
      /* @__PURE__ */ r.jsx(yx, {}),
      /* @__PURE__ */ r.jsx(gg, {}),
      /* @__PURE__ */ r.jsx(pg, { floor: f }),
      /* @__PURE__ */ r.jsx(xg, {}),
      /* @__PURE__ */ r.jsx(mg, {})
    ] }),
    /* @__PURE__ */ r.jsxs("aside", { className: F ? "" : "closed", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": F, onClick: () => A(!F), children: F ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ r.jsxs("div", { className: "panel", children: [
        p === "live" && /* @__PURE__ */ r.jsx(Jx, { floor: f }),
        p === "layout" && /* @__PURE__ */ r.jsx(Kx, { floor: f }),
        p === "zones" && /* @__PURE__ */ r.jsx(ig, { floor: f })
      ] })
    ] }),
    p === "live" && /* @__PURE__ */ r.jsx($x, { floor: f }),
    m === "apply" && /* @__PURE__ */ r.jsx(Px, {}),
    m === "furniture" && /* @__PURE__ */ r.jsx(zx, {}),
    m === "floors" && /* @__PURE__ */ r.jsx(Rx, {}),
    m === "import" && /* @__PURE__ */ r.jsx(Lx, { floor: f })
  ] });
}, vg = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small{display:block;color:var(--soft)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel header{display:flex;justify-content:space-between;align-items:baseline}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.person.waits .person-dot{fill:var(--surface);stroke:currentColor}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class wg extends HTMLElement {
  constructor() {
    super(...arguments);
    Dl(this, "root", null);
    Dl(this, "started", !1);
    Dl(this, "isNarrow", !1);
    Dl(this, "sidebar");
  }
  set hass(o) {
    var c;
    ip(o), document.documentElement.dataset.theme = (c = o.themes) != null && c.darkMode ? "dark" : "light", this.sidebar = o.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, Lp());
  }
  set narrow(o) {
    this.isNarrow = o, this.updateMenuButton();
  }
  updateMenuButton() {
    const o = this.isNarrow || this.sidebar === "always_hidden";
    $.get().menuButton !== o && $.set({ menuButton: o });
  }
  connectedCallback() {
    const o = document.createElement("style");
    o.textContent = vg, document.head.append(o), this.root = lp.createRoot(this), this.root.render(/* @__PURE__ */ r.jsx(yg, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var o;
    cs(), Pa(), (o = this.root) == null || o.unmount();
  }
}
customElements.define("presence-pro-panel", wg);
window.addEventListener("pagehide", () => {
  cs(), Pa();
});
window.addEventListener("beforeunload", (l) => {
  Il() && l.preventDefault();
});

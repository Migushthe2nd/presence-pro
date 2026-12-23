var Uh = Object.defineProperty;
var Hh = (i, s, a) => s in i ? Uh(i, s, { enumerable: !0, configurable: !0, writable: !0, value: a }) : i[s] = a;
var Dl = (i, s, a) => Hh(i, typeof s != "symbol" ? s + "" : s, a);
var ra = { exports: {} }, Wl = {}, la = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bd;
function Vh() {
  if (Bd) return xe;
  Bd = 1;
  var i = Symbol.for("react.element"), s = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), p = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), F = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), S = Symbol.iterator;
  function E(w) {
    return w === null || typeof w != "object" ? null : (w = S && w[S] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var ie = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, T = Object.assign, D = {};
  function I(w, W, ce) {
    this.props = w, this.context = W, this.refs = D, this.updater = ce || ie;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(w, W) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, W, "setState");
  }, I.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = I.prototype;
  function ue(w, W, ce) {
    this.props = w, this.context = W, this.refs = D, this.updater = ce || ie;
  }
  var Ne = ue.prototype = new ge();
  Ne.constructor = ue, T(Ne, I.prototype), Ne.isPureReactComponent = !0;
  var Be = Array.isArray, O = Object.prototype.hasOwnProperty, se = { current: null }, pe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ne(w, W, ce) {
    var de, we = {}, me = null, Ae = null;
    if (W != null) for (de in W.ref !== void 0 && (Ae = W.ref), W.key !== void 0 && (me = "" + W.key), W) O.call(W, de) && !pe.hasOwnProperty(de) && (we[de] = W[de]);
    var ye = arguments.length - 2;
    if (ye === 1) we.children = ce;
    else if (1 < ye) {
      for (var je = Array(ye), et = 0; et < ye; et++) je[et] = arguments[et + 2];
      we.children = je;
    }
    if (w && w.defaultProps) for (de in ye = w.defaultProps, ye) we[de] === void 0 && (we[de] = ye[de]);
    return { $$typeof: i, type: w, key: me, ref: Ae, props: we, _owner: se.current };
  }
  function Ge(w, W) {
    return { $$typeof: i, type: w.type, key: W, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function Je(w) {
    return typeof w == "object" && w !== null && w.$$typeof === i;
  }
  function Oe(w) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ce) {
      return W[ce];
    });
  }
  var Ue = /\/+/g;
  function Ye(w, W) {
    return typeof w == "object" && w !== null && w.key != null ? Oe("" + w.key) : W.toString(36);
  }
  function $e(w, W, ce, de, we) {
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
          case i:
          case s:
            Ae = !0;
        }
    }
    if (Ae) return Ae = w, we = we(Ae), w = de === "" ? "." + Ye(Ae, 0) : de, Be(we) ? (ce = "", w != null && (ce = w.replace(Ue, "$&/") + "/"), $e(we, W, ce, "", function(et) {
      return et;
    })) : we != null && (Je(we) && (we = Ge(we, ce + (!we.key || Ae && Ae.key === we.key ? "" : ("" + we.key).replace(Ue, "$&/") + "/") + w)), W.push(we)), 1;
    if (Ae = 0, de = de === "" ? "." : de + ":", Be(w)) for (var ye = 0; ye < w.length; ye++) {
      me = w[ye];
      var je = de + Ye(me, ye);
      Ae += $e(me, W, ce, je, we);
    }
    else if (je = E(w), typeof je == "function") for (w = je.call(w), ye = 0; !(me = w.next()).done; ) me = me.value, je = de + Ye(me, ye++), Ae += $e(me, W, ce, je, we);
    else if (me === "object") throw W = String(w), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return Ae;
  }
  function St(w, W, ce) {
    if (w == null) return w;
    var de = [], we = 0;
    return $e(w, de, "", "", function(me) {
      return W.call(ce, me, we++);
    }), de;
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
  var ke = { current: null }, L = { transition: null }, re = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: L, ReactCurrentOwner: se };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return xe.Children = { map: St, forEach: function(w, W, ce) {
    St(w, function() {
      W.apply(this, arguments);
    }, ce);
  }, count: function(w) {
    var W = 0;
    return St(w, function() {
      W++;
    }), W;
  }, toArray: function(w) {
    return St(w, function(W) {
      return W;
    }) || [];
  }, only: function(w) {
    if (!Je(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, xe.Component = I, xe.Fragment = a, xe.Profiler = d, xe.PureComponent = ue, xe.StrictMode = c, xe.Suspense = g, xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = re, xe.act = H, xe.cloneElement = function(w, W, ce) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var de = T({}, w.props), we = w.key, me = w.ref, Ae = w._owner;
    if (W != null) {
      if (W.ref !== void 0 && (me = W.ref, Ae = se.current), W.key !== void 0 && (we = "" + W.key), w.type && w.type.defaultProps) var ye = w.type.defaultProps;
      for (je in W) O.call(W, je) && !pe.hasOwnProperty(je) && (de[je] = W[je] === void 0 && ye !== void 0 ? ye[je] : W[je]);
    }
    var je = arguments.length - 2;
    if (je === 1) de.children = ce;
    else if (1 < je) {
      ye = Array(je);
      for (var et = 0; et < je; et++) ye[et] = arguments[et + 2];
      de.children = ye;
    }
    return { $$typeof: i, type: w.type, key: we, ref: me, props: de, _owner: Ae };
  }, xe.createContext = function(w) {
    return w = { $$typeof: p, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: f, _context: w }, w.Consumer = w;
  }, xe.createElement = ne, xe.createFactory = function(w) {
    var W = ne.bind(null, w);
    return W.type = w, W;
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(w) {
    return { $$typeof: y, render: w };
  }, xe.isValidElement = Je, xe.lazy = function(w) {
    return { $$typeof: A, _payload: { _status: -1, _result: w }, _init: qe };
  }, xe.memo = function(w, W) {
    return { $$typeof: F, type: w, compare: W === void 0 ? null : W };
  }, xe.startTransition = function(w) {
    var W = L.transition;
    L.transition = {};
    try {
      w();
    } finally {
      L.transition = W;
    }
  }, xe.unstable_act = H, xe.useCallback = function(w, W) {
    return ke.current.useCallback(w, W);
  }, xe.useContext = function(w) {
    return ke.current.useContext(w);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(w) {
    return ke.current.useDeferredValue(w);
  }, xe.useEffect = function(w, W) {
    return ke.current.useEffect(w, W);
  }, xe.useId = function() {
    return ke.current.useId();
  }, xe.useImperativeHandle = function(w, W, ce) {
    return ke.current.useImperativeHandle(w, W, ce);
  }, xe.useInsertionEffect = function(w, W) {
    return ke.current.useInsertionEffect(w, W);
  }, xe.useLayoutEffect = function(w, W) {
    return ke.current.useLayoutEffect(w, W);
  }, xe.useMemo = function(w, W) {
    return ke.current.useMemo(w, W);
  }, xe.useReducer = function(w, W, ce) {
    return ke.current.useReducer(w, W, ce);
  }, xe.useRef = function(w) {
    return ke.current.useRef(w);
  }, xe.useState = function(w) {
    return ke.current.useState(w);
  }, xe.useSyncExternalStore = function(w, W, ce) {
    return ke.current.useSyncExternalStore(w, W, ce);
  }, xe.useTransition = function() {
    return ke.current.useTransition();
  }, xe.version = "18.3.1", xe;
}
var Md;
function Sa() {
  return Md || (Md = 1, la.exports = Vh()), la.exports;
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
var _d;
function Qh() {
  if (_d) return Wl;
  _d = 1;
  var i = Sa(), s = Symbol.for("react.element"), a = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(y, g, F) {
    var A, S = {}, E = null, ie = null;
    F !== void 0 && (E = "" + F), g.key !== void 0 && (E = "" + g.key), g.ref !== void 0 && (ie = g.ref);
    for (A in g) c.call(g, A) && !f.hasOwnProperty(A) && (S[A] = g[A]);
    if (y && y.defaultProps) for (A in g = y.defaultProps, g) S[A] === void 0 && (S[A] = g[A]);
    return { $$typeof: s, type: y, key: E, ref: ie, props: S, _owner: d.current };
  }
  return Wl.Fragment = a, Wl.jsx = p, Wl.jsxs = p, Wl;
}
var bd;
function Yh() {
  return bd || (bd = 1, ra.exports = Qh()), ra.exports;
}
var r = Yh(), Ji = {}, ia = { exports: {} }, Ct = {}, sa = { exports: {} }, oa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pd;
function Kh() {
  return Pd || (Pd = 1, (function(i) {
    function s(L, re) {
      var H = L.length;
      L.push(re);
      e: for (; 0 < H; ) {
        var w = H - 1 >>> 1, W = L[w];
        if (0 < d(W, re)) L[w] = re, L[H] = W, H = w;
        else break e;
      }
    }
    function a(L) {
      return L.length === 0 ? null : L[0];
    }
    function c(L) {
      if (L.length === 0) return null;
      var re = L[0], H = L.pop();
      if (H !== re) {
        L[0] = H;
        e: for (var w = 0, W = L.length, ce = W >>> 1; w < ce; ) {
          var de = 2 * (w + 1) - 1, we = L[de], me = de + 1, Ae = L[me];
          if (0 > d(we, H)) me < W && 0 > d(Ae, we) ? (L[w] = Ae, L[me] = H, w = me) : (L[w] = we, L[de] = H, w = de);
          else if (me < W && 0 > d(Ae, H)) L[w] = Ae, L[me] = H, w = me;
          else break e;
        }
      }
      return re;
    }
    function d(L, re) {
      var H = L.sortIndex - re.sortIndex;
      return H !== 0 ? H : L.id - re.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      i.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, y = p.now();
      i.unstable_now = function() {
        return p.now() - y;
      };
    }
    var g = [], F = [], A = 1, S = null, E = 3, ie = !1, T = !1, D = !1, I = typeof setTimeout == "function" ? setTimeout : null, ge = typeof clearTimeout == "function" ? clearTimeout : null, ue = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ne(L) {
      for (var re = a(F); re !== null; ) {
        if (re.callback === null) c(F);
        else if (re.startTime <= L) c(F), re.sortIndex = re.expirationTime, s(g, re);
        else break;
        re = a(F);
      }
    }
    function Be(L) {
      if (D = !1, Ne(L), !T) if (a(g) !== null) T = !0, qe(O);
      else {
        var re = a(F);
        re !== null && ke(Be, re.startTime - L);
      }
    }
    function O(L, re) {
      T = !1, D && (D = !1, ge(ne), ne = -1), ie = !0;
      var H = E;
      try {
        for (Ne(re), S = a(g); S !== null && (!(S.expirationTime > re) || L && !Oe()); ) {
          var w = S.callback;
          if (typeof w == "function") {
            S.callback = null, E = S.priorityLevel;
            var W = w(S.expirationTime <= re);
            re = i.unstable_now(), typeof W == "function" ? S.callback = W : S === a(g) && c(g), Ne(re);
          } else c(g);
          S = a(g);
        }
        if (S !== null) var ce = !0;
        else {
          var de = a(F);
          de !== null && ke(Be, de.startTime - re), ce = !1;
        }
        return ce;
      } finally {
        S = null, E = H, ie = !1;
      }
    }
    var se = !1, pe = null, ne = -1, Ge = 5, Je = -1;
    function Oe() {
      return !(i.unstable_now() - Je < Ge);
    }
    function Ue() {
      if (pe !== null) {
        var L = i.unstable_now();
        Je = L;
        var re = !0;
        try {
          re = pe(!0, L);
        } finally {
          re ? Ye() : (se = !1, pe = null);
        }
      } else se = !1;
    }
    var Ye;
    if (typeof ue == "function") Ye = function() {
      ue(Ue);
    };
    else if (typeof MessageChannel < "u") {
      var $e = new MessageChannel(), St = $e.port2;
      $e.port1.onmessage = Ue, Ye = function() {
        St.postMessage(null);
      };
    } else Ye = function() {
      I(Ue, 0);
    };
    function qe(L) {
      pe = L, se || (se = !0, Ye());
    }
    function ke(L, re) {
      ne = I(function() {
        L(i.unstable_now());
      }, re);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, i.unstable_continueExecution = function() {
      T || ie || (T = !0, qe(O));
    }, i.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ge = 0 < L ? Math.floor(1e3 / L) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, i.unstable_getFirstCallbackNode = function() {
      return a(g);
    }, i.unstable_next = function(L) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var re = 3;
          break;
        default:
          re = E;
      }
      var H = E;
      E = re;
      try {
        return L();
      } finally {
        E = H;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(L, re) {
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
      var H = E;
      E = L;
      try {
        return re();
      } finally {
        E = H;
      }
    }, i.unstable_scheduleCallback = function(L, re, H) {
      var w = i.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? w + H : w) : H = w, L) {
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
      return W = H + W, L = { id: A++, callback: re, priorityLevel: L, startTime: H, expirationTime: W, sortIndex: -1 }, H > w ? (L.sortIndex = H, s(F, L), a(g) === null && L === a(F) && (D ? (ge(ne), ne = -1) : D = !0, ke(Be, H - w))) : (L.sortIndex = W, s(g, L), T || ie || (T = !0, qe(O))), L;
    }, i.unstable_shouldYield = Oe, i.unstable_wrapCallback = function(L) {
      var re = E;
      return function() {
        var H = E;
        E = re;
        try {
          return L.apply(this, arguments);
        } finally {
          E = H;
        }
      };
    };
  })(oa)), oa;
}
var zd;
function Xh() {
  return zd || (zd = 1, sa.exports = Kh()), sa.exports;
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
var Rd;
function Zh() {
  if (Rd) return Ct;
  Rd = 1;
  var i = Sa(), s = Xh();
  function a(e) {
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
  var y = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, F = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, A = {}, S = {};
  function E(e) {
    return g.call(S, e) ? !0 : g.call(A, e) ? !1 : F.test(e) ? S[e] = !0 : (A[e] = !0, !1);
  }
  function ie(e, t, n, l) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return l ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function T(e, t, n, l) {
    if (t === null || typeof t > "u" || ie(e, t, n, l)) return !0;
    if (l) return !1;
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
  function D(e, t, n, l, o, u, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = l, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = h;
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
  var ge = /[\-:]([a-z])/g;
  function ue(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ge,
      ue
    );
    I[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ge, ue);
    I[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ge, ue);
    I[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ne(e, t, n, l) {
    var o = I.hasOwnProperty(t) ? I[t] : null;
    (o !== null ? o.type !== 0 : l || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (T(t, n, o, l) && (n = null), l || o === null ? E(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, l = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, l ? e.setAttributeNS(l, t, n) : e.setAttribute(t, n))));
  }
  var Be = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, O = Symbol.for("react.element"), se = Symbol.for("react.portal"), pe = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), Ge = Symbol.for("react.profiler"), Je = Symbol.for("react.provider"), Oe = Symbol.for("react.context"), Ue = Symbol.for("react.forward_ref"), Ye = Symbol.for("react.suspense"), $e = Symbol.for("react.suspense_list"), St = Symbol.for("react.memo"), qe = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), L = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = L && e[L] || e["@@iterator"], typeof e == "function" ? e : null);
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
  function de(e, t) {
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
        } catch (C) {
          var l = C;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (C) {
          l = C;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (C) {
          l = C;
        }
        e();
      }
    } catch (C) {
      if (C && l && typeof C.stack == "string") {
        for (var o = C.stack.split(`
`), u = l.stack.split(`
`), h = o.length - 1, x = u.length - 1; 1 <= h && 0 <= x && o[h] !== u[x]; ) x--;
        for (; 1 <= h && 0 <= x; h--, x--) if (o[h] !== u[x]) {
          if (h !== 1 || x !== 1)
            do
              if (h--, x--, 0 > x || o[h] !== u[x]) {
                var m = `
` + o[h].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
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
        return e = de(e.type, !1), e;
      case 11:
        return e = de(e.type.render, !1), e;
      case 1:
        return e = de(e.type, !0), e;
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case pe:
        return "Fragment";
      case se:
        return "Portal";
      case Ge:
        return "Profiler";
      case ne:
        return "StrictMode";
      case Ye:
        return "Suspense";
      case $e:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Oe:
        return (e.displayName || "Context") + ".Consumer";
      case Je:
        return (e._context.displayName || "Context") + ".Provider";
      case Ue:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case St:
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
        return t === ne ? "StrictMode" : "Mode";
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
    var t = je(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), l = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var o = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return o.call(this);
      }, set: function(h) {
        l = "" + h, u.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return l;
      }, setValue: function(h) {
        l = "" + h;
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
    var n = t.getValue(), l = "";
    return e && (l = je(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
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
  function Z(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, l = t.checked != null ? t.checked : t.defaultChecked;
    n = ye(t.value != null ? t.value : n), e._wrapperState = { initialChecked: l, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function le(e, t) {
    t = t.checked, t != null && Ne(e, "checked", t, !1);
  }
  function J(e, t) {
    le(e, t);
    var n = ye(t.value), l = t.type;
    if (n != null) l === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (l === "submit" || l === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Q(e, t.type, n) : t.hasOwnProperty("defaultValue") && Q(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function V(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var l = t.type;
      if (!(l !== "submit" && l !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Q(e, t, n) {
    (t !== "number" || _(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Ce = Array.isArray;
  function De(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ye(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, l && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function tt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ve(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(a(92));
        if (Ce(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ye(n) };
  }
  function fe(e, t) {
    var n = ye(t.value), l = ye(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), l != null && (e.defaultValue = "" + l);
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
  var pt, At = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, l, o) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, l, o);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (pt = pt || document.createElement("div"), pt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = pt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function In(e, t) {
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
  }, Q0 = ["Webkit", "ms", "Moz", "O"];
  Object.keys(en).forEach(function(e) {
    Q0.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), en[t] = en[e];
    });
  });
  function Qa(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || en.hasOwnProperty(e) && en[e] ? ("" + t).trim() : t + "px";
  }
  function Ya(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var l = n.indexOf("--") === 0, o = Qa(n, t[n], l);
      n === "float" && (n = "cssFloat"), l ? e.setProperty(n, o) : e[n] = o;
    }
  }
  var Y0 = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ps(e, t) {
    if (t) {
      if (Y0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function xs(e, t) {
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
  var gs = null;
  function ms(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ys = null, fr = null, hr = null;
  function Ka(e) {
    if (e = hl(e)) {
      if (typeof ys != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = hi(t), ys(e.stateNode, e.type, t));
    }
  }
  function Xa(e) {
    fr ? hr ? hr.push(e) : hr = [e] : fr = e;
  }
  function Za() {
    if (fr) {
      var e = fr, t = hr;
      if (hr = fr = null, Ka(e), t) for (e = 0; e < t.length; e++) Ka(t[e]);
    }
  }
  function Ga(e, t) {
    return e(t);
  }
  function Ja() {
  }
  var vs = !1;
  function qa(e, t, n) {
    if (vs) return e(t, n);
    vs = !0;
    try {
      return Ga(e, t, n);
    } finally {
      vs = !1, (fr !== null || hr !== null) && (Ja(), Za());
    }
  }
  function Qr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = hi(n);
    if (l === null) return null;
    n = l[t];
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
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
    return n;
  }
  var ws = !1;
  if (y) try {
    var Yr = {};
    Object.defineProperty(Yr, "passive", { get: function() {
      ws = !0;
    } }), window.addEventListener("test", Yr, Yr), window.removeEventListener("test", Yr, Yr);
  } catch {
    ws = !1;
  }
  function K0(e, t, n, l, o, u, h, x, m) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (M) {
      this.onError(M);
    }
  }
  var Kr = !1, Vl = null, Ql = !1, ks = null, X0 = { onError: function(e) {
    Kr = !0, Vl = e;
  } };
  function Z0(e, t, n, l, o, u, h, x, m) {
    Kr = !1, Vl = null, K0.apply(X0, arguments);
  }
  function G0(e, t, n, l, o, u, h, x, m) {
    if (Z0.apply(this, arguments), Kr) {
      if (Kr) {
        var C = Vl;
        Kr = !1, Vl = null;
      } else throw Error(a(198));
      Ql || (Ql = !0, ks = C);
    }
  }
  function On(e) {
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
  function eu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function tu(e) {
    if (On(e) !== e) throw Error(a(188));
  }
  function J0(e) {
    var t = e.alternate;
    if (!t) {
      if (t = On(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var u = o.alternate;
      if (u === null) {
        if (l = o.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (o.child === u.child) {
        for (u = o.child; u; ) {
          if (u === n) return tu(o), e;
          if (u === l) return tu(o), t;
          u = u.sibling;
        }
        throw Error(a(188));
      }
      if (n.return !== l.return) n = o, l = u;
      else {
        for (var h = !1, x = o.child; x; ) {
          if (x === n) {
            h = !0, n = o, l = u;
            break;
          }
          if (x === l) {
            h = !0, l = o, n = u;
            break;
          }
          x = x.sibling;
        }
        if (!h) {
          for (x = u.child; x; ) {
            if (x === n) {
              h = !0, n = u, l = o;
              break;
            }
            if (x === l) {
              h = !0, l = u, n = o;
              break;
            }
            x = x.sibling;
          }
          if (!h) throw Error(a(189));
        }
      }
      if (n.alternate !== l) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function nu(e) {
    return e = J0(e), e !== null ? ru(e) : null;
  }
  function ru(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ru(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var lu = s.unstable_scheduleCallback, iu = s.unstable_cancelCallback, q0 = s.unstable_shouldYield, ef = s.unstable_requestPaint, He = s.unstable_now, tf = s.unstable_getCurrentPriorityLevel, js = s.unstable_ImmediatePriority, su = s.unstable_UserBlockingPriority, Yl = s.unstable_NormalPriority, nf = s.unstable_LowPriority, ou = s.unstable_IdlePriority, Kl = null, Yt = null;
  function rf(e) {
    if (Yt && typeof Yt.onCommitFiberRoot == "function") try {
      Yt.onCommitFiberRoot(Kl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : of, lf = Math.log, sf = Math.LN2;
  function of(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (lf(e) / sf | 0) | 0;
  }
  var Xl = 64, Zl = 4194304;
  function Xr(e) {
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
  function Gl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var l = 0, o = e.suspendedLanes, u = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var x = h & ~o;
      x !== 0 ? l = Xr(x) : (u &= h, u !== 0 && (l = Xr(u)));
    } else h = n & ~o, h !== 0 ? l = Xr(h) : u !== 0 && (l = Xr(u));
    if (l === 0) return 0;
    if (t !== 0 && t !== l && (t & o) === 0 && (o = l & -l, u = t & -t, o >= u || o === 16 && (u & 4194240) !== 0)) return t;
    if ((l & 4) !== 0 && (l |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= l; 0 < t; ) n = 31 - $t(t), o = 1 << n, l |= e[n], t &= ~o;
    return l;
  }
  function af(e, t) {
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
  function uf(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var h = 31 - $t(u), x = 1 << h, m = o[h];
      m === -1 ? ((x & n) === 0 || (x & l) !== 0) && (o[h] = af(x, t)) : m <= t && (e.expiredLanes |= x), u &= ~x;
    }
  }
  function Cs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function au() {
    var e = Xl;
    return Xl <<= 1, (Xl & 4194240) === 0 && (Xl = 64), e;
  }
  function Es(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Zr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function cf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var l = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var o = 31 - $t(n), u = 1 << o;
      t[o] = 0, l[o] = -1, e[o] = -1, n &= ~u;
    }
  }
  function Ss(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - $t(n), o = 1 << l;
      o & t | e[l] & t && (e[l] |= t), n &= ~o;
    }
  }
  var Fe = 0;
  function uu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var cu, As, du, fu, hu, Fs = !1, Jl = [], gn = null, mn = null, yn = null, Gr = /* @__PURE__ */ new Map(), Jr = /* @__PURE__ */ new Map(), vn = [], df = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function pu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        gn = null;
        break;
      case "dragenter":
      case "dragleave":
        mn = null;
        break;
      case "mouseover":
      case "mouseout":
        yn = null;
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
  function qr(e, t, n, l, o, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: l, nativeEvent: u, targetContainers: [o] }, t !== null && (t = hl(t), t !== null && As(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function ff(e, t, n, l, o) {
    switch (t) {
      case "focusin":
        return gn = qr(gn, e, t, n, l, o), !0;
      case "dragenter":
        return mn = qr(mn, e, t, n, l, o), !0;
      case "mouseover":
        return yn = qr(yn, e, t, n, l, o), !0;
      case "pointerover":
        var u = o.pointerId;
        return Gr.set(u, qr(Gr.get(u) || null, e, t, n, l, o)), !0;
      case "gotpointercapture":
        return u = o.pointerId, Jr.set(u, qr(Jr.get(u) || null, e, t, n, l, o)), !0;
    }
    return !1;
  }
  function xu(e) {
    var t = Un(e.target);
    if (t !== null) {
      var n = On(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = eu(n), t !== null) {
            e.blockedOn = t, hu(e.priority, function() {
              du(n);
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
  function ql(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ws(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(n.type, n);
        gs = l, n.target.dispatchEvent(l), gs = null;
      } else return t = hl(n), t !== null && As(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function gu(e, t, n) {
    ql(e) && n.delete(t);
  }
  function hf() {
    Fs = !1, gn !== null && ql(gn) && (gn = null), mn !== null && ql(mn) && (mn = null), yn !== null && ql(yn) && (yn = null), Gr.forEach(gu), Jr.forEach(gu);
  }
  function el(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Fs || (Fs = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, hf)));
  }
  function tl(e) {
    function t(o) {
      return el(o, e);
    }
    if (0 < Jl.length) {
      el(Jl[0], e);
      for (var n = 1; n < Jl.length; n++) {
        var l = Jl[n];
        l.blockedOn === e && (l.blockedOn = null);
      }
    }
    for (gn !== null && el(gn, e), mn !== null && el(mn, e), yn !== null && el(yn, e), Gr.forEach(t), Jr.forEach(t), n = 0; n < vn.length; n++) l = vn[n], l.blockedOn === e && (l.blockedOn = null);
    for (; 0 < vn.length && (n = vn[0], n.blockedOn === null); ) xu(n), n.blockedOn === null && vn.shift();
  }
  var pr = Be.ReactCurrentBatchConfig, ei = !0;
  function pf(e, t, n, l) {
    var o = Fe, u = pr.transition;
    pr.transition = null;
    try {
      Fe = 1, Ds(e, t, n, l);
    } finally {
      Fe = o, pr.transition = u;
    }
  }
  function xf(e, t, n, l) {
    var o = Fe, u = pr.transition;
    pr.transition = null;
    try {
      Fe = 4, Ds(e, t, n, l);
    } finally {
      Fe = o, pr.transition = u;
    }
  }
  function Ds(e, t, n, l) {
    if (ei) {
      var o = Ws(e, t, n, l);
      if (o === null) Qs(e, t, l, ti, n), pu(e, l);
      else if (ff(o, e, t, n, l)) l.stopPropagation();
      else if (pu(e, l), t & 4 && -1 < df.indexOf(e)) {
        for (; o !== null; ) {
          var u = hl(o);
          if (u !== null && cu(u), u = Ws(e, t, n, l), u === null && Qs(e, t, l, ti, n), u === o) break;
          o = u;
        }
        o !== null && l.stopPropagation();
      } else Qs(e, t, l, null, n);
    }
  }
  var ti = null;
  function Ws(e, t, n, l) {
    if (ti = null, e = ms(l), e = Un(e), e !== null) if (t = On(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = eu(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ti = e, null;
  }
  function mu(e) {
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
        switch (tf()) {
          case js:
            return 1;
          case su:
            return 4;
          case Yl:
          case nf:
            return 16;
          case ou:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var wn = null, Ns = null, ni = null;
  function yu() {
    if (ni) return ni;
    var e, t = Ns, n = t.length, l, o = "value" in wn ? wn.value : wn.textContent, u = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var h = n - e;
    for (l = 1; l <= h && t[n - l] === o[u - l]; l++) ;
    return ni = o.slice(e, 1 < l ? 1 - l : void 0);
  }
  function ri(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function li() {
    return !0;
  }
  function vu() {
    return !1;
  }
  function Ft(e) {
    function t(n, l, o, u, h) {
      this._reactName = n, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? li : vu, this.isPropagationStopped = vu, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = li);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = li);
    }, persist: function() {
    }, isPersistent: li }), t;
  }
  var xr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bs = Ft(xr), nl = H({}, xr, { view: 0, detail: 0 }), gf = Ft(nl), Ms, _s, rl, ii = H({}, nl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ps, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== rl && (rl && e.type === "mousemove" ? (Ms = e.screenX - rl.screenX, _s = e.screenY - rl.screenY) : _s = Ms = 0, rl = e), Ms);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : _s;
  } }), wu = Ft(ii), mf = H({}, ii, { dataTransfer: 0 }), yf = Ft(mf), vf = H({}, nl, { relatedTarget: 0 }), bs = Ft(vf), wf = H({}, xr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), kf = Ft(wf), jf = H({}, xr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Cf = Ft(jf), Ef = H({}, xr, { data: 0 }), ku = Ft(Ef), Sf = {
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
  }, Af = {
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
  }, Ff = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Df(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ff[e]) ? !!t[e] : !1;
  }
  function Ps() {
    return Df;
  }
  var Wf = H({}, nl, { key: function(e) {
    if (e.key) {
      var t = Sf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ri(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Af[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ps, charCode: function(e) {
    return e.type === "keypress" ? ri(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ri(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Nf = Ft(Wf), Bf = H({}, ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ju = Ft(Bf), Mf = H({}, nl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ps }), _f = Ft(Mf), bf = H({}, xr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Pf = Ft(bf), zf = H({}, ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Rf = Ft(zf), Lf = [9, 13, 27, 32], zs = y && "CompositionEvent" in window, ll = null;
  y && "documentMode" in document && (ll = document.documentMode);
  var Tf = y && "TextEvent" in window && !ll, Cu = y && (!zs || ll && 8 < ll && 11 >= ll), Eu = " ", Su = !1;
  function Au(e, t) {
    switch (e) {
      case "keyup":
        return Lf.indexOf(t.keyCode) !== -1;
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
  function Fu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var gr = !1;
  function $f(e, t) {
    switch (e) {
      case "compositionend":
        return Fu(t);
      case "keypress":
        return t.which !== 32 ? null : (Su = !0, Eu);
      case "textInput":
        return e = t.data, e === Eu && Su ? null : e;
      default:
        return null;
    }
  }
  function If(e, t) {
    if (gr) return e === "compositionend" || !zs && Au(e, t) ? (e = yu(), ni = Ns = wn = null, gr = !1, e) : null;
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
        return Cu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Of = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Du(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Of[e.type] : t === "textarea";
  }
  function Wu(e, t, n, l) {
    Xa(l), t = ci(t, "onChange"), 0 < t.length && (n = new Bs("onChange", "change", null, n, l), e.push({ event: n, listeners: t }));
  }
  var il = null, sl = null;
  function Uf(e) {
    Yu(e, 0);
  }
  function si(e) {
    var t = kr(e);
    if (B(t)) return e;
  }
  function Hf(e, t) {
    if (e === "change") return t;
  }
  var Nu = !1;
  if (y) {
    var Rs;
    if (y) {
      var Ls = "oninput" in document;
      if (!Ls) {
        var Bu = document.createElement("div");
        Bu.setAttribute("oninput", "return;"), Ls = typeof Bu.oninput == "function";
      }
      Rs = Ls;
    } else Rs = !1;
    Nu = Rs && (!document.documentMode || 9 < document.documentMode);
  }
  function Mu() {
    il && (il.detachEvent("onpropertychange", _u), sl = il = null);
  }
  function _u(e) {
    if (e.propertyName === "value" && si(sl)) {
      var t = [];
      Wu(t, sl, e, ms(e)), qa(Uf, t);
    }
  }
  function Vf(e, t, n) {
    e === "focusin" ? (Mu(), il = t, sl = n, il.attachEvent("onpropertychange", _u)) : e === "focusout" && Mu();
  }
  function Qf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return si(sl);
  }
  function Yf(e, t) {
    if (e === "click") return si(t);
  }
  function Kf(e, t) {
    if (e === "input" || e === "change") return si(t);
  }
  function Xf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : Xf;
  function ol(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var o = n[l];
      if (!g.call(t, o) || !It(e[o], t[o])) return !1;
    }
    return !0;
  }
  function bu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Pu(e, t) {
    var n = bu(e);
    e = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (l = e + n.textContent.length, e <= t && l >= t) return { node: n, offset: t - e };
        e = l;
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
      n = bu(n);
    }
  }
  function zu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ru() {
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
  function Ts(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Zf(e) {
    var t = Ru(), n = e.focusedElem, l = e.selectionRange;
    if (t !== n && n && n.ownerDocument && zu(n.ownerDocument.documentElement, n)) {
      if (l !== null && Ts(n)) {
        if (t = l.start, e = l.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var o = n.textContent.length, u = Math.min(l.start, o);
          l = l.end === void 0 ? u : Math.min(l.end, o), !e.extend && u > l && (o = l, l = u, u = o), o = Pu(n, u);
          var h = Pu(
            n,
            l
          );
          o && h && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), u > l ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Gf = y && "documentMode" in document && 11 >= document.documentMode, mr = null, $s = null, al = null, Is = !1;
  function Lu(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Is || mr == null || mr !== _(l) || (l = mr, "selectionStart" in l && Ts(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), al && ol(al, l) || (al = l, l = ci($s, "onSelect"), 0 < l.length && (t = new Bs("onSelect", "select", null, t, n), e.push({ event: t, listeners: l }), t.target = mr)));
  }
  function oi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var yr = { animationend: oi("Animation", "AnimationEnd"), animationiteration: oi("Animation", "AnimationIteration"), animationstart: oi("Animation", "AnimationStart"), transitionend: oi("Transition", "TransitionEnd") }, Os = {}, Tu = {};
  y && (Tu = document.createElement("div").style, "AnimationEvent" in window || (delete yr.animationend.animation, delete yr.animationiteration.animation, delete yr.animationstart.animation), "TransitionEvent" in window || delete yr.transitionend.transition);
  function ai(e) {
    if (Os[e]) return Os[e];
    if (!yr[e]) return e;
    var t = yr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Tu) return Os[e] = t[n];
    return e;
  }
  var $u = ai("animationend"), Iu = ai("animationiteration"), Ou = ai("animationstart"), Uu = ai("transitionend"), Hu = /* @__PURE__ */ new Map(), Vu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function kn(e, t) {
    Hu.set(e, t), f(t, [e]);
  }
  for (var Us = 0; Us < Vu.length; Us++) {
    var Hs = Vu[Us], Jf = Hs.toLowerCase(), qf = Hs[0].toUpperCase() + Hs.slice(1);
    kn(Jf, "on" + qf);
  }
  kn($u, "onAnimationEnd"), kn(Iu, "onAnimationIteration"), kn(Ou, "onAnimationStart"), kn("dblclick", "onDoubleClick"), kn("focusin", "onFocus"), kn("focusout", "onBlur"), kn(Uu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ul = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), eh = new Set("cancel close invalid load scroll toggle".split(" ").concat(ul));
  function Qu(e, t, n) {
    var l = e.type || "unknown-event";
    e.currentTarget = n, G0(l, t, void 0, e), e.currentTarget = null;
  }
  function Yu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], o = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t) for (var h = l.length - 1; 0 <= h; h--) {
          var x = l[h], m = x.instance, C = x.currentTarget;
          if (x = x.listener, m !== u && o.isPropagationStopped()) break e;
          Qu(o, x, C), u = m;
        }
        else for (h = 0; h < l.length; h++) {
          if (x = l[h], m = x.instance, C = x.currentTarget, x = x.listener, m !== u && o.isPropagationStopped()) break e;
          Qu(o, x, C), u = m;
        }
      }
    }
    if (Ql) throw e = ks, Ql = !1, ks = null, e;
  }
  function _e(e, t) {
    var n = t[Js];
    n === void 0 && (n = t[Js] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Ku(t, e, 2, !1), n.add(l));
  }
  function Vs(e, t, n) {
    var l = 0;
    t && (l |= 4), Ku(n, e, l, t);
  }
  var ui = "_reactListening" + Math.random().toString(36).slice(2);
  function cl(e) {
    if (!e[ui]) {
      e[ui] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (eh.has(n) || Vs(n, !1, e), Vs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ui] || (t[ui] = !0, Vs("selectionchange", !1, t));
    }
  }
  function Ku(e, t, n, l) {
    switch (mu(t)) {
      case 1:
        var o = pf;
        break;
      case 4:
        o = xf;
        break;
      default:
        o = Ds;
    }
    n = o.bind(null, t, n, e), o = void 0, !ws || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
  }
  function Qs(e, t, n, l, o) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (; ; ) {
      if (l === null) return;
      var h = l.tag;
      if (h === 3 || h === 4) {
        var x = l.stateNode.containerInfo;
        if (x === o || x.nodeType === 8 && x.parentNode === o) break;
        if (h === 4) for (h = l.return; h !== null; ) {
          var m = h.tag;
          if ((m === 3 || m === 4) && (m = h.stateNode.containerInfo, m === o || m.nodeType === 8 && m.parentNode === o)) return;
          h = h.return;
        }
        for (; x !== null; ) {
          if (h = Un(x), h === null) return;
          if (m = h.tag, m === 5 || m === 6) {
            l = u = h;
            continue e;
          }
          x = x.parentNode;
        }
      }
      l = l.return;
    }
    qa(function() {
      var C = u, M = ms(n), P = [];
      e: {
        var N = Hu.get(e);
        if (N !== void 0) {
          var U = Bs, K = e;
          switch (e) {
            case "keypress":
              if (ri(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = Nf;
              break;
            case "focusin":
              K = "focus", U = bs;
              break;
            case "focusout":
              K = "blur", U = bs;
              break;
            case "beforeblur":
            case "afterblur":
              U = bs;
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
              U = wu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = yf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = _f;
              break;
            case $u:
            case Iu:
            case Ou:
              U = kf;
              break;
            case Uu:
              U = Pf;
              break;
            case "scroll":
              U = gf;
              break;
            case "wheel":
              U = Rf;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Cf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = ju;
          }
          var X = (t & 4) !== 0, Ve = !X && e === "scroll", k = X ? N !== null ? N + "Capture" : null : N;
          X = [];
          for (var v = C, j; v !== null; ) {
            j = v;
            var R = j.stateNode;
            if (j.tag === 5 && R !== null && (j = R, k !== null && (R = Qr(v, k), R != null && X.push(dl(v, R, j)))), Ve) break;
            v = v.return;
          }
          0 < X.length && (N = new U(N, K, null, n, M), P.push({ event: N, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", N && n !== gs && (K = n.relatedTarget || n.fromElement) && (Un(K) || K[tn])) break e;
          if ((U || N) && (N = M.window === M ? M : (N = M.ownerDocument) ? N.defaultView || N.parentWindow : window, U ? (K = n.relatedTarget || n.toElement, U = C, K = K ? Un(K) : null, K !== null && (Ve = On(K), K !== Ve || K.tag !== 5 && K.tag !== 6) && (K = null)) : (U = null, K = C), U !== K)) {
            if (X = wu, R = "onMouseLeave", k = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (X = ju, R = "onPointerLeave", k = "onPointerEnter", v = "pointer"), Ve = U == null ? N : kr(U), j = K == null ? N : kr(K), N = new X(R, v + "leave", U, n, M), N.target = Ve, N.relatedTarget = j, R = null, Un(M) === C && (X = new X(k, v + "enter", K, n, M), X.target = j, X.relatedTarget = Ve, R = X), Ve = R, U && K) t: {
              for (X = U, k = K, v = 0, j = X; j; j = vr(j)) v++;
              for (j = 0, R = k; R; R = vr(R)) j++;
              for (; 0 < v - j; ) X = vr(X), v--;
              for (; 0 < j - v; ) k = vr(k), j--;
              for (; v--; ) {
                if (X === k || k !== null && X === k.alternate) break t;
                X = vr(X), k = vr(k);
              }
              X = null;
            }
            else X = null;
            U !== null && Xu(P, N, U, X, !1), K !== null && Ve !== null && Xu(P, Ve, K, X, !0);
          }
        }
        e: {
          if (N = C ? kr(C) : window, U = N.nodeName && N.nodeName.toLowerCase(), U === "select" || U === "input" && N.type === "file") var G = Hf;
          else if (Du(N)) if (Nu) G = Kf;
          else {
            G = Qf;
            var ee = Vf;
          }
          else (U = N.nodeName) && U.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (G = Yf);
          if (G && (G = G(e, C))) {
            Wu(P, G, n, M);
            break e;
          }
          ee && ee(e, N, C), e === "focusout" && (ee = N._wrapperState) && ee.controlled && N.type === "number" && Q(N, "number", N.value);
        }
        switch (ee = C ? kr(C) : window, e) {
          case "focusin":
            (Du(ee) || ee.contentEditable === "true") && (mr = ee, $s = C, al = null);
            break;
          case "focusout":
            al = $s = mr = null;
            break;
          case "mousedown":
            Is = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Is = !1, Lu(P, n, M);
            break;
          case "selectionchange":
            if (Gf) break;
          case "keydown":
          case "keyup":
            Lu(P, n, M);
        }
        var te;
        if (zs) e: {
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
        else gr ? Au(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (Cu && n.locale !== "ko" && (gr || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && gr && (te = yu()) : (wn = M, Ns = "value" in wn ? wn.value : wn.textContent, gr = !0)), ee = ci(C, ae), 0 < ee.length && (ae = new ku(ae, e, null, n, M), P.push({ event: ae, listeners: ee }), te ? ae.data = te : (te = Fu(n), te !== null && (ae.data = te)))), (te = Tf ? $f(e, n) : If(e, n)) && (C = ci(C, "onBeforeInput"), 0 < C.length && (M = new ku("onBeforeInput", "beforeinput", null, n, M), P.push({ event: M, listeners: C }), M.data = te));
      }
      Yu(P, t);
    });
  }
  function dl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ci(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var o = e, u = o.stateNode;
      o.tag === 5 && u !== null && (o = u, u = Qr(e, n), u != null && l.unshift(dl(e, u, o)), u = Qr(e, t), u != null && l.push(dl(e, u, o))), e = e.return;
    }
    return l;
  }
  function vr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Xu(e, t, n, l, o) {
    for (var u = t._reactName, h = []; n !== null && n !== l; ) {
      var x = n, m = x.alternate, C = x.stateNode;
      if (m !== null && m === l) break;
      x.tag === 5 && C !== null && (x = C, o ? (m = Qr(n, u), m != null && h.unshift(dl(n, m, x))) : o || (m = Qr(n, u), m != null && h.push(dl(n, m, x)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var th = /\r\n?/g, nh = /\u0000|\uFFFD/g;
  function Zu(e) {
    return (typeof e == "string" ? e : "" + e).replace(th, `
`).replace(nh, "");
  }
  function di(e, t, n) {
    if (t = Zu(t), Zu(e) !== t && n) throw Error(a(425));
  }
  function fi() {
  }
  var Ys = null, Ks = null;
  function Xs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Zs = typeof setTimeout == "function" ? setTimeout : void 0, rh = typeof clearTimeout == "function" ? clearTimeout : void 0, Gu = typeof Promise == "function" ? Promise : void 0, lh = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gu < "u" ? function(e) {
    return Gu.resolve(null).then(e).catch(ih);
  } : Zs;
  function ih(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Gs(e, t) {
    var n = t, l = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
        if (l === 0) {
          e.removeChild(o), tl(t);
          return;
        }
        l--;
      } else n !== "$" && n !== "$?" && n !== "$!" || l++;
      n = o;
    } while (n);
    tl(t);
  }
  function jn(e) {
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
  function Ju(e) {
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
  var wr = Math.random().toString(36).slice(2), Kt = "__reactFiber$" + wr, fl = "__reactProps$" + wr, tn = "__reactContainer$" + wr, Js = "__reactEvents$" + wr, sh = "__reactListeners$" + wr, oh = "__reactHandles$" + wr;
  function Un(e) {
    var t = e[Kt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[tn] || n[Kt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ju(e); e !== null; ) {
          if (n = e[Kt]) return n;
          e = Ju(e);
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
  function kr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function hi(e) {
    return e[fl] || null;
  }
  var qs = [], jr = -1;
  function Cn(e) {
    return { current: e };
  }
  function be(e) {
    0 > jr || (e.current = qs[jr], qs[jr] = null, jr--);
  }
  function Me(e, t) {
    jr++, qs[jr] = e.current, e.current = t;
  }
  var En = {}, ut = Cn(En), yt = Cn(!1), Hn = En;
  function Cr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return En;
    var l = e.stateNode;
    if (l && l.__reactInternalMemoizedUnmaskedChildContext === t) return l.__reactInternalMemoizedMaskedChildContext;
    var o = {}, u;
    for (u in n) o[u] = t[u];
    return l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
  }
  function vt(e) {
    return e = e.childContextTypes, e != null;
  }
  function pi() {
    be(yt), be(ut);
  }
  function qu(e, t, n) {
    if (ut.current !== En) throw Error(a(168));
    Me(ut, t), Me(yt, n);
  }
  function ec(e, t, n) {
    var l = e.stateNode;
    if (t = t.childContextTypes, typeof l.getChildContext != "function") return n;
    l = l.getChildContext();
    for (var o in l) if (!(o in t)) throw Error(a(108, Ae(e) || "Unknown", o));
    return H({}, n, l);
  }
  function xi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || En, Hn = ut.current, Me(ut, e), Me(yt, yt.current), !0;
  }
  function tc(e, t, n) {
    var l = e.stateNode;
    if (!l) throw Error(a(169));
    n ? (e = ec(e, t, Hn), l.__reactInternalMemoizedMergedChildContext = e, be(yt), be(ut), Me(ut, e)) : be(yt), Me(yt, n);
  }
  var nn = null, gi = !1, eo = !1;
  function nc(e) {
    nn === null ? nn = [e] : nn.push(e);
  }
  function ah(e) {
    gi = !0, nc(e);
  }
  function Sn() {
    if (!eo && nn !== null) {
      eo = !0;
      var e = 0, t = Fe;
      try {
        var n = nn;
        for (Fe = 1; e < n.length; e++) {
          var l = n[e];
          do
            l = l(!0);
          while (l !== null);
        }
        nn = null, gi = !1;
      } catch (o) {
        throw nn !== null && (nn = nn.slice(e + 1)), lu(js, Sn), o;
      } finally {
        Fe = t, eo = !1;
      }
    }
    return null;
  }
  var Er = [], Sr = 0, mi = null, yi = 0, Mt = [], _t = 0, Vn = null, rn = 1, ln = "";
  function Qn(e, t) {
    Er[Sr++] = yi, Er[Sr++] = mi, mi = e, yi = t;
  }
  function rc(e, t, n) {
    Mt[_t++] = rn, Mt[_t++] = ln, Mt[_t++] = Vn, Vn = e;
    var l = rn;
    e = ln;
    var o = 32 - $t(l) - 1;
    l &= ~(1 << o), n += 1;
    var u = 32 - $t(t) + o;
    if (30 < u) {
      var h = o - o % 5;
      u = (l & (1 << h) - 1).toString(32), l >>= h, o -= h, rn = 1 << 32 - $t(t) + o | n << o | l, ln = u + e;
    } else rn = 1 << u | n << o | l, ln = e;
  }
  function to(e) {
    e.return !== null && (Qn(e, 1), rc(e, 1, 0));
  }
  function no(e) {
    for (; e === mi; ) mi = Er[--Sr], Er[Sr] = null, yi = Er[--Sr], Er[Sr] = null;
    for (; e === Vn; ) Vn = Mt[--_t], Mt[_t] = null, ln = Mt[--_t], Mt[_t] = null, rn = Mt[--_t], Mt[_t] = null;
  }
  var Dt = null, Wt = null, Pe = !1, Ot = null;
  function lc(e, t) {
    var n = Rt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ic(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Dt = e, Wt = jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Dt = e, Wt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Vn !== null ? { id: rn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Rt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Dt = e, Wt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ro(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function lo(e) {
    if (Pe) {
      var t = Wt;
      if (t) {
        var n = t;
        if (!ic(e, t)) {
          if (ro(e)) throw Error(a(418));
          t = jn(n.nextSibling);
          var l = Dt;
          t && ic(e, t) ? lc(l, n) : (e.flags = e.flags & -4097 | 2, Pe = !1, Dt = e);
        }
      } else {
        if (ro(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, Pe = !1, Dt = e;
      }
    }
  }
  function sc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Dt = e;
  }
  function vi(e) {
    if (e !== Dt) return !1;
    if (!Pe) return sc(e), Pe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Xs(e.type, e.memoizedProps)), t && (t = Wt)) {
      if (ro(e)) throw oc(), Error(a(418));
      for (; t; ) lc(e, t), t = jn(t.nextSibling);
    }
    if (sc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Wt = jn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Wt = null;
      }
    } else Wt = Dt ? jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function oc() {
    for (var e = Wt; e; ) e = jn(e.nextSibling);
  }
  function Ar() {
    Wt = Dt = null, Pe = !1;
  }
  function io(e) {
    Ot === null ? Ot = [e] : Ot.push(e);
  }
  var uh = Be.ReactCurrentBatchConfig;
  function pl(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(a(309));
          var l = n.stateNode;
        }
        if (!l) throw Error(a(147, e));
        var o = l, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(h) {
          var x = o.refs;
          h === null ? delete x[u] : x[u] = h;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function wi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function ac(e) {
    var t = e._init;
    return t(e._payload);
  }
  function uc(e) {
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
    function l(k, v) {
      for (k = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? k.set(v.key, v) : k.set(v.index, v), v = v.sibling;
      return k;
    }
    function o(k, v) {
      return k = _n(k, v), k.index = 0, k.sibling = null, k;
    }
    function u(k, v, j) {
      return k.index = j, e ? (j = k.alternate, j !== null ? (j = j.index, j < v ? (k.flags |= 2, v) : j) : (k.flags |= 2, v)) : (k.flags |= 1048576, v);
    }
    function h(k) {
      return e && k.alternate === null && (k.flags |= 2), k;
    }
    function x(k, v, j, R) {
      return v === null || v.tag !== 6 ? (v = Go(j, k.mode, R), v.return = k, v) : (v = o(v, j), v.return = k, v);
    }
    function m(k, v, j, R) {
      var G = j.type;
      return G === pe ? M(k, v, j.props.children, R, j.key) : v !== null && (v.elementType === G || typeof G == "object" && G !== null && G.$$typeof === qe && ac(G) === v.type) ? (R = o(v, j.props), R.ref = pl(k, v, j), R.return = k, R) : (R = Hi(j.type, j.key, j.props, null, k.mode, R), R.ref = pl(k, v, j), R.return = k, R);
    }
    function C(k, v, j, R) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== j.containerInfo || v.stateNode.implementation !== j.implementation ? (v = Jo(j, k.mode, R), v.return = k, v) : (v = o(v, j.children || []), v.return = k, v);
    }
    function M(k, v, j, R, G) {
      return v === null || v.tag !== 7 ? (v = er(j, k.mode, R, G), v.return = k, v) : (v = o(v, j), v.return = k, v);
    }
    function P(k, v, j) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = Go("" + v, k.mode, j), v.return = k, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case O:
            return j = Hi(v.type, v.key, v.props, null, k.mode, j), j.ref = pl(k, null, v), j.return = k, j;
          case se:
            return v = Jo(v, k.mode, j), v.return = k, v;
          case qe:
            var R = v._init;
            return P(k, R(v._payload), j);
        }
        if (Ce(v) || re(v)) return v = er(v, k.mode, j, null), v.return = k, v;
        wi(k, v);
      }
      return null;
    }
    function N(k, v, j, R) {
      var G = v !== null ? v.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number") return G !== null ? null : x(k, v, "" + j, R);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case O:
            return j.key === G ? m(k, v, j, R) : null;
          case se:
            return j.key === G ? C(k, v, j, R) : null;
          case qe:
            return G = j._init, N(
              k,
              v,
              G(j._payload),
              R
            );
        }
        if (Ce(j) || re(j)) return G !== null ? null : M(k, v, j, R, null);
        wi(k, j);
      }
      return null;
    }
    function U(k, v, j, R, G) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return k = k.get(j) || null, x(v, k, "" + R, G);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case O:
            return k = k.get(R.key === null ? j : R.key) || null, m(v, k, R, G);
          case se:
            return k = k.get(R.key === null ? j : R.key) || null, C(v, k, R, G);
          case qe:
            var ee = R._init;
            return U(k, v, j, ee(R._payload), G);
        }
        if (Ce(R) || re(R)) return k = k.get(j) || null, M(v, k, R, G, null);
        wi(v, R);
      }
      return null;
    }
    function K(k, v, j, R) {
      for (var G = null, ee = null, te = v, ae = v = 0, it = null; te !== null && ae < j.length; ae++) {
        te.index > ae ? (it = te, te = null) : it = te.sibling;
        var Se = N(k, te, j[ae], R);
        if (Se === null) {
          te === null && (te = it);
          break;
        }
        e && te && Se.alternate === null && t(k, te), v = u(Se, v, ae), ee === null ? G = Se : ee.sibling = Se, ee = Se, te = it;
      }
      if (ae === j.length) return n(k, te), Pe && Qn(k, ae), G;
      if (te === null) {
        for (; ae < j.length; ae++) te = P(k, j[ae], R), te !== null && (v = u(te, v, ae), ee === null ? G = te : ee.sibling = te, ee = te);
        return Pe && Qn(k, ae), G;
      }
      for (te = l(k, te); ae < j.length; ae++) it = U(te, k, ae, j[ae], R), it !== null && (e && it.alternate !== null && te.delete(it.key === null ? ae : it.key), v = u(it, v, ae), ee === null ? G = it : ee.sibling = it, ee = it);
      return e && te.forEach(function(bn) {
        return t(k, bn);
      }), Pe && Qn(k, ae), G;
    }
    function X(k, v, j, R) {
      var G = re(j);
      if (typeof G != "function") throw Error(a(150));
      if (j = G.call(j), j == null) throw Error(a(151));
      for (var ee = G = null, te = v, ae = v = 0, it = null, Se = j.next(); te !== null && !Se.done; ae++, Se = j.next()) {
        te.index > ae ? (it = te, te = null) : it = te.sibling;
        var bn = N(k, te, Se.value, R);
        if (bn === null) {
          te === null && (te = it);
          break;
        }
        e && te && bn.alternate === null && t(k, te), v = u(bn, v, ae), ee === null ? G = bn : ee.sibling = bn, ee = bn, te = it;
      }
      if (Se.done) return n(
        k,
        te
      ), Pe && Qn(k, ae), G;
      if (te === null) {
        for (; !Se.done; ae++, Se = j.next()) Se = P(k, Se.value, R), Se !== null && (v = u(Se, v, ae), ee === null ? G = Se : ee.sibling = Se, ee = Se);
        return Pe && Qn(k, ae), G;
      }
      for (te = l(k, te); !Se.done; ae++, Se = j.next()) Se = U(te, k, ae, Se.value, R), Se !== null && (e && Se.alternate !== null && te.delete(Se.key === null ? ae : Se.key), v = u(Se, v, ae), ee === null ? G = Se : ee.sibling = Se, ee = Se);
      return e && te.forEach(function(Oh) {
        return t(k, Oh);
      }), Pe && Qn(k, ae), G;
    }
    function Ve(k, v, j, R) {
      if (typeof j == "object" && j !== null && j.type === pe && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case O:
            e: {
              for (var G = j.key, ee = v; ee !== null; ) {
                if (ee.key === G) {
                  if (G = j.type, G === pe) {
                    if (ee.tag === 7) {
                      n(k, ee.sibling), v = o(ee, j.props.children), v.return = k, k = v;
                      break e;
                    }
                  } else if (ee.elementType === G || typeof G == "object" && G !== null && G.$$typeof === qe && ac(G) === ee.type) {
                    n(k, ee.sibling), v = o(ee, j.props), v.ref = pl(k, ee, j), v.return = k, k = v;
                    break e;
                  }
                  n(k, ee);
                  break;
                } else t(k, ee);
                ee = ee.sibling;
              }
              j.type === pe ? (v = er(j.props.children, k.mode, R, j.key), v.return = k, k = v) : (R = Hi(j.type, j.key, j.props, null, k.mode, R), R.ref = pl(k, v, j), R.return = k, k = R);
            }
            return h(k);
          case se:
            e: {
              for (ee = j.key; v !== null; ) {
                if (v.key === ee) if (v.tag === 4 && v.stateNode.containerInfo === j.containerInfo && v.stateNode.implementation === j.implementation) {
                  n(k, v.sibling), v = o(v, j.children || []), v.return = k, k = v;
                  break e;
                } else {
                  n(k, v);
                  break;
                }
                else t(k, v);
                v = v.sibling;
              }
              v = Jo(j, k.mode, R), v.return = k, k = v;
            }
            return h(k);
          case qe:
            return ee = j._init, Ve(k, v, ee(j._payload), R);
        }
        if (Ce(j)) return K(k, v, j, R);
        if (re(j)) return X(k, v, j, R);
        wi(k, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" ? (j = "" + j, v !== null && v.tag === 6 ? (n(k, v.sibling), v = o(v, j), v.return = k, k = v) : (n(k, v), v = Go(j, k.mode, R), v.return = k, k = v), h(k)) : n(k, v);
    }
    return Ve;
  }
  var Fr = uc(!0), cc = uc(!1), ki = Cn(null), ji = null, Dr = null, so = null;
  function oo() {
    so = Dr = ji = null;
  }
  function ao(e) {
    var t = ki.current;
    be(ki), e._currentValue = t;
  }
  function uo(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Wr(e, t) {
    ji = e, so = Dr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (wt = !0), e.firstContext = null);
  }
  function bt(e) {
    var t = e._currentValue;
    if (so !== e) if (e = { context: e, memoizedValue: t, next: null }, Dr === null) {
      if (ji === null) throw Error(a(308));
      Dr = e, ji.dependencies = { lanes: 0, firstContext: e };
    } else Dr = Dr.next = e;
    return t;
  }
  var Yn = null;
  function co(e) {
    Yn === null ? Yn = [e] : Yn.push(e);
  }
  function dc(e, t, n, l) {
    var o = t.interleaved;
    return o === null ? (n.next = n, co(t)) : (n.next = o.next, o.next = n), t.interleaved = n, sn(e, l);
  }
  function sn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var An = !1;
  function fo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function fc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Fn(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ee & 2) !== 0) {
      var o = l.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), l.pending = t, sn(e, n);
    }
    return o = l.interleaved, o === null ? (t.next = t, co(l)) : (t.next = o.next, o.next = t), l.interleaved = t, sn(e, n);
  }
  function Ci(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ss(e, n);
    }
  }
  function hc(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var o = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? o = u = h : u = u.next = h, n = n.next;
        } while (n !== null);
        u === null ? o = u = t : u = u.next = t;
      } else o = u = t;
      n = { baseState: l.baseState, firstBaseUpdate: o, lastBaseUpdate: u, shared: l.shared, effects: l.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ei(e, t, n, l) {
    var o = e.updateQueue;
    An = !1;
    var u = o.firstBaseUpdate, h = o.lastBaseUpdate, x = o.shared.pending;
    if (x !== null) {
      o.shared.pending = null;
      var m = x, C = m.next;
      m.next = null, h === null ? u = C : h.next = C, h = m;
      var M = e.alternate;
      M !== null && (M = M.updateQueue, x = M.lastBaseUpdate, x !== h && (x === null ? M.firstBaseUpdate = C : x.next = C, M.lastBaseUpdate = m));
    }
    if (u !== null) {
      var P = o.baseState;
      h = 0, M = C = m = null, x = u;
      do {
        var N = x.lane, U = x.eventTime;
        if ((l & N) === N) {
          M !== null && (M = M.next = {
            eventTime: U,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var K = e, X = x;
            switch (N = t, U = n, X.tag) {
              case 1:
                if (K = X.payload, typeof K == "function") {
                  P = K.call(U, P, N);
                  break e;
                }
                P = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = X.payload, N = typeof K == "function" ? K.call(U, P, N) : K, N == null) break e;
                P = H({}, P, N);
                break e;
              case 2:
                An = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, N = o.effects, N === null ? o.effects = [x] : N.push(x));
        } else U = { eventTime: U, lane: N, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, M === null ? (C = M = U, m = P) : M = M.next = U, h |= N;
        if (x = x.next, x === null) {
          if (x = o.shared.pending, x === null) break;
          N = x, x = N.next, N.next = null, o.lastBaseUpdate = N, o.shared.pending = null;
        }
      } while (!0);
      if (M === null && (m = P), o.baseState = m, o.firstBaseUpdate = C, o.lastBaseUpdate = M, t = o.shared.interleaved, t !== null) {
        o = t;
        do
          h |= o.lane, o = o.next;
        while (o !== t);
      } else u === null && (o.shared.lanes = 0);
      Zn |= h, e.lanes = h, e.memoizedState = P;
    }
  }
  function pc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var l = e[t], o = l.callback;
      if (o !== null) {
        if (l.callback = null, l = n, typeof o != "function") throw Error(a(191, o));
        o.call(l);
      }
    }
  }
  var xl = {}, Xt = Cn(xl), gl = Cn(xl), ml = Cn(xl);
  function Kn(e) {
    if (e === xl) throw Error(a(174));
    return e;
  }
  function ho(e, t) {
    switch (Me(ml, t), Me(gl, e), Me(Xt, xl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : at(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = at(t, e);
    }
    be(Xt), Me(Xt, t);
  }
  function Nr() {
    be(Xt), be(gl), be(ml);
  }
  function xc(e) {
    Kn(ml.current);
    var t = Kn(Xt.current), n = at(t, e.type);
    t !== n && (Me(gl, e), Me(Xt, n));
  }
  function po(e) {
    gl.current === e && (be(Xt), be(gl));
  }
  var Le = Cn(0);
  function Si(e) {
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
  var xo = [];
  function go() {
    for (var e = 0; e < xo.length; e++) xo[e]._workInProgressVersionPrimary = null;
    xo.length = 0;
  }
  var Ai = Be.ReactCurrentDispatcher, mo = Be.ReactCurrentBatchConfig, Xn = 0, Te = null, Xe = null, rt = null, Fi = !1, yl = !1, vl = 0, ch = 0;
  function ct() {
    throw Error(a(321));
  }
  function yo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!It(e[n], t[n])) return !1;
    return !0;
  }
  function vo(e, t, n, l, o, u) {
    if (Xn = u, Te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ai.current = e === null || e.memoizedState === null ? ph : xh, e = n(l, o), yl) {
      u = 0;
      do {
        if (yl = !1, vl = 0, 25 <= u) throw Error(a(301));
        u += 1, rt = Xe = null, t.updateQueue = null, Ai.current = gh, e = n(l, o);
      } while (yl);
    }
    if (Ai.current = Ni, t = Xe !== null && Xe.next !== null, Xn = 0, rt = Xe = Te = null, Fi = !1, t) throw Error(a(300));
    return e;
  }
  function wo() {
    var e = vl !== 0;
    return vl = 0, e;
  }
  function Zt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return rt === null ? Te.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function Pt() {
    if (Xe === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Xe.next;
    var t = rt === null ? Te.memoizedState : rt.next;
    if (t !== null) rt = t, Xe = e;
    else {
      if (e === null) throw Error(a(310));
      Xe = e, e = { memoizedState: Xe.memoizedState, baseState: Xe.baseState, baseQueue: Xe.baseQueue, queue: Xe.queue, next: null }, rt === null ? Te.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function wl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ko(e) {
    var t = Pt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var l = Xe, o = l.baseQueue, u = n.pending;
    if (u !== null) {
      if (o !== null) {
        var h = o.next;
        o.next = u.next, u.next = h;
      }
      l.baseQueue = o = u, n.pending = null;
    }
    if (o !== null) {
      u = o.next, l = l.baseState;
      var x = h = null, m = null, C = u;
      do {
        var M = C.lane;
        if ((Xn & M) === M) m !== null && (m = m.next = { lane: 0, action: C.action, hasEagerState: C.hasEagerState, eagerState: C.eagerState, next: null }), l = C.hasEagerState ? C.eagerState : e(l, C.action);
        else {
          var P = {
            lane: M,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          };
          m === null ? (x = m = P, h = l) : m = m.next = P, Te.lanes |= M, Zn |= M;
        }
        C = C.next;
      } while (C !== null && C !== u);
      m === null ? h = l : m.next = x, It(l, t.memoizedState) || (wt = !0), t.memoizedState = l, t.baseState = h, t.baseQueue = m, n.lastRenderedState = l;
    }
    if (e = n.interleaved, e !== null) {
      o = e;
      do
        u = o.lane, Te.lanes |= u, Zn |= u, o = o.next;
      while (o !== e);
    } else o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function jo(e) {
    var t = Pt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, o = n.pending, u = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var h = o = o.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== o);
      It(u, t.memoizedState) || (wt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function gc() {
  }
  function mc(e, t) {
    var n = Te, l = Pt(), o = t(), u = !It(l.memoizedState, o);
    if (u && (l.memoizedState = o, wt = !0), l = l.queue, Co(wc.bind(null, n, l, e), [e]), l.getSnapshot !== t || u || rt !== null && rt.memoizedState.tag & 1) {
      if (n.flags |= 2048, kl(9, vc.bind(null, n, l, o, t), void 0, null), lt === null) throw Error(a(349));
      (Xn & 30) !== 0 || yc(n, t, o);
    }
    return o;
  }
  function yc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vc(e, t, n, l) {
    t.value = n, t.getSnapshot = l, kc(t) && jc(e);
  }
  function wc(e, t, n) {
    return n(function() {
      kc(t) && jc(e);
    });
  }
  function kc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !It(e, n);
    } catch {
      return !0;
    }
  }
  function jc(e) {
    var t = sn(e, 1);
    t !== null && Qt(t, e, 1, -1);
  }
  function Cc(e) {
    var t = Zt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: wl, lastRenderedState: e }, t.queue = e, e = e.dispatch = hh.bind(null, Te, e), [t.memoizedState, e];
  }
  function kl(e, t, n, l) {
    return e = { tag: e, create: t, destroy: n, deps: l, next: null }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e)), e;
  }
  function Ec() {
    return Pt().memoizedState;
  }
  function Di(e, t, n, l) {
    var o = Zt();
    Te.flags |= e, o.memoizedState = kl(1 | t, n, void 0, l === void 0 ? null : l);
  }
  function Wi(e, t, n, l) {
    var o = Pt();
    l = l === void 0 ? null : l;
    var u = void 0;
    if (Xe !== null) {
      var h = Xe.memoizedState;
      if (u = h.destroy, l !== null && yo(l, h.deps)) {
        o.memoizedState = kl(t, n, u, l);
        return;
      }
    }
    Te.flags |= e, o.memoizedState = kl(1 | t, n, u, l);
  }
  function Sc(e, t) {
    return Di(8390656, 8, e, t);
  }
  function Co(e, t) {
    return Wi(2048, 8, e, t);
  }
  function Ac(e, t) {
    return Wi(4, 2, e, t);
  }
  function Fc(e, t) {
    return Wi(4, 4, e, t);
  }
  function Dc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Wc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Wi(4, 4, Dc.bind(null, t, e), n);
  }
  function Eo() {
  }
  function Nc(e, t) {
    var n = Pt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return l !== null && t !== null && yo(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function Bc(e, t) {
    var n = Pt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return l !== null && t !== null && yo(t, l[1]) ? l[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Mc(e, t, n) {
    return (Xn & 21) === 0 ? (e.baseState && (e.baseState = !1, wt = !0), e.memoizedState = n) : (It(n, t) || (n = au(), Te.lanes |= n, Zn |= n, e.baseState = !0), t);
  }
  function dh(e, t) {
    var n = Fe;
    Fe = n !== 0 && 4 > n ? n : 4, e(!0);
    var l = mo.transition;
    mo.transition = {};
    try {
      e(!1), t();
    } finally {
      Fe = n, mo.transition = l;
    }
  }
  function _c() {
    return Pt().memoizedState;
  }
  function fh(e, t, n) {
    var l = Bn(e);
    if (n = { lane: l, action: n, hasEagerState: !1, eagerState: null, next: null }, bc(e)) Pc(t, n);
    else if (n = dc(e, t, n, l), n !== null) {
      var o = gt();
      Qt(n, e, l, o), zc(n, t, l);
    }
  }
  function hh(e, t, n) {
    var l = Bn(e), o = { lane: l, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (bc(e)) Pc(t, o);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var h = t.lastRenderedState, x = u(h, n);
        if (o.hasEagerState = !0, o.eagerState = x, It(x, h)) {
          var m = t.interleaved;
          m === null ? (o.next = o, co(t)) : (o.next = m.next, m.next = o), t.interleaved = o;
          return;
        }
      } catch {
      } finally {
      }
      n = dc(e, t, o, l), n !== null && (o = gt(), Qt(n, e, l, o), zc(n, t, l));
    }
  }
  function bc(e) {
    var t = e.alternate;
    return e === Te || t !== null && t === Te;
  }
  function Pc(e, t) {
    yl = Fi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function zc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ss(e, n);
    }
  }
  var Ni = { readContext: bt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, ph = { readContext: bt, useCallback: function(e, t) {
    return Zt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: bt, useEffect: Sc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Di(
      4194308,
      4,
      Dc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Di(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Di(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Zt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var l = Zt();
    return t = n !== void 0 ? n(t) : t, l.memoizedState = l.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, l.queue = e, e = e.dispatch = fh.bind(null, Te, e), [l.memoizedState, e];
  }, useRef: function(e) {
    var t = Zt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Cc, useDebugValue: Eo, useDeferredValue: function(e) {
    return Zt().memoizedState = e;
  }, useTransition: function() {
    var e = Cc(!1), t = e[0];
    return e = dh.bind(null, e[1]), Zt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var l = Te, o = Zt();
    if (Pe) {
      if (n === void 0) throw Error(a(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(a(349));
      (Xn & 30) !== 0 || yc(l, t, n);
    }
    o.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return o.queue = u, Sc(wc.bind(
      null,
      l,
      u,
      e
    ), [e]), l.flags |= 2048, kl(9, vc.bind(null, l, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = Zt(), t = lt.identifierPrefix;
    if (Pe) {
      var n = ln, l = rn;
      n = (l & ~(1 << 32 - $t(l) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = vl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ch++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, xh = {
    readContext: bt,
    useCallback: Nc,
    useContext: bt,
    useEffect: Co,
    useImperativeHandle: Wc,
    useInsertionEffect: Ac,
    useLayoutEffect: Fc,
    useMemo: Bc,
    useReducer: ko,
    useRef: Ec,
    useState: function() {
      return ko(wl);
    },
    useDebugValue: Eo,
    useDeferredValue: function(e) {
      var t = Pt();
      return Mc(t, Xe.memoizedState, e);
    },
    useTransition: function() {
      var e = ko(wl)[0], t = Pt().memoizedState;
      return [e, t];
    },
    useMutableSource: gc,
    useSyncExternalStore: mc,
    useId: _c,
    unstable_isNewReconciler: !1
  }, gh = { readContext: bt, useCallback: Nc, useContext: bt, useEffect: Co, useImperativeHandle: Wc, useInsertionEffect: Ac, useLayoutEffect: Fc, useMemo: Bc, useReducer: jo, useRef: Ec, useState: function() {
    return jo(wl);
  }, useDebugValue: Eo, useDeferredValue: function(e) {
    var t = Pt();
    return Xe === null ? t.memoizedState = e : Mc(t, Xe.memoizedState, e);
  }, useTransition: function() {
    var e = jo(wl)[0], t = Pt().memoizedState;
    return [e, t];
  }, useMutableSource: gc, useSyncExternalStore: mc, useId: _c, unstable_isNewReconciler: !1 };
  function Ut(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function So(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : H({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Bi = { isMounted: function(e) {
    return (e = e._reactInternals) ? On(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var l = gt(), o = Bn(e), u = on(l, o);
    u.payload = t, n != null && (u.callback = n), t = Fn(e, u, o), t !== null && (Qt(t, e, o, l), Ci(t, e, o));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var l = gt(), o = Bn(e), u = on(l, o);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = Fn(e, u, o), t !== null && (Qt(t, e, o, l), Ci(t, e, o));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = gt(), l = Bn(e), o = on(n, l);
    o.tag = 2, t != null && (o.callback = t), t = Fn(e, o, l), t !== null && (Qt(t, e, l, n), Ci(t, e, l));
  } };
  function Rc(e, t, n, l, o, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, h) : t.prototype && t.prototype.isPureReactComponent ? !ol(n, l) || !ol(o, u) : !0;
  }
  function Lc(e, t, n) {
    var l = !1, o = En, u = t.contextType;
    return typeof u == "object" && u !== null ? u = bt(u) : (o = vt(t) ? Hn : ut.current, l = t.contextTypes, u = (l = l != null) ? Cr(e, o) : En), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Bi, e.stateNode = t, t._reactInternals = e, l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Tc(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && Bi.enqueueReplaceState(t, t.state, null);
  }
  function Ao(e, t, n, l) {
    var o = e.stateNode;
    o.props = n, o.state = e.memoizedState, o.refs = {}, fo(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? o.context = bt(u) : (u = vt(t) ? Hn : ut.current, o.context = Cr(e, u)), o.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (So(e, t, u, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && Bi.enqueueReplaceState(o, o.state, null), Ei(e, n, o, l), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Br(e, t) {
    try {
      var n = "", l = t;
      do
        n += we(l), l = l.return;
      while (l);
      var o = n;
    } catch (u) {
      o = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: o, digest: null };
  }
  function Fo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Do(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var mh = typeof WeakMap == "function" ? WeakMap : Map;
  function $c(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var l = t.value;
    return n.callback = function() {
      Li || (Li = !0, Uo = l), Do(e, t);
    }, n;
  }
  function Ic(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var l = e.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var o = t.value;
      n.payload = function() {
        return l(o);
      }, n.callback = function() {
        Do(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      Do(e, t), typeof l != "function" && (Wn === null ? Wn = /* @__PURE__ */ new Set([this]) : Wn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Oc(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new mh();
      var o = /* @__PURE__ */ new Set();
      l.set(t, o);
    } else o = l.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(t, o));
    o.has(n) || (o.add(n), e = Bh.bind(null, e, t, n), t.then(e, e));
  }
  function Uc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Hc(e, t, n, l, o) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, Fn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = o, e);
  }
  var yh = Be.ReactCurrentOwner, wt = !1;
  function xt(e, t, n, l) {
    t.child = e === null ? cc(t, null, n, l) : Fr(t, e.child, n, l);
  }
  function Vc(e, t, n, l, o) {
    n = n.render;
    var u = t.ref;
    return Wr(t, o), l = vo(e, t, n, l, u, o), n = wo(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, an(e, t, o)) : (Pe && n && to(t), t.flags |= 1, xt(e, t, l, o), t.child);
  }
  function Qc(e, t, n, l, o) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Zo(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Yc(e, t, u, l, o)) : (e = Hi(n.type, null, l, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & o) === 0) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ol, n(h, l) && e.ref === t.ref) return an(e, t, o);
    }
    return t.flags |= 1, e = _n(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yc(e, t, n, l, o) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (ol(u, l) && e.ref === t.ref) if (wt = !1, t.pendingProps = l = u, (e.lanes & o) !== 0) (e.flags & 131072) !== 0 && (wt = !0);
      else return t.lanes = e.lanes, an(e, t, o);
    }
    return Wo(e, t, n, l, o);
  }
  function Kc(e, t, n) {
    var l = t.pendingProps, o = l.children, u = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Me(_r, Nt), Nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Me(_r, Nt), Nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, l = u !== null ? u.baseLanes : n, Me(_r, Nt), Nt |= l;
    }
    else u !== null ? (l = u.baseLanes | n, t.memoizedState = null) : l = n, Me(_r, Nt), Nt |= l;
    return xt(e, t, o, n), t.child;
  }
  function Xc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Wo(e, t, n, l, o) {
    var u = vt(n) ? Hn : ut.current;
    return u = Cr(t, u), Wr(t, o), n = vo(e, t, n, l, u, o), l = wo(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, an(e, t, o)) : (Pe && l && to(t), t.flags |= 1, xt(e, t, n, o), t.child);
  }
  function Zc(e, t, n, l, o) {
    if (vt(n)) {
      var u = !0;
      xi(t);
    } else u = !1;
    if (Wr(t, o), t.stateNode === null) _i(e, t), Lc(t, n, l), Ao(t, n, l, o), l = !0;
    else if (e === null) {
      var h = t.stateNode, x = t.memoizedProps;
      h.props = x;
      var m = h.context, C = n.contextType;
      typeof C == "object" && C !== null ? C = bt(C) : (C = vt(n) ? Hn : ut.current, C = Cr(t, C));
      var M = n.getDerivedStateFromProps, P = typeof M == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      P || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== l || m !== C) && Tc(t, h, l, C), An = !1;
      var N = t.memoizedState;
      h.state = N, Ei(t, l, h, o), m = t.memoizedState, x !== l || N !== m || yt.current || An ? (typeof M == "function" && (So(t, n, M, l), m = t.memoizedState), (x = An || Rc(t, n, x, l, N, m, C)) ? (P || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = m), h.props = l, h.state = m, h.context = C, l = x) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      h = t.stateNode, fc(e, t), x = t.memoizedProps, C = t.type === t.elementType ? x : Ut(t.type, x), h.props = C, P = t.pendingProps, N = h.context, m = n.contextType, typeof m == "object" && m !== null ? m = bt(m) : (m = vt(n) ? Hn : ut.current, m = Cr(t, m));
      var U = n.getDerivedStateFromProps;
      (M = typeof U == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== P || N !== m) && Tc(t, h, l, m), An = !1, N = t.memoizedState, h.state = N, Ei(t, l, h, o);
      var K = t.memoizedState;
      x !== P || N !== K || yt.current || An ? (typeof U == "function" && (So(t, n, U, l), K = t.memoizedState), (C = An || Rc(t, n, C, l, N, K, m) || !1) ? (M || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(l, K, m), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(l, K, m)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = K), h.props = l, h.state = K, h.context = m, l = C) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return No(e, t, n, l, u, o);
  }
  function No(e, t, n, l, o, u) {
    Xc(e, t);
    var h = (t.flags & 128) !== 0;
    if (!l && !h) return o && tc(t, n, !1), an(e, t, u);
    l = t.stateNode, yh.current = t;
    var x = h && typeof n.getDerivedStateFromError != "function" ? null : l.render();
    return t.flags |= 1, e !== null && h ? (t.child = Fr(t, e.child, null, u), t.child = Fr(t, null, x, u)) : xt(e, t, x, u), t.memoizedState = l.state, o && tc(t, n, !0), t.child;
  }
  function Gc(e) {
    var t = e.stateNode;
    t.pendingContext ? qu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && qu(e, t.context, !1), ho(e, t.containerInfo);
  }
  function Jc(e, t, n, l, o) {
    return Ar(), io(o), t.flags |= 256, xt(e, t, n, l), t.child;
  }
  var Bo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Mo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function qc(e, t, n) {
    var l = t.pendingProps, o = Le.current, u = !1, h = (t.flags & 128) !== 0, x;
    if ((x = h) || (x = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), x ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), Me(Le, o & 1), e === null)
      return lo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = l.children, e = l.fallback, u ? (l = t.mode, u = t.child, h = { mode: "hidden", children: h }, (l & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = h) : u = Vi(h, l, 0, null), e = er(e, l, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Mo(n), t.memoizedState = Bo, e) : _o(t, h));
    if (o = e.memoizedState, o !== null && (x = o.dehydrated, x !== null)) return vh(e, t, h, l, x, o, n);
    if (u) {
      u = l.fallback, h = t.mode, o = e.child, x = o.sibling;
      var m = { mode: "hidden", children: l.children };
      return (h & 1) === 0 && t.child !== o ? (l = t.child, l.childLanes = 0, l.pendingProps = m, t.deletions = null) : (l = _n(o, m), l.subtreeFlags = o.subtreeFlags & 14680064), x !== null ? u = _n(x, u) : (u = er(u, h, n, null), u.flags |= 2), u.return = t, l.return = t, l.sibling = u, t.child = l, l = u, u = t.child, h = e.child.memoizedState, h = h === null ? Mo(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, u.memoizedState = h, u.childLanes = e.childLanes & ~n, t.memoizedState = Bo, l;
    }
    return u = e.child, e = u.sibling, l = _n(u, { mode: "visible", children: l.children }), (t.mode & 1) === 0 && (l.lanes = n), l.return = t, l.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = l, t.memoizedState = null, l;
  }
  function _o(e, t) {
    return t = Vi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Mi(e, t, n, l) {
    return l !== null && io(l), Fr(t, e.child, null, n), e = _o(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function vh(e, t, n, l, o, u, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, l = Fo(Error(a(422))), Mi(e, t, h, l)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = l.fallback, o = t.mode, l = Vi({ mode: "visible", children: l.children }, o, 0, null), u = er(u, o, h, null), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, (t.mode & 1) !== 0 && Fr(t, e.child, null, h), t.child.memoizedState = Mo(h), t.memoizedState = Bo, u);
    if ((t.mode & 1) === 0) return Mi(e, t, h, null);
    if (o.data === "$!") {
      if (l = o.nextSibling && o.nextSibling.dataset, l) var x = l.dgst;
      return l = x, u = Error(a(419)), l = Fo(u, l, void 0), Mi(e, t, h, l);
    }
    if (x = (h & e.childLanes) !== 0, wt || x) {
      if (l = lt, l !== null) {
        switch (h & -h) {
          case 4:
            o = 2;
            break;
          case 16:
            o = 8;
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
            o = 32;
            break;
          case 536870912:
            o = 268435456;
            break;
          default:
            o = 0;
        }
        o = (o & (l.suspendedLanes | h)) !== 0 ? 0 : o, o !== 0 && o !== u.retryLane && (u.retryLane = o, sn(e, o), Qt(l, e, o, -1));
      }
      return Xo(), l = Fo(Error(a(421))), Mi(e, t, h, l);
    }
    return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Mh.bind(null, e), o._reactRetry = t, null) : (e = u.treeContext, Wt = jn(o.nextSibling), Dt = t, Pe = !0, Ot = null, e !== null && (Mt[_t++] = rn, Mt[_t++] = ln, Mt[_t++] = Vn, rn = e.id, ln = e.overflow, Vn = t), t = _o(t, l.children), t.flags |= 4096, t);
  }
  function ed(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), uo(e.return, t, n);
  }
  function bo(e, t, n, l, o) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: l, tail: n, tailMode: o } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = l, u.tail = n, u.tailMode = o);
  }
  function td(e, t, n) {
    var l = t.pendingProps, o = l.revealOrder, u = l.tail;
    if (xt(e, t, l.children, n), l = Le.current, (l & 2) !== 0) l = l & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ed(e, n, t);
        else if (e.tag === 19) ed(e, n, t);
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
      l &= 1;
    }
    if (Me(Le, l), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Si(e) === null && (o = n), n = n.sibling;
        n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), bo(t, !1, o, n, u);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && Si(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        bo(t, !0, n, null, u);
        break;
      case "together":
        bo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function _i(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function an(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Zn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, n = _n(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = _n(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function wh(e, t, n) {
    switch (t.tag) {
      case 3:
        Gc(t), Ar();
        break;
      case 5:
        xc(t);
        break;
      case 1:
        vt(t.type) && xi(t);
        break;
      case 4:
        ho(t, t.stateNode.containerInfo);
        break;
      case 10:
        var l = t.type._context, o = t.memoizedProps.value;
        Me(ki, l._currentValue), l._currentValue = o;
        break;
      case 13:
        if (l = t.memoizedState, l !== null)
          return l.dehydrated !== null ? (Me(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? qc(e, t, n) : (Me(Le, Le.current & 1), e = an(e, t, n), e !== null ? e.sibling : null);
        Me(Le, Le.current & 1);
        break;
      case 19:
        if (l = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (l) return td(e, t, n);
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Me(Le, Le.current), l) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Kc(e, t, n);
    }
    return an(e, t, n);
  }
  var nd, Po, rd, ld;
  nd = function(e, t) {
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
  }, Po = function() {
  }, rd = function(e, t, n, l) {
    var o = e.memoizedProps;
    if (o !== l) {
      e = t.stateNode, Kn(Xt.current);
      var u = null;
      switch (n) {
        case "input":
          o = b(e, o), l = b(e, l), u = [];
          break;
        case "select":
          o = H({}, o, { value: void 0 }), l = H({}, l, { value: void 0 }), u = [];
          break;
        case "textarea":
          o = tt(e, o), l = tt(e, l), u = [];
          break;
        default:
          typeof o.onClick != "function" && typeof l.onClick == "function" && (e.onclick = fi);
      }
      ps(n, l);
      var h;
      n = null;
      for (C in o) if (!l.hasOwnProperty(C) && o.hasOwnProperty(C) && o[C] != null) if (C === "style") {
        var x = o[C];
        for (h in x) x.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else C !== "dangerouslySetInnerHTML" && C !== "children" && C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && C !== "autoFocus" && (d.hasOwnProperty(C) ? u || (u = []) : (u = u || []).push(C, null));
      for (C in l) {
        var m = l[C];
        if (x = o != null ? o[C] : void 0, l.hasOwnProperty(C) && m !== x && (m != null || x != null)) if (C === "style") if (x) {
          for (h in x) !x.hasOwnProperty(h) || m && m.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in m) m.hasOwnProperty(h) && x[h] !== m[h] && (n || (n = {}), n[h] = m[h]);
        } else n || (u || (u = []), u.push(
          C,
          n
        )), n = m;
        else C === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, x = x ? x.__html : void 0, m != null && x !== m && (u = u || []).push(C, m)) : C === "children" ? typeof m != "string" && typeof m != "number" || (u = u || []).push(C, "" + m) : C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && (d.hasOwnProperty(C) ? (m != null && C === "onScroll" && _e("scroll", e), u || x === m || (u = [])) : (u = u || []).push(C, m));
      }
      n && (u = u || []).push("style", n);
      var C = u;
      (t.updateQueue = C) && (t.flags |= 4);
    }
  }, ld = function(e, t, n, l) {
    n !== l && (t.flags |= 4);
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
        for (var l = null; n !== null; ) n.alternate !== null && (l = n), n = n.sibling;
        l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
    }
  }
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, l |= o.subtreeFlags & 14680064, l |= o.flags & 14680064, o.return = e, o = o.sibling;
    else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function kh(e, t, n) {
    var l = t.pendingProps;
    switch (no(t), t.tag) {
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
        return vt(t.type) && pi(), dt(t), null;
      case 3:
        return l = t.stateNode, Nr(), be(yt), be(ut), go(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (vi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ot !== null && (Qo(Ot), Ot = null))), Po(e, t), dt(t), null;
      case 5:
        po(t);
        var o = Kn(ml.current);
        if (n = t.type, e !== null && t.stateNode != null) rd(e, t, n, l, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(a(166));
            return dt(t), null;
          }
          if (e = Kn(Xt.current), vi(t)) {
            l = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (l[Kt] = t, l[fl] = u, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                _e("cancel", l), _e("close", l);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", l);
                break;
              case "video":
              case "audio":
                for (o = 0; o < ul.length; o++) _e(ul[o], l);
                break;
              case "source":
                _e("error", l);
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  l
                ), _e("load", l);
                break;
              case "details":
                _e("toggle", l);
                break;
              case "input":
                Z(l, u), _e("invalid", l);
                break;
              case "select":
                l._wrapperState = { wasMultiple: !!u.multiple }, _e("invalid", l);
                break;
              case "textarea":
                ve(l, u), _e("invalid", l);
            }
            ps(n, u), o = null;
            for (var h in u) if (u.hasOwnProperty(h)) {
              var x = u[h];
              h === "children" ? typeof x == "string" ? l.textContent !== x && (u.suppressHydrationWarning !== !0 && di(l.textContent, x, e), o = ["children", x]) : typeof x == "number" && l.textContent !== "" + x && (u.suppressHydrationWarning !== !0 && di(
                l.textContent,
                x,
                e
              ), o = ["children", "" + x]) : d.hasOwnProperty(h) && x != null && h === "onScroll" && _e("scroll", l);
            }
            switch (n) {
              case "input":
                z(l), V(l, u, !0);
                break;
              case "textarea":
                z(l), We(l);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (l.onclick = fi);
            }
            l = o, t.updateQueue = l, l !== null && (t.flags |= 4);
          } else {
            h = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = nt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof l.is == "string" ? e = h.createElement(n, { is: l.is }) : (e = h.createElement(n), n === "select" && (h = e, l.multiple ? h.multiple = !0 : l.size && (h.size = l.size))) : e = h.createElementNS(e, n), e[Kt] = t, e[fl] = l, nd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = xs(n, l), n) {
                case "dialog":
                  _e("cancel", e), _e("close", e), o = l;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _e("load", e), o = l;
                  break;
                case "video":
                case "audio":
                  for (o = 0; o < ul.length; o++) _e(ul[o], e);
                  o = l;
                  break;
                case "source":
                  _e("error", e), o = l;
                  break;
                case "img":
                case "image":
                case "link":
                  _e(
                    "error",
                    e
                  ), _e("load", e), o = l;
                  break;
                case "details":
                  _e("toggle", e), o = l;
                  break;
                case "input":
                  Z(e, l), o = b(e, l), _e("invalid", e);
                  break;
                case "option":
                  o = l;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!l.multiple }, o = H({}, l, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  ve(e, l), o = tt(e, l), _e("invalid", e);
                  break;
                default:
                  o = l;
              }
              ps(n, o), x = o;
              for (u in x) if (x.hasOwnProperty(u)) {
                var m = x[u];
                u === "style" ? Ya(e, m) : u === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && At(e, m)) : u === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && In(e, m) : typeof m == "number" && In(e, "" + m) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? m != null && u === "onScroll" && _e("scroll", e) : m != null && Ne(e, u, m, h));
              }
              switch (n) {
                case "input":
                  z(e), V(e, l, !1);
                  break;
                case "textarea":
                  z(e), We(e);
                  break;
                case "option":
                  l.value != null && e.setAttribute("value", "" + ye(l.value));
                  break;
                case "select":
                  e.multiple = !!l.multiple, u = l.value, u != null ? De(e, !!l.multiple, u, !1) : l.defaultValue != null && De(
                    e,
                    !!l.multiple,
                    l.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof o.onClick == "function" && (e.onclick = fi);
              }
              switch (n) {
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
            }
            l && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return dt(t), null;
      case 6:
        if (e && t.stateNode != null) ld(e, t, e.memoizedProps, l);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(a(166));
          if (n = Kn(ml.current), Kn(Xt.current), vi(t)) {
            if (l = t.stateNode, n = t.memoizedProps, l[Kt] = t, (u = l.nodeValue !== n) && (e = Dt, e !== null)) switch (e.tag) {
              case 3:
                di(l.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && di(l.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else l = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(l), l[Kt] = t, t.stateNode = l;
        }
        return dt(t), null;
      case 13:
        if (be(Le), l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Pe && Wt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) oc(), Ar(), t.flags |= 98560, u = !1;
          else if (u = vi(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(a(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(a(317));
              u[Kt] = t;
            } else Ar(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), u = !1;
          } else Ot !== null && (Qo(Ot), Ot = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (l = l !== null, l !== (e !== null && e.memoizedState !== null) && l && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ze === 0 && (Ze = 3) : Xo())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return Nr(), Po(e, t), e === null && cl(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return ao(t.type._context), dt(t), null;
      case 17:
        return vt(t.type) && pi(), dt(t), null;
      case 19:
        if (be(Le), u = t.memoizedState, u === null) return dt(t), null;
        if (l = (t.flags & 128) !== 0, h = u.rendering, h === null) if (l) jl(u, !1);
        else {
          if (Ze !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Si(e), h !== null) {
              for (t.flags |= 128, jl(u, !1), l = h.updateQueue, l !== null && (t.updateQueue = l, t.flags |= 4), t.subtreeFlags = 0, l = n, n = t.child; n !== null; ) u = n, e = l, u.flags &= 14680066, h = u.alternate, h === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = h.childLanes, u.lanes = h.lanes, u.child = h.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = h.memoizedProps, u.memoizedState = h.memoizedState, u.updateQueue = h.updateQueue, u.type = h.type, e = h.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Me(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && He() > br && (t.flags |= 128, l = !0, jl(u, !1), t.lanes = 4194304);
        }
        else {
          if (!l) if (e = Si(h), e !== null) {
            if (t.flags |= 128, l = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), jl(u, !0), u.tail === null && u.tailMode === "hidden" && !h.alternate && !Pe) return dt(t), null;
          } else 2 * He() - u.renderingStartTime > br && n !== 1073741824 && (t.flags |= 128, l = !0, jl(u, !1), t.lanes = 4194304);
          u.isBackwards ? (h.sibling = t.child, t.child = h) : (n = u.last, n !== null ? n.sibling = h : t.child = h, u.last = h);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = He(), t.sibling = null, n = Le.current, Me(Le, l ? n & 1 | 2 : n & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return Ko(), l = t.memoizedState !== null, e !== null && e.memoizedState !== null !== l && (t.flags |= 8192), l && (t.mode & 1) !== 0 ? (Nt & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function jh(e, t) {
    switch (no(t), t.tag) {
      case 1:
        return vt(t.type) && pi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Nr(), be(yt), be(ut), go(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return po(t), null;
      case 13:
        if (be(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          Ar();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return be(Le), null;
      case 4:
        return Nr(), null;
      case 10:
        return ao(t.type._context), null;
      case 22:
      case 23:
        return Ko(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var bi = !1, ft = !1, Ch = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
  function Mr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (l) {
      Ie(e, t, l);
    }
    else n.current = null;
  }
  function zo(e, t, n) {
    try {
      n();
    } catch (l) {
      Ie(e, t, l);
    }
  }
  var id = !1;
  function Eh(e, t) {
    if (Ys = ei, e = Ru(), Ts(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var l = n.getSelection && n.getSelection();
        if (l && l.rangeCount !== 0) {
          n = l.anchorNode;
          var o = l.anchorOffset, u = l.focusNode;
          l = l.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var h = 0, x = -1, m = -1, C = 0, M = 0, P = e, N = null;
          t: for (; ; ) {
            for (var U; P !== n || o !== 0 && P.nodeType !== 3 || (x = h + o), P !== u || l !== 0 && P.nodeType !== 3 || (m = h + l), P.nodeType === 3 && (h += P.nodeValue.length), (U = P.firstChild) !== null; )
              N = P, P = U;
            for (; ; ) {
              if (P === e) break t;
              if (N === n && ++C === o && (x = h), N === u && ++M === l && (m = h), (U = P.nextSibling) !== null) break;
              P = N, N = P.parentNode;
            }
            P = U;
          }
          n = x === -1 || m === -1 ? null : { start: x, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ks = { focusedElem: e, selectionRange: n }, ei = !1, Y = t; Y !== null; ) if (t = Y, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Y = e;
    else for (; Y !== null; ) {
      t = Y;
      try {
        var K = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (K !== null) {
              var X = K.memoizedProps, Ve = K.memoizedState, k = t.stateNode, v = k.getSnapshotBeforeUpdate(t.elementType === t.type ? X : Ut(t.type, X), Ve);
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
            throw Error(a(163));
        }
      } catch (R) {
        Ie(t, t.return, R);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Y = e;
        break;
      }
      Y = t.return;
    }
    return K = id, id = !1, K;
  }
  function Cl(e, t, n) {
    var l = t.updateQueue;
    if (l = l !== null ? l.lastEffect : null, l !== null) {
      var o = l = l.next;
      do {
        if ((o.tag & e) === e) {
          var u = o.destroy;
          o.destroy = void 0, u !== void 0 && zo(t, n, u);
        }
        o = o.next;
      } while (o !== l);
    }
  }
  function Pi(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var l = n.create;
          n.destroy = l();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Ro(e) {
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
  function sd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, sd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Kt], delete t[fl], delete t[Js], delete t[sh], delete t[oh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function od(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ad(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || od(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Lo(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = fi));
    else if (l !== 4 && (e = e.child, e !== null)) for (Lo(e, t, n), e = e.sibling; e !== null; ) Lo(e, t, n), e = e.sibling;
  }
  function To(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (l !== 4 && (e = e.child, e !== null)) for (To(e, t, n), e = e.sibling; e !== null; ) To(e, t, n), e = e.sibling;
  }
  var st = null, Ht = !1;
  function Dn(e, t, n) {
    for (n = n.child; n !== null; ) ud(e, t, n), n = n.sibling;
  }
  function ud(e, t, n) {
    if (Yt && typeof Yt.onCommitFiberUnmount == "function") try {
      Yt.onCommitFiberUnmount(Kl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        ft || Mr(n, t);
      case 6:
        var l = st, o = Ht;
        st = null, Dn(e, t, n), st = l, Ht = o, st !== null && (Ht ? (e = st, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : st.removeChild(n.stateNode));
        break;
      case 18:
        st !== null && (Ht ? (e = st, n = n.stateNode, e.nodeType === 8 ? Gs(e.parentNode, n) : e.nodeType === 1 && Gs(e, n), tl(e)) : Gs(st, n.stateNode));
        break;
      case 4:
        l = st, o = Ht, st = n.stateNode.containerInfo, Ht = !0, Dn(e, t, n), st = l, Ht = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ft && (l = n.updateQueue, l !== null && (l = l.lastEffect, l !== null))) {
          o = l = l.next;
          do {
            var u = o, h = u.destroy;
            u = u.tag, h !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && zo(n, t, h), o = o.next;
          } while (o !== l);
        }
        Dn(e, t, n);
        break;
      case 1:
        if (!ft && (Mr(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function")) try {
          l.props = n.memoizedProps, l.state = n.memoizedState, l.componentWillUnmount();
        } catch (x) {
          Ie(n, t, x);
        }
        Dn(e, t, n);
        break;
      case 21:
        Dn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (ft = (l = ft) || n.memoizedState !== null, Dn(e, t, n), ft = l) : Dn(e, t, n);
        break;
      default:
        Dn(e, t, n);
    }
  }
  function cd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Ch()), t.forEach(function(l) {
        var o = _h.bind(null, e, l);
        n.has(l) || (n.add(l), l.then(o, o));
      });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var l = 0; l < n.length; l++) {
      var o = n[l];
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
        if (st === null) throw Error(a(160));
        ud(u, h, o), st = null, Ht = !1;
        var m = o.alternate;
        m !== null && (m.return = null), o.return = null;
      } catch (C) {
        Ie(o, t, C);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) dd(t, e), t = t.sibling;
  }
  function dd(e, t) {
    var n = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Gt(e), l & 4) {
          try {
            Cl(3, e, e.return), Pi(3, e);
          } catch (X) {
            Ie(e, e.return, X);
          }
          try {
            Cl(5, e, e.return);
          } catch (X) {
            Ie(e, e.return, X);
          }
        }
        break;
      case 1:
        Vt(t, e), Gt(e), l & 512 && n !== null && Mr(n, n.return);
        break;
      case 5:
        if (Vt(t, e), Gt(e), l & 512 && n !== null && Mr(n, n.return), e.flags & 32) {
          var o = e.stateNode;
          try {
            In(o, "");
          } catch (X) {
            Ie(e, e.return, X);
          }
        }
        if (l & 4 && (o = e.stateNode, o != null)) {
          var u = e.memoizedProps, h = n !== null ? n.memoizedProps : u, x = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            x === "input" && u.type === "radio" && u.name != null && le(o, u), xs(x, h);
            var C = xs(x, u);
            for (h = 0; h < m.length; h += 2) {
              var M = m[h], P = m[h + 1];
              M === "style" ? Ya(o, P) : M === "dangerouslySetInnerHTML" ? At(o, P) : M === "children" ? In(o, P) : Ne(o, M, P, C);
            }
            switch (x) {
              case "input":
                J(o, u);
                break;
              case "textarea":
                fe(o, u);
                break;
              case "select":
                var N = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!u.multiple;
                var U = u.value;
                U != null ? De(o, !!u.multiple, U, !1) : N !== !!u.multiple && (u.defaultValue != null ? De(
                  o,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : De(o, !!u.multiple, u.multiple ? [] : "", !1));
            }
            o[fl] = u;
          } catch (X) {
            Ie(e, e.return, X);
          }
        }
        break;
      case 6:
        if (Vt(t, e), Gt(e), l & 4) {
          if (e.stateNode === null) throw Error(a(162));
          o = e.stateNode, u = e.memoizedProps;
          try {
            o.nodeValue = u;
          } catch (X) {
            Ie(e, e.return, X);
          }
        }
        break;
      case 3:
        if (Vt(t, e), Gt(e), l & 4 && n !== null && n.memoizedState.isDehydrated) try {
          tl(t.containerInfo);
        } catch (X) {
          Ie(e, e.return, X);
        }
        break;
      case 4:
        Vt(t, e), Gt(e);
        break;
      case 13:
        Vt(t, e), Gt(e), o = e.child, o.flags & 8192 && (u = o.memoizedState !== null, o.stateNode.isHidden = u, !u || o.alternate !== null && o.alternate.memoizedState !== null || (Oo = He())), l & 4 && cd(e);
        break;
      case 22:
        if (M = n !== null && n.memoizedState !== null, e.mode & 1 ? (ft = (C = ft) || M, Vt(t, e), ft = C) : Vt(t, e), Gt(e), l & 8192) {
          if (C = e.memoizedState !== null, (e.stateNode.isHidden = C) && !M && (e.mode & 1) !== 0) for (Y = e, M = e.child; M !== null; ) {
            for (P = Y = M; Y !== null; ) {
              switch (N = Y, U = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Cl(4, N, N.return);
                  break;
                case 1:
                  Mr(N, N.return);
                  var K = N.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    l = N, n = N.return;
                    try {
                      t = l, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
                    } catch (X) {
                      Ie(l, n, X);
                    }
                  }
                  break;
                case 5:
                  Mr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    pd(P);
                    continue;
                  }
              }
              U !== null ? (U.return = N, Y = U) : pd(P);
            }
            M = M.sibling;
          }
          e: for (M = null, P = e; ; ) {
            if (P.tag === 5) {
              if (M === null) {
                M = P;
                try {
                  o = P.stateNode, C ? (u = o.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (x = P.stateNode, m = P.memoizedProps.style, h = m != null && m.hasOwnProperty("display") ? m.display : null, x.style.display = Qa("display", h));
                } catch (X) {
                  Ie(e, e.return, X);
                }
              }
            } else if (P.tag === 6) {
              if (M === null) try {
                P.stateNode.nodeValue = C ? "" : P.memoizedProps;
              } catch (X) {
                Ie(e, e.return, X);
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
        Vt(t, e), Gt(e), l & 4 && cd(e);
        break;
      case 21:
        break;
      default:
        Vt(
          t,
          e
        ), Gt(e);
    }
  }
  function Gt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (od(n)) {
              var l = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (l.tag) {
          case 5:
            var o = l.stateNode;
            l.flags & 32 && (In(o, ""), l.flags &= -33);
            var u = ad(e);
            To(e, u, o);
            break;
          case 3:
          case 4:
            var h = l.stateNode.containerInfo, x = ad(e);
            Lo(e, x, h);
            break;
          default:
            throw Error(a(161));
        }
      } catch (m) {
        Ie(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Sh(e, t, n) {
    Y = e, fd(e);
  }
  function fd(e, t, n) {
    for (var l = (e.mode & 1) !== 0; Y !== null; ) {
      var o = Y, u = o.child;
      if (o.tag === 22 && l) {
        var h = o.memoizedState !== null || bi;
        if (!h) {
          var x = o.alternate, m = x !== null && x.memoizedState !== null || ft;
          x = bi;
          var C = ft;
          if (bi = h, (ft = m) && !C) for (Y = o; Y !== null; ) h = Y, m = h.child, h.tag === 22 && h.memoizedState !== null ? xd(o) : m !== null ? (m.return = h, Y = m) : xd(o);
          for (; u !== null; ) Y = u, fd(u), u = u.sibling;
          Y = o, bi = x, ft = C;
        }
        hd(e);
      } else (o.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = o, Y = u) : hd(e);
    }
  }
  function hd(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ft || Pi(5, t);
              break;
            case 1:
              var l = t.stateNode;
              if (t.flags & 4 && !ft) if (n === null) l.componentDidMount();
              else {
                var o = t.elementType === t.type ? n.memoizedProps : Ut(t.type, n.memoizedProps);
                l.componentDidUpdate(o, n.memoizedState, l.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && pc(t, u, l);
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
                pc(t, h, n);
              }
              break;
            case 5:
              var x = t.stateNode;
              if (n === null && t.flags & 4) {
                n = x;
                var m = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    m.autoFocus && n.focus();
                    break;
                  case "img":
                    m.src && (n.src = m.src);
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
                var C = t.alternate;
                if (C !== null) {
                  var M = C.memoizedState;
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
              throw Error(a(163));
          }
          ft || t.flags & 512 && Ro(t);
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
  function pd(e) {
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
  function xd(e) {
    for (; Y !== null; ) {
      var t = Y;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Pi(4, t);
            } catch (m) {
              Ie(t, n, m);
            }
            break;
          case 1:
            var l = t.stateNode;
            if (typeof l.componentDidMount == "function") {
              var o = t.return;
              try {
                l.componentDidMount();
              } catch (m) {
                Ie(t, o, m);
              }
            }
            var u = t.return;
            try {
              Ro(t);
            } catch (m) {
              Ie(t, u, m);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Ro(t);
            } catch (m) {
              Ie(t, h, m);
            }
        }
      } catch (m) {
        Ie(t, t.return, m);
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
  var Ah = Math.ceil, zi = Be.ReactCurrentDispatcher, $o = Be.ReactCurrentOwner, zt = Be.ReactCurrentBatchConfig, Ee = 0, lt = null, Ke = null, ot = 0, Nt = 0, _r = Cn(0), Ze = 0, El = null, Zn = 0, Ri = 0, Io = 0, Sl = null, kt = null, Oo = 0, br = 1 / 0, un = null, Li = !1, Uo = null, Wn = null, Ti = !1, Nn = null, $i = 0, Al = 0, Ho = null, Ii = -1, Oi = 0;
  function gt() {
    return (Ee & 6) !== 0 ? He() : Ii !== -1 ? Ii : Ii = He();
  }
  function Bn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ee & 2) !== 0 && ot !== 0 ? ot & -ot : uh.transition !== null ? (Oi === 0 && (Oi = au()), Oi) : (e = Fe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : mu(e.type)), e);
  }
  function Qt(e, t, n, l) {
    if (50 < Al) throw Al = 0, Ho = null, Error(a(185));
    Zr(e, n, l), ((Ee & 2) === 0 || e !== lt) && (e === lt && ((Ee & 2) === 0 && (Ri |= n), Ze === 4 && Mn(e, ot)), jt(e, l), n === 1 && Ee === 0 && (t.mode & 1) === 0 && (br = He() + 500, gi && Sn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    uf(e, t);
    var l = Gl(e, e === lt ? ot : 0);
    if (l === 0) n !== null && iu(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = l & -l, e.callbackPriority !== t) {
      if (n != null && iu(n), t === 1) e.tag === 0 ? ah(md.bind(null, e)) : nc(md.bind(null, e)), lh(function() {
        (Ee & 6) === 0 && Sn();
      }), n = null;
      else {
        switch (uu(l)) {
          case 1:
            n = js;
            break;
          case 4:
            n = su;
            break;
          case 16:
            n = Yl;
            break;
          case 536870912:
            n = ou;
            break;
          default:
            n = Yl;
        }
        n = Sd(n, gd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function gd(e, t) {
    if (Ii = -1, Oi = 0, (Ee & 6) !== 0) throw Error(a(327));
    var n = e.callbackNode;
    if (Pr() && e.callbackNode !== n) return null;
    var l = Gl(e, e === lt ? ot : 0);
    if (l === 0) return null;
    if ((l & 30) !== 0 || (l & e.expiredLanes) !== 0 || t) t = Ui(e, l);
    else {
      t = l;
      var o = Ee;
      Ee |= 2;
      var u = vd();
      (lt !== e || ot !== t) && (un = null, br = He() + 500, Jn(e, t));
      do
        try {
          Wh();
          break;
        } catch (x) {
          yd(e, x);
        }
      while (!0);
      oo(), zi.current = u, Ee = o, Ke !== null ? t = 0 : (lt = null, ot = 0, t = Ze);
    }
    if (t !== 0) {
      if (t === 2 && (o = Cs(e), o !== 0 && (l = o, t = Vo(e, o))), t === 1) throw n = El, Jn(e, 0), Mn(e, l), jt(e, He()), n;
      if (t === 6) Mn(e, l);
      else {
        if (o = e.current.alternate, (l & 30) === 0 && !Fh(o) && (t = Ui(e, l), t === 2 && (u = Cs(e), u !== 0 && (l = u, t = Vo(e, u))), t === 1)) throw n = El, Jn(e, 0), Mn(e, l), jt(e, He()), n;
        switch (e.finishedWork = o, e.finishedLanes = l, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            qn(e, kt, un);
            break;
          case 3:
            if (Mn(e, l), (l & 130023424) === l && (t = Oo + 500 - He(), 10 < t)) {
              if (Gl(e, 0) !== 0) break;
              if (o = e.suspendedLanes, (o & l) !== l) {
                gt(), e.pingedLanes |= e.suspendedLanes & o;
                break;
              }
              e.timeoutHandle = Zs(qn.bind(null, e, kt, un), t);
              break;
            }
            qn(e, kt, un);
            break;
          case 4:
            if (Mn(e, l), (l & 4194240) === l) break;
            for (t = e.eventTimes, o = -1; 0 < l; ) {
              var h = 31 - $t(l);
              u = 1 << h, h = t[h], h > o && (o = h), l &= ~u;
            }
            if (l = o, l = He() - l, l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * Ah(l / 1960)) - l, 10 < l) {
              e.timeoutHandle = Zs(qn.bind(null, e, kt, un), l);
              break;
            }
            qn(e, kt, un);
            break;
          case 5:
            qn(e, kt, un);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return jt(e, He()), e.callbackNode === n ? gd.bind(null, e) : null;
  }
  function Vo(e, t) {
    var n = Sl;
    return e.current.memoizedState.isDehydrated && (Jn(e, t).flags |= 256), e = Ui(e, t), e !== 2 && (t = kt, kt = n, t !== null && Qo(t)), e;
  }
  function Qo(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function Fh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var l = 0; l < n.length; l++) {
          var o = n[l], u = o.getSnapshot;
          o = o.value;
          try {
            if (!It(u(), o)) return !1;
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
  function Mn(e, t) {
    for (t &= ~Io, t &= ~Ri, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), l = 1 << n;
      e[n] = -1, t &= ~l;
    }
  }
  function md(e) {
    if ((Ee & 6) !== 0) throw Error(a(327));
    Pr();
    var t = Gl(e, 0);
    if ((t & 1) === 0) return jt(e, He()), null;
    var n = Ui(e, t);
    if (e.tag !== 0 && n === 2) {
      var l = Cs(e);
      l !== 0 && (t = l, n = Vo(e, l));
    }
    if (n === 1) throw n = El, Jn(e, 0), Mn(e, t), jt(e, He()), n;
    if (n === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, qn(e, kt, un), jt(e, He()), null;
  }
  function Yo(e, t) {
    var n = Ee;
    Ee |= 1;
    try {
      return e(t);
    } finally {
      Ee = n, Ee === 0 && (br = He() + 500, gi && Sn());
    }
  }
  function Gn(e) {
    Nn !== null && Nn.tag === 0 && (Ee & 6) === 0 && Pr();
    var t = Ee;
    Ee |= 1;
    var n = zt.transition, l = Fe;
    try {
      if (zt.transition = null, Fe = 1, e) return e();
    } finally {
      Fe = l, zt.transition = n, Ee = t, (Ee & 6) === 0 && Sn();
    }
  }
  function Ko() {
    Nt = _r.current, be(_r);
  }
  function Jn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, rh(n)), Ke !== null) for (n = Ke.return; n !== null; ) {
      var l = n;
      switch (no(l), l.tag) {
        case 1:
          l = l.type.childContextTypes, l != null && pi();
          break;
        case 3:
          Nr(), be(yt), be(ut), go();
          break;
        case 5:
          po(l);
          break;
        case 4:
          Nr();
          break;
        case 13:
          be(Le);
          break;
        case 19:
          be(Le);
          break;
        case 10:
          ao(l.type._context);
          break;
        case 22:
        case 23:
          Ko();
      }
      n = n.return;
    }
    if (lt = e, Ke = e = _n(e.current, null), ot = Nt = t, Ze = 0, El = null, Io = Ri = Zn = 0, kt = Sl = null, Yn !== null) {
      for (t = 0; t < Yn.length; t++) if (n = Yn[t], l = n.interleaved, l !== null) {
        n.interleaved = null;
        var o = l.next, u = n.pending;
        if (u !== null) {
          var h = u.next;
          u.next = o, l.next = h;
        }
        n.pending = l;
      }
      Yn = null;
    }
    return e;
  }
  function yd(e, t) {
    do {
      var n = Ke;
      try {
        if (oo(), Ai.current = Ni, Fi) {
          for (var l = Te.memoizedState; l !== null; ) {
            var o = l.queue;
            o !== null && (o.pending = null), l = l.next;
          }
          Fi = !1;
        }
        if (Xn = 0, rt = Xe = Te = null, yl = !1, vl = 0, $o.current = null, n === null || n.return === null) {
          Ze = 1, El = t, Ke = null;
          break;
        }
        e: {
          var u = e, h = n.return, x = n, m = t;
          if (t = ot, x.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var C = m, M = x, P = M.tag;
            if ((M.mode & 1) === 0 && (P === 0 || P === 11 || P === 15)) {
              var N = M.alternate;
              N ? (M.updateQueue = N.updateQueue, M.memoizedState = N.memoizedState, M.lanes = N.lanes) : (M.updateQueue = null, M.memoizedState = null);
            }
            var U = Uc(h);
            if (U !== null) {
              U.flags &= -257, Hc(U, h, x, u, t), U.mode & 1 && Oc(u, C, t), t = U, m = C;
              var K = t.updateQueue;
              if (K === null) {
                var X = /* @__PURE__ */ new Set();
                X.add(m), t.updateQueue = X;
              } else K.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                Oc(u, C, t), Xo();
                break e;
              }
              m = Error(a(426));
            }
          } else if (Pe && x.mode & 1) {
            var Ve = Uc(h);
            if (Ve !== null) {
              (Ve.flags & 65536) === 0 && (Ve.flags |= 256), Hc(Ve, h, x, u, t), io(Br(m, x));
              break e;
            }
          }
          u = m = Br(m, x), Ze !== 4 && (Ze = 2), Sl === null ? Sl = [u] : Sl.push(u), u = h;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var k = $c(u, m, t);
                hc(u, k);
                break e;
              case 1:
                x = m;
                var v = u.type, j = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || j !== null && typeof j.componentDidCatch == "function" && (Wn === null || !Wn.has(j)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var R = Ic(u, x, t);
                  hc(u, R);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        kd(n);
      } catch (G) {
        t = G, Ke === n && n !== null && (Ke = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function vd() {
    var e = zi.current;
    return zi.current = Ni, e === null ? Ni : e;
  }
  function Xo() {
    (Ze === 0 || Ze === 3 || Ze === 2) && (Ze = 4), lt === null || (Zn & 268435455) === 0 && (Ri & 268435455) === 0 || Mn(lt, ot);
  }
  function Ui(e, t) {
    var n = Ee;
    Ee |= 2;
    var l = vd();
    (lt !== e || ot !== t) && (un = null, Jn(e, t));
    do
      try {
        Dh();
        break;
      } catch (o) {
        yd(e, o);
      }
    while (!0);
    if (oo(), Ee = n, zi.current = l, Ke !== null) throw Error(a(261));
    return lt = null, ot = 0, Ze;
  }
  function Dh() {
    for (; Ke !== null; ) wd(Ke);
  }
  function Wh() {
    for (; Ke !== null && !q0(); ) wd(Ke);
  }
  function wd(e) {
    var t = Ed(e.alternate, e, Nt);
    e.memoizedProps = e.pendingProps, t === null ? kd(e) : Ke = t, $o.current = null;
  }
  function kd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = kh(n, t, Nt), n !== null) {
          Ke = n;
          return;
        }
      } else {
        if (n = jh(n, t), n !== null) {
          n.flags &= 32767, Ke = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ze = 6, Ke = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ke = t;
        return;
      }
      Ke = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function qn(e, t, n) {
    var l = Fe, o = zt.transition;
    try {
      zt.transition = null, Fe = 1, Nh(e, t, n, l);
    } finally {
      zt.transition = o, Fe = l;
    }
    return null;
  }
  function Nh(e, t, n, l) {
    do
      Pr();
    while (Nn !== null);
    if ((Ee & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (cf(e, u), e === lt && (Ke = lt = null, ot = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ti || (Ti = !0, Sd(Yl, function() {
      return Pr(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = zt.transition, zt.transition = null;
      var h = Fe;
      Fe = 1;
      var x = Ee;
      Ee |= 4, $o.current = null, Eh(e, n), dd(n, e), Zf(Ks), ei = !!Ys, Ks = Ys = null, e.current = n, Sh(n), ef(), Ee = x, Fe = h, zt.transition = u;
    } else e.current = n;
    if (Ti && (Ti = !1, Nn = e, $i = o), u = e.pendingLanes, u === 0 && (Wn = null), rf(n.stateNode), jt(e, He()), t !== null) for (l = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], l(o.value, { componentStack: o.stack, digest: o.digest });
    if (Li) throw Li = !1, e = Uo, Uo = null, e;
    return ($i & 1) !== 0 && e.tag !== 0 && Pr(), u = e.pendingLanes, (u & 1) !== 0 ? e === Ho ? Al++ : (Al = 0, Ho = e) : Al = 0, Sn(), null;
  }
  function Pr() {
    if (Nn !== null) {
      var e = uu($i), t = zt.transition, n = Fe;
      try {
        if (zt.transition = null, Fe = 16 > e ? 16 : e, Nn === null) var l = !1;
        else {
          if (e = Nn, Nn = null, $i = 0, (Ee & 6) !== 0) throw Error(a(331));
          var o = Ee;
          for (Ee |= 4, Y = e.current; Y !== null; ) {
            var u = Y, h = u.child;
            if ((Y.flags & 16) !== 0) {
              var x = u.deletions;
              if (x !== null) {
                for (var m = 0; m < x.length; m++) {
                  var C = x[m];
                  for (Y = C; Y !== null; ) {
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
                      if (sd(M), M === C) {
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
                var K = u.alternate;
                if (K !== null) {
                  var X = K.child;
                  if (X !== null) {
                    K.child = null;
                    do {
                      var Ve = X.sibling;
                      X.sibling = null, X = Ve;
                    } while (X !== null);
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
                    Pi(9, x);
                }
              } catch (G) {
                Ie(x, x.return, G);
              }
              if (x === h) {
                Y = null;
                break e;
              }
              var R = x.sibling;
              if (R !== null) {
                R.return = x.return, Y = R;
                break e;
              }
              Y = x.return;
            }
          }
          if (Ee = o, Sn(), Yt && typeof Yt.onPostCommitFiberRoot == "function") try {
            Yt.onPostCommitFiberRoot(Kl, e);
          } catch {
          }
          l = !0;
        }
        return l;
      } finally {
        Fe = n, zt.transition = t;
      }
    }
    return !1;
  }
  function jd(e, t, n) {
    t = Br(n, t), t = $c(e, t, 1), e = Fn(e, t, 1), t = gt(), e !== null && (Zr(e, 1, t), jt(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) jd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        jd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var l = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Wn === null || !Wn.has(l))) {
          e = Br(n, e), e = Ic(t, e, 1), t = Fn(t, e, 1), e = gt(), t !== null && (Zr(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Bh(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), t = gt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ot & n) === n && (Ze === 4 || Ze === 3 && (ot & 130023424) === ot && 500 > He() - Oo ? Jn(e, 0) : Io |= n), jt(e, t);
  }
  function Cd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Zl, Zl <<= 1, (Zl & 130023424) === 0 && (Zl = 4194304)));
    var n = gt();
    e = sn(e, t), e !== null && (Zr(e, t, n), jt(e, n));
  }
  function Mh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Cd(e, n);
  }
  function _h(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    l !== null && l.delete(t), Cd(e, n);
  }
  var Ed;
  Ed = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || yt.current) wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return wt = !1, wh(e, t, n);
      wt = (e.flags & 131072) !== 0;
    }
    else wt = !1, Pe && (t.flags & 1048576) !== 0 && rc(t, yi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var l = t.type;
        _i(e, t), e = t.pendingProps;
        var o = Cr(t, ut.current);
        Wr(t, n), o = vo(null, t, l, e, o, n);
        var u = wo();
        return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, vt(l) ? (u = !0, xi(t)) : u = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, fo(t), o.updater = Bi, t.stateNode = o, o._reactInternals = t, Ao(t, l, e, n), t = No(null, t, l, !0, u, n)) : (t.tag = 0, Pe && u && to(t), xt(null, t, o, n), t = t.child), t;
      case 16:
        l = t.elementType;
        e: {
          switch (_i(e, t), e = t.pendingProps, o = l._init, l = o(l._payload), t.type = l, o = t.tag = Ph(l), e = Ut(l, e), o) {
            case 0:
              t = Wo(null, t, l, e, n);
              break e;
            case 1:
              t = Zc(null, t, l, e, n);
              break e;
            case 11:
              t = Vc(null, t, l, e, n);
              break e;
            case 14:
              t = Qc(null, t, l, Ut(l.type, e), n);
              break e;
          }
          throw Error(a(
            306,
            l,
            ""
          ));
        }
        return t;
      case 0:
        return l = t.type, o = t.pendingProps, o = t.elementType === l ? o : Ut(l, o), Wo(e, t, l, o, n);
      case 1:
        return l = t.type, o = t.pendingProps, o = t.elementType === l ? o : Ut(l, o), Zc(e, t, l, o, n);
      case 3:
        e: {
          if (Gc(t), e === null) throw Error(a(387));
          l = t.pendingProps, u = t.memoizedState, o = u.element, fc(e, t), Ei(t, l, null, n);
          var h = t.memoizedState;
          if (l = h.element, u.isDehydrated) if (u = { element: l, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            o = Br(Error(a(423)), t), t = Jc(e, t, l, n, o);
            break e;
          } else if (l !== o) {
            o = Br(Error(a(424)), t), t = Jc(e, t, l, n, o);
            break e;
          } else for (Wt = jn(t.stateNode.containerInfo.firstChild), Dt = t, Pe = !0, Ot = null, n = cc(t, null, l, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Ar(), l === o) {
              t = an(e, t, n);
              break e;
            }
            xt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return xc(t), e === null && lo(t), l = t.type, o = t.pendingProps, u = e !== null ? e.memoizedProps : null, h = o.children, Xs(l, o) ? h = null : u !== null && Xs(l, u) && (t.flags |= 32), Xc(e, t), xt(e, t, h, n), t.child;
      case 6:
        return e === null && lo(t), null;
      case 13:
        return qc(e, t, n);
      case 4:
        return ho(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = Fr(t, null, l, n) : xt(e, t, l, n), t.child;
      case 11:
        return l = t.type, o = t.pendingProps, o = t.elementType === l ? o : Ut(l, o), Vc(e, t, l, o, n);
      case 7:
        return xt(e, t, t.pendingProps, n), t.child;
      case 8:
        return xt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return xt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (l = t.type._context, o = t.pendingProps, u = t.memoizedProps, h = o.value, Me(ki, l._currentValue), l._currentValue = h, u !== null) if (It(u.value, h)) {
            if (u.children === o.children && !yt.current) {
              t = an(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var x = u.dependencies;
            if (x !== null) {
              h = u.child;
              for (var m = x.firstContext; m !== null; ) {
                if (m.context === l) {
                  if (u.tag === 1) {
                    m = on(-1, n & -n), m.tag = 2;
                    var C = u.updateQueue;
                    if (C !== null) {
                      C = C.shared;
                      var M = C.pending;
                      M === null ? m.next = m : (m.next = M.next, M.next = m), C.pending = m;
                    }
                  }
                  u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), uo(
                    u.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                m = m.next;
              }
            } else if (u.tag === 10) h = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (h = u.return, h === null) throw Error(a(341));
              h.lanes |= n, x = h.alternate, x !== null && (x.lanes |= n), uo(h, n, t), h = u.sibling;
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
          xt(e, t, o.children, n), t = t.child;
        }
        return t;
      case 9:
        return o = t.type, l = t.pendingProps.children, Wr(t, n), o = bt(o), l = l(o), t.flags |= 1, xt(e, t, l, n), t.child;
      case 14:
        return l = t.type, o = Ut(l, t.pendingProps), o = Ut(l.type, o), Qc(e, t, l, o, n);
      case 15:
        return Yc(e, t, t.type, t.pendingProps, n);
      case 17:
        return l = t.type, o = t.pendingProps, o = t.elementType === l ? o : Ut(l, o), _i(e, t), t.tag = 1, vt(l) ? (e = !0, xi(t)) : e = !1, Wr(t, n), Lc(t, l, o), Ao(t, l, o, n), No(null, t, l, !0, e, n);
      case 19:
        return td(e, t, n);
      case 22:
        return Kc(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function Sd(e, t) {
    return lu(e, t);
  }
  function bh(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Rt(e, t, n, l) {
    return new bh(e, t, n, l);
  }
  function Zo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ph(e) {
    if (typeof e == "function") return Zo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ue) return 11;
      if (e === St) return 14;
    }
    return 2;
  }
  function _n(e, t) {
    var n = e.alternate;
    return n === null ? (n = Rt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Hi(e, t, n, l, o, u) {
    var h = 2;
    if (l = e, typeof e == "function") Zo(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case pe:
        return er(n.children, o, u, t);
      case ne:
        h = 8, o |= 8;
        break;
      case Ge:
        return e = Rt(12, n, t, o | 2), e.elementType = Ge, e.lanes = u, e;
      case Ye:
        return e = Rt(13, n, t, o), e.elementType = Ye, e.lanes = u, e;
      case $e:
        return e = Rt(19, n, t, o), e.elementType = $e, e.lanes = u, e;
      case ke:
        return Vi(n, o, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Je:
            h = 10;
            break e;
          case Oe:
            h = 9;
            break e;
          case Ue:
            h = 11;
            break e;
          case St:
            h = 14;
            break e;
          case qe:
            h = 16, l = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = Rt(h, n, t, o), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function er(e, t, n, l) {
    return e = Rt(7, e, l, t), e.lanes = n, e;
  }
  function Vi(e, t, n, l) {
    return e = Rt(22, e, l, t), e.elementType = ke, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Go(e, t, n) {
    return e = Rt(6, e, null, t), e.lanes = n, e;
  }
  function Jo(e, t, n) {
    return t = Rt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function zh(e, t, n, l, o) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Es(0), this.expirationTimes = Es(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Es(0), this.identifierPrefix = l, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
  }
  function qo(e, t, n, l, o, u, h, x, m) {
    return e = new zh(e, t, n, x, m), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = Rt(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: l, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, fo(u), e;
  }
  function Rh(e, t, n) {
    var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: se, key: l == null ? null : "" + l, children: e, containerInfo: t, implementation: n };
  }
  function Ad(e) {
    if (!e) return En;
    e = e._reactInternals;
    e: {
      if (On(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (vt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (vt(n)) return ec(e, n, t);
    }
    return t;
  }
  function Fd(e, t, n, l, o, u, h, x, m) {
    return e = qo(n, l, !0, e, o, u, h, x, m), e.context = Ad(null), n = e.current, l = gt(), o = Bn(n), u = on(l, o), u.callback = t ?? null, Fn(n, u, o), e.current.lanes = o, Zr(e, o, l), jt(e, l), e;
  }
  function Qi(e, t, n, l) {
    var o = t.current, u = gt(), h = Bn(o);
    return n = Ad(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(u, h), t.payload = { element: e }, l = l === void 0 ? null : l, l !== null && (t.callback = l), e = Fn(o, t, h), e !== null && (Qt(e, o, h, u), Ci(e, o, h)), h;
  }
  function Yi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Dd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ea(e, t) {
    Dd(e, t), (e = e.alternate) && Dd(e, t);
  }
  function Lh() {
    return null;
  }
  var Wd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ta(e) {
    this._internalRoot = e;
  }
  Ki.prototype.render = ta.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Qi(e, t, null, null);
  }, Ki.prototype.unmount = ta.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Gn(function() {
        Qi(null, e, null, null);
      }), t[tn] = null;
    }
  };
  function Ki(e) {
    this._internalRoot = e;
  }
  Ki.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = fu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < vn.length && t !== 0 && t < vn[n].priority; n++) ;
      vn.splice(n, 0, e), n === 0 && xu(e);
    }
  };
  function na(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Xi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Nd() {
  }
  function Th(e, t, n, l, o) {
    if (o) {
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var C = Yi(h);
          u.call(C);
        };
      }
      var h = Fd(t, l, e, 0, null, !1, !1, "", Nd);
      return e._reactRootContainer = h, e[tn] = h.current, cl(e.nodeType === 8 ? e.parentNode : e), Gn(), h;
    }
    for (; o = e.lastChild; ) e.removeChild(o);
    if (typeof l == "function") {
      var x = l;
      l = function() {
        var C = Yi(m);
        x.call(C);
      };
    }
    var m = qo(e, 0, !1, null, null, !1, !1, "", Nd);
    return e._reactRootContainer = m, e[tn] = m.current, cl(e.nodeType === 8 ? e.parentNode : e), Gn(function() {
      Qi(t, m, n, l);
    }), m;
  }
  function Zi(e, t, n, l, o) {
    var u = n._reactRootContainer;
    if (u) {
      var h = u;
      if (typeof o == "function") {
        var x = o;
        o = function() {
          var m = Yi(h);
          x.call(m);
        };
      }
      Qi(t, h, e, o);
    } else h = Th(n, t, e, o, l);
    return Yi(h);
  }
  cu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Xr(t.pendingLanes);
          n !== 0 && (Ss(t, n | 1), jt(t, He()), (Ee & 6) === 0 && (br = He() + 500, Sn()));
        }
        break;
      case 13:
        Gn(function() {
          var l = sn(e, 1);
          if (l !== null) {
            var o = gt();
            Qt(l, e, 1, o);
          }
        }), ea(e, 1);
    }
  }, As = function(e) {
    if (e.tag === 13) {
      var t = sn(e, 134217728);
      if (t !== null) {
        var n = gt();
        Qt(t, e, 134217728, n);
      }
      ea(e, 134217728);
    }
  }, du = function(e) {
    if (e.tag === 13) {
      var t = Bn(e), n = sn(e, t);
      if (n !== null) {
        var l = gt();
        Qt(n, e, t, l);
      }
      ea(e, t);
    }
  }, fu = function() {
    return Fe;
  }, hu = function(e, t) {
    var n = Fe;
    try {
      return Fe = e, t();
    } finally {
      Fe = n;
    }
  }, ys = function(e, t, n) {
    switch (t) {
      case "input":
        if (J(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var l = n[t];
            if (l !== e && l.form === e.form) {
              var o = hi(l);
              if (!o) throw Error(a(90));
              B(l), J(l, o);
            }
          }
        }
        break;
      case "textarea":
        fe(e, n);
        break;
      case "select":
        t = n.value, t != null && De(e, !!n.multiple, t, !1);
    }
  }, Ga = Yo, Ja = Gn;
  var $h = { usingClientEntryPoint: !1, Events: [hl, kr, hi, Xa, Za, Yo] }, Fl = { findFiberByHostInstance: Un, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ih = { bundleType: Fl.bundleType, version: Fl.version, rendererPackageName: Fl.rendererPackageName, rendererConfig: Fl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Be.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = nu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Fl.findFiberByHostInstance || Lh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber) try {
      Kl = Gi.inject(Ih), Yt = Gi;
    } catch {
    }
  }
  return Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $h, Ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!na(t)) throw Error(a(200));
    return Rh(e, t, null, n);
  }, Ct.createRoot = function(e, t) {
    if (!na(e)) throw Error(a(299));
    var n = !1, l = "", o = Wd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = qo(e, 1, !1, null, null, n, !1, l, o), e[tn] = t.current, cl(e.nodeType === 8 ? e.parentNode : e), new ta(t);
  }, Ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = nu(t), e = e === null ? null : e.stateNode, e;
  }, Ct.flushSync = function(e) {
    return Gn(e);
  }, Ct.hydrate = function(e, t, n) {
    if (!Xi(t)) throw Error(a(200));
    return Zi(null, e, t, !0, n);
  }, Ct.hydrateRoot = function(e, t, n) {
    if (!na(e)) throw Error(a(405));
    var l = n != null && n.hydratedSources || null, o = !1, u = "", h = Wd;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Fd(t, null, e, 1, n ?? null, o, !1, u, h), e[tn] = t.current, cl(e), l) for (e = 0; e < l.length; e++) n = l[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
      n,
      o
    );
    return new Ki(t);
  }, Ct.render = function(e, t, n) {
    if (!Xi(t)) throw Error(a(200));
    return Zi(null, e, t, !1, n);
  }, Ct.unmountComponentAtNode = function(e) {
    if (!Xi(e)) throw Error(a(40));
    return e._reactRootContainer ? (Gn(function() {
      Zi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[tn] = null;
      });
    }), !0) : !1;
  }, Ct.unstable_batchedUpdates = Yo, Ct.unstable_renderSubtreeIntoContainer = function(e, t, n, l) {
    if (!Xi(n)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Zi(e, t, n, !1, l);
  }, Ct.version = "18.3.1-next-f1338f8080-20240426", Ct;
}
var Ld;
function Gh() {
  if (Ld) return ia.exports;
  Ld = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), ia.exports = Zh(), ia.exports;
}
var Td;
function Jh() {
  if (Td) return Ji;
  Td = 1;
  var i = Gh();
  return Ji.createRoot = i.createRoot, Ji.hydrateRoot = i.hydrateRoot, Ji;
}
var qh = Jh();
let Tn = null, i0;
const pa = new Promise((i) => i0 = i), ep = (i) => {
  Tn || i0(i.connection), Tn = i;
}, tp = (i) => {
  var s;
  return ((s = Tn == null ? void 0 : Tn.states[i]) == null ? void 0 : s.attributes.friendly_name) ?? i;
};
class bl extends Error {
  constructor(s, a) {
    super(s), this.code = a;
  }
}
const s0 = (i) => {
  const { message: s, code: a } = i ?? {};
  return a === "unknown_command" || a === "not_found" ? new bl("Presence Pro is not running yet", a) : !s || typeof a != "string" ? new bl("The connection to Home Assistant was lost", "connection") : new bl(s, a);
}, tr = async (i, s = {}) => {
  try {
    return await ((Tn == null ? void 0 : Tn.connection) ?? await pa).sendMessagePromise({ type: i, ...s });
  } catch (a) {
    throw s0(a);
  }
}, qi = (i, s, a, c = {}) => tr("call_service", { domain: i, service: s, service_data: c, target: { entity_id: a } }), Bt = {
  onConnection: async (i, s) => (await pa).addEventListener(i, s),
  /** Has to be called again after a lost connection. */
  subscribe: async (i) => {
    try {
      await (await pa).subscribeMessage(i, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (s) {
      throw s0(s);
    }
  },
  getPlan: () => tr("presence_pro/plan/get"),
  savePlan: (i, s, a = !1) => tr("presence_pro/plan/save", { plan: i, revision: s, replace: a }),
  applyPlan: (i) => tr("presence_pro/plan/apply", { revision: i }),
  areas: () => tr("config/area_registry/list"),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (i) => {
    const s = await tr("search/related", { item_type: "entity", item_id: i });
    return ["automation", "script", "scene", "group"].flatMap((a) => s[a] ?? []);
  },
  changeSetting: (i, s, a) => {
    const c = i.entities[s.key];
    switch (s.control) {
      case "number":
        return qi("number", "set_value", c, { value: a });
      case "select":
        return qi("select", "select_option", c, { option: a });
      case "button":
        return qi("button", "press", c);
      default:
        return qi(s.control, a ? "turn_on" : "turn_off", c);
    }
  },
  history: async (i, s, a) => {
    const c = await tr("history/history_during_period", {
      start_time: new Date(s).toISOString(),
      end_time: new Date(a).toISOString(),
      entity_ids: i,
      include_start_time_state: !0,
      significant_changes_only: !1,
      minimal_response: !0,
      no_attributes: !0
    });
    return Object.fromEntries(Object.entries(c).map(([d, f]) => [d, f.map((p) => [p.lc ?? p.lu, p.s])]));
  }
};
var q = Sa();
const o0 = ["regular", "exclusion"], np = ["single", "double", "sliding", "opening"], rp = (i, s) => ({
  id: i,
  name: s,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class lp extends Error {
}
const lr = 100, Aa = 15, a0 = 3600, $d = 1e6, Tt = (i, s) => {
  throw new lp(`${i} ${s}`);
}, zn = (i, s) => i !== null && typeof i == "object" && !Array.isArray(i) ? i : Tt(s, "must be an object"), Rn = (i, s, a, c) => Array.isArray(i) ? i.length > a ? Tt(s, `has more than ${a} items`) : i.map((d, f) => c(d, `${s}[${f}]`)) : Tt(s, "must be a list"), nr = (i, s, a = 100) => typeof i == "string" && i.length <= a ? i : Tt(s, `must be text of at most ${a} characters`), aa = (i, s) => nr(i, s) || Tt(s, "must not be empty"), Et = (i, s, a = -$d, c = $d) => typeof i == "number" && Number.isFinite(i) && i >= a && i <= c ? i : Tt(s, `must be a number between ${a} and ${c}`), es = (i, s, a) => a.includes(i) ? i : Tt(s, `must be one of ${a.join(", ")}`), ip = (i, s) => {
  const a = zn(i, s);
  return { x: Et(a.x, `${s}.x`), y: Et(a.y, `${s}.y`) };
}, Id = (i, s, a) => {
  const c = Rn(i, s, a, ip);
  return c.length >= 3 ? c : Tt(s, "needs at least 3 points");
}, Od = (i, s) => ({
  areaId: i.areaId == null ? null : nr(i.areaId, `${s}.areaId`),
  offDelay: i.offDelay === void 0 ? Aa : Et(i.offDelay, `${s}.offDelay`, 0, a0)
}), u0 = (i) => {
  const s = zn(i, "plan");
  s.version !== 2 && Tt("plan.version", "must be 2");
  const a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), d = (p, y) => {
    const g = aa(p, y);
    return a.has(g) && Tt(y, "is used twice"), a.add(g), g;
  };
  return { version: 2, floors: Rn(s.floors, "plan.floors", 50, (p, y) => {
    const g = zn(p, y), F = Rn(g.sensors, `${y}.sensors`, 100, (A, S) => {
      const E = zn(A, S), ie = aa(E.id, `${S}.id`);
      return c.has(ie) && Tt(`${S}.id`, "is placed twice"), c.add(ie), {
        id: ie,
        x: Et(E.x, `${S}.x`),
        y: Et(E.y, `${S}.y`),
        rotation: Et(E.rotation, `${S}.rotation`, -360, 360)
      };
    });
    return {
      id: d(g.id, `${y}.id`),
      name: nr(g.name, `${y}.name`),
      rooms: Rn(g.rooms, `${y}.rooms`, 200, (A, S) => {
        const E = zn(A, S), ie = Id(E.points, `${S}.points`, lr);
        return {
          id: d(E.id, `${S}.id`),
          name: nr(E.name, `${S}.name`),
          points: ie,
          material: nr(E.material, `${S}.material`),
          doors: Rn(E.doors, `${S}.doors`, 100, (T, D) => {
            const I = zn(T, D), ge = Et(I.segment, `${D}.segment`, 0, ie.length - 1);
            return Number.isInteger(ge) || Tt(`${D}.segment`, "must be a whole number"), {
              id: d(I.id, `${D}.id`),
              segment: ge,
              position: Et(I.position, `${D}.position`, 0, 1),
              width: Et(I.width, `${D}.width`, 100, 2e4),
              style: es(I.style, `${D}.style`, np),
              swing: es(I.swing, `${D}.swing`, ["in", "out"]),
              hinge: es(I.hinge, `${D}.hinge`, ["left", "right"])
            };
          }),
          ...Od(E, S)
        };
      }),
      furniture: Rn(g.furniture, `${y}.furniture`, 1e3, (A, S) => {
        const E = zn(A, S);
        return {
          id: d(E.id, `${S}.id`),
          typeId: nr(E.typeId, `${S}.typeId`),
          x: Et(E.x, `${S}.x`),
          y: Et(E.y, `${S}.y`),
          width: Et(E.width, `${S}.width`, 10, 5e4),
          depth: Et(E.depth, `${S}.depth`, 10, 5e4),
          rotation: Et(E.rotation, `${S}.rotation`, -360, 360),
          mirrored: E.mirrored === !0
        };
      }),
      sensors: F,
      zones: Rn(g.zones, `${y}.zones`, 1e3, (A, S) => {
        const E = zn(A, S);
        return {
          id: d(E.id, `${S}.id`),
          name: nr(E.name, `${S}.name`),
          type: es(E.type, `${S}.type`, o0),
          points: Id(E.points, `${S}.points`, lr),
          sensorIds: E.sensorIds == null ? null : Rn(E.sensorIds, `${S}.sensorIds`, 100, aa),
          ...Od(E, S)
        };
      })
    };
  }) };
}, ze = (i, s) => ({ x: i.x + s.x, y: i.y + s.y }), ir = (i, s) => ({ x: i.x - s.x, y: i.y - s.y }), ht = (i, s) => Math.hypot(i.x - s.x, i.y - s.y), sr = (i, s) => {
  const a = s * Math.PI / 180, c = Math.cos(a), d = Math.sin(a);
  return { x: i.x * c - i.y * d, y: i.x * d + i.y * c };
}, sp = (i, s, a) => ze(sr(ir(i, s), a), s), Lr = (i) => {
  const s = (i % 360 + 360) % 360;
  return s > 180 ? s - 360 : s;
}, op = (i, s, a) => ze(sr(a, i.rotation + s), i), c0 = (i) => sr({ x: 0, y: 1 }, i), ur = (i) => {
  let s = 1 / 0, a = 1 / 0, c = -1 / 0, d = -1 / 0;
  for (const f of i)
    s = Math.min(s, f.x), a = Math.min(a, f.y), c = Math.max(c, f.x), d = Math.max(d, f.y);
  return { minX: s, minY: a, maxX: c, maxY: d };
}, pn = (i) => {
  let s = 0;
  return i.forEach((a, c) => {
    const d = i[(c + 1) % i.length];
    s += a.x * d.y - d.x * a.y;
  }), s / 2;
}, Ir = (i, s) => {
  let a = !1;
  for (let c = 0, d = s.length - 1; c < s.length; d = c++) {
    const f = s[c], p = s[d];
    f.y > i.y != p.y > i.y && i.x < (p.x - f.x) * (i.y - f.y) / (p.y - f.y) + f.x && (a = !a);
  }
  return a;
}, ap = (i, s, a) => {
  const c = ir(a, s), d = c.x * c.x + c.y * c.y, f = d === 0 ? 0 : Math.min(1, Math.max(0, ((i.x - s.x) * c.x + (i.y - s.y) * c.y) / d)), p = { x: s.x + c.x * f, y: s.y + c.y * f };
  return { point: p, t: f, distance: ht(i, p) };
}, d0 = (i) => {
  const s = pn(i);
  if (Math.abs(s) > 1) {
    let f = 0, p = 0;
    i.forEach((g, F) => {
      const A = i[(F + 1) % i.length], S = g.x * A.y - A.x * g.y;
      f += (g.x + A.x) * S, p += (g.y + A.y) * S;
    });
    const y = { x: f / (6 * s), y: p / (6 * s) };
    if (Ir(y, i)) return y;
  }
  const a = ur(i);
  let c = { x: (a.minX + a.maxX) / 2, y: (a.minY + a.maxY) / 2 }, d = 0;
  for (let f = 1; f < 10; f++) {
    const p = a.minY + (a.maxY - a.minY) * f / 10, y = [];
    i.forEach((g, F) => {
      const A = i[(F + 1) % i.length];
      g.y > p != A.y > p && y.push(g.x + (p - g.y) / (A.y - g.y) * (A.x - g.x));
    }), y.sort((g, F) => g - F);
    for (let g = 0; g + 1 < y.length; g += 2)
      y[g + 1] - y[g] > d && (d = y[g + 1] - y[g], c = { x: (y[g] + y[g + 1]) / 2, y: p });
  }
  return c;
}, up = (i, s, a, c) => {
  const d = sr(ir(i, s), -s.rotation), f = Math.hypot(d.x, d.y);
  return f > a ? !1 : f < 1 ? !0 : Math.abs(Math.atan2(d.x, d.y) * 180 / Math.PI) <= c / 2;
}, f0 = (i, s = 20) => {
  const a = ur(i), c = [];
  for (let d = 0; d < s; d++)
    for (let f = 0; f < s; f++) {
      const p = {
        x: a.minX + (d + 0.5) / s * (a.maxX - a.minX),
        y: a.minY + (f + 0.5) / s * (a.maxY - a.minY)
      };
      Ir(p, i) && c.push(p);
    }
  return c;
}, cp = (i, s, a, c) => {
  const d = f0(i);
  return d.length === 0 ? 0 : d.filter((f) => up(f, s, a, c)).length / d.length;
}, ts = (i, s, a) => (s.x - i.x) * (a.y - i.y) - (s.y - i.y) * (a.x - i.x), dp = (i) => {
  const s = i.length;
  for (let a = 0; a < s; a++)
    for (let c = a + 2; c < s; c++) {
      if (a === 0 && c === s - 1) continue;
      const d = i[a], f = i[(a + 1) % s], p = i[c], y = i[(c + 1) % s];
      if (ts(d, f, p) * ts(d, f, y) < 0 && ts(p, y, d) * ts(p, y, f) < 0) return !0;
    }
  return !1;
}, Fa = (i, s, a) => ({
  ...i,
  rooms: i.rooms.map((c) => c.id === s ? a(c) : c)
}), Rl = (i, s, a) => ({
  ...i,
  zones: i.zones.map((c) => c.id === s ? { ...c, ...a } : c)
}), Pl = (i, s, a) => ({
  ...i,
  sensors: i.sensors.map((c) => c.id === s ? { ...c, ...a } : c)
}), zl = (i, s, a) => ({
  ...i,
  furniture: i.furniture.map((c) => c.id === s ? { ...c, ...a } : c)
}), fp = (i, s, a) => ({
  ...i,
  rooms: i.rooms.map((c) => ({ ...c, doors: c.doors.map((d) => d.id === s ? { ...d, ...a } : d) }))
}), cr = (i, s) => {
  const a = i.points[s], c = i.points[(s + 1) % i.points.length];
  return { a, b: c, length: ht(a, c) };
}, Da = (i, s, a) => {
  const c = a > 0 ? s / a / 2 : 1;
  return c >= 0.5 ? 0.5 : Math.min(1 - c, Math.max(c, i));
}, h0 = (i, s) => {
  const { a, b: c } = cr(i, s.segment);
  return { x: a.x + (c.x - a.x) * s.position, y: a.y + (c.y - a.y) * s.position };
}, as = (i, s, a) => {
  let c = null;
  const d = (f) => f.id === a ? 2 : Ir(s, f.points) ? 1 : 0;
  for (const f of [...i].sort((p, y) => d(y) - d(p)))
    f.points.forEach((p, y) => {
      const { a: g, b: F } = cr(f, y), A = ap(s, g, F);
      (!c || A.distance < c.distance - 1) && (c = { room: f, segment: y, position: A.t, point: A.point, distance: A.distance });
    });
  return c;
}, p0 = (i, s, a, c) => {
  const d = i.rooms.find((g) => g.doors.some((F) => F.id === s.id)), f = as(i.rooms, a, d == null ? void 0 : d.id);
  if (!f || f.distance > c) return null;
  const { length: p } = cr(f.room, f.segment), y = { ...s, segment: f.segment, position: Da(f.position, s.width, p) };
  return {
    ...i,
    rooms: i.rooms.map((g) => {
      const F = g.doors.filter((A) => A.id !== s.id);
      return g.id === f.room.id ? { ...g, doors: [...F, y] } : { ...g, doors: F };
    })
  };
}, Wa = (i, s) => {
  const a = { ...i, points: s }, c = s.length === i.points.length;
  return {
    ...a,
    doors: i.doors.map((d) => {
      const f = c ? { segment: d.segment, position: d.position } : as([a], h0(i, d)), { length: p } = cr(a, f.segment);
      return { ...d, segment: f.segment, position: Da(f.position, d.width, p) };
    })
  };
}, hp = (i, s, a) => [...i.slice(0, s + 1), a, ...i.slice(s + 1)], Ud = (i, s) => i.length <= 3 ? i : i.filter((a, c) => c !== s), ls = (i, s) => {
  const a = ht(i, s) || 1;
  return { x: (s.x - i.x) / a, y: (s.y - i.y) / a };
}, Hd = (i, s, a) => {
  const c = (s + 1) % i.length, d = ls(i[s], i[c]), f = a.x * -d.y + a.y * d.x, p = { x: -d.y * f, y: d.x * f };
  return i.map((y, g) => g === s || g === c ? ze(y, p) : y);
}, pp = (i, s, a) => {
  const c = i.length, d = (s + 1) % c, f = (s + 2) % c, p = ls(i[s], i[d]), y = a - ht(i[s], i[d]), g = { x: p.x * y, y: p.y * y }, F = ls(i[d], i[f]), A = Math.abs(p.x * F.x + p.y * F.y) < 0.01;
  return i.map((S, E) => E === d || A && c > 3 && E === f ? ze(S, g) : S);
}, x0 = (i, s) => {
  const a = ur([i, s]);
  return [
    { x: a.minX, y: a.minY },
    { x: a.maxX, y: a.minY },
    { x: a.maxX, y: a.maxY },
    { x: a.minX, y: a.maxY }
  ];
}, g0 = (i) => i.toSorted((s, a) => Math.abs(pn(s.points)) - Math.abs(pn(a.points))), xp = (i, s) => {
  const a = c0(s.rotation), c = { x: s.x + a.x * 300, y: s.y + a.y * 300 };
  return g0(i.rooms).find((d) => Ir(c, d.points));
}, Or = (i, s) => {
  const a = f0(s.points);
  let c, d = 0;
  for (const f of g0(i.rooms)) {
    const p = a.filter((y) => Ir(y, f.points)).length;
    p > d && ([c, d] = [f, p]);
  }
  return c;
}, Na = (i, s) => ({
  furniture: new Set(i.furniture.filter((a) => Ir(a, s.points)).map((a) => a.id)),
  sensors: new Set(i.sensors.filter((a) => {
    var c;
    return ((c = xp(i, a)) == null ? void 0 : c.id) === s.id;
  }).map((a) => a.id)),
  zones: new Set(i.zones.filter((a) => {
    var c;
    return ((c = Or(i, a)) == null ? void 0 : c.id) === s.id;
  }).map((a) => a.id))
}), m0 = (i, s, a, c, d) => ({
  ...i,
  rooms: i.rooms.map((f) => f.id === s ? { ...f, points: f.points.map(c) } : f),
  furniture: i.furniture.map(
    (f) => a.furniture.has(f.id) ? { ...f, ...c(f), rotation: Lr(f.rotation + d) } : f
  ),
  sensors: i.sensors.map(
    (f) => a.sensors.has(f.id) ? { ...f, ...c(f), rotation: Lr(f.rotation + d) } : f
  ),
  zones: i.zones.map((f) => a.zones.has(f.id) ? { ...f, points: f.points.map(c) } : f)
}), y0 = (i, s, a, c) => m0(i, s, a, (d) => ({ x: d.x + c.x, y: d.y + c.y }), 0), gp = (i, s, a) => {
  const c = i.rooms.find((y) => y.id === s);
  if (!c) return i;
  const d = ur(c.points), f = { x: (d.minX + d.maxX) / 2, y: (d.minY + d.maxY) / 2 }, p = (y) => ({ x: Math.round(y.x * 10) / 10, y: Math.round(y.y * 10) / 10 });
  return m0(i, s, Na(i, c), (y) => p(sp(y, f, a)), a);
}, v0 = (i, s, a) => {
  const c = as(i, s);
  if (!c || c.distance > a) return null;
  const { room: d, segment: f } = c, p = pn(d.points) > 0 ? 1 : -1, y = d.points.length, g = (E) => {
    const { a: ie, b: T } = cr(d, E), D = ls(ie, T);
    return { x: -D.y * p, y: D.x * p };
  }, F = [f, (f + 1) % y].find((E) => ht(d.points[E], c.point) <= a), A = F === void 0 ? c.point : d.points[F], S = F === void 0 ? g(f) : ze(g((F + y - 1) % y), g(F));
  return { x: A.x, y: A.y, rotation: Lr(Math.atan2(-S.x, S.y) * 180 / Math.PI) };
}, mp = { regular: "Zone", exclusion: "Exclusion" }, Ba = (i) => mp[i], Tl = (i) => {
  let s = i;
  const a = /* @__PURE__ */ new Set(), c = (d) => (a.add(d), () => a.delete(d));
  return {
    get: () => s,
    set: (d) => {
      s = { ...s, ...d }, a.forEach((f) => f());
    },
    subscribe: c,
    use: (d) => q.useSyncExternalStore(c, () => d(s))
  };
}, Ur = () => (
  // crypto.randomUUID only exists on https, and many Home Assistant installs are plain http.
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (i) => i.toString(16).padStart(2, "0")).join("")
), yp = 500, vp = 5e3, oe = Tl({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let $n = 0, xn = null, xa, Nl = null, ar = null;
const ga = "presence-pro-unsaved", wp = () => {
  try {
    const i = JSON.parse(localStorage.getItem(ga) ?? "null");
    return i && { plan: u0(i.plan), revision: i.revision };
  } catch {
    return null;
  }
}, us = () => {
  try {
    const { plan: i } = oe.get();
    $l() ? localStorage.setItem(ga, JSON.stringify({ plan: i, revision: $n })) : localStorage.removeItem(ga);
  } catch {
  }
}, is = async (i = !1) => {
  const { plan: s, save: a } = oe.get();
  if (Nl) return Nl;
  if (!(ar || !s || a === "conflict")) {
    if (s === xn) {
      a === "failed" && oe.set({ save: "saved", error: null });
      return;
    }
    Nl = kp(s, i).finally(() => Nl = null), await Nl, oe.get().save === "saved" && oe.get().plan !== xn && Hr();
  }
}, kp = async (i, s) => {
  oe.set({ save: "saving" });
  try {
    $n = (await Bt.savePlan(i, $n, s)).revision, xn = i, oe.set({ save: "saved", error: null });
  } catch (a) {
    const c = a instanceof bl && a.code === "conflict";
    oe.set({ save: c ? "conflict" : "failed", error: a.message }), c || Hr(vp);
  }
  us();
}, Ma = async () => {
  clearTimeout(xa), await is(), $l() && await is();
}, jp = (i) => oe.set({ applied: i }), Cp = async () => {
  await Ma();
  const { plan: i, error: s } = oe.get();
  if (!i || $l()) throw new Error(s ?? "The plan could not be saved");
  try {
    await Bt.applyPlan($n);
  } catch (a) {
    throw a instanceof bl && a.code === "conflict" && (xn = null, oe.set({ save: "conflict", error: a.message })), a;
  }
  oe.set({ applied: i });
}, Hr = (i = yp) => {
  clearTimeout(xa), xa = setTimeout(() => void is(), i);
}, $l = () => oe.get().plan !== xn, ss = async () => {
  try {
    const i = await Bt.getPlan();
    $n = i.revision, xn = i.plan, oe.set({ plan: i.plan, applied: i.applied, save: "saved", error: null, past: [], future: [] });
    const s = wp();
    if (!s) return;
    s.revision === $n ? (oe.set({ plan: s.plan, past: [i.plan] }), Hr()) : (xn = null, oe.set({ plan: s.plan, save: "conflict" }));
  } catch (i) {
    oe.set({ save: "failed", error: i.message });
  }
}, w0 = async () => {
  if (!oe.get().plan) return ss();
  const i = await Bt.getPlan();
  if (i.revision !== $n && !$l()) return ss();
  oe.set({ applied: i.applied });
}, Ep = async () => {
  xn = oe.get().plan, us(), await ss();
}, Sp = async () => {
  $n = (await Bt.getPlan()).revision, xn = null, oe.set({ save: "failed" }), await is(!0);
}, Ll = (i) => {
  const { plan: s, past: a } = oe.get();
  if (!s) return;
  const c = i(s);
  c !== s && (oe.set({ plan: c, past: [...a, s].slice(-100), future: [] }), Hr());
}, Qe = (i, s) => Ll((a) => k0(a, i, s)), k0 = (i, s, a) => {
  const c = i.floors.map((d) => d.id === s ? a(d) : d);
  return c.some((d, f) => d !== i.floors[f]) ? { ...i, floors: c } : i;
}, Ap = () => {
  ar = oe.get().plan;
}, Fp = (i, s) => {
  ar && oe.set({ plan: k0(ar, i, s) });
}, Vd = (i) => {
  const s = ar;
  if (ar = null, !s) return;
  const { plan: a, past: c } = oe.get();
  i ? a !== s && oe.set({ past: [...c, s].slice(-100), future: [] }) : oe.set({ plan: s }), Hr();
}, j0 = (i, s) => {
  const a = oe.get(), c = a[i].at(-1);
  !c || !a.plan || ar || (oe.set({
    plan: c,
    [i]: a[i].slice(0, -1),
    [s]: [...a[s], a.plan]
  }), Hr());
}, C0 = () => j0("past", "future"), ma = () => j0("future", "past"), Dp = (i, s) => Ll((a) => ({ ...a, floors: [...a.floors, rp(i, s)] })), Wp = 3e3, Np = { people: [], ghosts: [], areas: {} }, he = Tl({ online: !1, error: null, sensors: null, states: {}, tracking: Np, entities: {} }), Bp = (i) => {
  switch (i.type) {
    case "init":
      return he.set({ online: !0, error: null, sensors: i.sensors, states: i.states, tracking: i.live, entities: i.entities });
    case "states": {
      const s = { ...he.get().states };
      for (const [a, c] of Object.entries(i.states))
        c ? s[a] = c : delete s[a];
      return he.set({ states: s });
    }
    case "live":
      return he.set({ tracking: i });
    case "applied":
      return jp(i.plan), void w0().catch(() => {
      });
    case "stopped":
      return he.set({ online: !1 }), void os();
  }
};
let _l = 0;
const os = async () => {
  const i = ++_l;
  try {
    await Bt.subscribe((s) => i === _l && Bp(s)), await w0();
  } catch (s) {
    if (i !== _l) return;
    he.set({ online: !1, error: s.message }), setTimeout(() => i === _l && void os(), Wp);
  }
}, Mp = async () => {
  await Bt.onConnection("disconnected", () => {
    _l++, he.set({ online: !1, error: null });
  }), await Bt.onConnection("ready", () => void os()), await os();
}, _p = (i) => he.use((s) => i ? s.states[i] : void 0), _a = (i) => he.use((s) => {
  var a;
  return (a = s.sensors) == null ? void 0 : a.find((c) => c.id === i);
}), bp = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, ya = (i) => {
  const s = Number(i == null ? void 0 : i.state);
  return i && i.state !== "" && Number.isFinite(s) ? s * (bp[i.unit ?? "mm"] ?? 1) : null;
}, Pp = (i) => !i || i.state === "unavailable", Il = (i, s) => !i.online || !s || Pp(i.states[s.entities.presence ?? s.entities.target1X]), E0 = (i) => i.disabled.includes("installationAngle"), va = (i, s) => {
  var d;
  const a = s.entities.installationAngle;
  if (!a) return E0(s) ? null : 0;
  const c = Number((d = i[a]) == null ? void 0 : d.state);
  return i[a] && Number.isFinite(c) ? c : null;
}, S0 = (i, s) => ya(i[s.entities.maxDistance]) || s.maxRangeMm, A0 = (i, s, a, c) => {
  var f;
  const d = [];
  for (let p = 1; p <= s.targets; p++) {
    const { [`target${p}X`]: y, [`target${p}Y`]: g, [`target${p}Active`]: F } = s.entities, A = y ? ya(c(y)) : null, S = g ? ya(c(g)) : null;
    A === null || S === null || A === 0 && S === 0 || F && ((f = c(F)) == null ? void 0 : f.state) === "off" || d.push({ key: `${i.id}-${p}`, sensorId: i.id, at: op(i, a, { x: A, y: S }) });
  }
  return d;
}, ba = (i, s) => i.flatMap((a) => {
  var f;
  const c = (f = s.sensors) == null ? void 0 : f.find((p) => p.id === a.id), d = c ? va(s.states, c) : null;
  return !c || d === null || Il(s, c) ? [] : A0(a, c, d, (p) => s.states[p]);
}), zp = (i, s) => i.online ? i.tracking.people.filter((a) => a.floor === s) : [], Rp = 36e5, Lp = 6e4, Tp = 9 * 6e4, Pa = {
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
}, Re = Tl(Pa);
let dn = null, wa = [], ns = 0, Ln = null;
const $p = 200, za = () => {
  clearTimeout(Ln == null ? void 0 : Ln.timer), Ln == null || Ln.abort.abort(), Ln = null;
}, Ip = (i) => (he.get().sensors ?? []).filter((s) => i.sensors.some((a) => a.id === s.id)), Op = (i, s) => {
  var d;
  if (!i) return;
  let a = 0, c = i.length;
  for (; a < c; ) {
    const f = a + c >> 1;
    i[f][0] * 1e3 <= s ? a = f + 1 : c = f;
  }
  return (d = i[a - 1]) == null ? void 0 : d[1];
}, F0 = (i, s) => {
  const a = [];
  return (i ?? []).forEach(([c, d], f) => {
    d === "on" && a.push([c * 1e3, i[f + 1] ? i[f + 1][0] * 1e3 : s]);
  }), a;
}, ka = async (i, s = 24) => {
  const a = Ip(i), c = [...i.rooms, ...i.zones].flatMap((y) => he.get().entities[`${y.id}-occupancy`] ?? []);
  wa = a.flatMap(
    (y) => Object.entries(y.entities).flatMap(([g, F]) => /^(target\d+(X|Y|Active)|installationAngle)$/.test(g) ? [F] : [])
  ), dn = null, za();
  const d = ++ns, f = Date.now(), p = f - s * Rp;
  if (Re.set({ ...Pa, open: !0, loading: c.length > 0, hours: s, start: p, end: f }), c.length !== 0)
    try {
      const y = await Bt.history(c, p, f);
      d === ns && Re.set({ occupancy: y, loading: !1 });
    } catch (y) {
      d === ns && Re.set({ error: y.message, loading: !1 });
    }
}, cs = () => {
  Re.get().open && (ns++, za(), dn = null, Re.set(Pa));
}, Qd = (i) => {
  var c;
  const s = he.get().states, a = {};
  for (const d of [Re.get().occupancy, (dn == null ? void 0 : dn.rows) ?? {}])
    for (const f of Object.keys(d)) a[f] = { unit: (c = s[f]) == null ? void 0 : c.unit, state: Op(d[f], i) ?? "unknown" };
  Re.set({ at: i, states: a });
}, zr = (i) => {
  const { start: s, end: a } = Re.get(), c = Math.min(a, Math.max(s, i));
  if (Qd(c), dn && c >= dn.from && c <= dn.to) return;
  za();
  const d = c - Lp, f = Math.max(Math.min(a, c + Tp), d + 1e3), p = new AbortController();
  Re.set({ loading: !0, error: null }), Ln = { timer: setTimeout(async () => {
    try {
      const g = wa.length > 0 ? await Bt.history(wa, d, f) : {};
      if (p.signal.aborted) return;
      dn = { from: d, to: f, rows: g }, Re.set({ loading: !1 }), Qd(Re.get().at ?? c);
    } catch (g) {
      p.signal.aborted || Re.set({ error: g.message, loading: !1, playing: !1 });
    }
  }, $p), abort: p };
}, ua = (i) => {
  const { occupancy: s, end: a, at: c } = Re.get(), d = c ?? a, p = Object.values(s).flatMap((y) => F0(y, a).map(([g]) => g)).filter((y) => i === 1 ? y > d + 500 : y < d - 500);
  return p.length === 0 ? null : i === 1 ? Math.min(...p) : Math.max(...p);
};
setInterval(() => {
  const { playing: i, loading: s, at: a, end: c, speed: d } = Re.get();
  !i || s || a === null || (a >= c ? Re.set({ playing: !1 }) : zr(a + 100 * d));
}, 100);
const Vr = (i) => {
  const s = he.use((d) => d.entities[`${i}-occupancy`]), a = Re.use((d) => {
    var f;
    return d.states ? ((f = d.states[s ?? ""]) == null ? void 0 : f.state) ?? "unknown" : void 0;
  }), c = he.use((d) => d.online ? d.tracking.areas[i] ?? null : null);
  return a === void 0 ? c : a === "on" ? 1 : a === "off" ? 0 : null;
}, Ol = { kind: "select" }, D0 = "presence-pro-view", Up = () => {
  try {
    return JSON.parse(localStorage.getItem(D0) ?? "{}");
  } catch {
    return {};
  }
}, $ = Tl({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...Up(),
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
  const { mode: i, floorId: s, snap: a, coverage: c, furniture: d } = $.get();
  try {
    localStorage.setItem(D0, JSON.stringify({ mode: i, floorId: s, snap: a, coverage: c, furniture: d }));
  } catch {
  }
});
const ds = (i) => {
  i !== "live" && cs(), $.set({ mode: i, tool: Ol, draft: [], selection: null, corner: null });
}, dr = (i) => $.set({ tool: i, draft: [], selection: null, corner: null }), Ra = () => $.set({ tool: Ol, draft: [] }), mt = (i, s) => $.set({ selection: { kind: i, id: s }, corner: null, tool: Ol, draft: [] }), Tr = () => $.set({ selection: null, corner: null }), La = (i) => {
  cs(), $.set({ floorId: i, selection: null, corner: null, tool: Ol, draft: [], fit: $.get().fit + 1 });
};
let Yd;
const Lt = (i, s = !1) => {
  clearTimeout(Yd), $.set({ notice: { text: i, bad: s } }), Yd = setTimeout(() => $.set({ notice: null }), s ? 9e3 : 4e3);
}, W0 = (i, s) => (i == null ? void 0 : i.floors.find((a) => a.id === s)) ?? (i == null ? void 0 : i.floors[0]) ?? null, rs = () => W0(oe.get().plan, $.get().floorId), N0 = () => {
  const i = $.use((s) => s.floorId);
  return oe.use((s) => W0(s.plan, i));
}, Kd = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], fs = (i, s) => {
  const a = (i == null ? void 0 : i.floors.flatMap((c) => c.sensors).findIndex((c) => c.id === s)) ?? -1;
  return a < 0 ? "#80868f" : Kd[a % Kd.length];
}, B0 = (i, s) => {
  const a = Ur();
  Qe(i.id, (c) => ({
    ...c,
    rooms: [...c.rooms, { id: a, name: `Room ${c.rooms.length + 1}`, points: s, material: "none", doors: [], areaId: null, offDelay: Aa }]
  })), mt("room", a);
}, M0 = (i, s, a) => {
  const c = Ur(), d = `${Ba(s)} ${i.zones.filter((f) => f.type === s).length + 1}`;
  Qe(i.id, (f) => ({
    ...f,
    zones: [...f.zones, { id: c, name: d, type: s, points: a, areaId: null, offDelay: Aa, sensorIds: null }]
  })), mt("zone", c);
}, Hp = (i, s, a, c) => {
  var f;
  if ((f = oe.get().plan) != null && f.floors.some((p) => p.sensors.some((y) => y.id === s))) return mt("sensor", s);
  const d = v0(i.rooms, a, c) ?? { x: a.x, y: a.y, rotation: 0 };
  Qe(i.id, (p) => ({ ...p, sensors: [...p.sensors, { id: s, ...d }] })), mt("sensor", s);
}, Vp = (i, s, a, c) => {
  const d = Ur(), f = $.get().snap ? 50 : 1, [p, y] = [c.x, c.y].map((g) => Math.round(g / f) * f);
  Qe(i.id, (g) => ({
    ...g,
    furniture: [...g.furniture, { id: d, typeId: s, x: p, y, ...a, rotation: 0, mirrored: !1 }]
  })), mt("furniture", d);
}, Qp = (i, s, a) => {
  const c = Ur(), d = p0(i, { id: c, width: 800, style: "single", swing: "in", hinge: "left" }, s, a);
  return d ? (Qe(i.id, () => d), mt("door", c), !0) : !1;
}, _0 = (i, s) => {
  const a = i.furniture.find((d) => d.id === s);
  if (!a) return;
  const c = { ...a, id: Ur(), x: a.x + 200, y: a.y + 200 };
  Qe(i.id, (d) => ({ ...d, furniture: [...d.furniture, c] })), mt("furniture", c.id);
}, Ta = [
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
], Yp = new Map(Ta.map((i) => [i.id, i])), Kp = (i) => {
  var s;
  return ((s = Yp.get(i)) == null ? void 0 : s.label) ?? "Furniture";
}, Xp = [
  { id: "living-room", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "office", label: "Office" },
  { id: "dining", label: "Kitchen and dining" },
  { id: "all", label: "Other" }
], Bl = (i, s, a) => {
  const c = [
    ...i.rooms.filter((d) => !s.has(d.id)).flatMap((d) => d.points),
    ...a ? i.zones.filter((d) => !s.has(d.id)).flatMap((d) => d.points) : []
  ];
  return { xs: c.map((d) => d.x), ys: c.map((d) => d.y) };
}, Xd = (i, s) => i.rooms.filter((a) => s(a.id)).flatMap((a) => a.doors.map((c) => h0(a, c))), Zd = (i, s, a) => {
  let c = null;
  for (const d of i)
    for (const f of s) {
      const p = f - d;
      Math.abs(p) <= a && (!c || Math.abs(p) < Math.abs(c.shift)) && (c = { shift: p, line: f });
    }
  return c;
}, Gd = (i, s) => s > 0 ? Math.round(i / s) * s - i : 0, Zp = (i, s, a, c) => {
  const d = Zd(i.map((p) => p.x), s.xs, a), f = Zd(i.map((p) => p.y), s.ys, a);
  return {
    delta: { x: (d == null ? void 0 : d.shift) ?? Gd(i[0].x, c), y: (f == null ? void 0 : f.shift) ?? Gd(i[0].y, c) },
    x: (d == null ? void 0 : d.line) ?? null,
    y: (f == null ? void 0 : f.line) ?? null
  };
}, ca = {
  // ========== BEDROOM ==========
  "bed-single": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "20", width: "70", height: "25", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "3" })
  ] }),
  "bed-double": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "18", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "15", width: "94", height: "80", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "15", x2: "50", y2: "95", stroke: "#D4C2B1", strokeWidth: "1", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "20", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-queen": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "14", width: "94", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "18", width: "35", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-king": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "16", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "2", y: "14", width: "96", height: "83", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "18", width: "38", height: "20", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  nightstand: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "42", width: "50", height: "16", fill: "#8B6F5C", rx: "3" })
  ] }),
  dresser: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "58", y: "25", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "58", y: "55", width: "30", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  wardrobe: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "38", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "42", width: "8", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "bed-super-king": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "14", fill: "#A88B6A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "2", y: "12", width: "96", height: "85", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "6", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "16", width: "40", height: "18", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  "bed-bunk": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4C2B1", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "10", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "60", width: "30", height: "12", fill: "#FFFFFF", stroke: "#E8E8E8", strokeWidth: "1", rx: "2" })
  ] }),
  crib: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "20", width: "84", height: "60", fill: "#FFFAF5", stroke: "#E8E0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "20", y1: "0", x2: "20", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "60", y1: "0", x2: "60", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "80", y1: "0", x2: "80", y2: "100", stroke: "#E0D8D0", strokeWidth: "3" })
  ] }),
  vanity: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "25", rx: "30", ry: "20", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "55", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "75", width: "35", height: "15", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  "chest-of-drawers": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "wardrobe-double": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E3C08C", stroke: "#D4B07F", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "75", y1: "0", x2: "75", y2: "100", stroke: "#D4B07F", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "32", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "62", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "84", y: "42", width: "6", height: "16", fill: "#B89968", rx: "2" })
  ] }),
  "ottoman-bedroom": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C8B8A8", stroke: "#B0A090", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#D8C8B8", stroke: "#C8B8A8", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "3", fill: "#B0A090" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "50", r: "3", fill: "#B0A090" })
  ] }),
  "changing-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8D8B8", stroke: "#90C0A0", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "20", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "78", width: "90", height: "18", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== LIVING ROOM ==========
  "sofa-2seat": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#707070", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "88", y: "20", width: "12", height: "80", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("rect", { x: "16", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "30", width: "30", height: "60", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "18", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "56", y: "5", width: "26", height: "22", fill: "#A0A0A0", stroke: "#8B8B8B", strokeWidth: "1", rx: "2" })
  ] }),
  "sofa-3seat": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "sofa-lshaped": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  armchair: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#3D5A87", stroke: "#2C4A6A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ r.jsx("rect", { x: "82", y: "25", width: "18", height: "75", fill: "#3D5A87" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "35", width: "56", height: "60", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "8", width: "50", height: "28", fill: "#7A9BC8", stroke: "#5A7FB5", strokeWidth: "1", rx: "3" })
  ] }),
  "coffee-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "13", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "87", cy: "13", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "13", cy: "87", r: "4", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "87", cy: "87", r: "4", fill: "#3A2319" })
  ] }),
  "tv-stand": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "57", y: "25", width: "35", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  bookshelf: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  recliner: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B5344", stroke: "#5A4234", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "30", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "85", y: "25", width: "15", height: "75", fill: "#5A4234" }),
    /* @__PURE__ */ r.jsx("rect", { x: "18", y: "35", width: "64", height: "60", fill: "#7B6454", stroke: "#6B5344", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "22", y: "8", width: "56", height: "28", fill: "#8B7464", stroke: "#6B5344", strokeWidth: "1", rx: "3" })
  ] }),
  ottoman: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B8B8B", stroke: "#6E6E6E", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#9D9D9D", stroke: "#8B8B8B", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "30", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "4", fill: "#6E6E6E" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "70", cy: "50", r: "4", fill: "#6E6E6E" })
  ] }),
  "side-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "80", r: "6", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "80", r: "6", fill: "#3A2319" })
  ] }),
  "console-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "40", width: "90", height: "20", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "entertainment-center": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "5", width: "40", height: "45", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "chaise-lounge": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C85A6A", stroke: "#B84A5A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "25", fill: "#B84A5A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "20", width: "20", height: "80", fill: "#B84A5A" }),
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "30", width: "70", height: "65", fill: "#D86A7A", stroke: "#C85A6A", strokeWidth: "1", rx: "3" })
  ] }),
  "bean-bag": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "40", fill: "#E87A5A", stroke: "#D86A4A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "35", rx: "35", ry: "25", fill: "#F88A6A", stroke: "#E87A5A", strokeWidth: "1" })
  ] }),
  "floor-lamp": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "15", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "30", width: "6", height: "60", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "20", rx: "25", ry: "18", fill: "#F5E6C8", stroke: "#E5D6B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "22", rx: "20", ry: "12", fill: "#FFFAE8" })
  ] }),
  "plant-large": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "25", y: "60", width: "50", height: "38", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "35", fill: "#228B22", stroke: "#1A6B1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "35", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "65", cy: "35", rx: "15", ry: "20", fill: "#2A9B2A" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "25", rx: "12", ry: "18", fill: "#32AB32" })
  ] }),
  fireplace: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#4A4A4A", stroke: "#3A3A3A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "25", width: "80", height: "70", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "40", width: "60", height: "50", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "75", rx: "20", ry: "15", fill: "#FF6B35" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "45", cy: "70", rx: "10", ry: "12", fill: "#FF8C42" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "55", cy: "72", rx: "8", ry: "10", fill: "#FFD166" })
  ] }),
  "storage-cabinet": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "54", y: "45", width: "6", height: "10", fill: "#C0B0A0", rx: "2" })
  ] }),
  "room-divider": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "34", y: "0", width: "32", height: "100", fill: "#E4B584", stroke: "#C8A37A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "0", width: "32", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== OFFICE ==========
  "desk-standard": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "67", y: "20", width: "25", height: "60", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "desk-lshaped": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "70", height: "40", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "50", y: "0", width: "50", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "7", y: "10", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "63", y: "68", width: "18", height: "24", fill: "#A03500", stroke: "#903000", strokeWidth: "1" })
  ] }),
  "desk-gaming": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "70", y: "18", width: "22", height: "64", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "8", width: "28", height: "14", fill: "#1C1C1C", rx: "3" })
  ] }),
  "chair-office": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "bookshelf-office": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "20", x2: "100", y2: "20", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "40", x2: "100", y2: "40", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "60", x2: "100", y2: "60", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "80", x2: "100", y2: "80", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "desk-standing": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "5", width: "35", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "5", width: "35", height: "10", fill: "#4C4C4C" })
  ] }),
  "filing-cabinet": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "36", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "67", width: "90", height: "28", fill: "#7E7E7E", stroke: "#6E6E6E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "15", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "46", width: "20", height: "6", fill: "#4E4E4E", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "77", width: "20", height: "6", fill: "#4E4E4E", rx: "2" })
  ] }),
  "printer-stand": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "10", width: "80", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "15", width: "70", height: "10", fill: "#4C4C4C" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" })
  ] }),
  "meeting-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "15", r: "5", fill: "#3A2319" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "85", r: "5", fill: "#3A2319" })
  ] }),
  "conference-chair": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "0", width: "70", height: "45", fill: "#1A1A1A", stroke: "#0A0A0A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "52", rx: "38", ry: "22", fill: "#2A2A2A", stroke: "#1A1A1A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "43", y: "72", width: "14", height: "15", fill: "#3A3A3A" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "87", x2: "25", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "87", x2: "75", y2: "97", stroke: "#3A3A3A", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "97", r: "4", fill: "#2A2A2A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "97", r: "4", fill: "#2A2A2A" })
  ] }),
  credenza: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "36", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "67", y: "5", width: "28", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "46", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "77", y: "45", width: "8", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  whiteboard: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C8C8C8", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#FFFFFF", stroke: "#D8D8D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "90", width: "100", height: "10", fill: "#A0A0A0" })
  ] }),
  "server-rack": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "dining-table-4": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "14", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "86", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "14", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "86", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "dining-table-6": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#C04000", stroke: "#A03500", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "14", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "10", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "86", r: "5", fill: "#903000" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "90", cy: "86", r: "5", fill: "#903000" })
  ] }),
  "chair-dining": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "0", width: "84", height: "50", fill: "#B8936A", stroke: "#A88B6A", strokeWidth: "1", rx: "6" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "47", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "64", y: "8", width: "5", height: "36", fill: "#A88B6A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "45", width: "100", height: "55", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "52", width: "84", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "4" })
  ] }),
  "dining-table-8": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "dining-table-round": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C04000", stroke: "#A03500", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "#903000" })
  ] }),
  "bar-table": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "20", width: "30", height: "60", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "25", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  "bar-stool": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "25", r: "25", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "45", y: "45", width: "10", height: "35", fill: "#3C3C3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "90", r: "20", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" })
  ] }),
  sideboard: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "5", width: "42", height: "90", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "45", width: "12", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "dining-bench": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "15", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "15", cy: "85", r: "4", fill: "#B8936A" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "85", cy: "85", r: "4", fill: "#B8936A" })
  ] }),
  "china-cabinet": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "45", fill: "#A8C8D8", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "20", x2: "95", y2: "20", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "35", x2: "95", y2: "35", stroke: "#98B8C8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "90", height: "40", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "70", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "kitchen-island": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "15", fill: "#6E6E6E", stroke: "#5E5E5E", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "53", y: "25", width: "42", height: "70", fill: "#D8D0C8", stroke: "#C8C0B8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "68", y: "55", width: "12", height: "8", fill: "#A0A0A0", rx: "2" })
  ] }),
  "breakfast-bar": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#4A3329", stroke: "#3A2319", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "5", width: "25", height: "10", fill: "#6C5043" }),
    /* @__PURE__ */ r.jsx("rect", { x: "65", y: "5", width: "25", height: "10", fill: "#6C5043" })
  ] }),
  // ========== RUGS ==========
  "rug-small-round": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#D9C8B0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#E5D6C0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#CDB8A0" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#B8A890", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "15", fill: "none", stroke: "#B8A890", strokeWidth: "0.5" })
  ] }),
  "rug-medium-round": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "#C85A3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "40", fill: "#F4E8D8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "25", fill: "#A84832" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "20", fill: "none", stroke: "#8B3A26", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "50", r: "30", fill: "none", stroke: "#A84832", strokeWidth: "0.5" })
  ] }),
  "rug-small-rect": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#6B8CA8", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#7B9CB8", stroke: "#5B7C98", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "15", width: "70", height: "70", fill: "#8BACBE" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "10", x2: "90", y2: "10", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "90", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "10", x2: "10", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" }),
    /* @__PURE__ */ r.jsx("line", { x1: "90", y1: "10", x2: "90", y2: "90", stroke: "#5B7C98", strokeWidth: "0.5" })
  ] }),
  "rug-medium-rect": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B3A3A", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "4", y: "4", width: "92", height: "92", fill: "#D4A574", stroke: "#C09050", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "12", y: "12", width: "76", height: "76", fill: "#A84848" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "50", rx: "20", ry: "15", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "80", r: "3", fill: "#D4A574" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "80", r: "3", fill: "#D4A574" })
  ] }),
  "rug-large-rect": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#2C3E50", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "3", y: "3", width: "94", height: "94", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "10", width: "80", height: "80", fill: "#5A7FB5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "30", width: "40", height: "40", fill: "#3D5A87", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "35", width: "30", height: "30", fill: "#7A9BC8", opacity: "0.5" }),
    /* @__PURE__ */ r.jsx("rect", { x: "8", y: "8", width: "84", height: "84", fill: "none", stroke: "#7A9BC8", strokeWidth: "0.5" })
  ] }),
  "rug-runner": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  bathtub: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "10" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "15", width: "90", height: "70", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1", rx: "8" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "85", cy: "25", rx: "8", ry: "8", fill: "#C0C0C0" })
  ] }),
  "shower-enclosure": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "50", height: "100", fill: "#B8D8E8", stroke: "#A0C0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "20", r: "12", fill: "#C0C0C0", stroke: "#A0A0A0", strokeWidth: "1" })
  ] }),
  "shower-walk-in": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E0E0E0", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "20", r: "10", fill: "#C0C0C0" }),
    /* @__PURE__ */ r.jsx("rect", { x: "75", y: "25", width: "3", height: "40", fill: "#A0A0A0" })
  ] }),
  toilet: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "0", width: "60", height: "40", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2", rx: "5" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "70", rx: "35", ry: "28", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "70", rx: "25", ry: "18", fill: "#E8F4F8", stroke: "#D0E8F0", strokeWidth: "1" })
  ] }),
  "sink-bathroom": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "35", ry: "25", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "40", rx: "25", ry: "15", fill: "#E8F4F8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "45", r: "5", fill: "#C0C0C0" }),
    /* @__PURE__ */ r.jsx("rect", { x: "45", y: "10", width: "10", height: "15", fill: "#C0C0C0", rx: "2" })
  ] }),
  "double-vanity": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "25", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "75", cy: "35", rx: "18", ry: "15", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "55", y: "55", width: "40", height: "40", fill: "#E8E0D8", stroke: "#D0C8C0", strokeWidth: "1" })
  ] }),
  // ========== UTILITY / HALLWAY ==========
  "shoe-rack": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "25", x2: "100", y2: "25", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "50", x2: "100", y2: "50", stroke: "#B8936A", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "0", y1: "75", x2: "100", y2: "75", stroke: "#B8936A", strokeWidth: "2" })
  ] }),
  "coat-rack": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "hallway-console": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "40", width: "90", height: "55", fill: "#6C5043", stroke: "#5C4033", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "42", y: "65", width: "16", height: "10", fill: "#8B6F5C", rx: "2" })
  ] }),
  "umbrella-stand": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "85", rx: "30", ry: "12", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "30", y: "20", width: "40", height: "65", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1", rx: "5" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "20", rx: "20", ry: "8", fill: "#5C5C5C", stroke: "#4C4C4C", strokeWidth: "1" })
  ] }),
  "storage-bench": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#D4A574", stroke: "#B8936A", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "40", fill: "#E8D5C4", stroke: "#D4A574", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "50", width: "90", height: "45", fill: "#C4A064", stroke: "#B8936A", strokeWidth: "1" })
  ] }),
  // ========== APPLIANCES / MISC ==========
  "washing-machine": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#E8F4F8", stroke: "#A0C0D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "20", fill: "#B8D8E8" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#4A90D9" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  dryer: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#FFFFFF", stroke: "#E0E0E0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "20", fill: "#E8E8E8", stroke: "#D0D0D0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "30", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "50", cy: "60", r: "22", fill: "#3C3C3C" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "20", cy: "15", r: "5", fill: "#FF6B35" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "80", cy: "15", r: "5", fill: "#C0C0C0" })
  ] }),
  refrigerator: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#E8E8E8", stroke: "#C0C0C0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "35", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "45", width: "90", height: "50", fill: "#D8D8D8", stroke: "#C0C0C0", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "80", y: "15", width: "8", height: "15", fill: "#A0A0A0", rx: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "80", y: "60", width: "8", height: "25", fill: "#A0A0A0", rx: "2" })
  ] }),
  "exercise-bike": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("circle", { cx: "25", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("circle", { cx: "75", cy: "75", r: "18", fill: "none", stroke: "#2C2C2C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "75", x2: "50", y2: "45", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "45", x2: "75", y2: "75", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "45", x2: "50", y2: "20", stroke: "#3C3C3C", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "40", y: "15", width: "20", height: "10", fill: "#FF4444", rx: "3" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "45", rx: "8", ry: "5", fill: "#4C4C4C" })
  ] }),
  treadmill: ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "60", width: "90", height: "35", fill: "#2C2C2C", stroke: "#1C1C1C", strokeWidth: "1", rx: "3" }),
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "65", width: "80", height: "25", fill: "#4C4C4C", stroke: "#3C3C3C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "70", y: "10", width: "20", height: "50", fill: "#3C3C3C", stroke: "#2C2C2C", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "75", y: "15", width: "10", height: "20", fill: "#1C1C1C" }),
    /* @__PURE__ */ r.jsx("line", { x1: "5", y1: "60", x2: "70", y2: "30", stroke: "#3C3C3C", strokeWidth: "3" })
  ] }),
  "piano-upright": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "piano-grand": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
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
  "chest-storage": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "5", y: "5", width: "90", height: "90", fill: "#A06A3B", stroke: "#8B5A2B", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "35", y: "45", width: "30", height: "10", fill: "#6B4A1B", rx: "3" }),
    /* @__PURE__ */ r.jsx("line", { x1: "50", y1: "5", x2: "50", y2: "95", stroke: "#8B5A2B", strokeWidth: "2" })
  ] }),
  "floor-mirror": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "10", y: "0", width: "80", height: "100", fill: "#5C4033", stroke: "#4A3329", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("rect", { x: "15", y: "5", width: "70", height: "90", fill: "#B8D4E8", stroke: "#A0C0D8", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("rect", { x: "20", y: "10", width: "60", height: "80", fill: "#D0E8F8" })
  ] }),
  "pet-bed-small": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "45", ry: "35", fill: "#8B5A2B", stroke: "#6B4A1B", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "35", ry: "25", fill: "#C8A882", stroke: "#A88B6A", strokeWidth: "1" })
  ] }),
  "pet-bed-large": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "48", ry: "40", fill: "#4A6FA5", stroke: "#3D5A87", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "55", rx: "38", ry: "30", fill: "#5A7FB5", stroke: "#4A6FA5", strokeWidth: "1" }),
    /* @__PURE__ */ r.jsx("ellipse", { cx: "50", cy: "45", rx: "25", ry: "15", fill: "#7A9BC8" })
  ] }),
  "baby-gate": ({ className: i, style: s }) => /* @__PURE__ */ r.jsxs("svg", { viewBox: "0 0 100 100", className: i, style: s, xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "0", width: "100", height: "100", fill: "#F5F0E8", stroke: "#E0D8D0", strokeWidth: "2" }),
    /* @__PURE__ */ r.jsx("line", { x1: "10", y1: "0", x2: "10", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "25", y1: "0", x2: "25", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "40", y1: "0", x2: "40", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "55", y1: "0", x2: "55", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "70", y1: "0", x2: "70", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("line", { x1: "85", y1: "0", x2: "85", y2: "100", stroke: "#E0D8D0", strokeWidth: "4" }),
    /* @__PURE__ */ r.jsx("rect", { x: "0", y: "45", width: "100", height: "10", fill: "#D0C8C0" })
  ] })
}, b0 = (i) => {
  var a;
  const s = (a = ca[i]) == null ? void 0 : a.call(ca, {});
  return (s == null ? void 0 : s.props.children) ?? /* @__PURE__ */ r.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, P0 = [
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
], Gp = new Map(P0.map((i) => [i.id, i.color])), Jp = (i) => Gp.get(i) ?? null, Rr = 90, fn = (i, s = !0) => i.map((a, c) => `${c === 0 ? "M" : "L"}${a.x} ${a.y}`).join("") + (s ? "Z" : ""), hs = ({ at: i, px: s, size: a = 12, className: c = "", children: d }) => /* @__PURE__ */ r.jsx("text", { x: i.x, y: i.y, fontSize: a * s, strokeWidth: 3 * s, className: `label ${c}`, children: d }), qp = q.memo(({ room: i, selected: s, active: a, live: c }) => {
  const d = (Vr(i.id) ?? 0) > 0 && c, f = Jp(i.material);
  return /* @__PURE__ */ r.jsxs("g", { "data-hit": a ? "room" : void 0, "data-id": i.id, className: a ? "hit" : "quiet", children: [
    /* @__PURE__ */ r.jsx("path", { d: fn(i.points), className: "room" }),
    f && /* @__PURE__ */ r.jsx("path", { d: fn(i.points), fill: f, opacity: 0.3 }),
    d && /* @__PURE__ */ r.jsx("path", { d: fn(i.points), className: "room-occupied" }),
    s && /* @__PURE__ */ r.jsx("path", { d: fn(i.points), className: "room-selected" })
  ] });
}), ex = ({ floor: i, selected: s, active: a, live: c }) => /* @__PURE__ */ r.jsx("g", { children: i.rooms.map((d) => /* @__PURE__ */ r.jsx(qp, { room: d, selected: d.id === s, active: a, live: c }, d.id)) }), tx = ({ room: i, index: s, px: a, selected: c, active: d }) => {
  const f = i.doors[s], { a: p, b: y } = cr(i, f.segment), g = Math.atan2(y.y - p.y, y.x - p.x) * 180 / Math.PI, F = p.x + (y.x - p.x) * f.position, A = p.y + (y.y - p.y) * f.position, S = f.width / 2, E = pn(i.points) > 0 ? 1 : -1, ie = f.swing === "in" ? E : -E, T = (D, I, ge) => /* @__PURE__ */ r.jsx(
    "path",
    {
      d: `M${D} ${ie * I}L${D} 0M${D} ${ie * I}A${I} ${I} 0 0 ${D * ie < 0 ? 0 : 1} ${D < 0 ? D + I : D - I} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * a
    },
    ge
  );
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${F} ${A}) rotate(${g})`, "data-hit": d ? "door" : void 0, "data-id": f.id, className: `${d ? "hit" : "quiet"} ${c ? "selected" : ""}`, children: [
    /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Rr / 2 - 2, width: f.width, height: Rr + 4, className: "door-gap" }),
    f.style === "single" && T(f.hinge === "left" ? -S : S, f.width, "leaf"),
    f.style === "double" && [T(-S, S, "l"), T(S, S, "r")],
    f.style === "sliding" && /* @__PURE__ */ r.jsx("path", { d: `M${f.hinge === "left" ? -S : 0} ${E * 20}h${S}`, className: "door-leaf", strokeWidth: 4 * a }),
    d && /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Math.max(150, 12 * a), width: f.width, height: 2 * Math.max(150, 12 * a), fill: "transparent" }),
    c && /* @__PURE__ */ r.jsx("rect", { x: -S, y: -Rr, width: f.width, height: Rr * 2, className: "outline", strokeWidth: 2 * a })
  ] });
}, nx = q.memo(({ floor: i, px: s, selected: a, active: c }) => /* @__PURE__ */ r.jsxs("g", { children: [
  i.rooms.map((d) => /* @__PURE__ */ r.jsx("path", { d: fn(d.points), className: "wall", strokeWidth: Math.max(Rr, 2 * s) }, d.id)),
  i.rooms.flatMap(
    (d) => d.doors.map((f, p) => /* @__PURE__ */ r.jsx(tx, { room: d, index: p, px: s, selected: f.id === a, active: c }, f.id))
  ),
  i.rooms.map((d) => {
    const f = ur(d.points);
    return (f.maxX - f.minX) / s < 60 ? null : /* @__PURE__ */ r.jsx(hs, { at: { x: d0(d.points).x, y: f.minY + 18 * s + Rr / 2 }, px: s, size: 12, className: "room-name", children: d.name }, d.id);
  })
] })), rx = q.memo(({ floor: i, px: s, selected: a, active: c }) => /* @__PURE__ */ r.jsx("g", { opacity: c ? 1 : 0.55, children: i.furniture.map((d) => /* @__PURE__ */ r.jsxs(
  "g",
  {
    transform: `translate(${d.x} ${d.y}) rotate(${d.rotation})`,
    "data-hit": c ? "furniture" : void 0,
    "data-id": d.id,
    className: c ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ r.jsx("g", { transform: `scale(${(d.mirrored ? -1 : 1) * (d.width / 100)} ${d.depth / 100}) translate(-50 -50)`, children: b0(d.typeId) }),
      d.id === a && /* @__PURE__ */ r.jsx("rect", { x: -d.width / 2, y: -d.depth / 2, width: d.width, height: d.depth, className: "outline", strokeWidth: 2 * s })
    ]
  },
  d.id
)) })), lx = q.memo(({ zone: i, px: s, selected: a, active: c, labels: d }) => {
  const f = (Vr(i.id) ?? 0) > 0, p = ur(i.points), y = (p.maxX - p.minX) / s;
  return /* @__PURE__ */ r.jsxs(
    "g",
    {
      "data-hit": c ? "zone" : void 0,
      "data-id": i.id,
      className: `zone zone-${i.type} ${f ? "occupied" : ""} ${a ? "selected" : ""} ${c ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ r.jsx("path", { d: fn(i.points), className: "zone-fill", strokeWidth: (a || f ? 2.5 : 1.5) * s }),
        i.type === "exclusion" && /* @__PURE__ */ r.jsx("path", { d: fn(i.points), fill: "url(#hatch)" }),
        d && y > 34 && /* @__PURE__ */ r.jsx(hs, { at: d0(i.points), px: s, size: 12, className: "zone-name", children: i.name.length * 7 > y ? `${i.name.slice(0, Math.max(2, Math.floor(y / 7) - 1))}…` : i.name })
      ]
    }
  );
}), Jd = ({ floor: i, px: s, selected: a, active: c, labels: d }) => {
  const f = [...i.zones].sort(
    (p, y) => +(p.id === a) - +(y.id === a) || Math.abs(pn(y.points)) - Math.abs(pn(p.points))
  );
  return /* @__PURE__ */ r.jsx("g", { children: f.map((p) => /* @__PURE__ */ r.jsx(
    lx,
    {
      zone: p,
      px: s,
      selected: p.id === a,
      active: c,
      labels: d
    },
    p.id
  )) });
}, ix = ({ sensor: i, px: s, strong: a }) => {
  const c = _a(i.id), d = he.use((g) => c ? S0(g.states, c) : 6e3), f = ((c == null ? void 0 : c.fovDeg) ?? 120) / 2 * Math.PI / 180, p = Math.sin(f) * d, y = Math.cos(f) * d;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${i.x} ${i.y}) rotate(${i.rotation})`, className: `coverage quiet ${a ? "strong" : ""}`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 0L${p} ${y}A${d} ${d} 0 0 1 ${-p} ${y}Z`, strokeWidth: s }),
    a && /* @__PURE__ */ r.jsx("path", { d: `M0 0V${d}`, strokeWidth: s, strokeDasharray: `${6 * s} ${4 * s}`, fill: "none" })
  ] });
}, qd = ({ floor: i, px: s, selected: a, active: c, coverage: d, part: f }) => {
  const p = oe.use((g) => g.plan), y = he.use((g) => g.sensors);
  return /* @__PURE__ */ r.jsx("g", { children: i.sensors.map((g) => {
    var ie;
    const F = g.id === a, A = fs(p, g.id);
    if (f === "coverage")
      return d || F ? /* @__PURE__ */ r.jsx("g", { style: { color: A }, children: /* @__PURE__ */ r.jsx(ix, { sensor: g, px: s, strong: F }) }, g.id) : null;
    const S = c0(g.rotation), E = (ie = y == null ? void 0 : y.find((T) => T.id === g.id)) == null ? void 0 : ie.name;
    return /* @__PURE__ */ r.jsxs("g", { style: { color: A }, "data-hit": c ? "sensor" : void 0, "data-id": g.id, className: `sensor ${c ? "hit" : "quiet"} ${F ? "selected" : ""}`, children: [
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 16 * s, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("path", { d: `M${g.x} ${g.y}l${S.x * 14 * s} ${S.y * 14 * s}`, strokeWidth: 4 * s, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 7 * s, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * s }),
      F && E && /* @__PURE__ */ r.jsx(hs, { at: { x: g.x - S.x * 26 * s, y: g.y - S.y * 22 * s }, px: s, children: E })
    ] }, g.id);
  }) });
}, sx = 5 * 6e4, ox = ({ floor: i, px: s }) => {
  const a = oe.use((T) => T.plan), c = he.use((T) => T), d = Re.use((T) => T.states), f = Re.use((T) => T.at), p = $.use((T) => T.trails), y = $.use((T) => T.raw), g = $.use((T) => T.mode) === "live" && d === null, F = q.useRef(/* @__PURE__ */ new Map()), A = d ? i.sensors.flatMap((T) => {
    var ge;
    const D = (ge = c.sensors) == null ? void 0 : ge.find((ue) => ue.id === T.id), I = D ? va(d, D) ?? va(c.states, D) : null;
    return D && I !== null ? A0(T, D, I, (ue) => d[ue]) : [];
  }) : g && !y ? [] : ba(i.sensors, c), S = g ? zp(c, i.id).map((T) => ({ key: T.id, at: { x: T.x, y: T.y }, sensorId: null })) : A;
  q.useEffect(() => F.current.clear(), [p, i.id, d === null, g]);
  const E = f ?? Date.now();
  if (p)
    for (const T of S) {
      const D = F.current.get(T.key) ?? [], I = D.at(-1);
      if (!I || ht(I.p, T.at) > 60) {
        const ge = I && E - I.time < 1500 && ht(I.p, T.at) < 1500;
        D.push({ p: T.at, time: E, from: ge ? I.from : E });
      } else I.time = E;
      F.current.set(T.key, D.filter((ge) => E - ge.time < sx && ge.time <= E));
    }
  const ie = (T) => T ? fs(a, T) : "var(--accent)";
  return /* @__PURE__ */ r.jsxs("g", { className: "quiet", children: [
    p && [...F.current].map(([T, D]) => /* @__PURE__ */ r.jsx(
      "path",
      {
        d: D.map(({ p: I, from: ge }, ue) => {
          var Ne;
          return `${((Ne = D[ue - 1]) == null ? void 0 : Ne.from) === ge ? "L" : "M"}${I.x} ${I.y}`;
        }).join(""),
        className: "trail",
        style: { color: ie(g ? null : T.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * s
      },
      T
    )),
    g && A.map((T) => /* @__PURE__ */ r.jsx("circle", { cx: T.at.x, cy: T.at.y, r: 5 * s, fill: ie(T.sensorId), opacity: 0.7 }, T.key)),
    S.map((T) => /* @__PURE__ */ r.jsxs("g", { className: "person", style: { color: ie(T.sensorId), transform: `translate(${T.at.x}px, ${T.at.y}px)` }, children: [
      /* @__PURE__ */ r.jsx("circle", { r: 17 * s, className: "person-halo" }),
      /* @__PURE__ */ r.jsx("circle", { r: 9 * s, className: "person-dot", strokeWidth: 2.5 * s })
    ] }, T.key))
  ] });
}, da = 4e-3, e0 = 1.5, t0 = 50, ax = 10, ja = 40, Ml = { x: null, y: null }, z0 = window.matchMedia("(pointer: coarse)").matches, or = z0 ? 22 : 12, ux = z0 ? 10 : 4, cx = () => {
  var i;
  return $.get().dialog !== null || ((i = document.activeElement) == null ? void 0 : i.closest("input, select")) != null;
}, R0 = (i) => {
  const s = Ta.find((a) => a.id === i);
  return { width: (s == null ? void 0 : s.defaultWidth) ?? 600, depth: (s == null ? void 0 : s.defaultDepth) ?? 600 };
}, dx = () => {
  const i = N0(), { mode: s, selection: a, corner: c, tool: d, draft: f, coverage: p, furniture: y, fit: g } = $.use((z) => z), F = q.useRef(null), [A, S] = q.useState({ width: 0, height: 0 }), [E, ie] = q.useState({ x: 0, y: 0, scale: 0.08 }), [T, D] = q.useState(null), [I, ge] = q.useState(null), [ue, Ne] = q.useState(Ml), Be = q.useRef(E);
  Be.current = E;
  const O = q.useRef(/* @__PURE__ */ new Map()), se = q.useRef(null), pe = q.useRef(!1), ne = 1 / E.scale;
  q.useEffect(() => {
    const z = new ResizeObserver(([B]) => S({ width: B.contentRect.width, height: B.contentRect.height }));
    return z.observe(F.current), () => z.disconnect();
  }, []);
  const Ge = q.useRef(!1), Je = q.useRef({ request: "", size: A });
  q.useEffect(() => {
    if (!i || A.width === 0) return;
    const z = `${i.id}/${g}`, B = Je.current;
    if (B.request === z && (B.size === A || Ge.current)) return;
    Je.current = { request: z, size: A }, Ge.current = !1;
    const _ = [...i.rooms.flatMap((J) => J.points), ...i.zones.flatMap((J) => J.points), ...i.sensors], b = _.length > 0 ? ur(_) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, Z = Math.min(60, A.width * 0.08), le = Math.min(
      0.4,
      Math.max(da, Math.min((A.width - 2 * Z) / Math.max(1, b.maxX - b.minX), (A.height - 2 * Z) / Math.max(1, b.maxY - b.minY)))
    );
    ie({
      scale: le,
      x: A.width / 2 - (b.minX + b.maxX) / 2 * le,
      y: A.height / 2 - (b.minY + b.maxY) / 2 * le
    });
  }, [i, A, g]);
  const Oe = (z) => {
    const B = F.current.getBoundingClientRect();
    return { x: z.clientX - B.left, y: z.clientY - B.top };
  }, Ue = (z) => {
    const B = Be.current;
    return { x: (z.x - B.x) / B.scale, y: (z.y - B.y) / B.scale };
  }, Ye = q.useCallback((z, B) => {
    Ge.current = !0, ie((_) => {
      const b = Math.min(e0, Math.max(da, _.scale * B)), Z = b / _.scale;
      return { scale: b, x: z.x - (z.x - _.x) * Z, y: z.y - (z.y - _.y) * Z };
    });
  }, []);
  q.useEffect(() => {
    const z = F.current, B = (_) => {
      _.preventDefault(), Ye(Oe(_), Math.exp(-_.deltaY * (_.ctrlKey ? 0.01 : 15e-4)));
    };
    return z.addEventListener("wheel", B, { passive: !1 }), () => z.removeEventListener("wheel", B);
  }, [Ye]);
  const $e = (z, B, _) => {
    if (!$.get().snap || _.altKey)
      return Ne(Ml), { x: 0, y: 0 };
    const b = Zp(z, B, ax / Be.current.scale, t0);
    return Ne({ x: b.x, y: b.y }), b.delta;
  }, St = (z) => {
    const B = Bl(rs(), /* @__PURE__ */ new Set(), z === "zone"), _ = $.get().draft;
    return { xs: [...B.xs, ..._.map((b) => b.x)], ys: [...B.ys, ..._.map((b) => b.y)] };
  }, qe = (z, B, _) => {
    const b = Oe(z), Z = Ue(b);
    let le = !1;
    return {
      move: (J, V) => {
        var Q;
        !le && ht(Oe(V), b) < ux || (le || (Q = _.begin) == null || Q.call(_), le = !0, B(J, ir(J, Z), V));
      },
      end: (J) => {
        var V, Q;
        return le ? (V = _.done) == null ? void 0 : V.call(_, J) : (Q = _.click) == null ? void 0 : Q.call(_, J);
      },
      cancel: () => {
        var J;
        le && ((J = _.cancel) == null || J.call(_));
      }
    };
  }, ke = (z, B) => {
    const _ = Oe(z), b = Be.current;
    return qe(
      z,
      (Z, le, J) => {
        const V = Oe(J);
        Ge.current = !0, ie({ ...b, x: b.x + V.x - _.x, y: b.y + V.y - _.y });
      },
      { click: B }
    );
  }, L = (z, B, _, b) => qe(z, (Z, le, J) => Fp(B, (V) => _(V, le, Z, J)), {
    begin: Ap,
    click: b,
    done: () => Vd(!0),
    cancel: () => Vd(!1)
  }), re = (z, B, _, b, Z) => {
    const le = _.kind === "room", J = le ? B.rooms.find((ve) => ve.id === _.id) : B.zones.find((ve) => ve.id === _.id);
    if (!J) return null;
    const V = Bl(B, /* @__PURE__ */ new Set([_.id]), !le), Q = J.points, Ce = (ve) => {
      const fe = Q.filter((We, nt) => !ve.includes(nt));
      return { xs: [...V.xs, ...fe.map((We) => We.x)], ys: [...V.ys, ...fe.map((We) => We.y)] };
    }, De = (ve, fe) => le ? Fa(ve, _.id, (We) => Wa(We, fe)) : Rl(ve, _.id, { points: fe });
    if (b === "wall") {
      const ve = (Z + 1) % Q.length;
      return L(z, B.id, (fe, We, nt, at) => {
        const pt = Hd(Q, Z, We), At = $e([pt[Z]], Ce([Z, ve]), at);
        return De(fe, Hd(Q, Z, ze(We, At)));
      });
    }
    if (b === "middle" && Q.length >= lr)
      return Lt(`At most ${lr} corners.`, !0), null;
    const tt = b === "middle" ? Z + 1 : Z;
    return L(
      z,
      B.id,
      (ve, fe, We, nt) => {
        const at = ze(We, $e([We], Ce(b === "middle" ? [] : [Z]), nt));
        return De(ve, b === "middle" ? hp(Q, Z, at) : Q.map((pt, At) => At === tt ? at : pt));
      },
      () => $.set({ corner: b === "corner" && $.get().corner !== Z ? Z : null })
    );
  }, H = (z, B, _, b, Z) => {
    const le = () => mt(_, b), J = (a == null ? void 0 : a.id) === b && a.kind === _;
    if (_ === "room" || _ === "zone") {
      if (!J) return ke(z, le);
      const V = Bl(B, /* @__PURE__ */ new Set([b]), _ === "zone");
      if (_ === "zone") {
        const fe = B.zones.find((We) => We.id === b).points;
        return L(z, B.id, (We, nt, at, pt) => {
          const At = fe.map((en) => ze(en, nt)), In = $e(At, V, pt);
          return Rl(We, b, { points: At.map((en) => ze(en, In)) });
        });
      }
      const Q = B.rooms.find((fe) => fe.id === b), Ce = Na(B, Q), De = Xd(B, (fe) => fe !== b), tt = { xs: [...V.xs, ...De.map((fe) => fe.x)], ys: [...V.ys, ...De.map((fe) => fe.y)] }, ve = [...Q.points, ...Xd(B, (fe) => fe === b)];
      return L(z, B.id, (fe, We, nt, at) => {
        const pt = $e(ve.map((At) => ze(At, We)), tt, at);
        return y0(fe, b, Ce, ze(We, pt));
      });
    }
    if (_ === "door") {
      const V = B.rooms.flatMap((Q) => Q.doors).find((Q) => Q.id === b);
      return L(z, B.id, (Q, Ce, De) => p0(Q, V, De, 1 / 0) ?? Q, le);
    }
    if (_ === "sensor") {
      const V = B.sensors.find((Q) => Q.id === b);
      return Z === "turn" ? L(z, B.id, (Q, Ce, De, tt) => {
        const ve = ir(De, V);
        let fe = Math.atan2(-ve.x, ve.y) * 180 / Math.PI;
        return $.get().snap && !tt.altKey && (fe = Math.round(fe / 5) * 5), Pl(Q, b, { rotation: Lr(Math.round(fe * 10) / 10) });
      }) : L(
        z,
        B.id,
        (Q, Ce, De, tt) => {
          const ve = ze(V, Ce), fe = $e([ve], Bl(B, /* @__PURE__ */ new Set(), !1), tt);
          return Pl(Q, b, ze(ve, fe));
        },
        le
      );
    }
    if (_ === "furniture") {
      const V = B.furniture.find((Q) => Q.id === b);
      if (Z === "turn")
        return L(z, B.id, (Q, Ce, De, tt) => {
          const ve = ir(De, V);
          let fe = Math.atan2(ve.x, -ve.y) * 180 / Math.PI;
          return $.get().snap && !tt.altKey && (fe = Math.round(fe / 15) * 15), zl(Q, b, { rotation: Lr(Math.round(fe)) });
        });
      if (Z === "size") {
        const [Q, Ce] = [Number(z.target instanceof Element && z.target.getAttribute("data-sx")), Number(z.target instanceof Element && z.target.getAttribute("data-sy"))], De = ze(V, sr({ x: -Q * V.width / 2, y: -Ce * V.depth / 2 }, V.rotation));
        return L(z, B.id, (tt, ve, fe) => {
          const We = sr(ir(fe, De), -V.rotation), nt = $.get().snap ? t0 : 10, at = Math.max(100, Math.round(We.x * Q / nt) * nt), pt = Math.max(100, Math.round(We.y * Ce / nt) * nt), At = ze(De, sr({ x: Q * at / 2, y: Ce * pt / 2 }, V.rotation));
          return zl(tt, b, { ...At, width: at, depth: pt });
        });
      }
      return L(
        z,
        B.id,
        (Q, Ce, De, tt) => {
          const ve = ze(V, Ce), fe = Math.abs(V.rotation % 180) === 90, [We, nt] = fe ? [V.depth, V.width] : [V.width, V.depth], at = [{ x: ve.x - We / 2, y: ve.y - nt / 2 }, { x: ve.x + We / 2, y: ve.y + nt / 2 }];
          return zl(Q, b, ze(ve, $e(at, Bl(B, /* @__PURE__ */ new Set(), !1), tt)));
        },
        le
      );
    }
    return null;
  }, w = (z, B, _) => {
    const b = ja / Be.current.scale;
    switch (_.kind) {
      case "draw": {
        const Z = _.what, le = (V) => Z === "room" ? B0(B, V) : M0(B, Z, V), J = St(Z === "room" ? "room" : "zone");
        if (_.shape === "box") {
          const V = Ue(Oe(z)), Q = ze(V, $e([V], J, z));
          let Ce = Q;
          return qe(
            z,
            (De, tt, ve) => {
              Ce = ze(De, $e([De], J, ve)), ge({ a: Q, b: Ce });
            },
            {
              done: () => {
                ge(null), Math.min(Math.abs(Ce.x - Q.x), Math.abs(Ce.y - Q.y)) >= 100 && le(x0(Q, Ce));
              },
              cancel: () => ge(null),
              click: () => Lt("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return ke(z, (V) => {
          const Q = $.get().draft;
          if (Q.length >= 3 && ht(V, Q[0]) * Be.current.scale < or) return le(Q);
          if (Q.length >= lr) return Lt(`At most ${lr} corners.`, !0);
          $.set({ draft: [...Q, ze(V, $e([V], J, z))] });
        });
      }
      case "door":
        return ke(z, (Z) => {
          Qp(B, Z, b) || Lt("Click on a wall to put a door there.");
        });
      case "furniture":
        return ke(z, (Z) => Vp(B, _.typeId, R0(_.typeId), Z));
      case "sensor":
        return ke(z, (Z) => Hp(B, _.sensorId, Z, b));
      case "align":
        return ke(z, (Z) => W(B, _.sensorId, Z));
      default:
        return ke(z, Tr);
    }
  }, W = (z, B, _) => {
    const b = z.sensors.find((V) => V.id === B), Z = b ? ba([b], he.get()) : [];
    if (!b || Z.length !== 1) {
      Lt(Z.length === 0 ? "The sensor does not see anyone right now. Move a little and click again." : "The sensor sees more than one person, so it is unclear which one is you.", !0);
      return;
    }
    const le = (V) => Math.atan2(V.y - b.y, V.x - b.x) * 180 / Math.PI, J = Math.round(Lr(b.rotation + le(_) - le(Z[0].at)) * 10) / 10;
    Qe(z.id, (V) => Pl(V, B, { rotation: J })), mt("sensor", B), Lt(`Turned the sensor to ${J}°. Walk around to check it.`);
  }, ce = () => {
    const [z, B] = [...O.current.values()], _ = Be.current, b = { x: (z.x + B.x) / 2, y: (z.y + B.y) / 2 }, Z = Math.max(1, ht(z, B));
    return {
      move: () => {
        const [le, J] = [...O.current.values()];
        if (!le || !J) return;
        const V = Math.min(e0, Math.max(da, _.scale * ht(le, J) / Z)), Q = V / _.scale;
        Ge.current = !0, ie({ scale: V, x: (le.x + J.x) / 2 - (b.x - _.x) * Q, y: (le.y + J.y) / 2 - (b.y - _.y) * Q });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, de = (z) => {
    var Q, Ce;
    const B = z.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const _ = rs();
    if (!_ || B.button > 1) return;
    try {
      F.current.setPointerCapture(B.pointerId);
    } catch {
    }
    if (O.current.set(B.pointerId, Oe(B)), O.current.size > 1) {
      (Q = se.current) == null || Q.cancel(), se.current = O.current.size === 2 ? ce() : null;
      return;
    }
    if ((Ce = se.current) == null || Ce.cancel(), B.button === 1 || pe.current) {
      se.current = ke(B);
      return;
    }
    const { tool: b, selection: Z } = $.get();
    if (b.kind !== "select") {
      se.current = w(B, _, b);
      return;
    }
    const le = B.target.closest("[data-hit]"), J = le == null ? void 0 : le.getAttribute("data-hit"), V = le == null ? void 0 : le.getAttribute("data-id");
    if (J === "outline" && Z)
      se.current = re(B, _, Z, le.getAttribute("data-part"), Number(le.getAttribute("data-i")));
    else if (J && V) {
      const De = $.get().mode !== "live" && !($.get().mode === "zones" && J === "sensor");
      se.current = De ? H(B, _, J, V, le.getAttribute("data-part") ?? void 0) : ke(B, () => mt(J, V));
    } else
      se.current = ke(B, Tr);
  }, we = (z) => {
    var Z;
    const B = z.nativeEvent, _ = Ue(Oe(B));
    if (O.current.has(B.pointerId) && B.pointerType === "mouse" && B.buttons === 0) return me(z, !1);
    if (O.current.has(B.pointerId)) {
      O.current.set(B.pointerId, Oe(B)), (Z = se.current) == null || Z.move(_, B);
      return;
    }
    const b = $.get().tool;
    b.kind === "draw" ? D(ze(_, $e([_], St(b.what === "room" ? "room" : "zone"), B))) : b.kind !== "select" && D(_);
  }, me = (z, B) => {
    const _ = z.nativeEvent;
    if (!O.current.delete(_.pointerId)) return;
    const b = se.current;
    se.current = null, B ? b == null || b.cancel() : b == null || b.end(Ue(Oe(_))), Ne(Ml);
  };
  if (q.useEffect(() => {
    d.kind === "select" && (D(null), Ne(Ml));
  }, [d]), q.useEffect(() => {
    const z = (_) => {
      var V;
      if (cx()) return;
      const b = $.get(), Z = rs(), le = _.metaKey || _.ctrlKey, J = _.key.toLowerCase();
      if (J === " ") {
        pe.current = !0, document.activeElement === document.body && _.preventDefault();
        return;
      }
      if (le && (J === "z" || J === "y") && b.mode === "live")
        _.preventDefault();
      else if (le && J === "z")
        _.preventDefault(), _.shiftKey ? ma() : C0();
      else if (le && J === "y")
        _.preventDefault(), ma();
      else if (le && J === "d")
        _.preventDefault(), Z && b.mode === "layout" && ((V = b.selection) == null ? void 0 : V.kind) === "furniture" && _0(Z, b.selection.id);
      else {
        if (le)
          return;
        if (J === "escape")
          se.current ? (se.current.cancel(), se.current = null, Ne(Ml)) : b.tool.kind !== "select" ? Ra() : Tr();
        else if (J === "enter" && b.tool.kind === "draw") Ca();
        else if ((J === "backspace" || J === "delete") && b.draft.length > 0) $.set({ draft: b.draft.slice(0, -1) });
        else if (J === "backspace" || J === "delete")
          Z && b.selection && $a(Z, b.selection);
        else if (J.startsWith("arrow") && Z && b.selection) {
          const Q = _.shiftKey ? 100 : 10, Ce = { arrowleft: { x: -Q, y: 0 }, arrowright: { x: Q, y: 0 }, arrowup: { x: 0, y: -Q }, arrowdown: { x: 0, y: Q } }[J];
          Ce && fx(Z, b.selection, Ce) && _.preventDefault();
        }
      }
    }, B = (_) => {
      _.key === " " && (pe.current = !1);
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", B), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", B);
    };
  }, []), !i) return /* @__PURE__ */ r.jsx("svg", { ref: F, className: "canvas" });
  const Ae = (a == null ? void 0 : a.kind) === "room" && s === "layout" ? i.rooms.find((z) => z.id === a.id) : (a == null ? void 0 : a.kind) === "zone" && s === "zones" ? i.zones.find((z) => z.id === a.id) : void 0, ye = (z) => (a == null ? void 0 : a.kind) === z ? a.id : null, je = d.kind === "select", et = 1e3;
  return /* @__PURE__ */ r.jsxs(
    "svg",
    {
      ref: F,
      className: `canvas ${je ? "" : "drawing"}`,
      onPointerDown: de,
      onPointerMove: we,
      onPointerUp: (z) => me(z, !1),
      onPointerCancel: (z) => me(z, !0),
      onPointerLeave: () => O.current.size === 0 && D(null),
      onDoubleClick: () => d.kind === "draw" && Ca(),
      role: "application",
      "aria-label": `Floor plan of ${i.name}`,
      children: [
        /* @__PURE__ */ r.jsxs("defs", { children: [
          /* @__PURE__ */ r.jsx("pattern", { id: "grid", width: et, height: et, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ r.jsx("path", { d: `M${et} 0H0V${et}`, className: "grid-line", strokeWidth: ne }) }),
          /* @__PURE__ */ r.jsx("pattern", { id: "hatch", width: 9 * ne, height: 9 * ne, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ r.jsx("path", { d: `M0 0V${9 * ne}`, stroke: "currentColor", strokeWidth: 2.5 * ne, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ r.jsxs("g", { transform: `translate(${E.x} ${E.y}) scale(${E.scale})`, children: [
          E.scale > 0.012 && /* @__PURE__ */ r.jsx("rect", { x: -E.x * ne, y: -E.y * ne, width: A.width * ne, height: A.height * ne, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ r.jsx(ex, { floor: i, px: ne, selected: ye("room"), active: je && s === "layout", live: s === "live" }),
          /* @__PURE__ */ r.jsx(qd, { part: "coverage", floor: i, px: ne, selected: ye("sensor"), active: !1, coverage: p }),
          y && /* @__PURE__ */ r.jsx(rx, { floor: i, px: ne, selected: ye("furniture"), active: je && s === "layout" }),
          s !== "layout" && /* @__PURE__ */ r.jsx(Jd, { floor: i, px: ne, selected: ye("zone"), active: je, labels: !0 }),
          /* @__PURE__ */ r.jsx(nx, { floor: i, px: ne, selected: ye("door"), active: je && s === "layout" }),
          s === "layout" && /* @__PURE__ */ r.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ r.jsx(Jd, { floor: i, px: ne, selected: null, active: !1, labels: !1 }) }),
          Ae && /* @__PURE__ */ r.jsx(px, { points: Ae.points, px: ne, walls: a.kind === "room", chosen: c }),
          /* @__PURE__ */ r.jsx(qd, { part: "icons", floor: i, px: ne, selected: ye("sensor"), active: je, coverage: p }),
          je && s === "layout" && (a == null ? void 0 : a.kind) === "furniture" && /* @__PURE__ */ r.jsx(xx, { floor: i, id: a.id, px: ne }),
          je && s === "layout" && (a == null ? void 0 : a.kind) === "sensor" && /* @__PURE__ */ r.jsx(gx, { floor: i, id: a.id, px: ne }),
          /* @__PURE__ */ r.jsx(ox, { floor: i, px: ne }),
          /* @__PURE__ */ r.jsx(mx, { tool: d, draft: f, hover: T, box: I, floor: i, px: ne }),
          ue.x !== null && /* @__PURE__ */ r.jsx("path", { d: `M${ue.x} ${-E.y * ne}v${A.height * ne}`, className: "guide", strokeWidth: ne }),
          ue.y !== null && /* @__PURE__ */ r.jsx("path", { d: `M${-E.x * ne} ${ue.y}h${A.width * ne}`, className: "guide", strokeWidth: ne })
        ] }),
        /* @__PURE__ */ r.jsx(yx, { scale: E.scale, height: A.height })
      ]
    }
  );
}, Ca = () => {
  const { tool: i, draft: s } = $.get(), a = rs(), c = s.filter((d, f) => f === 0 || ht(d, s[f - 1]) > 20);
  i.kind !== "draw" || !a || c.length < 3 || (i.what === "room" ? B0(a, c) : M0(a, i.what, c));
}, L0 = (i) => {
  const { selection: s, corner: a } = $.get();
  !s || a === null || (Qe(i.id, (c) => {
    if (s.kind === "room") return Fa(c, s.id, (f) => Wa(f, Ud(f.points, a)));
    const d = c.zones.find((f) => f.id === s.id);
    return d ? Rl(c, d.id, { points: Ud(d.points, a) }) : c;
  }), $.set({ corner: null }));
}, $a = (i, { kind: s, id: a }) => {
  const { mode: c, corner: d } = $.get();
  if (c === "layout" ? s !== "zone" : c === "zones" && s === "zone") {
    if (d !== null) return L0(i);
    Qe(i.id, (p) => {
      switch (s) {
        case "room":
          return { ...p, rooms: p.rooms.filter((y) => y.id !== a) };
        case "door":
          return { ...p, rooms: p.rooms.map((y) => ({ ...y, doors: y.doors.filter((g) => g.id !== a) })) };
        case "furniture":
          return { ...p, furniture: p.furniture.filter((y) => y.id !== a) };
        case "sensor":
          return { ...p, sensors: p.sensors.filter((y) => y.id !== a) };
        case "zone":
          return { ...p, zones: p.zones.filter((y) => y.id !== a) };
      }
    }), Tr();
  }
}, fx = (i, { kind: s, id: a }, c) => {
  const { mode: d } = $.get();
  if (d === "zones" && s === "zone")
    Qe(i.id, (f) => Rl(f, a, { points: f.zones.find((p) => p.id === a).points.map((p) => ze(p, c)) }));
  else if (d === "layout" && s === "furniture")
    Qe(i.id, (f) => zl(f, a, ze(f.furniture.find((p) => p.id === a), c)));
  else if (d === "layout" && s === "sensor")
    Qe(i.id, (f) => {
      const p = f.sensors.find((y) => y.id === a);
      return Pl(f, a, ze(p, c));
    });
  else if (d === "layout" && s === "room")
    Qe(i.id, (f) => y0(f, a, Na(f, f.rooms.find((p) => p.id === a)), c));
  else return !1;
  return !0;
}, hx = (i) => `${(i / 1e3).toFixed(2)} m`, Ea = ({ points: i, px: s, closed: a }) => /* @__PURE__ */ r.jsx(r.Fragment, { children: i.slice(0, a ? void 0 : -1).map((c, d) => {
  const f = i[(d + 1) % i.length], p = ht(c, f);
  return p / s < 44 ? null : /* @__PURE__ */ r.jsx(hs, { at: { x: (c.x + f.x) / 2, y: (c.y + f.y) / 2 - 10 * s }, px: s, size: 11, children: hx(p) }, d);
}) }), px = ({ points: i, px: s, walls: a, chosen: c }) => /* @__PURE__ */ r.jsxs("g", { className: "handles", children: [
  i.map((d, f) => {
    const p = i[(f + 1) % i.length];
    return /* @__PURE__ */ r.jsxs("g", { children: [
      /* @__PURE__ */ r.jsx("path", { d: `M${d.x} ${d.y}L${p.x} ${p.y}`, className: "edge-hit", strokeWidth: or * s, "data-hit": "outline", "data-part": "wall", "data-i": f }),
      ht(d, p) / s > 40 && /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": f, className: "handle middle", children: [
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: or * s, fill: "transparent" }),
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: 3.5 * s, strokeWidth: 1.5 * s })
      ] })
    ] }, f);
  }),
  i.map((d, f) => /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": f, className: `handle ${f === c ? "chosen" : ""}`, children: [
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: or * s, fill: "transparent" }),
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: 5.5 * s, strokeWidth: 2 * s })
  ] }, f)),
  a && /* @__PURE__ */ r.jsx(Ea, { points: i, px: s, closed: !0 })
] }), xx = ({ floor: i, id: s, px: a }) => {
  const c = i.furniture.find((f) => f.id === s);
  if (!c) return null;
  const d = -c.depth / 2 - 26 * a;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${-c.depth / 2}V${d}`, className: "stem", strokeWidth: a }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "furniture", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: or * a, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: 5.5 * a, strokeWidth: 2 * a })
    ] }),
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([f, p]) => /* @__PURE__ */ r.jsxs("g", { className: "handle", "data-hit": "furniture", "data-id": s, "data-part": "size", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: f * c.width / 2, cy: p * c.depth / 2, r: or * a, fill: "transparent", "data-sx": f, "data-sy": p }),
      /* @__PURE__ */ r.jsx("circle", { cx: f * c.width / 2, cy: p * c.depth / 2, r: 5 * a, strokeWidth: 2 * a, "data-sx": f, "data-sy": p })
    ] }, `${f}${p}`))
  ] });
}, gx = ({ floor: i, id: s, px: a }) => {
  const c = i.sensors.find((d) => d.id === s);
  return c ? /* @__PURE__ */ r.jsxs("g", { transform: `translate(${c.x} ${c.y}) rotate(${c.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${14 * a}V${64 * a}`, className: "stem", strokeWidth: a }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "sensor", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * a, r: or * a, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * a, r: 5.5 * a, strokeWidth: 2 * a })
    ] })
  ] }) : null;
}, mx = ({ tool: i, draft: s, hover: a, box: c, floor: d, px: f }) => {
  if (c) {
    const p = x0(c.a, c.b);
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: fn(p), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(Ea, { points: p, px: f, closed: !0 })
    ] });
  }
  if (i.kind === "draw" && i.shape === "corners") {
    const p = a ? [...s, a] : s;
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      p.length > 1 && /* @__PURE__ */ r.jsx("path", { d: fn(p, !1), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(Ea, { points: p, px: f, closed: !1 }),
      s.map((y, g) => /* @__PURE__ */ r.jsx("circle", { cx: y.x, cy: y.y, r: (g === 0 && s.length > 2 ? 8 : 4) * f, strokeWidth: 2 * f }, g))
    ] });
  }
  if (!a) return null;
  if (i.kind === "door") {
    const p = as(d.rooms, a);
    return p && p.distance < ja * f ? /* @__PURE__ */ r.jsx("circle", { cx: p.point.x, cy: p.point.y, r: 9 * f, className: "ghost quiet", strokeWidth: 2 * f }) : null;
  }
  if (i.kind === "sensor") {
    const p = v0(d.rooms, a, ja * f) ?? { ...a, rotation: 0 };
    return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${p.x} ${p.y}) rotate(${p.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: f }),
      /* @__PURE__ */ r.jsx("circle", { r: 7 * f, strokeWidth: 2 * f })
    ] });
  }
  if (i.kind === "furniture") {
    const { width: p, depth: y } = R0(i.typeId);
    return /* @__PURE__ */ r.jsx("rect", { x: a.x - p / 2, y: a.y - y / 2, width: p, height: y, className: "ghost quiet", strokeWidth: 2 * f });
  }
  return null;
}, yx = ({ scale: i, height: s }) => {
  const a = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((c) => c * i >= 50) ?? 2e4;
  return /* @__PURE__ */ r.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${s - 16})`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 -5V0H${a * i}V-5` }),
    /* @__PURE__ */ r.jsx("text", { x: a * i / 2, y: -6, children: a < 1e3 ? `${a / 10} cm` : `${a / 1e3} m` })
  ] });
}, T0 = (i) => i.map((s) => `${s.x},${s.y}`).join(), vx = (i, s) => ({
  name: i.name,
  shape: T0(i.points),
  doors: i.doors.map((a) => `${a.segment}/${a.position}/${a.width}`).sort().join(),
  area: i.areaId,
  delay: i.offDelay,
  floor: s.id
}), wx = (i, s) => {
  var a;
  return {
    name: i.name,
    shape: T0(i.points),
    floor: s.id,
    // Outside every room a zone belongs to a device with the name of the floor.
    ...i.type === "regular" && !Or(s, i) ? { "floor name": s.name } : {},
    ...i.type === "regular" ? { area: i.areaId, delay: i.offDelay } : { sensors: ((a = i.sensorIds) == null ? void 0 : a.toSorted().join()) ?? null }
  };
}, kx = (i, s) => ({ place: `${i.x},${i.y}`, direction: i.rotation, floor: s.id }), n0 = (i) => {
  const s = i.floors.flatMap((a) => [
    ...a.rooms.map((c) => ({ kind: "room", id: c.id, name: c.name, aspects: vx(c, a) })),
    ...a.zones.map((c) => ({ kind: c.type === "regular" ? "zone" : "exclusion", id: c.id, name: c.name, aspects: wx(c, a) })),
    ...a.sensors.map((c) => ({ kind: "sensor", id: c.id, name: null, aspects: kx(c, a) }))
  ]);
  return new Map(s.map((a) => [`${a.kind}/${a.id}`, a]));
}, jx = (i, s) => {
  const a = n0(i), c = n0(s), d = [];
  for (const [f, { kind: p, id: y, name: g, aspects: F }] of c) {
    const A = a.get(f), S = A ? Object.keys(F).filter((E) => F[E] !== A.aspects[E]) : [];
    (!A || S.length > 0) && d.push({ kind: p, id: y, name: g, what: A ? "change" : "add", how: S });
  }
  for (const [f, { kind: p, id: y, name: g }] of a)
    c.has(f) || d.push({ kind: p, id: y, name: g, what: "remove", how: [] });
  return d;
}, $0 = () => {
  const i = oe.use((a) => a.plan), s = oe.use((a) => a.applied);
  return q.useMemo(() => i && s && i !== s ? jx(s, i) : [], [i, s]);
}, Cx = {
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
}, cn = ({ name: i }) => /* @__PURE__ */ r.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("path", { d: Cx[i] }) }), hn = ({ icon: i, label: s, onClick: a, active: c, disabled: d }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": s, title: s, "aria-pressed": c, disabled: d, onClick: a, children: /* @__PURE__ */ r.jsx(cn, { name: i }) }), Ul = () => {
  const i = q.useRef(null);
  return q.useEffect(() => {
    i.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ r.jsxs("button", { ref: i, type: "button", className: "back", onClick: Tr, children: [
    /* @__PURE__ */ r.jsx(cn, { name: "back" }),
    "Back"
  ] });
}, Ia = ({ label: i, value: s, onSave: a, autoFocus: c }) => {
  const [d, f] = q.useState(s), p = q.useRef(!1);
  q.useEffect(() => f(s), [s]);
  const y = () => {
    const g = d.trim().slice(0, 100), F = !p.current;
    p.current = !1, F && g && g !== s ? a(g) : f(s);
  };
  return /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
    /* @__PURE__ */ r.jsx("span", { children: i }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        value: d,
        maxLength: 100,
        autoFocus: c,
        onFocus: (g) => c && g.target.select(),
        onChange: (g) => f(g.target.value),
        onBlur: y,
        onKeyDown: (g) => {
          const F = (g.metaKey || g.ctrlKey) && g.key === "z";
          (g.key === "Enter" || F && d === s) && g.currentTarget.blur(), g.key === "Escape" && (p.current = !0, g.currentTarget.blur());
        }
      }
    )
  ] });
}, Jt = ({ label: i, value: s, unit: a, onSave: c, min: d = -1 / 0, max: f = 1 / 0, step: p = 1, decimals: y = 0, disabled: g }) => {
  const F = String(Number(s.toFixed(y))), [A, S] = q.useState(F), [E, ie] = q.useState(!1);
  q.useEffect(() => {
    S(F), ie(!1);
  }, [F]);
  const T = q.useRef(!1), D = async (ue) => {
    if (!T.current) {
      T.current = !0;
      try {
        await c(ue);
      } catch {
        S(F);
      } finally {
        T.current = !1;
      }
    }
  }, I = () => {
    const ue = Number(A.replace(",", "."));
    if (A.trim() === F) return ie(!1);
    if (A.trim() === "" || !Number.isFinite(ue) || ue < d || ue > f) return ie(!0);
    ie(!1), D(ue);
  }, ge = `Enter a number${d > -1 / 0 ? ` from ${d}` : ""}${f < 1 / 0 ? ` up to ${f}` : ""}`;
  return /* @__PURE__ */ r.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ r.jsx("span", { children: i }),
    /* @__PURE__ */ r.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          inputMode: "decimal",
          value: A,
          disabled: g,
          "aria-invalid": E,
          title: E ? ge : void 0,
          onChange: (ue) => S(ue.target.value),
          onBlur: I,
          onKeyDown: (ue) => {
            if (ue.key === "Enter" && I(), ue.key === "Escape" && (S(F), ie(!1)), ue.key === "ArrowUp" || ue.key === "ArrowDown") {
              ue.preventDefault();
              const Ne = Math.min(f, Math.max(d, s + (ue.key === "ArrowUp" ? p : -p)));
              Ne !== s && D(Ne);
            }
          }
        }
      ),
      /* @__PURE__ */ r.jsx("small", { children: a })
    ] }),
    E && /* @__PURE__ */ r.jsx("em", { className: "problem", children: ge })
  ] });
}, Hl = ({ label: i, value: s, options: a, onChange: c, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
  /* @__PURE__ */ r.jsx("span", { children: i }),
  /* @__PURE__ */ r.jsx("select", { value: s, disabled: d, onChange: (f) => c(f.target.value), children: a.map((f) => /* @__PURE__ */ r.jsx("option", { value: f.value, disabled: f.disabled, children: f.label }, f.value)) })
] }), rr = ({ label: i, hint: s, checked: a, onChange: c, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "toggle", children: [
  /* @__PURE__ */ r.jsx("input", { type: "checkbox", role: "switch", checked: a, disabled: d, onChange: (f) => c(f.target.checked) }),
  /* @__PURE__ */ r.jsxs("span", { children: [
    i,
    s && /* @__PURE__ */ r.jsx("small", { children: s })
  ] })
] }), qt = ({ title: i, children: s, action: a }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("header", { children: [
    /* @__PURE__ */ r.jsx("h3", { children: i }),
    a
  ] }),
  s
] }), Oa = ({ title: i, onClose: s, children: a, footer: c, wide: d }) => {
  const f = q.useRef(null), p = q.useId();
  return q.useEffect(() => {
    const y = f.current;
    y.open || y.showModal();
    const g = () => y.showModal();
    return y.addEventListener("close", g), () => {
      y.removeEventListener("close", g), y.close();
    };
  }, []), /* @__PURE__ */ r.jsx(
    "dialog",
    {
      ref: f,
      className: d ? "wide" : "",
      "aria-labelledby": p,
      onCancel: (y) => {
        y.preventDefault(), s();
      },
      onPointerDown: (y) => y.target === f.current && s(),
      children: /* @__PURE__ */ r.jsxs("div", { className: "dialog-body", children: [
        /* @__PURE__ */ r.jsxs("header", { children: [
          /* @__PURE__ */ r.jsx("h2", { id: p, children: i }),
          /* @__PURE__ */ r.jsx(hn, { icon: "close", label: "Close", onClick: s })
        ] }),
        /* @__PURE__ */ r.jsx("div", { className: "dialog-content", children: a }),
        c && /* @__PURE__ */ r.jsx("footer", { children: c })
      ] })
    }
  );
}, r0 = ({ icon: i, label: s, children: a }) => {
  const [c, d] = q.useState(!1), f = q.useRef(null);
  return q.useEffect(() => {
    if (!c) return;
    const p = (g) => {
      var F;
      (F = f.current) != null && F.contains(g.target) || d(!1);
    }, y = (g) => g.key === "Escape" && d(!1);
    return window.addEventListener("pointerdown", p, !0), window.addEventListener("keydown", y), () => {
      window.removeEventListener("pointerdown", p, !0), window.removeEventListener("keydown", y);
    };
  }, [c]), /* @__PURE__ */ r.jsxs("div", { className: "menu", ref: f, children: [
    /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${c ? "active" : ""}`, "aria-label": s, title: s, "aria-expanded": c, onClick: () => d(!c), children: /* @__PURE__ */ r.jsx(cn, { name: i }) }),
    c && /* @__PURE__ */ r.jsx("div", { className: "menu-items", children: a(() => d(!1)) })
  ] });
}, $r = () => $.set({ dialog: null }), Ex = { add: "New", change: "Change", remove: "Remove" }, Sx = { room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, Ax = ({ id: i }) => {
  const s = he.use((d) => d.entities), [a, c] = q.useState([]);
  return q.useEffect(() => {
    let d = !0;
    const f = ["occupancy", "people"].flatMap((p) => s[`${i}-${p}`] ?? []);
    return Promise.all(f.map((p) => Bt.usedBy(p))).then(
      (p) => d && c([...new Set(p.flat())]),
      () => {
      }
    ), () => {
      d = !1;
    };
  }, [i, s]), a.length === 0 ? null : /* @__PURE__ */ r.jsxs("em", { className: "problem", children: [
    "Still used by ",
    a.map(tp).join(", "),
    "."
  ] });
}, Fx = ({ change: i }) => {
  const s = he.use((c) => {
    var d, f;
    return i.kind === "sensor" ? (f = (d = c.sensors) == null ? void 0 : d.find((p) => p.id === i.id)) == null ? void 0 : f.name : void 0;
  }), a = i.kind === "room" || i.kind === "zone";
  return /* @__PURE__ */ r.jsxs("li", { children: [
    /* @__PURE__ */ r.jsx("strong", { children: Ex[i.what] }),
    /* @__PURE__ */ r.jsxs("span", { children: [
      Sx[i.kind],
      " ",
      i.name ?? s ?? "that is not in Home Assistant",
      i.how.length > 0 && /* @__PURE__ */ r.jsx("small", { children: i.how.join(", ") }),
      i.what === "remove" && a && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ r.jsx(Ax, { id: i.id })
      ] })
    ] })
  ] });
}, Dx = () => {
  const [i, s] = q.useState(!1), [a, c] = q.useState(null), d = $0(), f = async () => {
    s(!0), c(null);
    try {
      await Cp(), $r(), Lt("Applied. Home Assistant uses this plan now.");
    } catch (p) {
      c(p.message);
    }
    s(!1);
  };
  return /* @__PURE__ */ r.jsxs(
    Oa,
    {
      title: "Apply to Home Assistant",
      onClose: () => !i && $r(),
      footer: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", onClick: $r, disabled: i, children: "Not now" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "primary", onClick: f, disabled: i || d.length === 0, children: i ? "Applying…" : "Apply" })
      ] }),
      children: [
        d.length === 0 && /* @__PURE__ */ r.jsx("p", { children: "Home Assistant already uses this plan." }),
        a && /* @__PURE__ */ r.jsx("p", { className: "problem", children: a }),
        /* @__PURE__ */ r.jsx("ul", { className: "changes", children: d.map((p) => /* @__PURE__ */ r.jsx(Fx, { change: p }, `${p.kind}/${p.id}`)) })
      ]
    }
  );
}, Wx = () => {
  const [i, s] = q.useState(""), a = q.useMemo(() => Ta.filter((c) => c.label.toLowerCase().includes(i.trim().toLowerCase())), [i]);
  return /* @__PURE__ */ r.jsxs(Oa, { title: "Add furniture", onClose: $r, wide: !0, children: [
    /* @__PURE__ */ r.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: i, onChange: (c) => s(c.target.value) }),
    Xp.map((c) => {
      const d = a.filter((f) => f.category === c.id);
      return d.length === 0 ? null : /* @__PURE__ */ r.jsxs("section", { children: [
        /* @__PURE__ */ r.jsx("h3", { children: c.label }),
        /* @__PURE__ */ r.jsx("div", { className: "catalog", children: d.map((f) => /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              $r(), dr({ kind: "furniture", typeId: f.id });
            },
            children: [
              /* @__PURE__ */ r.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: b0(f.id) }),
              f.label
            ]
          },
          f.id
        )) })
      ] }, c.id);
    }),
    a.length === 0 && /* @__PURE__ */ r.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, Nx = () => {
  const i = oe.use((a) => a.plan);
  if (!i) return null;
  const s = (a, c) => Ll((d) => {
    const f = [...d.floors], [p] = f.splice(a, 1);
    return f.splice(a + c, 0, p), { ...d, floors: f };
  });
  return /* @__PURE__ */ r.jsx(
    Oa,
    {
      title: "Floors",
      onClose: $r,
      footer: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "primary",
          onClick: () => {
            const a = Ur();
            Dp(a, `Floor ${i.floors.length + 1}`), La(a);
          },
          children: "Add a floor"
        }
      ),
      children: i.floors.map((a, c) => /* @__PURE__ */ r.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ r.jsx(Ia, { label: `${a.rooms.length} rooms, ${a.sensors.length} sensors`, value: a.name, onSave: (d) => Qe(a.id, (f) => ({ ...f, name: d })) }),
        /* @__PURE__ */ r.jsx(hn, { icon: "up", label: `Move ${a.name} up`, disabled: c === 0, onClick: () => s(c, -1) }),
        /* @__PURE__ */ r.jsx(hn, { icon: "down", label: `Move ${a.name} down`, disabled: c === i.floors.length - 1, onClick: () => s(c, 1) }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: i.floors.length === 1,
            onClick: () => {
              Ll((d) => ({ ...d, floors: d.floors.filter((f) => f.id !== a.id) })), ds("layout"), Lt(`Removed ${a.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, a.id))
    }
  );
}, fa = (i, s = !1) => new Date(i).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: s ? "2-digit" : void 0 }), Bx = Array.from({ length: 7 }, (i, s) => s / 6), Mx = ({ floor: i }) => {
  const { open: s, loading: a, error: c, hours: d, start: f, end: p, occupancy: y, at: g, playing: F, speed: A } = Re.use((O) => O), S = he.use((O) => O.entities), E = q.useRef(null), ie = q.useMemo(() => {
    const O = i.zones.filter((pe) => pe.type === "regular").map((pe) => {
      var ne;
      return { zone: pe, room: (ne = Or(i, pe)) == null ? void 0 : ne.id };
    });
    return [
      ...i.rooms.flatMap((pe) => [{ item: pe, isZone: !1 }, ...O.filter((ne) => ne.room === pe.id).map(({ zone: ne }) => ({ item: ne, isZone: !0 }))]),
      ...O.filter((pe) => !pe.room).map(({ zone: pe }) => ({ item: pe, isZone: !0 }))
    ].map(({ item: pe, isZone: ne }) => ({
      key: pe.id,
      label: pe.name,
      zone: ne,
      spans: F0(y[S[`${pe.id}-occupancy`]], p)
    }));
  }, [i, S, y, p]);
  if (!s) return null;
  const T = p - f, D = (O) => `${(O - f) / T * 100}%`, I = (O) => {
    const se = O.currentTarget.getBoundingClientRect();
    return { time: f + (O.clientX - se.left) / se.width * T, perPixel: T / se.width };
  }, ge = (O) => {
    var Oe;
    const { time: se, perPixel: pe } = I(O);
    E.current = O.clientX;
    const ne = [...O.currentTarget.querySelectorAll(".history-row")].findIndex((Ue) => Ue.contains(O.target)), Ge = ([Ue, Ye]) => Math.max(Ue - se, se - Ye, 0), [Je] = [...((Oe = ie[ne]) == null ? void 0 : Oe.spans) ?? []].sort((Ue, Ye) => Ge(Ue) - Ge(Ye));
    if (Je && Ge(Je) <= 8 * pe) return zr(Math.min(Math.max(se, Je[0] + 200), Math.max(Je[0] + 200, Je[1] - 200)));
    zr(se);
  }, ue = (O) => {
    O.buttons === 0 && (E.current = null), !(E.current === null || Math.abs(O.clientX - E.current) < 4) && (E.current = -1 / 0, zr(I(O).time));
  }, Ne = (O) => {
    const se = ua(O);
    se !== null && zr(se);
  }, Be = (O) => {
    const se = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    O.key in se && (O.preventDefault(), O.stopPropagation(), zr((g ?? p) + se[O.key]));
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ r.jsx(hn, { icon: "previous", label: "Previous detection", onClick: () => Ne(-1), disabled: ua(-1) === null }),
      /* @__PURE__ */ r.jsx(hn, { icon: F ? "pause" : "play", label: F ? "Pause" : "Play", onClick: () => Re.set({ playing: !F }), disabled: g === null }),
      /* @__PURE__ */ r.jsx(hn, { icon: "next", label: "Next detection", onClick: () => Ne(1), disabled: ua(1) === null }),
      /* @__PURE__ */ r.jsx("select", { "aria-label": "Playback speed", value: A, onChange: (O) => Re.set({ speed: Number(O.target.value) }), children: [1, 5, 20].map((O) => /* @__PURE__ */ r.jsxs("option", { value: O, children: [
        O,
        "×"
      ] }, O)) }),
      /* @__PURE__ */ r.jsx("strong", { className: "time", children: g === null ? "Click a detection" : `${new Date(g).toLocaleDateString(void 0, { weekday: "short" })} ${fa(g, !0)}` }),
      /* @__PURE__ */ r.jsx("span", { className: "hint", role: "status", children: c ?? (a ? "Loading…" : "") }),
      /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ r.jsxs("select", { "aria-label": "Period", value: d, onChange: (O) => void ka(i, Number(O.target.value)), children: [
        /* @__PURE__ */ r.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void ka(i, d), children: "Refresh" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: cs, children: "Back to live" })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ r.jsx("div", { className: "history-labels", children: ie.map((O) => /* @__PURE__ */ r.jsx("span", { className: O.zone ? "" : "strong", children: O.label }, O.key)) }),
      /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: ge,
          onPointerMove: ue,
          onKeyDown: Be,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": f,
          "aria-valuemax": p,
          "aria-valuenow": g ?? p,
          "aria-valuetext": g === null ? "Live" : fa(g, !0),
          children: [
            ie.map((O) => /* @__PURE__ */ r.jsx("div", { className: "history-row", children: O.spans.map(([se, pe]) => /* @__PURE__ */ r.jsx("i", { style: { left: D(Math.max(se, f)), width: `${(pe - Math.max(se, f)) / T * 100}%`, background: "var(--accent)", opacity: O.zone ? 0.6 : 1 } }, se)) }, O.key)),
            g !== null && /* @__PURE__ */ r.jsx("b", { className: "history-cursor", style: { left: D(g) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ r.jsx("span", {}),
      /* @__PURE__ */ r.jsx("div", { children: Bx.map((O) => /* @__PURE__ */ r.jsx("span", { style: { left: `${O * 100}%` }, children: fa(f + O * T) }, O)) })
    ] })
  ] });
}, l0 = Tl({ areas: [] }), ha = "", I0 = ({ item: i, onChange: s }) => {
  const a = l0.use((d) => d.areas);
  q.useEffect(() => {
    Bt.areas().then((d) => l0.set({ areas: [...d].sort((f, p) => f.name.localeCompare(p.name)) }), () => {
    });
  }, []);
  const c = i.areaId !== null && a.length > 0 && !a.some((d) => d.area_id === i.areaId);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      Hl,
      {
        label: "Area in Home Assistant",
        value: i.areaId ?? ha,
        options: [
          { value: ha, label: "Not set here" },
          ...a.map((d) => ({ value: d.area_id, label: d.name })),
          ...c || a.length === 0 ? i.areaId ? [{ value: i.areaId, label: c ? "Removed area" : i.areaId }] : [] : []
        ],
        onChange: (d) => s({ areaId: d === ha ? null : d })
      }
    ),
    /* @__PURE__ */ r.jsx(Jt, { label: "Stays occupied after losing someone", value: i.offDelay, unit: "s", min: 0, max: a0, onSave: (d) => s({ offDelay: d }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Sensors lose people who sit still. Someone who is seen walking away does not have to wait for this." })
  ] });
}, O0 = ({ id: i }) => {
  const s = he.use((d) => d.entities[`${i}-occupancy`]), a = he.use((d) => d.entities[`${i}-people`]), c = Vr(i);
  return s ? /* @__PURE__ */ r.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ r.jsx("span", { className: `dot ${c ? "on" : ""}` }),
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("code", { children: s }),
      a && /* @__PURE__ */ r.jsx("code", { children: a })
    ] })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, _x = ({ info: i, setting: s, offline: a }) => {
  const c = _p(i.entities[s.key]), d = q.useRef(!1), f = async (g) => {
    try {
      await Bt.changeSetting(i, s, g);
    } catch (F) {
      throw Lt(`${s.label}: ${F.message}`, !0), F;
    }
  }, p = (g) => {
    d.current || (d.current = !0, f(g).catch(() => {
    }).finally(() => d.current = !1));
  }, y = a;
  switch (s.control) {
    case "number":
      return /* @__PURE__ */ r.jsx(
        Jt,
        {
          label: s.label,
          value: Number(c == null ? void 0 : c.state) || 0,
          unit: (c == null ? void 0 : c.unit) ?? "",
          min: c == null ? void 0 : c.min,
          max: c == null ? void 0 : c.max,
          step: c == null ? void 0 : c.step,
          decimals: ((c == null ? void 0 : c.step) ?? 1) < 1 ? 2 : 0,
          disabled: y,
          onSave: f
        }
      );
    case "select":
      return /* @__PURE__ */ r.jsx(
        Hl,
        {
          label: s.label,
          value: (c == null ? void 0 : c.state) ?? "",
          options: ((c == null ? void 0 : c.options) ?? [(c == null ? void 0 : c.state) ?? ""]).map((g) => ({ value: g, label: g })),
          disabled: y,
          onChange: p
        }
      );
    case "button":
      return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: y, onClick: () => p(!0), children: s.label });
    default:
      return /* @__PURE__ */ r.jsx(rr, { label: s.label, hint: s.description, checked: (c == null ? void 0 : c.state) === "on", disabled: y, onChange: p });
  }
}, bx = ({ info: i }) => {
  const s = he.use((d) => Il(d, i)), a = i.settings.filter((d) => !/^zone\d+OffDelay$/.test(d.key) && d.key !== "polygonZonesEnabled"), c = [...new Set(a.map((d) => d.group))];
  return /* @__PURE__ */ r.jsxs(qt, { title: "Settings on the sensor", children: [
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: s ? "The sensor is offline." : "Changes take effect right away." }),
    c.map((d, f) => /* @__PURE__ */ r.jsxs("details", { open: f === 0, children: [
      /* @__PURE__ */ r.jsx("summary", { children: d }),
      a.filter((p) => p.group === d).map((p) => /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx(_x, { info: i, setting: p, offline: s }),
        p.description && p.control !== "switch" && /* @__PURE__ */ r.jsx("p", { className: "hint", children: p.description })
      ] }, p.key))
    ] }, d))
  ] });
}, Ua = ({ floor: i, sensor: s, canMove: a }) => {
  const c = _a(s.id), d = he.use((p) => Il(p, c)), f = (p) => Qe(i.id, (y) => Pl(y, s.id, p));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Ul, {}),
    /* @__PURE__ */ r.jsx("h2", { children: (c == null ? void 0 : c.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      c ? [c.model, c.firmware && `firmware ${c.firmware}`, c.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      c && d && " Offline right now."
    ] }),
    c && E0(c) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    a && /* @__PURE__ */ r.jsxs(qt, { title: "Place on the map", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx(Jt, { label: "Across", value: s.x / 10, unit: "cm", onSave: (p) => f({ x: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Jt, { label: "Down", value: s.y / 10, unit: "cm", onSave: (p) => f({ y: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Jt, { label: "Turned", value: s.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (p) => f({ rotation: p }) })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", disabled: d, onClick: () => dr({ kind: "align", sensorId: s.id }), children: "Turn it by standing somewhere" }),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "danger",
          onClick: () => {
            Qe(i.id, (p) => ({ ...p, sensors: p.sensors.filter((y) => y.id !== s.id) })), Tr();
          },
          children: "Remove from plan"
        }
      )
    ] }),
    c && /* @__PURE__ */ r.jsx(bx, { info: c })
  ] });
}, Ha = ({ floor: i, selection: s, label: a }) => /* @__PURE__ */ r.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      $.set({ corner: null }), $a(i, s);
    },
    children: a
  }
), U0 = ({ floor: i, count: s }) => $.use((c) => c.corner) === null ? null : /* @__PURE__ */ r.jsx("button", { type: "button", disabled: s <= 3, title: s <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => L0(i), children: "Remove this corner" }), Px = ({ floor: i, room: s }) => {
  const a = (c) => Qe(i.id, (d) => Fa(d, s.id, c));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Ul, {}),
    /* @__PURE__ */ r.jsx(Ia, { label: "Room name", value: s.name, onSave: (c) => a((d) => ({ ...d, name: c })) }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      (Math.abs(pn(s.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ r.jsx(O0, { id: s.id }),
    /* @__PURE__ */ r.jsx(I0, { item: s, onChange: (c) => a((d) => ({ ...d, ...c })) }),
    /* @__PURE__ */ r.jsx(Hl, { label: "Floor", value: s.material, options: P0.map((c) => ({ value: c.id, label: c.label })), onChange: (c) => a((d) => ({ ...d, material: c })) }),
    /* @__PURE__ */ r.jsx(qt, { title: "Wall lengths", children: /* @__PURE__ */ r.jsx("div", { className: "grid-2", children: s.points.map((c, d) => /* @__PURE__ */ r.jsx(
      Jt,
      {
        label: `Wall ${d + 1}`,
        value: ht(c, s.points[(d + 1) % s.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (f) => a((p) => Wa(p, pp(p.points, d, f * 10)))
      },
      `${s.id}${d}`
    )) }) }),
    /* @__PURE__ */ r.jsx(U0, { floor: i, count: s.points.length }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => Qe(i.id, (c) => gp(c, s.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ r.jsx(Ha, { floor: i, selection: { kind: "room", id: s.id }, label: "Remove room" })
    ] })
  ] });
}, zx = ({ floor: i, door: s, room: a }) => {
  const c = (p) => Qe(i.id, (y) => fp(y, s.id, p)), { length: d } = cr(a, s.segment), f = s.style === "single" || s.style === "double";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Ul, {}),
    /* @__PURE__ */ r.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "In ",
      a.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ r.jsx(
      Hl,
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
    /* @__PURE__ */ r.jsx(Jt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(d / 10)), onSave: (p) => c({ width: p * 10, position: Da(s.position, p * 10, d) }) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      f && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => c({ swing: s.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (s.style === "single" || s.style === "sliding") && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => c({ hinge: s.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ r.jsx(Ha, { floor: i, selection: { kind: "door", id: s.id }, label: "Remove door" })
  ] });
}, Rx = ({ floor: i, item: s }) => {
  const a = (c) => Qe(i.id, (d) => zl(d, s.id, c));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Ul, {}),
    /* @__PURE__ */ r.jsx("h2", { children: Kp(s.typeId) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx(Jt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => a({ width: c * 10 }) }),
      /* @__PURE__ */ r.jsx(Jt, { label: "Depth", value: s.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (c) => a({ depth: c * 10 }) }),
      /* @__PURE__ */ r.jsx(Jt, { label: "Turned", value: s.rotation, unit: "°", min: -360, max: 360, onSave: (c) => a({ rotation: c }) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => a({ mirrored: !s.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => _0(i, s.id), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ r.jsx(Ha, { floor: i, selection: { kind: "furniture", id: s.id }, label: "Remove" })
  ] });
}, Va = () => {
  const i = oe.use((c) => c.plan), s = he.use((c) => c.sensors), a = new Set(i == null ? void 0 : i.floors.flatMap((c) => c.sensors.map((d) => d.id)));
  return (s ?? []).filter((c) => !a.has(c.id));
}, Lx = ({ floor: i }) => {
  const s = Va(), a = he.use((d) => {
    var f;
    return (f = d.sensors) == null ? void 0 : f.length;
  }), c = he.use((d) => d.online);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Layout" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and put each sensor where it hangs. Click anything on the plan to change it." }),
    /* @__PURE__ */ r.jsxs(qt, { title: "Sensors to place", children: [
      s.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => dr({ kind: "sensor", sensorId: d.id }), children: [
        /* @__PURE__ */ r.jsx("span", { children: d.name }),
        /* @__PURE__ */ r.jsx("small", { children: Il(he.get(), d) ? "Offline" : d.area ?? "Place" })
      ] }, d.id)),
      s.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: a === void 0 || !c ? "Looking for sensors…" : a > 0 ? "All your sensors are on the plan." : "No sensors with position tracking found in Home Assistant." })
    ] }),
    i.rooms.length > 0 && /* @__PURE__ */ r.jsx(qt, { title: "Rooms", children: i.rooms.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => mt("room", d.id), children: [
      /* @__PURE__ */ r.jsx("span", { children: d.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        (Math.abs(pn(d.points)) / 1e6).toFixed(1),
        " m²"
      ] })
    ] }, d.id)) })
  ] });
}, Tx = ({ floor: i }) => {
  const s = $.use((p) => p.selection), a = (s == null ? void 0 : s.kind) === "room" && i.rooms.find((p) => p.id === s.id);
  if (a) return /* @__PURE__ */ r.jsx(Px, { floor: i, room: a });
  const c = (s == null ? void 0 : s.kind) === "door" && i.rooms.find((p) => p.doors.some((y) => y.id === s.id));
  if (c) return /* @__PURE__ */ r.jsx(zx, { floor: i, room: c, door: c.doors.find((p) => p.id === s.id) });
  const d = (s == null ? void 0 : s.kind) === "furniture" && i.furniture.find((p) => p.id === s.id);
  if (d) return /* @__PURE__ */ r.jsx(Rx, { floor: i, item: d });
  const f = (s == null ? void 0 : s.kind) === "sensor" && i.sensors.find((p) => p.id === s.id);
  return f ? /* @__PURE__ */ r.jsx(Ua, { floor: i, sensor: f, canMove: !0 }, f.id) : /* @__PURE__ */ r.jsx(Lx, { floor: i });
}, H0 = ({ id: i }) => {
  const s = Vr(i), a = Re.use((d) => d.states !== null);
  return he.use((d) => `${i}-occupancy` in d.entities) ? s === null ? /* @__PURE__ */ r.jsx("small", { children: "Unknown" }) : s === 0 ? /* @__PURE__ */ r.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ r.jsx("small", { className: "strong", children: a ? "Someone" : s === 1 ? "1 person" : `${s} people` }) : /* @__PURE__ */ r.jsx("small", { children: "Not applied" });
}, V0 = ({ zone: i }) => {
  const s = Vr(i.id), a = $.use((c) => {
    var d;
    return ((d = c.selection) == null ? void 0 : d.id) === i.id;
  });
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: `list-item ${a ? "selected" : ""}`, onClick: () => mt("zone", i.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      i.name
    ] }),
    /* @__PURE__ */ r.jsx(H0, { id: i.id })
  ] });
}, $x = ({ room: i, zones: s }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => mt("room", i.id), children: [
    /* @__PURE__ */ r.jsx("h3", { children: i.name }),
    /* @__PURE__ */ r.jsx(H0, { id: i.id })
  ] }),
  s.map((a) => /* @__PURE__ */ r.jsx(V0, { zone: a }, a.id))
] }), Ix = ({ sensor: i }) => {
  const s = _a(i.id), a = oe.use((d) => d.plan), c = he.use((d) => Il(d, s));
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => mt("sensor", i.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: fs(a, i.id) } }),
      (s == null ? void 0 : s.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ r.jsx("small", { className: c ? "problem" : "", children: c ? "Offline" : "Online" })
  ] });
}, Ox = ({ floor: i }) => {
  const s = $.use((f) => f.selection), a = (s == null ? void 0 : s.kind) === "sensor" && i.sensors.find((f) => f.id === s.id);
  if (a) return /* @__PURE__ */ r.jsx(Ua, { floor: i, sensor: a, canMove: !1 }, a.id);
  const c = i.zones.filter((f) => f.type === "regular").map((f) => {
    var p;
    return { zone: f, room: (p = Or(i, f)) == null ? void 0 : p.id };
  }), d = c.filter((f) => !f.room);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: i.name }),
    i.rooms.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    i.rooms.map((f) => /* @__PURE__ */ r.jsx($x, { room: f, zones: c.filter((p) => p.room === f.id).map((p) => p.zone) }, f.id)),
    d.length > 0 && /* @__PURE__ */ r.jsx(qt, { title: "Not in a room", children: d.map(({ zone: f }) => /* @__PURE__ */ r.jsx(V0, { zone: f }, f.id)) }),
    /* @__PURE__ */ r.jsxs(qt, { title: "Sensors", children: [
      i.sensors.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Put a sensor on the plan in Layout to see people here." }),
      i.sensors.map((f) => /* @__PURE__ */ r.jsx(Ix, { sensor: f }, f.id))
    ] })
  ] });
}, Ux = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, Hx = ({ floor: i, zone: s }) => {
  const a = he.use((p) => p.sensors) ?? [], c = oe.use((p) => p.plan), d = he.get().states, f = i.sensors.flatMap((p) => {
    const y = a.find((F) => F.id === p.id), g = y ? Math.round(cp(s.points, p, S0(d, y), y.fovDeg) * 100) : 0;
    return y && g > 0 ? [{ id: p.id, name: y.name, share: g }] : [];
  });
  return a.length === 0 ? null : /* @__PURE__ */ r.jsxs(qt, { title: "Watched by", children: [
    f.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    f.sort((p, y) => y.share - p.share).map((p) => /* @__PURE__ */ r.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: fs(c, p.id) } }),
      /* @__PURE__ */ r.jsx("span", { children: p.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        "sees ",
        p.share,
        "%"
      ] })
    ] }, p.id))
  ] });
}, Vx = ({ floor: i, zone: s, edit: a }) => {
  const c = he.use((y) => y.sensors) ?? [], d = i.sensors.map((y) => y.id), f = s.sensorIds ?? d, p = (y, g) => {
    const F = g ? [...f, y] : f.filter((A) => A !== y);
    a({ sensorIds: d.every((A) => F.includes(A)) ? null : F });
  };
  return /* @__PURE__ */ r.jsx(qt, { title: "Sensors that ignore this", children: i.sensors.map((y) => {
    var g;
    return /* @__PURE__ */ r.jsx(rr, { label: ((g = c.find((F) => F.id === y.id)) == null ? void 0 : g.name) ?? "Unknown sensor", checked: f.includes(y.id), onChange: (F) => p(y.id, F) }, y.id);
  }) });
}, Qx = ({ floor: i, zone: s, isNew: a }) => {
  const c = (f) => Qe(i.id, (p) => Rl(p, s.id, f)), d = Or(i, s);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Ul, {}),
    /* @__PURE__ */ r.jsx(Ia, { label: "Zone name", value: s.name, autoFocus: a, onSave: (f) => c({ name: f }) }, s.id),
    /* @__PURE__ */ r.jsx(Hl, { label: "Kind", value: s.type, options: o0.map((f) => ({ value: f, label: Ba(f) })), onChange: (f) => c({ type: f, sensorIds: null }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: Ux[s.type] }),
    s.type === "regular" ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("p", { className: "hint", children: d ? `Part of ${d.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ r.jsx(O0, { id: s.id }),
      /* @__PURE__ */ r.jsx(I0, { item: s, onChange: c }),
      /* @__PURE__ */ r.jsx(Hx, { floor: i, zone: s })
    ] }) : i.sensors.length > 0 && /* @__PURE__ */ r.jsx(Vx, { floor: i, zone: s, edit: c }),
    dp(s.points) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ r.jsx(U0, { floor: i, count: s.points.length }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          $.set({ corner: null }), $a(i, { kind: "zone", id: s.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, Yx = ({ zone: i }) => {
  const s = Vr(i.id);
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => mt("zone", i.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      i.type === "regular" && /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      i.name
    ] }),
    i.type === "exclusion" && /* @__PURE__ */ r.jsx("small", { children: "Exclusion" })
  ] });
}, Kx = (i) => {
  const s = new Map(i.zones.map((a) => {
    var c;
    return [a.id, (c = Or(i, a)) == null ? void 0 : c.id];
  }));
  return [
    ...i.rooms.map((a) => ({ id: a.id, name: a.name, zones: i.zones.filter((c) => s.get(c.id) === a.id) })),
    { id: "", name: "Not in a room", zones: i.zones.filter((a) => !s.get(a.id)) }
  ].filter((a) => a.zones.length > 0);
}, Xx = ({ floor: i }) => {
  const s = $.use((d) => d.selection), a = (s == null ? void 0 : s.kind) === "zone" && i.zones.find((d) => d.id === s.id);
  if (a) return /* @__PURE__ */ r.jsx(Qx, { floor: i, zone: a, isNew: /^(Zone|Exclusion) \d+$/.test(a.name) && window.innerWidth > 760 }, a.id);
  const c = (s == null ? void 0 : s.kind) === "sensor" && i.sensors.find((d) => d.id === s.id);
  return c ? /* @__PURE__ */ r.jsx(Ua, { floor: i, sensor: c, canMove: !1 }, c.id) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together." }),
    Kx(i).map((d) => /* @__PURE__ */ r.jsx(qt, { title: d.name, children: d.zones.map((f) => /* @__PURE__ */ r.jsx(Yx, { zone: f }, f.id)) }, d.id))
  ] });
}, Zx = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "zones", label: "Zones" }
], Gx = () => {
  const i = URL.createObjectURL(new Blob([JSON.stringify(oe.get().plan, null, 1)], { type: "application/json" })), s = document.createElement("a");
  s.href = i, s.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, s.click(), URL.revokeObjectURL(i);
}, Jx = async (i) => {
  try {
    const s = u0(JSON.parse(await i.text()));
    if (s.floors.length === 0) throw new Error("it has no floors");
    Ll(() => s), La(s.floors[0].id), ds("layout"), Lt("Plan loaded. Undo brings the previous one back.");
  } catch (s) {
    Lt(`This file cannot be used: ${s.message}`, !0);
  }
}, qx = ({ floor: i, onMenu: s }) => {
  const a = oe.use((D) => D.plan), c = oe.use((D) => D.save), d = oe.use((D) => D.past.length > 0), f = oe.use((D) => D.future.length > 0), { mode: p, coverage: y, furniture: g, snap: F, trails: A, raw: S, menuButton: E } = $.use((D) => D), ie = $0().length, T = q.useRef(null);
  return /* @__PURE__ */ r.jsxs("header", { className: "topbar", children: [
    E && /* @__PURE__ */ r.jsx(hn, { icon: "menu", label: "Home Assistant menu", onClick: s }),
    /* @__PURE__ */ r.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: i.id,
        onChange: (D) => {
          D.target.value === "edit" ? $.set({ dialog: "floors" }) : La(D.target.value);
        },
        children: [
          a.floors.map((D) => /* @__PURE__ */ r.jsx("option", { value: D.id, children: D.name }, D.id)),
          /* @__PURE__ */ r.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ r.jsx("nav", { className: "modes", "aria-label": "Mode", children: Zx.map((D) => /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": p === D.id,
        onClick: () => ds(D.id),
        children: D.label
      },
      D.id
    )) }),
    /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ r.jsx("span", { className: `save-state ${c}`, role: "status", children: c === "saving" ? "Saving…" : c === "failed" ? "Not saved" : "" }),
    p !== "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(hn, { icon: "undo", label: "Undo", onClick: C0, disabled: !d }),
      /* @__PURE__ */ r.jsx(hn, { icon: "redo", label: "Redo", onClick: ma, disabled: !f })
    ] }),
    ie > 0 && /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", onClick: () => $.set({ dialog: "apply" }), children: [
      "Apply (",
      ie,
      ")"
    ] }),
    /* @__PURE__ */ r.jsx(r0, { icon: "view", label: "View", children: () => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(rr, { label: "What sensors can see", checked: y, onChange: (D) => $.set({ coverage: D }) }),
      /* @__PURE__ */ r.jsx(rr, { label: "Furniture", checked: g, onChange: (D) => $.set({ furniture: D }) }),
      /* @__PURE__ */ r.jsx(rr, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: S, onChange: (D) => $.set({ raw: D }) }),
      /* @__PURE__ */ r.jsx(rr, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: A, onChange: (D) => $.set({ trails: D }) }),
      /* @__PURE__ */ r.jsx(rr, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: F, onChange: (D) => $.set({ snap: D }) })
    ] }) }),
    /* @__PURE__ */ r.jsx(r0, { icon: "more", label: "More", children: (D) => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => (D(), Gx()), children: "Save plan to a file" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => {
        var I;
        return (I = T.current) == null ? void 0 : I.click();
      }, children: "Load plan from a file" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          ref: T,
          type: "file",
          accept: "application/json,.json",
          hidden: !0,
          onChange: (I) => {
            var ue;
            const ge = (ue = I.target.files) == null ? void 0 : ue[0];
            I.target.value = "", D(), ge && Jx(ge);
          }
        }
      )
    ] }) })
  ] });
}, Pn = ({ icon: i, label: s, tool: a, active: c }) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => c && a.kind !== "select" ? Ra() : dr(a), children: [
  /* @__PURE__ */ r.jsx(cn, { name: i }),
  /* @__PURE__ */ r.jsx("span", { children: s })
] }), eg = ({ floor: i }) => {
  const s = $.use((A) => A.mode), a = $.use((A) => A.tool), c = $.use((A) => A.trails), d = Re.use((A) => A.open), f = Va(), [p, y] = q.useState("box"), g = (A, S) => a.kind === "draw" && a.what === A && (!S || a.shape === S), F = (A) => {
    y(A), a.kind === "draw" && dr({ ...a, shape: A });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    s === "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": d, onClick: () => d ? cs() : void ka(i), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "history" }),
        /* @__PURE__ */ r.jsx("span", { children: "History" })
      ] }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": c, onClick: () => $.set({ trails: !c }), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "trail" }),
        /* @__PURE__ */ r.jsx("span", { children: "Trails" })
      ] })
    ] }),
    s === "layout" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Pn, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: a.kind === "select" }),
      /* @__PURE__ */ r.jsx(Pn, { icon: "box", label: "Room", tool: { kind: "draw", what: "room", shape: "box" }, active: g("room", "box") }),
      /* @__PURE__ */ r.jsx(Pn, { icon: "corners", label: "By corner", tool: { kind: "draw", what: "room", shape: "corners" }, active: g("room", "corners") }),
      /* @__PURE__ */ r.jsx(Pn, { icon: "door", label: "Door", tool: { kind: "door" }, active: a.kind === "door" }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": a.kind === "furniture", onClick: () => $.set({ dialog: "furniture" }), children: [
        /* @__PURE__ */ r.jsx(cn, { name: "sofa" }),
        /* @__PURE__ */ r.jsx("span", { children: "Furniture" })
      ] }),
      f.length > 0 && /* @__PURE__ */ r.jsx(Pn, { icon: "sensor", label: "Sensor", tool: { kind: "sensor", sensorId: f[0].id }, active: a.kind === "sensor" })
    ] }),
    s === "zones" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Pn, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: a.kind === "select" }),
      /* @__PURE__ */ r.jsx(Pn, { icon: "box", label: "Zone", tool: { kind: "draw", what: "regular", shape: p }, active: g("regular") }),
      /* @__PURE__ */ r.jsx(Pn, { icon: "exclude", label: "Exclude", tool: { kind: "draw", what: "exclusion", shape: p }, active: g("exclusion") }),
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
}, tg = 1500, ng = 900, rg = ({ floor: i, full: s }) => {
  const a = he.use((g) => g), c = q.useRef([]), d = ba(i.sensors, a).map((g) => g.at), f = d.length > 0 && d.every((g) => ht(g, d[0]) < ng), p = Date.now();
  c.current = f ? [...c.current.filter((g) => p - g.time < tg), ...d.map((g) => ({ p: g, time: p }))] : [];
  const y = () => {
    const g = c.current, F = (A) => Math.round(g.reduce((S, E) => S + E.p[A], 0) / g.length);
    $.set({ draft: [...$.get().draft, { x: F("x"), y: F("y") }] });
  };
  return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !f || s, title: f ? void 0 : d.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: y, children: "Add corner where I stand" });
}, lg = ({ floor: i }) => {
  const s = $.use((p) => p.tool), a = $.use((p) => p.draft), c = Va();
  if (s.kind === "select") return null;
  const d = s.kind === "draw" ? s.what === "room" ? "room" : Ba(s.what).toLowerCase() : "", f = {
    draw: s.kind === "draw" && s.shape === "box" ? `Drag from corner to corner to draw the ${d}.` : a.length < 3 ? `Click each corner of the ${d}.` : "Click the first corner, or press Finish.",
    door: "Click on a wall.",
    furniture: "Click where it stands.",
    sensor: "Click where the sensor hangs. On a wall it turns into the room by itself.",
    align: "Stand still where the sensor can see you, then click that spot on the plan."
  }[s.kind];
  return /* @__PURE__ */ r.jsxs("div", { className: "tool-hint", children: [
    /* @__PURE__ */ r.jsx("span", { children: f }),
    s.kind === "sensor" && c.length > 1 && /* @__PURE__ */ r.jsx("select", { "aria-label": "Sensor", value: s.sensorId, onChange: (p) => dr({ kind: "sensor", sensorId: p.target.value }), children: c.map((p) => /* @__PURE__ */ r.jsx("option", { value: p.id, children: p.name }, p.id)) }),
    s.kind === "draw" && s.shape === "corners" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(rg, { floor: i, full: a.length >= lr }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "primary", disabled: a.length < 3, onClick: Ca, children: "Finish" })
    ] }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Ra, children: "Cancel" })
  ] });
}, ig = () => {
  const i = oe.use((c) => c.plan), s = $.use((c) => c.tool);
  return !i.floors.every((c) => c.rooms.length === 0 && c.sensors.length === 0 && c.zones.length === 0) || s.kind !== "select" ? null : /* @__PURE__ */ r.jsxs("div", { className: "welcome", children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Your whole floor on one map" }),
    /* @__PURE__ */ r.jsx("p", { children: "Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it." }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "primary",
        onClick: () => {
          ds("layout"), dr({ kind: "draw", what: "room", shape: "box" });
        },
        children: "Draw the first room"
      }
    )
  ] });
}, sg = () => {
  const i = he.use((f) => f.online), s = he.use((f) => f.error), a = he.use((f) => f.sensors !== null), { save: c, error: d } = oe.use((f) => f);
  return c === "conflict" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ r.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Ep(), children: "Load that version" }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Sp().catch((f) => Lt(f.message, !0)), children: "Keep mine" })
  ] }) : c === "failed" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    d
  ] }) : a && !i ? /* @__PURE__ */ r.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : s ? /* @__PURE__ */ r.jsx("div", { className: "banner bad", role: "alert", children: s }) : null;
}, og = () => {
  const i = $.use((s) => s.notice);
  return /* @__PURE__ */ r.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: i && /* @__PURE__ */ r.jsx("div", { className: `notice ${i.bad ? "bad" : ""}`, children: i.text }) });
}, ag = ({ onMenu: i }) => {
  const s = oe.use((E) => E.plan !== null), a = oe.use((E) => E.error), c = he.use((E) => E.error), d = a ?? c, f = N0(), p = $.use((E) => E.mode), y = $.use((E) => E.dialog), g = $.use((E) => E.selection), [F, A] = q.useState(!0), S = Re.use((E) => E.open);
  return q.useEffect(() => {
    g && A(!0);
  }, [g]), q.useEffect(() => {
    S && window.innerWidth <= 760 && A(!1);
  }, [S]), !s || !f ? /* @__PURE__ */ r.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ r.jsx("p", { children: d ?? "Loading…" }),
    d && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void ss(), children: "Try again" })
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `app mode-${p}`, children: [
    /* @__PURE__ */ r.jsx(qx, { floor: f, onMenu: i }),
    /* @__PURE__ */ r.jsx(eg, { floor: f }),
    /* @__PURE__ */ r.jsxs("main", { children: [
      /* @__PURE__ */ r.jsx(dx, {}),
      /* @__PURE__ */ r.jsx(sg, {}),
      /* @__PURE__ */ r.jsx(lg, { floor: f }),
      /* @__PURE__ */ r.jsx(ig, {}),
      /* @__PURE__ */ r.jsx(og, {})
    ] }),
    /* @__PURE__ */ r.jsxs("aside", { className: F ? "" : "closed", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": F, onClick: () => A(!F), children: F ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ r.jsxs("div", { className: "panel", children: [
        p === "live" && /* @__PURE__ */ r.jsx(Ox, { floor: f }),
        p === "layout" && /* @__PURE__ */ r.jsx(Tx, { floor: f }),
        p === "zones" && /* @__PURE__ */ r.jsx(Xx, { floor: f })
      ] })
    ] }),
    p === "live" && /* @__PURE__ */ r.jsx(Mx, { floor: f }),
    y === "apply" && /* @__PURE__ */ r.jsx(Dx, {}),
    y === "furniture" && /* @__PURE__ */ r.jsx(Wx, {}),
    y === "floors" && /* @__PURE__ */ r.jsx(Nx, {})
  ] });
}, ug = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small{display:block;color:var(--soft)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel section>header{display:flex;justify-content:space-between}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class cg extends HTMLElement {
  constructor() {
    super(...arguments);
    Dl(this, "root", null);
    Dl(this, "started", !1);
    Dl(this, "isNarrow", !1);
    Dl(this, "sidebar");
  }
  set hass(a) {
    var c;
    ep(a), document.documentElement.dataset.theme = (c = a.themes) != null && c.darkMode ? "dark" : "light", this.sidebar = a.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, Mp());
  }
  set narrow(a) {
    this.isNarrow = a, this.updateMenuButton();
  }
  updateMenuButton() {
    const a = this.isNarrow || this.sidebar === "always_hidden";
    $.get().menuButton !== a && $.set({ menuButton: a });
  }
  connectedCallback() {
    const a = document.createElement("style");
    a.textContent = ug, document.head.append(a), this.root = qh.createRoot(this), this.root.render(/* @__PURE__ */ r.jsx(ag, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var a;
    us(), Ma(), (a = this.root) == null || a.unmount();
  }
}
customElements.define("presence-pro-panel", cg);
window.addEventListener("pagehide", () => {
  us(), Ma();
});
window.addEventListener("beforeunload", (i) => {
  $l() && i.preventDefault();
});

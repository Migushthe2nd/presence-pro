var rp = Object.defineProperty;
var lp = (l, s, o) => s in l ? rp(l, s, { enumerable: !0, configurable: !0, writable: !0, value: o }) : l[s] = o;
var Nl = (l, s, o) => lp(l, typeof s != "symbol" ? s + "" : s, o);
var ua = { exports: {} }, bl = {}, ca = { exports: {} }, me = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Td;
function ip() {
  if (Td) return me;
  Td = 1;
  var l = Symbol.for("react.element"), s = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), p = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), w = Symbol.iterator;
  function C(k) {
    return k === null || typeof k != "object" ? null : (k = w && k[w] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var V = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, z = Object.assign, D = {};
  function I(k, W, de) {
    this.props = k, this.context = W, this.refs = D, this.updater = de || V;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(k, W) {
    if (typeof k != "object" && typeof k != "function" && k != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, k, W, "setState");
  }, I.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function fe() {
  }
  fe.prototype = I.prototype;
  function ue(k, W, de) {
    this.props = k, this.context = W, this.refs = D, this.updater = de || V;
  }
  var Ne = ue.prototype = new fe();
  Ne.constructor = ue, z(Ne, I.prototype), Ne.isPureReactComponent = !0;
  var be = Array.isArray, O = Object.prototype.hasOwnProperty, se = { current: null }, xe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function te(k, W, de) {
    var he, ye = {}, we = null, je = null;
    if (W != null) for (he in W.ref !== void 0 && (je = W.ref), W.key !== void 0 && (we = "" + W.key), W) O.call(W, he) && !xe.hasOwnProperty(he) && (ye[he] = W[he]);
    var ge = arguments.length - 2;
    if (ge === 1) ye.children = de;
    else if (1 < ge) {
      for (var Ae = Array(ge), B = 0; B < ge; B++) Ae[B] = arguments[B + 2];
      ye.children = Ae;
    }
    if (k && k.defaultProps) for (he in ge = k.defaultProps, ge) ye[he] === void 0 && (ye[he] = ge[he]);
    return { $$typeof: l, type: k, key: we, ref: je, props: ye, _owner: se.current };
  }
  function Je(k, W) {
    return { $$typeof: l, type: k.type, key: W, ref: k.ref, props: k.props, _owner: k._owner };
  }
  function et(k) {
    return typeof k == "object" && k !== null && k.$$typeof === l;
  }
  function He(k) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(de) {
      return W[de];
    });
  }
  var Ve = /\/+/g;
  function Ke(k, W) {
    return typeof k == "object" && k !== null && k.key != null ? He("" + k.key) : W.toString(36);
  }
  function Ie(k, W, de, he, ye) {
    var we = typeof k;
    (we === "undefined" || we === "boolean") && (k = null);
    var je = !1;
    if (k === null) je = !0;
    else switch (we) {
      case "string":
      case "number":
        je = !0;
        break;
      case "object":
        switch (k.$$typeof) {
          case l:
          case s:
            je = !0;
        }
    }
    if (je) return je = k, ye = ye(je), k = he === "" ? "." + Ke(je, 0) : he, be(ye) ? (de = "", k != null && (de = k.replace(Ve, "$&/") + "/"), Ie(ye, W, de, "", function(B) {
      return B;
    })) : ye != null && (et(ye) && (ye = Je(ye, de + (!ye.key || je && je.key === ye.key ? "" : ("" + ye.key).replace(Ve, "$&/") + "/") + k)), W.push(ye)), 1;
    if (je = 0, he = he === "" ? "." : he + ":", be(k)) for (var ge = 0; ge < k.length; ge++) {
      we = k[ge];
      var Ae = he + Ke(we, ge);
      je += Ie(we, W, de, Ae, ye);
    }
    else if (Ae = C(k), typeof Ae == "function") for (k = Ae.call(k), ge = 0; !(we = k.next()).done; ) we = we.value, Ae = he + Ke(we, ge++), je += Ie(we, W, de, Ae, ye);
    else if (we === "object") throw W = String(k), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return je;
  }
  function Wt(k, W, de) {
    if (k == null) return k;
    var he = [], ye = 0;
    return Ie(k, he, "", "", function(we) {
      return W.call(de, we, ye++);
    }), he;
  }
  function tt(k) {
    if (k._status === -1) {
      var W = k._result;
      W = W(), W.then(function(de) {
        (k._status === 0 || k._status === -1) && (k._status = 1, k._result = de);
      }, function(de) {
        (k._status === 0 || k._status === -1) && (k._status = 2, k._result = de);
      }), k._status === -1 && (k._status = 0, k._result = W);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var ke = { current: null }, T = { transition: null }, le = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: T, ReactCurrentOwner: se };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return me.Children = { map: Wt, forEach: function(k, W, de) {
    Wt(k, function() {
      W.apply(this, arguments);
    }, de);
  }, count: function(k) {
    var W = 0;
    return Wt(k, function() {
      W++;
    }), W;
  }, toArray: function(k) {
    return Wt(k, function(W) {
      return W;
    }) || [];
  }, only: function(k) {
    if (!et(k)) throw Error("React.Children.only expected to receive a single React element child.");
    return k;
  } }, me.Component = I, me.Fragment = o, me.Profiler = d, me.PureComponent = ue, me.StrictMode = u, me.Suspense = g, me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, me.act = H, me.cloneElement = function(k, W, de) {
    if (k == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + k + ".");
    var he = z({}, k.props), ye = k.key, we = k.ref, je = k._owner;
    if (W != null) {
      if (W.ref !== void 0 && (we = W.ref, je = se.current), W.key !== void 0 && (ye = "" + W.key), k.type && k.type.defaultProps) var ge = k.type.defaultProps;
      for (Ae in W) O.call(W, Ae) && !xe.hasOwnProperty(Ae) && (he[Ae] = W[Ae] === void 0 && ge !== void 0 ? ge[Ae] : W[Ae]);
    }
    var Ae = arguments.length - 2;
    if (Ae === 1) he.children = de;
    else if (1 < Ae) {
      ge = Array(Ae);
      for (var B = 0; B < Ae; B++) ge[B] = arguments[B + 2];
      he.children = ge;
    }
    return { $$typeof: l, type: k.type, key: ye, ref: we, props: he, _owner: je };
  }, me.createContext = function(k) {
    return k = { $$typeof: p, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, k.Provider = { $$typeof: f, _context: k }, k.Consumer = k;
  }, me.createElement = te, me.createFactory = function(k) {
    var W = te.bind(null, k);
    return W.type = k, W;
  }, me.createRef = function() {
    return { current: null };
  }, me.forwardRef = function(k) {
    return { $$typeof: x, render: k };
  }, me.isValidElement = et, me.lazy = function(k) {
    return { $$typeof: F, _payload: { _status: -1, _result: k }, _init: tt };
  }, me.memo = function(k, W) {
    return { $$typeof: S, type: k, compare: W === void 0 ? null : W };
  }, me.startTransition = function(k) {
    var W = T.transition;
    T.transition = {};
    try {
      k();
    } finally {
      T.transition = W;
    }
  }, me.unstable_act = H, me.useCallback = function(k, W) {
    return ke.current.useCallback(k, W);
  }, me.useContext = function(k) {
    return ke.current.useContext(k);
  }, me.useDebugValue = function() {
  }, me.useDeferredValue = function(k) {
    return ke.current.useDeferredValue(k);
  }, me.useEffect = function(k, W) {
    return ke.current.useEffect(k, W);
  }, me.useId = function() {
    return ke.current.useId();
  }, me.useImperativeHandle = function(k, W, de) {
    return ke.current.useImperativeHandle(k, W, de);
  }, me.useInsertionEffect = function(k, W) {
    return ke.current.useInsertionEffect(k, W);
  }, me.useLayoutEffect = function(k, W) {
    return ke.current.useLayoutEffect(k, W);
  }, me.useMemo = function(k, W) {
    return ke.current.useMemo(k, W);
  }, me.useReducer = function(k, W, de) {
    return ke.current.useReducer(k, W, de);
  }, me.useRef = function(k) {
    return ke.current.useRef(k);
  }, me.useState = function(k) {
    return ke.current.useState(k);
  }, me.useSyncExternalStore = function(k, W, de) {
    return ke.current.useSyncExternalStore(k, W, de);
  }, me.useTransition = function() {
    return ke.current.useTransition();
  }, me.version = "18.3.1", me;
}
var $d;
function Ma() {
  return $d || ($d = 1, ca.exports = ip()), ca.exports;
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
var Id;
function sp() {
  if (Id) return bl;
  Id = 1;
  var l = Ma(), s = Symbol.for("react.element"), o = Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(x, g, S) {
    var F, w = {}, C = null, V = null;
    S !== void 0 && (C = "" + S), g.key !== void 0 && (C = "" + g.key), g.ref !== void 0 && (V = g.ref);
    for (F in g) u.call(g, F) && !f.hasOwnProperty(F) && (w[F] = g[F]);
    if (x && x.defaultProps) for (F in g = x.defaultProps, g) w[F] === void 0 && (w[F] = g[F]);
    return { $$typeof: s, type: x, key: C, ref: V, props: w, _owner: d.current };
  }
  return bl.Fragment = o, bl.jsx = p, bl.jsxs = p, bl;
}
var Od;
function op() {
  return Od || (Od = 1, ua.exports = sp()), ua.exports;
}
var r = op(), rs = {}, da = { exports: {} }, St = {}, fa = { exports: {} }, ha = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ud;
function ap() {
  return Ud || (Ud = 1, (function(l) {
    function s(T, le) {
      var H = T.length;
      T.push(le);
      e: for (; 0 < H; ) {
        var k = H - 1 >>> 1, W = T[k];
        if (0 < d(W, le)) T[k] = le, T[H] = W, H = k;
        else break e;
      }
    }
    function o(T) {
      return T.length === 0 ? null : T[0];
    }
    function u(T) {
      if (T.length === 0) return null;
      var le = T[0], H = T.pop();
      if (H !== le) {
        T[0] = H;
        e: for (var k = 0, W = T.length, de = W >>> 1; k < de; ) {
          var he = 2 * (k + 1) - 1, ye = T[he], we = he + 1, je = T[we];
          if (0 > d(ye, H)) we < W && 0 > d(je, ye) ? (T[k] = je, T[we] = H, k = we) : (T[k] = ye, T[he] = H, k = he);
          else if (we < W && 0 > d(je, H)) T[k] = je, T[we] = H, k = we;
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
      var p = Date, x = p.now();
      l.unstable_now = function() {
        return p.now() - x;
      };
    }
    var g = [], S = [], F = 1, w = null, C = 3, V = !1, z = !1, D = !1, I = typeof setTimeout == "function" ? setTimeout : null, fe = typeof clearTimeout == "function" ? clearTimeout : null, ue = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ne(T) {
      for (var le = o(S); le !== null; ) {
        if (le.callback === null) u(S);
        else if (le.startTime <= T) u(S), le.sortIndex = le.expirationTime, s(g, le);
        else break;
        le = o(S);
      }
    }
    function be(T) {
      if (D = !1, Ne(T), !z) if (o(g) !== null) z = !0, tt(O);
      else {
        var le = o(S);
        le !== null && ke(be, le.startTime - T);
      }
    }
    function O(T, le) {
      z = !1, D && (D = !1, fe(te), te = -1), V = !0;
      var H = C;
      try {
        for (Ne(le), w = o(g); w !== null && (!(w.expirationTime > le) || T && !He()); ) {
          var k = w.callback;
          if (typeof k == "function") {
            w.callback = null, C = w.priorityLevel;
            var W = k(w.expirationTime <= le);
            le = l.unstable_now(), typeof W == "function" ? w.callback = W : w === o(g) && u(g), Ne(le);
          } else u(g);
          w = o(g);
        }
        if (w !== null) var de = !0;
        else {
          var he = o(S);
          he !== null && ke(be, he.startTime - le), de = !1;
        }
        return de;
      } finally {
        w = null, C = H, V = !1;
      }
    }
    var se = !1, xe = null, te = -1, Je = 5, et = -1;
    function He() {
      return !(l.unstable_now() - et < Je);
    }
    function Ve() {
      if (xe !== null) {
        var T = l.unstable_now();
        et = T;
        var le = !0;
        try {
          le = xe(!0, T);
        } finally {
          le ? Ke() : (se = !1, xe = null);
        }
      } else se = !1;
    }
    var Ke;
    if (typeof ue == "function") Ke = function() {
      ue(Ve);
    };
    else if (typeof MessageChannel < "u") {
      var Ie = new MessageChannel(), Wt = Ie.port2;
      Ie.port1.onmessage = Ve, Ke = function() {
        Wt.postMessage(null);
      };
    } else Ke = function() {
      I(Ve, 0);
    };
    function tt(T) {
      xe = T, se || (se = !0, Ke());
    }
    function ke(T, le) {
      te = I(function() {
        T(l.unstable_now());
      }, le);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(T) {
      T.callback = null;
    }, l.unstable_continueExecution = function() {
      z || V || (z = !0, tt(O));
    }, l.unstable_forceFrameRate = function(T) {
      0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Je = 0 < T ? Math.floor(1e3 / T) : 5;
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
      var k = l.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? k + H : k) : H = k, T) {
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
      return W = H + W, T = { id: F++, callback: le, priorityLevel: T, startTime: H, expirationTime: W, sortIndex: -1 }, H > k ? (T.sortIndex = H, s(S, T), o(g) === null && T === o(S) && (D ? (fe(te), te = -1) : D = !0, ke(be, H - k))) : (T.sortIndex = W, s(g, T), z || V || (z = !0, tt(O))), T;
    }, l.unstable_shouldYield = He, l.unstable_wrapCallback = function(T) {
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
  })(ha)), ha;
}
var Hd;
function up() {
  return Hd || (Hd = 1, fa.exports = ap()), fa.exports;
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
var Vd;
function cp() {
  if (Vd) return St;
  Vd = 1;
  var l = Ma(), s = up();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var x = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, S = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, F = {}, w = {};
  function C(e) {
    return g.call(w, e) ? !0 : g.call(F, e) ? !1 : S.test(e) ? w[e] = !0 : (F[e] = !0, !1);
  }
  function V(e, t, n, i) {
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
  function z(e, t, n, i) {
    if (t === null || typeof t > "u" || V(e, t, n, i)) return !0;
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
  function D(e, t, n, i, a, c, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = h;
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
    (a !== null ? a.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (z(t, n, a, i) && (n = null), i || a === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, i = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var be = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, O = Symbol.for("react.element"), se = Symbol.for("react.portal"), xe = Symbol.for("react.fragment"), te = Symbol.for("react.strict_mode"), Je = Symbol.for("react.profiler"), et = Symbol.for("react.provider"), He = Symbol.for("react.context"), Ve = Symbol.for("react.forward_ref"), Ke = Symbol.for("react.suspense"), Ie = Symbol.for("react.suspense_list"), Wt = Symbol.for("react.memo"), tt = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), T = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = T && e[T] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, k;
  function W(e) {
    if (k === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      k = t && t[1] || "";
    }
    return `
` + k + e;
  }
  var de = !1;
  function he(e, t) {
    if (!e || de) return "";
    de = !0;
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
        } catch (A) {
          var i = A;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (A) {
          i = A;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (A) {
          i = A;
        }
        e();
      }
    } catch (A) {
      if (A && i && typeof A.stack == "string") {
        for (var a = A.stack.split(`
`), c = i.stack.split(`
`), h = a.length - 1, m = c.length - 1; 1 <= h && 0 <= m && a[h] !== c[m]; ) m--;
        for (; 1 <= h && 0 <= m; h--, m--) if (a[h] !== c[m]) {
          if (h !== 1 || m !== 1)
            do
              if (h--, m--, 0 > m || a[h] !== c[m]) {
                var y = `
` + a[h].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= h && 0 <= m);
          break;
        }
      }
    } finally {
      de = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? W(e) : "";
  }
  function ye(e) {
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
  function we(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case xe:
        return "Fragment";
      case se:
        return "Portal";
      case Je:
        return "Profiler";
      case te:
        return "StrictMode";
      case Ke:
        return "Suspense";
      case Ie:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case He:
        return (e.displayName || "Context") + ".Consumer";
      case et:
        return (e._context.displayName || "Context") + ".Provider";
      case Ve:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Wt:
        return t = e.displayName || null, t !== null ? t : we(e.type) || "Memo";
      case tt:
        t = e._payload, e = e._init;
        try {
          return we(e(t));
        } catch {
        }
    }
    return null;
  }
  function je(e) {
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
        return we(t);
      case 8:
        return t === te ? "StrictMode" : "Mode";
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
  function ge(e) {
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
  function Ae(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function B(e) {
    var t = Ae(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, c = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(h) {
        i = "" + h, c.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(h) {
        i = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function M(e) {
    e._valueTracker || (e._valueTracker = B(e));
  }
  function P(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Ae(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function R(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function J(e, t) {
    var n = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function oe(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = ge(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ee(e, t) {
    t = t.checked, t != null && Ne(e, "checked", t, !1);
  }
  function G(e, t) {
    ee(e, t);
    var n = ge(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Se(e, t.type, n) : t.hasOwnProperty("defaultValue") && Se(e, t.type, ge(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Y(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Se(e, t, n) {
    (t !== "number" || R(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var We = Array.isArray;
  function Qe(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ge(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, i && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ve(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function pe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (We(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ge(n) };
  }
  function De(e, t) {
    var n = ge(t.value), i = ge(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function nt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function ft(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function vt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ft(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var ht, Kl = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (ht = ht || document.createElement("div"), ht.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ht.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function nn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Yr = {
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
  }, of = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Yr).forEach(function(e) {
    of.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Yr[t] = Yr[e];
    });
  });
  function eu(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Yr.hasOwnProperty(e) && Yr[e] ? ("" + t).trim() : t + "px";
  }
  function tu(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, a = eu(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var af = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ws(e, t) {
    if (t) {
      if (af[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function ks(e, t) {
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
  var js = null;
  function Cs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Es = null, pr = null, xr = null;
  function nu(e) {
    if (e = xl(e)) {
      if (typeof Es != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = yi(t), Es(e.stateNode, e.type, t));
    }
  }
  function ru(e) {
    pr ? xr ? xr.push(e) : xr = [e] : pr = e;
  }
  function lu() {
    if (pr) {
      var e = pr, t = xr;
      if (xr = pr = null, nu(e), t) for (e = 0; e < t.length; e++) nu(t[e]);
    }
  }
  function iu(e, t) {
    return e(t);
  }
  function su() {
  }
  var Ss = !1;
  function ou(e, t, n) {
    if (Ss) return e(t, n);
    Ss = !0;
    try {
      return iu(e, t, n);
    } finally {
      Ss = !1, (pr !== null || xr !== null) && (su(), lu());
    }
  }
  function Xr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = yi(n);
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
  var As = !1;
  if (x) try {
    var Kr = {};
    Object.defineProperty(Kr, "passive", { get: function() {
      As = !0;
    } }), window.addEventListener("test", Kr, Kr), window.removeEventListener("test", Kr, Kr);
  } catch {
    As = !1;
  }
  function uf(e, t, n, i, a, c, h, m, y) {
    var A = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, A);
    } catch (b) {
      this.onError(b);
    }
  }
  var Zr = !1, Zl = null, Gl = !1, Fs = null, cf = { onError: function(e) {
    Zr = !0, Zl = e;
  } };
  function df(e, t, n, i, a, c, h, m, y) {
    Zr = !1, Zl = null, uf.apply(cf, arguments);
  }
  function ff(e, t, n, i, a, c, h, m, y) {
    if (df.apply(this, arguments), Zr) {
      if (Zr) {
        var A = Zl;
        Zr = !1, Zl = null;
      } else throw Error(o(198));
      Gl || (Gl = !0, Fs = A);
    }
  }
  function Yn(e) {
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
  function au(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function uu(e) {
    if (Yn(e) !== e) throw Error(o(188));
  }
  function hf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Yn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var c = a.alternate;
      if (c === null) {
        if (i = a.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (a.child === c.child) {
        for (c = a.child; c; ) {
          if (c === n) return uu(a), e;
          if (c === i) return uu(a), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = a, i = c;
      else {
        for (var h = !1, m = a.child; m; ) {
          if (m === n) {
            h = !0, n = a, i = c;
            break;
          }
          if (m === i) {
            h = !0, i = a, n = c;
            break;
          }
          m = m.sibling;
        }
        if (!h) {
          for (m = c.child; m; ) {
            if (m === n) {
              h = !0, n = c, i = a;
              break;
            }
            if (m === i) {
              h = !0, i = c, n = a;
              break;
            }
            m = m.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function cu(e) {
    return e = hf(e), e !== null ? du(e) : null;
  }
  function du(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = du(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var fu = s.unstable_scheduleCallback, hu = s.unstable_cancelCallback, pf = s.unstable_shouldYield, xf = s.unstable_requestPaint, Ye = s.unstable_now, gf = s.unstable_getCurrentPriorityLevel, Ds = s.unstable_ImmediatePriority, pu = s.unstable_UserBlockingPriority, ql = s.unstable_NormalPriority, mf = s.unstable_LowPriority, xu = s.unstable_IdlePriority, Jl = null, Gt = null;
  function yf(e) {
    if (Gt && typeof Gt.onCommitFiberRoot == "function") try {
      Gt.onCommitFiberRoot(Jl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var It = Math.clz32 ? Math.clz32 : kf, vf = Math.log, wf = Math.LN2;
  function kf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vf(e) / wf | 0) | 0;
  }
  var ei = 64, ti = 4194304;
  function Gr(e) {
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
  function ni(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, a = e.suspendedLanes, c = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var m = h & ~a;
      m !== 0 ? i = Gr(m) : (c &= h, c !== 0 && (i = Gr(c)));
    } else h = n & ~a, h !== 0 ? i = Gr(h) : c !== 0 && (i = Gr(c));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, c = t & -t, a >= c || a === 16 && (c & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - It(t), a = 1 << n, i |= e[n], t &= ~a;
    return i;
  }
  function jf(e, t) {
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
  function Cf(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var h = 31 - It(c), m = 1 << h, y = a[h];
      y === -1 ? ((m & n) === 0 || (m & i) !== 0) && (a[h] = jf(m, t)) : y <= t && (e.expiredLanes |= m), c &= ~m;
    }
  }
  function Ws(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function gu() {
    var e = ei;
    return ei <<= 1, (ei & 4194240) === 0 && (ei = 64), e;
  }
  function Ns(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function qr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - It(t), e[t] = n;
  }
  function Ef(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - It(n), c = 1 << a;
      t[a] = 0, i[a] = -1, e[a] = -1, n &= ~c;
    }
  }
  function bs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - It(n), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), n &= ~a;
    }
  }
  var Fe = 0;
  function mu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var yu, Ms, vu, wu, ku, Bs = !1, ri = [], vn = null, wn = null, kn = null, Jr = /* @__PURE__ */ new Map(), el = /* @__PURE__ */ new Map(), jn = [], Sf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ju(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        vn = null;
        break;
      case "dragenter":
      case "dragleave":
        wn = null;
        break;
      case "mouseover":
      case "mouseout":
        kn = null;
        break;
      case "pointerover":
      case "pointerout":
        Jr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        el.delete(t.pointerId);
    }
  }
  function tl(e, t, n, i, a, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: c, targetContainers: [a] }, t !== null && (t = xl(t), t !== null && Ms(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Af(e, t, n, i, a) {
    switch (t) {
      case "focusin":
        return vn = tl(vn, e, t, n, i, a), !0;
      case "dragenter":
        return wn = tl(wn, e, t, n, i, a), !0;
      case "mouseover":
        return kn = tl(kn, e, t, n, i, a), !0;
      case "pointerover":
        var c = a.pointerId;
        return Jr.set(c, tl(Jr.get(c) || null, e, t, n, i, a)), !0;
      case "gotpointercapture":
        return c = a.pointerId, el.set(c, tl(el.get(c) || null, e, t, n, i, a)), !0;
    }
    return !1;
  }
  function Cu(e) {
    var t = Xn(e.target);
    if (t !== null) {
      var n = Yn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = au(n), t !== null) {
            e.blockedOn = t, ku(e.priority, function() {
              vu(n);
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
  function li(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ps(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        js = i, n.target.dispatchEvent(i), js = null;
      } else return t = xl(n), t !== null && Ms(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Eu(e, t, n) {
    li(e) && n.delete(t);
  }
  function Ff() {
    Bs = !1, vn !== null && li(vn) && (vn = null), wn !== null && li(wn) && (wn = null), kn !== null && li(kn) && (kn = null), Jr.forEach(Eu), el.forEach(Eu);
  }
  function nl(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Bs || (Bs = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, Ff)));
  }
  function rl(e) {
    function t(a) {
      return nl(a, e);
    }
    if (0 < ri.length) {
      nl(ri[0], e);
      for (var n = 1; n < ri.length; n++) {
        var i = ri[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (vn !== null && nl(vn, e), wn !== null && nl(wn, e), kn !== null && nl(kn, e), Jr.forEach(t), el.forEach(t), n = 0; n < jn.length; n++) i = jn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < jn.length && (n = jn[0], n.blockedOn === null); ) Cu(n), n.blockedOn === null && jn.shift();
  }
  var gr = be.ReactCurrentBatchConfig, ii = !0;
  function Df(e, t, n, i) {
    var a = Fe, c = gr.transition;
    gr.transition = null;
    try {
      Fe = 1, _s(e, t, n, i);
    } finally {
      Fe = a, gr.transition = c;
    }
  }
  function Wf(e, t, n, i) {
    var a = Fe, c = gr.transition;
    gr.transition = null;
    try {
      Fe = 4, _s(e, t, n, i);
    } finally {
      Fe = a, gr.transition = c;
    }
  }
  function _s(e, t, n, i) {
    if (ii) {
      var a = Ps(e, t, n, i);
      if (a === null) qs(e, t, i, si, n), ju(e, i);
      else if (Af(a, e, t, n, i)) i.stopPropagation();
      else if (ju(e, i), t & 4 && -1 < Sf.indexOf(e)) {
        for (; a !== null; ) {
          var c = xl(a);
          if (c !== null && yu(c), c = Ps(e, t, n, i), c === null && qs(e, t, i, si, n), c === a) break;
          a = c;
        }
        a !== null && i.stopPropagation();
      } else qs(e, t, i, null, n);
    }
  }
  var si = null;
  function Ps(e, t, n, i) {
    if (si = null, e = Cs(i), e = Xn(e), e !== null) if (t = Yn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = au(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return si = e, null;
  }
  function Su(e) {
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
        switch (gf()) {
          case Ds:
            return 1;
          case pu:
            return 4;
          case ql:
          case mf:
            return 16;
          case xu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Cn = null, zs = null, oi = null;
  function Au() {
    if (oi) return oi;
    var e, t = zs, n = t.length, i, a = "value" in Cn ? Cn.value : Cn.textContent, c = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === a[c - i]; i++) ;
    return oi = a.slice(e, 1 < i ? 1 - i : void 0);
  }
  function ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ui() {
    return !0;
  }
  function Fu() {
    return !1;
  }
  function Nt(e) {
    function t(n, i, a, c, h) {
      this._reactName = n, this._targetInst = a, this.type = i, this.nativeEvent = c, this.target = h, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(c) : c[m]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? ui : Fu, this.isPropagationStopped = Fu, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ui);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ui);
    }, persist: function() {
    }, isPersistent: ui }), t;
  }
  var mr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Rs = Nt(mr), ll = H({}, mr, { view: 0, detail: 0 }), Nf = Nt(ll), Ls, Ts, il, ci = H({}, ll, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Is, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== il && (il && e.type === "mousemove" ? (Ls = e.screenX - il.screenX, Ts = e.screenY - il.screenY) : Ts = Ls = 0, il = e), Ls);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ts;
  } }), Du = Nt(ci), bf = H({}, ci, { dataTransfer: 0 }), Mf = Nt(bf), Bf = H({}, ll, { relatedTarget: 0 }), $s = Nt(Bf), _f = H({}, mr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Pf = Nt(_f), zf = H({}, mr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Rf = Nt(zf), Lf = H({}, mr, { data: 0 }), Wu = Nt(Lf), Tf = {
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
  }, $f = {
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
  }, If = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Of(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = If[e]) ? !!t[e] : !1;
  }
  function Is() {
    return Of;
  }
  var Uf = H({}, ll, { key: function(e) {
    if (e.key) {
      var t = Tf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $f[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Is, charCode: function(e) {
    return e.type === "keypress" ? ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Hf = Nt(Uf), Vf = H({}, ci, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Nu = Nt(Vf), Qf = H({}, ll, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Is }), Yf = Nt(Qf), Xf = H({}, mr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Kf = Nt(Xf), Zf = H({}, ci, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Gf = Nt(Zf), qf = [9, 13, 27, 32], Os = x && "CompositionEvent" in window, sl = null;
  x && "documentMode" in document && (sl = document.documentMode);
  var Jf = x && "TextEvent" in window && !sl, bu = x && (!Os || sl && 8 < sl && 11 >= sl), Mu = " ", Bu = !1;
  function _u(e, t) {
    switch (e) {
      case "keyup":
        return qf.indexOf(t.keyCode) !== -1;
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
  function Pu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var yr = !1;
  function eh(e, t) {
    switch (e) {
      case "compositionend":
        return Pu(t);
      case "keypress":
        return t.which !== 32 ? null : (Bu = !0, Mu);
      case "textInput":
        return e = t.data, e === Mu && Bu ? null : e;
      default:
        return null;
    }
  }
  function th(e, t) {
    if (yr) return e === "compositionend" || !Os && _u(e, t) ? (e = Au(), oi = zs = Cn = null, yr = !1, e) : null;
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
        return bu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var nh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function zu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!nh[e.type] : t === "textarea";
  }
  function Ru(e, t, n, i) {
    ru(i), t = xi(t, "onChange"), 0 < t.length && (n = new Rs("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var ol = null, al = null;
  function rh(e) {
    tc(e, 0);
  }
  function di(e) {
    var t = Cr(e);
    if (P(t)) return e;
  }
  function lh(e, t) {
    if (e === "change") return t;
  }
  var Lu = !1;
  if (x) {
    var Us;
    if (x) {
      var Hs = "oninput" in document;
      if (!Hs) {
        var Tu = document.createElement("div");
        Tu.setAttribute("oninput", "return;"), Hs = typeof Tu.oninput == "function";
      }
      Us = Hs;
    } else Us = !1;
    Lu = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function $u() {
    ol && (ol.detachEvent("onpropertychange", Iu), al = ol = null);
  }
  function Iu(e) {
    if (e.propertyName === "value" && di(al)) {
      var t = [];
      Ru(t, al, e, Cs(e)), ou(rh, t);
    }
  }
  function ih(e, t, n) {
    e === "focusin" ? ($u(), ol = t, al = n, ol.attachEvent("onpropertychange", Iu)) : e === "focusout" && $u();
  }
  function sh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return di(al);
  }
  function oh(e, t) {
    if (e === "click") return di(t);
  }
  function ah(e, t) {
    if (e === "input" || e === "change") return di(t);
  }
  function uh(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ot = typeof Object.is == "function" ? Object.is : uh;
  function ul(e, t) {
    if (Ot(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var a = n[i];
      if (!g.call(t, a) || !Ot(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Ou(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Uu(e, t) {
    var n = Ou(e);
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
      n = Ou(n);
    }
  }
  function Hu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Hu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Vu() {
    for (var e = window, t = R(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = R(e.document);
    }
    return t;
  }
  function Vs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function ch(e) {
    var t = Vu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Hu(n.ownerDocument.documentElement, n)) {
      if (i !== null && Vs(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, c = Math.min(i.start, a);
          i = i.end === void 0 ? c : Math.min(i.end, a), !e.extend && c > i && (a = i, i = c, c = a), a = Uu(n, c);
          var h = Uu(
            n,
            i
          );
          a && h && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), c > i ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var dh = x && "documentMode" in document && 11 >= document.documentMode, vr = null, Qs = null, cl = null, Ys = !1;
  function Qu(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ys || vr == null || vr !== R(i) || (i = vr, "selectionStart" in i && Vs(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), cl && ul(cl, i) || (cl = i, i = xi(Qs, "onSelect"), 0 < i.length && (t = new Rs("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = vr)));
  }
  function fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var wr = { animationend: fi("Animation", "AnimationEnd"), animationiteration: fi("Animation", "AnimationIteration"), animationstart: fi("Animation", "AnimationStart"), transitionend: fi("Transition", "TransitionEnd") }, Xs = {}, Yu = {};
  x && (Yu = document.createElement("div").style, "AnimationEvent" in window || (delete wr.animationend.animation, delete wr.animationiteration.animation, delete wr.animationstart.animation), "TransitionEvent" in window || delete wr.transitionend.transition);
  function hi(e) {
    if (Xs[e]) return Xs[e];
    if (!wr[e]) return e;
    var t = wr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Yu) return Xs[e] = t[n];
    return e;
  }
  var Xu = hi("animationend"), Ku = hi("animationiteration"), Zu = hi("animationstart"), Gu = hi("transitionend"), qu = /* @__PURE__ */ new Map(), Ju = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function En(e, t) {
    qu.set(e, t), f(t, [e]);
  }
  for (var Ks = 0; Ks < Ju.length; Ks++) {
    var Zs = Ju[Ks], fh = Zs.toLowerCase(), hh = Zs[0].toUpperCase() + Zs.slice(1);
    En(fh, "on" + hh);
  }
  En(Xu, "onAnimationEnd"), En(Ku, "onAnimationIteration"), En(Zu, "onAnimationStart"), En("dblclick", "onDoubleClick"), En("focusin", "onFocus"), En("focusout", "onBlur"), En(Gu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var dl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ph = new Set("cancel close invalid load scroll toggle".split(" ").concat(dl));
  function ec(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, ff(i, t, void 0, e), e.currentTarget = null;
  }
  function tc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], a = i.event;
      i = i.listeners;
      e: {
        var c = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var m = i[h], y = m.instance, A = m.currentTarget;
          if (m = m.listener, y !== c && a.isPropagationStopped()) break e;
          ec(a, m, A), c = y;
        }
        else for (h = 0; h < i.length; h++) {
          if (m = i[h], y = m.instance, A = m.currentTarget, m = m.listener, y !== c && a.isPropagationStopped()) break e;
          ec(a, m, A), c = y;
        }
      }
    }
    if (Gl) throw e = Fs, Gl = !1, Fs = null, e;
  }
  function _e(e, t) {
    var n = t[lo];
    n === void 0 && (n = t[lo] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (nc(t, e, 2, !1), n.add(i));
  }
  function Gs(e, t, n) {
    var i = 0;
    t && (i |= 4), nc(n, e, i, t);
  }
  var pi = "_reactListening" + Math.random().toString(36).slice(2);
  function fl(e) {
    if (!e[pi]) {
      e[pi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (ph.has(n) || Gs(n, !1, e), Gs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[pi] || (t[pi] = !0, Gs("selectionchange", !1, t));
    }
  }
  function nc(e, t, n, i) {
    switch (Su(t)) {
      case 1:
        var a = Df;
        break;
      case 4:
        a = Wf;
        break;
      default:
        a = _s;
    }
    n = a.bind(null, t, n, e), a = void 0, !As || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function qs(e, t, n, i, a) {
    var c = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var m = i.stateNode.containerInfo;
        if (m === a || m.nodeType === 8 && m.parentNode === a) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var y = h.tag;
          if ((y === 3 || y === 4) && (y = h.stateNode.containerInfo, y === a || y.nodeType === 8 && y.parentNode === a)) return;
          h = h.return;
        }
        for (; m !== null; ) {
          if (h = Xn(m), h === null) return;
          if (y = h.tag, y === 5 || y === 6) {
            i = c = h;
            continue e;
          }
          m = m.parentNode;
        }
      }
      i = i.return;
    }
    ou(function() {
      var A = c, b = Cs(n), _ = [];
      e: {
        var N = qu.get(e);
        if (N !== void 0) {
          var U = Rs, X = e;
          switch (e) {
            case "keypress":
              if (ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = Hf;
              break;
            case "focusin":
              X = "focus", U = $s;
              break;
            case "focusout":
              X = "blur", U = $s;
              break;
            case "beforeblur":
            case "afterblur":
              U = $s;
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
              U = Du;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Mf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = Yf;
              break;
            case Xu:
            case Ku:
            case Zu:
              U = Pf;
              break;
            case Gu:
              U = Kf;
              break;
            case "scroll":
              U = Nf;
              break;
            case "wheel":
              U = Gf;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Rf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = Nu;
          }
          var K = (t & 4) !== 0, Xe = !K && e === "scroll", j = K ? N !== null ? N + "Capture" : null : N;
          K = [];
          for (var v = A, E; v !== null; ) {
            E = v;
            var L = E.stateNode;
            if (E.tag === 5 && L !== null && (E = L, j !== null && (L = Xr(v, j), L != null && K.push(hl(v, L, E)))), Xe) break;
            v = v.return;
          }
          0 < K.length && (N = new U(N, X, null, n, b), _.push({ event: N, listeners: K }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", N && n !== js && (X = n.relatedTarget || n.fromElement) && (Xn(X) || X[rn])) break e;
          if ((U || N) && (N = b.window === b ? b : (N = b.ownerDocument) ? N.defaultView || N.parentWindow : window, U ? (X = n.relatedTarget || n.toElement, U = A, X = X ? Xn(X) : null, X !== null && (Xe = Yn(X), X !== Xe || X.tag !== 5 && X.tag !== 6) && (X = null)) : (U = null, X = A), U !== X)) {
            if (K = Du, L = "onMouseLeave", j = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (K = Nu, L = "onPointerLeave", j = "onPointerEnter", v = "pointer"), Xe = U == null ? N : Cr(U), E = X == null ? N : Cr(X), N = new K(L, v + "leave", U, n, b), N.target = Xe, N.relatedTarget = E, L = null, Xn(b) === A && (K = new K(j, v + "enter", X, n, b), K.target = E, K.relatedTarget = Xe, L = K), Xe = L, U && X) t: {
              for (K = U, j = X, v = 0, E = K; E; E = kr(E)) v++;
              for (E = 0, L = j; L; L = kr(L)) E++;
              for (; 0 < v - E; ) K = kr(K), v--;
              for (; 0 < E - v; ) j = kr(j), E--;
              for (; v--; ) {
                if (K === j || j !== null && K === j.alternate) break t;
                K = kr(K), j = kr(j);
              }
              K = null;
            }
            else K = null;
            U !== null && rc(_, N, U, K, !1), X !== null && Xe !== null && rc(_, Xe, X, K, !0);
          }
        }
        e: {
          if (N = A ? Cr(A) : window, U = N.nodeName && N.nodeName.toLowerCase(), U === "select" || U === "input" && N.type === "file") var q = lh;
          else if (zu(N)) if (Lu) q = ah;
          else {
            q = sh;
            var ne = ih;
          }
          else (U = N.nodeName) && U.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (q = oh);
          if (q && (q = q(e, A))) {
            Ru(_, q, n, b);
            break e;
          }
          ne && ne(e, N, A), e === "focusout" && (ne = N._wrapperState) && ne.controlled && N.type === "number" && Se(N, "number", N.value);
        }
        switch (ne = A ? Cr(A) : window, e) {
          case "focusin":
            (zu(ne) || ne.contentEditable === "true") && (vr = ne, Qs = A, cl = null);
            break;
          case "focusout":
            cl = Qs = vr = null;
            break;
          case "mousedown":
            Ys = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ys = !1, Qu(_, n, b);
            break;
          case "selectionchange":
            if (dh) break;
          case "keydown":
          case "keyup":
            Qu(_, n, b);
        }
        var re;
        if (Os) e: {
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
        else yr ? _u(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (bu && n.locale !== "ko" && (yr || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && yr && (re = Au()) : (Cn = b, zs = "value" in Cn ? Cn.value : Cn.textContent, yr = !0)), ne = xi(A, ae), 0 < ne.length && (ae = new Wu(ae, e, null, n, b), _.push({ event: ae, listeners: ne }), re ? ae.data = re : (re = Pu(n), re !== null && (ae.data = re)))), (re = Jf ? eh(e, n) : th(e, n)) && (A = xi(A, "onBeforeInput"), 0 < A.length && (b = new Wu("onBeforeInput", "beforeinput", null, n, b), _.push({ event: b, listeners: A }), b.data = re));
      }
      tc(_, t);
    });
  }
  function hl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function xi(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var a = e, c = a.stateNode;
      a.tag === 5 && c !== null && (a = c, c = Xr(e, n), c != null && i.unshift(hl(e, c, a)), c = Xr(e, t), c != null && i.push(hl(e, c, a))), e = e.return;
    }
    return i;
  }
  function kr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function rc(e, t, n, i, a) {
    for (var c = t._reactName, h = []; n !== null && n !== i; ) {
      var m = n, y = m.alternate, A = m.stateNode;
      if (y !== null && y === i) break;
      m.tag === 5 && A !== null && (m = A, a ? (y = Xr(n, c), y != null && h.unshift(hl(n, y, m))) : a || (y = Xr(n, c), y != null && h.push(hl(n, y, m)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var xh = /\r\n?/g, gh = /\u0000|\uFFFD/g;
  function lc(e) {
    return (typeof e == "string" ? e : "" + e).replace(xh, `
`).replace(gh, "");
  }
  function gi(e, t, n) {
    if (t = lc(t), lc(e) !== t && n) throw Error(o(425));
  }
  function mi() {
  }
  var Js = null, eo = null;
  function to(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var no = typeof setTimeout == "function" ? setTimeout : void 0, mh = typeof clearTimeout == "function" ? clearTimeout : void 0, ic = typeof Promise == "function" ? Promise : void 0, yh = typeof queueMicrotask == "function" ? queueMicrotask : typeof ic < "u" ? function(e) {
    return ic.resolve(null).then(e).catch(vh);
  } : no;
  function vh(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ro(e, t) {
    var n = t, i = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (i === 0) {
          e.removeChild(a), rl(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = a;
    } while (n);
    rl(t);
  }
  function Sn(e) {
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
  function sc(e) {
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
  var jr = Math.random().toString(36).slice(2), qt = "__reactFiber$" + jr, pl = "__reactProps$" + jr, rn = "__reactContainer$" + jr, lo = "__reactEvents$" + jr, wh = "__reactListeners$" + jr, kh = "__reactHandles$" + jr;
  function Xn(e) {
    var t = e[qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[rn] || n[qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = sc(e); e !== null; ) {
          if (n = e[qt]) return n;
          e = sc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function xl(e) {
    return e = e[qt] || e[rn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Cr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function yi(e) {
    return e[pl] || null;
  }
  var io = [], Er = -1;
  function An(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > Er || (e.current = io[Er], io[Er] = null, Er--);
  }
  function Me(e, t) {
    Er++, io[Er] = e.current, e.current = t;
  }
  var Fn = {}, at = An(Fn), wt = An(!1), Kn = Fn;
  function Sr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Fn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var a = {}, c;
    for (c in n) a[c] = t[c];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function kt(e) {
    return e = e.childContextTypes, e != null;
  }
  function vi() {
    Pe(wt), Pe(at);
  }
  function oc(e, t, n) {
    if (at.current !== Fn) throw Error(o(168));
    Me(at, t), Me(wt, n);
  }
  function ac(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var a in i) if (!(a in t)) throw Error(o(108, je(e) || "Unknown", a));
    return H({}, n, i);
  }
  function wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Fn, Kn = at.current, Me(at, e), Me(wt, wt.current), !0;
  }
  function uc(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = ac(e, t, Kn), i.__reactInternalMemoizedMergedChildContext = e, Pe(wt), Pe(at), Me(at, e)) : Pe(wt), Me(wt, n);
  }
  var ln = null, ki = !1, so = !1;
  function cc(e) {
    ln === null ? ln = [e] : ln.push(e);
  }
  function jh(e) {
    ki = !0, cc(e);
  }
  function Dn() {
    if (!so && ln !== null) {
      so = !0;
      var e = 0, t = Fe;
      try {
        var n = ln;
        for (Fe = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        ln = null, ki = !1;
      } catch (a) {
        throw ln !== null && (ln = ln.slice(e + 1)), fu(Ds, Dn), a;
      } finally {
        Fe = t, so = !1;
      }
    }
    return null;
  }
  var Ar = [], Fr = 0, ji = null, Ci = 0, _t = [], Pt = 0, Zn = null, sn = 1, on = "";
  function Gn(e, t) {
    Ar[Fr++] = Ci, Ar[Fr++] = ji, ji = e, Ci = t;
  }
  function dc(e, t, n) {
    _t[Pt++] = sn, _t[Pt++] = on, _t[Pt++] = Zn, Zn = e;
    var i = sn;
    e = on;
    var a = 32 - It(i) - 1;
    i &= ~(1 << a), n += 1;
    var c = 32 - It(t) + a;
    if (30 < c) {
      var h = a - a % 5;
      c = (i & (1 << h) - 1).toString(32), i >>= h, a -= h, sn = 1 << 32 - It(t) + a | n << a | i, on = c + e;
    } else sn = 1 << c | n << a | i, on = e;
  }
  function oo(e) {
    e.return !== null && (Gn(e, 1), dc(e, 1, 0));
  }
  function ao(e) {
    for (; e === ji; ) ji = Ar[--Fr], Ar[Fr] = null, Ci = Ar[--Fr], Ar[Fr] = null;
    for (; e === Zn; ) Zn = _t[--Pt], _t[Pt] = null, on = _t[--Pt], _t[Pt] = null, sn = _t[--Pt], _t[Pt] = null;
  }
  var bt = null, Mt = null, ze = !1, Ut = null;
  function fc(e, t) {
    var n = Tt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function hc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, bt = e, Mt = Sn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, bt = e, Mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Zn !== null ? { id: sn, overflow: on } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Tt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, bt = e, Mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function uo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function co(e) {
    if (ze) {
      var t = Mt;
      if (t) {
        var n = t;
        if (!hc(e, t)) {
          if (uo(e)) throw Error(o(418));
          t = Sn(n.nextSibling);
          var i = bt;
          t && hc(e, t) ? fc(i, n) : (e.flags = e.flags & -4097 | 2, ze = !1, bt = e);
        }
      } else {
        if (uo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, ze = !1, bt = e;
      }
    }
  }
  function pc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    bt = e;
  }
  function Ei(e) {
    if (e !== bt) return !1;
    if (!ze) return pc(e), ze = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !to(e.type, e.memoizedProps)), t && (t = Mt)) {
      if (uo(e)) throw xc(), Error(o(418));
      for (; t; ) fc(e, t), t = Sn(t.nextSibling);
    }
    if (pc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Mt = Sn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Mt = null;
      }
    } else Mt = bt ? Sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function xc() {
    for (var e = Mt; e; ) e = Sn(e.nextSibling);
  }
  function Dr() {
    Mt = bt = null, ze = !1;
  }
  function fo(e) {
    Ut === null ? Ut = [e] : Ut.push(e);
  }
  var Ch = be.ReactCurrentBatchConfig;
  function gl(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var a = i, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(h) {
          var m = a.refs;
          h === null ? delete m[c] : m[c] = h;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Si(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function gc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function mc(e) {
    function t(j, v) {
      if (e) {
        var E = j.deletions;
        E === null ? (j.deletions = [v], j.flags |= 16) : E.push(v);
      }
    }
    function n(j, v) {
      if (!e) return null;
      for (; v !== null; ) t(j, v), v = v.sibling;
      return null;
    }
    function i(j, v) {
      for (j = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? j.set(v.key, v) : j.set(v.index, v), v = v.sibling;
      return j;
    }
    function a(j, v) {
      return j = zn(j, v), j.index = 0, j.sibling = null, j;
    }
    function c(j, v, E) {
      return j.index = E, e ? (E = j.alternate, E !== null ? (E = E.index, E < v ? (j.flags |= 2, v) : E) : (j.flags |= 2, v)) : (j.flags |= 1048576, v);
    }
    function h(j) {
      return e && j.alternate === null && (j.flags |= 2), j;
    }
    function m(j, v, E, L) {
      return v === null || v.tag !== 6 ? (v = ra(E, j.mode, L), v.return = j, v) : (v = a(v, E), v.return = j, v);
    }
    function y(j, v, E, L) {
      var q = E.type;
      return q === xe ? b(j, v, E.props.children, L, E.key) : v !== null && (v.elementType === q || typeof q == "object" && q !== null && q.$$typeof === tt && gc(q) === v.type) ? (L = a(v, E.props), L.ref = gl(j, v, E), L.return = j, L) : (L = Ki(E.type, E.key, E.props, null, j.mode, L), L.ref = gl(j, v, E), L.return = j, L);
    }
    function A(j, v, E, L) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== E.containerInfo || v.stateNode.implementation !== E.implementation ? (v = la(E, j.mode, L), v.return = j, v) : (v = a(v, E.children || []), v.return = j, v);
    }
    function b(j, v, E, L, q) {
      return v === null || v.tag !== 7 ? (v = ir(E, j.mode, L, q), v.return = j, v) : (v = a(v, E), v.return = j, v);
    }
    function _(j, v, E) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = ra("" + v, j.mode, E), v.return = j, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case O:
            return E = Ki(v.type, v.key, v.props, null, j.mode, E), E.ref = gl(j, null, v), E.return = j, E;
          case se:
            return v = la(v, j.mode, E), v.return = j, v;
          case tt:
            var L = v._init;
            return _(j, L(v._payload), E);
        }
        if (We(v) || le(v)) return v = ir(v, j.mode, E, null), v.return = j, v;
        Si(j, v);
      }
      return null;
    }
    function N(j, v, E, L) {
      var q = v !== null ? v.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return q !== null ? null : m(j, v, "" + E, L);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case O:
            return E.key === q ? y(j, v, E, L) : null;
          case se:
            return E.key === q ? A(j, v, E, L) : null;
          case tt:
            return q = E._init, N(
              j,
              v,
              q(E._payload),
              L
            );
        }
        if (We(E) || le(E)) return q !== null ? null : b(j, v, E, L, null);
        Si(j, E);
      }
      return null;
    }
    function U(j, v, E, L, q) {
      if (typeof L == "string" && L !== "" || typeof L == "number") return j = j.get(E) || null, m(v, j, "" + L, q);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case O:
            return j = j.get(L.key === null ? E : L.key) || null, y(v, j, L, q);
          case se:
            return j = j.get(L.key === null ? E : L.key) || null, A(v, j, L, q);
          case tt:
            var ne = L._init;
            return U(j, v, E, ne(L._payload), q);
        }
        if (We(L) || le(L)) return j = j.get(E) || null, b(v, j, L, q, null);
        Si(v, L);
      }
      return null;
    }
    function X(j, v, E, L) {
      for (var q = null, ne = null, re = v, ae = v = 0, it = null; re !== null && ae < E.length; ae++) {
        re.index > ae ? (it = re, re = null) : it = re.sibling;
        var Ee = N(j, re, E[ae], L);
        if (Ee === null) {
          re === null && (re = it);
          break;
        }
        e && re && Ee.alternate === null && t(j, re), v = c(Ee, v, ae), ne === null ? q = Ee : ne.sibling = Ee, ne = Ee, re = it;
      }
      if (ae === E.length) return n(j, re), ze && Gn(j, ae), q;
      if (re === null) {
        for (; ae < E.length; ae++) re = _(j, E[ae], L), re !== null && (v = c(re, v, ae), ne === null ? q = re : ne.sibling = re, ne = re);
        return ze && Gn(j, ae), q;
      }
      for (re = i(j, re); ae < E.length; ae++) it = U(re, j, ae, E[ae], L), it !== null && (e && it.alternate !== null && re.delete(it.key === null ? ae : it.key), v = c(it, v, ae), ne === null ? q = it : ne.sibling = it, ne = it);
      return e && re.forEach(function(Rn) {
        return t(j, Rn);
      }), ze && Gn(j, ae), q;
    }
    function K(j, v, E, L) {
      var q = le(E);
      if (typeof q != "function") throw Error(o(150));
      if (E = q.call(E), E == null) throw Error(o(151));
      for (var ne = q = null, re = v, ae = v = 0, it = null, Ee = E.next(); re !== null && !Ee.done; ae++, Ee = E.next()) {
        re.index > ae ? (it = re, re = null) : it = re.sibling;
        var Rn = N(j, re, Ee.value, L);
        if (Rn === null) {
          re === null && (re = it);
          break;
        }
        e && re && Rn.alternate === null && t(j, re), v = c(Rn, v, ae), ne === null ? q = Rn : ne.sibling = Rn, ne = Rn, re = it;
      }
      if (Ee.done) return n(
        j,
        re
      ), ze && Gn(j, ae), q;
      if (re === null) {
        for (; !Ee.done; ae++, Ee = E.next()) Ee = _(j, Ee.value, L), Ee !== null && (v = c(Ee, v, ae), ne === null ? q = Ee : ne.sibling = Ee, ne = Ee);
        return ze && Gn(j, ae), q;
      }
      for (re = i(j, re); !Ee.done; ae++, Ee = E.next()) Ee = U(re, j, ae, Ee.value, L), Ee !== null && (e && Ee.alternate !== null && re.delete(Ee.key === null ? ae : Ee.key), v = c(Ee, v, ae), ne === null ? q = Ee : ne.sibling = Ee, ne = Ee);
      return e && re.forEach(function(np) {
        return t(j, np);
      }), ze && Gn(j, ae), q;
    }
    function Xe(j, v, E, L) {
      if (typeof E == "object" && E !== null && E.type === xe && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case O:
            e: {
              for (var q = E.key, ne = v; ne !== null; ) {
                if (ne.key === q) {
                  if (q = E.type, q === xe) {
                    if (ne.tag === 7) {
                      n(j, ne.sibling), v = a(ne, E.props.children), v.return = j, j = v;
                      break e;
                    }
                  } else if (ne.elementType === q || typeof q == "object" && q !== null && q.$$typeof === tt && gc(q) === ne.type) {
                    n(j, ne.sibling), v = a(ne, E.props), v.ref = gl(j, ne, E), v.return = j, j = v;
                    break e;
                  }
                  n(j, ne);
                  break;
                } else t(j, ne);
                ne = ne.sibling;
              }
              E.type === xe ? (v = ir(E.props.children, j.mode, L, E.key), v.return = j, j = v) : (L = Ki(E.type, E.key, E.props, null, j.mode, L), L.ref = gl(j, v, E), L.return = j, j = L);
            }
            return h(j);
          case se:
            e: {
              for (ne = E.key; v !== null; ) {
                if (v.key === ne) if (v.tag === 4 && v.stateNode.containerInfo === E.containerInfo && v.stateNode.implementation === E.implementation) {
                  n(j, v.sibling), v = a(v, E.children || []), v.return = j, j = v;
                  break e;
                } else {
                  n(j, v);
                  break;
                }
                else t(j, v);
                v = v.sibling;
              }
              v = la(E, j.mode, L), v.return = j, j = v;
            }
            return h(j);
          case tt:
            return ne = E._init, Xe(j, v, ne(E._payload), L);
        }
        if (We(E)) return X(j, v, E, L);
        if (le(E)) return K(j, v, E, L);
        Si(j, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, v !== null && v.tag === 6 ? (n(j, v.sibling), v = a(v, E), v.return = j, j = v) : (n(j, v), v = ra(E, j.mode, L), v.return = j, j = v), h(j)) : n(j, v);
    }
    return Xe;
  }
  var Wr = mc(!0), yc = mc(!1), Ai = An(null), Fi = null, Nr = null, ho = null;
  function po() {
    ho = Nr = Fi = null;
  }
  function xo(e) {
    var t = Ai.current;
    Pe(Ai), e._currentValue = t;
  }
  function go(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function br(e, t) {
    Fi = e, ho = Nr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (jt = !0), e.firstContext = null);
  }
  function zt(e) {
    var t = e._currentValue;
    if (ho !== e) if (e = { context: e, memoizedValue: t, next: null }, Nr === null) {
      if (Fi === null) throw Error(o(308));
      Nr = e, Fi.dependencies = { lanes: 0, firstContext: e };
    } else Nr = Nr.next = e;
    return t;
  }
  var qn = null;
  function mo(e) {
    qn === null ? qn = [e] : qn.push(e);
  }
  function vc(e, t, n, i) {
    var a = t.interleaved;
    return a === null ? (n.next = n, mo(t)) : (n.next = a.next, a.next = n), t.interleaved = n, an(e, i);
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Wn = !1;
  function yo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function wc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function un(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Nn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Ce & 2) !== 0) {
      var a = i.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), i.pending = t, an(e, n);
    }
    return a = i.interleaved, a === null ? (t.next = t, mo(i)) : (t.next = a.next, a.next = t), i.interleaved = t, an(e, n);
  }
  function Di(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, bs(e, n);
    }
  }
  function kc(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var a = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? a = c = h : c = c.next = h, n = n.next;
        } while (n !== null);
        c === null ? a = c = t : c = c.next = t;
      } else a = c = t;
      n = { baseState: i.baseState, firstBaseUpdate: a, lastBaseUpdate: c, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Wi(e, t, n, i) {
    var a = e.updateQueue;
    Wn = !1;
    var c = a.firstBaseUpdate, h = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var y = m, A = y.next;
      y.next = null, h === null ? c = A : h.next = A, h = y;
      var b = e.alternate;
      b !== null && (b = b.updateQueue, m = b.lastBaseUpdate, m !== h && (m === null ? b.firstBaseUpdate = A : m.next = A, b.lastBaseUpdate = y));
    }
    if (c !== null) {
      var _ = a.baseState;
      h = 0, b = A = y = null, m = c;
      do {
        var N = m.lane, U = m.eventTime;
        if ((i & N) === N) {
          b !== null && (b = b.next = {
            eventTime: U,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var X = e, K = m;
            switch (N = t, U = n, K.tag) {
              case 1:
                if (X = K.payload, typeof X == "function") {
                  _ = X.call(U, _, N);
                  break e;
                }
                _ = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = K.payload, N = typeof X == "function" ? X.call(U, _, N) : X, N == null) break e;
                _ = H({}, _, N);
                break e;
              case 2:
                Wn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, N = a.effects, N === null ? a.effects = [m] : N.push(m));
        } else U = { eventTime: U, lane: N, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, b === null ? (A = b = U, y = _) : b = b.next = U, h |= N;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null) break;
          N = m, m = N.next, N.next = null, a.lastBaseUpdate = N, a.shared.pending = null;
        }
      } while (!0);
      if (b === null && (y = _), a.baseState = y, a.firstBaseUpdate = A, a.lastBaseUpdate = b, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          h |= a.lane, a = a.next;
        while (a !== t);
      } else c === null && (a.shared.lanes = 0);
      tr |= h, e.lanes = h, e.memoizedState = _;
    }
  }
  function jc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], a = i.callback;
      if (a !== null) {
        if (i.callback = null, i = n, typeof a != "function") throw Error(o(191, a));
        a.call(i);
      }
    }
  }
  var ml = {}, Jt = An(ml), yl = An(ml), vl = An(ml);
  function Jn(e) {
    if (e === ml) throw Error(o(174));
    return e;
  }
  function vo(e, t) {
    switch (Me(vl, t), Me(yl, e), Me(Jt, ml), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : vt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = vt(t, e);
    }
    Pe(Jt), Me(Jt, t);
  }
  function Mr() {
    Pe(Jt), Pe(yl), Pe(vl);
  }
  function Cc(e) {
    Jn(vl.current);
    var t = Jn(Jt.current), n = vt(t, e.type);
    t !== n && (Me(yl, e), Me(Jt, n));
  }
  function wo(e) {
    yl.current === e && (Pe(Jt), Pe(yl));
  }
  var Te = An(0);
  function Ni(e) {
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
  var ko = [];
  function jo() {
    for (var e = 0; e < ko.length; e++) ko[e]._workInProgressVersionPrimary = null;
    ko.length = 0;
  }
  var bi = be.ReactCurrentDispatcher, Co = be.ReactCurrentBatchConfig, er = 0, $e = null, Ge = null, rt = null, Mi = !1, wl = !1, kl = 0, Eh = 0;
  function ut() {
    throw Error(o(321));
  }
  function Eo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Ot(e[n], t[n])) return !1;
    return !0;
  }
  function So(e, t, n, i, a, c) {
    if (er = c, $e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, bi.current = e === null || e.memoizedState === null ? Dh : Wh, e = n(i, a), wl) {
      c = 0;
      do {
        if (wl = !1, kl = 0, 25 <= c) throw Error(o(301));
        c += 1, rt = Ge = null, t.updateQueue = null, bi.current = Nh, e = n(i, a);
      } while (wl);
    }
    if (bi.current = Pi, t = Ge !== null && Ge.next !== null, er = 0, rt = Ge = $e = null, Mi = !1, t) throw Error(o(300));
    return e;
  }
  function Ao() {
    var e = kl !== 0;
    return kl = 0, e;
  }
  function en() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return rt === null ? $e.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function Rt() {
    if (Ge === null) {
      var e = $e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = rt === null ? $e.memoizedState : rt.next;
    if (t !== null) rt = t, Ge = e;
    else {
      if (e === null) throw Error(o(310));
      Ge = e, e = { memoizedState: Ge.memoizedState, baseState: Ge.baseState, baseQueue: Ge.baseQueue, queue: Ge.queue, next: null }, rt === null ? $e.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function jl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Fo(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = Ge, a = i.baseQueue, c = n.pending;
    if (c !== null) {
      if (a !== null) {
        var h = a.next;
        a.next = c.next, c.next = h;
      }
      i.baseQueue = a = c, n.pending = null;
    }
    if (a !== null) {
      c = a.next, i = i.baseState;
      var m = h = null, y = null, A = c;
      do {
        var b = A.lane;
        if ((er & b) === b) y !== null && (y = y.next = { lane: 0, action: A.action, hasEagerState: A.hasEagerState, eagerState: A.eagerState, next: null }), i = A.hasEagerState ? A.eagerState : e(i, A.action);
        else {
          var _ = {
            lane: b,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          };
          y === null ? (m = y = _, h = i) : y = y.next = _, $e.lanes |= b, tr |= b;
        }
        A = A.next;
      } while (A !== null && A !== c);
      y === null ? h = i : y.next = m, Ot(i, t.memoizedState) || (jt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = y, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        c = a.lane, $e.lanes |= c, tr |= c, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Do(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, a = n.pending, c = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var h = a = a.next;
      do
        c = e(c, h.action), h = h.next;
      while (h !== a);
      Ot(c, t.memoizedState) || (jt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, i];
  }
  function Ec() {
  }
  function Sc(e, t) {
    var n = $e, i = Rt(), a = t(), c = !Ot(i.memoizedState, a);
    if (c && (i.memoizedState = a, jt = !0), i = i.queue, Wo(Dc.bind(null, n, i, e), [e]), i.getSnapshot !== t || c || rt !== null && rt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Cl(9, Fc.bind(null, n, i, a, t), void 0, null), lt === null) throw Error(o(349));
      (er & 30) !== 0 || Ac(n, t, a);
    }
    return a;
  }
  function Ac(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = $e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, $e.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Fc(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Wc(t) && Nc(e);
  }
  function Dc(e, t, n) {
    return n(function() {
      Wc(t) && Nc(e);
    });
  }
  function Wc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ot(e, n);
    } catch {
      return !0;
    }
  }
  function Nc(e) {
    var t = an(e, 1);
    t !== null && Yt(t, e, 1, -1);
  }
  function bc(e) {
    var t = en();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: jl, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fh.bind(null, $e, e), [t.memoizedState, e];
  }
  function Cl(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = $e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, $e.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Mc() {
    return Rt().memoizedState;
  }
  function Bi(e, t, n, i) {
    var a = en();
    $e.flags |= e, a.memoizedState = Cl(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function _i(e, t, n, i) {
    var a = Rt();
    i = i === void 0 ? null : i;
    var c = void 0;
    if (Ge !== null) {
      var h = Ge.memoizedState;
      if (c = h.destroy, i !== null && Eo(i, h.deps)) {
        a.memoizedState = Cl(t, n, c, i);
        return;
      }
    }
    $e.flags |= e, a.memoizedState = Cl(1 | t, n, c, i);
  }
  function Bc(e, t) {
    return Bi(8390656, 8, e, t);
  }
  function Wo(e, t) {
    return _i(2048, 8, e, t);
  }
  function _c(e, t) {
    return _i(4, 2, e, t);
  }
  function Pc(e, t) {
    return _i(4, 4, e, t);
  }
  function zc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Rc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, _i(4, 4, zc.bind(null, t, e), n);
  }
  function No() {
  }
  function Lc(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Eo(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Tc(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Eo(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function $c(e, t, n) {
    return (er & 21) === 0 ? (e.baseState && (e.baseState = !1, jt = !0), e.memoizedState = n) : (Ot(n, t) || (n = gu(), $e.lanes |= n, tr |= n, e.baseState = !0), t);
  }
  function Sh(e, t) {
    var n = Fe;
    Fe = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Co.transition;
    Co.transition = {};
    try {
      e(!1), t();
    } finally {
      Fe = n, Co.transition = i;
    }
  }
  function Ic() {
    return Rt().memoizedState;
  }
  function Ah(e, t, n) {
    var i = _n(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Oc(e)) Uc(t, n);
    else if (n = vc(e, t, n, i), n !== null) {
      var a = xt();
      Yt(n, e, i, a), Hc(n, t, i);
    }
  }
  function Fh(e, t, n) {
    var i = _n(e), a = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Oc(e)) Uc(t, a);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var h = t.lastRenderedState, m = c(h, n);
        if (a.hasEagerState = !0, a.eagerState = m, Ot(m, h)) {
          var y = t.interleaved;
          y === null ? (a.next = a, mo(t)) : (a.next = y.next, y.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = vc(e, t, a, i), n !== null && (a = xt(), Yt(n, e, i, a), Hc(n, t, i));
    }
  }
  function Oc(e) {
    var t = e.alternate;
    return e === $e || t !== null && t === $e;
  }
  function Uc(e, t) {
    wl = Mi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Hc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, bs(e, n);
    }
  }
  var Pi = { readContext: zt, useCallback: ut, useContext: ut, useEffect: ut, useImperativeHandle: ut, useInsertionEffect: ut, useLayoutEffect: ut, useMemo: ut, useReducer: ut, useRef: ut, useState: ut, useDebugValue: ut, useDeferredValue: ut, useTransition: ut, useMutableSource: ut, useSyncExternalStore: ut, useId: ut, unstable_isNewReconciler: !1 }, Dh = { readContext: zt, useCallback: function(e, t) {
    return en().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: zt, useEffect: Bc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Bi(
      4194308,
      4,
      zc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Bi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Bi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = en();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = en();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = Ah.bind(null, $e, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = en();
    return e = { current: e }, t.memoizedState = e;
  }, useState: bc, useDebugValue: No, useDeferredValue: function(e) {
    return en().memoizedState = e;
  }, useTransition: function() {
    var e = bc(!1), t = e[0];
    return e = Sh.bind(null, e[1]), en().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = $e, a = en();
    if (ze) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(o(349));
      (er & 30) !== 0 || Ac(i, t, n);
    }
    a.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return a.queue = c, Bc(Dc.bind(
      null,
      i,
      c,
      e
    ), [e]), i.flags |= 2048, Cl(9, Fc.bind(null, i, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = en(), t = lt.identifierPrefix;
    if (ze) {
      var n = on, i = sn;
      n = (i & ~(1 << 32 - It(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = kl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Eh++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Wh = {
    readContext: zt,
    useCallback: Lc,
    useContext: zt,
    useEffect: Wo,
    useImperativeHandle: Rc,
    useInsertionEffect: _c,
    useLayoutEffect: Pc,
    useMemo: Tc,
    useReducer: Fo,
    useRef: Mc,
    useState: function() {
      return Fo(jl);
    },
    useDebugValue: No,
    useDeferredValue: function(e) {
      var t = Rt();
      return $c(t, Ge.memoizedState, e);
    },
    useTransition: function() {
      var e = Fo(jl)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ec,
    useSyncExternalStore: Sc,
    useId: Ic,
    unstable_isNewReconciler: !1
  }, Nh = { readContext: zt, useCallback: Lc, useContext: zt, useEffect: Wo, useImperativeHandle: Rc, useInsertionEffect: _c, useLayoutEffect: Pc, useMemo: Tc, useReducer: Do, useRef: Mc, useState: function() {
    return Do(jl);
  }, useDebugValue: No, useDeferredValue: function(e) {
    var t = Rt();
    return Ge === null ? t.memoizedState = e : $c(t, Ge.memoizedState, e);
  }, useTransition: function() {
    var e = Do(jl)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: Ec, useSyncExternalStore: Sc, useId: Ic, unstable_isNewReconciler: !1 };
  function Ht(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function bo(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : H({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var zi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Yn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = xt(), a = _n(e), c = un(i, a);
    c.payload = t, n != null && (c.callback = n), t = Nn(e, c, a), t !== null && (Yt(t, e, a, i), Di(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = xt(), a = _n(e), c = un(i, a);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = Nn(e, c, a), t !== null && (Yt(t, e, a, i), Di(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = xt(), i = _n(e), a = un(n, i);
    a.tag = 2, t != null && (a.callback = t), t = Nn(e, a, i), t !== null && (Yt(t, e, i, n), Di(t, e, i));
  } };
  function Vc(e, t, n, i, a, c, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, c, h) : t.prototype && t.prototype.isPureReactComponent ? !ul(n, i) || !ul(a, c) : !0;
  }
  function Qc(e, t, n) {
    var i = !1, a = Fn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = zt(c) : (a = kt(t) ? Kn : at.current, i = t.contextTypes, c = (i = i != null) ? Sr(e, a) : Fn), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = zi, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Yc(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && zi.enqueueReplaceState(t, t.state, null);
  }
  function Mo(e, t, n, i) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, yo(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? a.context = zt(c) : (c = kt(t) ? Kn : at.current, a.context = Sr(e, c)), a.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (bo(e, t, c, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && zi.enqueueReplaceState(a, a.state, null), Wi(e, n, a, i), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Br(e, t) {
    try {
      var n = "", i = t;
      do
        n += ye(i), i = i.return;
      while (i);
      var a = n;
    } catch (c) {
      a = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Bo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function _o(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var bh = typeof WeakMap == "function" ? WeakMap : Map;
  function Xc(e, t, n) {
    n = un(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      Ui || (Ui = !0, Ko = i), _o(e, t);
    }, n;
  }
  function Kc(e, t, n) {
    n = un(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var a = t.value;
      n.payload = function() {
        return i(a);
      }, n.callback = function() {
        _o(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      _o(e, t), typeof i != "function" && (Mn === null ? Mn = /* @__PURE__ */ new Set([this]) : Mn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Zc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new bh();
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(n) || (a.add(n), e = Vh.bind(null, e, t, n), t.then(e, e));
  }
  function Gc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function qc(e, t, n, i, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = un(-1, 1), t.tag = 2, Nn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Mh = be.ReactCurrentOwner, jt = !1;
  function pt(e, t, n, i) {
    t.child = e === null ? yc(t, null, n, i) : Wr(t, e.child, n, i);
  }
  function Jc(e, t, n, i, a) {
    n = n.render;
    var c = t.ref;
    return br(t, a), i = So(e, t, n, i, c, a), n = Ao(), e !== null && !jt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, cn(e, t, a)) : (ze && n && oo(t), t.flags |= 1, pt(e, t, i, a), t.child);
  }
  function ed(e, t, n, i, a) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !na(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, td(e, t, c, i, a)) : (e = Ki(n.type, null, i, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & a) === 0) {
      var h = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ul, n(h, i) && e.ref === t.ref) return cn(e, t, a);
    }
    return t.flags |= 1, e = zn(c, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function td(e, t, n, i, a) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (ul(c, i) && e.ref === t.ref) if (jt = !1, t.pendingProps = i = c, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (jt = !0);
      else return t.lanes = e.lanes, cn(e, t, a);
    }
    return Po(e, t, n, i, a);
  }
  function nd(e, t, n) {
    var i = t.pendingProps, a = i.children, c = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Me(Pr, Bt), Bt |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Me(Pr, Bt), Bt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = c !== null ? c.baseLanes : n, Me(Pr, Bt), Bt |= i;
    }
    else c !== null ? (i = c.baseLanes | n, t.memoizedState = null) : i = n, Me(Pr, Bt), Bt |= i;
    return pt(e, t, a, n), t.child;
  }
  function rd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Po(e, t, n, i, a) {
    var c = kt(n) ? Kn : at.current;
    return c = Sr(t, c), br(t, a), n = So(e, t, n, i, c, a), i = Ao(), e !== null && !jt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, cn(e, t, a)) : (ze && i && oo(t), t.flags |= 1, pt(e, t, n, a), t.child);
  }
  function ld(e, t, n, i, a) {
    if (kt(n)) {
      var c = !0;
      wi(t);
    } else c = !1;
    if (br(t, a), t.stateNode === null) Li(e, t), Qc(t, n, i), Mo(t, n, i, a), i = !0;
    else if (e === null) {
      var h = t.stateNode, m = t.memoizedProps;
      h.props = m;
      var y = h.context, A = n.contextType;
      typeof A == "object" && A !== null ? A = zt(A) : (A = kt(n) ? Kn : at.current, A = Sr(t, A));
      var b = n.getDerivedStateFromProps, _ = typeof b == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      _ || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (m !== i || y !== A) && Yc(t, h, i, A), Wn = !1;
      var N = t.memoizedState;
      h.state = N, Wi(t, i, h, a), y = t.memoizedState, m !== i || N !== y || wt.current || Wn ? (typeof b == "function" && (bo(t, n, b, i), y = t.memoizedState), (m = Wn || Vc(t, n, m, i, N, y, A)) ? (_ || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = y), h.props = i, h.state = y, h.context = A, i = m) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, wc(e, t), m = t.memoizedProps, A = t.type === t.elementType ? m : Ht(t.type, m), h.props = A, _ = t.pendingProps, N = h.context, y = n.contextType, typeof y == "object" && y !== null ? y = zt(y) : (y = kt(n) ? Kn : at.current, y = Sr(t, y));
      var U = n.getDerivedStateFromProps;
      (b = typeof U == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (m !== _ || N !== y) && Yc(t, h, i, y), Wn = !1, N = t.memoizedState, h.state = N, Wi(t, i, h, a);
      var X = t.memoizedState;
      m !== _ || N !== X || wt.current || Wn ? (typeof U == "function" && (bo(t, n, U, i), X = t.memoizedState), (A = Wn || Vc(t, n, A, i, N, X, y) || !1) ? (b || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, X, y), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, X, y)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = X), h.props = i, h.state = X, h.context = y, i = A) : (typeof h.componentDidUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return zo(e, t, n, i, c, a);
  }
  function zo(e, t, n, i, a, c) {
    rd(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return a && uc(t, n, !1), cn(e, t, c);
    i = t.stateNode, Mh.current = t;
    var m = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = Wr(t, e.child, null, c), t.child = Wr(t, null, m, c)) : pt(e, t, m, c), t.memoizedState = i.state, a && uc(t, n, !0), t.child;
  }
  function id(e) {
    var t = e.stateNode;
    t.pendingContext ? oc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && oc(e, t.context, !1), vo(e, t.containerInfo);
  }
  function sd(e, t, n, i, a) {
    return Dr(), fo(a), t.flags |= 256, pt(e, t, n, i), t.child;
  }
  var Ro = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Lo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function od(e, t, n) {
    var i = t.pendingProps, a = Te.current, c = !1, h = (t.flags & 128) !== 0, m;
    if ((m = h) || (m = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), m ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Me(Te, a & 1), e === null)
      return co(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, c ? (i = t.mode, c = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = h) : c = Zi(h, i, 0, null), e = ir(e, i, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Lo(n), t.memoizedState = Ro, e) : To(t, h));
    if (a = e.memoizedState, a !== null && (m = a.dehydrated, m !== null)) return Bh(e, t, h, i, m, a, n);
    if (c) {
      c = i.fallback, h = t.mode, a = e.child, m = a.sibling;
      var y = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = y, t.deletions = null) : (i = zn(a, y), i.subtreeFlags = a.subtreeFlags & 14680064), m !== null ? c = zn(m, c) : (c = ir(c, h, n, null), c.flags |= 2), c.return = t, i.return = t, i.sibling = c, t.child = i, i = c, c = t.child, h = e.child.memoizedState, h = h === null ? Lo(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, c.memoizedState = h, c.childLanes = e.childLanes & ~n, t.memoizedState = Ro, i;
    }
    return c = e.child, e = c.sibling, i = zn(c, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function To(e, t) {
    return t = Zi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ri(e, t, n, i) {
    return i !== null && fo(i), Wr(t, e.child, null, n), e = To(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Bh(e, t, n, i, a, c, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Bo(Error(o(422))), Ri(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = i.fallback, a = t.mode, i = Zi({ mode: "visible", children: i.children }, a, 0, null), c = ir(c, a, h, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, (t.mode & 1) !== 0 && Wr(t, e.child, null, h), t.child.memoizedState = Lo(h), t.memoizedState = Ro, c);
    if ((t.mode & 1) === 0) return Ri(e, t, h, null);
    if (a.data === "$!") {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var m = i.dgst;
      return i = m, c = Error(o(419)), i = Bo(c, i, void 0), Ri(e, t, h, i);
    }
    if (m = (h & e.childLanes) !== 0, jt || m) {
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
        a = (a & (i.suspendedLanes | h)) !== 0 ? 0 : a, a !== 0 && a !== c.retryLane && (c.retryLane = a, an(e, a), Yt(i, e, a, -1));
      }
      return ta(), i = Bo(Error(o(421))), Ri(e, t, h, i);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Qh.bind(null, e), a._reactRetry = t, null) : (e = c.treeContext, Mt = Sn(a.nextSibling), bt = t, ze = !0, Ut = null, e !== null && (_t[Pt++] = sn, _t[Pt++] = on, _t[Pt++] = Zn, sn = e.id, on = e.overflow, Zn = t), t = To(t, i.children), t.flags |= 4096, t);
  }
  function ad(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), go(e.return, t, n);
  }
  function $o(e, t, n, i, a) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: a } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = i, c.tail = n, c.tailMode = a);
  }
  function ud(e, t, n) {
    var i = t.pendingProps, a = i.revealOrder, c = i.tail;
    if (pt(e, t, i.children, n), i = Te.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ad(e, n, t);
        else if (e.tag === 19) ad(e, n, t);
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
    if (Me(Te, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Ni(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), $o(t, !1, a, n, c);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Ni(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        $o(t, !0, n, null, c);
        break;
      case "together":
        $o(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Li(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function cn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), tr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = zn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = zn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function _h(e, t, n) {
    switch (t.tag) {
      case 3:
        id(t), Dr();
        break;
      case 5:
        Cc(t);
        break;
      case 1:
        kt(t.type) && wi(t);
        break;
      case 4:
        vo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, a = t.memoizedProps.value;
        Me(Ai, i._currentValue), i._currentValue = a;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (Me(Te, Te.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? od(e, t, n) : (Me(Te, Te.current & 1), e = cn(e, t, n), e !== null ? e.sibling : null);
        Me(Te, Te.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return ud(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Me(Te, Te.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, nd(e, t, n);
    }
    return cn(e, t, n);
  }
  var cd, Io, dd, fd;
  cd = function(e, t) {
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
  }, Io = function() {
  }, dd = function(e, t, n, i) {
    var a = e.memoizedProps;
    if (a !== i) {
      e = t.stateNode, Jn(Jt.current);
      var c = null;
      switch (n) {
        case "input":
          a = J(e, a), i = J(e, i), c = [];
          break;
        case "select":
          a = H({}, a, { value: void 0 }), i = H({}, i, { value: void 0 }), c = [];
          break;
        case "textarea":
          a = ve(e, a), i = ve(e, i), c = [];
          break;
        default:
          typeof a.onClick != "function" && typeof i.onClick == "function" && (e.onclick = mi);
      }
      ws(n, i);
      var h;
      n = null;
      for (A in a) if (!i.hasOwnProperty(A) && a.hasOwnProperty(A) && a[A] != null) if (A === "style") {
        var m = a[A];
        for (h in m) m.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else A !== "dangerouslySetInnerHTML" && A !== "children" && A !== "suppressContentEditableWarning" && A !== "suppressHydrationWarning" && A !== "autoFocus" && (d.hasOwnProperty(A) ? c || (c = []) : (c = c || []).push(A, null));
      for (A in i) {
        var y = i[A];
        if (m = a != null ? a[A] : void 0, i.hasOwnProperty(A) && y !== m && (y != null || m != null)) if (A === "style") if (m) {
          for (h in m) !m.hasOwnProperty(h) || y && y.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in y) y.hasOwnProperty(h) && m[h] !== y[h] && (n || (n = {}), n[h] = y[h]);
        } else n || (c || (c = []), c.push(
          A,
          n
        )), n = y;
        else A === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, m = m ? m.__html : void 0, y != null && m !== y && (c = c || []).push(A, y)) : A === "children" ? typeof y != "string" && typeof y != "number" || (c = c || []).push(A, "" + y) : A !== "suppressContentEditableWarning" && A !== "suppressHydrationWarning" && (d.hasOwnProperty(A) ? (y != null && A === "onScroll" && _e("scroll", e), c || m === y || (c = [])) : (c = c || []).push(A, y));
      }
      n && (c = c || []).push("style", n);
      var A = c;
      (t.updateQueue = A) && (t.flags |= 4);
    }
  }, fd = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function El(e, t) {
    if (!ze) switch (e.tailMode) {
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
  function ct(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags & 14680064, i |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, i |= a.subtreeFlags, i |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Ph(e, t, n) {
    var i = t.pendingProps;
    switch (ao(t), t.tag) {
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
        return ct(t), null;
      case 1:
        return kt(t.type) && vi(), ct(t), null;
      case 3:
        return i = t.stateNode, Mr(), Pe(wt), Pe(at), jo(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ei(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ut !== null && (qo(Ut), Ut = null))), Io(e, t), ct(t), null;
      case 5:
        wo(t);
        var a = Jn(vl.current);
        if (n = t.type, e !== null && t.stateNode != null) dd(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return ct(t), null;
          }
          if (e = Jn(Jt.current), Ei(t)) {
            i = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (i[qt] = t, i[pl] = c, e = (t.mode & 1) !== 0, n) {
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
                for (a = 0; a < dl.length; a++) _e(dl[a], i);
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
                oe(i, c), _e("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!c.multiple }, _e("invalid", i);
                break;
              case "textarea":
                pe(i, c), _e("invalid", i);
            }
            ws(n, c), a = null;
            for (var h in c) if (c.hasOwnProperty(h)) {
              var m = c[h];
              h === "children" ? typeof m == "string" ? i.textContent !== m && (c.suppressHydrationWarning !== !0 && gi(i.textContent, m, e), a = ["children", m]) : typeof m == "number" && i.textContent !== "" + m && (c.suppressHydrationWarning !== !0 && gi(
                i.textContent,
                m,
                e
              ), a = ["children", "" + m]) : d.hasOwnProperty(h) && m != null && h === "onScroll" && _e("scroll", i);
            }
            switch (n) {
              case "input":
                M(i), Y(i, c, !0);
                break;
              case "textarea":
                M(i), nt(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (i.onclick = mi);
            }
            i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ft(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[qt] = t, e[pl] = i, cd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = ks(n, i), n) {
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
                  for (a = 0; a < dl.length; a++) _e(dl[a], e);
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
                  oe(e, i), a = J(e, i), _e("invalid", e);
                  break;
                case "option":
                  a = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, a = H({}, i, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  pe(e, i), a = ve(e, i), _e("invalid", e);
                  break;
                default:
                  a = i;
              }
              ws(n, a), m = a;
              for (c in m) if (m.hasOwnProperty(c)) {
                var y = m[c];
                c === "style" ? tu(e, y) : c === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && Kl(e, y)) : c === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && nn(e, y) : typeof y == "number" && nn(e, "" + y) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? y != null && c === "onScroll" && _e("scroll", e) : y != null && Ne(e, c, y, h));
              }
              switch (n) {
                case "input":
                  M(e), Y(e, i, !1);
                  break;
                case "textarea":
                  M(e), nt(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + ge(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, c = i.value, c != null ? Qe(e, !!i.multiple, c, !1) : i.defaultValue != null && Qe(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = mi);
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
        return ct(t), null;
      case 6:
        if (e && t.stateNode != null) fd(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Jn(vl.current), Jn(Jt.current), Ei(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[qt] = t, (c = i.nodeValue !== n) && (e = bt, e !== null)) switch (e.tag) {
              case 3:
                gi(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && gi(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[qt] = t, t.stateNode = i;
        }
        return ct(t), null;
      case 13:
        if (Pe(Te), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ze && Mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) xc(), Dr(), t.flags |= 98560, c = !1;
          else if (c = Ei(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[qt] = t;
            } else Dr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ct(t), c = !1;
          } else Ut !== null && (qo(Ut), Ut = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Te.current & 1) !== 0 ? qe === 0 && (qe = 3) : ta())), t.updateQueue !== null && (t.flags |= 4), ct(t), null);
      case 4:
        return Mr(), Io(e, t), e === null && fl(t.stateNode.containerInfo), ct(t), null;
      case 10:
        return xo(t.type._context), ct(t), null;
      case 17:
        return kt(t.type) && vi(), ct(t), null;
      case 19:
        if (Pe(Te), c = t.memoizedState, c === null) return ct(t), null;
        if (i = (t.flags & 128) !== 0, h = c.rendering, h === null) if (i) El(c, !1);
        else {
          if (qe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Ni(e), h !== null) {
              for (t.flags |= 128, El(c, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) c = n, e = i, c.flags &= 14680066, h = c.alternate, h === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = h.childLanes, c.lanes = h.lanes, c.child = h.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = h.memoizedProps, c.memoizedState = h.memoizedState, c.updateQueue = h.updateQueue, c.type = h.type, e = h.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Me(Te, Te.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Ye() > zr && (t.flags |= 128, i = !0, El(c, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Ni(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), El(c, !0), c.tail === null && c.tailMode === "hidden" && !h.alternate && !ze) return ct(t), null;
          } else 2 * Ye() - c.renderingStartTime > zr && n !== 1073741824 && (t.flags |= 128, i = !0, El(c, !1), t.lanes = 4194304);
          c.isBackwards ? (h.sibling = t.child, t.child = h) : (n = c.last, n !== null ? n.sibling = h : t.child = h, c.last = h);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Ye(), t.sibling = null, n = Te.current, Me(Te, i ? n & 1 | 2 : n & 1), t) : (ct(t), null);
      case 22:
      case 23:
        return ea(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Bt & 1073741824) !== 0 && (ct(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ct(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function zh(e, t) {
    switch (ao(t), t.tag) {
      case 1:
        return kt(t.type) && vi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Mr(), Pe(wt), Pe(at), jo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return wo(t), null;
      case 13:
        if (Pe(Te), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Dr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Pe(Te), null;
      case 4:
        return Mr(), null;
      case 10:
        return xo(t.type._context), null;
      case 22:
      case 23:
        return ea(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ti = !1, dt = !1, Rh = typeof WeakSet == "function" ? WeakSet : Set, Q = null;
  function _r(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Oe(e, t, i);
    }
    else n.current = null;
  }
  function Oo(e, t, n) {
    try {
      n();
    } catch (i) {
      Oe(e, t, i);
    }
  }
  var hd = !1;
  function Lh(e, t) {
    if (Js = ii, e = Vu(), Vs(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset, c = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var h = 0, m = -1, y = -1, A = 0, b = 0, _ = e, N = null;
          t: for (; ; ) {
            for (var U; _ !== n || a !== 0 && _.nodeType !== 3 || (m = h + a), _ !== c || i !== 0 && _.nodeType !== 3 || (y = h + i), _.nodeType === 3 && (h += _.nodeValue.length), (U = _.firstChild) !== null; )
              N = _, _ = U;
            for (; ; ) {
              if (_ === e) break t;
              if (N === n && ++A === a && (m = h), N === c && ++b === i && (y = h), (U = _.nextSibling) !== null) break;
              _ = N, N = _.parentNode;
            }
            _ = U;
          }
          n = m === -1 || y === -1 ? null : { start: m, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (eo = { focusedElem: e, selectionRange: n }, ii = !1, Q = t; Q !== null; ) if (t = Q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Q = e;
    else for (; Q !== null; ) {
      t = Q;
      try {
        var X = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (X !== null) {
              var K = X.memoizedProps, Xe = X.memoizedState, j = t.stateNode, v = j.getSnapshotBeforeUpdate(t.elementType === t.type ? K : Ht(t.type, K), Xe);
              j.__reactInternalSnapshotBeforeUpdate = v;
            }
            break;
          case 3:
            var E = t.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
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
        Oe(t, t.return, L);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Q = e;
        break;
      }
      Q = t.return;
    }
    return X = hd, hd = !1, X;
  }
  function Sl(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & e) === e) {
          var c = a.destroy;
          a.destroy = void 0, c !== void 0 && Oo(t, n, c);
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function $i(e, t) {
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
  function Uo(e) {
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
  function pd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[qt], delete t[pl], delete t[lo], delete t[wh], delete t[kh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function xd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function gd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || xd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ho(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mi));
    else if (i !== 4 && (e = e.child, e !== null)) for (Ho(e, t, n), e = e.sibling; e !== null; ) Ho(e, t, n), e = e.sibling;
  }
  function Vo(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (Vo(e, t, n), e = e.sibling; e !== null; ) Vo(e, t, n), e = e.sibling;
  }
  var st = null, Vt = !1;
  function bn(e, t, n) {
    for (n = n.child; n !== null; ) md(e, t, n), n = n.sibling;
  }
  function md(e, t, n) {
    if (Gt && typeof Gt.onCommitFiberUnmount == "function") try {
      Gt.onCommitFiberUnmount(Jl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || _r(n, t);
      case 6:
        var i = st, a = Vt;
        st = null, bn(e, t, n), st = i, Vt = a, st !== null && (Vt ? (e = st, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : st.removeChild(n.stateNode));
        break;
      case 18:
        st !== null && (Vt ? (e = st, n = n.stateNode, e.nodeType === 8 ? ro(e.parentNode, n) : e.nodeType === 1 && ro(e, n), rl(e)) : ro(st, n.stateNode));
        break;
      case 4:
        i = st, a = Vt, st = n.stateNode.containerInfo, Vt = !0, bn(e, t, n), st = i, Vt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          a = i = i.next;
          do {
            var c = a, h = c.destroy;
            c = c.tag, h !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Oo(n, t, h), a = a.next;
          } while (a !== i);
        }
        bn(e, t, n);
        break;
      case 1:
        if (!dt && (_r(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (m) {
          Oe(n, t, m);
        }
        bn(e, t, n);
        break;
      case 21:
        bn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (dt = (i = dt) || n.memoizedState !== null, bn(e, t, n), dt = i) : bn(e, t, n);
        break;
      default:
        bn(e, t, n);
    }
  }
  function yd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Rh()), t.forEach(function(i) {
        var a = Yh.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(a, a));
      });
    }
  }
  function Qt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var a = n[i];
      try {
        var c = e, h = t, m = h;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              st = m.stateNode, Vt = !1;
              break e;
            case 3:
              st = m.stateNode.containerInfo, Vt = !0;
              break e;
            case 4:
              st = m.stateNode.containerInfo, Vt = !0;
              break e;
          }
          m = m.return;
        }
        if (st === null) throw Error(o(160));
        md(c, h, a), st = null, Vt = !1;
        var y = a.alternate;
        y !== null && (y.return = null), a.return = null;
      } catch (A) {
        Oe(a, t, A);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) vd(t, e), t = t.sibling;
  }
  function vd(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Qt(t, e), tn(e), i & 4) {
          try {
            Sl(3, e, e.return), $i(3, e);
          } catch (K) {
            Oe(e, e.return, K);
          }
          try {
            Sl(5, e, e.return);
          } catch (K) {
            Oe(e, e.return, K);
          }
        }
        break;
      case 1:
        Qt(t, e), tn(e), i & 512 && n !== null && _r(n, n.return);
        break;
      case 5:
        if (Qt(t, e), tn(e), i & 512 && n !== null && _r(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            nn(a, "");
          } catch (K) {
            Oe(e, e.return, K);
          }
        }
        if (i & 4 && (a = e.stateNode, a != null)) {
          var c = e.memoizedProps, h = n !== null ? n.memoizedProps : c, m = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            m === "input" && c.type === "radio" && c.name != null && ee(a, c), ks(m, h);
            var A = ks(m, c);
            for (h = 0; h < y.length; h += 2) {
              var b = y[h], _ = y[h + 1];
              b === "style" ? tu(a, _) : b === "dangerouslySetInnerHTML" ? Kl(a, _) : b === "children" ? nn(a, _) : Ne(a, b, _, A);
            }
            switch (m) {
              case "input":
                G(a, c);
                break;
              case "textarea":
                De(a, c);
                break;
              case "select":
                var N = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!c.multiple;
                var U = c.value;
                U != null ? Qe(a, !!c.multiple, U, !1) : N !== !!c.multiple && (c.defaultValue != null ? Qe(
                  a,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Qe(a, !!c.multiple, c.multiple ? [] : "", !1));
            }
            a[pl] = c;
          } catch (K) {
            Oe(e, e.return, K);
          }
        }
        break;
      case 6:
        if (Qt(t, e), tn(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, c = e.memoizedProps;
          try {
            a.nodeValue = c;
          } catch (K) {
            Oe(e, e.return, K);
          }
        }
        break;
      case 3:
        if (Qt(t, e), tn(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          rl(t.containerInfo);
        } catch (K) {
          Oe(e, e.return, K);
        }
        break;
      case 4:
        Qt(t, e), tn(e);
        break;
      case 13:
        Qt(t, e), tn(e), a = e.child, a.flags & 8192 && (c = a.memoizedState !== null, a.stateNode.isHidden = c, !c || a.alternate !== null && a.alternate.memoizedState !== null || (Xo = Ye())), i & 4 && yd(e);
        break;
      case 22:
        if (b = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (A = dt) || b, Qt(t, e), dt = A) : Qt(t, e), tn(e), i & 8192) {
          if (A = e.memoizedState !== null, (e.stateNode.isHidden = A) && !b && (e.mode & 1) !== 0) for (Q = e, b = e.child; b !== null; ) {
            for (_ = Q = b; Q !== null; ) {
              switch (N = Q, U = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Sl(4, N, N.return);
                  break;
                case 1:
                  _r(N, N.return);
                  var X = N.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    i = N, n = N.return;
                    try {
                      t = i, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (K) {
                      Oe(i, n, K);
                    }
                  }
                  break;
                case 5:
                  _r(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    jd(_);
                    continue;
                  }
              }
              U !== null ? (U.return = N, Q = U) : jd(_);
            }
            b = b.sibling;
          }
          e: for (b = null, _ = e; ; ) {
            if (_.tag === 5) {
              if (b === null) {
                b = _;
                try {
                  a = _.stateNode, A ? (c = a.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (m = _.stateNode, y = _.memoizedProps.style, h = y != null && y.hasOwnProperty("display") ? y.display : null, m.style.display = eu("display", h));
                } catch (K) {
                  Oe(e, e.return, K);
                }
              }
            } else if (_.tag === 6) {
              if (b === null) try {
                _.stateNode.nodeValue = A ? "" : _.memoizedProps;
              } catch (K) {
                Oe(e, e.return, K);
              }
            } else if ((_.tag !== 22 && _.tag !== 23 || _.memoizedState === null || _ === e) && _.child !== null) {
              _.child.return = _, _ = _.child;
              continue;
            }
            if (_ === e) break e;
            for (; _.sibling === null; ) {
              if (_.return === null || _.return === e) break e;
              b === _ && (b = null), _ = _.return;
            }
            b === _ && (b = null), _.sibling.return = _.return, _ = _.sibling;
          }
        }
        break;
      case 19:
        Qt(t, e), tn(e), i & 4 && yd(e);
        break;
      case 21:
        break;
      default:
        Qt(
          t,
          e
        ), tn(e);
    }
  }
  function tn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (xd(n)) {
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
            i.flags & 32 && (nn(a, ""), i.flags &= -33);
            var c = gd(e);
            Vo(e, c, a);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, m = gd(e);
            Ho(e, m, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (y) {
        Oe(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Th(e, t, n) {
    Q = e, wd(e);
  }
  function wd(e, t, n) {
    for (var i = (e.mode & 1) !== 0; Q !== null; ) {
      var a = Q, c = a.child;
      if (a.tag === 22 && i) {
        var h = a.memoizedState !== null || Ti;
        if (!h) {
          var m = a.alternate, y = m !== null && m.memoizedState !== null || dt;
          m = Ti;
          var A = dt;
          if (Ti = h, (dt = y) && !A) for (Q = a; Q !== null; ) h = Q, y = h.child, h.tag === 22 && h.memoizedState !== null ? Cd(a) : y !== null ? (y.return = h, Q = y) : Cd(a);
          for (; c !== null; ) Q = c, wd(c), c = c.sibling;
          Q = a, Ti = m, dt = A;
        }
        kd(e);
      } else (a.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = a, Q = c) : kd(e);
    }
  }
  function kd(e) {
    for (; Q !== null; ) {
      var t = Q;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || $i(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) i.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : Ht(t.type, n.memoizedProps);
                i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && jc(t, c, i);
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
                jc(t, h, n);
              }
              break;
            case 5:
              var m = t.stateNode;
              if (n === null && t.flags & 4) {
                n = m;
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
                var A = t.alternate;
                if (A !== null) {
                  var b = A.memoizedState;
                  if (b !== null) {
                    var _ = b.dehydrated;
                    _ !== null && rl(_);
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
          dt || t.flags & 512 && Uo(t);
        } catch (N) {
          Oe(t, t.return, N);
        }
      }
      if (t === e) {
        Q = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, Q = n;
        break;
      }
      Q = t.return;
    }
  }
  function jd(e) {
    for (; Q !== null; ) {
      var t = Q;
      if (t === e) {
        Q = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, Q = n;
        break;
      }
      Q = t.return;
    }
  }
  function Cd(e) {
    for (; Q !== null; ) {
      var t = Q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              $i(4, t);
            } catch (y) {
              Oe(t, n, y);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var a = t.return;
              try {
                i.componentDidMount();
              } catch (y) {
                Oe(t, a, y);
              }
            }
            var c = t.return;
            try {
              Uo(t);
            } catch (y) {
              Oe(t, c, y);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Uo(t);
            } catch (y) {
              Oe(t, h, y);
            }
        }
      } catch (y) {
        Oe(t, t.return, y);
      }
      if (t === e) {
        Q = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, Q = m;
        break;
      }
      Q = t.return;
    }
  }
  var $h = Math.ceil, Ii = be.ReactCurrentDispatcher, Qo = be.ReactCurrentOwner, Lt = be.ReactCurrentBatchConfig, Ce = 0, lt = null, Ze = null, ot = 0, Bt = 0, Pr = An(0), qe = 0, Al = null, tr = 0, Oi = 0, Yo = 0, Fl = null, Ct = null, Xo = 0, zr = 1 / 0, dn = null, Ui = !1, Ko = null, Mn = null, Hi = !1, Bn = null, Vi = 0, Dl = 0, Zo = null, Qi = -1, Yi = 0;
  function xt() {
    return (Ce & 6) !== 0 ? Ye() : Qi !== -1 ? Qi : Qi = Ye();
  }
  function _n(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && ot !== 0 ? ot & -ot : Ch.transition !== null ? (Yi === 0 && (Yi = gu()), Yi) : (e = Fe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Su(e.type)), e);
  }
  function Yt(e, t, n, i) {
    if (50 < Dl) throw Dl = 0, Zo = null, Error(o(185));
    qr(e, n, i), ((Ce & 2) === 0 || e !== lt) && (e === lt && ((Ce & 2) === 0 && (Oi |= n), qe === 4 && Pn(e, ot)), Et(e, i), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (zr = Ye() + 500, ki && Dn()));
  }
  function Et(e, t) {
    var n = e.callbackNode;
    Cf(e, t);
    var i = ni(e, e === lt ? ot : 0);
    if (i === 0) n !== null && hu(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && hu(n), t === 1) e.tag === 0 ? jh(Sd.bind(null, e)) : cc(Sd.bind(null, e)), yh(function() {
        (Ce & 6) === 0 && Dn();
      }), n = null;
      else {
        switch (mu(i)) {
          case 1:
            n = Ds;
            break;
          case 4:
            n = pu;
            break;
          case 16:
            n = ql;
            break;
          case 536870912:
            n = xu;
            break;
          default:
            n = ql;
        }
        n = Bd(n, Ed.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ed(e, t) {
    if (Qi = -1, Yi = 0, (Ce & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (Rr() && e.callbackNode !== n) return null;
    var i = ni(e, e === lt ? ot : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Xi(e, i);
    else {
      t = i;
      var a = Ce;
      Ce |= 2;
      var c = Fd();
      (lt !== e || ot !== t) && (dn = null, zr = Ye() + 500, rr(e, t));
      do
        try {
          Uh();
          break;
        } catch (m) {
          Ad(e, m);
        }
      while (!0);
      po(), Ii.current = c, Ce = a, Ze !== null ? t = 0 : (lt = null, ot = 0, t = qe);
    }
    if (t !== 0) {
      if (t === 2 && (a = Ws(e), a !== 0 && (i = a, t = Go(e, a))), t === 1) throw n = Al, rr(e, 0), Pn(e, i), Et(e, Ye()), n;
      if (t === 6) Pn(e, i);
      else {
        if (a = e.current.alternate, (i & 30) === 0 && !Ih(a) && (t = Xi(e, i), t === 2 && (c = Ws(e), c !== 0 && (i = c, t = Go(e, c))), t === 1)) throw n = Al, rr(e, 0), Pn(e, i), Et(e, Ye()), n;
        switch (e.finishedWork = a, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            lr(e, Ct, dn);
            break;
          case 3:
            if (Pn(e, i), (i & 130023424) === i && (t = Xo + 500 - Ye(), 10 < t)) {
              if (ni(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & i) !== i) {
                xt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = no(lr.bind(null, e, Ct, dn), t);
              break;
            }
            lr(e, Ct, dn);
            break;
          case 4:
            if (Pn(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, a = -1; 0 < i; ) {
              var h = 31 - It(i);
              c = 1 << h, h = t[h], h > a && (a = h), i &= ~c;
            }
            if (i = a, i = Ye() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * $h(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = no(lr.bind(null, e, Ct, dn), i);
              break;
            }
            lr(e, Ct, dn);
            break;
          case 5:
            lr(e, Ct, dn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Et(e, Ye()), e.callbackNode === n ? Ed.bind(null, e) : null;
  }
  function Go(e, t) {
    var n = Fl;
    return e.current.memoizedState.isDehydrated && (rr(e, t).flags |= 256), e = Xi(e, t), e !== 2 && (t = Ct, Ct = n, t !== null && qo(t)), e;
  }
  function qo(e) {
    Ct === null ? Ct = e : Ct.push.apply(Ct, e);
  }
  function Ih(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var a = n[i], c = a.getSnapshot;
          a = a.value;
          try {
            if (!Ot(c(), a)) return !1;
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
  function Pn(e, t) {
    for (t &= ~Yo, t &= ~Oi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - It(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function Sd(e) {
    if ((Ce & 6) !== 0) throw Error(o(327));
    Rr();
    var t = ni(e, 0);
    if ((t & 1) === 0) return Et(e, Ye()), null;
    var n = Xi(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Ws(e);
      i !== 0 && (t = i, n = Go(e, i));
    }
    if (n === 1) throw n = Al, rr(e, 0), Pn(e, t), Et(e, Ye()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, lr(e, Ct, dn), Et(e, Ye()), null;
  }
  function Jo(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (zr = Ye() + 500, ki && Dn());
    }
  }
  function nr(e) {
    Bn !== null && Bn.tag === 0 && (Ce & 6) === 0 && Rr();
    var t = Ce;
    Ce |= 1;
    var n = Lt.transition, i = Fe;
    try {
      if (Lt.transition = null, Fe = 1, e) return e();
    } finally {
      Fe = i, Lt.transition = n, Ce = t, (Ce & 6) === 0 && Dn();
    }
  }
  function ea() {
    Bt = Pr.current, Pe(Pr);
  }
  function rr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, mh(n)), Ze !== null) for (n = Ze.return; n !== null; ) {
      var i = n;
      switch (ao(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && vi();
          break;
        case 3:
          Mr(), Pe(wt), Pe(at), jo();
          break;
        case 5:
          wo(i);
          break;
        case 4:
          Mr();
          break;
        case 13:
          Pe(Te);
          break;
        case 19:
          Pe(Te);
          break;
        case 10:
          xo(i.type._context);
          break;
        case 22:
        case 23:
          ea();
      }
      n = n.return;
    }
    if (lt = e, Ze = e = zn(e.current, null), ot = Bt = t, qe = 0, Al = null, Yo = Oi = tr = 0, Ct = Fl = null, qn !== null) {
      for (t = 0; t < qn.length; t++) if (n = qn[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var a = i.next, c = n.pending;
        if (c !== null) {
          var h = c.next;
          c.next = a, i.next = h;
        }
        n.pending = i;
      }
      qn = null;
    }
    return e;
  }
  function Ad(e, t) {
    do {
      var n = Ze;
      try {
        if (po(), bi.current = Pi, Mi) {
          for (var i = $e.memoizedState; i !== null; ) {
            var a = i.queue;
            a !== null && (a.pending = null), i = i.next;
          }
          Mi = !1;
        }
        if (er = 0, rt = Ge = $e = null, wl = !1, kl = 0, Qo.current = null, n === null || n.return === null) {
          qe = 1, Al = t, Ze = null;
          break;
        }
        e: {
          var c = e, h = n.return, m = n, y = t;
          if (t = ot, m.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var A = y, b = m, _ = b.tag;
            if ((b.mode & 1) === 0 && (_ === 0 || _ === 11 || _ === 15)) {
              var N = b.alternate;
              N ? (b.updateQueue = N.updateQueue, b.memoizedState = N.memoizedState, b.lanes = N.lanes) : (b.updateQueue = null, b.memoizedState = null);
            }
            var U = Gc(h);
            if (U !== null) {
              U.flags &= -257, qc(U, h, m, c, t), U.mode & 1 && Zc(c, A, t), t = U, y = A;
              var X = t.updateQueue;
              if (X === null) {
                var K = /* @__PURE__ */ new Set();
                K.add(y), t.updateQueue = K;
              } else X.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Zc(c, A, t), ta();
                break e;
              }
              y = Error(o(426));
            }
          } else if (ze && m.mode & 1) {
            var Xe = Gc(h);
            if (Xe !== null) {
              (Xe.flags & 65536) === 0 && (Xe.flags |= 256), qc(Xe, h, m, c, t), fo(Br(y, m));
              break e;
            }
          }
          c = y = Br(y, m), qe !== 4 && (qe = 2), Fl === null ? Fl = [c] : Fl.push(c), c = h;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var j = Xc(c, y, t);
                kc(c, j);
                break e;
              case 1:
                m = y;
                var v = c.type, E = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (Mn === null || !Mn.has(E)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var L = Kc(c, m, t);
                  kc(c, L);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Wd(n);
      } catch (q) {
        t = q, Ze === n && n !== null && (Ze = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Fd() {
    var e = Ii.current;
    return Ii.current = Pi, e === null ? Pi : e;
  }
  function ta() {
    (qe === 0 || qe === 3 || qe === 2) && (qe = 4), lt === null || (tr & 268435455) === 0 && (Oi & 268435455) === 0 || Pn(lt, ot);
  }
  function Xi(e, t) {
    var n = Ce;
    Ce |= 2;
    var i = Fd();
    (lt !== e || ot !== t) && (dn = null, rr(e, t));
    do
      try {
        Oh();
        break;
      } catch (a) {
        Ad(e, a);
      }
    while (!0);
    if (po(), Ce = n, Ii.current = i, Ze !== null) throw Error(o(261));
    return lt = null, ot = 0, qe;
  }
  function Oh() {
    for (; Ze !== null; ) Dd(Ze);
  }
  function Uh() {
    for (; Ze !== null && !pf(); ) Dd(Ze);
  }
  function Dd(e) {
    var t = Md(e.alternate, e, Bt);
    e.memoizedProps = e.pendingProps, t === null ? Wd(e) : Ze = t, Qo.current = null;
  }
  function Wd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ph(n, t, Bt), n !== null) {
          Ze = n;
          return;
        }
      } else {
        if (n = zh(n, t), n !== null) {
          n.flags &= 32767, Ze = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          qe = 6, Ze = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ze = t;
        return;
      }
      Ze = t = e;
    } while (t !== null);
    qe === 0 && (qe = 5);
  }
  function lr(e, t, n) {
    var i = Fe, a = Lt.transition;
    try {
      Lt.transition = null, Fe = 1, Hh(e, t, n, i);
    } finally {
      Lt.transition = a, Fe = i;
    }
    return null;
  }
  function Hh(e, t, n, i) {
    do
      Rr();
    while (Bn !== null);
    if ((Ce & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (Ef(e, c), e === lt && (Ze = lt = null, ot = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Hi || (Hi = !0, Bd(ql, function() {
      return Rr(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = Lt.transition, Lt.transition = null;
      var h = Fe;
      Fe = 1;
      var m = Ce;
      Ce |= 4, Qo.current = null, Lh(e, n), vd(n, e), ch(eo), ii = !!Js, eo = Js = null, e.current = n, Th(n), xf(), Ce = m, Fe = h, Lt.transition = c;
    } else e.current = n;
    if (Hi && (Hi = !1, Bn = e, Vi = a), c = e.pendingLanes, c === 0 && (Mn = null), yf(n.stateNode), Et(e, Ye()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ui) throw Ui = !1, e = Ko, Ko = null, e;
    return (Vi & 1) !== 0 && e.tag !== 0 && Rr(), c = e.pendingLanes, (c & 1) !== 0 ? e === Zo ? Dl++ : (Dl = 0, Zo = e) : Dl = 0, Dn(), null;
  }
  function Rr() {
    if (Bn !== null) {
      var e = mu(Vi), t = Lt.transition, n = Fe;
      try {
        if (Lt.transition = null, Fe = 16 > e ? 16 : e, Bn === null) var i = !1;
        else {
          if (e = Bn, Bn = null, Vi = 0, (Ce & 6) !== 0) throw Error(o(331));
          var a = Ce;
          for (Ce |= 4, Q = e.current; Q !== null; ) {
            var c = Q, h = c.child;
            if ((Q.flags & 16) !== 0) {
              var m = c.deletions;
              if (m !== null) {
                for (var y = 0; y < m.length; y++) {
                  var A = m[y];
                  for (Q = A; Q !== null; ) {
                    var b = Q;
                    switch (b.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Sl(8, b, c);
                    }
                    var _ = b.child;
                    if (_ !== null) _.return = b, Q = _;
                    else for (; Q !== null; ) {
                      b = Q;
                      var N = b.sibling, U = b.return;
                      if (pd(b), b === A) {
                        Q = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = U, Q = N;
                        break;
                      }
                      Q = U;
                    }
                  }
                }
                var X = c.alternate;
                if (X !== null) {
                  var K = X.child;
                  if (K !== null) {
                    X.child = null;
                    do {
                      var Xe = K.sibling;
                      K.sibling = null, K = Xe;
                    } while (K !== null);
                  }
                }
                Q = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && h !== null) h.return = c, Q = h;
            else e: for (; Q !== null; ) {
              if (c = Q, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  Sl(9, c, c.return);
              }
              var j = c.sibling;
              if (j !== null) {
                j.return = c.return, Q = j;
                break e;
              }
              Q = c.return;
            }
          }
          var v = e.current;
          for (Q = v; Q !== null; ) {
            h = Q;
            var E = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && E !== null) E.return = h, Q = E;
            else e: for (h = v; Q !== null; ) {
              if (m = Q, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    $i(9, m);
                }
              } catch (q) {
                Oe(m, m.return, q);
              }
              if (m === h) {
                Q = null;
                break e;
              }
              var L = m.sibling;
              if (L !== null) {
                L.return = m.return, Q = L;
                break e;
              }
              Q = m.return;
            }
          }
          if (Ce = a, Dn(), Gt && typeof Gt.onPostCommitFiberRoot == "function") try {
            Gt.onPostCommitFiberRoot(Jl, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        Fe = n, Lt.transition = t;
      }
    }
    return !1;
  }
  function Nd(e, t, n) {
    t = Br(n, t), t = Xc(e, t, 1), e = Nn(e, t, 1), t = xt(), e !== null && (qr(e, 1, t), Et(e, t));
  }
  function Oe(e, t, n) {
    if (e.tag === 3) Nd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Nd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Mn === null || !Mn.has(i))) {
          e = Br(n, e), e = Kc(t, e, 1), t = Nn(t, e, 1), e = xt(), t !== null && (qr(t, 1, e), Et(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Vh(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = xt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ot & n) === n && (qe === 4 || qe === 3 && (ot & 130023424) === ot && 500 > Ye() - Xo ? rr(e, 0) : Yo |= n), Et(e, t);
  }
  function bd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ti, ti <<= 1, (ti & 130023424) === 0 && (ti = 4194304)));
    var n = xt();
    e = an(e, t), e !== null && (qr(e, t, n), Et(e, n));
  }
  function Qh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), bd(e, n);
  }
  function Yh(e, t) {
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
    i !== null && i.delete(t), bd(e, n);
  }
  var Md;
  Md = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || wt.current) jt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return jt = !1, _h(e, t, n);
      jt = (e.flags & 131072) !== 0;
    }
    else jt = !1, ze && (t.flags & 1048576) !== 0 && dc(t, Ci, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        Li(e, t), e = t.pendingProps;
        var a = Sr(t, at.current);
        br(t, n), a = So(null, t, i, e, a, n);
        var c = Ao();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, kt(i) ? (c = !0, wi(t)) : c = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, yo(t), a.updater = zi, t.stateNode = a, a._reactInternals = t, Mo(t, i, e, n), t = zo(null, t, i, !0, c, n)) : (t.tag = 0, ze && c && oo(t), pt(null, t, a, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (Li(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = Kh(i), e = Ht(i, e), a) {
            case 0:
              t = Po(null, t, i, e, n);
              break e;
            case 1:
              t = ld(null, t, i, e, n);
              break e;
            case 11:
              t = Jc(null, t, i, e, n);
              break e;
            case 14:
              t = ed(null, t, i, Ht(i.type, e), n);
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
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ht(i, a), Po(e, t, i, a, n);
      case 1:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ht(i, a), ld(e, t, i, a, n);
      case 3:
        e: {
          if (id(t), e === null) throw Error(o(387));
          i = t.pendingProps, c = t.memoizedState, a = c.element, wc(e, t), Wi(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, c.isDehydrated) if (c = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            a = Br(Error(o(423)), t), t = sd(e, t, i, n, a);
            break e;
          } else if (i !== a) {
            a = Br(Error(o(424)), t), t = sd(e, t, i, n, a);
            break e;
          } else for (Mt = Sn(t.stateNode.containerInfo.firstChild), bt = t, ze = !0, Ut = null, n = yc(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Dr(), i === a) {
              t = cn(e, t, n);
              break e;
            }
            pt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Cc(t), e === null && co(t), i = t.type, a = t.pendingProps, c = e !== null ? e.memoizedProps : null, h = a.children, to(i, a) ? h = null : c !== null && to(i, c) && (t.flags |= 32), rd(e, t), pt(e, t, h, n), t.child;
      case 6:
        return e === null && co(t), null;
      case 13:
        return od(e, t, n);
      case 4:
        return vo(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Wr(t, null, i, n) : pt(e, t, i, n), t.child;
      case 11:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ht(i, a), Jc(e, t, i, a, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, a = t.pendingProps, c = t.memoizedProps, h = a.value, Me(Ai, i._currentValue), i._currentValue = h, c !== null) if (Ot(c.value, h)) {
            if (c.children === a.children && !wt.current) {
              t = cn(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var m = c.dependencies;
            if (m !== null) {
              h = c.child;
              for (var y = m.firstContext; y !== null; ) {
                if (y.context === i) {
                  if (c.tag === 1) {
                    y = un(-1, n & -n), y.tag = 2;
                    var A = c.updateQueue;
                    if (A !== null) {
                      A = A.shared;
                      var b = A.pending;
                      b === null ? y.next = y : (y.next = b.next, b.next = y), A.pending = y;
                    }
                  }
                  c.lanes |= n, y = c.alternate, y !== null && (y.lanes |= n), go(
                    c.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (c.tag === 10) h = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (h = c.return, h === null) throw Error(o(341));
              h.lanes |= n, m = h.alternate, m !== null && (m.lanes |= n), go(h, n, t), h = c.sibling;
            } else h = c.child;
            if (h !== null) h.return = c;
            else for (h = c; h !== null; ) {
              if (h === t) {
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
          pt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, i = t.pendingProps.children, br(t, n), a = zt(a), i = i(a), t.flags |= 1, pt(e, t, i, n), t.child;
      case 14:
        return i = t.type, a = Ht(i, t.pendingProps), a = Ht(i.type, a), ed(e, t, i, a, n);
      case 15:
        return td(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : Ht(i, a), Li(e, t), t.tag = 1, kt(i) ? (e = !0, wi(t)) : e = !1, br(t, n), Qc(t, i, a), Mo(t, i, a, n), zo(null, t, i, !0, e, n);
      case 19:
        return ud(e, t, n);
      case 22:
        return nd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Bd(e, t) {
    return fu(e, t);
  }
  function Xh(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Tt(e, t, n, i) {
    return new Xh(e, t, n, i);
  }
  function na(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Kh(e) {
    if (typeof e == "function") return na(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ve) return 11;
      if (e === Wt) return 14;
    }
    return 2;
  }
  function zn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Tt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ki(e, t, n, i, a, c) {
    var h = 2;
    if (i = e, typeof e == "function") na(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case xe:
        return ir(n.children, a, c, t);
      case te:
        h = 8, a |= 8;
        break;
      case Je:
        return e = Tt(12, n, t, a | 2), e.elementType = Je, e.lanes = c, e;
      case Ke:
        return e = Tt(13, n, t, a), e.elementType = Ke, e.lanes = c, e;
      case Ie:
        return e = Tt(19, n, t, a), e.elementType = Ie, e.lanes = c, e;
      case ke:
        return Zi(n, a, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case et:
            h = 10;
            break e;
          case He:
            h = 9;
            break e;
          case Ve:
            h = 11;
            break e;
          case Wt:
            h = 14;
            break e;
          case tt:
            h = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = Tt(h, n, t, a), t.elementType = e, t.type = i, t.lanes = c, t;
  }
  function ir(e, t, n, i) {
    return e = Tt(7, e, i, t), e.lanes = n, e;
  }
  function Zi(e, t, n, i) {
    return e = Tt(22, e, i, t), e.elementType = ke, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ra(e, t, n) {
    return e = Tt(6, e, null, t), e.lanes = n, e;
  }
  function la(e, t, n) {
    return t = Tt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Zh(e, t, n, i, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ns(0), this.expirationTimes = Ns(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.identifierPrefix = i, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function ia(e, t, n, i, a, c, h, m, y) {
    return e = new Zh(e, t, n, m, y), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = Tt(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, yo(c), e;
  }
  function Gh(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: se, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function _d(e) {
    if (!e) return Fn;
    e = e._reactInternals;
    e: {
      if (Yn(e) !== e || e.tag !== 1) throw Error(o(170));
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
      if (kt(n)) return ac(e, n, t);
    }
    return t;
  }
  function Pd(e, t, n, i, a, c, h, m, y) {
    return e = ia(n, i, !0, e, a, c, h, m, y), e.context = _d(null), n = e.current, i = xt(), a = _n(n), c = un(i, a), c.callback = t ?? null, Nn(n, c, a), e.current.lanes = a, qr(e, a, i), Et(e, i), e;
  }
  function Gi(e, t, n, i) {
    var a = t.current, c = xt(), h = _n(a);
    return n = _d(n), t.context === null ? t.context = n : t.pendingContext = n, t = un(c, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Nn(a, t, h), e !== null && (Yt(e, a, h, c), Di(e, a, h)), h;
  }
  function qi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function zd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function sa(e, t) {
    zd(e, t), (e = e.alternate) && zd(e, t);
  }
  function qh() {
    return null;
  }
  var Rd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function oa(e) {
    this._internalRoot = e;
  }
  Ji.prototype.render = oa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Gi(e, t, null, null);
  }, Ji.prototype.unmount = oa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      nr(function() {
        Gi(null, e, null, null);
      }), t[rn] = null;
    }
  };
  function Ji(e) {
    this._internalRoot = e;
  }
  Ji.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = wu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < jn.length && t !== 0 && t < jn[n].priority; n++) ;
      jn.splice(n, 0, e), n === 0 && Cu(e);
    }
  };
  function aa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function es(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ld() {
  }
  function Jh(e, t, n, i, a) {
    if (a) {
      if (typeof i == "function") {
        var c = i;
        i = function() {
          var A = qi(h);
          c.call(A);
        };
      }
      var h = Pd(t, i, e, 0, null, !1, !1, "", Ld);
      return e._reactRootContainer = h, e[rn] = h.current, fl(e.nodeType === 8 ? e.parentNode : e), nr(), h;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof i == "function") {
      var m = i;
      i = function() {
        var A = qi(y);
        m.call(A);
      };
    }
    var y = ia(e, 0, !1, null, null, !1, !1, "", Ld);
    return e._reactRootContainer = y, e[rn] = y.current, fl(e.nodeType === 8 ? e.parentNode : e), nr(function() {
      Gi(t, y, n, i);
    }), y;
  }
  function ts(e, t, n, i, a) {
    var c = n._reactRootContainer;
    if (c) {
      var h = c;
      if (typeof a == "function") {
        var m = a;
        a = function() {
          var y = qi(h);
          m.call(y);
        };
      }
      Gi(t, h, e, a);
    } else h = Jh(n, t, e, a, i);
    return qi(h);
  }
  yu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Gr(t.pendingLanes);
          n !== 0 && (bs(t, n | 1), Et(t, Ye()), (Ce & 6) === 0 && (zr = Ye() + 500, Dn()));
        }
        break;
      case 13:
        nr(function() {
          var i = an(e, 1);
          if (i !== null) {
            var a = xt();
            Yt(i, e, 1, a);
          }
        }), sa(e, 1);
    }
  }, Ms = function(e) {
    if (e.tag === 13) {
      var t = an(e, 134217728);
      if (t !== null) {
        var n = xt();
        Yt(t, e, 134217728, n);
      }
      sa(e, 134217728);
    }
  }, vu = function(e) {
    if (e.tag === 13) {
      var t = _n(e), n = an(e, t);
      if (n !== null) {
        var i = xt();
        Yt(n, e, t, i);
      }
      sa(e, t);
    }
  }, wu = function() {
    return Fe;
  }, ku = function(e, t) {
    var n = Fe;
    try {
      return Fe = e, t();
    } finally {
      Fe = n;
    }
  }, Es = function(e, t, n) {
    switch (t) {
      case "input":
        if (G(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var a = yi(i);
              if (!a) throw Error(o(90));
              P(i), G(i, a);
            }
          }
        }
        break;
      case "textarea":
        De(e, n);
        break;
      case "select":
        t = n.value, t != null && Qe(e, !!n.multiple, t, !1);
    }
  }, iu = Jo, su = nr;
  var ep = { usingClientEntryPoint: !1, Events: [xl, Cr, yi, ru, lu, Jo] }, Wl = { findFiberByHostInstance: Xn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, tp = { bundleType: Wl.bundleType, version: Wl.version, rendererPackageName: Wl.rendererPackageName, rendererConfig: Wl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: be.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = cu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Wl.findFiberByHostInstance || qh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ns = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ns.isDisabled && ns.supportsFiber) try {
      Jl = ns.inject(tp), Gt = ns;
    } catch {
    }
  }
  return St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ep, St.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!aa(t)) throw Error(o(200));
    return Gh(e, t, null, n);
  }, St.createRoot = function(e, t) {
    if (!aa(e)) throw Error(o(299));
    var n = !1, i = "", a = Rd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = ia(e, 1, !1, null, null, n, !1, i, a), e[rn] = t.current, fl(e.nodeType === 8 ? e.parentNode : e), new oa(t);
  }, St.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = cu(t), e = e === null ? null : e.stateNode, e;
  }, St.flushSync = function(e) {
    return nr(e);
  }, St.hydrate = function(e, t, n) {
    if (!es(t)) throw Error(o(200));
    return ts(null, e, t, !0, n);
  }, St.hydrateRoot = function(e, t, n) {
    if (!aa(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, a = !1, c = "", h = Rd;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Pd(t, null, e, 1, n ?? null, a, !1, c, h), e[rn] = t.current, fl(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Ji(t);
  }, St.render = function(e, t, n) {
    if (!es(t)) throw Error(o(200));
    return ts(null, e, t, !1, n);
  }, St.unmountComponentAtNode = function(e) {
    if (!es(e)) throw Error(o(40));
    return e._reactRootContainer ? (nr(function() {
      ts(null, null, e, !1, function() {
        e._reactRootContainer = null, e[rn] = null;
      });
    }), !0) : !1;
  }, St.unstable_batchedUpdates = Jo, St.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!es(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ts(e, t, n, !1, i);
  }, St.version = "18.3.1-next-f1338f8080-20240426", St;
}
var Qd;
function dp() {
  if (Qd) return da.exports;
  Qd = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (s) {
        console.error(s);
      }
  }
  return l(), da.exports = cp(), da.exports;
}
var Yd;
function fp() {
  if (Yd) return rs;
  Yd = 1;
  var l = dp();
  return rs.createRoot = l.createRoot, rs.hydrateRoot = l.hydrateRoot, rs;
}
var hp = fp();
let Hn = null, m0;
const ka = new Promise((l) => m0 = l), pp = (l) => {
  Hn || m0(l.connection), Hn = l;
}, xp = (l) => {
  var s;
  return ((s = Hn == null ? void 0 : Hn.states[l]) == null ? void 0 : s.attributes.friendly_name) ?? l;
};
class zl extends Error {
  constructor(s, o) {
    super(s), this.code = o;
  }
}
const y0 = (l) => {
  const { message: s, code: o } = l ?? {};
  return o === "unknown_command" || o === "not_found" ? new zl("Presence Pro is not running yet", o) : !s || typeof o != "string" ? new zl("The connection to Home Assistant was lost", "connection") : new zl(s, o);
}, Tn = async (l, s = {}) => {
  try {
    return await ((Hn == null ? void 0 : Hn.connection) ?? await ka).sendMessagePromise({ type: l, ...s });
  } catch (o) {
    throw y0(o);
  }
}, ls = (l, s, o, u = {}) => Tn("call_service", { domain: l, service: s, service_data: u, target: { entity_id: o } }), yt = {
  onConnection: async (l, s) => (await ka).addEventListener(l, s),
  /** Has to be called again after a lost connection. */
  subscribe: async (l) => {
    try {
      await (await ka).subscribeMessage(l, { type: "presence_pro/subscribe" }, { resubscribe: !1 });
    } catch (s) {
      throw y0(s);
    }
  },
  getPlan: () => Tn("presence_pro/plan/get"),
  savePlan: (l, s, o = !1) => Tn("presence_pro/plan/save", { plan: l, revision: s, replace: o }),
  applyPlan: (l) => Tn("presence_pro/plan/apply", { revision: l }),
  importable: () => Tn("presence_pro/import"),
  areas: () => Tn("config/area_registry/list"),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (l) => {
    const s = await Tn("search/related", { item_type: "entity", item_id: l });
    return ["automation", "script", "scene", "group"].flatMap((o) => s[o] ?? []);
  },
  changeSetting: (l, s, o) => {
    const u = l.entities[s.key];
    switch (s.control) {
      case "number":
        return ls("number", "set_value", u, { value: o });
      case "select":
        return ls("select", "select_option", u, { option: o });
      case "button":
        return ls("button", "press", u);
      default:
        return ls(s.control, o ? "turn_on" : "turn_off", u);
    }
  },
  history: async (l, s, o) => {
    const u = await Tn("history/history_during_period", {
      start_time: new Date(s).toISOString(),
      end_time: new Date(o).toISOString(),
      entity_ids: l,
      include_start_time_state: !0,
      significant_changes_only: !1,
      minimal_response: !0,
      no_attributes: !0
    });
    return Object.fromEntries(Object.entries(u).map(([d, f]) => [d, f.map((p) => [p.lc ?? p.lu, p.s])]));
  }
};
var Z = Ma();
const v0 = ["regular", "exclusion"], gp = ["single", "double", "sliding", "opening"], mp = (l, s) => ({
  id: l,
  name: s,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: []
});
class yp extends Error {
}
const or = 100, Ba = 15, w0 = 3600, k0 = 120, j0 = 720, Xd = 1e6, $t = (l, s) => {
  throw new yp(`${l} ${s}`);
}, $n = (l, s) => l !== null && typeof l == "object" && !Array.isArray(l) ? l : $t(s, "must be an object"), In = (l, s, o, u) => Array.isArray(l) ? l.length > o ? $t(s, `has more than ${o} items`) : l.map((d, f) => u(d, `${s}[${f}]`)) : $t(s, "must be a list"), sr = (l, s, o = 100) => typeof l == "string" && l.length <= o ? l : $t(s, `must be text of at most ${o} characters`), pa = (l, s) => sr(l, s) || $t(s, "must not be empty"), gt = (l, s, o = -Xd, u = Xd) => typeof l == "number" && Number.isFinite(l) && l >= o && l <= u ? l : $t(s, `must be a number between ${o} and ${u}`), is = (l, s, o) => o.includes(l) ? l : $t(s, `must be one of ${o.join(", ")}`), vp = (l, s) => {
  const o = $n(l, s);
  return { x: gt(o.x, `${s}.x`), y: gt(o.y, `${s}.y`) };
}, Kd = (l, s, o) => {
  const u = In(l, s, o, vp);
  return u.length >= 3 ? u : $t(s, "needs at least 3 points");
}, Zd = (l, s) => ({
  areaId: l.areaId == null ? null : sr(l.areaId, `${s}.areaId`),
  offDelay: l.offDelay === void 0 ? Ba : gt(l.offDelay, `${s}.offDelay`, 0, w0)
}), C0 = (l) => {
  const s = $n(l, "plan");
  s.version !== 2 && $t("plan.version", "must be 2");
  const o = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = (p, x) => {
    const g = pa(p, x);
    return o.has(g) && $t(x, "is used twice"), o.add(g), g;
  };
  return { version: 2, floors: In(s.floors, "plan.floors", 50, (p, x) => {
    const g = $n(p, x), S = In(g.sensors, `${x}.sensors`, 100, (F, w) => {
      const C = $n(F, w), V = pa(C.id, `${w}.id`);
      return u.has(V) && $t(`${w}.id`, "is placed twice"), u.add(V), {
        id: V,
        x: gt(C.x, `${w}.x`),
        y: gt(C.y, `${w}.y`),
        rotation: gt(C.rotation, `${w}.rotation`, -360, 360)
      };
    });
    return {
      id: d(g.id, `${x}.id`),
      name: sr(g.name, `${x}.name`),
      rooms: In(g.rooms, `${x}.rooms`, 200, (F, w) => {
        const C = $n(F, w), V = Kd(C.points, `${w}.points`, or);
        return {
          id: d(C.id, `${w}.id`),
          name: sr(C.name, `${w}.name`),
          points: V,
          material: sr(C.material, `${w}.material`),
          doors: In(C.doors, `${w}.doors`, 100, (z, D) => {
            const I = $n(z, D), fe = gt(I.segment, `${D}.segment`, 0, V.length - 1);
            return Number.isInteger(fe) || $t(`${D}.segment`, "must be a whole number"), {
              id: d(I.id, `${D}.id`),
              segment: fe,
              position: gt(I.position, `${D}.position`, 0, 1),
              width: gt(I.width, `${D}.width`, 100, 2e4),
              style: is(I.style, `${D}.style`, gp),
              swing: is(I.swing, `${D}.swing`, ["in", "out"]),
              hinge: is(I.hinge, `${D}.hinge`, ["left", "right"])
            };
          }),
          hold: C.hold === void 0 ? k0 : gt(C.hold, `${w}.hold`, 0, j0),
          ...Zd(C, w)
        };
      }),
      furniture: In(g.furniture, `${x}.furniture`, 1e3, (F, w) => {
        const C = $n(F, w);
        return {
          id: d(C.id, `${w}.id`),
          typeId: sr(C.typeId, `${w}.typeId`),
          x: gt(C.x, `${w}.x`),
          y: gt(C.y, `${w}.y`),
          width: gt(C.width, `${w}.width`, 10, 5e4),
          depth: gt(C.depth, `${w}.depth`, 10, 5e4),
          rotation: gt(C.rotation, `${w}.rotation`, -360, 360),
          mirrored: C.mirrored === !0
        };
      }),
      sensors: S,
      zones: In(g.zones, `${x}.zones`, 1e3, (F, w) => {
        const C = $n(F, w);
        return {
          id: d(C.id, `${w}.id`),
          name: sr(C.name, `${w}.name`),
          type: is(C.type, `${w}.type`, v0),
          points: Kd(C.points, `${w}.points`, or),
          sensorIds: C.sensorIds == null ? null : In(C.sensorIds, `${w}.sensorIds`, 100, pa),
          ...Zd(C, w)
        };
      })
    };
  }) };
}, Be = (l, s) => ({ x: l.x + s.x, y: l.y + s.y }), At = (l, s) => ({ x: l.x - s.x, y: l.y - s.y }), Le = (l, s) => Math.hypot(l.x - s.x, l.y - s.y), Xt = (l, s) => {
  const o = s * Math.PI / 180, u = Math.cos(o), d = Math.sin(o);
  return { x: l.x * u - l.y * d, y: l.x * d + l.y * u };
}, wp = (l, s, o) => Be(Xt(At(l, s), o), s), cr = (l) => {
  const s = (l % 360 + 360) % 360;
  return s > 180 ? s - 360 : s;
}, kp = (l, s, o) => Be(Xt(o, l.rotation + s), l), _a = (l) => Xt({ x: 0, y: 1 }, l), gn = (l) => {
  let s = 1 / 0, o = 1 / 0, u = -1 / 0, d = -1 / 0;
  for (const f of l)
    s = Math.min(s, f.x), o = Math.min(o, f.y), u = Math.max(u, f.x), d = Math.max(d, f.y);
  return { minX: s, minY: o, maxX: u, maxY: d };
}, mn = (l) => {
  let s = 0;
  return l.forEach((o, u) => {
    const d = l[(u + 1) % l.length];
    s += o.x * d.y - d.x * o.y;
  }), s / 2;
}, Ir = (l, s) => {
  let o = !1;
  for (let u = 0, d = s.length - 1; u < s.length; d = u++) {
    const f = s[u], p = s[d];
    f.y > l.y != p.y > l.y && l.x < (p.x - f.x) * (l.y - f.y) / (p.y - f.y) + f.x && (o = !o);
  }
  return o;
}, E0 = (l, s, o) => {
  const u = At(o, s), d = u.x * u.x + u.y * u.y, f = d === 0 ? 0 : Math.min(1, Math.max(0, ((l.x - s.x) * u.x + (l.y - s.y) * u.y) / d)), p = { x: s.x + u.x * f, y: s.y + u.y * f };
  return { point: p, t: f, distance: Le(l, p) };
}, S0 = (l) => {
  const s = mn(l);
  if (Math.abs(s) > 1) {
    let f = 0, p = 0;
    l.forEach((g, S) => {
      const F = l[(S + 1) % l.length], w = g.x * F.y - F.x * g.y;
      f += (g.x + F.x) * w, p += (g.y + F.y) * w;
    });
    const x = { x: f / (6 * s), y: p / (6 * s) };
    if (Ir(x, l)) return x;
  }
  const o = gn(l);
  let u = { x: (o.minX + o.maxX) / 2, y: (o.minY + o.maxY) / 2 }, d = 0;
  for (let f = 1; f < 10; f++) {
    const p = o.minY + (o.maxY - o.minY) * f / 10, x = [];
    l.forEach((g, S) => {
      const F = l[(S + 1) % l.length];
      g.y > p != F.y > p && x.push(g.x + (p - g.y) / (F.y - g.y) * (F.x - g.x));
    }), x.sort((g, S) => g - S);
    for (let g = 0; g + 1 < x.length; g += 2)
      x[g + 1] - x[g] > d && (d = x[g + 1] - x[g], u = { x: (x[g] + x[g + 1]) / 2, y: p });
  }
  return u;
}, jp = (l, s, o, u) => {
  const d = Xt(At(l, s), -s.rotation), f = Math.hypot(d.x, d.y);
  return f > o ? !1 : f < 1 ? !0 : Math.abs(Math.atan2(d.x, d.y) * 180 / Math.PI) <= u / 2;
}, A0 = (l, s = 20) => {
  const o = gn(l), u = [];
  for (let d = 0; d < s; d++)
    for (let f = 0; f < s; f++) {
      const p = {
        x: o.minX + (d + 0.5) / s * (o.maxX - o.minX),
        y: o.minY + (f + 0.5) / s * (o.maxY - o.minY)
      };
      Ir(p, l) && u.push(p);
    }
  return u;
}, Cp = (l, s, o, u) => {
  const d = A0(l);
  return d.length === 0 ? 0 : d.filter((f) => jp(f, s, o, u)).length / d.length;
}, ss = (l, s, o) => (s.x - l.x) * (o.y - l.y) - (s.y - l.y) * (o.x - l.x), Ep = (l) => {
  const s = l.length;
  for (let o = 0; o < s; o++)
    for (let u = o + 2; u < s; u++) {
      if (o === 0 && u === s - 1) continue;
      const d = l[o], f = l[(o + 1) % s], p = l[u], x = l[(u + 1) % s];
      if (ss(d, f, p) * ss(d, f, x) < 0 && ss(p, x, d) * ss(p, x, f) < 0) return !0;
    }
  return !1;
}, Pa = (l, s, o) => ({
  ...l,
  rooms: l.rooms.map((u) => u.id === s ? o(u) : u)
}), Ll = (l, s, o) => ({
  ...l,
  zones: l.zones.map((u) => u.id === s ? { ...u, ...o } : u)
}), Tl = (l, s, o) => ({
  ...l,
  sensors: l.sensors.map((u) => u.id === s ? { ...u, ...o } : u)
}), Rl = (l, s, o) => ({
  ...l,
  furniture: l.furniture.map((u) => u.id === s ? { ...u, ...o } : u)
}), Sp = (l, s, o) => ({
  ...l,
  rooms: l.rooms.map((u) => ({ ...u, doors: u.doors.map((d) => d.id === s ? { ...d, ...o } : d) }))
}), Qn = (l, s) => {
  const o = l.points[s], u = l.points[(s + 1) % l.points.length];
  return { a: o, b: u, length: Le(o, u) };
}, za = (l, s, o) => {
  const u = o > 0 ? s / o / 2 : 1;
  return u >= 0.5 ? 0.5 : Math.min(1 - u, Math.max(u, l));
}, Il = (l, s) => {
  const { a: o, b: u } = Qn(l, s.segment);
  return { x: o.x + (u.x - o.x) * s.position, y: o.y + (u.y - o.y) * s.position };
}, Ol = (l, s, o) => {
  let u = null;
  const d = (f) => f.id === o ? 2 : Ir(s, f.points) ? 1 : 0;
  for (const f of [...l].sort((p, x) => d(x) - d(p)))
    f.points.forEach((p, x) => {
      const { a: g, b: S } = Qn(f, x), F = E0(s, g, S);
      (!u || F.distance < u.distance - 1) && (u = { room: f, segment: x, position: F.t, point: F.point, distance: F.distance });
    });
  return u;
}, F0 = (l, s, o, u) => {
  const d = l.rooms.find((g) => g.doors.some((S) => S.id === s.id)), f = Ol(l.rooms, o, d == null ? void 0 : d.id);
  if (!f || f.distance > u) return null;
  const { length: p } = Qn(f.room, f.segment), x = { ...s, segment: f.segment, position: za(f.position, s.width, p) };
  return {
    ...l,
    rooms: l.rooms.map((g) => {
      const S = g.doors.filter((F) => F.id !== s.id);
      return g.id === f.room.id ? { ...g, doors: [...S, x] } : { ...g, doors: S };
    })
  };
}, Ra = (l, s) => {
  const o = { ...l, points: s }, u = s.length === l.points.length;
  return {
    ...o,
    doors: l.doors.map((d) => {
      const f = u ? { segment: d.segment, position: d.position } : Ol([o], Il(l, d)), { length: p } = Qn(o, f.segment);
      return { ...d, segment: f.segment, position: za(f.position, d.width, p) };
    })
  };
}, Ap = (l, s, o) => [...l.slice(0, s + 1), o, ...l.slice(s + 1)], Gd = (l, s) => l.length <= 3 ? l : l.filter((o, u) => u !== s), cs = (l, s) => {
  const o = Le(l, s) || 1;
  return { x: (s.x - l.x) / o, y: (s.y - l.y) / o };
}, qd = (l, s, o) => {
  const u = (s + 1) % l.length, d = cs(l[s], l[u]), f = o.x * -d.y + o.y * d.x, p = { x: -d.y * f, y: d.x * f };
  return l.map((x, g) => g === s || g === u ? Be(x, p) : x);
}, Fp = (l, s, o) => {
  const u = l.length, d = (s + 1) % u, f = (s + 2) % u, p = cs(l[s], l[d]), x = o - Le(l[s], l[d]), g = { x: p.x * x, y: p.y * x }, S = cs(l[d], l[f]), F = Math.abs(p.x * S.x + p.y * S.y) < 0.01;
  return l.map((w, C) => C === d || F && u > 3 && C === f ? Be(w, g) : w);
}, D0 = (l, s) => {
  const o = gn([l, s]);
  return [
    { x: o.minX, y: o.minY },
    { x: o.maxX, y: o.minY },
    { x: o.maxX, y: o.maxY },
    { x: o.minX, y: o.maxY }
  ];
}, W0 = (l) => l.toSorted((s, o) => Math.abs(mn(s.points)) - Math.abs(mn(o.points))), Dp = (l, s) => {
  const o = _a(s.rotation), u = { x: s.x + o.x * 300, y: s.y + o.y * 300 };
  return W0(l.rooms).find((d) => Ir(u, d.points));
}, Ul = (l, s) => {
  const o = A0(s.points);
  let u, d = 0;
  for (const f of W0(l.rooms)) {
    const p = o.filter((x) => Ir(x, f.points)).length;
    p > d && ([u, d] = [f, p]);
  }
  return u;
}, La = (l, s) => ({
  furniture: new Set(l.furniture.filter((o) => Ir(o, s.points)).map((o) => o.id)),
  sensors: new Set(l.sensors.filter((o) => {
    var u;
    return ((u = Dp(l, o)) == null ? void 0 : u.id) === s.id;
  }).map((o) => o.id)),
  zones: new Set(l.zones.filter((o) => {
    var u;
    return ((u = Ul(l, o)) == null ? void 0 : u.id) === s.id;
  }).map((o) => o.id))
}), N0 = (l, s, o, u, d) => ({
  ...l,
  rooms: l.rooms.map((f) => f.id === s ? { ...f, points: f.points.map(u) } : f),
  furniture: l.furniture.map(
    (f) => o.furniture.has(f.id) ? { ...f, ...u(f), rotation: cr(f.rotation + d) } : f
  ),
  sensors: l.sensors.map(
    (f) => o.sensors.has(f.id) ? { ...f, ...u(f), rotation: cr(f.rotation + d) } : f
  ),
  zones: l.zones.map((f) => o.zones.has(f.id) ? { ...f, points: f.points.map(u) } : f)
}), Ta = (l, s, o, u) => N0(l, s, o, (d) => ({ x: d.x + u.x, y: d.y + u.y }), 0), Jd = 1e3, Wp = (l, s, o) => {
  const u = new Set(o);
  return s.reduce((d, f) => {
    const [p] = f.rooms, x = gn(d.rooms.length > 0 ? d.rooms.flatMap((C) => C.points) : [{ x: -Jd, y: 0 }]), g = gn(p.points), S = { furniture: new Set(f.furniture.map((C) => C.id)), sensors: new Set(f.sensors.map((C) => C.id)), zones: new Set(f.zones.map((C) => C.id)) }, F = Ta(f, p.id, S, { x: x.maxX + Jd - g.minX, y: x.minY - g.minY }), w = F.sensors.some((C) => u.has(C.id));
    return F.sensors.forEach((C) => u.add(C.id)), {
      ...d,
      rooms: [...d.rooms, ...F.rooms],
      furniture: [...d.furniture, ...F.furniture],
      sensors: w ? d.sensors : [...d.sensors, ...F.sensors],
      zones: w ? d.zones : [...d.zones, ...F.zones]
    };
  }, l);
}, Np = (l, s, o) => {
  const u = l.rooms.find((x) => x.id === s);
  if (!u) return l;
  const d = gn(u.points), f = { x: (d.minX + d.maxX) / 2, y: (d.minY + d.maxY) / 2 }, p = (x) => ({ x: Math.round(x.x * 10) / 10, y: Math.round(x.y * 10) / 10 });
  return N0(l, s, La(l, u), (x) => p(wp(x, f, o)), o);
}, b0 = (l, s, o) => {
  const u = Ol(l, s);
  if (!u || u.distance > o) return null;
  const { room: d, segment: f } = u, p = mn(d.points) > 0 ? 1 : -1, x = d.points.length, g = (C) => {
    const { a: V, b: z } = Qn(d, C), D = cs(V, z);
    return { x: -D.y * p, y: D.x * p };
  }, S = [f, (f + 1) % x].find((C) => Le(d.points[C], u.point) <= o), F = S === void 0 ? u.point : d.points[S], w = S === void 0 ? g(f) : Be(g((S + x - 1) % x), g(S));
  return { x: F.x, y: F.y, rotation: cr(Math.atan2(-w.x, w.y) * 180 / Math.PI) };
}, bp = { regular: "Zone", exclusion: "Exclusion" }, $a = (l) => bp[l], Or = (l) => {
  let s = l;
  const o = /* @__PURE__ */ new Set(), u = (d) => (o.add(d), () => o.delete(d));
  return {
    get: () => s,
    set: (d) => {
      s = { ...s, ...d }, o.forEach((f) => f());
    },
    subscribe: u,
    use: (d) => Z.useSyncExternalStore(u, () => d(s))
  };
}, Ur = () => (
  // crypto.randomUUID only exists on https, and many Home Assistant installs are plain http.
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (l) => l.toString(16).padStart(2, "0")).join("")
), Mp = 500, Bp = 5e3, ie = Or({ plan: null, applied: null, save: "saved", error: null, past: [], future: [] });
let Vn = 0, yn = null, ja, Ml = null, dr = null;
const Ca = "presence-pro-unsaved", _p = () => {
  try {
    const l = JSON.parse(localStorage.getItem(Ca) ?? "null");
    return l && { plan: C0(l.plan), revision: l.revision };
  } catch {
    return null;
  }
}, xs = () => {
  try {
    const { plan: l } = ie.get();
    Hl() ? localStorage.setItem(Ca, JSON.stringify({ plan: l, revision: Vn })) : localStorage.removeItem(Ca);
  } catch {
  }
}, ds = async (l = !1) => {
  const { plan: s, save: o } = ie.get();
  if (Ml) return Ml;
  if (!(dr || !s || o === "conflict")) {
    if (s === yn) {
      o === "failed" && ie.set({ save: "saved", error: null });
      return;
    }
    Ml = Pp(s, l).finally(() => Ml = null), await Ml, ie.get().save === "saved" && ie.get().plan !== yn && Hr();
  }
}, Pp = async (l, s) => {
  ie.set({ save: "saving" });
  try {
    Vn = (await yt.savePlan(l, Vn, s)).revision, yn = l, ie.set({ save: "saved", error: null });
  } catch (o) {
    const u = o instanceof zl && o.code === "conflict";
    ie.set({ save: u ? "conflict" : "failed", error: o.message }), u || Hr(Bp);
  }
  xs();
}, Ia = async () => {
  clearTimeout(ja), await ds(), Hl() && await ds();
}, zp = (l) => ie.set({ applied: l }), Rp = async () => {
  await Ia();
  const { plan: l, error: s } = ie.get();
  if (!l || Hl()) throw new Error(s ?? "The plan could not be saved");
  try {
    await yt.applyPlan(Vn);
  } catch (o) {
    throw o instanceof zl && o.code === "conflict" && (yn = null, ie.set({ save: "conflict", error: o.message })), o;
  }
  ie.set({ applied: l });
}, Hr = (l = Mp) => {
  clearTimeout(ja), ja = setTimeout(() => void ds(), l);
}, Hl = () => ie.get().plan !== yn, fs = async () => {
  try {
    const l = await yt.getPlan();
    Vn = l.revision, yn = l.plan, ie.set({ plan: l.plan, applied: l.applied, save: "saved", error: null, past: [], future: [] });
    const s = _p();
    if (!s) return;
    s.revision === Vn ? (ie.set({ plan: s.plan, past: [l.plan] }), Hr()) : (yn = null, ie.set({ plan: s.plan, save: "conflict" }));
  } catch (l) {
    ie.set({ save: "failed", error: l.message });
  }
}, M0 = async () => {
  if (!ie.get().plan) return fs();
  const l = await yt.getPlan();
  if (l.revision !== Vn && !Hl()) return fs();
  ie.set({ applied: l.applied });
}, Lp = async () => {
  yn = ie.get().plan, xs(), await fs();
}, Tp = async () => {
  Vn = (await yt.getPlan()).revision, yn = null, ie.set({ save: "failed" }), await ds(!0);
}, $l = (l) => {
  const { plan: s, past: o } = ie.get();
  if (!s) return;
  const u = l(s);
  u !== s && (ie.set({ plan: u, past: [...o, s].slice(-100), future: [] }), Hr());
}, Ue = (l, s) => $l((o) => B0(o, l, s)), B0 = (l, s, o) => {
  const u = l.floors.map((d) => d.id === s ? o(d) : d);
  return u.some((d, f) => d !== l.floors[f]) ? { ...l, floors: u } : l;
}, $p = () => {
  dr = ie.get().plan;
}, Ip = (l, s) => {
  dr && ie.set({ plan: B0(dr, l, s) });
}, e0 = (l) => {
  const s = dr;
  if (dr = null, !s) return;
  const { plan: o, past: u } = ie.get();
  l ? o !== s && ie.set({ past: [...u, s].slice(-100), future: [] }) : ie.set({ plan: s }), Hr();
}, _0 = (l, s) => {
  const o = ie.get(), u = o[l].at(-1);
  !u || !o.plan || dr || (ie.set({
    plan: u,
    [l]: o[l].slice(0, -1),
    [s]: [...o[s], o.plan]
  }), Hr());
}, P0 = () => _0("past", "future"), Ea = () => _0("future", "past"), Op = (l, s) => $l((o) => ({ ...o, floors: [...o.floors, mp(l, s)] })), Up = 3e3, Hp = { people: [], ghosts: [], areas: {} }, ce = Or({ online: !1, error: null, sensors: null, states: {}, tracking: Hp, entities: {} }), Vp = (l) => {
  switch (l.type) {
    case "init":
      return ce.set({ online: !0, error: null, sensors: l.sensors, states: l.states, tracking: l.live, entities: l.entities });
    case "states": {
      const s = { ...ce.get().states };
      for (const [o, u] of Object.entries(l.states))
        u ? s[o] = u : delete s[o];
      return ce.set({ states: s });
    }
    case "live":
      return ce.set({ tracking: l });
    case "applied":
      return zp(l.plan), void M0().catch(() => {
      });
    case "stopped":
      return ce.set({ online: !1 }), void hs();
  }
};
let Pl = 0;
const hs = async () => {
  const l = ++Pl;
  try {
    await yt.subscribe((s) => l === Pl && Vp(s)), await M0();
  } catch (s) {
    if (l !== Pl) return;
    ce.set({ online: !1, error: s.message }), setTimeout(() => l === Pl && void hs(), Up);
  }
}, Qp = async () => {
  await yt.onConnection("disconnected", () => {
    Pl++, ce.set({ online: !1, error: null });
  }), await yt.onConnection("ready", () => void hs()), await hs();
}, Yp = (l) => ce.use((s) => l ? s.states[l] : void 0), Oa = (l) => ce.use((s) => {
  var o;
  return (o = s.sensors) == null ? void 0 : o.find((u) => u.id === l);
}), Xp = { mm: 1, cm: 10, m: 1e3, in: 25.4, ft: 304.8, yd: 914.4 }, Sa = (l) => {
  const s = Number(l == null ? void 0 : l.state);
  return l && l.state !== "" && Number.isFinite(s) ? s * (Xp[l.unit ?? "mm"] ?? 1) : null;
}, Kp = (l) => !l || l.state === "unavailable", fr = (l, s) => !l.online || !s || Kp(l.states[s.entities.presence ?? s.entities.target1X]), z0 = (l) => l.disabled.includes("installationAngle"), Aa = (l, s) => {
  var d;
  const o = s.entities.installationAngle;
  if (!o) return z0(s) ? null : 0;
  const u = Number((d = l[o]) == null ? void 0 : d.state);
  return l[o] && Number.isFinite(u) ? u : null;
}, R0 = (l, s) => Sa(l[s.entities.maxDistance]) || s.maxRangeMm, Zp = 0.6, Fa = (l, s) => {
  var p, x, g, S, F;
  const o = (w) => l[s.entities[w]], u = (w, C, V) => {
    var I, fe;
    const z = s.settings.find((ue) => ue.key === w), D = (fe = (I = o(w)) == null ? void 0 : I.options) == null ? void 0 : fe.find((ue) => C.test(ue));
    return z && D ? [{ setting: z, value: D, why: V }] : [];
  }, d = Number(((x = /\d+/.exec(((p = o("targetUpdateRate")) == null ? void 0 : p.state) ?? "")) == null ? void 0 : x[0]) ?? 1), f = Number(((S = /[\d.]+(?=s)/.exec(((g = o("updateSpeed")) == null ? void 0 : g.state) ?? "")) == null ? void 0 : S[0]) ?? 0.3);
  return [
    ...((F = o("trackingBehaviour")) == null ? void 0 : F.state) === "None" ? u("trackingBehaviour", /position/i, "It does not send positions, so Presence Pro sees nobody here.") : [],
    ...d * f > Zp ? u("targetUpdateRate", /^every update$/i, "It sends positions too slowly to follow someone who walks.") : []
  ];
}, L0 = (l, s, o, u) => {
  const d = [];
  for (let f = 1; f <= s.targets; f++) {
    const { [`target${f}X`]: p, [`target${f}Y`]: x } = s.entities, g = p ? Sa(u(p)) : null, S = x ? Sa(u(x)) : null;
    g === null || S === null || g === 0 && S === 0 || d.push({ key: `${l.id}-${f}`, sensorId: l.id, at: kp(l, o, { x: g, y: S }) });
  }
  return d;
}, Ua = (l, s) => l.flatMap((o) => {
  var f;
  const u = (f = s.sensors) == null ? void 0 : f.find((p) => p.id === o.id), d = u ? Aa(s.states, u) : null;
  return !u || d === null || fr(s, u) ? [] : L0(o, u, d, (p) => s.states[p]);
}), Gp = (l, s) => l.online ? l.tracking.people.filter((o) => o.floor === s) : [], qp = 36e5, Jp = 6e4, ex = 9 * 6e4, Ha = {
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
}, Re = Or(Ha);
let hn = null, Da = [], as = 0, On = null;
const tx = 200, Va = () => {
  clearTimeout(On == null ? void 0 : On.timer), On == null || On.abort.abort(), On = null;
}, nx = (l) => (ce.get().sensors ?? []).filter((s) => l.sensors.some((o) => o.id === s.id)), rx = (l, s) => {
  var d;
  if (!l) return;
  let o = 0, u = l.length;
  for (; o < u; ) {
    const f = o + u >> 1;
    l[f][0] * 1e3 <= s ? o = f + 1 : u = f;
  }
  return (d = l[o - 1]) == null ? void 0 : d[1];
}, T0 = (l, s) => {
  const o = [];
  return (l ?? []).forEach(([u, d], f) => {
    d === "on" && o.push([u * 1e3, l[f + 1] ? l[f + 1][0] * 1e3 : s]);
  }), o;
}, Wa = async (l, s = 24) => {
  const o = nx(l), u = [l, ...l.rooms, ...l.zones].flatMap((x) => ce.get().entities[`${x.id}-occupancy`] ?? []);
  Da = o.flatMap(
    (x) => Object.entries(x.entities).flatMap(([g, S]) => /^(target\d+(X|Y)|installationAngle)$/.test(g) ? [S] : [])
  ), hn = null, Va();
  const d = ++as, f = Date.now(), p = f - s * qp;
  if (Re.set({ ...Ha, open: !0, loading: u.length > 0, hours: s, start: p, end: f }), u.length !== 0)
    try {
      const x = await yt.history(u, p, f);
      d === as && Re.set({ occupancy: x, loading: !1 });
    } catch (x) {
      d === as && Re.set({ error: x.message, loading: !1 });
    }
}, gs = () => {
  Re.get().open && (as++, Va(), hn = null, Re.set(Ha));
}, t0 = (l) => {
  var u;
  const s = ce.get().states, o = {};
  for (const d of [Re.get().occupancy, (hn == null ? void 0 : hn.rows) ?? {}])
    for (const f of Object.keys(d)) o[f] = { unit: (u = s[f]) == null ? void 0 : u.unit, state: rx(d[f], l) ?? "unknown" };
  Re.set({ at: l, states: o });
}, Lr = (l) => {
  const { start: s, end: o } = Re.get(), u = Math.min(o, Math.max(s, l));
  if (t0(u), hn && u >= hn.from && u <= hn.to) return;
  Va();
  const d = u - Jp, f = Math.max(Math.min(o, u + ex), d + 1e3), p = new AbortController();
  Re.set({ loading: !0, error: null }), On = { timer: setTimeout(async () => {
    try {
      const g = Da.length > 0 ? await yt.history(Da, d, f) : {};
      if (p.signal.aborted) return;
      hn = { from: d, to: f, rows: g }, Re.set({ loading: !1 }), t0(Re.get().at ?? u);
    } catch (g) {
      p.signal.aborted || Re.set({ error: g.message, loading: !1, playing: !1 });
    }
  }, tx), abort: p };
}, xa = (l) => {
  const { occupancy: s, end: o, at: u } = Re.get(), d = u ?? o, p = Object.values(s).flatMap((x) => T0(x, o).map(([g]) => g)).filter((x) => l === 1 ? x > d + 500 : x < d - 500);
  return p.length === 0 ? null : l === 1 ? Math.min(...p) : Math.max(...p);
};
setInterval(() => {
  const { playing: l, loading: s, at: o, end: u, speed: d } = Re.get();
  !l || s || o === null || (o >= u ? Re.set({ playing: !1 }) : Lr(o + 100 * d));
}, 100);
const Vr = (l) => {
  const s = ce.use((d) => d.entities[`${l}-occupancy`]), o = Re.use((d) => {
    var f;
    return d.states ? ((f = d.states[s ?? ""]) == null ? void 0 : f.state) ?? "unknown" : void 0;
  }), u = ce.use((d) => d.online ? d.tracking.areas[l] ?? null : null);
  return o === void 0 ? u : o === "on" ? 1 : o === "off" ? 0 : null;
}, Vl = { kind: "select" }, $0 = "presence-pro-view", lx = () => {
  try {
    return JSON.parse(localStorage.getItem($0) ?? "{}");
  } catch {
    return {};
  }
}, $ = Or({
  mode: "live",
  floorId: null,
  snap: !0,
  coverage: !0,
  furniture: !0,
  ...lx(),
  selection: null,
  corner: null,
  tool: Vl,
  draft: [],
  dialog: null,
  trails: !1,
  raw: !1,
  menuButton: !1,
  fit: 0,
  notice: null
});
$.subscribe(() => {
  const { mode: l, floorId: s, snap: o, coverage: u, furniture: d } = $.get();
  try {
    localStorage.setItem($0, JSON.stringify({ mode: l, floorId: s, snap: o, coverage: u, furniture: d }));
  } catch {
  }
});
const Qr = (l) => {
  l !== "live" && gs(), $.set({ mode: l, tool: Vl, draft: [], selection: null, corner: null });
}, hr = (l) => $.set({ tool: l, draft: [], selection: null, corner: null }), Ql = () => $.set({ tool: Vl, draft: [] }), Dt = (l, s) => $.set({ selection: { kind: l, id: s }, corner: null, tool: Vl, draft: [] }), $r = () => $.set({ selection: null, corner: null }), Qa = (l) => {
  gs(), $.set({ floorId: l, selection: null, corner: null, tool: Vl, draft: [], fit: $.get().fit + 1 });
};
let n0;
const Ft = (l, s = !1) => {
  clearTimeout(n0), $.set({ notice: { text: l, bad: s } }), n0 = setTimeout(() => $.set({ notice: null }), s ? 9e3 : 4e3);
}, I0 = (l, s) => (l == null ? void 0 : l.floors.find((o) => o.id === s)) ?? (l == null ? void 0 : l.floors[0]) ?? null, us = () => I0(ie.get().plan, $.get().floorId), O0 = () => {
  const l = $.use((s) => s.floorId);
  return ie.use((s) => I0(s.plan, l));
}, r0 = ["#2b7bd6", "#d9602a", "#23936b", "#a64bbd", "#b8860b", "#cc3b5e", "#2c93a8", "#6d62d8"], ms = (l, s) => {
  const o = (l == null ? void 0 : l.floors.flatMap((u) => u.sensors).findIndex((u) => u.id === s)) ?? -1;
  return o < 0 ? "#80868f" : r0[o % r0.length];
}, U0 = (l, s) => {
  const o = Ur();
  Ue(l.id, (u) => ({
    ...u,
    rooms: [...u.rooms, { id: o, name: `Room ${u.rooms.length + 1}`, points: s, material: "none", doors: [], areaId: null, offDelay: Ba, hold: k0 }]
  })), Dt("room", o);
}, H0 = (l, s, o) => {
  const u = Ur(), d = `${$a(s)} ${l.zones.filter((f) => f.type === s).length + 1}`;
  Ue(l.id, (f) => ({
    ...f,
    zones: [...f.zones, { id: u, name: d, type: s, points: o, areaId: null, offDelay: Ba, sensorIds: null }]
  })), Dt("zone", u);
}, ix = (l, s, o, u) => {
  var f;
  if ((f = ie.get().plan) != null && f.floors.some((p) => p.sensors.some((x) => x.id === s))) return Dt("sensor", s);
  const d = b0(l.rooms, o, u) ?? { x: o.x, y: o.y, rotation: 0 };
  Ue(l.id, (p) => ({ ...p, sensors: [...p.sensors, { id: s, ...d }] })), Dt("sensor", s);
}, sx = (l, s, o, u) => {
  const d = Ur(), f = $.get().snap ? 50 : 1, [p, x] = [u.x, u.y].map((g) => Math.round(g / f) * f);
  Ue(l.id, (g) => ({
    ...g,
    furniture: [...g.furniture, { id: d, typeId: s, x: p, y: x, ...o, rotation: 0, mirrored: !1 }]
  })), Dt("furniture", d);
}, ox = (l, s, o) => {
  const u = Ur(), d = F0(l, { id: u, width: 800, style: "single", swing: "in", hinge: "left" }, s, o);
  return d ? (Ue(l.id, () => d), Dt("door", u), !0) : !1;
}, V0 = (l, s) => {
  const o = l.furniture.find((d) => d.id === s);
  if (!o) return;
  const u = { ...o, id: Ur(), x: o.x + 200, y: o.y + 200 };
  Ue(l.id, (d) => ({ ...d, furniture: [...d.furniture, u] })), Dt("furniture", u.id);
}, Ya = [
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
], ax = new Map(Ya.map((l) => [l.id, l])), ux = (l) => {
  var s;
  return ((s = ax.get(l)) == null ? void 0 : s.label) ?? "Furniture";
}, cx = [
  { id: "living-room", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "office", label: "Office" },
  { id: "dining", label: "Kitchen and dining" },
  { id: "all", label: "Other" }
], Bl = (l, s, o) => {
  const u = [
    ...l.rooms.filter((d) => !s.has(d.id)).flatMap((d) => d.points),
    ...o ? l.zones.filter((d) => !s.has(d.id)).flatMap((d) => d.points) : []
  ];
  return { xs: u.map((d) => d.x), ys: u.map((d) => d.y) };
}, l0 = (l, s) => l.rooms.filter((o) => s(o.id)).flatMap((o) => o.doors.map((u) => Il(o, u))), i0 = (l, s, o) => {
  let u = null;
  for (const d of l)
    for (const f of s) {
      const p = f - d;
      Math.abs(p) <= o && (!u || Math.abs(p) < Math.abs(u.shift)) && (u = { shift: p, line: f });
    }
  return u;
}, s0 = (l, s) => s > 0 ? Math.round(l / s) * s - l : 0, dx = (l, s, o, u) => {
  const d = i0(l.map((p) => p.x), s.xs, o), f = i0(l.map((p) => p.y), s.ys, o);
  return {
    delta: { x: (d == null ? void 0 : d.shift) ?? s0(l[0].x, u), y: (f == null ? void 0 : f.shift) ?? s0(l[0].y, u) },
    x: (d == null ? void 0 : d.line) ?? null,
    y: (f == null ? void 0 : f.line) ?? null
  };
}, mt = Or({ spots: [], busy: null }), fx = 55, Q0 = (l) => Math.abs(Math.atan2(l.x, l.y) * 180 / Math.PI), hx = (l, s, o) => {
  if (Q0(Xt(At(o, s), -s.rotation)) > fx) return !1;
  const u = _a(s.rotation), d = Be(s, { x: u.x * 50, y: u.y * 50 }), f = l.rooms.flatMap((p) => p.doors.map((x) => ({ at: Il(p, x), half: x.width / 2 + 100 })));
  return l.rooms.every(
    (p) => p.points.every((x, g) => {
      const S = px(d, o, x, p.points[(g + 1) % p.points.length]);
      return !S || Le(S, o) < 50 || f.some((F) => Le(F.at, S) <= F.half);
    })
  );
}, px = (l, s, o, u) => {
  const d = At(s, l), f = At(u, o), p = d.x * f.y - d.y * f.x;
  if (Math.abs(p) < 1e-9) return null;
  const x = ((o.x - l.x) * f.y - (o.y - l.y) * f.x) / p, g = ((o.x - l.x) * d.y - (o.y - l.y) * d.x) / p;
  return x > 0 && x < 1 && g >= 0 && g <= 1 ? { x: l.x + d.x * x, y: l.y + d.y * x } : null;
}, os = (l, s) => {
  const o = l.reduce((S, F) => S + F.weight, 0), u = (S) => ({
    x: l.reduce((F, w) => F + w.weight * S(w).x, 0) / o,
    y: l.reduce((F, w) => F + w.weight * S(w).y, 0) / o
  }), d = s ? { x: 0, y: 0 } : u((S) => S.from), f = s ?? u((S) => S.to);
  let p = 0, x = 0;
  for (const S of l) {
    const F = At(S.from, d), w = At(S.to, f);
    p += S.weight * (F.x * w.x + F.y * w.y), x += S.weight * (F.x * w.y - F.y * w.x);
  }
  const g = Math.atan2(x, p) * 180 / Math.PI;
  return { ...At(f, Xt(d, g)), rotation: g };
}, xx = (l) => 100 + 0.04 * Math.hypot(l.x, l.y) + 12 * Math.max(0, Q0(l) - 30), o0 = 150, gx = 60, mx = 500, yx = 900, vx = 45, wx = (l, s, o) => {
  let u = o.flatMap((w) => w.seen[s.id] ? [{ from: w.seen[s.id], to: w.at, weight: xx(w.seen[s.id]) ** -2 }] : []);
  if (u.length === 0) return null;
  const d = (w, C) => Le(Be(Xt(C.from, w.rotation), w), C.to), f = { from: { x: 0, y: 0 }, to: { x: s.x, y: s.y }, weight: o0 ** -2 }, p = () => {
    let w = os([...u, f]);
    for (let C = 0; u.length >= 3 && C < 10; C++) {
      const V = Le(os(u), s);
      w = os([...u, { ...f, weight: f.weight / (1 + (V / (1.5 * o0)) ** 4) }]);
    }
    return w;
  };
  let x = p();
  const g = u.toSorted((w, C) => d(x, C) - d(x, w))[0];
  u.length >= 3 && d(x, g) > yx && (u = u.filter((w) => w !== g), x = p());
  const S = Ol(l.rooms, s);
  if (S && S.distance <= gx) {
    const { a: w, b: C } = Qn(S.room, S.segment), V = E0(x, w, C);
    V.distance <= mx && (x = os(u, V.point));
  }
  const F = Math.sqrt(u.reduce((w, C) => w + d(x, C) ** 2, 0) / u.length);
  return {
    x: Math.round(x.x),
    y: Math.round(x.y),
    rotation: Math.round(cr(x.rotation) * 10) / 10,
    error: F,
    spots: u.length,
    sure: u.length > 1 || Math.abs(cr(x.rotation - s.rotation)) <= vx
  };
}, kx = (l, s, o) => {
  const d = l.rooms.flatMap((f) => f.doors.map((p) => Il(f, p))).toSorted((f, p) => Le(f, s) - Le(p, s))[0];
  return d && Le(d, s) <= o ? d : s;
}, jx = 1500, ga = 3e3, a0 = 100, Cx = 400, Ex = async (l, s) => {
  var x;
  mt.set({ busy: s });
  const o = {}, u = Date.now() + jx + ga;
  for (; Date.now() < u; ) {
    if (await new Promise((g) => setTimeout(g, a0)), mt.get().busy !== s) return "stopped";
    if (!(Date.now() < u - ga))
      for (const g of l.sensors) {
        const S = Ua([g], ce.get());
        S.length === 1 && hx(l, g, s) && (o[x = g.id] ?? (o[x] = [])).push(Xt(At(S[0].at, g), -g.rotation));
      }
  }
  mt.set({ busy: null });
  const d = (g) => g.toSorted((S, F) => S - F)[g.length >> 1], f = {};
  let p = !1;
  for (const [g, S] of Object.entries(o)) {
    if (S.length < ga / a0 / 2) continue;
    const F = { x: d(S.map((w) => w.x)), y: d(S.map((w) => w.y)) };
    S.filter((w) => Le(w, F) > Cx).length > S.length / 4 ? p = !0 : f[g] = F;
  }
  return Object.keys(f).length === 0 ? p ? "moved" : "nobody" : (mt.set({ spots: [...mt.get().spots, { at: s, seen: f }] }), "ok");
}, Sx = {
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
}, fn = ({ name: l }) => /* @__PURE__ */ r.jsx("svg", { viewBox: "0 0 24 24", className: "icon", "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("path", { d: Sx[l] }) }), xn = ({ icon: l, label: s, onClick: o, active: u, disabled: d }) => /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${u ? "active" : ""}`, "aria-label": s, title: s, "aria-pressed": u, disabled: d, onClick: o, children: /* @__PURE__ */ r.jsx(fn, { name: l }) }), Yl = () => {
  const l = Z.useRef(null);
  return Z.useEffect(() => {
    l.current.parentElement.scrollTop = 0;
  }, []), /* @__PURE__ */ r.jsxs("button", { ref: l, type: "button", className: "back", onClick: $r, children: [
    /* @__PURE__ */ r.jsx(fn, { name: "back" }),
    "Back"
  ] });
}, Xa = ({ label: l, value: s, onSave: o, autoFocus: u }) => {
  const [d, f] = Z.useState(s), p = Z.useRef(!1);
  Z.useEffect(() => f(s), [s]);
  const x = () => {
    const g = d.trim().slice(0, 100), S = !p.current;
    p.current = !1, S && g && g !== s ? o(g) : f(s);
  };
  return /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
    /* @__PURE__ */ r.jsx("span", { children: l }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        value: d,
        maxLength: 100,
        autoFocus: u,
        onFocus: (g) => u && g.target.select(),
        onChange: (g) => f(g.target.value),
        onBlur: x,
        onKeyDown: (g) => {
          const S = (g.metaKey || g.ctrlKey) && g.key === "z";
          (g.key === "Enter" || S && d === s) && g.currentTarget.blur(), g.key === "Escape" && (p.current = !0, g.currentTarget.blur());
        }
      }
    )
  ] });
}, Kt = ({ label: l, value: s, unit: o, onSave: u, min: d = -1 / 0, max: f = 1 / 0, step: p = 1, decimals: x = 0, disabled: g }) => {
  const S = String(Number(s.toFixed(x))), [F, w] = Z.useState(S), [C, V] = Z.useState(!1);
  Z.useEffect(() => {
    w(S), V(!1);
  }, [S]);
  const z = Z.useRef(!1), D = async (ue) => {
    if (!z.current) {
      z.current = !0;
      try {
        await u(ue);
      } catch {
        w(S);
      } finally {
        z.current = !1;
      }
    }
  }, I = () => {
    const ue = Number(F.replace(",", "."));
    if (F.trim() === S) return V(!1);
    if (F.trim() === "" || !Number.isFinite(ue) || ue < d || ue > f) return V(!0);
    V(!1), D(ue);
  }, fe = `Enter a number${d > -1 / 0 ? ` from ${d}` : ""}${f < 1 / 0 ? ` up to ${f}` : ""}`;
  return /* @__PURE__ */ r.jsxs("label", { className: "field number", children: [
    /* @__PURE__ */ r.jsx("span", { children: l }),
    /* @__PURE__ */ r.jsxs("span", { className: "with-unit", children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          inputMode: "decimal",
          value: F,
          disabled: g,
          "aria-invalid": C,
          title: C ? fe : void 0,
          onChange: (ue) => w(ue.target.value),
          onBlur: I,
          onKeyDown: (ue) => {
            if (ue.key === "Enter" && I(), ue.key === "Escape" && (w(S), V(!1)), ue.key === "ArrowUp" || ue.key === "ArrowDown") {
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
}, Xl = ({ label: l, value: s, options: o, onChange: u, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
  /* @__PURE__ */ r.jsx("span", { children: l }),
  /* @__PURE__ */ r.jsx("select", { value: s, disabled: d, onChange: (f) => u(f.target.value), children: o.map((f) => /* @__PURE__ */ r.jsx("option", { value: f.value, disabled: f.disabled, children: f.label }, f.value)) })
] }), Un = ({ label: l, hint: s, checked: o, onChange: u, disabled: d }) => /* @__PURE__ */ r.jsxs("label", { className: "toggle", children: [
  /* @__PURE__ */ r.jsx("input", { type: "checkbox", role: "switch", checked: o, disabled: d, onChange: (f) => u(f.target.checked) }),
  /* @__PURE__ */ r.jsxs("span", { children: [
    l,
    s && /* @__PURE__ */ r.jsx("small", { children: s })
  ] })
] }), Zt = ({ title: l, children: s, action: o }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("header", { children: [
    /* @__PURE__ */ r.jsx("h3", { children: l }),
    o
  ] }),
  s
] }), ys = ({ title: l, onClose: s, children: o, footer: u, wide: d }) => {
  const f = Z.useRef(null), p = Z.useId();
  return Z.useEffect(() => {
    const x = f.current;
    x.open || x.showModal();
    const g = () => x.showModal();
    return x.addEventListener("close", g), () => {
      x.removeEventListener("close", g), x.close();
    };
  }, []), /* @__PURE__ */ r.jsx(
    "dialog",
    {
      ref: f,
      className: d ? "wide" : "",
      "aria-labelledby": p,
      onCancel: (x) => {
        x.preventDefault(), s();
      },
      onPointerDown: (x) => x.target === f.current && s(),
      children: /* @__PURE__ */ r.jsxs("div", { className: "dialog-body", children: [
        /* @__PURE__ */ r.jsxs("header", { children: [
          /* @__PURE__ */ r.jsx("h2", { id: p, children: l }),
          /* @__PURE__ */ r.jsx(xn, { icon: "close", label: "Close", onClick: s })
        ] }),
        /* @__PURE__ */ r.jsx("div", { className: "dialog-content", children: o }),
        u && /* @__PURE__ */ r.jsx("footer", { children: u })
      ] })
    }
  );
}, u0 = ({ icon: l, label: s, children: o }) => {
  const [u, d] = Z.useState(!1), f = Z.useRef(null);
  return Z.useEffect(() => {
    if (!u) return;
    const p = (g) => {
      var S;
      (S = f.current) != null && S.contains(g.target) || d(!1);
    }, x = (g) => g.key === "Escape" && d(!1);
    return window.addEventListener("pointerdown", p, !0), window.addEventListener("keydown", x), () => {
      window.removeEventListener("pointerdown", p, !0), window.removeEventListener("keydown", x);
    };
  }, [u]), /* @__PURE__ */ r.jsxs("div", { className: "menu", ref: f, children: [
    /* @__PURE__ */ r.jsx("button", { type: "button", className: `icon-button ${u ? "active" : ""}`, "aria-label": s, title: s, "aria-expanded": u, onClick: () => d(!u), children: /* @__PURE__ */ r.jsx(fn, { name: l }) }),
    u && /* @__PURE__ */ r.jsx("div", { className: "menu-items", children: o(() => d(!1)) })
  ] });
}, Ax = 3, Fx = 400, Y0 = () => {
  Qr("layout"), hr({ kind: "calibrate" });
};
$.subscribe(() => {
  const { spots: l, busy: s } = mt.get();
  $.get().tool.kind !== "calibrate" && (l.length > 0 || s) && mt.set({ spots: [], busy: null });
});
const Dx = {
  nobody: "No sensor that can see this spot saw exactly one person. Are you alone, and is this the right place?",
  moved: "You moved, or someone else did. Stand still and tap the spot again."
}, Wx = async (l, s, o) => {
  if (mt.get().busy) return;
  const u = await Ex(l, kx(l, s, o));
  (u === "nobody" || u === "moved") && Ft(Dx[u], !0);
}, X0 = (l) => {
  const s = mt.use((o) => o.spots);
  return new Map(l.sensors.flatMap((o) => {
    const u = wx(l, o, s);
    return u ? [[o.id, u]] : [];
  }));
}, Nx = (l, s) => {
  const o = new Map([...s].filter(([, u]) => u.sure));
  Ue(l.id, (u) => [...o].reduce((d, [f, { x: p, y: x, rotation: g }]) => Tl(d, f, { x: p, y: x, rotation: g }), u)), Ql(), Ft(`Calibrated ${o.size} sensor${o.size === 1 ? "" : "s"}. Walk around to check, then press Apply.`);
}, bx = ({ floor: l }) => {
  const s = mt.use((d) => d.busy !== null), o = mt.use((d) => d.spots.length), u = X0(l);
  return /* @__PURE__ */ r.jsxs("div", { className: "tool-hint", role: "status", children: [
    /* @__PURE__ */ r.jsx("span", { children: s ? "Stand still…" : "Stand somewhere you can point out, like a doorway. Tap that spot and stand still." }),
    o > 0 && /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", disabled: s || ![...u.values()].some((d) => d.sure), onClick: () => Nx(l, u), children: [
      "Use ",
      o,
      " spot",
      o === 1 ? "" : "s"
    ] }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Ql, children: "Cancel" })
  ] });
}, Mx = ({ floor: l }) => {
  const s = mt.use((p) => p.spots), o = mt.use((p) => p.busy !== null), u = ce.use((p) => p.sensors), d = ce.use((p) => l.sensors.filter((x) => {
    var g;
    return !fr(p, (g = p.sensors) == null ? void 0 : g.find((S) => S.id === x.id));
  }).map((x) => x.id).join()), f = X0(l);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Calibrate" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Finds out how the sensors really hang. Take your phone with you, and make sure nobody else walks around. The dashed circles are doorways: stand in the middle of the opening." }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Three or four spots per sensor work best, some near and some far, left and right. One spot can count for more than one sensor." }),
    /* @__PURE__ */ r.jsx(Zt, { title: "Sensors", children: l.sensors.map((p) => {
      var F;
      const x = f.get(p.id), g = x && Math.hypot(x.x - p.x, x.y - p.y) / 10, S = x && Math.abs((x.rotation - p.rotation + 540) % 360 - 180);
      return /* @__PURE__ */ r.jsxs("div", { className: "entity", children: [
        /* @__PURE__ */ r.jsx("span", { className: `dot ${x && x.spots >= Ax ? "on" : ""}` }),
        /* @__PURE__ */ r.jsxs("div", { children: [
          ((F = u == null ? void 0 : u.find((w) => w.id === p.id)) == null ? void 0 : F.name) ?? "Unknown sensor",
          /* @__PURE__ */ r.jsx("small", { children: d.split(",").includes(p.id) ? x ? x.sure ? `${x.spots} spot${x.spots === 1 ? "" : "s"}: turns ${S.toFixed(0)}°, moves ${g.toFixed(0)} cm` : "One spot does not fit how it is drawn. Add another to be sure." : "No spots yet" : "Offline" }),
          x && x.spots > 1 && x.error > Fx && /* @__PURE__ */ r.jsxs("small", { className: "problem", children: [
            "The spots do not fit together, ",
            (x.error / 10).toFixed(0),
            " cm off. Is the room drawn in the right size?"
          ] })
        ] })
      ] }, p.id);
    }) }),
    s.length > 0 && /* @__PURE__ */ r.jsx("div", { className: "row", children: /* @__PURE__ */ r.jsx("button", { type: "button", disabled: o, onClick: () => mt.set({ spots: s.slice(0, -1) }), children: "Remove the last spot" }) })
  ] });
}, ma = {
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
}, K0 = (l) => {
  var o;
  const s = (o = ma[l]) == null ? void 0 : o.call(ma, {});
  return (s == null ? void 0 : s.props.children) ?? /* @__PURE__ */ r.jsx("rect", { width: "100", height: "100", rx: "6", fill: "#b9b2a6", stroke: "#8d8678", strokeWidth: "2" });
}, Z0 = [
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
], Bx = new Map(Z0.map((l) => [l.id, l.color])), _x = (l) => Bx.get(l) ?? null, Tr = 90, pn = (l, s = !0) => l.map((o, u) => `${u === 0 ? "M" : "L"}${o.x} ${o.y}`).join("") + (s ? "Z" : ""), vs = ({ at: l, px: s, size: o = 12, className: u = "", children: d }) => /* @__PURE__ */ r.jsx("text", { x: l.x, y: l.y, fontSize: o * s, strokeWidth: 3 * s, className: `label ${u}`, children: d }), Px = Z.memo(({ room: l, selected: s, active: o, live: u }) => {
  const d = (Vr(l.id) ?? 0) > 0 && u, f = _x(l.material);
  return /* @__PURE__ */ r.jsxs("g", { "data-hit": o ? "room" : void 0, "data-id": l.id, className: o ? "hit" : "quiet", children: [
    /* @__PURE__ */ r.jsx("path", { d: pn(l.points), className: "room" }),
    f && /* @__PURE__ */ r.jsx("path", { d: pn(l.points), fill: f, opacity: 0.3 }),
    d && /* @__PURE__ */ r.jsx("path", { d: pn(l.points), className: "room-occupied" }),
    s && /* @__PURE__ */ r.jsx("path", { d: pn(l.points), className: "room-selected" })
  ] });
}), zx = ({ floor: l, selected: s, active: o, live: u }) => /* @__PURE__ */ r.jsx("g", { children: l.rooms.map((d) => /* @__PURE__ */ r.jsx(Px, { room: d, selected: d.id === s, active: o, live: u }, d.id)) }), Rx = ({ room: l, index: s, px: o, selected: u, active: d }) => {
  const f = l.doors[s], { a: p, b: x } = Qn(l, f.segment), g = Math.atan2(x.y - p.y, x.x - p.x) * 180 / Math.PI, S = p.x + (x.x - p.x) * f.position, F = p.y + (x.y - p.y) * f.position, w = f.width / 2, C = mn(l.points) > 0 ? 1 : -1, V = f.swing === "in" ? C : -C, z = (D, I, fe) => /* @__PURE__ */ r.jsx(
    "path",
    {
      d: `M${D} ${V * I}L${D} 0M${D} ${V * I}A${I} ${I} 0 0 ${D * V < 0 ? 0 : 1} ${D < 0 ? D + I : D - I} 0`,
      className: "door-leaf",
      strokeWidth: 1.5 * o
    },
    fe
  );
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${S} ${F}) rotate(${g})`, "data-hit": d ? "door" : void 0, "data-id": f.id, className: `${d ? "hit" : "quiet"} ${u ? "selected" : ""}`, children: [
    /* @__PURE__ */ r.jsx("rect", { x: -w, y: -Tr / 2 - 2, width: f.width, height: Tr + 4, className: "door-gap" }),
    f.style === "single" && z(f.hinge === "left" ? -w : w, f.width, "leaf"),
    f.style === "double" && [z(-w, w, "l"), z(w, w, "r")],
    f.style === "sliding" && /* @__PURE__ */ r.jsx("path", { d: `M${f.hinge === "left" ? -w : 0} ${C * 20}h${w}`, className: "door-leaf", strokeWidth: 4 * o }),
    d && /* @__PURE__ */ r.jsx("rect", { x: -w, y: -Math.max(150, 12 * o), width: f.width, height: 2 * Math.max(150, 12 * o), fill: "transparent" }),
    u && /* @__PURE__ */ r.jsx("rect", { x: -w, y: -Tr, width: f.width, height: Tr * 2, className: "outline", strokeWidth: 2 * o })
  ] });
}, Lx = Z.memo(({ floor: l, px: s, selected: o, active: u }) => /* @__PURE__ */ r.jsxs("g", { children: [
  l.rooms.map((d) => /* @__PURE__ */ r.jsx("path", { d: pn(d.points), className: "wall", strokeWidth: Math.max(Tr, 2 * s) }, d.id)),
  l.rooms.flatMap(
    (d) => d.doors.map((f, p) => /* @__PURE__ */ r.jsx(Rx, { room: d, index: p, px: s, selected: f.id === o, active: u }, f.id))
  ),
  l.rooms.map((d) => {
    const f = gn(d.points);
    return (f.maxX - f.minX) / s < 60 ? null : /* @__PURE__ */ r.jsx(vs, { at: { x: S0(d.points).x, y: f.minY + 18 * s + Tr / 2 }, px: s, size: 12, className: "room-name", children: d.name }, d.id);
  })
] })), Tx = Z.memo(({ floor: l, px: s, selected: o, active: u }) => /* @__PURE__ */ r.jsx("g", { opacity: u ? 1 : 0.55, children: l.furniture.map((d) => /* @__PURE__ */ r.jsxs(
  "g",
  {
    transform: `translate(${d.x} ${d.y}) rotate(${d.rotation})`,
    "data-hit": u ? "furniture" : void 0,
    "data-id": d.id,
    className: u ? "hit" : "quiet",
    children: [
      /* @__PURE__ */ r.jsx("g", { transform: `scale(${(d.mirrored ? -1 : 1) * (d.width / 100)} ${d.depth / 100}) translate(-50 -50)`, children: K0(d.typeId) }),
      d.id === o && /* @__PURE__ */ r.jsx("rect", { x: -d.width / 2, y: -d.depth / 2, width: d.width, height: d.depth, className: "outline", strokeWidth: 2 * s })
    ]
  },
  d.id
)) })), $x = Z.memo(({ zone: l, px: s, selected: o, active: u, labels: d }) => {
  const f = (Vr(l.id) ?? 0) > 0, p = gn(l.points), x = (p.maxX - p.minX) / s;
  return /* @__PURE__ */ r.jsxs(
    "g",
    {
      "data-hit": u ? "zone" : void 0,
      "data-id": l.id,
      className: `zone zone-${l.type} ${f ? "occupied" : ""} ${o ? "selected" : ""} ${u ? "hit" : "quiet"}`,
      children: [
        /* @__PURE__ */ r.jsx("path", { d: pn(l.points), className: "zone-fill", strokeWidth: (o || f ? 2.5 : 1.5) * s }),
        l.type === "exclusion" && /* @__PURE__ */ r.jsx("path", { d: pn(l.points), fill: "url(#hatch)" }),
        d && x > 34 && /* @__PURE__ */ r.jsx(vs, { at: S0(l.points), px: s, size: 12, className: "zone-name", children: l.name.length * 7 > x ? `${l.name.slice(0, Math.max(2, Math.floor(x / 7) - 1))}…` : l.name })
      ]
    }
  );
}), c0 = ({ floor: l, px: s, selected: o, active: u, labels: d }) => {
  const f = [...l.zones].sort(
    (p, x) => +(p.id === o) - +(x.id === o) || Math.abs(mn(x.points)) - Math.abs(mn(p.points))
  );
  return /* @__PURE__ */ r.jsx("g", { children: f.map((p) => /* @__PURE__ */ r.jsx(
    $x,
    {
      zone: p,
      px: s,
      selected: p.id === o,
      active: u,
      labels: d
    },
    p.id
  )) });
}, Ix = ({ sensor: l, px: s, strong: o }) => {
  const u = Oa(l.id), d = ce.use((g) => u ? R0(g.states, u) : 6e3), f = ((u == null ? void 0 : u.fovDeg) ?? 120) / 2 * Math.PI / 180, p = Math.sin(f) * d, x = Math.cos(f) * d;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${l.x} ${l.y}) rotate(${l.rotation})`, className: `coverage quiet ${o ? "strong" : ""}`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 0L${p} ${x}A${d} ${d} 0 0 1 ${-p} ${x}Z`, strokeWidth: s }),
    o && /* @__PURE__ */ r.jsx("path", { d: `M0 0V${d}`, strokeWidth: s, strokeDasharray: `${6 * s} ${4 * s}`, fill: "none" })
  ] });
}, d0 = ({ floor: l, px: s, selected: o, active: u, coverage: d, part: f }) => {
  const p = ie.use((g) => g.plan), x = ce.use((g) => g.sensors);
  return /* @__PURE__ */ r.jsx("g", { children: l.sensors.map((g) => {
    var V;
    const S = g.id === o, F = ms(p, g.id);
    if (f === "coverage")
      return d || S ? /* @__PURE__ */ r.jsx("g", { style: { color: F }, children: /* @__PURE__ */ r.jsx(Ix, { sensor: g, px: s, strong: S }) }, g.id) : null;
    const w = _a(g.rotation), C = (V = x == null ? void 0 : x.find((z) => z.id === g.id)) == null ? void 0 : V.name;
    return /* @__PURE__ */ r.jsxs("g", { style: { color: F }, "data-hit": u ? "sensor" : void 0, "data-id": g.id, className: `sensor ${u ? "hit" : "quiet"} ${S ? "selected" : ""}`, children: [
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 16 * s, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("path", { d: `M${g.x} ${g.y}l${w.x * 14 * s} ${w.y * 14 * s}`, strokeWidth: 4 * s, strokeLinecap: "round", stroke: "currentColor" }),
      /* @__PURE__ */ r.jsx("circle", { cx: g.x, cy: g.y, r: 7 * s, fill: "currentColor", className: "sensor-dot", strokeWidth: 2 * s }),
      S && C && /* @__PURE__ */ r.jsx(vs, { at: { x: g.x - w.x * 26 * s, y: g.y - w.y * 22 * s }, px: s, children: C })
    ] }, g.id);
  }) });
}, Ox = 5 * 6e4, Ux = ({ floor: l, px: s }) => {
  const o = ie.use((z) => z.plan), u = ce.use((z) => z), d = Re.use((z) => z.states), f = Re.use((z) => z.at), p = $.use((z) => z.trails), x = $.use((z) => z.raw), g = $.use((z) => z.mode) === "live" && d === null, S = Z.useRef(/* @__PURE__ */ new Map()), F = d ? l.sensors.flatMap((z) => {
    var fe;
    const D = (fe = u.sensors) == null ? void 0 : fe.find((ue) => ue.id === z.id), I = D ? Aa(d, D) ?? Aa(u.states, D) : null;
    return D && I !== null ? L0(z, D, I, (ue) => d[ue]) : [];
  }) : g && !x ? [] : Ua(l.sensors, u), w = g ? Gp(u, l.id).map((z) => ({ key: z.id, at: { x: z.x, y: z.y }, sensorId: null, waits: z.waits })) : F;
  Z.useEffect(() => S.current.clear(), [p, l.id, d === null, g]);
  const C = f ?? Date.now();
  if (p)
    for (const z of w) {
      const D = S.current.get(z.key) ?? [], I = D.at(-1);
      if (!I || Le(I.p, z.at) > 60) {
        const fe = I && C - I.time < 1500 && Le(I.p, z.at) < 1500;
        D.push({ p: z.at, time: C, from: fe ? I.from : C });
      } else I.time = C;
      S.current.set(z.key, D.filter((fe) => C - fe.time < Ox && fe.time <= C));
    }
  const V = (z) => z ? ms(o, z) : "var(--accent)";
  return /* @__PURE__ */ r.jsxs("g", { className: "quiet", children: [
    p && [...S.current].map(([z, D]) => /* @__PURE__ */ r.jsx(
      "path",
      {
        d: D.map(({ p: I, from: fe }, ue) => {
          var Ne;
          return `${((Ne = D[ue - 1]) == null ? void 0 : Ne.from) === fe ? "L" : "M"}${I.x} ${I.y}`;
        }).join(""),
        className: "trail",
        style: { color: V(g ? null : z.replace(/-\d+$/, "")) },
        strokeWidth: 2.5 * s
      },
      z
    )),
    g && F.map((z) => /* @__PURE__ */ r.jsx("circle", { cx: z.at.x, cy: z.at.y, r: 5 * s, fill: V(z.sensorId), opacity: 0.7 }, z.key)),
    w.map((z) => /* @__PURE__ */ r.jsxs("g", { className: z.waits ? "person waits" : "person", style: { color: V(z.sensorId), transform: `translate(${z.at.x}px, ${z.at.y}px)` }, children: [
      z.waits && /* @__PURE__ */ r.jsx("title", { children: "Still here: nobody saw them leave" }),
      /* @__PURE__ */ r.jsx("circle", { r: 17 * s, className: "person-halo" }),
      /* @__PURE__ */ r.jsx("circle", { r: 9 * s, className: "person-dot", strokeWidth: 2.5 * s })
    ] }, z.key))
  ] });
}, Hx = ({ floor: l, px: s }) => {
  const { spots: o, busy: u } = mt.use((f) => f), d = l.rooms.flatMap((f) => f.doors.map((p) => ({ id: p.id, at: Il(f, p) })));
  return /* @__PURE__ */ r.jsxs("g", { className: "quiet calibration", children: [
    d.map((f) => /* @__PURE__ */ r.jsx("circle", { cx: f.at.x, cy: f.at.y, r: 16 * s, className: "doorway", strokeWidth: 2 * s, strokeDasharray: `${5 * s} ${4 * s}` }, f.id)),
    o.map((f, p) => /* @__PURE__ */ r.jsxs("g", { children: [
      /* @__PURE__ */ r.jsx("circle", { cx: f.at.x, cy: f.at.y, r: 11 * s, className: "spot" }),
      /* @__PURE__ */ r.jsx("text", { x: f.at.x, y: f.at.y + 4 * s, fontSize: 12 * s, textAnchor: "middle", className: "spot-number", children: p + 1 })
    ] }, p)),
    u && /* @__PURE__ */ r.jsx("circle", { cx: u.x, cy: u.y, r: 14 * s, className: "measuring", strokeWidth: 4 * s })
  ] });
}, ya = 4e-3, f0 = 1.5, h0 = 50, Vx = 10, ps = 40, _l = { x: null, y: null }, G0 = window.matchMedia("(pointer: coarse)").matches, ar = G0 ? 22 : 12, Qx = G0 ? 10 : 4, Yx = () => {
  var l;
  return $.get().dialog !== null || ((l = document.activeElement) == null ? void 0 : l.closest("input, select")) != null;
}, q0 = (l) => {
  const s = Ya.find((o) => o.id === l);
  return { width: (s == null ? void 0 : s.defaultWidth) ?? 600, depth: (s == null ? void 0 : s.defaultDepth) ?? 600 };
}, Xx = () => {
  const l = O0(), { mode: s, selection: o, corner: u, tool: d, draft: f, coverage: p, furniture: x, fit: g } = $.use((B) => B), S = Z.useRef(null), [F, w] = Z.useState({ width: 0, height: 0 }), [C, V] = Z.useState({ x: 0, y: 0, scale: 0.08 }), [z, D] = Z.useState(null), [I, fe] = Z.useState(null), [ue, Ne] = Z.useState(_l), be = Z.useRef(C);
  be.current = C;
  const O = Z.useRef(/* @__PURE__ */ new Map()), se = Z.useRef(null), xe = Z.useRef(!1), te = 1 / C.scale;
  Z.useEffect(() => {
    const B = new ResizeObserver(([M]) => w({ width: M.contentRect.width, height: M.contentRect.height }));
    return B.observe(S.current), () => B.disconnect();
  }, []);
  const Je = Z.useRef(!1), et = Z.useRef({ request: "", size: F });
  Z.useEffect(() => {
    if (!l || F.width === 0) return;
    const B = `${l.id}/${g}`, M = et.current;
    if (M.request === B && (M.size === F || Je.current)) return;
    et.current = { request: B, size: F }, Je.current = !1;
    const P = [...l.rooms.flatMap((ee) => ee.points), ...l.zones.flatMap((ee) => ee.points), ...l.sensors], R = P.length > 0 ? gn(P) : { minX: 0, minY: 0, maxX: 6e3, maxY: 5e3 }, J = Math.min(60, F.width * 0.08), oe = Math.min(
      0.4,
      Math.max(ya, Math.min((F.width - 2 * J) / Math.max(1, R.maxX - R.minX), (F.height - 2 * J) / Math.max(1, R.maxY - R.minY)))
    );
    V({
      scale: oe,
      x: F.width / 2 - (R.minX + R.maxX) / 2 * oe,
      y: F.height / 2 - (R.minY + R.maxY) / 2 * oe
    });
  }, [l, F, g]);
  const He = (B) => {
    const M = S.current.getBoundingClientRect();
    return { x: B.clientX - M.left, y: B.clientY - M.top };
  }, Ve = (B) => {
    const M = be.current;
    return { x: (B.x - M.x) / M.scale, y: (B.y - M.y) / M.scale };
  }, Ke = Z.useCallback((B, M) => {
    Je.current = !0, V((P) => {
      const R = Math.min(f0, Math.max(ya, P.scale * M)), J = R / P.scale;
      return { scale: R, x: B.x - (B.x - P.x) * J, y: B.y - (B.y - P.y) * J };
    });
  }, []);
  Z.useEffect(() => {
    const B = S.current, M = (P) => {
      P.preventDefault(), Ke(He(P), Math.exp(-P.deltaY * (P.ctrlKey ? 0.01 : 15e-4)));
    };
    return B.addEventListener("wheel", M, { passive: !1 }), () => B.removeEventListener("wheel", M);
  }, [Ke]);
  const Ie = (B, M, P) => {
    if (!$.get().snap || P.altKey)
      return Ne(_l), { x: 0, y: 0 };
    const R = dx(B, M, Vx / be.current.scale, h0);
    return Ne({ x: R.x, y: R.y }), R.delta;
  }, Wt = (B) => {
    const M = Bl(us(), /* @__PURE__ */ new Set(), B === "zone"), P = $.get().draft;
    return { xs: [...M.xs, ...P.map((R) => R.x)], ys: [...M.ys, ...P.map((R) => R.y)] };
  }, tt = (B, M, P) => {
    const R = He(B), J = Ve(R);
    let oe = !1;
    return {
      move: (ee, G) => {
        var Y;
        !oe && Le(He(G), R) < Qx || (oe || (Y = P.begin) == null || Y.call(P), oe = !0, M(ee, At(ee, J), G));
      },
      end: (ee) => {
        var G, Y;
        return oe ? (G = P.done) == null ? void 0 : G.call(P, ee) : (Y = P.click) == null ? void 0 : Y.call(P, ee);
      },
      cancel: () => {
        var ee;
        oe && ((ee = P.cancel) == null || ee.call(P));
      }
    };
  }, ke = (B, M) => {
    const P = He(B), R = be.current;
    return tt(
      B,
      (J, oe, ee) => {
        const G = He(ee);
        Je.current = !0, V({ ...R, x: R.x + G.x - P.x, y: R.y + G.y - P.y });
      },
      { click: M }
    );
  }, T = (B, M, P, R) => tt(B, (J, oe, ee) => Ip(M, (G) => P(G, oe, J, ee)), {
    begin: $p,
    click: R,
    done: () => e0(!0),
    cancel: () => e0(!1)
  }), le = (B, M, P, R, J) => {
    const oe = P.kind === "room", ee = oe ? M.rooms.find((ve) => ve.id === P.id) : M.zones.find((ve) => ve.id === P.id);
    if (!ee) return null;
    const G = Bl(M, /* @__PURE__ */ new Set([P.id]), !oe), Y = ee.points, Se = (ve) => {
      const pe = Y.filter((De, nt) => !ve.includes(nt));
      return { xs: [...G.xs, ...pe.map((De) => De.x)], ys: [...G.ys, ...pe.map((De) => De.y)] };
    }, We = (ve, pe) => oe ? Pa(ve, P.id, (De) => Ra(De, pe)) : Ll(ve, P.id, { points: pe });
    if (R === "wall") {
      const ve = (J + 1) % Y.length;
      return T(B, M.id, (pe, De, nt, ft) => {
        const vt = qd(Y, J, De), ht = Ie([vt[J]], Se([J, ve]), ft);
        return We(pe, qd(Y, J, Be(De, ht)));
      });
    }
    if (R === "middle" && Y.length >= or)
      return Ft(`At most ${or} corners.`, !0), null;
    const Qe = R === "middle" ? J + 1 : J;
    return T(
      B,
      M.id,
      (ve, pe, De, nt) => {
        const ft = Be(De, Ie([De], Se(R === "middle" ? [] : [J]), nt));
        return We(ve, R === "middle" ? Ap(Y, J, ft) : Y.map((vt, ht) => ht === Qe ? ft : vt));
      },
      () => $.set({ corner: R === "corner" && $.get().corner !== J ? J : null })
    );
  }, H = (B, M, P, R, J) => {
    const oe = () => Dt(P, R), ee = (o == null ? void 0 : o.id) === R && o.kind === P;
    if (P === "room" || P === "zone") {
      if (!ee) return ke(B, oe);
      const G = Bl(M, /* @__PURE__ */ new Set([R]), P === "zone");
      if (P === "zone") {
        const pe = M.zones.find((De) => De.id === R).points;
        return T(B, M.id, (De, nt, ft, vt) => {
          const ht = pe.map((nn) => Be(nn, nt)), Kl = Ie(ht, G, vt);
          return Ll(De, R, { points: ht.map((nn) => Be(nn, Kl)) });
        });
      }
      const Y = M.rooms.find((pe) => pe.id === R), Se = La(M, Y), We = l0(M, (pe) => pe !== R), Qe = { xs: [...G.xs, ...We.map((pe) => pe.x)], ys: [...G.ys, ...We.map((pe) => pe.y)] }, ve = [...Y.points, ...l0(M, (pe) => pe === R)];
      return T(B, M.id, (pe, De, nt, ft) => {
        const vt = Ie(ve.map((ht) => Be(ht, De)), Qe, ft);
        return Ta(pe, R, Se, Be(De, vt));
      });
    }
    if (P === "door") {
      const G = M.rooms.flatMap((Y) => Y.doors).find((Y) => Y.id === R);
      return T(B, M.id, (Y, Se, We) => F0(Y, G, We, 1 / 0) ?? Y, oe);
    }
    if (P === "sensor") {
      const G = M.sensors.find((Y) => Y.id === R);
      return J === "turn" ? T(B, M.id, (Y, Se, We, Qe) => {
        const ve = At(We, G);
        let pe = Math.atan2(-ve.x, ve.y) * 180 / Math.PI;
        return $.get().snap && !Qe.altKey && (pe = Math.round(pe / 5) * 5), Tl(Y, R, { rotation: cr(Math.round(pe * 10) / 10) });
      }) : T(
        B,
        M.id,
        (Y, Se, We, Qe) => {
          const ve = Be(G, Se), pe = Ie([ve], Bl(M, /* @__PURE__ */ new Set(), !1), Qe);
          return Tl(Y, R, Be(ve, pe));
        },
        oe
      );
    }
    if (P === "furniture") {
      const G = M.furniture.find((Y) => Y.id === R);
      if (J === "turn")
        return T(B, M.id, (Y, Se, We, Qe) => {
          const ve = At(We, G);
          let pe = Math.atan2(ve.x, -ve.y) * 180 / Math.PI;
          return $.get().snap && !Qe.altKey && (pe = Math.round(pe / 15) * 15), Rl(Y, R, { rotation: cr(Math.round(pe)) });
        });
      if (J === "size") {
        const [Y, Se] = [Number(B.target instanceof Element && B.target.getAttribute("data-sx")), Number(B.target instanceof Element && B.target.getAttribute("data-sy"))], We = Be(G, Xt({ x: -Y * G.width / 2, y: -Se * G.depth / 2 }, G.rotation));
        return T(B, M.id, (Qe, ve, pe) => {
          const De = Xt(At(pe, We), -G.rotation), nt = $.get().snap ? h0 : 10, ft = Math.max(100, Math.round(De.x * Y / nt) * nt), vt = Math.max(100, Math.round(De.y * Se / nt) * nt), ht = Be(We, Xt({ x: Y * ft / 2, y: Se * vt / 2 }, G.rotation));
          return Rl(Qe, R, { ...ht, width: ft, depth: vt });
        });
      }
      return T(
        B,
        M.id,
        (Y, Se, We, Qe) => {
          const ve = Be(G, Se), pe = Math.abs(G.rotation % 180) === 90, [De, nt] = pe ? [G.depth, G.width] : [G.width, G.depth], ft = [{ x: ve.x - De / 2, y: ve.y - nt / 2 }, { x: ve.x + De / 2, y: ve.y + nt / 2 }];
          return Rl(Y, R, Be(ve, Ie(ft, Bl(M, /* @__PURE__ */ new Set(), !1), Qe)));
        },
        oe
      );
    }
    return null;
  }, k = (B, M, P) => {
    const R = ps / be.current.scale;
    switch (P.kind) {
      case "draw": {
        const J = P.what, oe = (G) => J === "room" ? U0(M, G) : H0(M, J, G), ee = Wt(J === "room" ? "room" : "zone");
        if (P.shape === "box") {
          const G = Ve(He(B)), Y = Be(G, Ie([G], ee, B));
          let Se = Y;
          return tt(
            B,
            (We, Qe, ve) => {
              Se = Be(We, Ie([We], ee, ve)), fe({ a: Y, b: Se });
            },
            {
              done: () => {
                fe(null), Math.min(Math.abs(Se.x - Y.x), Math.abs(Se.y - Y.y)) >= 100 && oe(D0(Y, Se));
              },
              cancel: () => fe(null),
              click: () => Ft("Press, drag to the opposite corner, and let go.")
            }
          );
        }
        return ke(B, (G) => {
          const Y = $.get().draft;
          if (Y.length >= 3 && Le(G, Y[0]) * be.current.scale < ar) return oe(Y);
          if (Y.length >= or) return Ft(`At most ${or} corners.`, !0);
          $.set({ draft: [...Y, Be(G, Ie([G], ee, B))] });
        });
      }
      case "door":
        return ke(B, (J) => {
          ox(M, J, R) || Ft("Click on a wall to put a door there.");
        });
      case "furniture":
        return ke(B, (J) => sx(M, P.typeId, q0(P.typeId), J));
      case "sensor":
        return ke(B, (J) => ix(M, P.sensorId, J, R));
      case "calibrate":
        return ke(B, (J) => void Wx(M, J, ps * te));
      default:
        return ke(B, $r);
    }
  }, W = () => {
    const [B, M] = [...O.current.values()], P = be.current, R = { x: (B.x + M.x) / 2, y: (B.y + M.y) / 2 }, J = Math.max(1, Le(B, M));
    return {
      move: () => {
        const [oe, ee] = [...O.current.values()];
        if (!oe || !ee) return;
        const G = Math.min(f0, Math.max(ya, P.scale * Le(oe, ee) / J)), Y = G / P.scale;
        Je.current = !0, V({ scale: G, x: (oe.x + ee.x) / 2 - (R.x - P.x) * Y, y: (oe.y + ee.y) / 2 - (R.y - P.y) * Y });
      },
      end: () => {
      },
      cancel: () => {
      }
    };
  }, de = (B) => {
    var Y, Se;
    const M = B.nativeEvent;
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    const P = us();
    if (!P || M.button > 1) return;
    try {
      S.current.setPointerCapture(M.pointerId);
    } catch {
    }
    if (O.current.set(M.pointerId, He(M)), O.current.size > 1) {
      (Y = se.current) == null || Y.cancel(), se.current = O.current.size === 2 ? W() : null;
      return;
    }
    if ((Se = se.current) == null || Se.cancel(), M.button === 1 || xe.current) {
      se.current = ke(M);
      return;
    }
    const { tool: R, selection: J } = $.get();
    if (R.kind !== "select") {
      se.current = k(M, P, R);
      return;
    }
    const oe = M.target.closest("[data-hit]"), ee = oe == null ? void 0 : oe.getAttribute("data-hit"), G = oe == null ? void 0 : oe.getAttribute("data-id");
    if (ee === "outline" && J)
      se.current = le(M, P, J, oe.getAttribute("data-part"), Number(oe.getAttribute("data-i")));
    else if (ee && G) {
      const We = $.get().mode !== "live" && !($.get().mode === "zones" && ee === "sensor");
      se.current = We ? H(M, P, ee, G, oe.getAttribute("data-part") ?? void 0) : ke(M, () => Dt(ee, G));
    } else
      se.current = ke(M, $r);
  }, he = (B) => {
    var J;
    const M = B.nativeEvent, P = Ve(He(M));
    if (O.current.has(M.pointerId) && M.pointerType === "mouse" && M.buttons === 0) return ye(B, !1);
    if (O.current.has(M.pointerId)) {
      O.current.set(M.pointerId, He(M)), (J = se.current) == null || J.move(P, M);
      return;
    }
    const R = $.get().tool;
    R.kind === "draw" ? D(Be(P, Ie([P], Wt(R.what === "room" ? "room" : "zone"), M))) : R.kind !== "select" && D(P);
  }, ye = (B, M) => {
    const P = B.nativeEvent;
    if (!O.current.delete(P.pointerId)) return;
    const R = se.current;
    se.current = null, M ? R == null || R.cancel() : R == null || R.end(Ve(He(P))), Ne(_l);
  };
  if (Z.useEffect(() => {
    d.kind === "select" && (D(null), Ne(_l));
  }, [d]), Z.useEffect(() => {
    const B = (P) => {
      var G;
      if (Yx()) return;
      const R = $.get(), J = us(), oe = P.metaKey || P.ctrlKey, ee = P.key.toLowerCase();
      if (ee === " ") {
        xe.current = !0, document.activeElement === document.body && P.preventDefault();
        return;
      }
      if (oe && (ee === "z" || ee === "y") && R.mode === "live")
        P.preventDefault();
      else if (oe && ee === "z")
        P.preventDefault(), P.shiftKey ? Ea() : P0();
      else if (oe && ee === "y")
        P.preventDefault(), Ea();
      else if (oe && ee === "d")
        P.preventDefault(), J && R.mode === "layout" && ((G = R.selection) == null ? void 0 : G.kind) === "furniture" && V0(J, R.selection.id);
      else {
        if (oe)
          return;
        if (ee === "escape")
          se.current ? (se.current.cancel(), se.current = null, Ne(_l)) : R.tool.kind !== "select" ? Ql() : $r();
        else if (ee === "enter" && R.tool.kind === "draw") Na();
        else if ((ee === "backspace" || ee === "delete") && R.draft.length > 0) $.set({ draft: R.draft.slice(0, -1) });
        else if (ee === "backspace" || ee === "delete")
          J && R.selection && Ka(J, R.selection);
        else if (ee.startsWith("arrow") && J && R.selection) {
          const Y = P.shiftKey ? 100 : 10, Se = { arrowleft: { x: -Y, y: 0 }, arrowright: { x: Y, y: 0 }, arrowup: { x: 0, y: -Y }, arrowdown: { x: 0, y: Y } }[ee];
          Se && Kx(J, R.selection, Se) && P.preventDefault();
        }
      }
    }, M = (P) => {
      P.key === " " && (xe.current = !1);
    };
    return window.addEventListener("keydown", B), window.addEventListener("keyup", M), () => {
      window.removeEventListener("keydown", B), window.removeEventListener("keyup", M);
    };
  }, []), !l) return /* @__PURE__ */ r.jsx("svg", { ref: S, className: "canvas" });
  const we = (o == null ? void 0 : o.kind) === "room" && s === "layout" ? l.rooms.find((B) => B.id === o.id) : (o == null ? void 0 : o.kind) === "zone" && s === "zones" ? l.zones.find((B) => B.id === o.id) : void 0, je = (B) => (o == null ? void 0 : o.kind) === B ? o.id : null, ge = d.kind === "select", Ae = 1e3;
  return /* @__PURE__ */ r.jsxs(
    "svg",
    {
      ref: S,
      className: `canvas ${ge ? "" : "drawing"}`,
      onPointerDown: de,
      onPointerMove: he,
      onPointerUp: (B) => ye(B, !1),
      onPointerCancel: (B) => ye(B, !0),
      onPointerLeave: () => O.current.size === 0 && D(null),
      onDoubleClick: () => d.kind === "draw" && Na(),
      role: "application",
      "aria-label": `Floor plan of ${l.name}`,
      children: [
        /* @__PURE__ */ r.jsxs("defs", { children: [
          /* @__PURE__ */ r.jsx("pattern", { id: "grid", width: Ae, height: Ae, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ r.jsx("path", { d: `M${Ae} 0H0V${Ae}`, className: "grid-line", strokeWidth: te }) }),
          /* @__PURE__ */ r.jsx("pattern", { id: "hatch", width: 9 * te, height: 9 * te, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ r.jsx("path", { d: `M0 0V${9 * te}`, stroke: "currentColor", strokeWidth: 2.5 * te, opacity: 0.55 }) })
        ] }),
        /* @__PURE__ */ r.jsxs("g", { transform: `translate(${C.x} ${C.y}) scale(${C.scale})`, children: [
          C.scale > 0.012 && /* @__PURE__ */ r.jsx("rect", { x: -C.x * te, y: -C.y * te, width: F.width * te, height: F.height * te, fill: "url(#grid)", className: "quiet" }),
          /* @__PURE__ */ r.jsx(zx, { floor: l, px: te, selected: je("room"), active: ge && s === "layout", live: s === "live" }),
          /* @__PURE__ */ r.jsx(d0, { part: "coverage", floor: l, px: te, selected: je("sensor"), active: !1, coverage: p }),
          x && /* @__PURE__ */ r.jsx(Tx, { floor: l, px: te, selected: je("furniture"), active: ge && s === "layout" }),
          s !== "layout" && /* @__PURE__ */ r.jsx(c0, { floor: l, px: te, selected: je("zone"), active: ge, labels: !0 }),
          /* @__PURE__ */ r.jsx(Lx, { floor: l, px: te, selected: je("door"), active: ge && s === "layout" }),
          s === "layout" && /* @__PURE__ */ r.jsx("g", { opacity: 0.45, children: /* @__PURE__ */ r.jsx(c0, { floor: l, px: te, selected: null, active: !1, labels: !1 }) }),
          we && /* @__PURE__ */ r.jsx(Gx, { points: we.points, px: te, walls: o.kind === "room", chosen: u }),
          /* @__PURE__ */ r.jsx(d0, { part: "icons", floor: l, px: te, selected: je("sensor"), active: ge, coverage: p }),
          ge && s === "layout" && (o == null ? void 0 : o.kind) === "furniture" && /* @__PURE__ */ r.jsx(qx, { floor: l, id: o.id, px: te }),
          ge && s === "layout" && (o == null ? void 0 : o.kind) === "sensor" && /* @__PURE__ */ r.jsx(Jx, { floor: l, id: o.id, px: te }),
          /* @__PURE__ */ r.jsx(Ux, { floor: l, px: te }),
          d.kind === "calibrate" && /* @__PURE__ */ r.jsx(Hx, { floor: l, px: te }),
          /* @__PURE__ */ r.jsx(eg, { tool: d, draft: f, hover: z, box: I, floor: l, px: te }),
          ue.x !== null && /* @__PURE__ */ r.jsx("path", { d: `M${ue.x} ${-C.y * te}v${F.height * te}`, className: "guide", strokeWidth: te }),
          ue.y !== null && /* @__PURE__ */ r.jsx("path", { d: `M${-C.x * te} ${ue.y}h${F.width * te}`, className: "guide", strokeWidth: te })
        ] }),
        /* @__PURE__ */ r.jsx(tg, { scale: C.scale, height: F.height })
      ]
    }
  );
}, Na = () => {
  const { tool: l, draft: s } = $.get(), o = us(), u = s.filter((d, f) => f === 0 || Le(d, s[f - 1]) > 20);
  l.kind !== "draw" || !o || u.length < 3 || (l.what === "room" ? U0(o, u) : H0(o, l.what, u));
}, J0 = (l) => {
  const { selection: s, corner: o } = $.get();
  !s || o === null || (Ue(l.id, (u) => {
    if (s.kind === "room") return Pa(u, s.id, (f) => Ra(f, Gd(f.points, o)));
    const d = u.zones.find((f) => f.id === s.id);
    return d ? Ll(u, d.id, { points: Gd(d.points, o) }) : u;
  }), $.set({ corner: null }));
}, Ka = (l, { kind: s, id: o }) => {
  const { mode: u, corner: d } = $.get();
  if (u === "layout" ? s !== "zone" : u === "zones" && s === "zone") {
    if (d !== null) return J0(l);
    Ue(l.id, (p) => {
      switch (s) {
        case "room":
          return { ...p, rooms: p.rooms.filter((x) => x.id !== o) };
        case "door":
          return { ...p, rooms: p.rooms.map((x) => ({ ...x, doors: x.doors.filter((g) => g.id !== o) })) };
        case "furniture":
          return { ...p, furniture: p.furniture.filter((x) => x.id !== o) };
        case "sensor":
          return { ...p, sensors: p.sensors.filter((x) => x.id !== o) };
        case "zone":
          return { ...p, zones: p.zones.filter((x) => x.id !== o) };
      }
    }), $r();
  }
}, Kx = (l, { kind: s, id: o }, u) => {
  const { mode: d } = $.get();
  if (d === "zones" && s === "zone")
    Ue(l.id, (f) => Ll(f, o, { points: f.zones.find((p) => p.id === o).points.map((p) => Be(p, u)) }));
  else if (d === "layout" && s === "furniture")
    Ue(l.id, (f) => Rl(f, o, Be(f.furniture.find((p) => p.id === o), u)));
  else if (d === "layout" && s === "sensor")
    Ue(l.id, (f) => {
      const p = f.sensors.find((x) => x.id === o);
      return Tl(f, o, Be(p, u));
    });
  else if (d === "layout" && s === "room")
    Ue(l.id, (f) => Ta(f, o, La(f, f.rooms.find((p) => p.id === o)), u));
  else return !1;
  return !0;
}, Zx = (l) => `${(l / 1e3).toFixed(2)} m`, ba = ({ points: l, px: s, closed: o }) => /* @__PURE__ */ r.jsx(r.Fragment, { children: l.slice(0, o ? void 0 : -1).map((u, d) => {
  const f = l[(d + 1) % l.length], p = Le(u, f);
  return p / s < 44 ? null : /* @__PURE__ */ r.jsx(vs, { at: { x: (u.x + f.x) / 2, y: (u.y + f.y) / 2 - 10 * s }, px: s, size: 11, children: Zx(p) }, d);
}) }), Gx = ({ points: l, px: s, walls: o, chosen: u }) => /* @__PURE__ */ r.jsxs("g", { className: "handles", children: [
  l.map((d, f) => {
    const p = l[(f + 1) % l.length];
    return /* @__PURE__ */ r.jsxs("g", { children: [
      /* @__PURE__ */ r.jsx("path", { d: `M${d.x} ${d.y}L${p.x} ${p.y}`, className: "edge-hit", strokeWidth: ar * s, "data-hit": "outline", "data-part": "wall", "data-i": f }),
      Le(d, p) / s > 40 && /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "middle", "data-i": f, className: "handle middle", children: [
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: ar * s, fill: "transparent" }),
        /* @__PURE__ */ r.jsx("circle", { cx: (d.x + p.x) / 2, cy: (d.y + p.y) / 2, r: 3.5 * s, strokeWidth: 1.5 * s })
      ] })
    ] }, f);
  }),
  l.map((d, f) => /* @__PURE__ */ r.jsxs("g", { "data-hit": "outline", "data-part": "corner", "data-i": f, className: `handle ${f === u ? "chosen" : ""}`, children: [
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: ar * s, fill: "transparent" }),
    /* @__PURE__ */ r.jsx("circle", { cx: d.x, cy: d.y, r: 5.5 * s, strokeWidth: 2 * s })
  ] }, f)),
  o && /* @__PURE__ */ r.jsx(ba, { points: l, px: s, closed: !0 })
] }), qx = ({ floor: l, id: s, px: o }) => {
  const u = l.furniture.find((f) => f.id === s);
  if (!u) return null;
  const d = -u.depth / 2 - 26 * o;
  return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${u.x} ${u.y}) rotate(${u.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${-u.depth / 2}V${d}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "furniture", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: ar * o, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: d, r: 5.5 * o, strokeWidth: 2 * o })
    ] }),
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([f, p]) => /* @__PURE__ */ r.jsxs("g", { className: "handle", "data-hit": "furniture", "data-id": s, "data-part": "size", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: f * u.width / 2, cy: p * u.depth / 2, r: ar * o, fill: "transparent", "data-sx": f, "data-sy": p }),
      /* @__PURE__ */ r.jsx("circle", { cx: f * u.width / 2, cy: p * u.depth / 2, r: 5 * o, strokeWidth: 2 * o, "data-sx": f, "data-sy": p })
    ] }, `${f}${p}`))
  ] });
}, Jx = ({ floor: l, id: s, px: o }) => {
  const u = l.sensors.find((d) => d.id === s);
  return u ? /* @__PURE__ */ r.jsxs("g", { transform: `translate(${u.x} ${u.y}) rotate(${u.rotation})`, className: "handles", children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 ${14 * o}V${64 * o}`, className: "stem", strokeWidth: o }),
    /* @__PURE__ */ r.jsxs("g", { "data-hit": "sensor", "data-id": s, "data-part": "turn", className: "handle turn", children: [
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * o, r: ar * o, fill: "transparent" }),
      /* @__PURE__ */ r.jsx("circle", { cx: 0, cy: 64 * o, r: 5.5 * o, strokeWidth: 2 * o })
    ] })
  ] }) : null;
}, eg = ({ tool: l, draft: s, hover: o, box: u, floor: d, px: f }) => {
  if (u) {
    const p = D0(u.a, u.b);
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: pn(p), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(ba, { points: p, px: f, closed: !0 })
    ] });
  }
  if (l.kind === "draw" && l.shape === "corners") {
    const p = o ? [...s, o] : s;
    return /* @__PURE__ */ r.jsxs("g", { className: "draft quiet", children: [
      p.length > 1 && /* @__PURE__ */ r.jsx("path", { d: pn(p, !1), strokeWidth: 2 * f }),
      /* @__PURE__ */ r.jsx(ba, { points: p, px: f, closed: !1 }),
      s.map((x, g) => /* @__PURE__ */ r.jsx("circle", { cx: x.x, cy: x.y, r: (g === 0 && s.length > 2 ? 8 : 4) * f, strokeWidth: 2 * f }, g))
    ] });
  }
  if (!o) return null;
  if (l.kind === "door") {
    const p = Ol(d.rooms, o);
    return p && p.distance < ps * f ? /* @__PURE__ */ r.jsx("circle", { cx: p.point.x, cy: p.point.y, r: 9 * f, className: "ghost quiet", strokeWidth: 2 * f }) : null;
  }
  if (l.kind === "sensor") {
    const p = b0(d.rooms, o, ps * f) ?? { ...o, rotation: 0 };
    return /* @__PURE__ */ r.jsxs("g", { transform: `translate(${p.x} ${p.y}) rotate(${p.rotation})`, className: "ghost quiet", children: [
      /* @__PURE__ */ r.jsx("path", { d: "M0 0L5196 3000A6000 6000 0 0 1 -5196 3000Z", strokeWidth: f }),
      /* @__PURE__ */ r.jsx("circle", { r: 7 * f, strokeWidth: 2 * f })
    ] });
  }
  if (l.kind === "furniture") {
    const { width: p, depth: x } = q0(l.typeId);
    return /* @__PURE__ */ r.jsx("rect", { x: o.x - p / 2, y: o.y - x / 2, width: p, height: x, className: "ghost quiet", strokeWidth: 2 * f });
  }
  return null;
}, tg = ({ scale: l, height: s }) => {
  const o = [100, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4].find((u) => u * l >= 50) ?? 2e4;
  return /* @__PURE__ */ r.jsxs("g", { className: "scale-bar quiet", transform: `translate(16 ${s - 16})`, children: [
    /* @__PURE__ */ r.jsx("path", { d: `M0 -5V0H${o * l}V-5` }),
    /* @__PURE__ */ r.jsx("text", { x: o * l / 2, y: -6, children: o < 1e3 ? `${o / 10} cm` : `${o / 1e3} m` })
  ] });
}, ef = (l) => l.map((s) => `${s.x},${s.y}`).join(), ng = (l, s) => ({
  name: l.name,
  shape: ef(l.points),
  doors: l.doors.map((o) => `${o.segment}/${o.position}/${o.width}`).sort().join(),
  area: l.areaId,
  delay: l.offDelay,
  "sitting still": l.hold,
  floor: s.id
}), rg = (l, s) => {
  var o;
  return {
    name: l.name,
    shape: ef(l.points),
    floor: s.id,
    ...l.type === "regular" ? { area: l.areaId, delay: l.offDelay } : { sensors: ((o = l.sensorIds) == null ? void 0 : o.toSorted().join()) ?? null }
  };
}, lg = (l, s) => ({ place: `${l.x},${l.y}`, direction: l.rotation, floor: s.id }), p0 = (l) => {
  const s = l.floors.flatMap((o) => [
    // A floor without rooms or zones has no entities.
    ...o.rooms.length > 0 || o.zones.some((u) => u.type === "regular") ? [{ kind: "floor", id: o.id, name: o.name, aspects: { name: o.name } }] : [],
    ...o.rooms.map((u) => ({ kind: "room", id: u.id, name: u.name, aspects: ng(u, o) })),
    ...o.zones.map((u) => ({ kind: u.type === "regular" ? "zone" : "exclusion", id: u.id, name: u.name, aspects: rg(u, o) })),
    ...o.sensors.map((u) => ({ kind: "sensor", id: u.id, name: null, aspects: lg(u, o) }))
  ]);
  return new Map(s.map((o) => [`${o.kind}/${o.id}`, o]));
}, ig = (l, s) => {
  const o = p0(l), u = p0(s), d = [];
  for (const [f, { kind: p, id: x, name: g, aspects: S }] of u) {
    const F = o.get(f), w = F ? Object.keys(S).filter((C) => S[C] !== F.aspects[C]) : [];
    (!F || w.length > 0) && d.push({ kind: p, id: x, name: g, what: F ? "change" : "add", how: w });
  }
  for (const [f, { kind: p, id: x, name: g }] of o)
    u.has(f) || d.push({ kind: p, id: x, name: g, what: "remove", how: [] });
  return d;
}, tf = () => {
  const l = ie.use((o) => o.plan), s = ie.use((o) => o.applied);
  return Z.useMemo(() => l && s && l !== s ? ig(s, l) : [], [l, s]);
}, ur = () => $.set({ dialog: null }), sg = { add: "New", change: "Change", remove: "Remove" }, og = { floor: "Floor", room: "Room", zone: "Zone", exclusion: "Exclusion", sensor: "Sensor" }, ag = ({ id: l }) => {
  const s = ce.use((d) => d.entities), [o, u] = Z.useState([]);
  return Z.useEffect(() => {
    let d = !0;
    const f = ["occupancy", "people"].flatMap((p) => s[`${l}-${p}`] ?? []);
    return Promise.all(f.map((p) => yt.usedBy(p))).then(
      (p) => d && u([...new Set(p.flat())]),
      () => {
      }
    ), () => {
      d = !1;
    };
  }, [l, s]), o.length === 0 ? null : /* @__PURE__ */ r.jsxs("em", { className: "problem", children: [
    "Still used by ",
    o.map(xp).join(", "),
    "."
  ] });
}, ug = ({ change: l }) => {
  const s = ce.use((u) => {
    var d, f;
    return l.kind === "sensor" ? (f = (d = u.sensors) == null ? void 0 : d.find((p) => p.id === l.id)) == null ? void 0 : f.name : void 0;
  }), o = l.kind === "floor" || l.kind === "room" || l.kind === "zone";
  return /* @__PURE__ */ r.jsxs("li", { children: [
    /* @__PURE__ */ r.jsx("strong", { children: sg[l.what] }),
    /* @__PURE__ */ r.jsxs("span", { children: [
      og[l.kind],
      " ",
      l.name ?? s ?? "that is not in Home Assistant",
      l.how.length > 0 && /* @__PURE__ */ r.jsx("small", { children: l.how.join(", ") }),
      l.what === "remove" && o && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx("small", { children: "Its entities disappear from Home Assistant." }),
        /* @__PURE__ */ r.jsx(ag, { id: l.id })
      ] })
    ] })
  ] });
}, cg = () => {
  const [l, s] = Z.useState(!1), [o, u] = Z.useState(null), d = tf(), f = async () => {
    s(!0), u(null);
    try {
      await Rp(), ur(), Ft("Applied. Home Assistant uses this plan now.");
    } catch (p) {
      u(p.message);
    }
    s(!1);
  };
  return /* @__PURE__ */ r.jsxs(
    ys,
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
        /* @__PURE__ */ r.jsx("ul", { className: "changes", children: d.map((p) => /* @__PURE__ */ r.jsx(ug, { change: p }, `${p.kind}/${p.id}`)) })
      ]
    }
  );
}, dg = () => {
  const [l, s] = Z.useState(""), o = Z.useMemo(() => Ya.filter((u) => u.label.toLowerCase().includes(l.trim().toLowerCase())), [l]);
  return /* @__PURE__ */ r.jsxs(ys, { title: "Add furniture", onClose: ur, wide: !0, children: [
    /* @__PURE__ */ r.jsx("input", { type: "search", "aria-label": "Search furniture", placeholder: "Search", value: l, onChange: (u) => s(u.target.value) }),
    cx.map((u) => {
      const d = o.filter((f) => f.category === u.id);
      return d.length === 0 ? null : /* @__PURE__ */ r.jsxs("section", { children: [
        /* @__PURE__ */ r.jsx("h3", { children: u.label }),
        /* @__PURE__ */ r.jsx("div", { className: "catalog", children: d.map((f) => /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              ur(), hr({ kind: "furniture", typeId: f.id });
            },
            children: [
              /* @__PURE__ */ r.jsx("svg", { viewBox: "-4 -4 108 108", "aria-hidden": "true", children: K0(f.id) }),
              f.label
            ]
          },
          f.id
        )) })
      ] }, u.id);
    }),
    o.length === 0 && /* @__PURE__ */ r.jsx("p", { children: "Nothing found. Pick something with about the same shape and change its size." })
  ] });
}, fg = () => {
  const l = ie.use((o) => o.plan);
  if (!l) return null;
  const s = (o, u) => $l((d) => {
    const f = [...d.floors], [p] = f.splice(o, 1);
    return f.splice(o + u, 0, p), { ...d, floors: f };
  });
  return /* @__PURE__ */ r.jsx(
    ys,
    {
      title: "Floors",
      onClose: ur,
      footer: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "primary",
          onClick: () => {
            const o = Ur();
            Op(o, `Floor ${l.floors.length + 1}`), Qa(o);
          },
          children: "Add a floor"
        }
      ),
      children: l.floors.map((o, u) => /* @__PURE__ */ r.jsxs("div", { className: "floor-row", children: [
        /* @__PURE__ */ r.jsx(Xa, { label: `${o.rooms.length} rooms, ${o.sensors.length} sensors`, value: o.name, onSave: (d) => Ue(o.id, (f) => ({ ...f, name: d })) }),
        /* @__PURE__ */ r.jsx(xn, { icon: "up", label: `Move ${o.name} up`, disabled: u === 0, onClick: () => s(u, -1) }),
        /* @__PURE__ */ r.jsx(xn, { icon: "down", label: `Move ${o.name} down`, disabled: u === l.floors.length - 1, onClick: () => s(u, 1) }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: "danger",
            disabled: l.floors.length === 1,
            onClick: () => {
              $l((d) => ({ ...d, floors: d.floors.filter((f) => f.id !== o.id) })), Qr("layout"), Ft(`Removed ${o.name}. Undo brings it back.`);
            },
            children: "Remove"
          }
        )
      ] }, o.id))
    }
  );
}, x0 = () => {
  var l;
  return new Set((l = ie.get().plan) == null ? void 0 : l.floors.flatMap((s) => s.sensors.map((o) => o.id)));
}, hg = ({ floor: l }) => {
  const [s, o] = Z.useState(null), [u, d] = Z.useState(null), [f, p] = Z.useState(/* @__PURE__ */ new Set()), [x] = Z.useState(x0);
  Z.useEffect(() => {
    yt.importable().then(
      (w) => {
        o(w), p(new Set(w.filter((C) => !C.floor.sensors.some((V) => x.has(V.id))).map((C) => C.floor.id)));
      },
      (w) => d(w.message)
    );
  }, []);
  const g = (s == null ? void 0 : s.filter((w) => f.has(w.floor.id))) ?? [], S = () => {
    Ue(l.id, (w) => Wp(w, g.map((C) => C.floor), x0())), Qr("layout"), $.set({ dialog: null, fit: $.get().fit + 1 }), Ft(g.length > 1 ? "Imported. Click a room, then drag it into place: walls and doors line up by themselves." : "Imported.");
  }, F = (w) => {
    const [C] = w.floor.sensors;
    if (w.problem === "ceiling") return "Without its sensor: Presence Pro cannot use sensors on the ceiling";
    if (!C) return "Without a sensor";
    if (x.has(C.id)) return "Its sensor is already on the plan, so only the room is copied";
    const V = g.find((D) => {
      var I;
      return ((I = D.floor.sensors[0]) == null ? void 0 : I.id) === C.id;
    });
    if (V && V !== w) return `Its sensor goes to ${V.floor.name}, so only the room is copied`;
    if (w.problem === "offline") return "Its sensor is offline, so its zones cannot be copied now";
    const z = w.floor.zones.length;
    return `With its sensor and ${z} zone${z === 1 ? "" : "s"}`;
  };
  return /* @__PURE__ */ r.jsxs(
    ys,
    {
      title: "Import from Zone Configurator",
      onClose: ur,
      footer: /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", disabled: g.length === 0, onClick: S, children: [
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
        u && /* @__PURE__ */ r.jsx("p", { className: "problem", children: u }),
        !u && s === null && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Looking…" }),
        (s == null ? void 0 : s.length) === 0 && /* @__PURE__ */ r.jsx("p", { children: "No rooms found." }),
        s == null ? void 0 : s.map((w) => /* @__PURE__ */ r.jsx(
          Un,
          {
            label: w.floor.name,
            hint: F(w),
            checked: f.has(w.floor.id),
            onChange: (C) => p((V) => new Set(C ? [...V, w.floor.id] : [...V].filter((z) => z !== w.floor.id)))
          },
          w.floor.id
        )),
        s && s.length > 1 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room." })
      ]
    }
  );
}, va = (l, s = !1) => new Date(l).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: s ? "2-digit" : void 0 }), pg = Array.from({ length: 7 }, (l, s) => s / 6), xg = ({ floor: l }) => {
  const { open: s, loading: o, error: u, hours: d, start: f, end: p, occupancy: x, at: g, playing: S, speed: F } = Re.use((O) => O), w = ce.use((O) => O.entities), C = Z.useRef(null), V = Z.useMemo(() => {
    const O = l.zones.filter((xe) => xe.type === "regular").map((xe) => {
      var te;
      return { zone: xe, room: (te = Ul(l, xe)) == null ? void 0 : te.id };
    });
    return [
      ...l.rooms.flatMap((xe) => [{ item: xe, isZone: !1 }, ...O.filter((te) => te.room === xe.id).map(({ zone: te }) => ({ item: te, isZone: !0 }))]),
      ...O.filter((xe) => !xe.room).map(({ zone: xe }) => ({ item: xe, isZone: !0 }))
    ].map(({ item: xe, isZone: te }) => ({
      key: xe.id,
      label: xe.name,
      zone: te,
      spans: T0(x[w[`${xe.id}-occupancy`]], p)
    }));
  }, [l, w, x, p]);
  if (!s) return null;
  const z = p - f, D = (O) => `${(O - f) / z * 100}%`, I = (O) => {
    const se = O.currentTarget.getBoundingClientRect();
    return { time: f + (O.clientX - se.left) / se.width * z, perPixel: z / se.width };
  }, fe = (O) => {
    var He;
    const { time: se, perPixel: xe } = I(O);
    C.current = O.clientX;
    const te = [...O.currentTarget.querySelectorAll(".history-row")].findIndex((Ve) => Ve.contains(O.target)), Je = ([Ve, Ke]) => Math.max(Ve - se, se - Ke, 0), [et] = [...((He = V[te]) == null ? void 0 : He.spans) ?? []].sort((Ve, Ke) => Je(Ve) - Je(Ke));
    if (et && Je(et) <= 8 * xe) return Lr(Math.min(Math.max(se, et[0] + 200), Math.max(et[0] + 200, et[1] - 200)));
    Lr(se);
  }, ue = (O) => {
    O.buttons === 0 && (C.current = null), !(C.current === null || Math.abs(O.clientX - C.current) < 4) && (C.current = -1 / 0, Lr(I(O).time));
  }, Ne = (O) => {
    const se = xa(O);
    se !== null && Lr(se);
  }, be = (O) => {
    const se = { ArrowLeft: -1e3, ArrowRight: 1e3, PageDown: -6e4, PageUp: 6e4 };
    O.key in se && (O.preventDefault(), O.stopPropagation(), Lr((g ?? p) + se[O.key]));
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "history", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "history-controls", children: [
      /* @__PURE__ */ r.jsx(xn, { icon: "previous", label: "Previous detection", onClick: () => Ne(-1), disabled: xa(-1) === null }),
      /* @__PURE__ */ r.jsx(xn, { icon: S ? "pause" : "play", label: S ? "Pause" : "Play", onClick: () => Re.set({ playing: !S }), disabled: g === null }),
      /* @__PURE__ */ r.jsx(xn, { icon: "next", label: "Next detection", onClick: () => Ne(1), disabled: xa(1) === null }),
      /* @__PURE__ */ r.jsx("select", { "aria-label": "Playback speed", value: F, onChange: (O) => Re.set({ speed: Number(O.target.value) }), children: [1, 5, 20].map((O) => /* @__PURE__ */ r.jsxs("option", { value: O, children: [
        O,
        "×"
      ] }, O)) }),
      /* @__PURE__ */ r.jsx("strong", { className: "time", children: g === null ? "Click a detection" : `${new Date(g).toLocaleDateString(void 0, { weekday: "short" })} ${va(g, !0)}` }),
      /* @__PURE__ */ r.jsx("span", { className: "hint", role: "status", children: u ?? (o ? "Loading…" : "") }),
      /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
      /* @__PURE__ */ r.jsxs("select", { "aria-label": "Period", value: d, onChange: (O) => void Wa(l, Number(O.target.value)), children: [
        /* @__PURE__ */ r.jsx("option", { value: 24, children: "Last 24 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 6, children: "Last 6 hours" }),
        /* @__PURE__ */ r.jsx("option", { value: 1, children: "Last hour" })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Wa(l, d), children: "Refresh" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: gs, children: "Back to live" })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-rows", children: [
      /* @__PURE__ */ r.jsx("div", { className: "history-labels", children: V.map((O) => /* @__PURE__ */ r.jsx("span", { className: O.zone ? "" : "strong", children: O.label }, O.key)) }),
      /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: "history-track",
          onPointerDown: fe,
          onPointerMove: ue,
          onKeyDown: be,
          tabIndex: 0,
          role: "slider",
          "aria-label": "Time",
          "aria-valuemin": f,
          "aria-valuemax": p,
          "aria-valuenow": g ?? p,
          "aria-valuetext": g === null ? "Live" : va(g, !0),
          children: [
            V.map((O) => /* @__PURE__ */ r.jsx("div", { className: "history-row", children: O.spans.map(([se, xe]) => /* @__PURE__ */ r.jsx("i", { style: { left: D(Math.max(se, f)), width: `${(xe - Math.max(se, f)) / z * 100}%`, background: "var(--accent)", opacity: O.zone ? 0.6 : 1 } }, se)) }, O.key)),
            g !== null && /* @__PURE__ */ r.jsx("b", { className: "history-cursor", style: { left: D(g) } })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "history-axis", "aria-hidden": "true", children: [
      /* @__PURE__ */ r.jsx("span", {}),
      /* @__PURE__ */ r.jsx("div", { children: pg.map((O) => /* @__PURE__ */ r.jsx("span", { style: { left: `${O * 100}%` }, children: va(f + O * z) }, O)) })
    ] })
  ] });
}, g0 = Or({ areas: [] }), wa = "", nf = ({ item: l, onChange: s }) => {
  const o = g0.use((d) => d.areas);
  Z.useEffect(() => {
    yt.areas().then((d) => g0.set({ areas: [...d].sort((f, p) => f.name.localeCompare(p.name)) }), () => {
    });
  }, []);
  const u = l.areaId !== null && o.length > 0 && !o.some((d) => d.area_id === l.areaId);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      Xl,
      {
        label: "Area in Home Assistant",
        value: l.areaId ?? wa,
        options: [
          { value: wa, label: "Not set here" },
          ...o.map((d) => ({ value: d.area_id, label: d.name })),
          ...u || o.length === 0 ? l.areaId ? [{ value: l.areaId, label: u ? "Removed area" : l.areaId }] : [] : []
        ],
        onChange: (d) => s({ areaId: d === wa ? null : d })
      }
    ),
    /* @__PURE__ */ r.jsx(Kt, { label: "Stays occupied after losing someone", value: l.offDelay, unit: "s", min: 0, max: w0, onSave: (d) => s({ offDelay: d }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Someone who is seen walking away does not have to wait for this." }),
    l.hold !== void 0 && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Kt, { label: "Stays occupied for someone who sits still", value: l.hold, unit: "min", min: 0, max: j0, onSave: (d) => s({ hold: d }) }),
      /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off." })
    ] })
  ] });
}, rf = ({ id: l }) => {
  const s = ce.use((d) => d.entities[`${l}-occupancy`]), o = ce.use((d) => d.entities[`${l}-people`]), u = Vr(l);
  return s ? /* @__PURE__ */ r.jsxs("div", { className: "entity", children: [
    /* @__PURE__ */ r.jsx("span", { className: `dot ${u ? "on" : ""}` }),
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("code", { children: s }),
      o && /* @__PURE__ */ r.jsx("code", { children: o })
    ] })
  ] }) : /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Appears in Home Assistant after you apply the plan." });
}, gg = ({ info: l, setting: s, offline: o }) => {
  const u = Yp(l.entities[s.key]), d = Z.useRef(!1), f = async (g) => {
    try {
      await yt.changeSetting(l, s, g);
    } catch (S) {
      throw Ft(`${s.label}: ${S.message}`, !0), S;
    }
  }, p = (g) => {
    d.current || (d.current = !0, f(g).catch(() => {
    }).finally(() => d.current = !1));
  }, x = o;
  switch (s.control) {
    case "number":
      return /* @__PURE__ */ r.jsx(
        Kt,
        {
          label: s.label,
          value: Number(u == null ? void 0 : u.state) || 0,
          unit: (u == null ? void 0 : u.unit) ?? "",
          min: u == null ? void 0 : u.min,
          max: u == null ? void 0 : u.max,
          step: u == null ? void 0 : u.step,
          decimals: ((u == null ? void 0 : u.step) ?? 1) < 1 ? 2 : 0,
          disabled: x,
          onSave: f
        }
      );
    case "select":
      return /* @__PURE__ */ r.jsx(
        Xl,
        {
          label: s.label,
          value: (u == null ? void 0 : u.state) ?? "",
          options: ((u == null ? void 0 : u.options) ?? [(u == null ? void 0 : u.state) ?? ""]).map((g) => ({ value: g, label: g })),
          disabled: x,
          onChange: p
        }
      );
    case "button":
      return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: x, onClick: () => p(!0), children: s.label });
    default:
      return /* @__PURE__ */ r.jsx(Un, { label: s.label, hint: s.description, checked: (u == null ? void 0 : u.state) === "on", disabled: x, onChange: p });
  }
}, mg = ({ info: l }) => ce.use((o) => !fr(o, l) && Fa(o.states, l).length) ? Fa(ce.get().states, l).map(({ setting: o, value: u, why: d }) => /* @__PURE__ */ r.jsxs("div", { className: "warning", children: [
  /* @__PURE__ */ r.jsx("p", { children: d }),
  /* @__PURE__ */ r.jsxs("button", { type: "button", onClick: () => void yt.changeSetting(l, o, u).catch((f) => Ft(`${o.label}: ${f.message}`, !0)), children: [
    "Set ",
    o.label,
    " to ",
    u
  ] })
] }, o.key)) : null, yg = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/, vg = ({ info: l }) => {
  const s = ce.use((d) => fr(d, l)), o = l.settings.filter((d) => !/^zone\d+OffDelay$/.test(d.key) && d.key !== "polygonZonesEnabled").map((d) => yg.test(d.key) ? { ...d, group: "Not used by Presence Pro" } : d), u = [...new Set(o.map((d) => d.group))].sort((d, f) => Number(d.startsWith("Not")) - Number(f.startsWith("Not")));
  return /* @__PURE__ */ r.jsxs(Zt, { title: "Settings on the sensor", children: [
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: s ? "The sensor is offline." : "Changes take effect right away." }),
    u.map((d, f) => /* @__PURE__ */ r.jsxs("details", { open: f === 0, children: [
      /* @__PURE__ */ r.jsx("summary", { children: d }),
      o.filter((p) => p.group === d).map((p) => /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx(gg, { info: l, setting: p, offline: s }),
        p.description && p.control !== "switch" && /* @__PURE__ */ r.jsx("p", { className: "hint", children: p.description })
      ] }, p.key))
    ] }, d))
  ] });
}, Za = ({ floor: l, sensor: s, canMove: o }) => {
  const u = Oa(s.id), d = ce.use((p) => fr(p, u)), f = (p) => Ue(l.id, (x) => Tl(x, s.id, p));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Yl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: (u == null ? void 0 : u.name) ?? "Unknown sensor" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      u ? [u.model, u.firmware && `firmware ${u.firmware}`, u.area].filter(Boolean).join(", ") : "Home Assistant no longer has this sensor.",
      u && d && " Offline right now."
    ] }),
    u && z0(u) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor." }),
    u && /* @__PURE__ */ r.jsx(mg, { info: u }),
    o && /* @__PURE__ */ r.jsxs(Zt, { title: "Place on the map", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ r.jsx(Kt, { label: "Across", value: s.x / 10, unit: "cm", onSave: (p) => f({ x: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Kt, { label: "Down", value: s.y / 10, unit: "cm", onSave: (p) => f({ y: p * 10 }) }),
        /* @__PURE__ */ r.jsx(Kt, { label: "Turned", value: s.rotation, unit: "°", decimals: 1, min: -180, max: 180, onSave: (p) => f({ rotation: p }) })
      ] }),
      /* @__PURE__ */ r.jsx("button", { type: "button", disabled: d, onClick: Y0, children: "Calibrate by standing somewhere" }),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: "danger",
          onClick: () => {
            Ue(l.id, (p) => ({ ...p, sensors: p.sensors.filter((x) => x.id !== s.id) })), $r();
          },
          children: "Remove from plan"
        }
      )
    ] }),
    u && /* @__PURE__ */ r.jsx(vg, { info: u })
  ] });
}, Ga = ({ floor: l, selection: s, label: o }) => /* @__PURE__ */ r.jsx(
  "button",
  {
    type: "button",
    className: "danger",
    onClick: () => {
      $.set({ corner: null }), Ka(l, s);
    },
    children: o
  }
), lf = ({ floor: l, count: s }) => $.use((u) => u.corner) === null ? null : /* @__PURE__ */ r.jsx("button", { type: "button", disabled: s <= 3, title: s <= 3 ? "At least 3 corners are needed" : void 0, onClick: () => J0(l), children: "Remove this corner" }), wg = ({ floor: l, room: s }) => {
  const o = (u) => Ue(l.id, (d) => Pa(d, s.id, u));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Yl, {}),
    /* @__PURE__ */ r.jsx(Xa, { label: "Room name", value: s.name, onSave: (u) => o((d) => ({ ...d, name: u })) }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      (Math.abs(mn(s.points)) / 1e6).toFixed(1),
      " m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it."
    ] }),
    /* @__PURE__ */ r.jsx(rf, { id: s.id }),
    /* @__PURE__ */ r.jsx(nf, { item: s, onChange: (u) => o((d) => ({ ...d, ...u })) }),
    /* @__PURE__ */ r.jsx(Xl, { label: "Floor", value: s.material, options: Z0.map((u) => ({ value: u.id, label: u.label })), onChange: (u) => o((d) => ({ ...d, material: u })) }),
    /* @__PURE__ */ r.jsx(Zt, { title: "Wall lengths", children: /* @__PURE__ */ r.jsx("div", { className: "grid-2", children: s.points.map((u, d) => /* @__PURE__ */ r.jsx(
      Kt,
      {
        label: `Wall ${d + 1}`,
        value: Le(u, s.points[(d + 1) % s.points.length]) / 10,
        unit: "cm",
        min: 10,
        max: 1e4,
        onSave: (f) => o((p) => Ra(p, Fp(p.points, d, f * 10)))
      },
      `${s.id}${d}`
    )) }) }),
    /* @__PURE__ */ r.jsx(lf, { floor: l, count: s.points.length }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => Ue(l.id, (u) => Np(u, s.id, 90)), children: "Turn 90°" }),
      /* @__PURE__ */ r.jsx(Ga, { floor: l, selection: { kind: "room", id: s.id }, label: "Remove room" })
    ] })
  ] });
}, kg = ({ floor: l, door: s, room: o }) => {
  const u = (p) => Ue(l.id, (x) => Sp(x, s.id, p)), { length: d } = Qn(o, s.segment), f = s.style === "single" || s.style === "double";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Yl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: "Door" }),
    /* @__PURE__ */ r.jsxs("p", { className: "hint", children: [
      "In ",
      o.name,
      ". Drag it along a wall, or onto another one."
    ] }),
    /* @__PURE__ */ r.jsx(
      Xl,
      {
        label: "Kind",
        value: s.style,
        options: [
          { value: "single", label: "Door" },
          { value: "double", label: "Double door" },
          { value: "sliding", label: "Sliding door" },
          { value: "opening", label: "Opening without a door" }
        ],
        onChange: (p) => u({ style: p })
      }
    ),
    /* @__PURE__ */ r.jsx(Kt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: Math.max(10, Math.floor(d / 10)), onSave: (p) => u({ width: p * 10, position: za(s.position, p * 10, d) }) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      f && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => u({ swing: s.swing === "in" ? "out" : "in" }), children: "Open the other way" }),
      (s.style === "single" || s.style === "sliding") && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => u({ hinge: s.hinge === "left" ? "right" : "left" }), children: "Swap sides" })
    ] }),
    /* @__PURE__ */ r.jsx(Ga, { floor: l, selection: { kind: "door", id: s.id }, label: "Remove door" })
  ] });
}, jg = ({ floor: l, item: s }) => {
  const o = (u) => Ue(l.id, (d) => Rl(d, s.id, u));
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Yl, {}),
    /* @__PURE__ */ r.jsx("h2", { children: ux(s.typeId) }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx(Kt, { label: "Width", value: s.width / 10, unit: "cm", min: 10, max: 1e3, onSave: (u) => o({ width: u * 10 }) }),
      /* @__PURE__ */ r.jsx(Kt, { label: "Depth", value: s.depth / 10, unit: "cm", min: 10, max: 1e3, onSave: (u) => o({ depth: u * 10 }) }),
      /* @__PURE__ */ r.jsx(Kt, { label: "Turned", value: s.rotation, unit: "°", min: -360, max: 360, onSave: (u) => o({ rotation: u }) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => o({ mirrored: !s.mirrored }), children: "Mirror" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => V0(l, s.id), children: "Duplicate" })
    ] }),
    /* @__PURE__ */ r.jsx(Ga, { floor: l, selection: { kind: "furniture", id: s.id }, label: "Remove" })
  ] });
}, qa = () => {
  const l = ie.use((u) => u.plan), s = ce.use((u) => u.sensors), o = new Set(l == null ? void 0 : l.floors.flatMap((u) => u.sensors.map((d) => d.id)));
  return (s ?? []).filter((u) => !o.has(u.id));
}, Cg = ({ floor: l }) => {
  const s = qa(), o = ce.use((d) => {
    var f;
    return (f = d.sensors) == null ? void 0 : f.length;
  }), u = ce.use((d) => d.online);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Layout" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw rooms, doors and furniture, and put each sensor where it hangs. Click anything on the plan to change it." }),
    /* @__PURE__ */ r.jsxs(Zt, { title: "Sensors to place", children: [
      s.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => hr({ kind: "sensor", sensorId: d.id }), children: [
        /* @__PURE__ */ r.jsx("span", { children: d.name }),
        /* @__PURE__ */ r.jsx("small", { children: fr(ce.get(), d) ? "Offline" : d.area ?? "Place" })
      ] }, d.id)),
      s.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: o === void 0 || !u ? "Looking for sensors…" : o > 0 ? "All your sensors are on the plan." : "No sensors with position tracking found in Home Assistant." })
    ] }),
    l.sensors.length > 0 && l.rooms.length > 0 && /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !u, onClick: Y0, children: "Calibrate the sensors" }),
    l.rooms.length > 0 && /* @__PURE__ */ r.jsx(Zt, { title: "Rooms", children: l.rooms.map((d) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => Dt("room", d.id), children: [
      /* @__PURE__ */ r.jsx("span", { children: d.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        (Math.abs(mn(d.points)) / 1e6).toFixed(1),
        " m²"
      ] })
    ] }, d.id)) })
  ] });
}, Eg = ({ floor: l }) => {
  const s = $.use((x) => x.selection);
  if ($.use((x) => x.tool.kind === "calibrate")) return /* @__PURE__ */ r.jsx(Mx, { floor: l });
  const u = (s == null ? void 0 : s.kind) === "room" && l.rooms.find((x) => x.id === s.id);
  if (u) return /* @__PURE__ */ r.jsx(wg, { floor: l, room: u });
  const d = (s == null ? void 0 : s.kind) === "door" && l.rooms.find((x) => x.doors.some((g) => g.id === s.id));
  if (d) return /* @__PURE__ */ r.jsx(kg, { floor: l, room: d, door: d.doors.find((x) => x.id === s.id) });
  const f = (s == null ? void 0 : s.kind) === "furniture" && l.furniture.find((x) => x.id === s.id);
  if (f) return /* @__PURE__ */ r.jsx(jg, { floor: l, item: f });
  const p = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((x) => x.id === s.id);
  return p ? /* @__PURE__ */ r.jsx(Za, { floor: l, sensor: p, canMove: !0 }, p.id) : /* @__PURE__ */ r.jsx(Cg, { floor: l });
}, Ja = ({ id: l }) => {
  const s = Vr(l), o = Re.use((d) => d.states !== null);
  return ce.use((d) => `${l}-occupancy` in d.entities) ? s === null ? /* @__PURE__ */ r.jsx("small", { children: "Unknown" }) : s === 0 ? /* @__PURE__ */ r.jsx("small", { children: "Nobody" }) : /* @__PURE__ */ r.jsx("small", { className: "strong", children: o ? "Someone" : s === 1 ? "1 person" : `${s} people` }) : /* @__PURE__ */ r.jsx("small", { children: "Not applied" });
}, sf = ({ zone: l }) => {
  const s = Vr(l.id), o = $.use((u) => {
    var d;
    return ((d = u.selection) == null ? void 0 : d.id) === l.id;
  });
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: `list-item ${o ? "selected" : ""}`, onClick: () => Dt("zone", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      l.name
    ] }),
    /* @__PURE__ */ r.jsx(Ja, { id: l.id })
  ] });
}, Sg = ({ room: l, zones: s }) => /* @__PURE__ */ r.jsxs("section", { children: [
  /* @__PURE__ */ r.jsxs("button", { type: "button", className: "sensor-heading", onClick: () => Dt("room", l.id), children: [
    /* @__PURE__ */ r.jsx("h3", { children: l.name }),
    /* @__PURE__ */ r.jsx(Ja, { id: l.id })
  ] }),
  s.map((o) => /* @__PURE__ */ r.jsx(sf, { zone: o }, o.id))
] }), Ag = ({ sensor: l }) => {
  const s = Oa(l.id), o = ie.use((d) => d.plan), u = ce.use((d) => fr(d, s) ? "Offline" : Fa(d.states, s).length > 0 ? "Check its settings" : "Online");
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => Dt("sensor", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: ms(o, l.id) } }),
      (s == null ? void 0 : s.name) ?? "Unknown sensor"
    ] }),
    /* @__PURE__ */ r.jsx("small", { className: u === "Online" ? "" : "problem", children: u })
  ] });
}, Fg = ({ floor: l }) => {
  const s = $.use((f) => f.selection), o = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((f) => f.id === s.id);
  if (o) return /* @__PURE__ */ r.jsx(Za, { floor: l, sensor: o, canMove: !1 }, o.id);
  const u = l.zones.filter((f) => f.type === "regular").map((f) => {
    var p;
    return { zone: f, room: (p = Ul(l, f)) == null ? void 0 : p.id };
  }), d = u.filter((f) => !f.room);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsxs("header", { children: [
      /* @__PURE__ */ r.jsx("h2", { children: l.name }),
      l.rooms.length > 0 && /* @__PURE__ */ r.jsx(Ja, { id: l.id })
    ] }),
    l.rooms.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Draw a room in Layout to see who is in it." }),
    l.rooms.map((f) => /* @__PURE__ */ r.jsx(Sg, { room: f, zones: u.filter((p) => p.room === f.id).map((p) => p.zone) }, f.id)),
    d.length > 0 && /* @__PURE__ */ r.jsx(Zt, { title: "Not in a room", children: d.map(({ zone: f }) => /* @__PURE__ */ r.jsx(sf, { zone: f }, f.id)) }),
    /* @__PURE__ */ r.jsxs(Zt, { title: "Sensors", children: [
      l.sensors.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Put a sensor on the plan in Layout to see people here." }),
      l.sensors.map((f) => /* @__PURE__ */ r.jsx(Ag, { sensor: f }, f.id))
    ] })
  ] });
}, Dg = {
  regular: "Gets its own occupancy and people count in Home Assistant.",
  exclusion: "Nobody is detected here. Use it for fans, curtains and other things that move."
}, Wg = ({ floor: l, zone: s }) => {
  const o = ce.use((p) => p.sensors) ?? [], u = ie.use((p) => p.plan), d = ce.get().states, f = l.sensors.flatMap((p) => {
    const x = o.find((S) => S.id === p.id), g = x ? Math.round(Cp(s.points, p, R0(d, x), x.fovDeg) * 100) : 0;
    return x && g > 0 ? [{ id: p.id, name: x.name, share: g }] : [];
  });
  return o.length === 0 ? null : /* @__PURE__ */ r.jsxs(Zt, { title: "Watched by", children: [
    f.length === 0 && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "No sensor can see this zone." }),
    f.sort((p, x) => x.share - p.share).map((p) => /* @__PURE__ */ r.jsxs("div", { className: "seen-by", children: [
      /* @__PURE__ */ r.jsx("span", { className: "swatch", style: { background: ms(u, p.id) } }),
      /* @__PURE__ */ r.jsx("span", { children: p.name }),
      /* @__PURE__ */ r.jsxs("small", { children: [
        "sees ",
        p.share,
        "%"
      ] })
    ] }, p.id))
  ] });
}, Ng = ({ floor: l, zone: s, edit: o }) => {
  const u = ce.use((x) => x.sensors) ?? [], d = l.sensors.map((x) => x.id), f = s.sensorIds ?? d, p = (x, g) => {
    const S = g ? [...f, x] : f.filter((F) => F !== x);
    o({ sensorIds: d.every((F) => S.includes(F)) ? null : S });
  };
  return /* @__PURE__ */ r.jsx(Zt, { title: "Sensors that ignore this", children: l.sensors.map((x) => {
    var g;
    return /* @__PURE__ */ r.jsx(Un, { label: ((g = u.find((S) => S.id === x.id)) == null ? void 0 : g.name) ?? "Unknown sensor", checked: f.includes(x.id), onChange: (S) => p(x.id, S) }, x.id);
  }) });
}, bg = ({ floor: l, zone: s, isNew: o }) => {
  const u = (f) => Ue(l.id, (p) => Ll(p, s.id, f)), d = Ul(l, s);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(Yl, {}),
    /* @__PURE__ */ r.jsx(Xa, { label: "Zone name", value: s.name, autoFocus: o, onSave: (f) => u({ name: f }) }, s.id),
    /* @__PURE__ */ r.jsx(Xl, { label: "Kind", value: s.type, options: v0.map((f) => ({ value: f, label: $a(f) })), onChange: (f) => u({ type: f, sensorIds: null }) }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: Dg[s.type] }),
    s.type === "regular" ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("p", { className: "hint", children: d ? `Part of ${d.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : "Not in a room, so it belongs to the floor." }),
      /* @__PURE__ */ r.jsx(rf, { id: s.id }),
      /* @__PURE__ */ r.jsx(nf, { item: s, onChange: u }),
      /* @__PURE__ */ r.jsx(Wg, { floor: l, zone: s })
    ] }) : l.sensors.length > 0 && /* @__PURE__ */ r.jsx(Ng, { floor: l, zone: s, edit: u }),
    Ep(s.points) && /* @__PURE__ */ r.jsx("p", { className: "warning", children: "The edges cross each other, so parts of this zone will not count." }),
    /* @__PURE__ */ r.jsx(lf, { floor: l, count: s.points.length }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "danger",
        onClick: () => {
          $.set({ corner: null }), Ka(l, { kind: "zone", id: s.id });
        },
        children: "Remove zone"
      }
    )
  ] });
}, Mg = ({ zone: l }) => {
  const s = Vr(l.id);
  return /* @__PURE__ */ r.jsxs("button", { type: "button", className: "list-item", onClick: () => Dt("zone", l.id), children: [
    /* @__PURE__ */ r.jsxs("span", { children: [
      l.type === "regular" && /* @__PURE__ */ r.jsx("span", { className: `dot ${s ? "on" : ""}` }),
      l.name
    ] }),
    l.type === "exclusion" && /* @__PURE__ */ r.jsx("small", { children: "Exclusion" })
  ] });
}, Bg = (l) => {
  const s = new Map(l.zones.map((o) => {
    var u;
    return [o.id, (u = Ul(l, o)) == null ? void 0 : u.id];
  }));
  return [
    ...l.rooms.map((o) => ({ id: o.id, name: o.name, zones: l.zones.filter((u) => s.get(u.id) === o.id) })),
    { id: "", name: "Not in a room", zones: l.zones.filter((o) => !s.get(o.id)) }
  ].filter((o) => o.zones.length > 0);
}, _g = ({ floor: l }) => {
  const s = $.use((d) => d.selection), o = (s == null ? void 0 : s.kind) === "zone" && l.zones.find((d) => d.id === s.id);
  if (o) return /* @__PURE__ */ r.jsx(bg, { floor: l, zone: o, isNew: /^(Zone|Exclusion) \d+$/.test(o.name) && window.innerWidth > 760 }, o.id);
  const u = (s == null ? void 0 : s.kind) === "sensor" && l.sensors.find((d) => d.id === s.id);
  return u ? /* @__PURE__ */ r.jsx(Za, { floor: l, sensor: u, canMove: !1 }, u.id) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Zones" }),
    /* @__PURE__ */ r.jsx("p", { className: "hint", children: "Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together." }),
    Bg(l).map((d) => /* @__PURE__ */ r.jsx(Zt, { title: d.name, children: d.zones.map((f) => /* @__PURE__ */ r.jsx(Mg, { zone: f }, f.id)) }, d.id))
  ] });
}, Pg = [
  { id: "live", label: "Live" },
  { id: "layout", label: "Layout" },
  { id: "zones", label: "Zones" }
], zg = () => {
  const l = URL.createObjectURL(new Blob([JSON.stringify(ie.get().plan, null, 1)], { type: "application/json" })), s = document.createElement("a");
  s.href = l, s.download = `presence-pro-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, s.click(), URL.revokeObjectURL(l);
}, Rg = async (l) => {
  try {
    const s = C0(JSON.parse(await l.text()));
    if (s.floors.length === 0) throw new Error("it has no floors");
    $l(() => s), Qa(s.floors[0].id), Qr("layout"), Ft("Plan loaded. Undo brings the previous one back.");
  } catch (s) {
    Ft(`This file cannot be used: ${s.message}`, !0);
  }
}, Lg = ({ floor: l, onMenu: s }) => {
  const o = ie.use((D) => D.plan), u = ie.use((D) => D.save), d = ie.use((D) => D.past.length > 0), f = ie.use((D) => D.future.length > 0), { mode: p, coverage: x, furniture: g, snap: S, trails: F, raw: w, menuButton: C } = $.use((D) => D), V = tf().length, z = Z.useRef(null);
  return /* @__PURE__ */ r.jsxs("header", { className: "topbar", children: [
    C && /* @__PURE__ */ r.jsx(xn, { icon: "menu", label: "Home Assistant menu", onClick: s }),
    /* @__PURE__ */ r.jsxs(
      "select",
      {
        className: "floor-picker",
        "aria-label": "Floor",
        value: l.id,
        onChange: (D) => {
          D.target.value === "edit" ? $.set({ dialog: "floors" }) : Qa(D.target.value);
        },
        children: [
          o.floors.map((D) => /* @__PURE__ */ r.jsx("option", { value: D.id, children: D.name }, D.id)),
          /* @__PURE__ */ r.jsx("option", { value: "edit", children: "Add or change floors…" })
        ]
      }
    ),
    /* @__PURE__ */ r.jsx("nav", { className: "modes", "aria-label": "Mode", children: Pg.map((D) => /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": p === D.id,
        onClick: () => Qr(D.id),
        children: D.label
      },
      D.id
    )) }),
    /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ r.jsx("span", { className: `save-state ${u}`, role: "status", children: u === "saving" ? "Saving…" : u === "failed" ? "Not saved" : "" }),
    p !== "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(xn, { icon: "undo", label: "Undo", onClick: P0, disabled: !d }),
      /* @__PURE__ */ r.jsx(xn, { icon: "redo", label: "Redo", onClick: Ea, disabled: !f })
    ] }),
    V > 0 && /* @__PURE__ */ r.jsxs("button", { type: "button", className: "primary", onClick: () => $.set({ dialog: "apply" }), children: [
      "Apply (",
      V,
      ")"
    ] }),
    /* @__PURE__ */ r.jsx(u0, { icon: "view", label: "View", children: () => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Un, { label: "What sensors can see", checked: x, onChange: (D) => $.set({ coverage: D }) }),
      /* @__PURE__ */ r.jsx(Un, { label: "Furniture", checked: g, onChange: (D) => $.set({ furniture: D }) }),
      /* @__PURE__ */ r.jsx(Un, { label: "Readings of each sensor", hint: "Small dots in Live. Two sensors that see the same person show two.", checked: w, onChange: (D) => $.set({ raw: D }) }),
      /* @__PURE__ */ r.jsx(Un, { label: "Walking trails", hint: "Where people walked in the last 5 minutes", checked: F, onChange: (D) => $.set({ trails: D }) }),
      /* @__PURE__ */ r.jsx(Un, { label: "Snap", hint: "To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment.", checked: S, onChange: (D) => $.set({ snap: D }) })
    ] }) }),
    /* @__PURE__ */ r.jsx(u0, { icon: "more", label: "More", children: (D) => /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => (D(), $.set({ dialog: "import" })), children: "Import from Zone Configurator" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => (D(), zg()), children: "Save plan to a file" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => {
        var I;
        return (I = z.current) == null ? void 0 : I.click();
      }, children: "Load plan from a file" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          ref: z,
          type: "file",
          accept: "application/json,.json",
          hidden: !0,
          onChange: (I) => {
            var ue;
            const fe = (ue = I.target.files) == null ? void 0 : ue[0];
            I.target.value = "", D(), fe && Rg(fe);
          }
        }
      )
    ] }) })
  ] });
}, Ln = ({ icon: l, label: s, tool: o, active: u }) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": u, onClick: () => u && o.kind !== "select" ? Ql() : hr(o), children: [
  /* @__PURE__ */ r.jsx(fn, { name: l }),
  /* @__PURE__ */ r.jsx("span", { children: s })
] }), Tg = ({ floor: l }) => {
  const s = $.use((F) => F.mode), o = $.use((F) => F.tool), u = $.use((F) => F.trails), d = Re.use((F) => F.open), f = qa(), [p, x] = Z.useState("box"), g = (F, w) => o.kind === "draw" && o.what === F && (!w || o.shape === w), S = (F) => {
    x(F), o.kind === "draw" && hr({ ...o, shape: F });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: "rail", role: "toolbar", "aria-label": "Tools", children: [
    s === "live" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": d, onClick: () => d ? gs() : void Wa(l), children: [
        /* @__PURE__ */ r.jsx(fn, { name: "history" }),
        /* @__PURE__ */ r.jsx("span", { children: "History" })
      ] }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": u, onClick: () => $.set({ trails: !u }), children: [
        /* @__PURE__ */ r.jsx(fn, { name: "trail" }),
        /* @__PURE__ */ r.jsx("span", { children: "Trails" })
      ] })
    ] }),
    s === "layout" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Ln, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ r.jsx(Ln, { icon: "box", label: "Room", tool: { kind: "draw", what: "room", shape: "box" }, active: g("room", "box") }),
      /* @__PURE__ */ r.jsx(Ln, { icon: "corners", label: "By corner", tool: { kind: "draw", what: "room", shape: "corners" }, active: g("room", "corners") }),
      /* @__PURE__ */ r.jsx(Ln, { icon: "door", label: "Door", tool: { kind: "door" }, active: o.kind === "door" }),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": o.kind === "furniture", onClick: () => $.set({ dialog: "furniture" }), children: [
        /* @__PURE__ */ r.jsx(fn, { name: "sofa" }),
        /* @__PURE__ */ r.jsx("span", { children: "Furniture" })
      ] }),
      f.length > 0 && /* @__PURE__ */ r.jsx(Ln, { icon: "sensor", label: "Sensor", tool: { kind: "sensor", sensorId: f[0].id }, active: o.kind === "sensor" })
    ] }),
    s === "zones" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Ln, { icon: "cursor", label: "Select", tool: { kind: "select" }, active: o.kind === "select" }),
      /* @__PURE__ */ r.jsx(Ln, { icon: "box", label: "Zone", tool: { kind: "draw", what: "regular", shape: p }, active: g("regular") }),
      /* @__PURE__ */ r.jsx(Ln, { icon: "exclude", label: "Exclude", tool: { kind: "draw", what: "exclusion", shape: p }, active: g("exclusion") }),
      /* @__PURE__ */ r.jsx("hr", {}),
      /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", "aria-pressed": p === "corners", onClick: () => S(p === "box" ? "corners" : "box"), children: [
        /* @__PURE__ */ r.jsx(fn, { name: "corners" }),
        /* @__PURE__ */ r.jsx("span", { children: "By corner" })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx("span", { className: "spacer" }),
    /* @__PURE__ */ r.jsxs("button", { type: "button", className: "tool", onClick: () => $.set({ fit: $.get().fit + 1 }), children: [
      /* @__PURE__ */ r.jsx(fn, { name: "fit" }),
      /* @__PURE__ */ r.jsx("span", { children: "Show all" })
    ] })
  ] });
}, $g = 1500, Ig = 900, Og = ({ floor: l, full: s }) => {
  const o = ce.use((g) => g), u = Z.useRef([]), d = Ua(l.sensors, o).map((g) => g.at), f = d.length > 0 && d.every((g) => Le(g, d[0]) < Ig), p = Date.now();
  u.current = f ? [...u.current.filter((g) => p - g.time < $g), ...d.map((g) => ({ p: g, time: p }))] : [];
  const x = () => {
    const g = u.current, S = (F) => Math.round(g.reduce((w, C) => w + C.p[F], 0) / g.length);
    $.set({ draft: [...$.get().draft, { x: S("x"), y: S("y") }] });
  };
  return /* @__PURE__ */ r.jsx("button", { type: "button", disabled: !f || s, title: f ? void 0 : d.length === 0 ? "No sensor sees you right now" : "More than one person is visible", onClick: x, children: "Add corner where I stand" });
}, Ug = ({ floor: l }) => {
  const s = $.use((p) => p.tool), o = $.use((p) => p.draft), u = qa();
  if (s.kind === "select") return null;
  if (s.kind === "calibrate") return /* @__PURE__ */ r.jsx(bx, { floor: l });
  const d = s.kind === "draw" ? s.what === "room" ? "room" : $a(s.what).toLowerCase() : "", f = {
    draw: s.kind === "draw" && s.shape === "box" ? `Drag from corner to corner to draw the ${d}.` : o.length < 3 ? `Click each corner of the ${d}.` : "Click the first corner, or press Finish.",
    door: "Click on a wall.",
    furniture: "Click where it stands.",
    sensor: "Click where the sensor hangs. On a wall it turns into the room by itself.",
    calibrate: ""
  }[s.kind];
  return /* @__PURE__ */ r.jsxs("div", { className: "tool-hint", children: [
    /* @__PURE__ */ r.jsx("span", { children: f }),
    s.kind === "sensor" && u.length > 1 && /* @__PURE__ */ r.jsx("select", { "aria-label": "Sensor", value: s.sensorId, onChange: (p) => hr({ kind: "sensor", sensorId: p.target.value }), children: u.map((p) => /* @__PURE__ */ r.jsx("option", { value: p.id, children: p.name }, p.id)) }),
    s.kind === "draw" && s.shape === "corners" && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(Og, { floor: l, full: o.length >= or }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "primary", disabled: o.length < 3, onClick: Na, children: "Finish" })
    ] }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: Ql, children: "Cancel" })
  ] });
}, Hg = () => {
  const l = ie.use((u) => u.plan), s = $.use((u) => u.tool);
  return !l.floors.every((u) => u.rooms.length === 0 && u.sensors.length === 0 && u.zones.length === 0) || s.kind !== "select" ? null : /* @__PURE__ */ r.jsxs("div", { className: "welcome", children: [
    /* @__PURE__ */ r.jsx("h2", { children: "Your whole floor on one map" }),
    /* @__PURE__ */ r.jsx("p", { children: "Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it." }),
    /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: "primary",
        onClick: () => {
          Qr("layout"), hr({ kind: "draw", what: "room", shape: "box" });
        },
        children: "Draw the first room"
      }
    ),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => $.set({ dialog: "import" }), children: "Import from Zone Configurator" })
  ] });
}, Vg = () => {
  const l = ce.use((f) => f.online), s = ce.use((f) => f.error), o = ce.use((f) => f.sensors !== null), { save: u, error: d } = ie.use((f) => f);
  return u === "conflict" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    /* @__PURE__ */ r.jsx("span", { children: "The plan was changed in another window." }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Lp(), children: "Load that version" }),
    /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void Tp().catch((f) => Ft(f.message, !0)), children: "Keep mine" })
  ] }) : u === "failed" ? /* @__PURE__ */ r.jsxs("div", { className: "banner bad", role: "alert", children: [
    "Your changes are not saved yet, trying again. ",
    d
  ] }) : o && !l ? /* @__PURE__ */ r.jsx("div", { className: "banner", role: "status", children: "Connection lost. Trying again…" }) : s ? /* @__PURE__ */ r.jsx("div", { className: "banner bad", role: "alert", children: s }) : null;
}, Qg = () => {
  const l = $.use((s) => s.notice);
  return /* @__PURE__ */ r.jsx("div", { className: "notice-area", role: "status", "aria-live": "polite", children: l && /* @__PURE__ */ r.jsx("div", { className: `notice ${l.bad ? "bad" : ""}`, children: l.text }) });
}, Yg = ({ onMenu: l }) => {
  const s = ie.use((C) => C.plan !== null), o = ie.use((C) => C.error), u = ce.use((C) => C.error), d = o ?? u, f = O0(), p = $.use((C) => C.mode), x = $.use((C) => C.dialog), g = $.use((C) => C.selection), [S, F] = Z.useState(!0), w = Re.use((C) => C.open);
  return Z.useEffect(() => {
    g && F(!0);
  }, [g]), Z.useEffect(() => {
    w && window.innerWidth <= 760 && F(!1);
  }, [w]), !s || !f ? /* @__PURE__ */ r.jsxs("div", { className: "loading", children: [
    /* @__PURE__ */ r.jsx("p", { children: d ?? "Loading…" }),
    d && /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => void fs(), children: "Try again" })
  ] }) : /* @__PURE__ */ r.jsxs("div", { className: `app mode-${p}`, children: [
    /* @__PURE__ */ r.jsx(Lg, { floor: f, onMenu: l }),
    /* @__PURE__ */ r.jsx(Tg, { floor: f }),
    /* @__PURE__ */ r.jsxs("main", { children: [
      /* @__PURE__ */ r.jsx(Xx, {}),
      /* @__PURE__ */ r.jsx(Vg, {}),
      /* @__PURE__ */ r.jsx(Ug, { floor: f }),
      /* @__PURE__ */ r.jsx(Hg, {}),
      /* @__PURE__ */ r.jsx(Qg, {})
    ] }),
    /* @__PURE__ */ r.jsxs("aside", { className: S ? "" : "closed", children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", className: "panel-toggle", "aria-expanded": S, onClick: () => F(!S), children: S ? "Hide panel" : "Show panel" }),
      /* @__PURE__ */ r.jsxs("div", { className: "panel", children: [
        p === "live" && /* @__PURE__ */ r.jsx(Fg, { floor: f }),
        p === "layout" && /* @__PURE__ */ r.jsx(Eg, { floor: f }),
        p === "zones" && /* @__PURE__ */ r.jsx(_g, { floor: f })
      ] })
    ] }),
    p === "live" && /* @__PURE__ */ r.jsx(xg, { floor: f }),
    x === "apply" && /* @__PURE__ */ r.jsx(cg, {}),
    x === "furniture" && /* @__PURE__ */ r.jsx(dg, {}),
    x === "floors" && /* @__PURE__ */ r.jsx(fg, {}),
    x === "import" && /* @__PURE__ */ r.jsx(hg, { floor: f })
  ] });
}, Xg = ':root{--paper: #f3f1ec;--surface: #fffefb;--raised: #ebe8e1;--line: #d6d2c8;--ink: #22262b;--soft: #646a72;--wall: #33383f;--room: #fffefb;--grid: #e3dfd5;--accent: #1f5fae;--on-accent: #ffffff;--bad: #b3261e;--bad-soft: #fbe9e7;--good: #1d8a57;color-scheme:light;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;line-height:1.4}:root[data-theme=dark]{--paper: #15181c;--surface: #1d2126;--raised: #292e35;--line: #383e47;--ink: #e7e9ec;--soft: #9ba3ad;--wall: #c3c9d1;--room: #20252b;--grid: #22272d;--accent: #7db2f2;--on-accent: #10161d;--bad: #ff9c92;--bad-soft: #45221f;--good: #5bd097;color-scheme:dark}*{box-sizing:border-box}html,body,presence-pro-panel{display:block;height:100%;margin:0}body{background:var(--paper);color:var(--ink);overflow:hidden}h2,h3,p{margin:0}h2{font-size:1.15rem;font-weight:650}h3{font-size:.95rem;font-weight:650}button,select,input{font:inherit;color:inherit}button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:7px;background:var(--surface);cursor:pointer;text-align:center}button:hover:not(:disabled){background:var(--raised)}button:disabled{opacity:.45;cursor:default}button.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:600}button.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--accent)}button.danger{color:var(--bad)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}select,input:not([type=checkbox]){width:100%;min-height:34px;padding:0 9px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}input[aria-invalid=true]{border-color:var(--bad)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.icon-button{display:inline-grid;place-items:center;width:36px;min-height:36px;padding:0;flex:none}.icon-button.active{background:var(--raised)}.field{display:grid;gap:3px;min-width:0}.field>span:first-child,.field small{color:var(--soft);font-size:.86rem}.with-unit{position:relative;display:block}.with-unit input{padding-right:32px;font-variant-numeric:tabular-nums}.with-unit small{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none}.toggle{display:flex;gap:10px;align-items:flex-start;padding:5px 0;cursor:pointer}.toggle small,.entity small{display:block;color:var(--soft)}.entity small.problem{color:var(--bad)}.toggle input{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex:none;width:34px;height:20px;margin:0;border-radius:10px;background:var(--line);position:relative;cursor:inherit;transition:background .15s}.toggle input:after{content:"";position:absolute;inset:2px auto 2px 2px;width:16px;border-radius:50%;background:var(--surface);transition:transform .15s}.toggle input:checked{background:var(--accent)}.toggle input:checked:after{transform:translate(14px)}.toggle:has(input:disabled){opacity:.55;cursor:default}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.row>*{flex:1 1 0;min-width:76px}.row>button{flex:1 1 auto}.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spacer{flex:1}.hint{color:var(--soft);font-size:.9rem;text-wrap:pretty}.warning,.problem{color:var(--bad);font-size:.9rem;font-style:normal}.strong{font-weight:650}.dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;border:1.5px solid var(--soft)}.dot.on{background:var(--good);border-color:var(--good)}.app{height:100%;display:grid;grid-template:"top top top" auto "rail main side" 1fr "history history history" auto / auto 1fr 310px}.topbar{grid-area:top;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border-bottom:1px solid var(--line)}.floor-picker{width:auto;max-width:190px;font-weight:600}.modes{display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--raised)}.modes button{border:0;background:none;min-height:30px;border-radius:6px;padding:0 13px}.modes button[aria-pressed=true]{background:var(--surface);font-weight:650;box-shadow:0 1px 2px #0000002e}.save-state{color:var(--soft);font-size:.86rem}.save-state.failed{color:var(--bad)}.menu{position:relative}.menu-items{position:absolute;z-index:20;right:0;top:calc(100% + 6px);width:min(290px,85vw);max-height:70vh;overflow:auto;display:grid;gap:4px;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 26px #00000038}.menu-items>button{border:0;text-align:left}.rail{grid-area:rail;display:flex;flex-direction:column;gap:4px;padding:8px 6px;background:var(--surface);border-right:1px solid var(--line);overflow:auto}.rail hr{width:100%;border:0;border-top:1px solid var(--line);margin:4px 0}.tool{display:grid;justify-items:center;align-content:center;gap:2px;width:68px;min-height:54px;padding:4px 2px;border-color:transparent;background:none;font-size:.8rem;flex:none}.tool[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}main{grid-area:main;position:relative;min-width:0;min-height:0;overflow:hidden}aside{grid-area:side;min-height:0;display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line)}.panel{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.back{position:sticky;top:-14px;z-index:1;flex:none;display:flex;align-items:center;gap:6px;margin:-14px -14px 0;padding:0 12px;min-height:40px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);text-align:left}.panel section,dialog section{display:grid;gap:8px}.panel section{padding-top:12px;border-top:1px solid var(--line)}.panel header{display:flex;justify-content:space-between;align-items:baseline}.panel-toggle{display:none}.panel details{border:1px solid var(--line);border-radius:8px;padding:0 10px}.panel details[open]{padding-bottom:10px}.panel details>div{margin-top:8px}.panel summary{padding:8px 0;cursor:pointer;font-weight:600}.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;min-height:38px}.list-item>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.list-item small,.sensor-heading small{color:var(--soft);flex:none}.list-item.selected{border-color:var(--accent)}.sensor-heading{display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;text-align:left}.sensor-heading h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sensor-heading small.strong{color:var(--good)}.swatch{width:12px;height:12px;border-radius:50%;flex:none}.entity code{display:block}.list-item .swatch{display:inline-block;margin-right:8px;vertical-align:-1px}.seen-by{display:flex;align-items:center;gap:8px}.seen-by small{margin-left:auto;color:var(--soft)}.changes small,.changes em{display:block;color:var(--soft)}.changes em{color:var(--bad)}.entity{display:flex;align-items:center;padding:8px 10px;border-radius:7px;background:var(--raised)}.entity code{font-size:.82rem;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}.loading{height:100%;display:grid;place-content:center;justify-items:center;gap:12px}.banner,.tool-hint,.notice{background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 4px 16px #00000029;padding:8px 12px}.banner{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:3}.banner.bad,.notice.bad{background:var(--bad-soft);border-color:var(--bad)}.tool-hint{position:absolute;top:10px;left:50%;transform:translate(-50%);width:max-content;max-width:calc(100% - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;z-index:2}.tool-hint select{width:auto}.banner+.tool-hint{top:62px}.notice-area{position:absolute;bottom:16px;left:0;right:0;display:grid;place-items:center;pointer-events:none;z-index:4;padding:0 12px}.notice{max-width:480px}.welcome{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(370px,calc(100% - 32px));display:grid;gap:12px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #00000029}.welcome p{color:var(--soft)}dialog{width:min(480px,calc(100vw - 24px));max-height:min(720px,calc(100dvh - 24px));padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 18px 50px #00000059;overflow:hidden}dialog.wide{width:min(760px,calc(100vw - 24px))}dialog::backdrop{background:#0006}.dialog-body{display:flex;flex-direction:column;max-height:inherit}.dialog-body>header{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line)}.dialog-content{padding:16px 18px;overflow:auto;display:grid;gap:14px}.dialog-body>footer{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}.changes{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden}.changes li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:9px 11px;background:var(--surface)}.changes .problem{display:block}.changes[hidden]{display:none}ul.problem{margin:0;padding-left:18px}.decide{display:grid;gap:8px;margin-top:4px}.decide small{color:var(--soft)}.decide .row{align-items:center}.decide .row>*{flex:none}.catalog{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.catalog button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 6px;font-size:.86rem}.catalog svg{width:52px;height:52px}.floor-row{display:flex;align-items:end;gap:6px}.floor-row .field{flex:1}.history{grid-area:history;min-width:0;padding:8px 14px 6px;background:var(--surface);border-top:1px solid var(--line);display:grid;gap:8px}.history-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.history-controls select{width:auto}.history .time{font-variant-numeric:tabular-nums;min-width:120px}.history-rows,.history-axis{display:grid;grid-template-columns:minmax(80px,150px) 1fr;gap:10px;overflow:hidden auto;scrollbar-gutter:stable}.history-rows{max-height:170px}.history-labels{font-size:.86rem}.history-labels span{display:block;height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-track{position:relative;cursor:pointer;touch-action:none}.history-row{position:relative;height:15px;margin-bottom:4px;background:var(--raised);border-radius:3px;overflow:hidden}.history-row i{position:absolute;top:0;bottom:0;min-width:2px}.history-axis div{position:relative;height:16px;color:var(--soft);font-size:.78rem;font-variant-numeric:tabular-nums;white-space:nowrap}.history-axis div span{position:absolute;transform:translate(-50%)}.history-axis div span:first-child{transform:none}.history-axis div span:last-child{transform:translate(-100%)}.history-cursor{position:absolute;top:0;bottom:4px;width:2px;margin-left:-1px;background:var(--ink);pointer-events:none}.canvas{display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--paper);cursor:grab}.canvas:active{cursor:grabbing}.canvas.drawing{cursor:crosshair}.canvas.drawing [data-hit],.quiet{pointer-events:none}.hit{cursor:pointer}.selected.hit{cursor:move}.grid-line{fill:none;stroke:var(--grid)}.room{fill:var(--room)}.room-selected{fill:var(--accent);opacity:.1}.room-occupied{fill:var(--good);opacity:.16}.wall{fill:none;stroke:var(--wall);stroke-linejoin:miter;pointer-events:none}.door-gap{fill:var(--room)}.door-leaf{fill:none;stroke:var(--wall)}.outline{fill:none;stroke:var(--accent)}.label{fill:var(--ink);stroke:var(--room);paint-order:stroke;text-anchor:middle;dominant-baseline:middle;font-weight:600;pointer-events:none;stroke-linejoin:round}.room-name{fill:var(--soft);font-weight:500}.zone{color:var(--accent)}.zone.occupied{color:var(--good)}.zone-exclusion{color:var(--soft)}.zone-fill{fill:currentColor;fill-opacity:.13;stroke:currentColor;stroke-linejoin:round;transition:fill-opacity .2s}.zone.occupied .zone-fill{fill-opacity:.42}.zone.selected .zone-fill{fill-opacity:.24}.zone-exclusion .zone-fill{fill-opacity:.04}.coverage path{fill:currentColor;fill-opacity:.045;stroke:currentColor;stroke-opacity:.25}.coverage.strong path{fill-opacity:.09;stroke-opacity:.7}.sensor-dot{stroke:var(--surface)}.sensor.selected .sensor-dot{stroke:var(--ink)}.person{transition:transform .18s linear}.person-halo{fill:currentColor;opacity:.24}.person-dot{fill:currentColor;stroke:#fff}.person.waits .person-dot{fill:var(--surface);stroke:currentColor}.calibration .doorway{fill:none;stroke:var(--accent)}.calibration .spot{fill:var(--accent)}.calibration .spot-number{fill:var(--surface);font-weight:700}.calibration .measuring{fill:none;stroke:var(--accent);animation:measuring .8s ease-in-out infinite alternate}@keyframes measuring{0%{opacity:.3}to{opacity:1}}.trail{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.edge-hit{stroke:transparent;fill:none;cursor:move}.handle{cursor:move}.handle circle:last-child{fill:var(--surface);stroke:var(--accent)}.handle.middle circle:last-child{fill:var(--accent);fill-opacity:.35}.handle.chosen circle:last-child{fill:var(--bad);stroke:var(--bad)}.handle.turn{cursor:grab}.handle.turn circle:last-child{fill:var(--accent)}.stem{stroke:var(--accent)}.draft path{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.draft circle{fill:var(--surface);stroke:var(--accent)}.ghost{fill:var(--accent);fill-opacity:.12;stroke:var(--accent)}.guide{stroke:#d6336c;fill:none;pointer-events:none}.scale-bar path{fill:none;stroke:var(--soft);stroke-width:1.5}.scale-bar text{fill:var(--soft);text-anchor:middle;font-size:11px}@media(max-width:760px){.app{grid-template:"top" auto "main" minmax(170px,1fr) "history" auto "rail" auto "side" minmax(0,auto) / minmax(0,1fr)}.topbar{flex-wrap:wrap;padding:6px 8px;gap:6px}.floor-picker{flex:1;min-width:0;max-width:none}.topbar>.spacer{display:none}.modes{order:1;width:100%}.modes button{flex:1}.wide-only,.save-state:empty{display:none}.rail{flex-direction:row;scrollbar-width:none;border-right:0;border-top:1px solid var(--line);padding:4px 6px}.rail hr{width:0;height:36px;border-top:0;border-left:1px solid var(--line);margin:6px 2px;align-self:center}.rail .spacer{display:none}.tool{width:62px}aside{border-left:0;border-top:1px solid var(--line);max-height:42dvh}.panel-toggle{display:block;border:0;border-radius:0;min-height:34px;color:var(--soft);flex:none}.closed .panel{display:none}.history-axis div span:nth-child(2n){display:none}.history-rows,.history-axis{grid-template-columns:74px 1fr}.history-rows{max-height:116px}}@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:40px}.icon-button{width:40px;min-height:40px}select,input{font-size:16px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
class Kg extends HTMLElement {
  constructor() {
    super(...arguments);
    Nl(this, "root", null);
    Nl(this, "started", !1);
    Nl(this, "isNarrow", !1);
    Nl(this, "sidebar");
  }
  set hass(o) {
    var u;
    pp(o), document.documentElement.dataset.theme = (u = o.themes) != null && u.darkMode ? "dark" : "light", this.sidebar = o.dockedSidebar, this.updateMenuButton(), !this.started && (this.started = !0, Qp());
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
    o.textContent = Xg, document.head.append(o), this.root = hp.createRoot(this), this.root.render(/* @__PURE__ */ r.jsx(Yg, { onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })) }));
  }
  disconnectedCallback() {
    var o;
    xs(), Ia(), (o = this.root) == null || o.unmount();
  }
}
customElements.define("presence-pro-panel", Kg);
window.addEventListener("pagehide", () => {
  xs(), Ia();
});
window.addEventListener("beforeunload", (l) => {
  Hl() && l.preventDefault();
});

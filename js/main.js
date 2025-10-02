var Nc = e => {
  throw TypeError(e)
}
  ;
var Sl = (e, t, n) => t.has(e) || Nc("Cannot " + n);
var R = (e, t, n) => (Sl(e, t, "read from private field"),
  n ? n.call(e) : t.get(e))
  , te = (e, t, n) => t.has(e) ? Nc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , Y = (e, t, n, r) => (Sl(e, t, "write to private field"),
    r ? r.call(e, n) : t.set(e, n),
    n)
  , Ae = (e, t, n) => (Sl(e, t, "access private method"),
    n);
var ki = (e, t, n, r) => ({
  set _(o) {
    Y(e, t, o, n)
  },
  get _() {
    return R(e, t, r)
  }
});
function Gg(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const i = Object.getOwnPropertyDescriptor(r, o);
          i && Object.defineProperty(e, o, i.get ? i : {
            enumerable: !0,
            get: () => r[o]
          })
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
    value: "Module"
  }))
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload"))
    return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
    r(o);
  new MutationObserver(o => {
    for (const i of o)
      if (i.type === "childList")
        for (const s of i.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
  }
  ).observe(document, {
    childList: !0,
    subtree: !0
  });
  function n(o) {
    const i = {};
    return o.integrity && (i.integrity = o.integrity),
      o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials" ? i.credentials = "include" : o.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
      i
  }
  function r(o) {
    if (o.ep)
      return;
    o.ep = !0;
    const i = n(o);
    fetch(o.href, i)
  }
}
)();
function vu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Bf = {
  exports: {}
}
  , Hs = {}
  , Wf = {
    exports: {}
  }
  , Z = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gi = Symbol.for("react.element")
  , Yg = Symbol.for("react.portal")
  , Xg = Symbol.for("react.fragment")
  , qg = Symbol.for("react.strict_mode")
  , Zg = Symbol.for("react.profiler")
  , Jg = Symbol.for("react.provider")
  , ev = Symbol.for("react.context")
  , tv = Symbol.for("react.forward_ref")
  , nv = Symbol.for("react.suspense")
  , rv = Symbol.for("react.memo")
  , ov = Symbol.for("react.lazy")
  , Ac = Symbol.iterator;
function iv(e) {
  return e === null || typeof e != "object" ? null : (e = Ac && e[Ac] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Vf = {
  isMounted: function () {
    return !1
  },
  enqueueForceUpdate: function () { },
  enqueueReplaceState: function () { },
  enqueueSetState: function () { }
}
  , Hf = Object.assign
  , Qf = {};
function uo(e, t, n) {
  this.props = e,
    this.context = t,
    this.refs = Qf,
    this.updater = n || Vf
}
uo.prototype.isReactComponent = {};
uo.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState")
}
  ;
uo.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
  ;
function Kf() { }
Kf.prototype = uo.prototype;
function yu(e, t, n) {
  this.props = e,
    this.context = t,
    this.refs = Qf,
    this.updater = n || Vf
}
var wu = yu.prototype = new Kf;
wu.constructor = yu;
Hf(wu, uo.prototype);
wu.isPureReactComponent = !0;
var Dc = Array.isArray
  , Gf = Object.prototype.hasOwnProperty
  , xu = {
    current: null
  }
  , Yf = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
  };
function Xf(e, t, n) {
  var r, o = {}, i = null, s = null;
  if (t != null)
    for (r in t.ref !== void 0 && (s = t.ref),
      t.key !== void 0 && (i = "" + t.key),
      t)
      Gf.call(t, r) && !Yf.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1)
    o.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++)
      a[u] = arguments[u + 2];
    o.children = a
  }
  if (e && e.defaultProps)
    for (r in l = e.defaultProps,
      l)
      o[r] === void 0 && (o[r] = l[r]);
  return {
    $$typeof: gi,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: xu.current
  }
}
function sv(e, t) {
  return {
    $$typeof: gi,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner
  }
}
function Eu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === gi
}
function lv(e) {
  var t = {
    "=": "=0",
    ":": "=2"
  };
  return "$" + e.replace(/[=:]/g, function (n) {
    return t[n]
  })
}
var Mc = /\/+/g;
function Cl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? lv("" + e.key) : t.toString(36)
}
function Yi(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var s = !1;
  if (e === null)
    s = !0;
  else
    switch (i) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case gi:
          case Yg:
            s = !0
        }
    }
  if (s)
    return s = e,
      o = o(s),
      e = r === "" ? "." + Cl(s, 0) : r,
      Dc(o) ? (n = "",
        e != null && (n = e.replace(Mc, "$&/") + "/"),
        Yi(o, t, n, "", function (u) {
          return u
        })) : o != null && (Eu(o) && (o = sv(o, n + (!o.key || s && s.key === o.key ? "" : ("" + o.key).replace(Mc, "$&/") + "/") + e)),
          t.push(o)),
      1;
  if (s = 0,
    r = r === "" ? "." : r + ":",
    Dc(e))
    for (var l = 0; l < e.length; l++) {
      i = e[l];
      var a = r + Cl(i, l);
      s += Yi(i, t, n, a, o)
    }
  else if (a = iv(e),
    typeof a == "function")
    for (e = a.call(e),
      l = 0; !(i = e.next()).done;)
      i = i.value,
        a = r + Cl(i, l++),
        s += Yi(i, t, n, a, o);
  else if (i === "object")
    throw t = String(e),
    Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s
}
function Pi(e, t, n) {
  if (e == null)
    return e;
  var r = []
    , o = 0;
  return Yi(e, r, "", "", function (i) {
    return t.call(n, i, o++)
  }),
    r
}
function av(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(),
      t.then(function (n) {
        (e._status === 0 || e._status === -1) && (e._status = 1,
          e._result = n)
      }, function (n) {
        (e._status === 0 || e._status === -1) && (e._status = 2,
          e._result = n)
      }),
      e._status === -1 && (e._status = 0,
        e._result = t)
  }
  if (e._status === 1)
    return e._result.default;
  throw e._result
}
var Be = {
  current: null
}
  , Xi = {
    transition: null
  }
  , uv = {
    ReactCurrentDispatcher: Be,
    ReactCurrentBatchConfig: Xi,
    ReactCurrentOwner: xu
  };
function qf() {
  throw Error("act(...) is not supported in production builds of React.")
}
Z.Children = {
  map: Pi,
  forEach: function (e, t, n) {
    Pi(e, function () {
      t.apply(this, arguments)
    }, n)
  },
  count: function (e) {
    var t = 0;
    return Pi(e, function () {
      t++
    }),
      t
  },
  toArray: function (e) {
    return Pi(e, function (t) {
      return t
    }) || []
  },
  only: function (e) {
    if (!Eu(e))
      throw Error("React.Children.only expected to receive a single React element child.");
    return e
  }
};
Z.Component = uo;
Z.Fragment = Xg;
Z.Profiler = Zg;
Z.PureComponent = yu;
Z.StrictMode = qg;
Z.Suspense = nv;
Z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uv;
Z.act = qf;
Z.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Hf({}, e.props)
    , o = e.key
    , i = e.ref
    , s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref,
      s = xu.current),
      t.key !== void 0 && (o = "" + t.key),
      e.type && e.type.defaultProps)
      var l = e.type.defaultProps;
    for (a in t)
      Gf.call(t, a) && !Yf.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
  }
  var a = arguments.length - 2;
  if (a === 1)
    r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++)
      l[u] = arguments[u + 2];
    r.children = l
  }
  return {
    $$typeof: gi,
    type: e.type,
    key: o,
    ref: i,
    props: r,
    _owner: s
  }
}
  ;
Z.createContext = function (e) {
  return e = {
    $$typeof: ev,
    _currentValue: e,
    _currentValue2: e,
    _threadCount: 0,
    Provider: null,
    Consumer: null,
    _defaultValue: null,
    _globalName: null
  },
    e.Provider = {
      $$typeof: Jg,
      _context: e
    },
    e.Consumer = e
}
  ;
Z.createElement = Xf;
Z.createFactory = function (e) {
  var t = Xf.bind(null, e);
  return t.type = e,
    t
}
  ;
Z.createRef = function () {
  return {
    current: null
  }
}
  ;
Z.forwardRef = function (e) {
  return {
    $$typeof: tv,
    render: e
  }
}
  ;
Z.isValidElement = Eu;
Z.lazy = function (e) {
  return {
    $$typeof: ov,
    _payload: {
      _status: -1,
      _result: e
    },
    _init: av
  }
}
  ;
Z.memo = function (e, t) {
  return {
    $$typeof: rv,
    type: e,
    compare: t === void 0 ? null : t
  }
}
  ;
Z.startTransition = function (e) {
  var t = Xi.transition;
  Xi.transition = {};
  try {
    e()
  } finally {
    Xi.transition = t
  }
}
  ;
Z.unstable_act = qf;
Z.useCallback = function (e, t) {
  return Be.current.useCallback(e, t)
}
  ;
Z.useContext = function (e) {
  return Be.current.useContext(e)
}
  ;
Z.useDebugValue = function () { }
  ;
Z.useDeferredValue = function (e) {
  return Be.current.useDeferredValue(e)
}
  ;
Z.useEffect = function (e, t) {
  return Be.current.useEffect(e, t)
}
  ;
Z.useId = function () {
  return Be.current.useId()
}
  ;
Z.useImperativeHandle = function (e, t, n) {
  return Be.current.useImperativeHandle(e, t, n)
}
  ;
Z.useInsertionEffect = function (e, t) {
  return Be.current.useInsertionEffect(e, t)
}
  ;
Z.useLayoutEffect = function (e, t) {
  return Be.current.useLayoutEffect(e, t)
}
  ;
Z.useMemo = function (e, t) {
  return Be.current.useMemo(e, t)
}
  ;
Z.useReducer = function (e, t, n) {
  return Be.current.useReducer(e, t, n)
}
  ;
Z.useRef = function (e) {
  return Be.current.useRef(e)
}
  ;
Z.useState = function (e) {
  return Be.current.useState(e)
}
  ;
Z.useSyncExternalStore = function (e, t, n) {
  return Be.current.useSyncExternalStore(e, t, n)
}
  ;
Z.useTransition = function () {
  return Be.current.useTransition()
}
  ;
Z.version = "18.3.1";
Wf.exports = Z;
var w = Wf.exports;
const A = vu(w)
  , cv = Gg({
    __proto__: null,
    default: A
  }, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dv = w
  , fv = Symbol.for("react.element")
  , pv = Symbol.for("react.fragment")
  , hv = Object.prototype.hasOwnProperty
  , mv = dv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , gv = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
  };
function Zf(e, t, n) {
  var r, o = {}, i = null, s = null;
  n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
  for (r in t)
    hv.call(t, r) && !gv.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in t = e.defaultProps,
      t)
      o[r] === void 0 && (o[r] = t[r]);
  return {
    $$typeof: fv,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: mv.current
  }
}
Hs.Fragment = pv;
Hs.jsx = Zf;
Hs.jsxs = Zf;
Bf.exports = Hs;
var C = Bf.exports
  , Jf = {
    exports: {}
  }
  , at = {}
  , ep = {
    exports: {}
  }
  , tp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function (e) {
  function t(b, O) {
    var z = b.length;
    b.push(O);
    e: for (; 0 < z;) {
      var L = z - 1 >>> 1
        , $ = b[L];
      if (0 < o($, O))
        b[L] = O,
          b[z] = $,
          z = L;
      else
        break e
    }
  }
  function n(b) {
    return b.length === 0 ? null : b[0]
  }
  function r(b) {
    if (b.length === 0)
      return null;
    var O = b[0]
      , z = b.pop();
    if (z !== O) {
      b[0] = z;
      e: for (var L = 0, $ = b.length, X = $ >>> 1; L < X;) {
        var ee = 2 * (L + 1) - 1
          , _e = b[ee]
          , q = ee + 1
          , Ve = b[q];
        if (0 > o(_e, z))
          q < $ && 0 > o(Ve, _e) ? (b[L] = Ve,
            b[q] = z,
            L = q) : (b[L] = _e,
              b[ee] = z,
              L = ee);
        else if (q < $ && 0 > o(Ve, z))
          b[L] = Ve,
            b[q] = z,
            L = q;
        else
          break e
      }
    }
    return O
  }
  function o(b, O) {
    var z = b.sortIndex - O.sortIndex;
    return z !== 0 ? z : b.id - O.id
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now()
    }
  } else {
    var s = Date
      , l = s.now();
    e.unstable_now = function () {
      return s.now() - l
    }
  }
  var a = []
    , u = []
    , d = 1
    , f = null
    , c = 3
    , v = !1
    , y = !1
    , m = !1
    , x = typeof setTimeout == "function" ? setTimeout : null
    , h = typeof clearTimeout == "function" ? clearTimeout : null
    , p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(b) {
    for (var O = n(u); O !== null;) {
      if (O.callback === null)
        r(u);
      else if (O.startTime <= b)
        r(u),
          O.sortIndex = O.expirationTime,
          t(a, O);
      else
        break;
      O = n(u)
    }
  }
  function E(b) {
    if (m = !1,
      g(b),
      !y)
      if (n(a) !== null)
        y = !0,
          V(S);
      else {
        var O = n(u);
        O !== null && G(E, O.startTime - b)
      }
  }
  function S(b, O) {
    y = !1,
      m && (m = !1,
        h(T),
        T = -1),
      v = !0;
    var z = c;
    try {
      for (g(O),
        f = n(a); f !== null && (!(f.expirationTime > O) || b && !B());) {
        var L = f.callback;
        if (typeof L == "function") {
          f.callback = null,
            c = f.priorityLevel;
          var $ = L(f.expirationTime <= O);
          O = e.unstable_now(),
            typeof $ == "function" ? f.callback = $ : f === n(a) && r(a),
            g(O)
        } else
          r(a);
        f = n(a)
      }
      if (f !== null)
        var X = !0;
      else {
        var ee = n(u);
        ee !== null && G(E, ee.startTime - O),
          X = !1
      }
      return X
    } finally {
      f = null,
        c = z,
        v = !1
    }
  }
  var k = !1
    , P = null
    , T = -1
    , j = 5
    , D = -1;
  function B() {
    return !(e.unstable_now() - D < j)
  }
  function I() {
    if (P !== null) {
      var b = e.unstable_now();
      D = b;
      var O = !0;
      try {
        O = P(!0, b)
      } finally {
        O ? Q() : (k = !1,
          P = null)
      }
    } else
      k = !1
  }
  var Q;
  if (typeof p == "function")
    Q = function () {
      p(I)
    }
      ;
  else if (typeof MessageChannel < "u") {
    var N = new MessageChannel
      , W = N.port2;
    N.port1.onmessage = I,
      Q = function () {
        W.postMessage(null)
      }
  } else
    Q = function () {
      x(I, 0)
    }
      ;
  function V(b) {
    P = b,
      k || (k = !0,
        Q())
  }
  function G(b, O) {
    T = x(function () {
      b(e.unstable_now())
    }, O)
  }
  e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function (b) {
      b.callback = null
    }
    ,
    e.unstable_continueExecution = function () {
      y || v || (y = !0,
        V(S))
    }
    ,
    e.unstable_forceFrameRate = function (b) {
      0 > b || 125 < b ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : j = 0 < b ? Math.floor(1e3 / b) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function () {
      return c
    }
    ,
    e.unstable_getFirstCallbackNode = function () {
      return n(a)
    }
    ,
    e.unstable_next = function (b) {
      switch (c) {
        case 1:
        case 2:
        case 3:
          var O = 3;
          break;
        default:
          O = c
      }
      var z = c;
      c = O;
      try {
        return b()
      } finally {
        c = z
      }
    }
    ,
    e.unstable_pauseExecution = function () { }
    ,
    e.unstable_requestPaint = function () { }
    ,
    e.unstable_runWithPriority = function (b, O) {
      switch (b) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          b = 3
      }
      var z = c;
      c = b;
      try {
        return O()
      } finally {
        c = z
      }
    }
    ,
    e.unstable_scheduleCallback = function (b, O, z) {
      var L = e.unstable_now();
      switch (typeof z == "object" && z !== null ? (z = z.delay,
        z = typeof z == "number" && 0 < z ? L + z : L) : z = L,
      b) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3
      }
      return $ = z + $,
        b = {
          id: d++,
          callback: O,
          priorityLevel: b,
          startTime: z,
          expirationTime: $,
          sortIndex: -1
        },
        z > L ? (b.sortIndex = z,
          t(u, b),
          n(a) === null && b === n(u) && (m ? (h(T),
            T = -1) : m = !0,
            G(E, z - L))) : (b.sortIndex = $,
              t(a, b),
              y || v || (y = !0,
                V(S))),
        b
    }
    ,
    e.unstable_shouldYield = B,
    e.unstable_wrapCallback = function (b) {
      var O = c;
      return function () {
        var z = c;
        c = O;
        try {
          return b.apply(this, arguments)
        } finally {
          c = z
        }
      }
    }
}
)(tp);
ep.exports = tp;
var vv = ep.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yv = w
  , lt = vv;
function _(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var np = new Set
  , Ho = {};
function vr(e, t) {
  eo(e, t),
    eo(e + "Capture", t)
}
function eo(e, t) {
  for (Ho[e] = t,
    e = 0; e < t.length; e++)
    np.add(t[e])
}
var ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , ra = Object.prototype.hasOwnProperty
  , wv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , jc = {}
  , Lc = {};
function xv(e) {
  return ra.call(Lc, e) ? !0 : ra.call(jc, e) ? !1 : wv.test(e) ? Lc[e] = !0 : (jc[e] = !0,
    !1)
}
function Ev(e, t, n, r) {
  if (n !== null && n.type === 0)
    return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
      return !1
  }
}
function Sv(e, t, n, r) {
  if (t === null || typeof t > "u" || Ev(e, t, n, r))
    return !0;
  if (r)
    return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t
    }
  return !1
}
function We(e, t, n, r, o, i, s) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = o,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = s
}
var Oe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
  Oe[e] = new We(e, 0, !1, e, null, !1, !1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function (e) {
  var t = e[0];
  Oe[t] = new We(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Oe[e] = new We(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
  Oe[e] = new We(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
  Oe[e] = new We(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Oe[e] = new We(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function (e) {
  Oe[e] = new We(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Oe[e] = new We(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function (e) {
  Oe[e] = new We(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var Su = /[\-:]([a-z])/g;
function Cu(e) {
  return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
  var t = e.replace(Su, Cu);
  Oe[t] = new We(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
  var t = e.replace(Su, Cu);
  Oe[t] = new We(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Su, Cu);
  Oe[t] = new We(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Oe[e] = new We(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
Oe.xlinkHref = new We("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function (e) {
  Oe[e] = new We(e, 1, !1, e.toLowerCase(), null, !0, !0)
});
function bu(e, t, n, r) {
  var o = Oe.hasOwnProperty(t) ? Oe[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Sv(t, n, o, r) && (n = null),
    r || o === null ? xv(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
      r = o.attributeNamespace,
      n === null ? e.removeAttribute(t) : (o = o.type,
        n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
        r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var pn = yv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Ti = Symbol.for("react.element")
  , br = Symbol.for("react.portal")
  , kr = Symbol.for("react.fragment")
  , ku = Symbol.for("react.strict_mode")
  , oa = Symbol.for("react.profiler")
  , rp = Symbol.for("react.provider")
  , op = Symbol.for("react.context")
  , Pu = Symbol.for("react.forward_ref")
  , ia = Symbol.for("react.suspense")
  , sa = Symbol.for("react.suspense_list")
  , Tu = Symbol.for("react.memo")
  , wn = Symbol.for("react.lazy")
  , ip = Symbol.for("react.offscreen")
  , Fc = Symbol.iterator;
function Eo(e) {
  return e === null || typeof e != "object" ? null : (e = Fc && e[Fc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ge = Object.assign, bl;
function No(e) {
  if (bl === void 0)
    try {
      throw Error()
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      bl = t && t[1] || ""
    }
  return `
` + bl + e
}
var kl = !1;
function Pl(e, t) {
  if (!e || kl)
    return "";
  kl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (t = function () {
        throw Error()
      }
        ,
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error()
          }
        }),
        typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, [])
        } catch (u) {
          var r = u
        }
        Reflect.construct(e, [], t)
      } else {
        try {
          t.call()
        } catch (u) {
          r = u
        }
        e.call(t.prototype)
      }
    else {
      try {
        throw Error()
      } catch (u) {
        r = u
      }
      e()
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var o = u.stack.split(`
`), i = r.stack.split(`
`), s = o.length - 1, l = i.length - 1; 1 <= s && 0 <= l && o[s] !== i[l];)
        l--;
      for (; 1 <= s && 0 <= l; s--,
        l--)
        if (o[s] !== i[l]) {
          if (s !== 1 || l !== 1)
            do
              if (s--,
                l--,
                0 > l || o[s] !== i[l]) {
                var a = `
` + o[s].replace(" at new ", " at ");
                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)),
                  a
              }
            while (1 <= s && 0 <= l);
          break
        }
    }
  } finally {
    kl = !1,
      Error.prepareStackTrace = n
  }
  return (e = e ? e.displayName || e.name : "") ? No(e) : ""
}
function Cv(e) {
  switch (e.tag) {
    case 5:
      return No(e.type);
    case 16:
      return No("Lazy");
    case 13:
      return No("Suspense");
    case 19:
      return No("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Pl(e.type, !1),
        e;
    case 11:
      return e = Pl(e.type.render, !1),
        e;
    case 1:
      return e = Pl(e.type, !0),
        e;
    default:
      return ""
  }
}
function la(e) {
  if (e == null)
    return null;
  if (typeof e == "function")
    return e.displayName || e.name || null;
  if (typeof e == "string")
    return e;
  switch (e) {
    case kr:
      return "Fragment";
    case br:
      return "Portal";
    case oa:
      return "Profiler";
    case ku:
      return "StrictMode";
    case ia:
      return "Suspense";
    case sa:
      return "SuspenseList"
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case op:
        return (e.displayName || "Context") + ".Consumer";
      case rp:
        return (e._context.displayName || "Context") + ".Provider";
      case Pu:
        var t = e.render;
        return e = e.displayName,
          e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
          e;
      case Tu:
        return t = e.displayName || null,
          t !== null ? t : la(e.type) || "Memo";
      case wn:
        t = e._payload,
          e = e._init;
        try {
          return la(e(t))
        } catch { }
    }
  return null
}
function bv(e) {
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
      return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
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
      return la(t);
    case 8:
      return t === ku ? "StrictMode" : "Mode";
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
      if (typeof t == "function")
        return t.displayName || t.name || null;
      if (typeof t == "string")
        return t
  }
  return null
}
function zn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return ""
  }
}
function sp(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function kv(e) {
  var t = sp(e) ? "checked" : "value"
    , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
    , r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get
      , i = n.set;
    return Object.defineProperty(e, t, {
      configurable: !0,
      get: function () {
        return o.call(this)
      },
      set: function (s) {
        r = "" + s,
          i.call(this, s)
      }
    }),
      Object.defineProperty(e, t, {
        enumerable: n.enumerable
      }),
    {
      getValue: function () {
        return r
      },
      setValue: function (s) {
        r = "" + s
      },
      stopTracking: function () {
        e._valueTracker = null,
          delete e[t]
      }
    }
  }
}
function Ri(e) {
  e._valueTracker || (e._valueTracker = kv(e))
}
function lp(e) {
  if (!e)
    return !1;
  var t = e._valueTracker;
  if (!t)
    return !0;
  var n = t.getValue()
    , r = "";
  return e && (r = sp(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
      !0) : !1
}
function cs(e) {
  if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
    return null;
  try {
    return e.activeElement || e.body
  } catch {
    return e.body
  }
}
function aa(e, t) {
  var n = t.checked;
  return ge({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked
  })
}
function Ic(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue
    , r = t.checked != null ? t.checked : t.defaultChecked;
  n = zn(t.value != null ? t.value : n),
    e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function ap(e, t) {
  t = t.checked,
    t != null && bu(e, "checked", t, !1)
}
function ua(e, t) {
  ap(e, t);
  var n = zn(t.value)
    , r = t.type;
  if (n != null)
    r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return
  }
  t.hasOwnProperty("value") ? ca(e, t.type, n) : t.hasOwnProperty("defaultValue") && ca(e, t.type, zn(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function zc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
      return;
    t = "" + e._wrapperState.initialValue,
      n || t === e.value || (e.value = t),
      e.defaultValue = t
  }
  n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function ca(e, t, n) {
  (t !== "number" || cs(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Ao = Array.isArray;
function Lr(e, t, n, r) {
  if (e = e.options,
    t) {
    t = {};
    for (var o = 0; o < n.length; o++)
      t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      o = t.hasOwnProperty("$" + e[n].value),
        e[n].selected !== o && (e[n].selected = o),
        o && r && (e[n].defaultSelected = !0)
  } else {
    for (n = "" + zn(n),
      t = null,
      o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0,
          r && (e[o].defaultSelected = !0);
        return
      }
      t !== null || e[o].disabled || (t = e[o])
    }
    t !== null && (t.selected = !0)
  }
}
function da(e, t) {
  if (t.dangerouslySetInnerHTML != null)
    throw Error(_(91));
  return ge({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue
  })
}
function $c(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children,
      t = t.defaultValue,
      n != null) {
      if (t != null)
        throw Error(_(92));
      if (Ao(n)) {
        if (1 < n.length)
          throw Error(_(93));
        n = n[0]
      }
      t = n
    }
    t == null && (t = ""),
      n = t
  }
  e._wrapperState = {
    initialValue: zn(n)
  }
}
function up(e, t) {
  var n = zn(t.value)
    , r = zn(t.defaultValue);
  n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Uc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function cp(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml"
  }
}
function fa(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? cp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Oi, dp = function (e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function () {
      return e(t, n, r, o)
    })
  }
    : e
}(function (e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
    e.innerHTML = t;
  else {
    for (Oi = Oi || document.createElement("div"),
      Oi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
      t = Oi.firstChild; e.firstChild;)
      e.removeChild(e.firstChild);
    for (; t.firstChild;)
      e.appendChild(t.firstChild)
  }
});
function Qo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return
    }
  }
  e.textContent = t
}
var jo = {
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
}
  , Pv = ["Webkit", "ms", "Moz", "O"];
Object.keys(jo).forEach(function (e) {
  Pv.forEach(function (t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1),
      jo[t] = jo[e]
  })
});
function fp(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || jo.hasOwnProperty(e) && jo[e] ? ("" + t).trim() : t + "px"
}
function pp(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0
        , o = fp(n, t[n], r);
      n === "float" && (n = "cssFloat"),
        r ? e.setProperty(n, o) : e[n] = o
    }
}
var Tv = ge({
  menuitem: !0
}, {
  area: !0,
  base: !0,
  br: !0,
  col: !0,
  embed: !0,
  hr: !0,
  img: !0,
  input: !0,
  keygen: !0,
  link: !0,
  meta: !0,
  param: !0,
  source: !0,
  track: !0,
  wbr: !0
});
function pa(e, t) {
  if (t) {
    if (Tv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(_(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null)
        throw Error(_(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
        throw Error(_(61))
    }
    if (t.style != null && typeof t.style != "object")
      throw Error(_(62))
  }
}
function ha(e, t) {
  if (e.indexOf("-") === -1)
    return typeof t.is == "string";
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
      return !0
  }
}
var ma = null;
function Ru(e) {
  return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var ga = null
  , Fr = null
  , Ir = null;
function Bc(e) {
  if (e = wi(e)) {
    if (typeof ga != "function")
      throw Error(_(280));
    var t = e.stateNode;
    t && (t = Xs(t),
      ga(e.stateNode, e.type, t))
  }
}
function hp(e) {
  Fr ? Ir ? Ir.push(e) : Ir = [e] : Fr = e
}
function mp() {
  if (Fr) {
    var e = Fr
      , t = Ir;
    if (Ir = Fr = null,
      Bc(e),
      t)
      for (e = 0; e < t.length; e++)
        Bc(t[e])
  }
}
function gp(e, t) {
  return e(t)
}
function vp() { }
var Tl = !1;
function yp(e, t, n) {
  if (Tl)
    return e(t, n);
  Tl = !0;
  try {
    return gp(e, t, n)
  } finally {
    Tl = !1,
      (Fr !== null || Ir !== null) && (vp(),
        mp())
  }
}
function Ko(e, t) {
  var n = e.stateNode;
  if (n === null)
    return null;
  var r = Xs(n);
  if (r === null)
    return null;
  n = r[t];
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
      (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
      break e;
    default:
      e = !1
  }
  if (e)
    return null;
  if (n && typeof n != "function")
    throw Error(_(231, t, typeof n));
  return n
}
var va = !1;
if (ln)
  try {
    var So = {};
    Object.defineProperty(So, "passive", {
      get: function () {
        va = !0
      }
    }),
      window.addEventListener("test", So, So),
      window.removeEventListener("test", So, So)
  } catch {
    va = !1
  }
function Rv(e, t, n, r, o, i, s, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u)
  } catch (d) {
    this.onError(d)
  }
}
var Lo = !1
  , ds = null
  , fs = !1
  , ya = null
  , Ov = {
    onError: function (e) {
      Lo = !0,
        ds = e
    }
  };
function _v(e, t, n, r, o, i, s, l, a) {
  Lo = !1,
    ds = null,
    Rv.apply(Ov, arguments)
}
function Nv(e, t, n, r, o, i, s, l, a) {
  if (_v.apply(this, arguments),
    Lo) {
    if (Lo) {
      var u = ds;
      Lo = !1,
        ds = null
    } else
      throw Error(_(198));
    fs || (fs = !0,
      ya = u)
  }
}
function yr(e) {
  var t = e
    , n = e;
  if (e.alternate)
    for (; t.return;)
      t = t.return;
  else {
    e = t;
    do
      t = e,
        t.flags & 4098 && (n = t.return),
        e = t.return;
    while (e)
  }
  return t.tag === 3 ? n : null
}
function wp(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate,
      e !== null && (t = e.memoizedState)),
      t !== null)
      return t.dehydrated
  }
  return null
}
function Wc(e) {
  if (yr(e) !== e)
    throw Error(_(188))
}
function Av(e) {
  var t = e.alternate;
  if (!t) {
    if (t = yr(e),
      t === null)
      throw Error(_(188));
    return t !== e ? null : e
  }
  for (var n = e, r = t; ;) {
    var o = n.return;
    if (o === null)
      break;
    var i = o.alternate;
    if (i === null) {
      if (r = o.return,
        r !== null) {
        n = r;
        continue
      }
      break
    }
    if (o.child === i.child) {
      for (i = o.child; i;) {
        if (i === n)
          return Wc(o),
            e;
        if (i === r)
          return Wc(o),
            t;
        i = i.sibling
      }
      throw Error(_(188))
    }
    if (n.return !== r.return)
      n = o,
        r = i;
    else {
      for (var s = !1, l = o.child; l;) {
        if (l === n) {
          s = !0,
            n = o,
            r = i;
          break
        }
        if (l === r) {
          s = !0,
            r = o,
            n = i;
          break
        }
        l = l.sibling
      }
      if (!s) {
        for (l = i.child; l;) {
          if (l === n) {
            s = !0,
              n = i,
              r = o;
            break
          }
          if (l === r) {
            s = !0,
              r = i,
              n = o;
            break
          }
          l = l.sibling
        }
        if (!s)
          throw Error(_(189))
      }
    }
    if (n.alternate !== r)
      throw Error(_(190))
  }
  if (n.tag !== 3)
    throw Error(_(188));
  return n.stateNode.current === n ? e : t
}
function xp(e) {
  return e = Av(e),
    e !== null ? Ep(e) : null
}
function Ep(e) {
  if (e.tag === 5 || e.tag === 6)
    return e;
  for (e = e.child; e !== null;) {
    var t = Ep(e);
    if (t !== null)
      return t;
    e = e.sibling
  }
  return null
}
var Sp = lt.unstable_scheduleCallback
  , Vc = lt.unstable_cancelCallback
  , Dv = lt.unstable_shouldYield
  , Mv = lt.unstable_requestPaint
  , xe = lt.unstable_now
  , jv = lt.unstable_getCurrentPriorityLevel
  , Ou = lt.unstable_ImmediatePriority
  , Cp = lt.unstable_UserBlockingPriority
  , ps = lt.unstable_NormalPriority
  , Lv = lt.unstable_LowPriority
  , bp = lt.unstable_IdlePriority
  , Qs = null
  , Qt = null;
function Fv(e) {
  if (Qt && typeof Qt.onCommitFiberRoot == "function")
    try {
      Qt.onCommitFiberRoot(Qs, e, void 0, (e.current.flags & 128) === 128)
    } catch { }
}
var Ot = Math.clz32 ? Math.clz32 : $v
  , Iv = Math.log
  , zv = Math.LN2;
function $v(e) {
  return e >>>= 0,
    e === 0 ? 32 : 31 - (Iv(e) / zv | 0) | 0
}
var _i = 64
  , Ni = 4194304;
function Do(e) {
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
      return e
  }
}
function hs(e, t) {
  var n = e.pendingLanes;
  if (n === 0)
    return 0;
  var r = 0
    , o = e.suspendedLanes
    , i = e.pingedLanes
    , s = n & 268435455;
  if (s !== 0) {
    var l = s & ~o;
    l !== 0 ? r = Do(l) : (i &= s,
      i !== 0 && (r = Do(i)))
  } else
    s = n & ~o,
      s !== 0 ? r = Do(s) : i !== 0 && (r = Do(i));
  if (r === 0)
    return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
    i = t & -t,
    o >= i || o === 16 && (i & 4194240) !== 0))
    return t;
  if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
    for (e = e.entanglements,
      t &= r; 0 < t;)
      n = 31 - Ot(t),
        o = 1 << n,
        r |= e[n],
        t &= ~o;
  return r
}
function Uv(e, t) {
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
      return -1
  }
}
function Bv(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
    var s = 31 - Ot(i)
      , l = 1 << s
      , a = o[s];
    a === -1 ? (!(l & n) || l & r) && (o[s] = Uv(l, t)) : a <= t && (e.expiredLanes |= l),
      i &= ~l
  }
}
function wa(e) {
  return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function kp() {
  var e = _i;
  return _i <<= 1,
    !(_i & 4194240) && (_i = 64),
    e
}
function Rl(e) {
  for (var t = [], n = 0; 31 > n; n++)
    t.push(e);
  return t
}
function vi(e, t, n) {
  e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
      e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Ot(t),
    e[t] = n
}
function Wv(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n;) {
    var o = 31 - Ot(n)
      , i = 1 << o;
    t[o] = 0,
      r[o] = -1,
      e[o] = -1,
      n &= ~i
  }
}
function _u(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n;) {
    var r = 31 - Ot(n)
      , o = 1 << r;
    o & t | e[r] & t && (e[r] |= t),
      n &= ~o
  }
}
var ne = 0;
function Pp(e) {
  return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Tp, Nu, Rp, Op, _p, xa = !1, Ai = [], Nn = null, An = null, Dn = null, Go = new Map, Yo = new Map, En = [], Vv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Hc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Nn = null;
      break;
    case "dragenter":
    case "dragleave":
      An = null;
      break;
    case "mouseover":
    case "mouseout":
      Dn = null;
      break;
    case "pointerover":
    case "pointerout":
      Go.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Yo.delete(t.pointerId)
  }
}
function Co(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i ? (e = {
    blockedOn: t,
    domEventName: n,
    eventSystemFlags: r,
    nativeEvent: i,
    targetContainers: [o]
  },
    t !== null && (t = wi(t),
      t !== null && Nu(t)),
    e) : (e.eventSystemFlags |= r,
      t = e.targetContainers,
      o !== null && t.indexOf(o) === -1 && t.push(o),
      e)
}
function Hv(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return Nn = Co(Nn, e, t, n, r, o),
        !0;
    case "dragenter":
      return An = Co(An, e, t, n, r, o),
        !0;
    case "mouseover":
      return Dn = Co(Dn, e, t, n, r, o),
        !0;
    case "pointerover":
      var i = o.pointerId;
      return Go.set(i, Co(Go.get(i) || null, e, t, n, r, o)),
        !0;
    case "gotpointercapture":
      return i = o.pointerId,
        Yo.set(i, Co(Yo.get(i) || null, e, t, n, r, o)),
        !0
  }
  return !1
}
function Np(e) {
  var t = tr(e.target);
  if (t !== null) {
    var n = yr(t);
    if (n !== null) {
      if (t = n.tag,
        t === 13) {
        if (t = wp(n),
          t !== null) {
          e.blockedOn = t,
            _p(e.priority, function () {
              Rp(n)
            });
          return
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return
      }
    }
  }
  e.blockedOn = null
}
function qi(e) {
  if (e.blockedOn !== null)
    return !1;
  for (var t = e.targetContainers; 0 < t.length;) {
    var n = Ea(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ma = r,
        n.target.dispatchEvent(r),
        ma = null
    } else
      return t = wi(n),
        t !== null && Nu(t),
        e.blockedOn = n,
        !1;
    t.shift()
  }
  return !0
}
function Qc(e, t, n) {
  qi(e) && n.delete(t)
}
function Qv() {
  xa = !1,
    Nn !== null && qi(Nn) && (Nn = null),
    An !== null && qi(An) && (An = null),
    Dn !== null && qi(Dn) && (Dn = null),
    Go.forEach(Qc),
    Yo.forEach(Qc)
}
function bo(e, t) {
  e.blockedOn === t && (e.blockedOn = null,
    xa || (xa = !0,
      lt.unstable_scheduleCallback(lt.unstable_NormalPriority, Qv)))
}
function Xo(e) {
  function t(o) {
    return bo(o, e)
  }
  if (0 < Ai.length) {
    bo(Ai[0], e);
    for (var n = 1; n < Ai.length; n++) {
      var r = Ai[n];
      r.blockedOn === e && (r.blockedOn = null)
    }
  }
  for (Nn !== null && bo(Nn, e),
    An !== null && bo(An, e),
    Dn !== null && bo(Dn, e),
    Go.forEach(t),
    Yo.forEach(t),
    n = 0; n < En.length; n++)
    r = En[n],
      r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < En.length && (n = En[0],
    n.blockedOn === null);)
    Np(n),
      n.blockedOn === null && En.shift()
}
var zr = pn.ReactCurrentBatchConfig
  , ms = !0;
function Kv(e, t, n, r) {
  var o = ne
    , i = zr.transition;
  zr.transition = null;
  try {
    ne = 1,
      Au(e, t, n, r)
  } finally {
    ne = o,
      zr.transition = i
  }
}
function Gv(e, t, n, r) {
  var o = ne
    , i = zr.transition;
  zr.transition = null;
  try {
    ne = 4,
      Au(e, t, n, r)
  } finally {
    ne = o,
      zr.transition = i
  }
}
function Au(e, t, n, r) {
  if (ms) {
    var o = Ea(e, t, n, r);
    if (o === null)
      Il(e, t, r, gs, n),
        Hc(e, r);
    else if (Hv(o, e, t, n, r))
      r.stopPropagation();
    else if (Hc(e, r),
      t & 4 && -1 < Vv.indexOf(e)) {
      for (; o !== null;) {
        var i = wi(o);
        if (i !== null && Tp(i),
          i = Ea(e, t, n, r),
          i === null && Il(e, t, r, gs, n),
          i === o)
          break;
        o = i
      }
      o !== null && r.stopPropagation()
    } else
      Il(e, t, r, null, n)
  }
}
var gs = null;
function Ea(e, t, n, r) {
  if (gs = null,
    e = Ru(r),
    e = tr(e),
    e !== null)
    if (t = yr(e),
      t === null)
      e = null;
    else if (n = t.tag,
      n === 13) {
      if (e = wp(t),
        e !== null)
        return e;
      e = null
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null
    } else
      t !== e && (e = null);
  return gs = e,
    null
}
function Ap(e) {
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
      switch (jv()) {
        case Ou:
          return 1;
        case Cp:
          return 4;
        case ps:
        case Lv:
          return 16;
        case bp:
          return 536870912;
        default:
          return 16
      }
    default:
      return 16
  }
}
var Rn = null
  , Du = null
  , Zi = null;
function Dp() {
  if (Zi)
    return Zi;
  var e, t = Du, n = t.length, r, o = "value" in Rn ? Rn.value : Rn.textContent, i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++)
    ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === o[i - r]; r++)
    ;
  return Zi = o.slice(e, 1 < r ? 1 - r : void 0)
}
function Ji(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Di() {
  return !0
}
function Kc() {
  return !1
}
function ut(e) {
  function t(n, r, o, i, s) {
    this._reactName = n,
      this._targetInst = o,
      this.type = r,
      this.nativeEvent = i,
      this.target = s,
      this.currentTarget = null;
    for (var l in e)
      e.hasOwnProperty(l) && (n = e[l],
        this[l] = n ? n(i) : i[l]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Di : Kc,
      this.isPropagationStopped = Kc,
      this
  }
  return ge(t.prototype, {
    preventDefault: function () {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
        this.isDefaultPrevented = Di)
    },
    stopPropagation: function () {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
        this.isPropagationStopped = Di)
    },
    persist: function () { },
    isPersistent: Di
  }),
    t
}
var co = {
  eventPhase: 0,
  bubbles: 0,
  cancelable: 0,
  timeStamp: function (e) {
    return e.timeStamp || Date.now()
  },
  defaultPrevented: 0,
  isTrusted: 0
}, Mu = ut(co), yi = ge({}, co, {
  view: 0,
  detail: 0
}), Yv = ut(yi), Ol, _l, ko, Ks = ge({}, yi, {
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
  getModifierState: ju,
  button: 0,
  buttons: 0,
  relatedTarget: function (e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
  },
  movementX: function (e) {
    return "movementX" in e ? e.movementX : (e !== ko && (ko && e.type === "mousemove" ? (Ol = e.screenX - ko.screenX,
      _l = e.screenY - ko.screenY) : _l = Ol = 0,
      ko = e),
      Ol)
  },
  movementY: function (e) {
    return "movementY" in e ? e.movementY : _l
  }
}), Gc = ut(Ks), Xv = ge({}, Ks, {
  dataTransfer: 0
}), qv = ut(Xv), Zv = ge({}, yi, {
  relatedTarget: 0
}), Nl = ut(Zv), Jv = ge({}, co, {
  animationName: 0,
  elapsedTime: 0,
  pseudoElement: 0
}), ey = ut(Jv), ty = ge({}, co, {
  clipboardData: function (e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData
  }
}), ny = ut(ty), ry = ge({}, co, {
  data: 0
}), Yc = ut(ry), oy = {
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
}, iy = {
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
}, sy = {
  Alt: "altKey",
  Control: "ctrlKey",
  Meta: "metaKey",
  Shift: "shiftKey"
};
function ly(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = sy[e]) ? !!t[e] : !1
}
function ju() {
  return ly
}
var ay = ge({}, yi, {
  key: function (e) {
    if (e.key) {
      var t = oy[e.key] || e.key;
      if (t !== "Unidentified")
        return t
    }
    return e.type === "keypress" ? (e = Ji(e),
      e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? iy[e.keyCode] || "Unidentified" : ""
  },
  code: 0,
  location: 0,
  ctrlKey: 0,
  shiftKey: 0,
  altKey: 0,
  metaKey: 0,
  repeat: 0,
  locale: 0,
  getModifierState: ju,
  charCode: function (e) {
    return e.type === "keypress" ? Ji(e) : 0
  },
  keyCode: function (e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
  },
  which: function (e) {
    return e.type === "keypress" ? Ji(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
  }
})
  , uy = ut(ay)
  , cy = ge({}, Ks, {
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
  })
  , Xc = ut(cy)
  , dy = ge({}, yi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ju
  })
  , fy = ut(dy)
  , py = ge({}, co, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  })
  , hy = ut(py)
  , my = ge({}, Ks, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
    },
    deltaY: function (e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
  })
  , gy = ut(my)
  , vy = [9, 13, 27, 32]
  , Lu = ln && "CompositionEvent" in window
  , Fo = null;
ln && "documentMode" in document && (Fo = document.documentMode);
var yy = ln && "TextEvent" in window && !Fo
  , Mp = ln && (!Lu || Fo && 8 < Fo && 11 >= Fo)
  , qc = " "
  , Zc = !1;
function jp(e, t) {
  switch (e) {
    case "keyup":
      return vy.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1
  }
}
function Lp(e) {
  return e = e.detail,
    typeof e == "object" && "data" in e ? e.data : null
}
var Pr = !1;
function wy(e, t) {
  switch (e) {
    case "compositionend":
      return Lp(t);
    case "keypress":
      return t.which !== 32 ? null : (Zc = !0,
        qc);
    case "textInput":
      return e = t.data,
        e === qc && Zc ? null : e;
    default:
      return null
  }
}
function xy(e, t) {
  if (Pr)
    return e === "compositionend" || !Lu && jp(e, t) ? (e = Dp(),
      Zi = Du = Rn = null,
      Pr = !1,
      e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length)
          return t.char;
        if (t.which)
          return String.fromCharCode(t.which)
      }
      return null;
    case "compositionend":
      return Mp && t.locale !== "ko" ? null : t.data;
    default:
      return null
  }
}
var Ey = {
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
function Jc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Ey[e.type] : t === "textarea"
}
function Fp(e, t, n, r) {
  hp(r),
    t = vs(t, "onChange"),
    0 < t.length && (n = new Mu("onChange", "change", null, n, r),
      e.push({
        event: n,
        listeners: t
      }))
}
var Io = null
  , qo = null;
function Sy(e) {
  Gp(e, 0)
}
function Gs(e) {
  var t = Or(e);
  if (lp(t))
    return e
}
function Cy(e, t) {
  if (e === "change")
    return t
}
var Ip = !1;
if (ln) {
  var Al;
  if (ln) {
    var Dl = "oninput" in document;
    if (!Dl) {
      var ed = document.createElement("div");
      ed.setAttribute("oninput", "return;"),
        Dl = typeof ed.oninput == "function"
    }
    Al = Dl
  } else
    Al = !1;
  Ip = Al && (!document.documentMode || 9 < document.documentMode)
}
function td() {
  Io && (Io.detachEvent("onpropertychange", zp),
    qo = Io = null)
}
function zp(e) {
  if (e.propertyName === "value" && Gs(qo)) {
    var t = [];
    Fp(t, qo, e, Ru(e)),
      yp(Sy, t)
  }
}
function by(e, t, n) {
  e === "focusin" ? (td(),
    Io = t,
    qo = n,
    Io.attachEvent("onpropertychange", zp)) : e === "focusout" && td()
}
function ky(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Gs(qo)
}
function Py(e, t) {
  if (e === "click")
    return Gs(t)
}
function Ty(e, t) {
  if (e === "input" || e === "change")
    return Gs(t)
}
function Ry(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Nt = typeof Object.is == "function" ? Object.is : Ry;
function Zo(e, t) {
  if (Nt(e, t))
    return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e)
    , r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!ra.call(t, o) || !Nt(e[o], t[o]))
      return !1
  }
  return !0
}
function nd(e) {
  for (; e && e.firstChild;)
    e = e.firstChild;
  return e
}
function rd(e, t) {
  var n = nd(e);
  e = 0;
  for (var r; n;) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length,
        e <= t && r >= t)
        return {
          node: n,
          offset: t - e
        };
      e = r
    }
    e: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e
        }
        n = n.parentNode
      }
      n = void 0
    }
    n = nd(n)
  }
}
function $p(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? $p(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Up() {
  for (var e = window, t = cs(); t instanceof e.HTMLIFrameElement;) {
    try {
      var n = typeof t.contentWindow.location.href == "string"
    } catch {
      n = !1
    }
    if (n)
      e = t.contentWindow;
    else
      break;
    t = cs(e.document)
  }
  return t
}
function Fu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Oy(e) {
  var t = Up()
    , n = e.focusedElem
    , r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && $p(n.ownerDocument.documentElement, n)) {
    if (r !== null && Fu(n)) {
      if (t = r.start,
        e = r.end,
        e === void 0 && (e = t),
        "selectionStart" in n)
        n.selectionStart = t,
          n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
        e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length
          , i = Math.min(r.start, o);
        r = r.end === void 0 ? i : Math.min(r.end, o),
          !e.extend && i > r && (o = r,
            r = i,
            i = o),
          o = rd(n, i);
        var s = rd(n, r);
        o && s && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
          t.setStart(o.node, o.offset),
          e.removeAllRanges(),
          i > r ? (e.addRange(t),
            e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
              e.addRange(t)))
      }
    }
    for (t = [],
      e = n; e = e.parentNode;)
      e.nodeType === 1 && t.push({
        element: e,
        left: e.scrollLeft,
        top: e.scrollTop
      });
    for (typeof n.focus == "function" && n.focus(),
      n = 0; n < t.length; n++)
      e = t[n],
        e.element.scrollLeft = e.left,
        e.element.scrollTop = e.top
  }
}
var _y = ln && "documentMode" in document && 11 >= document.documentMode
  , Tr = null
  , Sa = null
  , zo = null
  , Ca = !1;
function od(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ca || Tr == null || Tr !== cs(r) || (r = Tr,
    "selectionStart" in r && Fu(r) ? r = {
      start: r.selectionStart,
      end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
      r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
      }),
    zo && Zo(zo, r) || (zo = r,
      r = vs(Sa, "onSelect"),
      0 < r.length && (t = new Mu("onSelect", "select", null, t, n),
        e.push({
          event: t,
          listeners: r
        }),
        t.target = Tr)))
}
function Mi(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Rr = {
  animationend: Mi("Animation", "AnimationEnd"),
  animationiteration: Mi("Animation", "AnimationIteration"),
  animationstart: Mi("Animation", "AnimationStart"),
  transitionend: Mi("Transition", "TransitionEnd")
}
  , Ml = {}
  , Bp = {};
ln && (Bp = document.createElement("div").style,
  "AnimationEvent" in window || (delete Rr.animationend.animation,
    delete Rr.animationiteration.animation,
    delete Rr.animationstart.animation),
  "TransitionEvent" in window || delete Rr.transitionend.transition);
function Ys(e) {
  if (Ml[e])
    return Ml[e];
  if (!Rr[e])
    return e;
  var t = Rr[e], n;
  for (n in t)
    if (t.hasOwnProperty(n) && n in Bp)
      return Ml[e] = t[n];
  return e
}
var Wp = Ys("animationend")
  , Vp = Ys("animationiteration")
  , Hp = Ys("animationstart")
  , Qp = Ys("transitionend")
  , Kp = new Map
  , id = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Hn(e, t) {
  Kp.set(e, t),
    vr(t, [e])
}
for (var jl = 0; jl < id.length; jl++) {
  var Ll = id[jl]
    , Ny = Ll.toLowerCase()
    , Ay = Ll[0].toUpperCase() + Ll.slice(1);
  Hn(Ny, "on" + Ay)
}
Hn(Wp, "onAnimationEnd");
Hn(Vp, "onAnimationIteration");
Hn(Hp, "onAnimationStart");
Hn("dblclick", "onDoubleClick");
Hn("focusin", "onFocus");
Hn("focusout", "onBlur");
Hn(Qp, "onTransitionEnd");
eo("onMouseEnter", ["mouseout", "mouseover"]);
eo("onMouseLeave", ["mouseout", "mouseover"]);
eo("onPointerEnter", ["pointerout", "pointerover"]);
eo("onPointerLeave", ["pointerout", "pointerover"]);
vr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
vr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
vr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
vr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
vr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
vr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , Dy = new Set("cancel close invalid load scroll toggle".split(" ").concat(Mo));
function sd(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n,
    Nv(r, t, void 0, e),
    e.currentTarget = null
}
function Gp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n]
      , o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var l = r[s]
            , a = l.instance
            , u = l.currentTarget;
          if (l = l.listener,
            a !== i && o.isPropagationStopped())
            break e;
          sd(o, l, u),
            i = a
        }
      else
        for (s = 0; s < r.length; s++) {
          if (l = r[s],
            a = l.instance,
            u = l.currentTarget,
            l = l.listener,
            a !== i && o.isPropagationStopped())
            break e;
          sd(o, l, u),
            i = a
        }
    }
  }
  if (fs)
    throw e = ya,
    fs = !1,
    ya = null,
    e
}
function ae(e, t) {
  var n = t[Ra];
  n === void 0 && (n = t[Ra] = new Set);
  var r = e + "__bubble";
  n.has(r) || (Yp(t, e, 2, !1),
    n.add(r))
}
function Fl(e, t, n) {
  var r = 0;
  t && (r |= 4),
    Yp(n, e, r, t)
}
var ji = "_reactListening" + Math.random().toString(36).slice(2);
function Jo(e) {
  if (!e[ji]) {
    e[ji] = !0,
      np.forEach(function (n) {
        n !== "selectionchange" && (Dy.has(n) || Fl(n, !1, e),
          Fl(n, !0, e))
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ji] || (t[ji] = !0,
      Fl("selectionchange", !1, t))
  }
}
function Yp(e, t, n, r) {
  switch (Ap(t)) {
    case 1:
      var o = Kv;
      break;
    case 4:
      o = Gv;
      break;
    default:
      o = Au
  }
  n = o.bind(null, t, n, e),
    o = void 0,
    !va || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
    r ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1)
}
function Il(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (; ;) {
      if (r === null)
        return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var l = r.stateNode.containerInfo;
        if (l === o || l.nodeType === 8 && l.parentNode === o)
          break;
        if (s === 4)
          for (s = r.return; s !== null;) {
            var a = s.tag;
            if ((a === 3 || a === 4) && (a = s.stateNode.containerInfo,
              a === o || a.nodeType === 8 && a.parentNode === o))
              return;
            s = s.return
          }
        for (; l !== null;) {
          if (s = tr(l),
            s === null)
            return;
          if (a = s.tag,
            a === 5 || a === 6) {
            r = i = s;
            continue e
          }
          l = l.parentNode
        }
      }
      r = r.return
    }
  yp(function () {
    var u = i
      , d = Ru(n)
      , f = [];
    e: {
      var c = Kp.get(e);
      if (c !== void 0) {
        var v = Mu
          , y = e;
        switch (e) {
          case "keypress":
            if (Ji(n) === 0)
              break e;
          case "keydown":
          case "keyup":
            v = uy;
            break;
          case "focusin":
            y = "focus",
              v = Nl;
            break;
          case "focusout":
            y = "blur",
              v = Nl;
            break;
          case "beforeblur":
          case "afterblur":
            v = Nl;
            break;
          case "click":
            if (n.button === 2)
              break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = Gc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = qv;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = fy;
            break;
          case Wp:
          case Vp:
          case Hp:
            v = ey;
            break;
          case Qp:
            v = hy;
            break;
          case "scroll":
            v = Yv;
            break;
          case "wheel":
            v = gy;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = ny;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = Xc
        }
        var m = (t & 4) !== 0
          , x = !m && e === "scroll"
          , h = m ? c !== null ? c + "Capture" : null : c;
        m = [];
        for (var p = u, g; p !== null;) {
          g = p;
          var E = g.stateNode;
          if (g.tag === 5 && E !== null && (g = E,
            h !== null && (E = Ko(p, h),
              E != null && m.push(ei(p, E, g)))),
            x)
            break;
          p = p.return
        }
        0 < m.length && (c = new v(c, y, null, n, d),
          f.push({
            event: c,
            listeners: m
          }))
      }
    }
    if (!(t & 7)) {
      e: {
        if (c = e === "mouseover" || e === "pointerover",
          v = e === "mouseout" || e === "pointerout",
          c && n !== ma && (y = n.relatedTarget || n.fromElement) && (tr(y) || y[an]))
          break e;
        if ((v || c) && (c = d.window === d ? d : (c = d.ownerDocument) ? c.defaultView || c.parentWindow : window,
          v ? (y = n.relatedTarget || n.toElement,
            v = u,
            y = y ? tr(y) : null,
            y !== null && (x = yr(y),
              y !== x || y.tag !== 5 && y.tag !== 6) && (y = null)) : (v = null,
                y = u),
          v !== y)) {
          if (m = Gc,
            E = "onMouseLeave",
            h = "onMouseEnter",
            p = "mouse",
            (e === "pointerout" || e === "pointerover") && (m = Xc,
              E = "onPointerLeave",
              h = "onPointerEnter",
              p = "pointer"),
            x = v == null ? c : Or(v),
            g = y == null ? c : Or(y),
            c = new m(E, p + "leave", v, n, d),
            c.target = x,
            c.relatedTarget = g,
            E = null,
            tr(d) === u && (m = new m(h, p + "enter", y, n, d),
              m.target = g,
              m.relatedTarget = x,
              E = m),
            x = E,
            v && y)
            t: {
              for (m = v,
                h = y,
                p = 0,
                g = m; g; g = Cr(g))
                p++;
              for (g = 0,
                E = h; E; E = Cr(E))
                g++;
              for (; 0 < p - g;)
                m = Cr(m),
                  p--;
              for (; 0 < g - p;)
                h = Cr(h),
                  g--;
              for (; p--;) {
                if (m === h || h !== null && m === h.alternate)
                  break t;
                m = Cr(m),
                  h = Cr(h)
              }
              m = null
            }
          else
            m = null;
          v !== null && ld(f, c, v, m, !1),
            y !== null && x !== null && ld(f, x, y, m, !0)
        }
      }
      e: {
        if (c = u ? Or(u) : window,
          v = c.nodeName && c.nodeName.toLowerCase(),
          v === "select" || v === "input" && c.type === "file")
          var S = Cy;
        else if (Jc(c))
          if (Ip)
            S = Ty;
          else {
            S = ky;
            var k = by
          }
        else
          (v = c.nodeName) && v.toLowerCase() === "input" && (c.type === "checkbox" || c.type === "radio") && (S = Py);
        if (S && (S = S(e, u))) {
          Fp(f, S, n, d);
          break e
        }
        k && k(e, c, u),
          e === "focusout" && (k = c._wrapperState) && k.controlled && c.type === "number" && ca(c, "number", c.value)
      }
      switch (k = u ? Or(u) : window,
      e) {
        case "focusin":
          (Jc(k) || k.contentEditable === "true") && (Tr = k,
            Sa = u,
            zo = null);
          break;
        case "focusout":
          zo = Sa = Tr = null;
          break;
        case "mousedown":
          Ca = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ca = !1,
            od(f, n, d);
          break;
        case "selectionchange":
          if (_y)
            break;
        case "keydown":
        case "keyup":
          od(f, n, d)
      }
      var P;
      if (Lu)
        e: {
          switch (e) {
            case "compositionstart":
              var T = "onCompositionStart";
              break e;
            case "compositionend":
              T = "onCompositionEnd";
              break e;
            case "compositionupdate":
              T = "onCompositionUpdate";
              break e
          }
          T = void 0
        }
      else
        Pr ? jp(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T && (Mp && n.locale !== "ko" && (Pr || T !== "onCompositionStart" ? T === "onCompositionEnd" && Pr && (P = Dp()) : (Rn = d,
        Du = "value" in Rn ? Rn.value : Rn.textContent,
        Pr = !0)),
        k = vs(u, T),
        0 < k.length && (T = new Yc(T, e, null, n, d),
          f.push({
            event: T,
            listeners: k
          }),
          P ? T.data = P : (P = Lp(n),
            P !== null && (T.data = P)))),
        (P = yy ? wy(e, n) : xy(e, n)) && (u = vs(u, "onBeforeInput"),
          0 < u.length && (d = new Yc("onBeforeInput", "beforeinput", null, n, d),
            f.push({
              event: d,
              listeners: u
            }),
            d.data = P))
    }
    Gp(f, t)
  })
}
function ei(e, t, n) {
  return {
    instance: e,
    listener: t,
    currentTarget: n
  }
}
function vs(e, t) {
  for (var n = t + "Capture", r = []; e !== null;) {
    var o = e
      , i = o.stateNode;
    o.tag === 5 && i !== null && (o = i,
      i = Ko(e, n),
      i != null && r.unshift(ei(e, i, o)),
      i = Ko(e, t),
      i != null && r.push(ei(e, i, o))),
      e = e.return
  }
  return r
}
function Cr(e) {
  if (e === null)
    return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null
}
function ld(e, t, n, r, o) {
  for (var i = t._reactName, s = []; n !== null && n !== r;) {
    var l = n
      , a = l.alternate
      , u = l.stateNode;
    if (a !== null && a === r)
      break;
    l.tag === 5 && u !== null && (l = u,
      o ? (a = Ko(n, i),
        a != null && s.unshift(ei(n, a, l))) : o || (a = Ko(n, i),
          a != null && s.push(ei(n, a, l)))),
      n = n.return
  }
  s.length !== 0 && e.push({
    event: t,
    listeners: s
  })
}
var My = /\r\n?/g
  , jy = /\u0000|\uFFFD/g;
function ad(e) {
  return (typeof e == "string" ? e : "" + e).replace(My, `
`).replace(jy, "")
}
function Li(e, t, n) {
  if (t = ad(t),
    ad(e) !== t && n)
    throw Error(_(425))
}
function ys() { }
var ba = null
  , ka = null;
function Pa(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Ta = typeof setTimeout == "function" ? setTimeout : void 0
  , Ly = typeof clearTimeout == "function" ? clearTimeout : void 0
  , ud = typeof Promise == "function" ? Promise : void 0
  , Fy = typeof queueMicrotask == "function" ? queueMicrotask : typeof ud < "u" ? function (e) {
    return ud.resolve(null).then(e).catch(Iy)
  }
    : Ta;
function Iy(e) {
  setTimeout(function () {
    throw e
  })
}
function zl(e, t) {
  var n = t
    , r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n),
      o && o.nodeType === 8)
      if (n = o.data,
        n === "/$") {
        if (r === 0) {
          e.removeChild(o),
            Xo(t);
          return
        }
        r--
      } else
        n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o
  } while (n);
  Xo(t)
}
function Mn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3)
      break;
    if (t === 8) {
      if (t = e.data,
        t === "$" || t === "$!" || t === "$?")
        break;
      if (t === "/$")
        return null
    }
  }
  return e
}
function cd(e) {
  e = e.previousSibling;
  for (var t = 0; e;) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0)
          return e;
        t--
      } else
        n === "/$" && t++
    }
    e = e.previousSibling
  }
  return null
}
var fo = Math.random().toString(36).slice(2)
  , Ht = "__reactFiber$" + fo
  , ti = "__reactProps$" + fo
  , an = "__reactContainer$" + fo
  , Ra = "__reactEvents$" + fo
  , zy = "__reactListeners$" + fo
  , $y = "__reactHandles$" + fo;
function tr(e) {
  var t = e[Ht];
  if (t)
    return t;
  for (var n = e.parentNode; n;) {
    if (t = n[an] || n[Ht]) {
      if (n = t.alternate,
        t.child !== null || n !== null && n.child !== null)
        for (e = cd(e); e !== null;) {
          if (n = e[Ht])
            return n;
          e = cd(e)
        }
      return t
    }
    e = n,
      n = e.parentNode
  }
  return null
}
function wi(e) {
  return e = e[Ht] || e[an],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Or(e) {
  if (e.tag === 5 || e.tag === 6)
    return e.stateNode;
  throw Error(_(33))
}
function Xs(e) {
  return e[ti] || null
}
var Oa = []
  , _r = -1;
function Qn(e) {
  return {
    current: e
  }
}
function ue(e) {
  0 > _r || (e.current = Oa[_r],
    Oa[_r] = null,
    _r--)
}
function se(e, t) {
  _r++,
    Oa[_r] = e.current,
    e.current = t
}
var $n = {}
  , Fe = Qn($n)
  , Ke = Qn(!1)
  , cr = $n;
function to(e, t) {
  var n = e.type.contextTypes;
  if (!n)
    return $n;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, i;
  for (i in n)
    o[i] = t[i];
  return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = o),
    o
}
function Ge(e) {
  return e = e.childContextTypes,
    e != null
}
function ws() {
  ue(Ke),
    ue(Fe)
}
function dd(e, t, n) {
  if (Fe.current !== $n)
    throw Error(_(168));
  se(Fe, t),
    se(Ke, n)
}
function Xp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
    return n;
  r = r.getChildContext();
  for (var o in r)
    if (!(o in t))
      throw Error(_(108, bv(e) || "Unknown", o));
  return ge({}, n, r)
}
function xs(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || $n,
    cr = Fe.current,
    se(Fe, e),
    se(Ke, Ke.current),
    !0
}
function fd(e, t, n) {
  var r = e.stateNode;
  if (!r)
    throw Error(_(169));
  n ? (e = Xp(e, t, cr),
    r.__reactInternalMemoizedMergedChildContext = e,
    ue(Ke),
    ue(Fe),
    se(Fe, e)) : ue(Ke),
    se(Ke, n)
}
var nn = null
  , qs = !1
  , $l = !1;
function qp(e) {
  nn === null ? nn = [e] : nn.push(e)
}
function Uy(e) {
  qs = !0,
    qp(e)
}
function Kn() {
  if (!$l && nn !== null) {
    $l = !0;
    var e = 0
      , t = ne;
    try {
      var n = nn;
      for (ne = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null)
      }
      nn = null,
        qs = !1
    } catch (o) {
      throw nn !== null && (nn = nn.slice(e + 1)),
      Sp(Ou, Kn),
      o
    } finally {
      ne = t,
        $l = !1
    }
  }
  return null
}
var Nr = []
  , Ar = 0
  , Es = null
  , Ss = 0
  , pt = []
  , ht = 0
  , dr = null
  , rn = 1
  , on = "";
function Zn(e, t) {
  Nr[Ar++] = Ss,
    Nr[Ar++] = Es,
    Es = e,
    Ss = t
}
function Zp(e, t, n) {
  pt[ht++] = rn,
    pt[ht++] = on,
    pt[ht++] = dr,
    dr = e;
  var r = rn;
  e = on;
  var o = 32 - Ot(r) - 1;
  r &= ~(1 << o),
    n += 1;
  var i = 32 - Ot(t) + o;
  if (30 < i) {
    var s = o - o % 5;
    i = (r & (1 << s) - 1).toString(32),
      r >>= s,
      o -= s,
      rn = 1 << 32 - Ot(t) + o | n << o | r,
      on = i + e
  } else
    rn = 1 << i | n << o | r,
      on = e
}
function Iu(e) {
  e.return !== null && (Zn(e, 1),
    Zp(e, 1, 0))
}
function zu(e) {
  for (; e === Es;)
    Es = Nr[--Ar],
      Nr[Ar] = null,
      Ss = Nr[--Ar],
      Nr[Ar] = null;
  for (; e === dr;)
    dr = pt[--ht],
      pt[ht] = null,
      on = pt[--ht],
      pt[ht] = null,
      rn = pt[--ht],
      pt[ht] = null
}
var it = null
  , ot = null
  , fe = !1
  , Rt = null;
function Jp(e, t) {
  var n = mt(5, null, null, 0);
  n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
      e.flags |= 16) : t.push(n)
}
function pd(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
          it = e,
          ot = Mn(t.firstChild),
          !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
          it = e,
          ot = null,
          !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = dr !== null ? {
          id: rn,
          overflow: on
        } : null,
          e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
          },
          n = mt(18, null, null, 0),
          n.stateNode = t,
          n.return = e,
          e.child = n,
          it = e,
          ot = null,
          !0) : !1;
    default:
      return !1
  }
}
function _a(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Na(e) {
  if (fe) {
    var t = ot;
    if (t) {
      var n = t;
      if (!pd(e, t)) {
        if (_a(e))
          throw Error(_(418));
        t = Mn(n.nextSibling);
        var r = it;
        t && pd(e, t) ? Jp(r, n) : (e.flags = e.flags & -4097 | 2,
          fe = !1,
          it = e)
      }
    } else {
      if (_a(e))
        throw Error(_(418));
      e.flags = e.flags & -4097 | 2,
        fe = !1,
        it = e
    }
  }
}
function hd(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;)
    e = e.return;
  it = e
}
function Fi(e) {
  if (e !== it)
    return !1;
  if (!fe)
    return hd(e),
      fe = !0,
      !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Pa(e.type, e.memoizedProps)),
    t && (t = ot)) {
    if (_a(e))
      throw eh(),
      Error(_(418));
    for (; t;)
      Jp(e, t),
        t = Mn(t.nextSibling)
  }
  if (hd(e),
    e.tag === 13) {
    if (e = e.memoizedState,
      e = e !== null ? e.dehydrated : null,
      !e)
      throw Error(_(317));
    e: {
      for (e = e.nextSibling,
        t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ot = Mn(e.nextSibling);
              break e
            }
            t--
          } else
            n !== "$" && n !== "$!" && n !== "$?" || t++
        }
        e = e.nextSibling
      }
      ot = null
    }
  } else
    ot = it ? Mn(e.stateNode.nextSibling) : null;
  return !0
}
function eh() {
  for (var e = ot; e;)
    e = Mn(e.nextSibling)
}
function no() {
  ot = it = null,
    fe = !1
}
function $u(e) {
  Rt === null ? Rt = [e] : Rt.push(e)
}
var By = pn.ReactCurrentBatchConfig;
function Po(e, t, n) {
  if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner,
        n) {
        if (n.tag !== 1)
          throw Error(_(309));
        var r = n.stateNode
      }
      if (!r)
        throw Error(_(147, e));
      var o = r
        , i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function (s) {
        var l = o.refs;
        s === null ? delete l[i] : l[i] = s
      }
        ,
        t._stringRef = i,
        t)
    }
    if (typeof e != "string")
      throw Error(_(284));
    if (!n._owner)
      throw Error(_(290, e))
  }
  return e
}
function Ii(e, t) {
  throw e = Object.prototype.toString.call(t),
  Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function md(e) {
  var t = e._init;
  return t(e._payload)
}
function th(e) {
  function t(h, p) {
    if (e) {
      var g = h.deletions;
      g === null ? (h.deletions = [p],
        h.flags |= 16) : g.push(p)
    }
  }
  function n(h, p) {
    if (!e)
      return null;
    for (; p !== null;)
      t(h, p),
        p = p.sibling;
    return null
  }
  function r(h, p) {
    for (h = new Map; p !== null;)
      p.key !== null ? h.set(p.key, p) : h.set(p.index, p),
        p = p.sibling;
    return h
  }
  function o(h, p) {
    return h = In(h, p),
      h.index = 0,
      h.sibling = null,
      h
  }
  function i(h, p, g) {
    return h.index = g,
      e ? (g = h.alternate,
        g !== null ? (g = g.index,
          g < p ? (h.flags |= 2,
            p) : g) : (h.flags |= 2,
              p)) : (h.flags |= 1048576,
                p)
  }
  function s(h) {
    return e && h.alternate === null && (h.flags |= 2),
      h
  }
  function l(h, p, g, E) {
    return p === null || p.tag !== 6 ? (p = Kl(g, h.mode, E),
      p.return = h,
      p) : (p = o(p, g),
        p.return = h,
        p)
  }
  function a(h, p, g, E) {
    var S = g.type;
    return S === kr ? d(h, p, g.props.children, E, g.key) : p !== null && (p.elementType === S || typeof S == "object" && S !== null && S.$$typeof === wn && md(S) === p.type) ? (E = o(p, g.props),
      E.ref = Po(h, p, g),
      E.return = h,
      E) : (E = ss(g.type, g.key, g.props, null, h.mode, E),
        E.ref = Po(h, p, g),
        E.return = h,
        E)
  }
  function u(h, p, g, E) {
    return p === null || p.tag !== 4 || p.stateNode.containerInfo !== g.containerInfo || p.stateNode.implementation !== g.implementation ? (p = Gl(g, h.mode, E),
      p.return = h,
      p) : (p = o(p, g.children || []),
        p.return = h,
        p)
  }
  function d(h, p, g, E, S) {
    return p === null || p.tag !== 7 ? (p = ur(g, h.mode, E, S),
      p.return = h,
      p) : (p = o(p, g),
        p.return = h,
        p)
  }
  function f(h, p, g) {
    if (typeof p == "string" && p !== "" || typeof p == "number")
      return p = Kl("" + p, h.mode, g),
        p.return = h,
        p;
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case Ti:
          return g = ss(p.type, p.key, p.props, null, h.mode, g),
            g.ref = Po(h, null, p),
            g.return = h,
            g;
        case br:
          return p = Gl(p, h.mode, g),
            p.return = h,
            p;
        case wn:
          var E = p._init;
          return f(h, E(p._payload), g)
      }
      if (Ao(p) || Eo(p))
        return p = ur(p, h.mode, g, null),
          p.return = h,
          p;
      Ii(h, p)
    }
    return null
  }
  function c(h, p, g, E) {
    var S = p !== null ? p.key : null;
    if (typeof g == "string" && g !== "" || typeof g == "number")
      return S !== null ? null : l(h, p, "" + g, E);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Ti:
          return g.key === S ? a(h, p, g, E) : null;
        case br:
          return g.key === S ? u(h, p, g, E) : null;
        case wn:
          return S = g._init,
            c(h, p, S(g._payload), E)
      }
      if (Ao(g) || Eo(g))
        return S !== null ? null : d(h, p, g, E, null);
      Ii(h, g)
    }
    return null
  }
  function v(h, p, g, E, S) {
    if (typeof E == "string" && E !== "" || typeof E == "number")
      return h = h.get(g) || null,
        l(p, h, "" + E, S);
    if (typeof E == "object" && E !== null) {
      switch (E.$$typeof) {
        case Ti:
          return h = h.get(E.key === null ? g : E.key) || null,
            a(p, h, E, S);
        case br:
          return h = h.get(E.key === null ? g : E.key) || null,
            u(p, h, E, S);
        case wn:
          var k = E._init;
          return v(h, p, g, k(E._payload), S)
      }
      if (Ao(E) || Eo(E))
        return h = h.get(g) || null,
          d(p, h, E, S, null);
      Ii(p, E)
    }
    return null
  }
  function y(h, p, g, E) {
    for (var S = null, k = null, P = p, T = p = 0, j = null; P !== null && T < g.length; T++) {
      P.index > T ? (j = P,
        P = null) : j = P.sibling;
      var D = c(h, P, g[T], E);
      if (D === null) {
        P === null && (P = j);
        break
      }
      e && P && D.alternate === null && t(h, P),
        p = i(D, p, T),
        k === null ? S = D : k.sibling = D,
        k = D,
        P = j
    }
    if (T === g.length)
      return n(h, P),
        fe && Zn(h, T),
        S;
    if (P === null) {
      for (; T < g.length; T++)
        P = f(h, g[T], E),
          P !== null && (p = i(P, p, T),
            k === null ? S = P : k.sibling = P,
            k = P);
      return fe && Zn(h, T),
        S
    }
    for (P = r(h, P); T < g.length; T++)
      j = v(P, h, T, g[T], E),
        j !== null && (e && j.alternate !== null && P.delete(j.key === null ? T : j.key),
          p = i(j, p, T),
          k === null ? S = j : k.sibling = j,
          k = j);
    return e && P.forEach(function (B) {
      return t(h, B)
    }),
      fe && Zn(h, T),
      S
  }
  function m(h, p, g, E) {
    var S = Eo(g);
    if (typeof S != "function")
      throw Error(_(150));
    if (g = S.call(g),
      g == null)
      throw Error(_(151));
    for (var k = S = null, P = p, T = p = 0, j = null, D = g.next(); P !== null && !D.done; T++,
      D = g.next()) {
      P.index > T ? (j = P,
        P = null) : j = P.sibling;
      var B = c(h, P, D.value, E);
      if (B === null) {
        P === null && (P = j);
        break
      }
      e && P && B.alternate === null && t(h, P),
        p = i(B, p, T),
        k === null ? S = B : k.sibling = B,
        k = B,
        P = j
    }
    if (D.done)
      return n(h, P),
        fe && Zn(h, T),
        S;
    if (P === null) {
      for (; !D.done; T++,
        D = g.next())
        D = f(h, D.value, E),
          D !== null && (p = i(D, p, T),
            k === null ? S = D : k.sibling = D,
            k = D);
      return fe && Zn(h, T),
        S
    }
    for (P = r(h, P); !D.done; T++,
      D = g.next())
      D = v(P, h, T, D.value, E),
        D !== null && (e && D.alternate !== null && P.delete(D.key === null ? T : D.key),
          p = i(D, p, T),
          k === null ? S = D : k.sibling = D,
          k = D);
    return e && P.forEach(function (I) {
      return t(h, I)
    }),
      fe && Zn(h, T),
      S
  }
  function x(h, p, g, E) {
    if (typeof g == "object" && g !== null && g.type === kr && g.key === null && (g = g.props.children),
      typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Ti:
          e: {
            for (var S = g.key, k = p; k !== null;) {
              if (k.key === S) {
                if (S = g.type,
                  S === kr) {
                  if (k.tag === 7) {
                    n(h, k.sibling),
                      p = o(k, g.props.children),
                      p.return = h,
                      h = p;
                    break e
                  }
                } else if (k.elementType === S || typeof S == "object" && S !== null && S.$$typeof === wn && md(S) === k.type) {
                  n(h, k.sibling),
                    p = o(k, g.props),
                    p.ref = Po(h, k, g),
                    p.return = h,
                    h = p;
                  break e
                }
                n(h, k);
                break
              } else
                t(h, k);
              k = k.sibling
            }
            g.type === kr ? (p = ur(g.props.children, h.mode, E, g.key),
              p.return = h,
              h = p) : (E = ss(g.type, g.key, g.props, null, h.mode, E),
                E.ref = Po(h, p, g),
                E.return = h,
                h = E)
          }
          return s(h);
        case br:
          e: {
            for (k = g.key; p !== null;) {
              if (p.key === k)
                if (p.tag === 4 && p.stateNode.containerInfo === g.containerInfo && p.stateNode.implementation === g.implementation) {
                  n(h, p.sibling),
                    p = o(p, g.children || []),
                    p.return = h,
                    h = p;
                  break e
                } else {
                  n(h, p);
                  break
                }
              else
                t(h, p);
              p = p.sibling
            }
            p = Gl(g, h.mode, E),
              p.return = h,
              h = p
          }
          return s(h);
        case wn:
          return k = g._init,
            x(h, p, k(g._payload), E)
      }
      if (Ao(g))
        return y(h, p, g, E);
      if (Eo(g))
        return m(h, p, g, E);
      Ii(h, g)
    }
    return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g,
      p !== null && p.tag === 6 ? (n(h, p.sibling),
        p = o(p, g),
        p.return = h,
        h = p) : (n(h, p),
          p = Kl(g, h.mode, E),
          p.return = h,
          h = p),
      s(h)) : n(h, p)
  }
  return x
}
var ro = th(!0)
  , nh = th(!1)
  , Cs = Qn(null)
  , bs = null
  , Dr = null
  , Uu = null;
function Bu() {
  Uu = Dr = bs = null
}
function Wu(e) {
  var t = Cs.current;
  ue(Cs),
    e._currentValue = t
}
function Aa(e, t, n) {
  for (; e !== null;) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t,
      r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
      break;
    e = e.return
  }
}
function $r(e, t) {
  bs = e,
    Uu = Dr = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Qe = !0),
      e.firstContext = null)
}
function vt(e) {
  var t = e._currentValue;
  if (Uu !== e)
    if (e = {
      context: e,
      memoizedValue: t,
      next: null
    },
      Dr === null) {
      if (bs === null)
        throw Error(_(308));
      Dr = e,
        bs.dependencies = {
          lanes: 0,
          firstContext: e
        }
    } else
      Dr = Dr.next = e;
  return t
}
var nr = null;
function Vu(e) {
  nr === null ? nr = [e] : nr.push(e)
}
function rh(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n,
    Vu(t)) : (n.next = o.next,
      o.next = n),
    t.interleaved = n,
    un(e, r)
}
function un(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null;)
    e.childLanes |= t,
      n = e.alternate,
      n !== null && (n.childLanes |= t),
      n = e,
      e = e.return;
  return n.tag === 3 ? n.stateNode : null
}
var xn = !1;
function Hu(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: {
      pending: null,
      interleaved: null,
      lanes: 0
    },
    effects: null
  }
}
function oh(e, t) {
  e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      effects: e.effects
    })
}
function sn(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  }
}
function jn(e, t, n) {
  var r = e.updateQueue;
  if (r === null)
    return null;
  if (r = r.shared,
    J & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next,
      o.next = t),
      r.pending = t,
      un(e, n)
  }
  return o = r.interleaved,
    o === null ? (t.next = t,
      Vu(r)) : (t.next = o.next,
        o.next = t),
    r.interleaved = t,
    un(e, n)
}
function es(e, t, n) {
  if (t = t.updateQueue,
    t !== null && (t = t.shared,
      (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes,
      n |= r,
      t.lanes = n,
      _u(e, n)
  }
}
function gd(e, t) {
  var n = e.updateQueue
    , r = e.alternate;
  if (r !== null && (r = r.updateQueue,
    n === r)) {
    var o = null
      , i = null;
    if (n = n.firstBaseUpdate,
      n !== null) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null
        };
        i === null ? o = i = s : i = i.next = s,
          n = n.next
      } while (n !== null);
      i === null ? o = i = t : i = i.next = t
    } else
      o = i = t;
    n = {
      baseState: r.baseState,
      firstBaseUpdate: o,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects
    },
      e.updateQueue = n;
    return
  }
  e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function ks(e, t, n, r) {
  var o = e.updateQueue;
  xn = !1;
  var i = o.firstBaseUpdate
    , s = o.lastBaseUpdate
    , l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var a = l
      , u = a.next;
    a.next = null,
      s === null ? i = u : s.next = u,
      s = a;
    var d = e.alternate;
    d !== null && (d = d.updateQueue,
      l = d.lastBaseUpdate,
      l !== s && (l === null ? d.firstBaseUpdate = u : l.next = u,
        d.lastBaseUpdate = a))
  }
  if (i !== null) {
    var f = o.baseState;
    s = 0,
      d = u = a = null,
      l = i;
    do {
      var c = l.lane
        , v = l.eventTime;
      if ((r & c) === c) {
        d !== null && (d = d.next = {
          eventTime: v,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var y = e
            , m = l;
          switch (c = t,
          v = n,
          m.tag) {
            case 1:
              if (y = m.payload,
                typeof y == "function") {
                f = y.call(v, f, c);
                break e
              }
              f = y;
              break e;
            case 3:
              y.flags = y.flags & -65537 | 128;
            case 0:
              if (y = m.payload,
                c = typeof y == "function" ? y.call(v, f, c) : y,
                c == null)
                break e;
              f = ge({}, f, c);
              break e;
            case 2:
              xn = !0
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64,
          c = o.effects,
          c === null ? o.effects = [l] : c.push(l))
      } else
        v = {
          eventTime: v,
          lane: c,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        },
          d === null ? (u = d = v,
            a = f) : d = d.next = v,
          s |= c;
      if (l = l.next,
        l === null) {
        if (l = o.shared.pending,
          l === null)
          break;
        c = l,
          l = c.next,
          c.next = null,
          o.lastBaseUpdate = c,
          o.shared.pending = null
      }
    } while (!0);
    if (d === null && (a = f),
      o.baseState = a,
      o.firstBaseUpdate = u,
      o.lastBaseUpdate = d,
      t = o.shared.interleaved,
      t !== null) {
      o = t;
      do
        s |= o.lane,
          o = o.next;
      while (o !== t)
    } else
      i === null && (o.shared.lanes = 0);
    pr |= s,
      e.lanes = s,
      e.memoizedState = f
  }
}
function vd(e, t, n) {
  if (e = t.effects,
    t.effects = null,
    e !== null)
    for (t = 0; t < e.length; t++) {
      var r = e[t]
        , o = r.callback;
      if (o !== null) {
        if (r.callback = null,
          r = n,
          typeof o != "function")
          throw Error(_(191, o));
        o.call(r)
      }
    }
}
var xi = {}
  , Kt = Qn(xi)
  , ni = Qn(xi)
  , ri = Qn(xi);
function rr(e) {
  if (e === xi)
    throw Error(_(174));
  return e
}
function Qu(e, t) {
  switch (se(ri, t),
  se(ni, e),
  se(Kt, xi),
  e = t.nodeType,
  e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : fa(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = fa(t, e)
  }
  ue(Kt),
    se(Kt, t)
}
function oo() {
  ue(Kt),
    ue(ni),
    ue(ri)
}
function ih(e) {
  rr(ri.current);
  var t = rr(Kt.current)
    , n = fa(t, e.type);
  t !== n && (se(ni, e),
    se(Kt, n))
}
function Ku(e) {
  ni.current === e && (ue(Kt),
    ue(ni))
}
var he = Qn(0);
function Ps(e) {
  for (var t = e; t !== null;) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated,
        n === null || n.data === "$?" || n.data === "$!"))
        return t
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128)
        return t
    } else if (t.child !== null) {
      t.child.return = t,
        t = t.child;
      continue
    }
    if (t === e)
      break;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === e)
        return null;
      t = t.return
    }
    t.sibling.return = t.return,
      t = t.sibling
  }
  return null
}
var Ul = [];
function Gu() {
  for (var e = 0; e < Ul.length; e++)
    Ul[e]._workInProgressVersionPrimary = null;
  Ul.length = 0
}
var ts = pn.ReactCurrentDispatcher
  , Bl = pn.ReactCurrentBatchConfig
  , fr = 0
  , me = null
  , Se = null
  , ke = null
  , Ts = !1
  , $o = !1
  , oi = 0
  , Wy = 0;
function De() {
  throw Error(_(321))
}
function Yu(e, t) {
  if (t === null)
    return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Nt(e[n], t[n]))
      return !1;
  return !0
}
function Xu(e, t, n, r, o, i) {
  if (fr = i,
    me = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    ts.current = e === null || e.memoizedState === null ? Ky : Gy,
    e = n(r, o),
    $o) {
    i = 0;
    do {
      if ($o = !1,
        oi = 0,
        25 <= i)
        throw Error(_(301));
      i += 1,
        ke = Se = null,
        t.updateQueue = null,
        ts.current = Yy,
        e = n(r, o)
    } while ($o)
  }
  if (ts.current = Rs,
    t = Se !== null && Se.next !== null,
    fr = 0,
    ke = Se = me = null,
    Ts = !1,
    t)
    throw Error(_(300));
  return e
}
function qu() {
  var e = oi !== 0;
  return oi = 0,
    e
}
function Ut() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return ke === null ? me.memoizedState = ke = e : ke = ke.next = e,
    ke
}
function yt() {
  if (Se === null) {
    var e = me.alternate;
    e = e !== null ? e.memoizedState : null
  } else
    e = Se.next;
  var t = ke === null ? me.memoizedState : ke.next;
  if (t !== null)
    ke = t,
      Se = e;
  else {
    if (e === null)
      throw Error(_(310));
    Se = e,
      e = {
        memoizedState: Se.memoizedState,
        baseState: Se.baseState,
        baseQueue: Se.baseQueue,
        queue: Se.queue,
        next: null
      },
      ke === null ? me.memoizedState = ke = e : ke = ke.next = e
  }
  return ke
}
function ii(e, t) {
  return typeof t == "function" ? t(e) : t
}
function Wl(e) {
  var t = yt()
    , n = t.queue;
  if (n === null)
    throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = Se
    , o = r.baseQueue
    , i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var s = o.next;
      o.next = i.next,
        i.next = s
    }
    r.baseQueue = o = i,
      n.pending = null
  }
  if (o !== null) {
    i = o.next,
      r = r.baseState;
    var l = s = null
      , a = null
      , u = i;
    do {
      var d = u.lane;
      if ((fr & d) === d)
        a !== null && (a = a.next = {
          lane: 0,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        }),
          r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var f = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (l = a = f,
          s = r) : a = a.next = f,
          me.lanes |= d,
          pr |= d
      }
      u = u.next
    } while (u !== null && u !== i);
    a === null ? s = r : a.next = l,
      Nt(r, t.memoizedState) || (Qe = !0),
      t.memoizedState = r,
      t.baseState = s,
      t.baseQueue = a,
      n.lastRenderedState = r
  }
  if (e = n.interleaved,
    e !== null) {
    o = e;
    do
      i = o.lane,
        me.lanes |= i,
        pr |= i,
        o = o.next;
    while (o !== e)
  } else
    o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch]
}
function Vl(e) {
  var t = yt()
    , n = t.queue;
  if (n === null)
    throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch
    , o = n.pending
    , i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var s = o = o.next;
    do
      i = e(i, s.action),
        s = s.next;
    while (s !== o);
    Nt(i, t.memoizedState) || (Qe = !0),
      t.memoizedState = i,
      t.baseQueue === null && (t.baseState = i),
      n.lastRenderedState = i
  }
  return [i, r]
}
function sh() { }
function lh(e, t) {
  var n = me
    , r = yt()
    , o = t()
    , i = !Nt(r.memoizedState, o);
  if (i && (r.memoizedState = o,
    Qe = !0),
    r = r.queue,
    Zu(ch.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || ke !== null && ke.memoizedState.tag & 1) {
    if (n.flags |= 2048,
      si(9, uh.bind(null, n, r, o, t), void 0, null),
      Pe === null)
      throw Error(_(349));
    fr & 30 || ah(n, t, o)
  }
  return o
}
function ah(e, t, n) {
  e.flags |= 16384,
    e = {
      getSnapshot: t,
      value: n
    },
    t = me.updateQueue,
    t === null ? (t = {
      lastEffect: null,
      stores: null
    },
      me.updateQueue = t,
      t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
}
function uh(e, t, n, r) {
  t.value = n,
    t.getSnapshot = r,
    dh(t) && fh(e)
}
function ch(e, t, n) {
  return n(function () {
    dh(t) && fh(e)
  })
}
function dh(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Nt(e, n)
  } catch {
    return !0
  }
}
function fh(e) {
  var t = un(e, 1);
  t !== null && _t(t, e, 1, -1)
}
function yd(e) {
  var t = Ut();
  return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ii,
      lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Qy.bind(null, me, e),
    [t.memoizedState, e]
}
function si(e, t, n, r) {
  return e = {
    tag: e,
    create: t,
    destroy: n,
    deps: r,
    next: null
  },
    t = me.updateQueue,
    t === null ? (t = {
      lastEffect: null,
      stores: null
    },
      me.updateQueue = t,
      t.lastEffect = e.next = e) : (n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (r = n.next,
          n.next = e,
          e.next = r,
          t.lastEffect = e)),
    e
}
function ph() {
  return yt().memoizedState
}
function ns(e, t, n, r) {
  var o = Ut();
  me.flags |= e,
    o.memoizedState = si(1 | t, n, void 0, r === void 0 ? null : r)
}
function Zs(e, t, n, r) {
  var o = yt();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (Se !== null) {
    var s = Se.memoizedState;
    if (i = s.destroy,
      r !== null && Yu(r, s.deps)) {
      o.memoizedState = si(t, n, i, r);
      return
    }
  }
  me.flags |= e,
    o.memoizedState = si(1 | t, n, i, r)
}
function wd(e, t) {
  return ns(8390656, 8, e, t)
}
function Zu(e, t) {
  return Zs(2048, 8, e, t)
}
function hh(e, t) {
  return Zs(4, 2, e, t)
}
function mh(e, t) {
  return Zs(4, 4, e, t)
}
function gh(e, t) {
  if (typeof t == "function")
    return e = e(),
      t(e),
      function () {
        t(null)
      }
      ;
  if (t != null)
    return e = e(),
      t.current = e,
      function () {
        t.current = null
      }
}
function vh(e, t, n) {
  return n = n != null ? n.concat([e]) : null,
    Zs(4, 4, gh.bind(null, t, e), n)
}
function Ju() { }
function yh(e, t) {
  var n = yt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Yu(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function wh(e, t) {
  var n = yt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Yu(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function xh(e, t, n) {
  return fr & 21 ? (Nt(n, t) || (n = kp(),
    me.lanes |= n,
    pr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
      Qe = !0),
      e.memoizedState = n)
}
function Vy(e, t) {
  var n = ne;
  ne = n !== 0 && 4 > n ? n : 4,
    e(!0);
  var r = Bl.transition;
  Bl.transition = {};
  try {
    e(!1),
      t()
  } finally {
    ne = n,
      Bl.transition = r
  }
}
function Eh() {
  return yt().memoizedState
}
function Hy(e, t, n) {
  var r = Fn(e);
  if (n = {
    lane: r,
    action: n,
    hasEagerState: !1,
    eagerState: null,
    next: null
  },
    Sh(e))
    Ch(t, n);
  else if (n = rh(e, t, n, r),
    n !== null) {
    var o = Ue();
    _t(n, e, r, o),
      bh(n, t, r)
  }
}
function Qy(e, t, n) {
  var r = Fn(e)
    , o = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
  if (Sh(e))
    Ch(t, o);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
      i !== null))
      try {
        var s = t.lastRenderedState
          , l = i(s, n);
        if (o.hasEagerState = !0,
          o.eagerState = l,
          Nt(l, s)) {
          var a = t.interleaved;
          a === null ? (o.next = o,
            Vu(t)) : (o.next = a.next,
              a.next = o),
            t.interleaved = o;
          return
        }
      } catch { } finally { }
    n = rh(e, t, o, r),
      n !== null && (o = Ue(),
        _t(n, e, r, o),
        bh(n, t, r))
  }
}
function Sh(e) {
  var t = e.alternate;
  return e === me || t !== null && t === me
}
function Ch(e, t) {
  $o = Ts = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function bh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes,
      n |= r,
      t.lanes = n,
      _u(e, n)
  }
}
var Rs = {
  readContext: vt,
  useCallback: De,
  useContext: De,
  useEffect: De,
  useImperativeHandle: De,
  useInsertionEffect: De,
  useLayoutEffect: De,
  useMemo: De,
  useReducer: De,
  useRef: De,
  useState: De,
  useDebugValue: De,
  useDeferredValue: De,
  useTransition: De,
  useMutableSource: De,
  useSyncExternalStore: De,
  useId: De,
  unstable_isNewReconciler: !1
}
  , Ky = {
    readContext: vt,
    useCallback: function (e, t) {
      return Ut().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: vt,
    useEffect: wd,
    useImperativeHandle: function (e, t, n) {
      return n = n != null ? n.concat([e]) : null,
        ns(4194308, 4, gh.bind(null, t, e), n)
    },
    useLayoutEffect: function (e, t) {
      return ns(4194308, 4, e, t)
    },
    useInsertionEffect: function (e, t) {
      return ns(4, 2, e, t)
    },
    useMemo: function (e, t) {
      var n = Ut();
      return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function (e, t, n) {
      var r = Ut();
      return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Hy.bind(null, me, e),
        [r.memoizedState, e]
    },
    useRef: function (e) {
      var t = Ut();
      return e = {
        current: e
      },
        t.memoizedState = e
    },
    useState: yd,
    useDebugValue: Ju,
    useDeferredValue: function (e) {
      return Ut().memoizedState = e
    },
    useTransition: function () {
      var e = yd(!1)
        , t = e[0];
      return e = Vy.bind(null, e[1]),
        Ut().memoizedState = e,
        [t, e]
    },
    useMutableSource: function () { },
    useSyncExternalStore: function (e, t, n) {
      var r = me
        , o = Ut();
      if (fe) {
        if (n === void 0)
          throw Error(_(407));
        n = n()
      } else {
        if (n = t(),
          Pe === null)
          throw Error(_(349));
        fr & 30 || ah(r, t, n)
      }
      o.memoizedState = n;
      var i = {
        value: n,
        getSnapshot: t
      };
      return o.queue = i,
        wd(ch.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        si(9, uh.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function () {
      var e = Ut()
        , t = Pe.identifierPrefix;
      if (fe) {
        var n = on
          , r = rn;
        n = (r & ~(1 << 32 - Ot(r) - 1)).toString(32) + n,
          t = ":" + t + "R" + n,
          n = oi++,
          0 < n && (t += "H" + n.toString(32)),
          t += ":"
      } else
        n = Wy++,
          t = ":" + t + "r" + n.toString(32) + ":";
      return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
  }
  , Gy = {
    readContext: vt,
    useCallback: yh,
    useContext: vt,
    useEffect: Zu,
    useImperativeHandle: vh,
    useInsertionEffect: hh,
    useLayoutEffect: mh,
    useMemo: wh,
    useReducer: Wl,
    useRef: ph,
    useState: function () {
      return Wl(ii)
    },
    useDebugValue: Ju,
    useDeferredValue: function (e) {
      var t = yt();
      return xh(t, Se.memoizedState, e)
    },
    useTransition: function () {
      var e = Wl(ii)[0]
        , t = yt().memoizedState;
      return [e, t]
    },
    useMutableSource: sh,
    useSyncExternalStore: lh,
    useId: Eh,
    unstable_isNewReconciler: !1
  }
  , Yy = {
    readContext: vt,
    useCallback: yh,
    useContext: vt,
    useEffect: Zu,
    useImperativeHandle: vh,
    useInsertionEffect: hh,
    useLayoutEffect: mh,
    useMemo: wh,
    useReducer: Vl,
    useRef: ph,
    useState: function () {
      return Vl(ii)
    },
    useDebugValue: Ju,
    useDeferredValue: function (e) {
      var t = yt();
      return Se === null ? t.memoizedState = e : xh(t, Se.memoizedState, e)
    },
    useTransition: function () {
      var e = Vl(ii)[0]
        , t = yt().memoizedState;
      return [e, t]
    },
    useMutableSource: sh,
    useSyncExternalStore: lh,
    useId: Eh,
    unstable_isNewReconciler: !1
  };
function bt(e, t) {
  if (e && e.defaultProps) {
    t = ge({}, t),
      e = e.defaultProps;
    for (var n in e)
      t[n] === void 0 && (t[n] = e[n]);
    return t
  }
  return t
}
function Da(e, t, n, r) {
  t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ge({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Js = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? yr(e) === e : !1
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ue()
      , o = Fn(e)
      , i = sn(r, o);
    i.payload = t,
      n != null && (i.callback = n),
      t = jn(e, i, o),
      t !== null && (_t(t, e, o, r),
        es(t, e, o))
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ue()
      , o = Fn(e)
      , i = sn(r, o);
    i.tag = 1,
      i.payload = t,
      n != null && (i.callback = n),
      t = jn(e, i, o),
      t !== null && (_t(t, e, o, r),
        es(t, e, o))
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Ue()
      , r = Fn(e)
      , o = sn(n, r);
    o.tag = 2,
      t != null && (o.callback = t),
      t = jn(e, o, r),
      t !== null && (_t(t, e, r, n),
        es(t, e, r))
  }
};
function xd(e, t, n, r, o, i, s) {
  return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Zo(n, r) || !Zo(o, i) : !0
}
function kh(e, t, n) {
  var r = !1
    , o = $n
    , i = t.contextType;
  return typeof i == "object" && i !== null ? i = vt(i) : (o = Ge(t) ? cr : Fe.current,
    r = t.contextTypes,
    i = (r = r != null) ? to(e, o) : $n),
    t = new t(n, i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = Js,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
      e.__reactInternalMemoizedUnmaskedChildContext = o,
      e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function Ed(e, t, n, r) {
  e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Js.enqueueReplaceState(t, t.state, null)
}
function Ma(e, t, n, r) {
  var o = e.stateNode;
  o.props = n,
    o.state = e.memoizedState,
    o.refs = {},
    Hu(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? o.context = vt(i) : (i = Ge(t) ? cr : Fe.current,
    o.context = to(e, i)),
    o.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (Da(e, t, i, n),
      o.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
      typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
      t !== o.state && Js.enqueueReplaceState(o, o.state, null),
      ks(e, n, o, r),
      o.state = e.memoizedState),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function io(e, t) {
  try {
    var n = ""
      , r = t;
    do
      n += Cv(r),
        r = r.return;
    while (r);
    var o = n
  } catch (i) {
    o = `
Error generating stack: ` + i.message + `
` + i.stack
  }
  return {
    value: e,
    source: t,
    stack: o,
    digest: null
  }
}
function Hl(e, t, n) {
  return {
    value: e,
    source: null,
    stack: n ?? null,
    digest: t ?? null
  }
}
function ja(e, t) {
  try {
    console.error(t.value)
  } catch (n) {
    setTimeout(function () {
      throw n
    })
  }
}
var Xy = typeof WeakMap == "function" ? WeakMap : Map;
function Ph(e, t, n) {
  n = sn(-1, n),
    n.tag = 3,
    n.payload = {
      element: null
    };
  var r = t.value;
  return n.callback = function () {
    _s || (_s = !0,
      Ha = r),
      ja(e, t)
  }
    ,
    n
}
function Th(e, t, n) {
  n = sn(-1, n),
    n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function () {
      return r(o)
    }
      ,
      n.callback = function () {
        ja(e, t)
      }
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function () {
    ja(e, t),
      typeof r != "function" && (Ln === null ? Ln = new Set([this]) : Ln.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, {
      componentStack: s !== null ? s : ""
    })
  }
  ),
    n
}
function Sd(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Xy;
    var o = new Set;
    r.set(t, o)
  } else
    o = r.get(t),
      o === void 0 && (o = new Set,
        r.set(t, o));
  o.has(n) || (o.add(n),
    e = c0.bind(null, e, t, n),
    t.then(e, e))
}
function Cd(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState,
      t = t !== null ? t.dehydrated !== null : !0),
      t)
      return e;
    e = e.return
  } while (e !== null);
  return null
}
function bd(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = o,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
      n.flags |= 131072,
      n.flags &= -52805,
      n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1),
        t.tag = 2,
        jn(n, t, 1))),
      n.lanes |= 1),
      e)
}
var qy = pn.ReactCurrentOwner
  , Qe = !1;
function ze(e, t, n, r) {
  t.child = e === null ? nh(t, null, n, r) : ro(t, e.child, n, r)
}
function kd(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return $r(t, o),
    r = Xu(e, t, n, r, i, o),
    n = qu(),
    e !== null && !Qe ? (t.updateQueue = e.updateQueue,
      t.flags &= -2053,
      e.lanes &= ~o,
      cn(e, t, o)) : (fe && n && Iu(t),
        t.flags |= 1,
        ze(e, t, r, o),
        t.child)
}
function Pd(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !lc(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
      t.type = i,
      Rh(e, t, i, r, o)) : (e = ss(n.type, null, r, t, t.mode, o),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
  }
  if (i = e.child,
    !(e.lanes & o)) {
    var s = i.memoizedProps;
    if (n = n.compare,
      n = n !== null ? n : Zo,
      n(s, r) && e.ref === t.ref)
      return cn(e, t, o)
  }
  return t.flags |= 1,
    e = In(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Rh(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Zo(i, r) && e.ref === t.ref)
      if (Qe = !1,
        t.pendingProps = r = i,
        (e.lanes & o) !== 0)
        e.flags & 131072 && (Qe = !0);
      else
        return t.lanes = e.lanes,
          cn(e, t, o)
  }
  return La(e, t, n, r, o)
}
function Oh(e, t, n) {
  var r = t.pendingProps
    , o = r.children
    , i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      },
        se(jr, nt),
        nt |= n;
    else {
      if (!(n & 1073741824))
        return e = i !== null ? i.baseLanes | n : n,
          t.lanes = t.childLanes = 1073741824,
          t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null
          },
          t.updateQueue = null,
          se(jr, nt),
          nt |= e,
          null;
      t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      },
        r = i !== null ? i.baseLanes : n,
        se(jr, nt),
        nt |= r
    }
  else
    i !== null ? (r = i.baseLanes | n,
      t.memoizedState = null) : r = n,
      se(jr, nt),
      nt |= r;
  return ze(e, t, o, n),
    t.child
}
function _h(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function La(e, t, n, r, o) {
  var i = Ge(n) ? cr : Fe.current;
  return i = to(t, i),
    $r(t, o),
    n = Xu(e, t, n, r, i, o),
    r = qu(),
    e !== null && !Qe ? (t.updateQueue = e.updateQueue,
      t.flags &= -2053,
      e.lanes &= ~o,
      cn(e, t, o)) : (fe && r && Iu(t),
        t.flags |= 1,
        ze(e, t, n, o),
        t.child)
}
function Td(e, t, n, r, o) {
  if (Ge(n)) {
    var i = !0;
    xs(t)
  } else
    i = !1;
  if ($r(t, o),
    t.stateNode === null)
    rs(e, t),
      kh(t, n, r),
      Ma(t, n, r, o),
      r = !0;
  else if (e === null) {
    var s = t.stateNode
      , l = t.memoizedProps;
    s.props = l;
    var a = s.context
      , u = n.contextType;
    typeof u == "object" && u !== null ? u = vt(u) : (u = Ge(n) ? cr : Fe.current,
      u = to(t, u));
    var d = n.getDerivedStateFromProps
      , f = typeof d == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    f || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== u) && Ed(t, s, r, u),
      xn = !1;
    var c = t.memoizedState;
    s.state = c,
      ks(t, r, s, o),
      a = t.memoizedState,
      l !== r || c !== a || Ke.current || xn ? (typeof d == "function" && (Da(t, n, d, r),
        a = t.memoizedState),
        (l = xn || xd(t, n, l, r, c, a, u)) ? (f || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
          typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
          typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = r,
            t.memoizedState = a),
        s.props = r,
        s.state = a,
        s.context = u,
        r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          r = !1)
  } else {
    s = t.stateNode,
      oh(e, t),
      l = t.memoizedProps,
      u = t.type === t.elementType ? l : bt(t.type, l),
      s.props = u,
      f = t.pendingProps,
      c = s.context,
      a = n.contextType,
      typeof a == "object" && a !== null ? a = vt(a) : (a = Ge(n) ? cr : Fe.current,
        a = to(t, a));
    var v = n.getDerivedStateFromProps;
    (d = typeof v == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== f || c !== a) && Ed(t, s, r, a),
      xn = !1,
      c = t.memoizedState,
      s.state = c,
      ks(t, r, s, o);
    var y = t.memoizedState;
    l !== f || c !== y || Ke.current || xn ? (typeof v == "function" && (Da(t, n, v, r),
      y = t.memoizedState),
      (u = xn || xd(t, n, u, r, c, y, a) || !1) ? (d || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, y, a),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, y, a)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 4),
          typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024),
          t.memoizedProps = r,
          t.memoizedState = y),
      s.props = r,
      s.state = y,
      s.context = a,
      r = u) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024),
        r = !1)
  }
  return Fa(e, t, n, r, i, o)
}
function Fa(e, t, n, r, o, i) {
  _h(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s)
    return o && fd(t, n, !1),
      cn(e, t, i);
  r = t.stateNode,
    qy.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1,
    e !== null && s ? (t.child = ro(t, e.child, null, i),
      t.child = ro(t, null, l, i)) : ze(e, t, l, i),
    t.memoizedState = r.state,
    o && fd(t, n, !0),
    t.child
}
function Nh(e) {
  var t = e.stateNode;
  t.pendingContext ? dd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && dd(e, t.context, !1),
    Qu(e, t.containerInfo)
}
function Rd(e, t, n, r, o) {
  return no(),
    $u(o),
    t.flags |= 256,
    ze(e, t, n, r),
    t.child
}
var Ia = {
  dehydrated: null,
  treeContext: null,
  retryLane: 0
};
function za(e) {
  return {
    baseLanes: e,
    cachePool: null,
    transitions: null
  }
}
function Ah(e, t, n) {
  var r = t.pendingProps, o = he.current, i = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l ? (i = !0,
      t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
    se(he, o & 1),
    e === null)
    return Na(t),
      e = t.memoizedState,
      e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
          null) : (s = r.children,
            e = r.fallback,
            i ? (r = t.mode,
              i = t.child,
              s = {
                mode: "hidden",
                children: s
              },
              !(r & 1) && i !== null ? (i.childLanes = 0,
                i.pendingProps = s) : i = nl(s, r, 0, null),
              e = ur(e, r, n, null),
              i.return = t,
              e.return = t,
              i.sibling = e,
              t.child = i,
              t.child.memoizedState = za(n),
              t.memoizedState = Ia,
              e) : ec(t, s));
  if (o = e.memoizedState,
    o !== null && (l = o.dehydrated,
      l !== null))
    return Zy(e, t, s, r, l, o, n);
  if (i) {
    i = r.fallback,
      s = t.mode,
      o = e.child,
      l = o.sibling;
    var a = {
      mode: "hidden",
      children: r.children
    };
    return !(s & 1) && t.child !== o ? (r = t.child,
      r.childLanes = 0,
      r.pendingProps = a,
      t.deletions = null) : (r = In(o, a),
        r.subtreeFlags = o.subtreeFlags & 14680064),
      l !== null ? i = In(l, i) : (i = ur(i, s, n, null),
        i.flags |= 2),
      i.return = t,
      r.return = t,
      r.sibling = i,
      t.child = r,
      r = i,
      i = t.child,
      s = e.child.memoizedState,
      s = s === null ? za(n) : {
        baseLanes: s.baseLanes | n,
        cachePool: null,
        transitions: s.transitions
      },
      i.memoizedState = s,
      i.childLanes = e.childLanes & ~n,
      t.memoizedState = Ia,
      r
  }
  return i = e.child,
    e = i.sibling,
    r = In(i, {
      mode: "visible",
      children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
      n === null ? (t.deletions = [e],
        t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function ec(e, t) {
  return t = nl({
    mode: "visible",
    children: t
  }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function zi(e, t, n, r) {
  return r !== null && $u(r),
    ro(t, e.child, null, n),
    e = ec(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function Zy(e, t, n, r, o, i, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257,
      r = Hl(Error(_(422))),
      zi(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
          o = t.mode,
          r = nl({
            mode: "visible",
            children: r.children
          }, o, 0, null),
          i = ur(i, o, s, null),
          i.flags |= 2,
          r.return = t,
          i.return = t,
          r.sibling = i,
          t.child = r,
          t.mode & 1 && ro(t, e.child, null, s),
          t.child.memoizedState = za(s),
          t.memoizedState = Ia,
          i);
  if (!(t.mode & 1))
    return zi(e, t, s, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset,
      r)
      var l = r.dgst;
    return r = l,
      i = Error(_(419)),
      r = Hl(i, r, void 0),
      zi(e, t, s, r)
  }
  if (l = (s & e.childLanes) !== 0,
    Qe || l) {
    if (r = Pe,
      r !== null) {
      switch (s & -s) {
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
          o = 0
      }
      o = o & (r.suspendedLanes | s) ? 0 : o,
        o !== 0 && o !== i.retryLane && (i.retryLane = o,
          un(e, o),
          _t(r, e, o, -1))
    }
    return sc(),
      r = Hl(Error(_(421))),
      zi(e, t, s, r)
  }
  return o.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = d0.bind(null, e),
    o._reactRetry = t,
    null) : (e = i.treeContext,
      ot = Mn(o.nextSibling),
      it = t,
      fe = !0,
      Rt = null,
      e !== null && (pt[ht++] = rn,
        pt[ht++] = on,
        pt[ht++] = dr,
        rn = e.id,
        on = e.overflow,
        dr = t),
      t = ec(t, r.children),
      t.flags |= 4096,
      t)
}
function Od(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t),
    Aa(e.return, t, n)
}
function Ql(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = {
    isBackwards: t,
    rendering: null,
    renderingStartTime: 0,
    last: r,
    tail: n,
    tailMode: o
  } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = o)
}
function Dh(e, t, n) {
  var r = t.pendingProps
    , o = r.revealOrder
    , i = r.tail;
  if (ze(e, t, r.children, n),
    r = he.current,
    r & 2)
    r = r & 1 | 2,
      t.flags |= 128;
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13)
          e.memoizedState !== null && Od(e, n, t);
        else if (e.tag === 19)
          Od(e, n, t);
        else if (e.child !== null) {
          e.child.return = e,
            e = e.child;
          continue
        }
        if (e === t)
          break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return
        }
        e.sibling.return = e.return,
          e = e.sibling
      }
    r &= 1
  }
  if (se(he, r),
    !(t.mode & 1))
    t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child,
          o = null; n !== null;)
          e = n.alternate,
            e !== null && Ps(e) === null && (o = n),
            n = n.sibling;
        n = o,
          n === null ? (o = t.child,
            t.child = null) : (o = n.sibling,
              n.sibling = null),
          Ql(t, !1, o, n, i);
        break;
      case "backwards":
        for (n = null,
          o = t.child,
          t.child = null; o !== null;) {
          if (e = o.alternate,
            e !== null && Ps(e) === null) {
            t.child = o;
            break
          }
          e = o.sibling,
            o.sibling = n,
            n = o,
            o = e
        }
        Ql(t, !0, n, null, i);
        break;
      case "together":
        Ql(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null
    }
  return t.child
}
function rs(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function cn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies),
    pr |= t.lanes,
    !(n & t.childLanes))
    return null;
  if (e !== null && t.child !== e.child)
    throw Error(_(153));
  if (t.child !== null) {
    for (e = t.child,
      n = In(e, e.pendingProps),
      t.child = n,
      n.return = t; e.sibling !== null;)
      e = e.sibling,
        n = n.sibling = In(e, e.pendingProps),
        n.return = t;
    n.sibling = null
  }
  return t.child
}
function Jy(e, t, n) {
  switch (t.tag) {
    case 3:
      Nh(t),
        no();
      break;
    case 5:
      ih(t);
      break;
    case 1:
      Ge(t.type) && xs(t);
      break;
    case 4:
      Qu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context
        , o = t.memoizedProps.value;
      se(Cs, r._currentValue),
        r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState,
        r !== null)
        return r.dehydrated !== null ? (se(he, he.current & 1),
          t.flags |= 128,
          null) : n & t.child.childLanes ? Ah(e, t, n) : (se(he, he.current & 1),
            e = cn(e, t, n),
            e !== null ? e.sibling : null);
      se(he, he.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
        if (r)
          return Dh(e, t, n);
        t.flags |= 128
      }
      if (o = t.memoizedState,
        o !== null && (o.rendering = null,
          o.tail = null,
          o.lastEffect = null),
        se(he, he.current),
        r)
        break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0,
        Oh(e, t, n)
  }
  return cn(e, t, n)
}
var Mh, $a, jh, Lh;
Mh = function (e, t) {
  for (var n = t.child; n !== null;) {
    if (n.tag === 5 || n.tag === 6)
      e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n,
        n = n.child;
      continue
    }
    if (n === t)
      break;
    for (; n.sibling === null;) {
      if (n.return === null || n.return === t)
        return;
      n = n.return
    }
    n.sibling.return = n.return,
      n = n.sibling
  }
}
  ;
$a = function () { }
  ;
jh = function (e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode,
      rr(Kt.current);
    var i = null;
    switch (n) {
      case "input":
        o = aa(e, o),
          r = aa(e, r),
          i = [];
        break;
      case "select":
        o = ge({}, o, {
          value: void 0
        }),
          r = ge({}, r, {
            value: void 0
          }),
          i = [];
        break;
      case "textarea":
        o = da(e, o),
          r = da(e, r),
          i = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ys)
    }
    pa(n, r);
    var s;
    n = null;
    for (u in o)
      if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
        if (u === "style") {
          var l = o[u];
          for (s in l)
            l.hasOwnProperty(s) && (n || (n = {}),
              n[s] = "")
        } else
          u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Ho.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (l = o != null ? o[u] : void 0,
        r.hasOwnProperty(u) && a !== l && (a != null || l != null))
        if (u === "style")
          if (l) {
            for (s in l)
              !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}),
                n[s] = "");
            for (s in a)
              a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}),
                n[s] = a[s])
          } else
            n || (i || (i = []),
              i.push(u, n)),
              n = a;
        else
          u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
            l = l ? l.__html : void 0,
            a != null && l !== a && (i = i || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Ho.hasOwnProperty(u) ? (a != null && u === "onScroll" && ae("scroll", e),
              i || l === a || (i = [])) : (i = i || []).push(u, a))
    }
    n && (i = i || []).push("style", n);
    var u = i;
    (t.updateQueue = u) && (t.flags |= 4)
  }
}
  ;
Lh = function (e, t, n, r) {
  n !== r && (t.flags |= 4)
}
  ;
function To(e, t) {
  if (!fe)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null;)
          t.alternate !== null && (n = t),
            t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null;)
          n.alternate !== null && (r = n),
            n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}
function Me(e) {
  var t = e.alternate !== null && e.alternate.child === e.child
    , n = 0
    , r = 0;
  if (t)
    for (var o = e.child; o !== null;)
      n |= o.lanes | o.childLanes,
        r |= o.subtreeFlags & 14680064,
        r |= o.flags & 14680064,
        o.return = e,
        o = o.sibling;
  else
    for (o = e.child; o !== null;)
      n |= o.lanes | o.childLanes,
        r |= o.subtreeFlags,
        r |= o.flags,
        o.return = e,
        o = o.sibling;
  return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function e0(e, t, n) {
  var r = t.pendingProps;
  switch (zu(t),
  t.tag) {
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
      return Me(t),
        null;
    case 1:
      return Ge(t.type) && ws(),
        Me(t),
        null;
    case 3:
      return r = t.stateNode,
        oo(),
        ue(Ke),
        ue(Fe),
        Gu(),
        r.pendingContext && (r.context = r.pendingContext,
          r.pendingContext = null),
        (e === null || e.child === null) && (Fi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
          Rt !== null && (Ga(Rt),
            Rt = null))),
        $a(e, t),
        Me(t),
        null;
    case 5:
      Ku(t);
      var o = rr(ri.current);
      if (n = t.type,
        e !== null && t.stateNode != null)
        jh(e, t, n, r, o),
          e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null)
            throw Error(_(166));
          return Me(t),
            null
        }
        if (e = rr(Kt.current),
          Fi(t)) {
          r = t.stateNode,
            n = t.type;
          var i = t.memoizedProps;
          switch (r[Ht] = t,
          r[ti] = i,
          e = (t.mode & 1) !== 0,
          n) {
            case "dialog":
              ae("cancel", r),
                ae("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ae("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Mo.length; o++)
                ae(Mo[o], r);
              break;
            case "source":
              ae("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ae("error", r),
                ae("load", r);
              break;
            case "details":
              ae("toggle", r);
              break;
            case "input":
              Ic(r, i),
                ae("invalid", r);
              break;
            case "select":
              r._wrapperState = {
                wasMultiple: !!i.multiple
              },
                ae("invalid", r);
              break;
            case "textarea":
              $c(r, i),
                ae("invalid", r)
          }
          pa(n, i),
            o = null;
          for (var s in i)
            if (i.hasOwnProperty(s)) {
              var l = i[s];
              s === "children" ? typeof l == "string" ? r.textContent !== l && (i.suppressHydrationWarning !== !0 && Li(r.textContent, l, e),
                o = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (i.suppressHydrationWarning !== !0 && Li(r.textContent, l, e),
                  o = ["children", "" + l]) : Ho.hasOwnProperty(s) && l != null && s === "onScroll" && ae("scroll", r)
            }
          switch (n) {
            case "input":
              Ri(r),
                zc(r, i, !0);
              break;
            case "textarea":
              Ri(r),
                Uc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = ys)
          }
          r = o,
            t.updateQueue = r,
            r !== null && (t.flags |= 4)
        } else {
          s = o.nodeType === 9 ? o : o.ownerDocument,
            e === "http://www.w3.org/1999/xhtml" && (e = cp(n)),
            e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
              e.innerHTML = "<script><\/script>",
              e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                is: r.is
              }) : (e = s.createElement(n),
                n === "select" && (s = e,
                  r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
            e[Ht] = t,
            e[ti] = r,
            Mh(e, t, !1, !1),
            t.stateNode = e;
          e: {
            switch (s = ha(n, r),
            n) {
              case "dialog":
                ae("cancel", e),
                  ae("close", e),
                  o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ae("load", e),
                  o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Mo.length; o++)
                  ae(Mo[o], e);
                o = r;
                break;
              case "source":
                ae("error", e),
                  o = r;
                break;
              case "img":
              case "image":
              case "link":
                ae("error", e),
                  ae("load", e),
                  o = r;
                break;
              case "details":
                ae("toggle", e),
                  o = r;
                break;
              case "input":
                Ic(e, r),
                  o = aa(e, r),
                  ae("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = {
                  wasMultiple: !!r.multiple
                },
                  o = ge({}, r, {
                    value: void 0
                  }),
                  ae("invalid", e);
                break;
              case "textarea":
                $c(e, r),
                  o = da(e, r),
                  ae("invalid", e);
                break;
              default:
                o = r
            }
            pa(n, o),
              l = o;
            for (i in l)
              if (l.hasOwnProperty(i)) {
                var a = l[i];
                i === "style" ? pp(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                  a != null && dp(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Qo(e, a) : typeof a == "number" && Qo(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Ho.hasOwnProperty(i) ? a != null && i === "onScroll" && ae("scroll", e) : a != null && bu(e, i, a, s))
              }
            switch (n) {
              case "input":
                Ri(e),
                  zc(e, r, !1);
                break;
              case "textarea":
                Ri(e),
                  Uc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + zn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple,
                  i = r.value,
                  i != null ? Lr(e, !!r.multiple, i, !1) : r.defaultValue != null && Lr(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = ys)
            }
            switch (n) {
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
                r = !1
            }
          }
          r && (t.flags |= 4)
        }
        t.ref !== null && (t.flags |= 512,
          t.flags |= 2097152)
      }
      return Me(t),
        null;
    case 6:
      if (e && t.stateNode != null)
        Lh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null)
          throw Error(_(166));
        if (n = rr(ri.current),
          rr(Kt.current),
          Fi(t)) {
          if (r = t.stateNode,
            n = t.memoizedProps,
            r[Ht] = t,
            (i = r.nodeValue !== n) && (e = it,
              e !== null))
            switch (e.tag) {
              case 3:
                Li(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Li(r.nodeValue, n, (e.mode & 1) !== 0)
            }
          i && (t.flags |= 4)
        } else
          r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
            r[Ht] = t,
            t.stateNode = r
      }
      return Me(t),
        null;
    case 13:
      if (ue(he),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (fe && ot !== null && t.mode & 1 && !(t.flags & 128))
          eh(),
            no(),
            t.flags |= 98560,
            i = !1;
        else if (i = Fi(t),
          r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i)
              throw Error(_(318));
            if (i = t.memoizedState,
              i = i !== null ? i.dehydrated : null,
              !i)
              throw Error(_(317));
            i[Ht] = t
          } else
            no(),
              !(t.flags & 128) && (t.memoizedState = null),
              t.flags |= 4;
          Me(t),
            i = !1
        } else
          Rt !== null && (Ga(Rt),
            Rt = null),
            i = !0;
        if (!i)
          return t.flags & 65536 ? t : null
      }
      return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
          r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
            t.mode & 1 && (e === null || he.current & 1 ? be === 0 && (be = 3) : sc())),
          t.updateQueue !== null && (t.flags |= 4),
          Me(t),
          null);
    case 4:
      return oo(),
        $a(e, t),
        e === null && Jo(t.stateNode.containerInfo),
        Me(t),
        null;
    case 10:
      return Wu(t.type._context),
        Me(t),
        null;
    case 17:
      return Ge(t.type) && ws(),
        Me(t),
        null;
    case 19:
      if (ue(he),
        i = t.memoizedState,
        i === null)
        return Me(t),
          null;
      if (r = (t.flags & 128) !== 0,
        s = i.rendering,
        s === null)
        if (r)
          To(i, !1);
        else {
          if (be !== 0 || e !== null && e.flags & 128)
            for (e = t.child; e !== null;) {
              if (s = Ps(e),
                s !== null) {
                for (t.flags |= 128,
                  To(i, !1),
                  r = s.updateQueue,
                  r !== null && (t.updateQueue = r,
                    t.flags |= 4),
                  t.subtreeFlags = 0,
                  r = n,
                  n = t.child; n !== null;)
                  i = n,
                    e = r,
                    i.flags &= 14680066,
                    s = i.alternate,
                    s === null ? (i.childLanes = 0,
                      i.lanes = e,
                      i.child = null,
                      i.subtreeFlags = 0,
                      i.memoizedProps = null,
                      i.memoizedState = null,
                      i.updateQueue = null,
                      i.dependencies = null,
                      i.stateNode = null) : (i.childLanes = s.childLanes,
                        i.lanes = s.lanes,
                        i.child = s.child,
                        i.subtreeFlags = 0,
                        i.deletions = null,
                        i.memoizedProps = s.memoizedProps,
                        i.memoizedState = s.memoizedState,
                        i.updateQueue = s.updateQueue,
                        i.type = s.type,
                        e = s.dependencies,
                        i.dependencies = e === null ? null : {
                          lanes: e.lanes,
                          firstContext: e.firstContext
                        }),
                    n = n.sibling;
                return se(he, he.current & 1 | 2),
                  t.child
              }
              e = e.sibling
            }
          i.tail !== null && xe() > so && (t.flags |= 128,
            r = !0,
            To(i, !1),
            t.lanes = 4194304)
        }
      else {
        if (!r)
          if (e = Ps(s),
            e !== null) {
            if (t.flags |= 128,
              r = !0,
              n = e.updateQueue,
              n !== null && (t.updateQueue = n,
                t.flags |= 4),
              To(i, !0),
              i.tail === null && i.tailMode === "hidden" && !s.alternate && !fe)
              return Me(t),
                null
          } else
            2 * xe() - i.renderingStartTime > so && n !== 1073741824 && (t.flags |= 128,
              r = !0,
              To(i, !1),
              t.lanes = 4194304);
        i.isBackwards ? (s.sibling = t.child,
          t.child = s) : (n = i.last,
            n !== null ? n.sibling = s : t.child = s,
            i.last = s)
      }
      return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = xe(),
        t.sibling = null,
        n = he.current,
        se(he, r ? n & 1 | 2 : n & 1),
        t) : (Me(t),
          null);
    case 22:
    case 23:
      return ic(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? nt & 1073741824 && (Me(t),
          t.subtreeFlags & 6 && (t.flags |= 8192)) : Me(t),
        null;
    case 24:
      return null;
    case 25:
      return null
  }
  throw Error(_(156, t.tag))
}
function t0(e, t) {
  switch (zu(t),
  t.tag) {
    case 1:
      return Ge(t.type) && ws(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
          t) : null;
    case 3:
      return oo(),
        ue(Ke),
        ue(Fe),
        Gu(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
          t) : null;
    case 5:
      return Ku(t),
        null;
    case 13:
      if (ue(he),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
        if (t.alternate === null)
          throw Error(_(340));
        no()
      }
      return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
          t) : null;
    case 19:
      return ue(he),
        null;
    case 4:
      return oo(),
        null;
    case 10:
      return Wu(t.type._context),
        null;
    case 22:
    case 23:
      return ic(),
        null;
    case 24:
      return null;
    default:
      return null
  }
}
var $i = !1
  , Le = !1
  , n0 = typeof WeakSet == "function" ? WeakSet : Set
  , F = null;
function Mr(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null)
      } catch (r) {
        we(e, t, r)
      }
    else
      n.current = null
}
function Ua(e, t, n) {
  try {
    n()
  } catch (r) {
    we(e, t, r)
  }
}
var _d = !1;
function r0(e, t) {
  if (ba = ms,
    e = Up(),
    Fu(e)) {
    if ("selectionStart" in e)
      var n = {
        start: e.selectionStart,
        end: e.selectionEnd
      };
    else
      e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset
            , i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType,
              i.nodeType
          } catch {
            n = null;
            break e
          }
          var s = 0
            , l = -1
            , a = -1
            , u = 0
            , d = 0
            , f = e
            , c = null;
          t: for (; ;) {
            for (var v; f !== n || o !== 0 && f.nodeType !== 3 || (l = s + o),
              f !== i || r !== 0 && f.nodeType !== 3 || (a = s + r),
              f.nodeType === 3 && (s += f.nodeValue.length),
              (v = f.firstChild) !== null;)
              c = f,
                f = v;
            for (; ;) {
              if (f === e)
                break t;
              if (c === n && ++u === o && (l = s),
                c === i && ++d === r && (a = s),
                (v = f.nextSibling) !== null)
                break;
              f = c,
                c = f.parentNode
            }
            f = v
          }
          n = l === -1 || a === -1 ? null : {
            start: l,
            end: a
          }
        } else
          n = null
      }
    n = n || {
      start: 0,
      end: 0
    }
  } else
    n = null;
  for (ka = {
    focusedElem: e,
    selectionRange: n
  },
    ms = !1,
    F = t; F !== null;)
    if (t = F,
      e = t.child,
      (t.subtreeFlags & 1028) !== 0 && e !== null)
      e.return = t,
        F = e;
    else
      for (; F !== null;) {
        t = F;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var m = y.memoizedProps
                    , x = y.memoizedState
                    , h = t.stateNode
                    , p = h.getSnapshotBeforeUpdate(t.elementType === t.type ? m : bt(t.type, m), x);
                  h.__reactInternalSnapshotBeforeUpdate = p
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(_(163))
            }
        } catch (E) {
          we(t, t.return, E)
        }
        if (e = t.sibling,
          e !== null) {
          e.return = t.return,
            F = e;
          break
        }
        F = t.return
      }
  return y = _d,
    _d = !1,
    y
}
function Uo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null,
    r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        o.destroy = void 0,
          i !== void 0 && Ua(t, n, i)
      }
      o = o.next
    } while (o !== r)
  }
}
function el(e, t) {
  if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r()
      }
      n = n.next
    } while (n !== t)
  }
}
function Ba(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n
    }
    typeof t == "function" ? t(e) : t.current = e
  }
}
function Fh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null,
    Fh(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
      t !== null && (delete t[Ht],
        delete t[ti],
        delete t[Ra],
        delete t[zy],
        delete t[$y])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Ih(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Nd(e) {
  e: for (; ;) {
    for (; e.sibling === null;) {
      if (e.return === null || Ih(e.return))
        return null;
      e = e.return
    }
    for (e.sibling.return = e.return,
      e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
      if (e.flags & 2 || e.child === null || e.tag === 4)
        continue e;
      e.child.return = e,
        e = e.child
    }
    if (!(e.flags & 2))
      return e.stateNode
  }
}
function Wa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode,
      t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
          t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = ys));
  else if (r !== 4 && (e = e.child,
    e !== null))
    for (Wa(e, t, n),
      e = e.sibling; e !== null;)
      Wa(e, t, n),
        e = e.sibling
}
function Va(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode,
      t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child,
    e !== null))
    for (Va(e, t, n),
      e = e.sibling; e !== null;)
      Va(e, t, n),
        e = e.sibling
}
var Te = null
  , Tt = !1;
function mn(e, t, n) {
  for (n = n.child; n !== null;)
    zh(e, t, n),
      n = n.sibling
}
function zh(e, t, n) {
  if (Qt && typeof Qt.onCommitFiberUnmount == "function")
    try {
      Qt.onCommitFiberUnmount(Qs, n)
    } catch { }
  switch (n.tag) {
    case 5:
      Le || Mr(n, t);
    case 6:
      var r = Te
        , o = Tt;
      Te = null,
        mn(e, t, n),
        Te = r,
        Tt = o,
        Te !== null && (Tt ? (e = Te,
          n = n.stateNode,
          e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Te.removeChild(n.stateNode));
      break;
    case 18:
      Te !== null && (Tt ? (e = Te,
        n = n.stateNode,
        e.nodeType === 8 ? zl(e.parentNode, n) : e.nodeType === 1 && zl(e, n),
        Xo(e)) : zl(Te, n.stateNode));
      break;
    case 4:
      r = Te,
        o = Tt,
        Te = n.stateNode.containerInfo,
        Tt = !0,
        mn(e, t, n),
        Te = r,
        Tt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Le && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
          r !== null))) {
        o = r = r.next;
        do {
          var i = o
            , s = i.destroy;
          i = i.tag,
            s !== void 0 && (i & 2 || i & 4) && Ua(n, t, s),
            o = o.next
        } while (o !== r)
      }
      mn(e, t, n);
      break;
    case 1:
      if (!Le && (Mr(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
        try {
          r.props = n.memoizedProps,
            r.state = n.memoizedState,
            r.componentWillUnmount()
        } catch (l) {
          we(n, t, l)
        }
      mn(e, t, n);
      break;
    case 21:
      mn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Le = (r = Le) || n.memoizedState !== null,
        mn(e, t, n),
        Le = r) : mn(e, t, n);
      break;
    default:
      mn(e, t, n)
  }
}
function Ad(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new n0),
      t.forEach(function (r) {
        var o = f0.bind(null, e, r);
        n.has(r) || (n.add(r),
          r.then(o, o))
      })
  }
}
function Ct(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var i = e
          , s = t
          , l = s;
        e: for (; l !== null;) {
          switch (l.tag) {
            case 5:
              Te = l.stateNode,
                Tt = !1;
              break e;
            case 3:
              Te = l.stateNode.containerInfo,
                Tt = !0;
              break e;
            case 4:
              Te = l.stateNode.containerInfo,
                Tt = !0;
              break e
          }
          l = l.return
        }
        if (Te === null)
          throw Error(_(160));
        zh(i, s, o),
          Te = null,
          Tt = !1;
        var a = o.alternate;
        a !== null && (a.return = null),
          o.return = null
      } catch (u) {
        we(o, t, u)
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null;)
      $h(t, e),
        t = t.sibling
}
function $h(e, t) {
  var n = e.alternate
    , r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Ct(t, e),
        zt(e),
        r & 4) {
        try {
          Uo(3, e, e.return),
            el(3, e)
        } catch (m) {
          we(e, e.return, m)
        }
        try {
          Uo(5, e, e.return)
        } catch (m) {
          we(e, e.return, m)
        }
      }
      break;
    case 1:
      Ct(t, e),
        zt(e),
        r & 512 && n !== null && Mr(n, n.return);
      break;
    case 5:
      if (Ct(t, e),
        zt(e),
        r & 512 && n !== null && Mr(n, n.return),
        e.flags & 32) {
        var o = e.stateNode;
        try {
          Qo(o, "")
        } catch (m) {
          we(e, e.return, m)
        }
      }
      if (r & 4 && (o = e.stateNode,
        o != null)) {
        var i = e.memoizedProps
          , s = n !== null ? n.memoizedProps : i
          , l = e.type
          , a = e.updateQueue;
        if (e.updateQueue = null,
          a !== null)
          try {
            l === "input" && i.type === "radio" && i.name != null && ap(o, i),
              ha(l, s);
            var u = ha(l, i);
            for (s = 0; s < a.length; s += 2) {
              var d = a[s]
                , f = a[s + 1];
              d === "style" ? pp(o, f) : d === "dangerouslySetInnerHTML" ? dp(o, f) : d === "children" ? Qo(o, f) : bu(o, d, f, u)
            }
            switch (l) {
              case "input":
                ua(o, i);
                break;
              case "textarea":
                up(o, i);
                break;
              case "select":
                var c = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!i.multiple;
                var v = i.value;
                v != null ? Lr(o, !!i.multiple, v, !1) : c !== !!i.multiple && (i.defaultValue != null ? Lr(o, !!i.multiple, i.defaultValue, !0) : Lr(o, !!i.multiple, i.multiple ? [] : "", !1))
            }
            o[ti] = i
          } catch (m) {
            we(e, e.return, m)
          }
      }
      break;
    case 6:
      if (Ct(t, e),
        zt(e),
        r & 4) {
        if (e.stateNode === null)
          throw Error(_(162));
        o = e.stateNode,
          i = e.memoizedProps;
        try {
          o.nodeValue = i
        } catch (m) {
          we(e, e.return, m)
        }
      }
      break;
    case 3:
      if (Ct(t, e),
        zt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
        try {
          Xo(t.containerInfo)
        } catch (m) {
          we(e, e.return, m)
        }
      break;
    case 4:
      Ct(t, e),
        zt(e);
      break;
    case 13:
      Ct(t, e),
        zt(e),
        o = e.child,
        o.flags & 8192 && (i = o.memoizedState !== null,
          o.stateNode.isHidden = i,
          !i || o.alternate !== null && o.alternate.memoizedState !== null || (rc = xe())),
        r & 4 && Ad(e);
      break;
    case 22:
      if (d = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Le = (u = Le) || d,
          Ct(t, e),
          Le = u) : Ct(t, e),
        zt(e),
        r & 8192) {
        if (u = e.memoizedState !== null,
          (e.stateNode.isHidden = u) && !d && e.mode & 1)
          for (F = e,
            d = e.child; d !== null;) {
            for (f = F = d; F !== null;) {
              switch (c = F,
              v = c.child,
              c.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Uo(4, c, c.return);
                  break;
                case 1:
                  Mr(c, c.return);
                  var y = c.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    r = c,
                      n = c.return;
                    try {
                      t = r,
                        y.props = t.memoizedProps,
                        y.state = t.memoizedState,
                        y.componentWillUnmount()
                    } catch (m) {
                      we(r, n, m)
                    }
                  }
                  break;
                case 5:
                  Mr(c, c.return);
                  break;
                case 22:
                  if (c.memoizedState !== null) {
                    Md(f);
                    continue
                  }
              }
              v !== null ? (v.return = c,
                F = v) : Md(f)
            }
            d = d.sibling
          }
        e: for (d = null,
          f = e; ;) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                o = f.stateNode,
                  u ? (i = o.style,
                    typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (l = f.stateNode,
                      a = f.memoizedProps.style,
                      s = a != null && a.hasOwnProperty("display") ? a.display : null,
                      l.style.display = fp("display", s))
              } catch (m) {
                we(e, e.return, m)
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps
              } catch (m) {
                we(e, e.return, m)
              }
          } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
            f.child.return = f,
              f = f.child;
            continue
          }
          if (f === e)
            break e;
          for (; f.sibling === null;) {
            if (f.return === null || f.return === e)
              break e;
            d === f && (d = null),
              f = f.return
          }
          d === f && (d = null),
            f.sibling.return = f.return,
            f = f.sibling
        }
      }
      break;
    case 19:
      Ct(t, e),
        zt(e),
        r & 4 && Ad(e);
      break;
    case 21:
      break;
    default:
      Ct(t, e),
        zt(e)
  }
}
function zt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null;) {
          if (Ih(n)) {
            var r = n;
            break e
          }
          n = n.return
        }
        throw Error(_(160))
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Qo(o, ""),
            r.flags &= -33);
          var i = Nd(e);
          Va(e, i, o);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo
            , l = Nd(e);
          Wa(e, l, s);
          break;
        default:
          throw Error(_(161))
      }
    } catch (a) {
      we(e, e.return, a)
    }
    e.flags &= -3
  }
  t & 4096 && (e.flags &= -4097)
}
function o0(e, t, n) {
  F = e,
    Uh(e)
}
function Uh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; F !== null;) {
    var o = F
      , i = o.child;
    if (o.tag === 22 && r) {
      var s = o.memoizedState !== null || $i;
      if (!s) {
        var l = o.alternate
          , a = l !== null && l.memoizedState !== null || Le;
        l = $i;
        var u = Le;
        if ($i = s,
          (Le = a) && !u)
          for (F = o; F !== null;)
            s = F,
              a = s.child,
              s.tag === 22 && s.memoizedState !== null ? jd(o) : a !== null ? (a.return = s,
                F = a) : jd(o);
        for (; i !== null;)
          F = i,
            Uh(i),
            i = i.sibling;
        F = o,
          $i = l,
          Le = u
      }
      Dd(e)
    } else
      o.subtreeFlags & 8772 && i !== null ? (i.return = o,
        F = i) : Dd(e)
  }
}
function Dd(e) {
  for (; F !== null;) {
    var t = F;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Le || el(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Le)
                if (n === null)
                  r.componentDidMount();
                else {
                  var o = t.elementType === t.type ? n.memoizedProps : bt(t.type, n.memoizedProps);
                  r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                }
              var i = t.updateQueue;
              i !== null && vd(t, i, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (n = null,
                  t.child !== null)
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode
                  }
                vd(t, s, n)
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var a = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src)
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
                var u = t.alternate;
                if (u !== null) {
                  var d = u.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && Xo(f)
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
              throw Error(_(163))
          }
        Le || t.flags & 512 && Ba(t)
      } catch (c) {
        we(t, t.return, c)
      }
    }
    if (t === e) {
      F = null;
      break
    }
    if (n = t.sibling,
      n !== null) {
      n.return = t.return,
        F = n;
      break
    }
    F = t.return
  }
}
function Md(e) {
  for (; F !== null;) {
    var t = F;
    if (t === e) {
      F = null;
      break
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return,
        F = n;
      break
    }
    F = t.return
  }
}
function jd(e) {
  for (; F !== null;) {
    var t = F;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            el(4, t)
          } catch (a) {
            we(t, n, a)
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount()
            } catch (a) {
              we(t, o, a)
            }
          }
          var i = t.return;
          try {
            Ba(t)
          } catch (a) {
            we(t, i, a)
          }
          break;
        case 5:
          var s = t.return;
          try {
            Ba(t)
          } catch (a) {
            we(t, s, a)
          }
      }
    } catch (a) {
      we(t, t.return, a)
    }
    if (t === e) {
      F = null;
      break
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return,
        F = l;
      break
    }
    F = t.return
  }
}
var i0 = Math.ceil
  , Os = pn.ReactCurrentDispatcher
  , tc = pn.ReactCurrentOwner
  , gt = pn.ReactCurrentBatchConfig
  , J = 0
  , Pe = null
  , Ee = null
  , Re = 0
  , nt = 0
  , jr = Qn(0)
  , be = 0
  , li = null
  , pr = 0
  , tl = 0
  , nc = 0
  , Bo = null
  , He = null
  , rc = 0
  , so = 1 / 0
  , tn = null
  , _s = !1
  , Ha = null
  , Ln = null
  , Ui = !1
  , On = null
  , Ns = 0
  , Wo = 0
  , Qa = null
  , os = -1
  , is = 0;
function Ue() {
  return J & 6 ? xe() : os !== -1 ? os : os = xe()
}
function Fn(e) {
  return e.mode & 1 ? J & 2 && Re !== 0 ? Re & -Re : By.transition !== null ? (is === 0 && (is = kp()),
    is) : (e = ne,
      e !== 0 || (e = window.event,
        e = e === void 0 ? 16 : Ap(e.type)),
      e) : 1
}
function _t(e, t, n, r) {
  if (50 < Wo)
    throw Wo = 0,
    Qa = null,
    Error(_(185));
  vi(e, n, r),
    (!(J & 2) || e !== Pe) && (e === Pe && (!(J & 2) && (tl |= n),
      be === 4 && Sn(e, Re)),
      Ye(e, r),
      n === 1 && J === 0 && !(t.mode & 1) && (so = xe() + 500,
        qs && Kn()))
}
function Ye(e, t) {
  var n = e.callbackNode;
  Bv(e, t);
  var r = hs(e, e === Pe ? Re : 0);
  if (r === 0)
    n !== null && Vc(n),
      e.callbackNode = null,
      e.callbackPriority = 0;
  else if (t = r & -r,
    e.callbackPriority !== t) {
    if (n != null && Vc(n),
      t === 1)
      e.tag === 0 ? Uy(Ld.bind(null, e)) : qp(Ld.bind(null, e)),
        Fy(function () {
          !(J & 6) && Kn()
        }),
        n = null;
    else {
      switch (Pp(r)) {
        case 1:
          n = Ou;
          break;
        case 4:
          n = Cp;
          break;
        case 16:
          n = ps;
          break;
        case 536870912:
          n = bp;
          break;
        default:
          n = ps
      }
      n = Yh(n, Bh.bind(null, e))
    }
    e.callbackPriority = t,
      e.callbackNode = n
  }
}
function Bh(e, t) {
  if (os = -1,
    is = 0,
    J & 6)
    throw Error(_(327));
  var n = e.callbackNode;
  if (Ur() && e.callbackNode !== n)
    return null;
  var r = hs(e, e === Pe ? Re : 0);
  if (r === 0)
    return null;
  if (r & 30 || r & e.expiredLanes || t)
    t = As(e, r);
  else {
    t = r;
    var o = J;
    J |= 2;
    var i = Vh();
    (Pe !== e || Re !== t) && (tn = null,
      so = xe() + 500,
      ar(e, t));
    do
      try {
        a0();
        break
      } catch (l) {
        Wh(e, l)
      }
    while (!0);
    Bu(),
      Os.current = i,
      J = o,
      Ee !== null ? t = 0 : (Pe = null,
        Re = 0,
        t = be)
  }
  if (t !== 0) {
    if (t === 2 && (o = wa(e),
      o !== 0 && (r = o,
        t = Ka(e, o))),
      t === 1)
      throw n = li,
      ar(e, 0),
      Sn(e, r),
      Ye(e, xe()),
      n;
    if (t === 6)
      Sn(e, r);
    else {
      if (o = e.current.alternate,
        !(r & 30) && !s0(o) && (t = As(e, r),
          t === 2 && (i = wa(e),
            i !== 0 && (r = i,
              t = Ka(e, i))),
          t === 1))
        throw n = li,
        ar(e, 0),
        Sn(e, r),
        Ye(e, xe()),
        n;
      switch (e.finishedWork = o,
      e.finishedLanes = r,
      t) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          Jn(e, He, tn);
          break;
        case 3:
          if (Sn(e, r),
            (r & 130023424) === r && (t = rc + 500 - xe(),
              10 < t)) {
            if (hs(e, 0) !== 0)
              break;
            if (o = e.suspendedLanes,
              (o & r) !== r) {
              Ue(),
                e.pingedLanes |= e.suspendedLanes & o;
              break
            }
            e.timeoutHandle = Ta(Jn.bind(null, e, He, tn), t);
            break
          }
          Jn(e, He, tn);
          break;
        case 4:
          if (Sn(e, r),
            (r & 4194240) === r)
            break;
          for (t = e.eventTimes,
            o = -1; 0 < r;) {
            var s = 31 - Ot(r);
            i = 1 << s,
              s = t[s],
              s > o && (o = s),
              r &= ~i
          }
          if (r = o,
            r = xe() - r,
            r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * i0(r / 1960)) - r,
            10 < r) {
            e.timeoutHandle = Ta(Jn.bind(null, e, He, tn), r);
            break
          }
          Jn(e, He, tn);
          break;
        case 5:
          Jn(e, He, tn);
          break;
        default:
          throw Error(_(329))
      }
    }
  }
  return Ye(e, xe()),
    e.callbackNode === n ? Bh.bind(null, e) : null
}
function Ka(e, t) {
  var n = Bo;
  return e.current.memoizedState.isDehydrated && (ar(e, t).flags |= 256),
    e = As(e, t),
    e !== 2 && (t = He,
      He = n,
      t !== null && Ga(t)),
    e
}
function Ga(e) {
  He === null ? He = e : He.push.apply(He, e)
}
function s0(e) {
  for (var t = e; ;) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores,
        n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r]
            , i = o.getSnapshot;
          o = o.value;
          try {
            if (!Nt(i(), o))
              return !1
          } catch {
            return !1
          }
        }
    }
    if (n = t.child,
      t.subtreeFlags & 16384 && n !== null)
      n.return = t,
        t = n;
    else {
      if (t === e)
        break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e)
          return !0;
        t = t.return
      }
      t.sibling.return = t.return,
        t = t.sibling
    }
  }
  return !0
}
function Sn(e, t) {
  for (t &= ~nc,
    t &= ~tl,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t;) {
    var n = 31 - Ot(t)
      , r = 1 << n;
    e[n] = -1,
      t &= ~r
  }
}
function Ld(e) {
  if (J & 6)
    throw Error(_(327));
  Ur();
  var t = hs(e, 0);
  if (!(t & 1))
    return Ye(e, xe()),
      null;
  var n = As(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wa(e);
    r !== 0 && (t = r,
      n = Ka(e, r))
  }
  if (n === 1)
    throw n = li,
    ar(e, 0),
    Sn(e, t),
    Ye(e, xe()),
    n;
  if (n === 6)
    throw Error(_(345));
  return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Jn(e, He, tn),
    Ye(e, xe()),
    null
}
function oc(e, t) {
  var n = J;
  J |= 1;
  try {
    return e(t)
  } finally {
    J = n,
      J === 0 && (so = xe() + 500,
        qs && Kn())
  }
}
function hr(e) {
  On !== null && On.tag === 0 && !(J & 6) && Ur();
  var t = J;
  J |= 1;
  var n = gt.transition
    , r = ne;
  try {
    if (gt.transition = null,
      ne = 1,
      e)
      return e()
  } finally {
    ne = r,
      gt.transition = n,
      J = t,
      !(J & 6) && Kn()
  }
}
function ic() {
  nt = jr.current,
    ue(jr)
}
function ar(e, t) {
  e.finishedWork = null,
    e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1,
    Ly(n)),
    Ee !== null)
    for (n = Ee.return; n !== null;) {
      var r = n;
      switch (zu(r),
      r.tag) {
        case 1:
          r = r.type.childContextTypes,
            r != null && ws();
          break;
        case 3:
          oo(),
            ue(Ke),
            ue(Fe),
            Gu();
          break;
        case 5:
          Ku(r);
          break;
        case 4:
          oo();
          break;
        case 13:
          ue(he);
          break;
        case 19:
          ue(he);
          break;
        case 10:
          Wu(r.type._context);
          break;
        case 22:
        case 23:
          ic()
      }
      n = n.return
    }
  if (Pe = e,
    Ee = e = In(e.current, null),
    Re = nt = t,
    be = 0,
    li = null,
    nc = tl = pr = 0,
    He = Bo = null,
    nr !== null) {
    for (t = 0; t < nr.length; t++)
      if (n = nr[t],
        r = n.interleaved,
        r !== null) {
        n.interleaved = null;
        var o = r.next
          , i = n.pending;
        if (i !== null) {
          var s = i.next;
          i.next = o,
            r.next = s
        }
        n.pending = r
      }
    nr = null
  }
  return e
}
function Wh(e, t) {
  do {
    var n = Ee;
    try {
      if (Bu(),
        ts.current = Rs,
        Ts) {
        for (var r = me.memoizedState; r !== null;) {
          var o = r.queue;
          o !== null && (o.pending = null),
            r = r.next
        }
        Ts = !1
      }
      if (fr = 0,
        ke = Se = me = null,
        $o = !1,
        oi = 0,
        tc.current = null,
        n === null || n.return === null) {
        be = 1,
          li = t,
          Ee = null;
        break
      }
      e: {
        var i = e
          , s = n.return
          , l = n
          , a = t;
        if (t = Re,
          l.flags |= 32768,
          a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a
            , d = l
            , f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var c = d.alternate;
            c ? (d.updateQueue = c.updateQueue,
              d.memoizedState = c.memoizedState,
              d.lanes = c.lanes) : (d.updateQueue = null,
                d.memoizedState = null)
          }
          var v = Cd(s);
          if (v !== null) {
            v.flags &= -257,
              bd(v, s, l, i, t),
              v.mode & 1 && Sd(i, u, t),
              t = v,
              a = u;
            var y = t.updateQueue;
            if (y === null) {
              var m = new Set;
              m.add(a),
                t.updateQueue = m
            } else
              y.add(a);
            break e
          } else {
            if (!(t & 1)) {
              Sd(i, u, t),
                sc();
              break e
            }
            a = Error(_(426))
          }
        } else if (fe && l.mode & 1) {
          var x = Cd(s);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256),
              bd(x, s, l, i, t),
              $u(io(a, l));
            break e
          }
        }
        i = a = io(a, l),
          be !== 4 && (be = 2),
          Bo === null ? Bo = [i] : Bo.push(i),
          i = s;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536,
                t &= -t,
                i.lanes |= t;
              var h = Ph(i, a, t);
              gd(i, h);
              break e;
            case 1:
              l = a;
              var p = i.type
                , g = i.stateNode;
              if (!(i.flags & 128) && (typeof p.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Ln === null || !Ln.has(g)))) {
                i.flags |= 65536,
                  t &= -t,
                  i.lanes |= t;
                var E = Th(i, l, t);
                gd(i, E);
                break e
              }
          }
          i = i.return
        } while (i !== null)
      }
      Qh(n)
    } catch (S) {
      t = S,
        Ee === n && n !== null && (Ee = n = n.return);
      continue
    }
    break
  } while (!0)
}
function Vh() {
  var e = Os.current;
  return Os.current = Rs,
    e === null ? Rs : e
}
function sc() {
  (be === 0 || be === 3 || be === 2) && (be = 4),
    Pe === null || !(pr & 268435455) && !(tl & 268435455) || Sn(Pe, Re)
}
function As(e, t) {
  var n = J;
  J |= 2;
  var r = Vh();
  (Pe !== e || Re !== t) && (tn = null,
    ar(e, t));
  do
    try {
      l0();
      break
    } catch (o) {
      Wh(e, o)
    }
  while (!0);
  if (Bu(),
    J = n,
    Os.current = r,
    Ee !== null)
    throw Error(_(261));
  return Pe = null,
    Re = 0,
    be
}
function l0() {
  for (; Ee !== null;)
    Hh(Ee)
}
function a0() {
  for (; Ee !== null && !Dv();)
    Hh(Ee)
}
function Hh(e) {
  var t = Gh(e.alternate, e, nt);
  e.memoizedProps = e.pendingProps,
    t === null ? Qh(e) : Ee = t,
    tc.current = null
}
function Qh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return,
      t.flags & 32768) {
      if (n = t0(n, t),
        n !== null) {
        n.flags &= 32767,
          Ee = n;
        return
      }
      if (e !== null)
        e.flags |= 32768,
          e.subtreeFlags = 0,
          e.deletions = null;
      else {
        be = 6,
          Ee = null;
        return
      }
    } else if (n = e0(n, t, nt),
      n !== null) {
      Ee = n;
      return
    }
    if (t = t.sibling,
      t !== null) {
      Ee = t;
      return
    }
    Ee = t = e
  } while (t !== null);
  be === 0 && (be = 5)
}
function Jn(e, t, n) {
  var r = ne
    , o = gt.transition;
  try {
    gt.transition = null,
      ne = 1,
      u0(e, t, n, r)
  } finally {
    gt.transition = o,
      ne = r
  }
  return null
}
function u0(e, t, n, r) {
  do
    Ur();
  while (On !== null);
  if (J & 6)
    throw Error(_(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null)
    return null;
  if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
    throw Error(_(177));
  e.callbackNode = null,
    e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (Wv(e, i),
    e === Pe && (Ee = Pe = null,
      Re = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ui || (Ui = !0,
      Yh(ps, function () {
        return Ur(),
          null
      })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
    i = gt.transition,
      gt.transition = null;
    var s = ne;
    ne = 1;
    var l = J;
    J |= 4,
      tc.current = null,
      r0(e, n),
      $h(n, e),
      Oy(ka),
      ms = !!ba,
      ka = ba = null,
      e.current = n,
      o0(n),
      Mv(),
      J = l,
      ne = s,
      gt.transition = i
  } else
    e.current = n;
  if (Ui && (Ui = !1,
    On = e,
    Ns = o),
    i = e.pendingLanes,
    i === 0 && (Ln = null),
    Fv(n.stateNode),
    Ye(e, xe()),
    t !== null)
    for (r = e.onRecoverableError,
      n = 0; n < t.length; n++)
      o = t[n],
        r(o.value, {
          componentStack: o.stack,
          digest: o.digest
        });
  if (_s)
    throw _s = !1,
    e = Ha,
    Ha = null,
    e;
  return Ns & 1 && e.tag !== 0 && Ur(),
    i = e.pendingLanes,
    i & 1 ? e === Qa ? Wo++ : (Wo = 0,
      Qa = e) : Wo = 0,
    Kn(),
    null
}
function Ur() {
  if (On !== null) {
    var e = Pp(Ns)
      , t = gt.transition
      , n = ne;
    try {
      if (gt.transition = null,
        ne = 16 > e ? 16 : e,
        On === null)
        var r = !1;
      else {
        if (e = On,
          On = null,
          Ns = 0,
          J & 6)
          throw Error(_(331));
        var o = J;
        for (J |= 4,
          F = e.current; F !== null;) {
          var i = F
            , s = i.child;
          if (F.flags & 16) {
            var l = i.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (F = u; F !== null;) {
                  var d = F;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Uo(8, d, i)
                  }
                  var f = d.child;
                  if (f !== null)
                    f.return = d,
                      F = f;
                  else
                    for (; F !== null;) {
                      d = F;
                      var c = d.sibling
                        , v = d.return;
                      if (Fh(d),
                        d === u) {
                        F = null;
                        break
                      }
                      if (c !== null) {
                        c.return = v,
                          F = c;
                        break
                      }
                      F = v
                    }
                }
              }
              var y = i.alternate;
              if (y !== null) {
                var m = y.child;
                if (m !== null) {
                  y.child = null;
                  do {
                    var x = m.sibling;
                    m.sibling = null,
                      m = x
                  } while (m !== null)
                }
              }
              F = i
            }
          }
          if (i.subtreeFlags & 2064 && s !== null)
            s.return = i,
              F = s;
          else
            e: for (; F !== null;) {
              if (i = F,
                i.flags & 2048)
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Uo(9, i, i.return)
                }
              var h = i.sibling;
              if (h !== null) {
                h.return = i.return,
                  F = h;
                break e
              }
              F = i.return
            }
        }
        var p = e.current;
        for (F = p; F !== null;) {
          s = F;
          var g = s.child;
          if (s.subtreeFlags & 2064 && g !== null)
            g.return = s,
              F = g;
          else
            e: for (s = p; F !== null;) {
              if (l = F,
                l.flags & 2048)
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      el(9, l)
                  }
                } catch (S) {
                  we(l, l.return, S)
                }
              if (l === s) {
                F = null;
                break e
              }
              var E = l.sibling;
              if (E !== null) {
                E.return = l.return,
                  F = E;
                break e
              }
              F = l.return
            }
        }
        if (J = o,
          Kn(),
          Qt && typeof Qt.onPostCommitFiberRoot == "function")
          try {
            Qt.onPostCommitFiberRoot(Qs, e)
          } catch { }
        r = !0
      }
      return r
    } finally {
      ne = n,
        gt.transition = t
    }
  }
  return !1
}
function Fd(e, t, n) {
  t = io(n, t),
    t = Ph(e, t, 1),
    e = jn(e, t, 1),
    t = Ue(),
    e !== null && (vi(e, 1, t),
      Ye(e, t))
}
function we(e, t, n) {
  if (e.tag === 3)
    Fd(e, e, n);
  else
    for (; t !== null;) {
      if (t.tag === 3) {
        Fd(t, e, n);
        break
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ln === null || !Ln.has(r))) {
          e = io(n, e),
            e = Th(t, e, 1),
            t = jn(t, e, 1),
            e = Ue(),
            t !== null && (vi(t, 1, e),
              Ye(t, e));
          break
        }
      }
      t = t.return
    }
}
function c0(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    t = Ue(),
    e.pingedLanes |= e.suspendedLanes & n,
    Pe === e && (Re & n) === n && (be === 4 || be === 3 && (Re & 130023424) === Re && 500 > xe() - rc ? ar(e, 0) : nc |= n),
    Ye(e, t)
}
function Kh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ni,
    Ni <<= 1,
    !(Ni & 130023424) && (Ni = 4194304)) : t = 1);
  var n = Ue();
  e = un(e, t),
    e !== null && (vi(e, t, n),
      Ye(e, n))
}
function d0(e) {
  var t = e.memoizedState
    , n = 0;
  t !== null && (n = t.retryLane),
    Kh(e, n)
}
function f0(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode
        , o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(_(314))
  }
  r !== null && r.delete(t),
    Kh(e, n)
}
var Gh;
Gh = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ke.current)
      Qe = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128))
        return Qe = !1,
          Jy(e, t, n);
      Qe = !!(e.flags & 131072)
    }
  else
    Qe = !1,
      fe && t.flags & 1048576 && Zp(t, Ss, t.index);
  switch (t.lanes = 0,
  t.tag) {
    case 2:
      var r = t.type;
      rs(e, t),
        e = t.pendingProps;
      var o = to(t, Fe.current);
      $r(t, n),
        o = Xu(null, t, r, e, o, n);
      var i = qu();
      return t.flags |= 1,
        typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
          t.memoizedState = null,
          t.updateQueue = null,
          Ge(r) ? (i = !0,
            xs(t)) : i = !1,
          t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
          Hu(t),
          o.updater = Js,
          t.stateNode = o,
          o._reactInternals = t,
          Ma(t, r, e, n),
          t = Fa(null, t, r, !0, i, n)) : (t.tag = 0,
            fe && i && Iu(t),
            ze(null, t, o, n),
            t = t.child),
        t;
    case 16:
      r = t.elementType;
      e: {
        switch (rs(e, t),
        e = t.pendingProps,
        o = r._init,
        r = o(r._payload),
        t.type = r,
        o = t.tag = h0(r),
        e = bt(r, e),
        o) {
          case 0:
            t = La(null, t, r, e, n);
            break e;
          case 1:
            t = Td(null, t, r, e, n);
            break e;
          case 11:
            t = kd(null, t, r, e, n);
            break e;
          case 14:
            t = Pd(null, t, r, bt(r.type, e), n);
            break e
        }
        throw Error(_(306, r, ""))
      }
      return t;
    case 0:
      return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : bt(r, o),
        La(e, t, r, o, n);
    case 1:
      return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : bt(r, o),
        Td(e, t, r, o, n);
    case 3:
      e: {
        if (Nh(t),
          e === null)
          throw Error(_(387));
        r = t.pendingProps,
          i = t.memoizedState,
          o = i.element,
          oh(e, t),
          ks(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element,
          i.isDehydrated)
          if (i = {
            element: r,
            isDehydrated: !1,
            cache: s.cache,
            pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
            transitions: s.transitions
          },
            t.updateQueue.baseState = i,
            t.memoizedState = i,
            t.flags & 256) {
            o = io(Error(_(423)), t),
              t = Rd(e, t, r, n, o);
            break e
          } else if (r !== o) {
            o = io(Error(_(424)), t),
              t = Rd(e, t, r, n, o);
            break e
          } else
            for (ot = Mn(t.stateNode.containerInfo.firstChild),
              it = t,
              fe = !0,
              Rt = null,
              n = nh(t, null, r, n),
              t.child = n; n;)
              n.flags = n.flags & -3 | 4096,
                n = n.sibling;
        else {
          if (no(),
            r === o) {
            t = cn(e, t, n);
            break e
          }
          ze(e, t, r, n)
        }
        t = t.child
      }
      return t;
    case 5:
      return ih(t),
        e === null && Na(t),
        r = t.type,
        o = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        s = o.children,
        Pa(r, o) ? s = null : i !== null && Pa(r, i) && (t.flags |= 32),
        _h(e, t),
        ze(e, t, s, n),
        t.child;
    case 6:
      return e === null && Na(t),
        null;
    case 13:
      return Ah(e, t, n);
    case 4:
      return Qu(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = ro(t, null, r, n) : ze(e, t, r, n),
        t.child;
    case 11:
      return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : bt(r, o),
        kd(e, t, r, o, n);
    case 7:
      return ze(e, t, t.pendingProps, n),
        t.child;
    case 8:
      return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
      return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
      e: {
        if (r = t.type._context,
          o = t.pendingProps,
          i = t.memoizedProps,
          s = o.value,
          se(Cs, r._currentValue),
          r._currentValue = s,
          i !== null)
          if (Nt(i.value, s)) {
            if (i.children === o.children && !Ke.current) {
              t = cn(e, t, n);
              break e
            }
          } else
            for (i = t.child,
              i !== null && (i.return = t); i !== null;) {
              var l = i.dependencies;
              if (l !== null) {
                s = i.child;
                for (var a = l.firstContext; a !== null;) {
                  if (a.context === r) {
                    if (i.tag === 1) {
                      a = sn(-1, n & -n),
                        a.tag = 2;
                      var u = i.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var d = u.pending;
                        d === null ? a.next = a : (a.next = d.next,
                          d.next = a),
                          u.pending = a
                      }
                    }
                    i.lanes |= n,
                      a = i.alternate,
                      a !== null && (a.lanes |= n),
                      Aa(i.return, n, t),
                      l.lanes |= n;
                    break
                  }
                  a = a.next
                }
              } else if (i.tag === 10)
                s = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (s = i.return,
                  s === null)
                  throw Error(_(341));
                s.lanes |= n,
                  l = s.alternate,
                  l !== null && (l.lanes |= n),
                  Aa(s, n, t),
                  s = i.sibling
              } else
                s = i.child;
              if (s !== null)
                s.return = i;
              else
                for (s = i; s !== null;) {
                  if (s === t) {
                    s = null;
                    break
                  }
                  if (i = s.sibling,
                    i !== null) {
                    i.return = s.return,
                      s = i;
                    break
                  }
                  s = s.return
                }
              i = s
            }
        ze(e, t, o.children, n),
          t = t.child
      }
      return t;
    case 9:
      return o = t.type,
        r = t.pendingProps.children,
        $r(t, n),
        o = vt(o),
        r = r(o),
        t.flags |= 1,
        ze(e, t, r, n),
        t.child;
    case 14:
      return r = t.type,
        o = bt(r, t.pendingProps),
        o = bt(r.type, o),
        Pd(e, t, r, o, n);
    case 15:
      return Rh(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : bt(r, o),
        rs(e, t),
        t.tag = 1,
        Ge(r) ? (e = !0,
          xs(t)) : e = !1,
        $r(t, n),
        kh(t, r, o),
        Ma(t, r, o, n),
        Fa(null, t, r, !0, e, n);
    case 19:
      return Dh(e, t, n);
    case 22:
      return Oh(e, t, n)
  }
  throw Error(_(156, t.tag))
}
  ;
function Yh(e, t) {
  return Sp(e, t)
}
function p0(e, t, n, r) {
  this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function mt(e, t, n, r) {
  return new p0(e, t, n, r)
}
function lc(e) {
  return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function h0(e) {
  if (typeof e == "function")
    return lc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof,
      e === Pu)
      return 11;
    if (e === Tu)
      return 14
  }
  return 2
}
function In(e, t) {
  var n = e.alternate;
  return n === null ? (n = mt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
      n.type = e.type,
      n.flags = 0,
      n.subtreeFlags = 0,
      n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function ss(e, t, n, r, o, i) {
  var s = 2;
  if (r = e,
    typeof e == "function")
    lc(e) && (s = 1);
  else if (typeof e == "string")
    s = 5;
  else
    e: switch (e) {
      case kr:
        return ur(n.children, o, i, t);
      case ku:
        s = 8,
          o |= 8;
        break;
      case oa:
        return e = mt(12, n, t, o | 2),
          e.elementType = oa,
          e.lanes = i,
          e;
      case ia:
        return e = mt(13, n, t, o),
          e.elementType = ia,
          e.lanes = i,
          e;
      case sa:
        return e = mt(19, n, t, o),
          e.elementType = sa,
          e.lanes = i,
          e;
      case ip:
        return nl(n, o, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case rp:
              s = 10;
              break e;
            case op:
              s = 9;
              break e;
            case Pu:
              s = 11;
              break e;
            case Tu:
              s = 14;
              break e;
            case wn:
              s = 16,
                r = null;
              break e
          }
        throw Error(_(130, e == null ? e : typeof e, ""))
    }
  return t = mt(s, n, t, o),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function ur(e, t, n, r) {
  return e = mt(7, e, r, t),
    e.lanes = n,
    e
}
function nl(e, t, n, r) {
  return e = mt(22, e, r, t),
    e.elementType = ip,
    e.lanes = n,
    e.stateNode = {
      isHidden: !1
    },
    e
}
function Kl(e, t, n) {
  return e = mt(6, e, null, t),
    e.lanes = n,
    e
}
function Gl(e, t, n) {
  return t = mt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    },
    t
}
function m0(e, t, n, r, o) {
  this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Rl(0),
    this.expirationTimes = Rl(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Rl(0),
    this.identifierPrefix = r,
    this.onRecoverableError = o,
    this.mutableSourceEagerHydrationData = null
}
function ac(e, t, n, r, o, i, s, l, a) {
  return e = new m0(e, t, n, l, a),
    t === 1 ? (t = 1,
      i === !0 && (t |= 8)) : t = 0,
    i = mt(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null
    },
    Hu(i),
    e
}
function g0(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: br,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n
  }
}
function Xh(e) {
  if (!e)
    return $n;
  e = e._reactInternals;
  e: {
    if (yr(e) !== e || e.tag !== 1)
      throw Error(_(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ge(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e
          }
      }
      t = t.return
    } while (t !== null);
    throw Error(_(171))
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ge(n))
      return Xp(e, n, t)
  }
  return t
}
function qh(e, t, n, r, o, i, s, l, a) {
  return e = ac(n, r, !0, e, o, i, s, l, a),
    e.context = Xh(null),
    n = e.current,
    r = Ue(),
    o = Fn(n),
    i = sn(r, o),
    i.callback = t ?? null,
    jn(n, i, o),
    e.current.lanes = o,
    vi(e, o, r),
    Ye(e, r),
    e
}
function rl(e, t, n, r) {
  var o = t.current
    , i = Ue()
    , s = Fn(o);
  return n = Xh(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = sn(i, s),
    t.payload = {
      element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = jn(o, t, s),
    e !== null && (_t(e, o, s, i),
      es(e, o, s)),
    s
}
function Ds(e) {
  if (e = e.current,
    !e.child)
    return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode
  }
}
function Id(e, t) {
  if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t
  }
}
function uc(e, t) {
  Id(e, t),
    (e = e.alternate) && Id(e, t)
}
function v0() {
  return null
}
var Zh = typeof reportError == "function" ? reportError : function (e) {
  console.error(e)
}
  ;
function cc(e) {
  this._internalRoot = e
}
ol.prototype.render = cc.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null)
    throw Error(_(409));
  rl(e, t, null, null)
}
  ;
ol.prototype.unmount = cc.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    hr(function () {
      rl(null, e, null, null)
    }),
      t[an] = null
  }
}
  ;
function ol(e) {
  this._internalRoot = e
}
ol.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Op();
    e = {
      blockedOn: null,
      target: e,
      priority: t
    };
    for (var n = 0; n < En.length && t !== 0 && t < En[n].priority; n++)
      ;
    En.splice(n, 0, e),
      n === 0 && Np(e)
  }
}
  ;
function dc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function il(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function zd() { }
function y0(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var u = Ds(s);
        i.call(u)
      }
    }
    var s = qh(t, r, e, 0, null, !1, !1, "", zd);
    return e._reactRootContainer = s,
      e[an] = s.current,
      Jo(e.nodeType === 8 ? e.parentNode : e),
      hr(),
      s
  }
  for (; o = e.lastChild;)
    e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = Ds(a);
      l.call(u)
    }
  }
  var a = ac(e, 0, !1, null, null, !1, !1, "", zd);
  return e._reactRootContainer = a,
    e[an] = a.current,
    Jo(e.nodeType === 8 ? e.parentNode : e),
    hr(function () {
      rl(t, a, n, r)
    }),
    a
}
function sl(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var s = i;
    if (typeof o == "function") {
      var l = o;
      o = function () {
        var a = Ds(s);
        l.call(a)
      }
    }
    rl(t, s, e, o)
  } else
    s = y0(n, t, e, o, r);
  return Ds(s)
}
Tp = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Do(t.pendingLanes);
        n !== 0 && (_u(t, n | 1),
          Ye(t, xe()),
          !(J & 6) && (so = xe() + 500,
            Kn()))
      }
      break;
    case 13:
      hr(function () {
        var r = un(e, 1);
        if (r !== null) {
          var o = Ue();
          _t(r, e, 1, o)
        }
      }),
        uc(e, 1)
  }
}
  ;
Nu = function (e) {
  if (e.tag === 13) {
    var t = un(e, 134217728);
    if (t !== null) {
      var n = Ue();
      _t(t, e, 134217728, n)
    }
    uc(e, 134217728)
  }
}
  ;
Rp = function (e) {
  if (e.tag === 13) {
    var t = Fn(e)
      , n = un(e, t);
    if (n !== null) {
      var r = Ue();
      _t(n, e, t, r)
    }
    uc(e, t)
  }
}
  ;
Op = function () {
  return ne
}
  ;
_p = function (e, t) {
  var n = ne;
  try {
    return ne = e,
      t()
  } finally {
    ne = n
  }
}
  ;
ga = function (e, t, n) {
  switch (t) {
    case "input":
      if (ua(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
        for (n = e; n.parentNode;)
          n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
          t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = Xs(r);
            if (!o)
              throw Error(_(90));
            lp(r),
              ua(r, o)
          }
        }
      }
      break;
    case "textarea":
      up(e, n);
      break;
    case "select":
      t = n.value,
        t != null && Lr(e, !!n.multiple, t, !1)
  }
}
  ;
gp = oc;
vp = hr;
var w0 = {
  usingClientEntryPoint: !1,
  Events: [wi, Or, Xs, hp, mp, oc]
}
  , Ro = {
    findFiberByHostInstance: tr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
  }
  , x0 = {
    bundleType: Ro.bundleType,
    version: Ro.version,
    rendererPackageName: Ro.rendererPackageName,
    rendererConfig: Ro.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: pn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return e = xp(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: Ro.findFiberByHostInstance || v0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Bi.isDisabled && Bi.supportsFiber)
    try {
      Qs = Bi.inject(x0),
        Qt = Bi
    } catch { }
}
at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = w0;
at.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!dc(t))
    throw Error(_(200));
  return g0(e, t, null, n)
}
  ;
at.createRoot = function (e, t) {
  if (!dc(e))
    throw Error(_(299));
  var n = !1
    , r = ""
    , o = Zh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    t = ac(e, 1, !1, null, null, n, !1, r, o),
    e[an] = t.current,
    Jo(e.nodeType === 8 ? e.parentNode : e),
    new cc(t)
}
  ;
at.findDOMNode = function (e) {
  if (e == null)
    return null;
  if (e.nodeType === 1)
    return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","),
      Error(_(268, e)));
  return e = xp(t),
    e = e === null ? null : e.stateNode,
    e
}
  ;
at.flushSync = function (e) {
  return hr(e)
}
  ;
at.hydrate = function (e, t, n) {
  if (!il(t))
    throw Error(_(200));
  return sl(null, e, t, !0, n)
}
  ;
at.hydrateRoot = function (e, t, n) {
  if (!dc(e))
    throw Error(_(405));
  var r = n != null && n.hydratedSources || null
    , o = !1
    , i = ""
    , s = Zh;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = qh(t, null, e, 1, n ?? null, o, !1, i, s),
    e[an] = t.current,
    Jo(e),
    r)
    for (e = 0; e < r.length; e++)
      n = r[e],
        o = n._getVersion,
        o = o(n._source),
        t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
  return new ol(t)
}
  ;
at.render = function (e, t, n) {
  if (!il(t))
    throw Error(_(200));
  return sl(null, e, t, !1, n)
}
  ;
at.unmountComponentAtNode = function (e) {
  if (!il(e))
    throw Error(_(40));
  return e._reactRootContainer ? (hr(function () {
    sl(null, null, e, !1, function () {
      e._reactRootContainer = null,
        e[an] = null
    })
  }),
    !0) : !1
}
  ;
at.unstable_batchedUpdates = oc;
at.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!il(n))
    throw Error(_(200));
  if (e == null || e._reactInternals === void 0)
    throw Error(_(38));
  return sl(e, t, n, !1, r)
}
  ;
at.version = "18.3.1-next-f1338f8080-20240426";
function Jh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jh)
    } catch (e) {
      console.error(e)
    }
}
Jh(),
  Jf.exports = at;
var Ei = Jf.exports;
const em = vu(Ei);
var tm, $d = Ei;
tm = $d.createRoot,
  $d.hydrateRoot;
const E0 = 1
  , S0 = 1e6;
let Yl = 0;
function C0() {
  return Yl = (Yl + 1) % Number.MAX_SAFE_INTEGER,
    Yl.toString()
}
const Xl = new Map
  , Ud = e => {
    if (Xl.has(e))
      return;
    const t = setTimeout(() => {
      Xl.delete(e),
        Vo({
          type: "REMOVE_TOAST",
          toastId: e
        })
    }
      , S0);
    Xl.set(e, t)
  }
  , b0 = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return {
          ...e,
          toasts: [t.toast, ...e.toasts].slice(0, E0)
        };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map(n => n.id === t.toast.id ? {
            ...n,
            ...t.toast
          } : n)
        };
      case "DISMISS_TOAST":
        {
          const { toastId: n } = t;
          return n ? Ud(n) : e.toasts.forEach(r => {
            Ud(r.id)
          }
          ),
          {
            ...e,
            toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
              ...r,
              open: !1
            } : r)
          }
        }
      case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
          ...e,
          toasts: []
        } : {
          ...e,
          toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
  }
  , ls = [];
let as = {
  toasts: []
};
function Vo(e) {
  as = b0(as, e),
    ls.forEach(t => {
      t(as)
    }
    )
}
function k0({ ...e }) {
  const t = C0()
    , n = o => Vo({
      type: "UPDATE_TOAST",
      toast: {
        ...o,
        id: t
      }
    })
    , r = () => Vo({
      type: "DISMISS_TOAST",
      toastId: t
    });
  return Vo({
    type: "ADD_TOAST",
    toast: {
      ...e,
      id: t,
      open: !0,
      onOpenChange: o => {
        o || r()
      }
    }
  }),
  {
    id: t,
    dismiss: r,
    update: n
  }
}
function fc() {
  const [e, t] = w.useState(as);
  return w.useEffect(() => (ls.push(t),
    () => {
      const n = ls.indexOf(t);
      n > -1 && ls.splice(n, 1)
    }
  ), [e]),
  {
    ...e,
    toast: k0,
    dismiss: n => Vo({
      type: "DISMISS_TOAST",
      toastId: n
    })
  }
}
function Ce(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (o) {
    if (e == null || e(o),
      n === !1 || !o.defaultPrevented)
      return t == null ? void 0 : t(o)
  }
}
function P0(e, t) {
  typeof e == "function" ? e(t) : e != null && (e.current = t)
}
function nm(...e) {
  return t => e.forEach(n => P0(n, t))
}
function At(...e) {
  return w.useCallback(nm(...e), e)
}
function T0(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s)
      , a = n.length;
    n = [...n, s];
    function u(f) {
      const { scope: c, children: v, ...y } = f
        , m = (c == null ? void 0 : c[e][a]) || l
        , x = w.useMemo(() => y, Object.values(y));
      return C.jsx(m.Provider, {
        value: x,
        children: v
      })
    }
    function d(f, c) {
      const v = (c == null ? void 0 : c[e][a]) || l
        , y = w.useContext(v);
      if (y)
        return y;
      if (s !== void 0)
        return s;
      throw new Error(`\`${f}\` must be used within \`${i}\``)
    }
    return u.displayName = i + "Provider",
      [u, d]
  }
  const o = () => {
    const i = n.map(s => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({
        [`__scope${e}`]: {
          ...l,
          [e]: a
        }
      }), [l, a])
    }
  }
    ;
  return o.scopeName = e,
    [r, R0(o, ...t)]
}
function R0(...e) {
  const t = e[0];
  if (e.length === 1)
    return t;
  const n = () => {
    const r = e.map(o => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const f = a(i)[`__scope${u}`];
        return {
          ...l,
          ...f
        }
      }
        , {});
      return w.useMemo(() => ({
        [`__scope${t.scopeName}`]: s
      }), [s])
    }
  }
    ;
  return n.scopeName = t.scopeName,
    n
}
var ai = w.forwardRef((e, t) => {
  const { children: n, ...r } = e
    , o = w.Children.toArray(n)
    , i = o.find(O0);
  if (i) {
    const s = i.props.children
      , l = o.map(a => a === i ? w.Children.count(s) > 1 ? w.Children.only(null) : w.isValidElement(s) ? s.props.children : null : a);
    return C.jsx(Ya, {
      ...r,
      ref: t,
      children: w.isValidElement(s) ? w.cloneElement(s, void 0, l) : null
    })
  }
  return C.jsx(Ya, {
    ...r,
    ref: t,
    children: n
  })
}
);
ai.displayName = "Slot";
var Ya = w.forwardRef((e, t) => {
  const { children: n, ...r } = e;
  if (w.isValidElement(n)) {
    const o = N0(n);
    return w.cloneElement(n, {
      ..._0(r, n.props),
      ref: t ? nm(t, o) : o
    })
  }
  return w.Children.count(n) > 1 ? w.Children.only(null) : null
}
);
Ya.displayName = "SlotClone";
var rm = ({ children: e }) => C.jsx(C.Fragment, {
  children: e
});
function O0(e) {
  return w.isValidElement(e) && e.type === rm
}
function _0(e, t) {
  const n = {
    ...t
  };
  for (const r in t) {
    const o = e[r]
      , i = t[r];
    /^on[A-Z]/.test(r) ? o && i ? n[r] = (...l) => {
      i(...l),
        o(...l)
    }
      : o && (n[r] = o) : r === "style" ? n[r] = {
        ...o,
        ...i
      } : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "))
  }
  return {
    ...e,
    ...n
  }
}
function N0(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
    , n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning" in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function A0(e) {
  const t = e + "CollectionProvider"
    , [n, r] = T0(t)
    , [o, i] = n(t, {
      collectionRef: {
        current: null
      },
      itemMap: new Map
    })
    , s = v => {
      const { scope: y, children: m } = v
        , x = A.useRef(null)
        , h = A.useRef(new Map).current;
      return C.jsx(o, {
        scope: y,
        itemMap: h,
        collectionRef: x,
        children: m
      })
    }
    ;
  s.displayName = t;
  const l = e + "CollectionSlot"
    , a = A.forwardRef((v, y) => {
      const { scope: m, children: x } = v
        , h = i(l, m)
        , p = At(y, h.collectionRef);
      return C.jsx(ai, {
        ref: p,
        children: x
      })
    }
    );
  a.displayName = l;
  const u = e + "CollectionItemSlot"
    , d = "data-radix-collection-item"
    , f = A.forwardRef((v, y) => {
      const { scope: m, children: x, ...h } = v
        , p = A.useRef(null)
        , g = At(y, p)
        , E = i(u, m);
      return A.useEffect(() => (E.itemMap.set(p, {
        ref: p,
        ...h
      }),
        () => void E.itemMap.delete(p))),
        C.jsx(ai, {
          [d]: "",
          ref: g,
          children: x
        })
    }
    );
  f.displayName = u;
  function c(v) {
    const y = i(e + "CollectionConsumer", v);
    return A.useCallback(() => {
      const x = y.collectionRef.current;
      if (!x)
        return [];
      const h = Array.from(x.querySelectorAll(`[${d}]`));
      return Array.from(y.itemMap.values()).sort((E, S) => h.indexOf(E.ref.current) - h.indexOf(S.ref.current))
    }
      , [y.collectionRef, y.itemMap])
  }
  return [{
    Provider: s,
    Slot: a,
    ItemSlot: f
  }, c, r]
}
function om(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s)
      , a = n.length;
    n = [...n, s];
    const u = f => {
      var h;
      const { scope: c, children: v, ...y } = f
        , m = ((h = c == null ? void 0 : c[e]) == null ? void 0 : h[a]) || l
        , x = w.useMemo(() => y, Object.values(y));
      return C.jsx(m.Provider, {
        value: x,
        children: v
      })
    }
      ;
    u.displayName = i + "Provider";
    function d(f, c) {
      var m;
      const v = ((m = c == null ? void 0 : c[e]) == null ? void 0 : m[a]) || l
        , y = w.useContext(v);
      if (y)
        return y;
      if (s !== void 0)
        return s;
      throw new Error(`\`${f}\` must be used within \`${i}\``)
    }
    return [u, d]
  }
  const o = () => {
    const i = n.map(s => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({
        [`__scope${e}`]: {
          ...l,
          [e]: a
        }
      }), [l, a])
    }
  }
    ;
  return o.scopeName = e,
    [r, D0(o, ...t)]
}
function D0(...e) {
  const t = e[0];
  if (e.length === 1)
    return t;
  const n = () => {
    const r = e.map(o => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const f = a(i)[`__scope${u}`];
        return {
          ...l,
          ...f
        }
      }
        , {});
      return w.useMemo(() => ({
        [`__scope${t.scopeName}`]: s
      }), [s])
    }
  }
    ;
  return n.scopeName = t.scopeName,
    n
}
var M0 = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "span", "svg", "ul"]
  , qe = M0.reduce((e, t) => {
    const n = w.forwardRef((r, o) => {
      const { asChild: i, ...s } = r
        , l = i ? ai : t;
      return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        C.jsx(l, {
          ...s,
          ref: o
        })
    }
    );
    return n.displayName = `Primitive.${t}`,
    {
      ...e,
      [t]: n
    }
  }
    , {});
function im(e, t) {
  e && Ei.flushSync(() => e.dispatchEvent(t))
}
function Gt(e) {
  const t = w.useRef(e);
  return w.useEffect(() => {
    t.current = e
  }
  ),
    w.useMemo(() => (...n) => {
      var r;
      return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
      , [])
}
function j0(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Gt(e);
  w.useEffect(() => {
    const r = o => {
      o.key === "Escape" && n(o)
    }
      ;
    return t.addEventListener("keydown", r, {
      capture: !0
    }),
      () => t.removeEventListener("keydown", r, {
        capture: !0
      })
  }
    , [n, t])
}
var L0 = "DismissableLayer", Xa = "dismissableLayer.update", F0 = "dismissableLayer.pointerDownOutside", I0 = "dismissableLayer.focusOutside", Bd, sm = w.createContext({
  layers: new Set,
  layersWithOutsidePointerEventsDisabled: new Set,
  branches: new Set
}), pc = w.forwardRef((e, t) => {
  const { disableOutsidePointerEvents: n = !1, onEscapeKeyDown: r, onPointerDownOutside: o, onFocusOutside: i, onInteractOutside: s, onDismiss: l, ...a } = e
    , u = w.useContext(sm)
    , [d, f] = w.useState(null)
    , c = (d == null ? void 0 : d.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
    , [, v] = w.useState({})
    , y = At(t, P => f(P))
    , m = Array.from(u.layers)
    , [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
    , h = m.indexOf(x)
    , p = d ? m.indexOf(d) : -1
    , g = u.layersWithOutsidePointerEventsDisabled.size > 0
    , E = p >= h
    , S = $0(P => {
      const T = P.target
        , j = [...u.branches].some(D => D.contains(T));
      !E || j || (o == null || o(P),
        s == null || s(P),
        P.defaultPrevented || l == null || l())
    }
      , c)
    , k = U0(P => {
      const T = P.target;
      [...u.branches].some(D => D.contains(T)) || (i == null || i(P),
        s == null || s(P),
        P.defaultPrevented || l == null || l())
    }
      , c);
  return j0(P => {
    p === u.layers.size - 1 && (r == null || r(P),
      !P.defaultPrevented && l && (P.preventDefault(),
        l()))
  }
    , c),
    w.useEffect(() => {
      if (d)
        return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Bd = c.body.style.pointerEvents,
          c.body.style.pointerEvents = "none"),
          u.layersWithOutsidePointerEventsDisabled.add(d)),
          u.layers.add(d),
          Wd(),
          () => {
            n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (c.body.style.pointerEvents = Bd)
          }
    }
      , [d, c, n, u]),
    w.useEffect(() => () => {
      d && (u.layers.delete(d),
        u.layersWithOutsidePointerEventsDisabled.delete(d),
        Wd())
    }
      , [d, u]),
    w.useEffect(() => {
      const P = () => v({});
      return document.addEventListener(Xa, P),
        () => document.removeEventListener(Xa, P)
    }
      , []),
    C.jsx(qe.div, {
      ...a,
      ref: y,
      style: {
        pointerEvents: g ? E ? "auto" : "none" : void 0,
        ...e.style
      },
      onFocusCapture: Ce(e.onFocusCapture, k.onFocusCapture),
      onBlurCapture: Ce(e.onBlurCapture, k.onBlurCapture),
      onPointerDownCapture: Ce(e.onPointerDownCapture, S.onPointerDownCapture)
    })
}
);
pc.displayName = L0;
var z0 = "DismissableLayerBranch"
  , lm = w.forwardRef((e, t) => {
    const n = w.useContext(sm)
      , r = w.useRef(null)
      , o = At(t, r);
    return w.useEffect(() => {
      const i = r.current;
      if (i)
        return n.branches.add(i),
          () => {
            n.branches.delete(i)
          }
    }
      , [n.branches]),
      C.jsx(qe.div, {
        ...e,
        ref: o
      })
  }
  );
lm.displayName = z0;
function $0(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Gt(e)
    , r = w.useRef(!1)
    , o = w.useRef(() => { }
    );
  return w.useEffect(() => {
    const i = l => {
      if (l.target && !r.current) {
        let a = function () {
          am(F0, n, u, {
            discrete: !0
          })
        };
        const u = {
          originalEvent: l
        };
        l.pointerType === "touch" ? (t.removeEventListener("click", o.current),
          o.current = a,
          t.addEventListener("click", o.current, {
            once: !0
          })) : a()
      } else
        t.removeEventListener("click", o.current);
      r.current = !1
    }
      , s = window.setTimeout(() => {
        t.addEventListener("pointerdown", i)
      }
        , 0);
    return () => {
      window.clearTimeout(s),
        t.removeEventListener("pointerdown", i),
        t.removeEventListener("click", o.current)
    }
  }
    , [t, n]),
  {
    onPointerDownCapture: () => r.current = !0
  }
}
function U0(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Gt(e)
    , r = w.useRef(!1);
  return w.useEffect(() => {
    const o = i => {
      i.target && !r.current && am(I0, n, {
        originalEvent: i
      }, {
        discrete: !1
      })
    }
      ;
    return t.addEventListener("focusin", o),
      () => t.removeEventListener("focusin", o)
  }
    , [t, n]),
  {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  }
}
function Wd() {
  const e = new CustomEvent(Xa);
  document.dispatchEvent(e)
}
function am(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target
    , i = new CustomEvent(e, {
      bubbles: !1,
      cancelable: !0,
      detail: n
    });
  t && o.addEventListener(e, t, {
    once: !0
  }),
    r ? im(o, i) : o.dispatchEvent(i)
}
var B0 = pc
  , W0 = lm
  , mr = globalThis != null && globalThis.document ? w.useLayoutEffect : () => { }
  , V0 = "Portal"
  , um = w.forwardRef((e, t) => {
    var l;
    const { container: n, ...r } = e
      , [o, i] = w.useState(!1);
    mr(() => i(!0), []);
    const s = n || o && ((l = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : l.body);
    return s ? em.createPortal(C.jsx(qe.div, {
      ...r,
      ref: t
    }), s) : null
  }
  );
um.displayName = V0;
function H0(e, t) {
  return w.useReducer((n, r) => t[n][r] ?? n, e)
}
var hc = e => {
  const { present: t, children: n } = e
    , r = Q0(t)
    , o = typeof n == "function" ? n({
      present: r.isPresent
    }) : w.Children.only(n)
    , i = At(r.ref, K0(o));
  return typeof n == "function" || r.isPresent ? w.cloneElement(o, {
    ref: i
  }) : null
}
  ;
hc.displayName = "Presence";
function Q0(e) {
  const [t, n] = w.useState()
    , r = w.useRef({})
    , o = w.useRef(e)
    , i = w.useRef("none")
    , s = e ? "mounted" : "unmounted"
    , [l, a] = H0(s, {
      mounted: {
        UNMOUNT: "unmounted",
        ANIMATION_OUT: "unmountSuspended"
      },
      unmountSuspended: {
        MOUNT: "mounted",
        ANIMATION_END: "unmounted"
      },
      unmounted: {
        MOUNT: "mounted"
      }
    });
  return w.useEffect(() => {
    const u = Wi(r.current);
    i.current = l === "mounted" ? u : "none"
  }
    , [l]),
    mr(() => {
      const u = r.current
        , d = o.current;
      if (d !== e) {
        const c = i.current
          , v = Wi(u);
        e ? a("MOUNT") : v === "none" || (u == null ? void 0 : u.display) === "none" ? a("UNMOUNT") : a(d && c !== v ? "ANIMATION_OUT" : "UNMOUNT"),
          o.current = e
      }
    }
      , [e, a]),
    mr(() => {
      if (t) {
        let u;
        const d = t.ownerDocument.defaultView ?? window
          , f = v => {
            const m = Wi(r.current).includes(v.animationName);
            if (v.target === t && m && (a("ANIMATION_END"),
              !o.current)) {
              const x = t.style.animationFillMode;
              t.style.animationFillMode = "forwards",
                u = d.setTimeout(() => {
                  t.style.animationFillMode === "forwards" && (t.style.animationFillMode = x)
                }
                )
            }
          }
          , c = v => {
            v.target === t && (i.current = Wi(r.current))
          }
          ;
        return t.addEventListener("animationstart", c),
          t.addEventListener("animationcancel", f),
          t.addEventListener("animationend", f),
          () => {
            d.clearTimeout(u),
              t.removeEventListener("animationstart", c),
              t.removeEventListener("animationcancel", f),
              t.removeEventListener("animationend", f)
          }
      } else
        a("ANIMATION_END")
    }
      , [t, a]),
  {
    isPresent: ["mounted", "unmountSuspended"].includes(l),
    ref: w.useCallback(u => {
      u && (r.current = getComputedStyle(u)),
        n(u)
    }
      , [])
  }
}
function Wi(e) {
  return (e == null ? void 0 : e.animationName) || "none"
}
function K0(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
    , n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning" in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function G0({ prop: e, defaultProp: t, onChange: n = () => { }
}) {
  const [r, o] = Y0({
    defaultProp: t,
    onChange: n
  })
    , i = e !== void 0
    , s = i ? e : r
    , l = Gt(n)
    , a = w.useCallback(u => {
      if (i) {
        const f = typeof u == "function" ? u(e) : u;
        f !== e && l(f)
      } else
        o(u)
    }
      , [i, e, o, l]);
  return [s, a]
}
function Y0({ defaultProp: e, onChange: t }) {
  const n = w.useState(e)
    , [r] = n
    , o = w.useRef(r)
    , i = Gt(t);
  return w.useEffect(() => {
    o.current !== r && (i(r),
      o.current = r)
  }
    , [r, o, i]),
    n
}
var X0 = "VisuallyHidden"
  , ll = w.forwardRef((e, t) => C.jsx(qe.span, {
    ...e,
    ref: t,
    style: {
      position: "absolute",
      border: 0,
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: "hidden",
      clip: "rect(0, 0, 0, 0)",
      whiteSpace: "nowrap",
      wordWrap: "normal",
      ...e.style
    }
  }));
ll.displayName = X0;
var q0 = ll
  , mc = "ToastProvider"
  , [gc, Z0, J0] = A0("Toast")
  , [cm, TC] = om("Toast", [J0])
  , [ew, al] = cm(mc)
  , dm = e => {
    const { __scopeToast: t, label: n = "Notification", duration: r = 5e3, swipeDirection: o = "right", swipeThreshold: i = 50, children: s } = e
      , [l, a] = w.useState(null)
      , [u, d] = w.useState(0)
      , f = w.useRef(!1)
      , c = w.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${mc}\`. Expected non-empty \`string\`.`),
      C.jsx(gc.Provider, {
        scope: t,
        children: C.jsx(ew, {
          scope: t,
          label: n,
          duration: r,
          swipeDirection: o,
          swipeThreshold: i,
          toastCount: u,
          viewport: l,
          onViewportChange: a,
          onToastAdd: w.useCallback(() => d(v => v + 1), []),
          onToastRemove: w.useCallback(() => d(v => v - 1), []),
          isFocusedToastEscapeKeyDownRef: f,
          isClosePausedRef: c,
          children: s
        })
      })
  }
  ;
dm.displayName = mc;
var fm = "ToastViewport"
  , tw = ["F8"]
  , qa = "toast.viewportPause"
  , Za = "toast.viewportResume"
  , pm = w.forwardRef((e, t) => {
    const { __scopeToast: n, hotkey: r = tw, label: o = "Notifications ({hotkey})", ...i } = e
      , s = al(fm, n)
      , l = Z0(n)
      , a = w.useRef(null)
      , u = w.useRef(null)
      , d = w.useRef(null)
      , f = w.useRef(null)
      , c = At(t, f, s.onViewportChange)
      , v = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , y = s.toastCount > 0;
    w.useEffect(() => {
      const x = h => {
        var g;
        r.length !== 0 && r.every(E => h[E] || h.code === E) && ((g = f.current) == null || g.focus())
      }
        ;
      return document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
    }
      , [r]),
      w.useEffect(() => {
        const x = a.current
          , h = f.current;
        if (y && x && h) {
          const p = () => {
            if (!s.isClosePausedRef.current) {
              const k = new CustomEvent(qa);
              h.dispatchEvent(k),
                s.isClosePausedRef.current = !0
            }
          }
            , g = () => {
              if (s.isClosePausedRef.current) {
                const k = new CustomEvent(Za);
                h.dispatchEvent(k),
                  s.isClosePausedRef.current = !1
              }
            }
            , E = k => {
              !x.contains(k.relatedTarget) && g()
            }
            , S = () => {
              x.contains(document.activeElement) || g()
            }
            ;
          return x.addEventListener("focusin", p),
            x.addEventListener("focusout", E),
            x.addEventListener("pointermove", p),
            x.addEventListener("pointerleave", S),
            window.addEventListener("blur", p),
            window.addEventListener("focus", g),
            () => {
              x.removeEventListener("focusin", p),
                x.removeEventListener("focusout", E),
                x.removeEventListener("pointermove", p),
                x.removeEventListener("pointerleave", S),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", g)
            }
        }
      }
        , [y, s.isClosePausedRef]);
    const m = w.useCallback(({ tabbingDirection: x }) => {
      const p = l().map(g => {
        const E = g.ref.current
          , S = [E, ...hw(E)];
        return x === "forwards" ? S : S.reverse()
      }
      );
      return (x === "forwards" ? p.reverse() : p).flat()
    }
      , [l]);
    return w.useEffect(() => {
      const x = f.current;
      if (x) {
        const h = p => {
          var S, k, P;
          const g = p.altKey || p.ctrlKey || p.metaKey;
          if (p.key === "Tab" && !g) {
            const T = document.activeElement
              , j = p.shiftKey;
            if (p.target === x && j) {
              (S = u.current) == null || S.focus();
              return
            }
            const I = m({
              tabbingDirection: j ? "backwards" : "forwards"
            })
              , Q = I.findIndex(N => N === T);
            ql(I.slice(Q + 1)) ? p.preventDefault() : j ? (k = u.current) == null || k.focus() : (P = d.current) == null || P.focus()
          }
        }
          ;
        return x.addEventListener("keydown", h),
          () => x.removeEventListener("keydown", h)
      }
    }
      , [l, m]),
      C.jsxs(W0, {
        ref: a,
        role: "region",
        "aria-label": o.replace("{hotkey}", v),
        tabIndex: -1,
        style: {
          pointerEvents: y ? void 0 : "none"
        },
        children: [y && C.jsx(Ja, {
          ref: u,
          onFocusFromOutsideViewport: () => {
            const x = m({
              tabbingDirection: "forwards"
            });
            ql(x)
          }
        }), C.jsx(gc.Slot, {
          scope: n,
          children: C.jsx(qe.ol, {
            tabIndex: -1,
            ...i,
            ref: c
          })
        }), y && C.jsx(Ja, {
          ref: d,
          onFocusFromOutsideViewport: () => {
            const x = m({
              tabbingDirection: "backwards"
            });
            ql(x)
          }
        })]
      })
  }
  );
pm.displayName = fm;
var hm = "ToastFocusProxy"
  , Ja = w.forwardRef((e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...o } = e
      , i = al(hm, n);
    return C.jsx(ll, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...o,
      ref: t,
      style: {
        position: "fixed"
      },
      onFocus: s => {
        var u;
        const l = s.relatedTarget;
        !((u = i.viewport) != null && u.contains(l)) && r()
      }
    })
  }
  );
Ja.displayName = hm;
var ul = "Toast"
  , nw = "toast.swipeStart"
  , rw = "toast.swipeMove"
  , ow = "toast.swipeCancel"
  , iw = "toast.swipeEnd"
  , mm = w.forwardRef((e, t) => {
    const { forceMount: n, open: r, defaultOpen: o, onOpenChange: i, ...s } = e
      , [l = !0, a] = G0({
        prop: r,
        defaultProp: o,
        onChange: i
      });
    return C.jsx(hc, {
      present: n || l,
      children: C.jsx(aw, {
        open: l,
        ...s,
        ref: t,
        onClose: () => a(!1),
        onPause: Gt(e.onPause),
        onResume: Gt(e.onResume),
        onSwipeStart: Ce(e.onSwipeStart, u => {
          u.currentTarget.setAttribute("data-swipe", "start")
        }
        ),
        onSwipeMove: Ce(e.onSwipeMove, u => {
          const { x: d, y: f } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "move"),
            u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`),
            u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`)
        }
        ),
        onSwipeCancel: Ce(e.onSwipeCancel, u => {
          u.currentTarget.setAttribute("data-swipe", "cancel"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
        }
        ),
        onSwipeEnd: Ce(e.onSwipeEnd, u => {
          const { x: d, y: f } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "end"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`),
            u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`),
            a(!1)
        }
        )
      })
    })
  }
  );
mm.displayName = ul;
var [sw, lw] = cm(ul, {
  onClose() { }
})
  , aw = w.forwardRef((e, t) => {
    const { __scopeToast: n, type: r = "foreground", duration: o, open: i, onClose: s, onEscapeKeyDown: l, onPause: a, onResume: u, onSwipeStart: d, onSwipeMove: f, onSwipeCancel: c, onSwipeEnd: v, ...y } = e
      , m = al(ul, n)
      , [x, h] = w.useState(null)
      , p = At(t, N => h(N))
      , g = w.useRef(null)
      , E = w.useRef(null)
      , S = o || m.duration
      , k = w.useRef(0)
      , P = w.useRef(S)
      , T = w.useRef(0)
      , { onToastAdd: j, onToastRemove: D } = m
      , B = Gt(() => {
        var W;
        (x == null ? void 0 : x.contains(document.activeElement)) && ((W = m.viewport) == null || W.focus()),
          s()
      }
      )
      , I = w.useCallback(N => {
        !N || N === 1 / 0 || (window.clearTimeout(T.current),
          k.current = new Date().getTime(),
          T.current = window.setTimeout(B, N))
      }
        , [B]);
    w.useEffect(() => {
      const N = m.viewport;
      if (N) {
        const W = () => {
          I(P.current),
            u == null || u()
        }
          , V = () => {
            const G = new Date().getTime() - k.current;
            P.current = P.current - G,
              window.clearTimeout(T.current),
              a == null || a()
          }
          ;
        return N.addEventListener(qa, V),
          N.addEventListener(Za, W),
          () => {
            N.removeEventListener(qa, V),
              N.removeEventListener(Za, W)
          }
      }
    }
      , [m.viewport, S, a, u, I]),
      w.useEffect(() => {
        i && !m.isClosePausedRef.current && I(S)
      }
        , [i, S, m.isClosePausedRef, I]),
      w.useEffect(() => (j(),
        () => D()), [j, D]);
    const Q = w.useMemo(() => x ? Sm(x) : null, [x]);
    return m.viewport ? C.jsxs(C.Fragment, {
      children: [Q && C.jsx(uw, {
        __scopeToast: n,
        role: "status",
        "aria-live": r === "foreground" ? "assertive" : "polite",
        "aria-atomic": !0,
        children: Q
      }), C.jsx(sw, {
        scope: n,
        onClose: B,
        children: Ei.createPortal(C.jsx(gc.ItemSlot, {
          scope: n,
          children: C.jsx(B0, {
            asChild: !0,
            onEscapeKeyDown: Ce(l, () => {
              m.isFocusedToastEscapeKeyDownRef.current || B(),
                m.isFocusedToastEscapeKeyDownRef.current = !1
            }
            ),
            children: C.jsx(qe.li, {
              role: "status",
              "aria-live": "off",
              "aria-atomic": !0,
              tabIndex: 0,
              "data-state": i ? "open" : "closed",
              "data-swipe-direction": m.swipeDirection,
              ...y,
              ref: p,
              style: {
                userSelect: "none",
                touchAction: "none",
                ...e.style
              },
              onKeyDown: Ce(e.onKeyDown, N => {
                N.key === "Escape" && (l == null || l(N.nativeEvent),
                  N.nativeEvent.defaultPrevented || (m.isFocusedToastEscapeKeyDownRef.current = !0,
                    B()))
              }
              ),
              onPointerDown: Ce(e.onPointerDown, N => {
                N.button === 0 && (g.current = {
                  x: N.clientX,
                  y: N.clientY
                })
              }
              ),
              onPointerMove: Ce(e.onPointerMove, N => {
                if (!g.current)
                  return;
                const W = N.clientX - g.current.x
                  , V = N.clientY - g.current.y
                  , G = !!E.current
                  , b = ["left", "right"].includes(m.swipeDirection)
                  , O = ["left", "up"].includes(m.swipeDirection) ? Math.min : Math.max
                  , z = b ? O(0, W) : 0
                  , L = b ? 0 : O(0, V)
                  , $ = N.pointerType === "touch" ? 10 : 2
                  , X = {
                    x: z,
                    y: L
                  }
                  , ee = {
                    originalEvent: N,
                    delta: X
                  };
                G ? (E.current = X,
                  Vi(rw, f, ee, {
                    discrete: !1
                  })) : Vd(X, m.swipeDirection, $) ? (E.current = X,
                    Vi(nw, d, ee, {
                      discrete: !1
                    }),
                    N.target.setPointerCapture(N.pointerId)) : (Math.abs(W) > $ || Math.abs(V) > $) && (g.current = null)
              }
              ),
              onPointerUp: Ce(e.onPointerUp, N => {
                const W = E.current
                  , V = N.target;
                if (V.hasPointerCapture(N.pointerId) && V.releasePointerCapture(N.pointerId),
                  E.current = null,
                  g.current = null,
                  W) {
                  const G = N.currentTarget
                    , b = {
                      originalEvent: N,
                      delta: W
                    };
                  Vd(W, m.swipeDirection, m.swipeThreshold) ? Vi(iw, v, b, {
                    discrete: !0
                  }) : Vi(ow, c, b, {
                    discrete: !0
                  }),
                    G.addEventListener("click", O => O.preventDefault(), {
                      once: !0
                    })
                }
              }
              )
            })
          })
        }), m.viewport)
      })]
    }) : null
  }
  )
  , uw = e => {
    const { __scopeToast: t, children: n, ...r } = e
      , o = al(ul, t)
      , [i, s] = w.useState(!1)
      , [l, a] = w.useState(!1);
    return fw(() => s(!0)),
      w.useEffect(() => {
        const u = window.setTimeout(() => a(!0), 1e3);
        return () => window.clearTimeout(u)
      }
        , []),
      l ? null : C.jsx(um, {
        asChild: !0,
        children: C.jsx(ll, {
          ...r,
          children: i && C.jsxs(C.Fragment, {
            children: [o.label, " ", n]
          })
        })
      })
  }
  , cw = "ToastTitle"
  , gm = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return C.jsx(qe.div, {
      ...r,
      ref: t
    })
  }
  );
gm.displayName = cw;
var dw = "ToastDescription"
  , vm = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return C.jsx(qe.div, {
      ...r,
      ref: t
    })
  }
  );
vm.displayName = dw;
var ym = "ToastAction"
  , wm = w.forwardRef((e, t) => {
    const { altText: n, ...r } = e;
    return n.trim() ? C.jsx(Em, {
      altText: n,
      asChild: !0,
      children: C.jsx(vc, {
        ...r,
        ref: t
      })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${ym}\`. Expected non-empty \`string\`.`),
      null)
  }
  );
wm.displayName = ym;
var xm = "ToastClose"
  , vc = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e
      , o = lw(xm, n);
    return C.jsx(Em, {
      asChild: !0,
      children: C.jsx(qe.button, {
        type: "button",
        ...r,
        ref: t,
        onClick: Ce(e.onClick, o.onClose)
      })
    })
  }
  );
vc.displayName = xm;
var Em = w.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...o } = e;
  return C.jsx(qe.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": r || void 0,
    ...o,
    ref: t
  })
}
);
function Sm(e) {
  const t = [];
  return Array.from(e.childNodes).forEach(r => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
      pw(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none"
        , i = r.dataset.radixToastAnnounceExclude === "";
      if (!o)
        if (i) {
          const s = r.dataset.radixToastAnnounceAlt;
          s && t.push(s)
        } else
          t.push(...Sm(r))
    }
  }
  ),
    t
}
function Vi(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget
    , i = new CustomEvent(e, {
      bubbles: !0,
      cancelable: !0,
      detail: n
    });
  t && o.addEventListener(e, t, {
    once: !0
  }),
    r ? im(o, i) : o.dispatchEvent(i)
}
var Vd = (e, t, n = 0) => {
  const r = Math.abs(e.x)
    , o = Math.abs(e.y)
    , i = r > o;
  return t === "left" || t === "right" ? i && r > n : !i && o > n
}
  ;
function fw(e = () => { }
) {
  const t = Gt(e);
  mr(() => {
    let n = 0
      , r = 0;
    return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)),
      () => {
        window.cancelAnimationFrame(n),
          window.cancelAnimationFrame(r)
      }
  }
    , [t])
}
function pw(e) {
  return e.nodeType === e.ELEMENT_NODE
}
function hw(e) {
  const t = []
    , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: r => {
        const o = r.tagName === "INPUT" && r.type === "hidden";
        return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
      }
    });
  for (; n.nextNode();)
    t.push(n.currentNode);
  return t
}
function ql(e) {
  const t = document.activeElement;
  return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var mw = dm
  , Cm = pm
  , bm = mm
  , km = gm
  , Pm = vm
  , Tm = wm
  , Rm = vc;
function Om(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number")
    r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = Om(e[t])) && (r && (r += " "),
          r += n)
    } else
      for (n in e)
        e[n] && (r && (r += " "),
          r += n);
  return r
}
function _m() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = Om(e)) && (r && (r += " "),
      r += t);
  return r
}
const Hd = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Qd = _m
  , Nm = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
      return Qd(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const { variants: o, defaultVariants: i } = t
      , s = Object.keys(o).map(u => {
        const d = n == null ? void 0 : n[u]
          , f = i == null ? void 0 : i[u];
        if (d === null)
          return null;
        const c = Hd(d) || Hd(f);
        return o[u][c]
      }
      )
      , l = n && Object.entries(n).reduce((u, d) => {
        let [f, c] = d;
        return c === void 0 || (u[f] = c),
          u
      }
        , {})
      , a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, d) => {
        let { class: f, className: c, ...v } = d;
        return Object.entries(v).every(y => {
          let [m, x] = y;
          return Array.isArray(x) ? x.includes({
            ...i,
            ...l
          }[m]) : {
            ...i,
            ...l
          }[m] === x
        }
        ) ? [...u, f, c] : u
      }
        , []);
    return Qd(e, s, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
  }
  ;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gw = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , Am = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var vw = {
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
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yw = w.forwardRef(({ color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, className: o = "", children: i, iconNode: s, ...l }, a) => w.createElement("svg", {
  ref: a,
  ...vw,
  width: t,
  height: t,
  stroke: e,
  strokeWidth: r ? Number(n) * 24 / Number(t) : n,
  className: Am("lucide", o),
  ...l
}, [...s.map(([u, d]) => w.createElement(u, d)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = (e, t) => {
  const n = w.forwardRef(({ className: r, ...o }, i) => w.createElement(yw, {
    ref: i,
    iconNode: t,
    className: Am(`lucide-${gw(e)}`, r),
    ...o
  }));
  return n.displayName = `${e}`,
    n
}
  ;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ww = po("Check", [["path", {
  d: "M20 6 9 17l-5-5",
  key: "1gmf2c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xw = po("Download", [["path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
  key: "ih7n3h"
}], ["polyline", {
  points: "7 10 12 15 17 10",
  key: "2ggqvy"
}], ["line", {
  x1: "12",
  x2: "12",
  y1: "15",
  y2: "3",
  key: "1vk2je"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ew = po("Loader", [["path", {
  d: "M12 2v4",
  key: "3427ic"
}], ["path", {
  d: "m16.2 7.8 2.9-2.9",
  key: "r700ao"
}], ["path", {
  d: "M18 12h4",
  key: "wj9ykh"
}], ["path", {
  d: "m16.2 16.2 2.9 2.9",
  key: "1bxg5t"
}], ["path", {
  d: "M12 18v4",
  key: "jadmvz"
}], ["path", {
  d: "m4.9 19.1 2.9-2.9",
  key: "bwix9q"
}], ["path", {
  d: "M2 12h4",
  key: "j09sii"
}], ["path", {
  d: "m4.9 4.9 2.9 2.9",
  key: "giyufr"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sw = po("Trash", [["path", {
  d: "M3 6h18",
  key: "d0wm0j"
}], ["path", {
  d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
  key: "4alrt4"
}], ["path", {
  d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
  key: "v07s0e"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cw = po("Upload", [["path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
  key: "ih7n3h"
}], ["polyline", {
  points: "17 8 12 3 7 8",
  key: "t8dd8p"
}], ["line", {
  x1: "12",
  x2: "12",
  y1: "3",
  y2: "15",
  key: "widbto"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dm = po("X", [["path", {
  d: "M18 6 6 18",
  key: "1bl5f8"
}], ["path", {
  d: "m6 6 12 12",
  key: "d8bk6v"
}]])
  , yc = "-"
  , bw = e => {
    const t = Pw(e)
      , { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: s => {
        const l = s.split(yc);
        return l[0] === "" && l.length !== 1 && l.shift(),
          Mm(l, t) || kw(s)
      }
      ,
      getConflictingClassGroupIds: (s, l) => {
        const a = n[s] || [];
        return l && r[s] ? [...a, ...r[s]] : a
      }
    }
  }
  , Mm = (e, t) => {
    var s;
    if (e.length === 0)
      return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , o = r ? Mm(e.slice(1), r) : void 0;
    if (o)
      return o;
    if (t.validators.length === 0)
      return;
    const i = e.join(yc);
    return (s = t.validators.find(({ validator: l }) => l(i))) == null ? void 0 : s.classGroupId
  }
  , Kd = /^\[(.+)\]$/
  , kw = e => {
    if (Kd.test(e)) {
      const t = Kd.exec(e)[1]
        , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (n)
        return "arbitrary.." + n
    }
  }
  , Pw = e => {
    const { theme: t, prefix: n } = e
      , r = {
        nextPart: new Map,
        validators: []
      };
    return Rw(Object.entries(e.classGroups), n).forEach(([i, s]) => {
      eu(s, r, i, t)
    }
    ),
      r
  }
  , eu = (e, t, n, r) => {
    e.forEach(o => {
      if (typeof o == "string") {
        const i = o === "" ? t : Gd(t, o);
        i.classGroupId = n;
        return
      }
      if (typeof o == "function") {
        if (Tw(o)) {
          eu(o(r), t, n, r);
          return
        }
        t.validators.push({
          validator: o,
          classGroupId: n
        });
        return
      }
      Object.entries(o).forEach(([i, s]) => {
        eu(s, Gd(t, i), n, r)
      }
      )
    }
    )
  }
  , Gd = (e, t) => {
    let n = e;
    return t.split(yc).forEach(r => {
      n.nextPart.has(r) || n.nextPart.set(r, {
        nextPart: new Map,
        validators: []
      }),
        n = n.nextPart.get(r)
    }
    ),
      n
  }
  , Tw = e => e.isThemeGetter
  , Rw = (e, t) => t ? e.map(([n, r]) => {
    const o = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([s, l]) => [t + s, l])) : i);
    return [n, o]
  }
  ) : e
  , Ow = e => {
    if (e < 1)
      return {
        get: () => { }
        ,
        set: () => { }
      };
    let t = 0
      , n = new Map
      , r = new Map;
    const o = (i, s) => {
      n.set(i, s),
        t++,
        t > e && (t = 0,
          r = n,
          n = new Map)
    }
      ;
    return {
      get(i) {
        let s = n.get(i);
        if (s !== void 0)
          return s;
        if ((s = r.get(i)) !== void 0)
          return o(i, s),
            s
      },
      set(i, s) {
        n.has(i) ? n.set(i, s) : o(i, s)
      }
    }
  }
  , jm = "!"
  , _w = e => {
    const { separator: t, experimentalParseClassName: n } = e
      , r = t.length === 1
      , o = t[0]
      , i = t.length
      , s = l => {
        const a = [];
        let u = 0, d = 0, f;
        for (let x = 0; x < l.length; x++) {
          let h = l[x];
          if (u === 0) {
            if (h === o && (r || l.slice(x, x + i) === t)) {
              a.push(l.slice(d, x)),
                d = x + i;
              continue
            }
            if (h === "/") {
              f = x;
              continue
            }
          }
          h === "[" ? u++ : h === "]" && u--
        }
        const c = a.length === 0 ? l : l.substring(d)
          , v = c.startsWith(jm)
          , y = v ? c.substring(1) : c
          , m = f && f > d ? f - d : void 0;
        return {
          modifiers: a,
          hasImportantModifier: v,
          baseClassName: y,
          maybePostfixModifierPosition: m
        }
      }
      ;
    return n ? l => n({
      className: l,
      parseClassName: s
    }) : s
  }
  , Nw = e => {
    if (e.length <= 1)
      return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
      r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
      t.push(...n.sort()),
      t
  }
  , Aw = e => ({
    cache: Ow(e.cacheSize),
    parseClassName: _w(e),
    ...bw(e)
  })
  , Dw = /\s+/
  , Mw = (e, t) => {
    const { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: o } = t
      , i = []
      , s = e.trim().split(Dw);
    let l = "";
    for (let a = s.length - 1; a >= 0; a -= 1) {
      const u = s[a]
        , { modifiers: d, hasImportantModifier: f, baseClassName: c, maybePostfixModifierPosition: v } = n(u);
      let y = !!v
        , m = r(y ? c.substring(0, v) : c);
      if (!m) {
        if (!y) {
          l = u + (l.length > 0 ? " " + l : l);
          continue
        }
        if (m = r(c),
          !m) {
          l = u + (l.length > 0 ? " " + l : l);
          continue
        }
        y = !1
      }
      const x = Nw(d).join(":")
        , h = f ? x + jm : x
        , p = h + m;
      if (i.includes(p))
        continue;
      i.push(p);
      const g = o(m, y);
      for (let E = 0; E < g.length; ++E) {
        const S = g[E];
        i.push(h + S)
      }
      l = u + (l.length > 0 ? " " + l : l)
    }
    return l
  }
  ;
function jw() {
  let e = 0, t, n, r = "";
  for (; e < arguments.length;)
    (t = arguments[e++]) && (n = Lm(t)) && (r && (r += " "),
      r += n);
  return r
}
const Lm = e => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Lm(e[r])) && (n && (n += " "),
      n += t);
  return n
}
  ;
function Lw(e, ...t) {
  let n, r, o, i = s;
  function s(a) {
    const u = t.reduce((d, f) => f(d), e());
    return n = Aw(u),
      r = n.cache.get,
      o = n.cache.set,
      i = l,
      l(a)
  }
  function l(a) {
    const u = r(a);
    if (u)
      return u;
    const d = Mw(a, n);
    return o(a, d),
      d
  }
  return function () {
    return i(jw.apply(null, arguments))
  }
}
const le = e => {
  const t = n => n[e] || [];
  return t.isThemeGetter = !0,
    t
}
  , Fm = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , Fw = /^\d+\/\d+$/
  , Iw = new Set(["px", "full", "screen"])
  , zw = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , $w = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , Uw = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , Bw = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , Ww = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , Jt = e => Br(e) || Iw.has(e) || Fw.test(e)
  , gn = e => ho(e, "length", qw)
  , Br = e => !!e && !Number.isNaN(Number(e))
  , Zl = e => ho(e, "number", Br)
  , Oo = e => !!e && Number.isInteger(Number(e))
  , Vw = e => e.endsWith("%") && Br(e.slice(0, -1))
  , K = e => Fm.test(e)
  , vn = e => zw.test(e)
  , Hw = new Set(["length", "size", "percentage"])
  , Qw = e => ho(e, Hw, Im)
  , Kw = e => ho(e, "position", Im)
  , Gw = new Set(["image", "url"])
  , Yw = e => ho(e, Gw, Jw)
  , Xw = e => ho(e, "", Zw)
  , _o = () => !0
  , ho = (e, t, n) => {
    const r = Fm.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
  }
  , qw = e => $w.test(e) && !Uw.test(e)
  , Im = () => !1
  , Zw = e => Bw.test(e)
  , Jw = e => Ww.test(e)
  , e1 = () => {
    const e = le("colors")
      , t = le("spacing")
      , n = le("blur")
      , r = le("brightness")
      , o = le("borderColor")
      , i = le("borderRadius")
      , s = le("borderSpacing")
      , l = le("borderWidth")
      , a = le("contrast")
      , u = le("grayscale")
      , d = le("hueRotate")
      , f = le("invert")
      , c = le("gap")
      , v = le("gradientColorStops")
      , y = le("gradientColorStopPositions")
      , m = le("inset")
      , x = le("margin")
      , h = le("opacity")
      , p = le("padding")
      , g = le("saturate")
      , E = le("scale")
      , S = le("sepia")
      , k = le("skew")
      , P = le("space")
      , T = le("translate")
      , j = () => ["auto", "contain", "none"]
      , D = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , B = () => ["auto", K, t]
      , I = () => [K, t]
      , Q = () => ["", Jt, gn]
      , N = () => ["auto", Br, K]
      , W = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , V = () => ["solid", "dashed", "dotted", "double", "none"]
      , G = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , b = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , O = () => ["", "0", K]
      , z = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , L = () => [Br, K];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [_o],
        spacing: [Jt, gn],
        blur: ["none", "", vn, K],
        brightness: L(),
        borderColor: [e],
        borderRadius: ["none", "", "full", vn, K],
        borderSpacing: I(),
        borderWidth: Q(),
        contrast: L(),
        grayscale: O(),
        hueRotate: L(),
        invert: O(),
        gap: I(),
        gradientColorStops: [e],
        gradientColorStopPositions: [Vw, gn],
        inset: B(),
        margin: B(),
        opacity: L(),
        padding: I(),
        saturate: L(),
        scale: L(),
        sepia: O(),
        skew: L(),
        space: I(),
        translate: I()
      },
      classGroups: {
        aspect: [{
          aspect: ["auto", "square", "video", K]
        }],
        container: ["container"],
        columns: [{
          columns: [vn]
        }],
        "break-after": [{
          "break-after": z()
        }],
        "break-before": [{
          "break-before": z()
        }],
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        box: [{
          box: ["border", "content"]
        }],
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        "object-position": [{
          object: [...W(), K]
        }],
        overflow: [{
          overflow: D()
        }],
        "overflow-x": [{
          "overflow-x": D()
        }],
        "overflow-y": [{
          "overflow-y": D()
        }],
        overscroll: [{
          overscroll: j()
        }],
        "overscroll-x": [{
          "overscroll-x": j()
        }],
        "overscroll-y": [{
          "overscroll-y": j()
        }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{
          inset: [m]
        }],
        "inset-x": [{
          "inset-x": [m]
        }],
        "inset-y": [{
          "inset-y": [m]
        }],
        start: [{
          start: [m]
        }],
        end: [{
          end: [m]
        }],
        top: [{
          top: [m]
        }],
        right: [{
          right: [m]
        }],
        bottom: [{
          bottom: [m]
        }],
        left: [{
          left: [m]
        }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{
          z: ["auto", Oo, K]
        }],
        basis: [{
          basis: B()
        }],
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        "flex-wrap": [{
          flex: ["wrap", "wrap-reverse", "nowrap"]
        }],
        flex: [{
          flex: ["1", "auto", "initial", "none", K]
        }],
        grow: [{
          grow: O()
        }],
        shrink: [{
          shrink: O()
        }],
        order: [{
          order: ["first", "last", "none", Oo, K]
        }],
        "grid-cols": [{
          "grid-cols": [_o]
        }],
        "col-start-end": [{
          col: ["auto", {
            span: ["full", Oo, K]
          }, K]
        }],
        "col-start": [{
          "col-start": N()
        }],
        "col-end": [{
          "col-end": N()
        }],
        "grid-rows": [{
          "grid-rows": [_o]
        }],
        "row-start-end": [{
          row: ["auto", {
            span: [Oo, K]
          }, K]
        }],
        "row-start": [{
          "row-start": N()
        }],
        "row-end": [{
          "row-end": N()
        }],
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        "auto-cols": [{
          "auto-cols": ["auto", "min", "max", "fr", K]
        }],
        "auto-rows": [{
          "auto-rows": ["auto", "min", "max", "fr", K]
        }],
        gap: [{
          gap: [c]
        }],
        "gap-x": [{
          "gap-x": [c]
        }],
        "gap-y": [{
          "gap-y": [c]
        }],
        "justify-content": [{
          justify: ["normal", ...b()]
        }],
        "justify-items": [{
          "justify-items": ["start", "end", "center", "stretch"]
        }],
        "justify-self": [{
          "justify-self": ["auto", "start", "end", "center", "stretch"]
        }],
        "align-content": [{
          content: ["normal", ...b(), "baseline"]
        }],
        "align-items": [{
          items: ["start", "end", "center", "baseline", "stretch"]
        }],
        "align-self": [{
          self: ["auto", "start", "end", "center", "stretch", "baseline"]
        }],
        "place-content": [{
          "place-content": [...b(), "baseline"]
        }],
        "place-items": [{
          "place-items": ["start", "end", "center", "baseline", "stretch"]
        }],
        "place-self": [{
          "place-self": ["auto", "start", "end", "center", "stretch"]
        }],
        p: [{
          p: [p]
        }],
        px: [{
          px: [p]
        }],
        py: [{
          py: [p]
        }],
        ps: [{
          ps: [p]
        }],
        pe: [{
          pe: [p]
        }],
        pt: [{
          pt: [p]
        }],
        pr: [{
          pr: [p]
        }],
        pb: [{
          pb: [p]
        }],
        pl: [{
          pl: [p]
        }],
        m: [{
          m: [x]
        }],
        mx: [{
          mx: [x]
        }],
        my: [{
          my: [x]
        }],
        ms: [{
          ms: [x]
        }],
        me: [{
          me: [x]
        }],
        mt: [{
          mt: [x]
        }],
        mr: [{
          mr: [x]
        }],
        mb: [{
          mb: [x]
        }],
        ml: [{
          ml: [x]
        }],
        "space-x": [{
          "space-x": [P]
        }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{
          "space-y": [P]
        }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{
          w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", K, t]
        }],
        "min-w": [{
          "min-w": [K, t, "min", "max", "fit"]
        }],
        "max-w": [{
          "max-w": [K, t, "none", "full", "min", "max", "fit", "prose", {
            screen: [vn]
          }, vn]
        }],
        h: [{
          h: [K, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
        }],
        "min-h": [{
          "min-h": [K, t, "min", "max", "fit", "svh", "lvh", "dvh"]
        }],
        "max-h": [{
          "max-h": [K, t, "min", "max", "fit", "svh", "lvh", "dvh"]
        }],
        size: [{
          size: [K, t, "auto", "min", "max", "fit"]
        }],
        "font-size": [{
          text: ["base", vn, gn]
        }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{
          font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Zl]
        }],
        "font-family": [{
          font: [_o]
        }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
        tracking: [{
          tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", K]
        }],
        "line-clamp": [{
          "line-clamp": ["none", Br, Zl]
        }],
        leading: [{
          leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Jt, K]
        }],
        "list-image": [{
          "list-image": ["none", K]
        }],
        "list-style-type": [{
          list: ["none", "disc", "decimal", K]
        }],
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        "placeholder-color": [{
          placeholder: [e]
        }],
        "placeholder-opacity": [{
          "placeholder-opacity": [h]
        }],
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        "text-color": [{
          text: [e]
        }],
        "text-opacity": [{
          "text-opacity": [h]
        }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{
          decoration: [...V(), "wavy"]
        }],
        "text-decoration-thickness": [{
          decoration: ["auto", "from-font", Jt, gn]
        }],
        "underline-offset": [{
          "underline-offset": ["auto", Jt, K]
        }],
        "text-decoration-color": [{
          decoration: [e]
        }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        indent: [{
          indent: I()
        }],
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", K]
        }],
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        content: [{
          content: ["none", K]
        }],
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        "bg-opacity": [{
          "bg-opacity": [h]
        }],
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        "bg-position": [{
          bg: [...W(), Kw]
        }],
        "bg-repeat": [{
          bg: ["no-repeat", {
            repeat: ["", "x", "y", "round", "space"]
          }]
        }],
        "bg-size": [{
          bg: ["auto", "cover", "contain", Qw]
        }],
        "bg-image": [{
          bg: ["none", {
            "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Yw]
        }],
        "bg-color": [{
          bg: [e]
        }],
        "gradient-from-pos": [{
          from: [y]
        }],
        "gradient-via-pos": [{
          via: [y]
        }],
        "gradient-to-pos": [{
          to: [y]
        }],
        "gradient-from": [{
          from: [v]
        }],
        "gradient-via": [{
          via: [v]
        }],
        "gradient-to": [{
          to: [v]
        }],
        rounded: [{
          rounded: [i]
        }],
        "rounded-s": [{
          "rounded-s": [i]
        }],
        "rounded-e": [{
          "rounded-e": [i]
        }],
        "rounded-t": [{
          "rounded-t": [i]
        }],
        "rounded-r": [{
          "rounded-r": [i]
        }],
        "rounded-b": [{
          "rounded-b": [i]
        }],
        "rounded-l": [{
          "rounded-l": [i]
        }],
        "rounded-ss": [{
          "rounded-ss": [i]
        }],
        "rounded-se": [{
          "rounded-se": [i]
        }],
        "rounded-ee": [{
          "rounded-ee": [i]
        }],
        "rounded-es": [{
          "rounded-es": [i]
        }],
        "rounded-tl": [{
          "rounded-tl": [i]
        }],
        "rounded-tr": [{
          "rounded-tr": [i]
        }],
        "rounded-br": [{
          "rounded-br": [i]
        }],
        "rounded-bl": [{
          "rounded-bl": [i]
        }],
        "border-w": [{
          border: [l]
        }],
        "border-w-x": [{
          "border-x": [l]
        }],
        "border-w-y": [{
          "border-y": [l]
        }],
        "border-w-s": [{
          "border-s": [l]
        }],
        "border-w-e": [{
          "border-e": [l]
        }],
        "border-w-t": [{
          "border-t": [l]
        }],
        "border-w-r": [{
          "border-r": [l]
        }],
        "border-w-b": [{
          "border-b": [l]
        }],
        "border-w-l": [{
          "border-l": [l]
        }],
        "border-opacity": [{
          "border-opacity": [h]
        }],
        "border-style": [{
          border: [...V(), "hidden"]
        }],
        "divide-x": [{
          "divide-x": [l]
        }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{
          "divide-y": [l]
        }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{
          "divide-opacity": [h]
        }],
        "divide-style": [{
          divide: V()
        }],
        "border-color": [{
          border: [o]
        }],
        "border-color-x": [{
          "border-x": [o]
        }],
        "border-color-y": [{
          "border-y": [o]
        }],
        "border-color-s": [{
          "border-s": [o]
        }],
        "border-color-e": [{
          "border-e": [o]
        }],
        "border-color-t": [{
          "border-t": [o]
        }],
        "border-color-r": [{
          "border-r": [o]
        }],
        "border-color-b": [{
          "border-b": [o]
        }],
        "border-color-l": [{
          "border-l": [o]
        }],
        "divide-color": [{
          divide: [o]
        }],
        "outline-style": [{
          outline: ["", ...V()]
        }],
        "outline-offset": [{
          "outline-offset": [Jt, K]
        }],
        "outline-w": [{
          outline: [Jt, gn]
        }],
        "outline-color": [{
          outline: [e]
        }],
        "ring-w": [{
          ring: Q()
        }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{
          ring: [e]
        }],
        "ring-opacity": [{
          "ring-opacity": [h]
        }],
        "ring-offset-w": [{
          "ring-offset": [Jt, gn]
        }],
        "ring-offset-color": [{
          "ring-offset": [e]
        }],
        shadow: [{
          shadow: ["", "inner", "none", vn, Xw]
        }],
        "shadow-color": [{
          shadow: [_o]
        }],
        opacity: [{
          opacity: [h]
        }],
        "mix-blend": [{
          "mix-blend": [...G(), "plus-lighter", "plus-darker"]
        }],
        "bg-blend": [{
          "bg-blend": G()
        }],
        filter: [{
          filter: ["", "none"]
        }],
        blur: [{
          blur: [n]
        }],
        brightness: [{
          brightness: [r]
        }],
        contrast: [{
          contrast: [a]
        }],
        "drop-shadow": [{
          "drop-shadow": ["", "none", vn, K]
        }],
        grayscale: [{
          grayscale: [u]
        }],
        "hue-rotate": [{
          "hue-rotate": [d]
        }],
        invert: [{
          invert: [f]
        }],
        saturate: [{
          saturate: [g]
        }],
        sepia: [{
          sepia: [S]
        }],
        "backdrop-filter": [{
          "backdrop-filter": ["", "none"]
        }],
        "backdrop-blur": [{
          "backdrop-blur": [n]
        }],
        "backdrop-brightness": [{
          "backdrop-brightness": [r]
        }],
        "backdrop-contrast": [{
          "backdrop-contrast": [a]
        }],
        "backdrop-grayscale": [{
          "backdrop-grayscale": [u]
        }],
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [d]
        }],
        "backdrop-invert": [{
          "backdrop-invert": [f]
        }],
        "backdrop-opacity": [{
          "backdrop-opacity": [h]
        }],
        "backdrop-saturate": [{
          "backdrop-saturate": [g]
        }],
        "backdrop-sepia": [{
          "backdrop-sepia": [S]
        }],
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        "border-spacing": [{
          "border-spacing": [s]
        }],
        "border-spacing-x": [{
          "border-spacing-x": [s]
        }],
        "border-spacing-y": [{
          "border-spacing-y": [s]
        }],
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        caption: [{
          caption: ["top", "bottom"]
        }],
        transition: [{
          transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", K]
        }],
        duration: [{
          duration: L()
        }],
        ease: [{
          ease: ["linear", "in", "out", "in-out", K]
        }],
        delay: [{
          delay: L()
        }],
        animate: [{
          animate: ["none", "spin", "ping", "pulse", "bounce", K]
        }],
        transform: [{
          transform: ["", "gpu", "none"]
        }],
        scale: [{
          scale: [E]
        }],
        "scale-x": [{
          "scale-x": [E]
        }],
        "scale-y": [{
          "scale-y": [E]
        }],
        rotate: [{
          rotate: [Oo, K]
        }],
        "translate-x": [{
          "translate-x": [T]
        }],
        "translate-y": [{
          "translate-y": [T]
        }],
        "skew-x": [{
          "skew-x": [k]
        }],
        "skew-y": [{
          "skew-y": [k]
        }],
        "transform-origin": [{
          origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", K]
        }],
        accent: [{
          accent: ["auto", e]
        }],
        appearance: [{
          appearance: ["none", "auto"]
        }],
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", K]
        }],
        "caret-color": [{
          caret: [e]
        }],
        "pointer-events": [{
          "pointer-events": ["none", "auto"]
        }],
        resize: [{
          resize: ["none", "y", "x", ""]
        }],
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        "scroll-m": [{
          "scroll-m": I()
        }],
        "scroll-mx": [{
          "scroll-mx": I()
        }],
        "scroll-my": [{
          "scroll-my": I()
        }],
        "scroll-ms": [{
          "scroll-ms": I()
        }],
        "scroll-me": [{
          "scroll-me": I()
        }],
        "scroll-mt": [{
          "scroll-mt": I()
        }],
        "scroll-mr": [{
          "scroll-mr": I()
        }],
        "scroll-mb": [{
          "scroll-mb": I()
        }],
        "scroll-ml": [{
          "scroll-ml": I()
        }],
        "scroll-p": [{
          "scroll-p": I()
        }],
        "scroll-px": [{
          "scroll-px": I()
        }],
        "scroll-py": [{
          "scroll-py": I()
        }],
        "scroll-ps": [{
          "scroll-ps": I()
        }],
        "scroll-pe": [{
          "scroll-pe": I()
        }],
        "scroll-pt": [{
          "scroll-pt": I()
        }],
        "scroll-pr": [{
          "scroll-pr": I()
        }],
        "scroll-pb": [{
          "scroll-pb": I()
        }],
        "scroll-pl": [{
          "scroll-pl": I()
        }],
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", K]
        }],
        fill: [{
          fill: [e, "none"]
        }],
        "stroke-w": [{
          stroke: [Jt, gn, Zl]
        }],
        stroke: [{
          stroke: [e, "none"]
        }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      }
    }
  }
  , t1 = Lw(e1);
function Gn(...e) {
  return t1(_m(e))
}
const n1 = mw
  , zm = w.forwardRef(({ className: e, ...t }, n) => C.jsx(Cm, {
    ref: n,
    className: Gn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
  }));
zm.displayName = Cm.displayName;
const r1 = Nm("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
  variants: {
    variant: {
      default: "border bg-background text-foreground",
      destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
    }
  },
  defaultVariants: {
    variant: "default"
  }
})
  , $m = w.forwardRef(({ className: e, variant: t, ...n }, r) => C.jsx(bm, {
    ref: r,
    className: Gn(r1({
      variant: t
    }), e),
    ...n
  }));
$m.displayName = bm.displayName;
const o1 = w.forwardRef(({ className: e, ...t }, n) => C.jsx(Tm, {
  ref: n,
  className: Gn("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
  ...t
}));
o1.displayName = Tm.displayName;
const Um = w.forwardRef(({ className: e, ...t }, n) => C.jsx(Rm, {
  ref: n,
  className: Gn("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
  "toast-close": "",
  ...t,
  children: C.jsx(Dm, {
    className: "h-4 w-4"
  })
}));
Um.displayName = Rm.displayName;
const Bm = w.forwardRef(({ className: e, ...t }, n) => C.jsx(km, {
  ref: n,
  className: Gn("text-sm font-semibold", e),
  ...t
}));
Bm.displayName = km.displayName;
const Wm = w.forwardRef(({ className: e, ...t }, n) => C.jsx(Pm, {
  ref: n,
  className: Gn("text-sm opacity-90", e),
  ...t
}));
Wm.displayName = Pm.displayName;
function i1() {
  const { toasts: e } = fc();
  return C.jsxs(n1, {
    children: [e.map(function ({ id: t, title: n, description: r, action: o, ...i }) {
      return C.jsxs($m, {
        ...i,
        children: [C.jsxs("div", {
          className: "grid gap-1",
          children: [n && C.jsx(Bm, {
            children: n
          }), r && C.jsx(Wm, {
            children: r
          })]
        }), o, C.jsx(Um, {})]
      }, t)
    }), C.jsx(zm, {})]
  })
}
var Yd = ["light", "dark"]
  , s1 = "(prefers-color-scheme: dark)"
  , l1 = w.createContext(void 0)
  , a1 = {
    setTheme: e => { }
    ,
    themes: []
  }
  , u1 = () => {
    var e;
    return (e = w.useContext(l1)) != null ? e : a1
  }
  ;
w.memo(({ forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: o, defaultTheme: i, value: s, attrs: l, nonce: a }) => {
  let u = i === "system"
    , d = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(y => `'${y}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
    , f = o ? Yd.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
    , c = (y, m = !1, x = !0) => {
      let h = s ? s[y] : y
        , p = m ? y + "|| ''" : `'${h}'`
        , g = "";
      return o && x && !m && Yd.includes(y) && (g += `d.style.colorScheme = '${y}';`),
        n === "class" ? m || h ? g += `c.add(${p})` : g += "null" : h && (g += `d[s](n,${p})`),
        g
    }
    , v = e ? `!function(){${d}${c(e)}}()` : r ? `!function(){try{${d}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${s1}',m=window.matchMedia(t);if(m.media!==t||m.matches){${c("dark")}}else{${c("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${c(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + c(i, !1, !1) + "}"}${f}}catch(e){}}()` : `!function(){try{${d}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${c(s ? "x[e]" : "e", !0)}}else{${c(i, !1, !1)};}${f}}catch(t){}}();`;
  return w.createElement("script", {
    nonce: a,
    dangerouslySetInnerHTML: {
      __html: v
    }
  })
}
);
var c1 = e => {
  switch (e) {
    case "success":
      return p1;
    case "info":
      return m1;
    case "warning":
      return h1;
    case "error":
      return g1;
    default:
      return null
  }
}
  , d1 = Array(12).fill(0)
  , f1 = ({ visible: e }) => A.createElement("div", {
    className: "sonner-loading-wrapper",
    "data-visible": e
  }, A.createElement("div", {
    className: "sonner-spinner"
  }, d1.map((t, n) => A.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${n}`
  }))))
  , p1 = A.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
  }, A.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
  }))
  , h1 = A.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
  }, A.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
  }))
  , m1 = A.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
  }, A.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
  }))
  , g1 = A.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
  }, A.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
  }))
  , v1 = () => {
    let [e, t] = A.useState(document.hidden);
    return A.useEffect(() => {
      let n = () => {
        t(document.hidden)
      }
        ;
      return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
      , []),
      e
  }
  , tu = 1
  , y1 = class {
    constructor() {
      this.subscribe = e => (this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1)
        }
      ),
        this.publish = e => {
          this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
          this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
          var t;
          let { message: n, ...r } = e
            , o = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : tu++
            , i = this.toasts.find(l => l.id === o)
            , s = e.dismissible === void 0 ? !0 : e.dismissible;
          return i ? this.toasts = this.toasts.map(l => l.id === o ? (this.publish({
            ...l,
            ...e,
            id: o,
            title: n
          }),
          {
            ...l,
            ...e,
            id: o,
            dismissible: s,
            title: n
          }) : l) : this.addToast({
            title: n,
            ...r,
            dismissible: s,
            id: o
          }),
            o
        }
        ,
        this.dismiss = e => (e || this.toasts.forEach(t => {
          this.subscribers.forEach(n => n({
            id: t.id,
            dismiss: !0
          }))
        }
        ),
          this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
          })),
          e),
        this.message = (e, t) => this.create({
          ...t,
          message: e
        }),
        this.error = (e, t) => this.create({
          ...t,
          message: e,
          type: "error"
        }),
        this.success = (e, t) => this.create({
          ...t,
          type: "success",
          message: e
        }),
        this.info = (e, t) => this.create({
          ...t,
          type: "info",
          message: e
        }),
        this.warning = (e, t) => this.create({
          ...t,
          type: "warning",
          message: e
        }),
        this.loading = (e, t) => this.create({
          ...t,
          type: "loading",
          message: e
        }),
        this.promise = (e, t) => {
          if (!t)
            return;
          let n;
          t.loading !== void 0 && (n = this.create({
            ...t,
            promise: e,
            type: "loading",
            message: t.loading,
            description: typeof t.description != "function" ? t.description : void 0
          }));
          let r = e instanceof Promise ? e : e()
            , o = n !== void 0;
          return r.then(async i => {
            if (x1(i) && !i.ok) {
              o = !1;
              let s = typeof t.error == "function" ? await t.error(`HTTP error! status: ${i.status}`) : t.error
                , l = typeof t.description == "function" ? await t.description(`HTTP error! status: ${i.status}`) : t.description;
              this.create({
                id: n,
                type: "error",
                message: s,
                description: l
              })
            } else if (t.success !== void 0) {
              o = !1;
              let s = typeof t.success == "function" ? await t.success(i) : t.success
                , l = typeof t.description == "function" ? await t.description(i) : t.description;
              this.create({
                id: n,
                type: "success",
                message: s,
                description: l
              })
            }
          }
          ).catch(async i => {
            if (t.error !== void 0) {
              o = !1;
              let s = typeof t.error == "function" ? await t.error(i) : t.error
                , l = typeof t.description == "function" ? await t.description(i) : t.description;
              this.create({
                id: n,
                type: "error",
                message: s,
                description: l
              })
            }
          }
          ).finally(() => {
            var i;
            o && (this.dismiss(n),
              n = void 0),
              (i = t.finally) == null || i.call(t)
          }
          ),
            n
        }
        ,
        this.custom = (e, t) => {
          let n = (t == null ? void 0 : t.id) || tu++;
          return this.create({
            jsx: e(n),
            id: n,
            ...t
          }),
            n
        }
        ,
        this.subscribers = [],
        this.toasts = []
    }
  }
  , tt = new y1
  , w1 = (e, t) => {
    let n = (t == null ? void 0 : t.id) || tu++;
    return tt.addToast({
      title: e,
      ...t,
      id: n
    }),
      n
  }
  , x1 = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number"
  , E1 = w1
  , S1 = () => tt.toasts;
Object.assign(E1, {
  success: tt.success,
  info: tt.info,
  warning: tt.warning,
  error: tt.error,
  custom: tt.custom,
  message: tt.message,
  promise: tt.promise,
  dismiss: tt.dismiss,
  loading: tt.loading
}, {
  getHistory: S1
});
function C1(e, { insertAt: t } = {}) {
  if (typeof document > "u")
    return;
  let n = document.head || document.getElementsByTagName("head")[0]
    , r = document.createElement("style");
  r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
C1(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999}:where([data-sonner-toaster][data-x-position="right"]){right:max(var(--offset),env(safe-area-inset-right))}:where([data-sonner-toaster][data-x-position="left"]){left:max(var(--offset),env(safe-area-inset-left))}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:max(var(--offset),env(safe-area-inset-top))}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:max(var(--offset),env(safe-area-inset-bottom))}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;background:var(--gray1);color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:0;right:0;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount, 0px));transition:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation:swipe-out .2s ease-out forwards}@keyframes swipe-out{0%{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount)));opacity:1}to{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount) + var(--lift) * -100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;--mobile-offset: 16px;right:var(--mobile-offset);left:var(--mobile-offset);width:100%}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset)}[data-sonner-toaster][data-y-position=bottom]{bottom:20px}[data-sonner-toaster][data-y-position=top]{top:20px}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset);right:var(--mobile-offset);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Hi(e) {
  return e.label !== void 0
}
var b1 = 3
  , k1 = "32px"
  , P1 = 4e3
  , T1 = 356
  , R1 = 14
  , O1 = 20
  , _1 = 200;
function N1(...e) {
  return e.filter(Boolean).join(" ")
}
var A1 = e => {
  var t, n, r, o, i, s, l, a, u, d;
  let { invert: f, toast: c, unstyled: v, interacting: y, setHeights: m, visibleToasts: x, heights: h, index: p, toasts: g, expanded: E, removeToast: S, defaultRichColors: k, closeButton: P, style: T, cancelButtonStyle: j, actionButtonStyle: D, className: B = "", descriptionClassName: I = "", duration: Q, position: N, gap: W, loadingIcon: V, expandByDefault: G, classNames: b, icons: O, closeButtonAriaLabel: z = "Close toast", pauseWhenPageIsHidden: L, cn: $ } = e
    , [X, ee] = A.useState(!1)
    , [_e, q] = A.useState(!1)
    , [Ve, wt] = A.useState(!1)
    , [xt, Ze] = A.useState(!1)
    , [qt, Je] = A.useState(0)
    , [jt, hn] = A.useState(0)
    , Yn = A.useRef(null)
    , Et = A.useRef(null)
    , Lt = p === 0
    , Xn = p + 1 <= x
    , ve = c.type
    , St = c.dismissible !== !1
    , xl = c.className || ""
    , El = c.descriptionClassName || ""
    , wr = A.useMemo(() => h.findIndex(H => H.toastId === c.id) || 0, [h, c.id])
    , M = A.useMemo(() => {
      var H;
      return (H = c.closeButton) != null ? H : P
    }
      , [c.closeButton, P])
    , U = A.useMemo(() => c.duration || Q || P1, [c.duration, Q])
    , ce = A.useRef(0)
    , de = A.useRef(0)
    , Ne = A.useRef(0)
    , ct = A.useRef(null)
    , [Zt, wo] = N.split("-")
    , xr = A.useMemo(() => h.reduce((H, re, ie) => ie >= wr ? H : H + re.height, 0), [h, wr])
    , Er = v1()
    , Sr = c.invert || f
    , qn = ve === "loading";
  de.current = A.useMemo(() => wr * W + xr, [wr, xr]),
    A.useEffect(() => {
      ee(!0)
    }
      , []),
    A.useLayoutEffect(() => {
      if (!X)
        return;
      let H = Et.current
        , re = H.style.height;
      H.style.height = "auto";
      let ie = H.getBoundingClientRect().height;
      H.style.height = re,
        hn(ie),
        m(Ft => Ft.find(It => It.toastId === c.id) ? Ft.map(It => It.toastId === c.id ? {
          ...It,
          height: ie
        } : It) : [{
          toastId: c.id,
          height: ie,
          position: c.position
        }, ...Ft])
    }
      , [X, c.title, c.description, m, c.id]);
  let dt = A.useCallback(() => {
    q(!0),
      Je(de.current),
      m(H => H.filter(re => re.toastId !== c.id)),
      setTimeout(() => {
        S(c)
      }
        , _1)
  }
    , [c, S, m, de]);
  A.useEffect(() => {
    if (c.promise && ve === "loading" || c.duration === 1 / 0 || c.type === "loading")
      return;
    let H, re = U;
    return E || y || L && Er ? (() => {
      if (Ne.current < ce.current) {
        let ie = new Date().getTime() - ce.current;
        re = re - ie
      }
      Ne.current = new Date().getTime()
    }
    )() : re !== 1 / 0 && (ce.current = new Date().getTime(),
      H = setTimeout(() => {
        var ie;
        (ie = c.onAutoClose) == null || ie.call(c, c),
          dt()
      }
        , re)),
      () => clearTimeout(H)
  }
    , [E, y, G, c, U, dt, c.promise, ve, L, Er]),
    A.useEffect(() => {
      let H = Et.current;
      if (H) {
        let re = H.getBoundingClientRect().height;
        return hn(re),
          m(ie => [{
            toastId: c.id,
            height: re,
            position: c.position
          }, ...ie]),
          () => m(ie => ie.filter(Ft => Ft.toastId !== c.id))
      }
    }
      , [m, c.id]),
    A.useEffect(() => {
      c.delete && dt()
    }
      , [dt, c.delete]);
  function xo() {
    return O != null && O.loading ? A.createElement("div", {
      className: "sonner-loader",
      "data-visible": ve === "loading"
    }, O.loading) : V ? A.createElement("div", {
      className: "sonner-loader",
      "data-visible": ve === "loading"
    }, V) : A.createElement(f1, {
      visible: ve === "loading"
    })
  }
  return A.createElement("li", {
    "aria-live": c.important ? "assertive" : "polite",
    "aria-atomic": "true",
    role: "status",
    tabIndex: 0,
    ref: Et,
    className: $(B, xl, b == null ? void 0 : b.toast, (t = c == null ? void 0 : c.classNames) == null ? void 0 : t.toast, b == null ? void 0 : b.default, b == null ? void 0 : b[ve], (n = c == null ? void 0 : c.classNames) == null ? void 0 : n[ve]),
    "data-sonner-toast": "",
    "data-rich-colors": (r = c.richColors) != null ? r : k,
    "data-styled": !(c.jsx || c.unstyled || v),
    "data-mounted": X,
    "data-promise": !!c.promise,
    "data-removed": _e,
    "data-visible": Xn,
    "data-y-position": Zt,
    "data-x-position": wo,
    "data-index": p,
    "data-front": Lt,
    "data-swiping": Ve,
    "data-dismissible": St,
    "data-type": ve,
    "data-invert": Sr,
    "data-swipe-out": xt,
    "data-expanded": !!(E || G && X),
    style: {
      "--index": p,
      "--toasts-before": p,
      "--z-index": g.length - p,
      "--offset": `${_e ? qt : de.current}px`,
      "--initial-height": G ? "auto" : `${jt}px`,
      ...T,
      ...c.style
    },
    onPointerDown: H => {
      qn || !St || (Yn.current = new Date,
        Je(de.current),
        H.target.setPointerCapture(H.pointerId),
        H.target.tagName !== "BUTTON" && (wt(!0),
          ct.current = {
            x: H.clientX,
            y: H.clientY
          }))
    }
    ,
    onPointerUp: () => {
      var H, re, ie, Ft;
      if (xt || !St)
        return;
      ct.current = null;
      let It = Number(((H = Et.current) == null ? void 0 : H.style.getPropertyValue("--swipe-amount").replace("px", "")) || 0)
        , bi = new Date().getTime() - ((re = Yn.current) == null ? void 0 : re.getTime())
        , Kg = Math.abs(It) / bi;
      if (Math.abs(It) >= O1 || Kg > .11) {
        Je(de.current),
          (ie = c.onDismiss) == null || ie.call(c, c),
          dt(),
          Ze(!0);
        return
      }
      (Ft = Et.current) == null || Ft.style.setProperty("--swipe-amount", "0px"),
        wt(!1)
    }
    ,
    onPointerMove: H => {
      var re;
      if (!ct.current || !St)
        return;
      let ie = H.clientY - ct.current.y
        , Ft = H.clientX - ct.current.x
        , It = (Zt === "top" ? Math.min : Math.max)(0, ie)
        , bi = H.pointerType === "touch" ? 10 : 2;
      Math.abs(It) > bi ? (re = Et.current) == null || re.style.setProperty("--swipe-amount", `${ie}px`) : Math.abs(Ft) > bi && (ct.current = null)
    }
  }, M && !c.jsx ? A.createElement("button", {
    "aria-label": z,
    "data-disabled": qn,
    "data-close-button": !0,
    onClick: qn || !St ? () => { }
      : () => {
        var H;
        dt(),
          (H = c.onDismiss) == null || H.call(c, c)
      }
    ,
    className: $(b == null ? void 0 : b.closeButton, (o = c == null ? void 0 : c.classNames) == null ? void 0 : o.closeButton)
  }, A.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, A.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), A.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  }))) : null, c.jsx || A.isValidElement(c.title) ? c.jsx || c.title : A.createElement(A.Fragment, null, ve || c.icon || c.promise ? A.createElement("div", {
    "data-icon": "",
    className: $(b == null ? void 0 : b.icon, (i = c == null ? void 0 : c.classNames) == null ? void 0 : i.icon)
  }, c.promise || c.type === "loading" && !c.icon ? c.icon || xo() : null, c.type !== "loading" ? c.icon || (O == null ? void 0 : O[ve]) || c1(ve) : null) : null, A.createElement("div", {
    "data-content": "",
    className: $(b == null ? void 0 : b.content, (s = c == null ? void 0 : c.classNames) == null ? void 0 : s.content)
  }, A.createElement("div", {
    "data-title": "",
    className: $(b == null ? void 0 : b.title, (l = c == null ? void 0 : c.classNames) == null ? void 0 : l.title)
  }, c.title), c.description ? A.createElement("div", {
    "data-description": "",
    className: $(I, El, b == null ? void 0 : b.description, (a = c == null ? void 0 : c.classNames) == null ? void 0 : a.description)
  }, c.description) : null), A.isValidElement(c.cancel) ? c.cancel : c.cancel && Hi(c.cancel) ? A.createElement("button", {
    "data-button": !0,
    "data-cancel": !0,
    style: c.cancelButtonStyle || j,
    onClick: H => {
      var re, ie;
      Hi(c.cancel) && St && ((ie = (re = c.cancel).onClick) == null || ie.call(re, H),
        dt())
    }
    ,
    className: $(b == null ? void 0 : b.cancelButton, (u = c == null ? void 0 : c.classNames) == null ? void 0 : u.cancelButton)
  }, c.cancel.label) : null, A.isValidElement(c.action) ? c.action : c.action && Hi(c.action) ? A.createElement("button", {
    "data-button": !0,
    "data-action": !0,
    style: c.actionButtonStyle || D,
    onClick: H => {
      var re, ie;
      Hi(c.action) && (H.defaultPrevented || ((ie = (re = c.action).onClick) == null || ie.call(re, H),
        dt()))
    }
    ,
    className: $(b == null ? void 0 : b.actionButton, (d = c == null ? void 0 : c.classNames) == null ? void 0 : d.actionButton)
  }, c.action.label) : null))
}
  ;
function Xd() {
  if (typeof window > "u" || typeof document > "u")
    return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
var D1 = e => {
  let { invert: t, position: n = "bottom-right", hotkey: r = ["altKey", "KeyT"], expand: o, closeButton: i, className: s, offset: l, theme: a = "light", richColors: u, duration: d, style: f, visibleToasts: c = b1, toastOptions: v, dir: y = Xd(), gap: m = R1, loadingIcon: x, icons: h, containerAriaLabel: p = "Notifications", pauseWhenPageIsHidden: g, cn: E = N1 } = e
    , [S, k] = A.useState([])
    , P = A.useMemo(() => Array.from(new Set([n].concat(S.filter(L => L.position).map(L => L.position)))), [S, n])
    , [T, j] = A.useState([])
    , [D, B] = A.useState(!1)
    , [I, Q] = A.useState(!1)
    , [N, W] = A.useState(a !== "system" ? a : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    , V = A.useRef(null)
    , G = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
    , b = A.useRef(null)
    , O = A.useRef(!1)
    , z = A.useCallback(L => {
      var $;
      ($ = S.find(X => X.id === L.id)) != null && $.delete || tt.dismiss(L.id),
        k(X => X.filter(({ id: ee }) => ee !== L.id))
    }
      , [S]);
  return A.useEffect(() => tt.subscribe(L => {
    if (L.dismiss) {
      k($ => $.map(X => X.id === L.id ? {
        ...X,
        delete: !0
      } : X));
      return
    }
    setTimeout(() => {
      em.flushSync(() => {
        k($ => {
          let X = $.findIndex(ee => ee.id === L.id);
          return X !== -1 ? [...$.slice(0, X), {
            ...$[X],
            ...L
          }, ...$.slice(X + 1)] : [L, ...$]
        }
        )
      }
      )
    }
    )
  }
  ), []),
    A.useEffect(() => {
      if (a !== "system") {
        W(a);
        return
      }
      a === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? W("dark") : W("light")),
        typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({ matches: L }) => {
          W(L ? "dark" : "light")
        }
        )
    }
      , [a]),
    A.useEffect(() => {
      S.length <= 1 && B(!1)
    }
      , [S]),
    A.useEffect(() => {
      let L = $ => {
        var X, ee;
        r.every(_e => $[_e] || $.code === _e) && (B(!0),
          (X = V.current) == null || X.focus()),
          $.code === "Escape" && (document.activeElement === V.current || (ee = V.current) != null && ee.contains(document.activeElement)) && B(!1)
      }
        ;
      return document.addEventListener("keydown", L),
        () => document.removeEventListener("keydown", L)
    }
      , [r]),
    A.useEffect(() => {
      if (V.current)
        return () => {
          b.current && (b.current.focus({
            preventScroll: !0
          }),
            b.current = null,
            O.current = !1)
        }
    }
      , [V.current]),
    S.length ? A.createElement("section", {
      "aria-label": `${p} ${G}`,
      tabIndex: -1
    }, P.map((L, $) => {
      var X;
      let [ee, _e] = L.split("-");
      return A.createElement("ol", {
        key: L,
        dir: y === "auto" ? Xd() : y,
        tabIndex: -1,
        ref: V,
        className: s,
        "data-sonner-toaster": !0,
        "data-theme": N,
        "data-y-position": ee,
        "data-x-position": _e,
        style: {
          "--front-toast-height": `${((X = T[0]) == null ? void 0 : X.height) || 0}px`,
          "--offset": typeof l == "number" ? `${l}px` : l || k1,
          "--width": `${T1}px`,
          "--gap": `${m}px`,
          ...f
        },
        onBlur: q => {
          O.current && !q.currentTarget.contains(q.relatedTarget) && (O.current = !1,
            b.current && (b.current.focus({
              preventScroll: !0
            }),
              b.current = null))
        }
        ,
        onFocus: q => {
          q.target instanceof HTMLElement && q.target.dataset.dismissible === "false" || O.current || (O.current = !0,
            b.current = q.relatedTarget)
        }
        ,
        onMouseEnter: () => B(!0),
        onMouseMove: () => B(!0),
        onMouseLeave: () => {
          I || B(!1)
        }
        ,
        onPointerDown: q => {
          q.target instanceof HTMLElement && q.target.dataset.dismissible === "false" || Q(!0)
        }
        ,
        onPointerUp: () => Q(!1)
      }, S.filter(q => !q.position && $ === 0 || q.position === L).map((q, Ve) => {
        var wt, xt;
        return A.createElement(A1, {
          key: q.id,
          icons: h,
          index: Ve,
          toast: q,
          defaultRichColors: u,
          duration: (wt = v == null ? void 0 : v.duration) != null ? wt : d,
          className: v == null ? void 0 : v.className,
          descriptionClassName: v == null ? void 0 : v.descriptionClassName,
          invert: t,
          visibleToasts: c,
          closeButton: (xt = v == null ? void 0 : v.closeButton) != null ? xt : i,
          interacting: I,
          position: L,
          style: v == null ? void 0 : v.style,
          unstyled: v == null ? void 0 : v.unstyled,
          classNames: v == null ? void 0 : v.classNames,
          cancelButtonStyle: v == null ? void 0 : v.cancelButtonStyle,
          actionButtonStyle: v == null ? void 0 : v.actionButtonStyle,
          removeToast: z,
          toasts: S.filter(Ze => Ze.position == q.position),
          heights: T.filter(Ze => Ze.position == q.position),
          setHeights: j,
          expandByDefault: o,
          gap: m,
          loadingIcon: x,
          expanded: D,
          pauseWhenPageIsHidden: g,
          cn: E
        })
      }
      ))
    }
    )) : null
}
  ;
const M1 = ({ ...e }) => {
  const { theme: t = "system" } = u1();
  return C.jsx(D1, {
    theme: t,
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
      }
    },
    ...e
  })
}
  , j1 = ["top", "right", "bottom", "left"]
  , Un = Math.min
  , rt = Math.max
  , Ms = Math.round
  , Qi = Math.floor
  , Bn = e => ({
    x: e,
    y: e
  })
  , L1 = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  }
  , F1 = {
    start: "end",
    end: "start"
  };
function nu(e, t, n) {
  return rt(e, Un(t, n))
}
function dn(e, t) {
  return typeof e == "function" ? e(t) : e
}
function fn(e) {
  return e.split("-")[0]
}
function mo(e) {
  return e.split("-")[1]
}
function wc(e) {
  return e === "x" ? "y" : "x"
}
function xc(e) {
  return e === "y" ? "height" : "width"
}
function Wn(e) {
  return ["top", "bottom"].includes(fn(e)) ? "y" : "x"
}
function Ec(e) {
  return wc(Wn(e))
}
function I1(e, t, n) {
  n === void 0 && (n = !1);
  const r = mo(e)
    , o = Ec(e)
    , i = xc(o);
  let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (s = js(s)),
    [s, js(s)]
}
function z1(e) {
  const t = js(e);
  return [ru(e), t, ru(t)]
}
function ru(e) {
  return e.replace(/start|end/g, t => F1[t])
}
function $1(e, t, n) {
  const r = ["left", "right"]
    , o = ["right", "left"]
    , i = ["top", "bottom"]
    , s = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? o : r : t ? r : o;
    case "left":
    case "right":
      return t ? i : s;
    default:
      return []
  }
}
function U1(e, t, n, r) {
  const o = mo(e);
  let i = $1(fn(e), n === "start", r);
  return o && (i = i.map(s => s + "-" + o),
    t && (i = i.concat(i.map(ru)))),
    i
}
function js(e) {
  return e.replace(/left|right|bottom|top/g, t => L1[t])
}
function B1(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  }
}
function Vm(e) {
  return typeof e != "number" ? B1(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  }
}
function Ls(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  }
}
function qd(e, t, n) {
  let { reference: r, floating: o } = e;
  const i = Wn(t)
    , s = Ec(t)
    , l = xc(s)
    , a = fn(t)
    , u = i === "y"
    , d = r.x + r.width / 2 - o.width / 2
    , f = r.y + r.height / 2 - o.height / 2
    , c = r[l] / 2 - o[l] / 2;
  let v;
  switch (a) {
    case "top":
      v = {
        x: d,
        y: r.y - o.height
      };
      break;
    case "bottom":
      v = {
        x: d,
        y: r.y + r.height
      };
      break;
    case "right":
      v = {
        x: r.x + r.width,
        y: f
      };
      break;
    case "left":
      v = {
        x: r.x - o.width,
        y: f
      };
      break;
    default:
      v = {
        x: r.x,
        y: r.y
      }
  }
  switch (mo(t)) {
    case "start":
      v[s] -= c * (n && u ? -1 : 1);
      break;
    case "end":
      v[s] += c * (n && u ? -1 : 1);
      break
  }
  return v
}
const W1 = async (e, t, n) => {
  const { placement: r = "bottom", strategy: o = "absolute", middleware: i = [], platform: s } = n
    , l = i.filter(Boolean)
    , a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let u = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  })
    , { x: d, y: f } = qd(u, r, a)
    , c = r
    , v = {}
    , y = 0;
  for (let m = 0; m < l.length; m++) {
    const { name: x, fn: h } = l[m]
      , { x: p, y: g, data: E, reset: S } = await h({
        x: d,
        y: f,
        initialPlacement: r,
        placement: c,
        strategy: o,
        middlewareData: v,
        rects: u,
        platform: s,
        elements: {
          reference: e,
          floating: t
        }
      });
    d = p ?? d,
      f = g ?? f,
      v = {
        ...v,
        [x]: {
          ...v[x],
          ...E
        }
      },
      S && y <= 50 && (y++,
        typeof S == "object" && (S.placement && (c = S.placement),
          S.rects && (u = S.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: o
          }) : S.rects),
          { x: d, y: f } = qd(u, c, a)),
        m = -1)
  }
  return {
    x: d,
    y: f,
    placement: c,
    strategy: o,
    middlewareData: v
  }
}
  ;
async function ui(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: i, rects: s, elements: l, strategy: a } = e
    , { boundary: u = "clippingAncestors", rootBoundary: d = "viewport", elementContext: f = "floating", altBoundary: c = !1, padding: v = 0 } = dn(t, e)
    , y = Vm(v)
    , x = l[c ? f === "floating" ? "reference" : "floating" : f]
    , h = Ls(await i.getClippingRect({
      element: (n = await (i.isElement == null ? void 0 : i.isElement(x))) == null || n ? x : x.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(l.floating)),
      boundary: u,
      rootBoundary: d,
      strategy: a
    }))
    , p = f === "floating" ? {
      x: r,
      y: o,
      width: s.floating.width,
      height: s.floating.height
    } : s.reference
    , g = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l.floating))
    , E = await (i.isElement == null ? void 0 : i.isElement(g)) ? await (i.getScale == null ? void 0 : i.getScale(g)) || {
      x: 1,
      y: 1
    } : {
      x: 1,
      y: 1
    }
    , S = Ls(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: l,
      rect: p,
      offsetParent: g,
      strategy: a
    }) : p);
  return {
    top: (h.top - S.top + y.top) / E.y,
    bottom: (S.bottom - h.bottom + y.bottom) / E.y,
    left: (h.left - S.left + y.left) / E.x,
    right: (S.right - h.right + y.right) / E.x
  }
}
const V1 = e => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const { x: n, y: r, placement: o, rects: i, platform: s, elements: l, middlewareData: a } = t
      , { element: u, padding: d = 0 } = dn(e, t) || {};
    if (u == null)
      return {};
    const f = Vm(d)
      , c = {
        x: n,
        y: r
      }
      , v = Ec(o)
      , y = xc(v)
      , m = await s.getDimensions(u)
      , x = v === "y"
      , h = x ? "top" : "left"
      , p = x ? "bottom" : "right"
      , g = x ? "clientHeight" : "clientWidth"
      , E = i.reference[y] + i.reference[v] - c[v] - i.floating[y]
      , S = c[v] - i.reference[v]
      , k = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
    let P = k ? k[g] : 0;
    (!P || !await (s.isElement == null ? void 0 : s.isElement(k))) && (P = l.floating[g] || i.floating[y]);
    const T = E / 2 - S / 2
      , j = P / 2 - m[y] / 2 - 1
      , D = Un(f[h], j)
      , B = Un(f[p], j)
      , I = D
      , Q = P - m[y] - B
      , N = P / 2 - m[y] / 2 + T
      , W = nu(I, N, Q)
      , V = !a.arrow && mo(o) != null && N !== W && i.reference[y] / 2 - (N < I ? D : B) - m[y] / 2 < 0
      , G = V ? N < I ? N - I : N - Q : 0;
    return {
      [v]: c[v] + G,
      data: {
        [v]: W,
        centerOffset: N - W - G,
        ...V && {
          alignmentOffset: G
        }
      },
      reset: V
    }
  }
})
  , H1 = function (e) {
    return e === void 0 && (e = {}),
    {
      name: "flip",
      options: e,
      async fn(t) {
        var n, r;
        const { placement: o, middlewareData: i, rects: s, initialPlacement: l, platform: a, elements: u } = t
          , { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: c, fallbackStrategy: v = "bestFit", fallbackAxisSideDirection: y = "none", flipAlignment: m = !0, ...x } = dn(e, t);
        if ((n = i.arrow) != null && n.alignmentOffset)
          return {};
        const h = fn(o)
          , p = Wn(l)
          , g = fn(l) === l
          , E = await (a.isRTL == null ? void 0 : a.isRTL(u.floating))
          , S = c || (g || !m ? [js(l)] : z1(l))
          , k = y !== "none";
        !c && k && S.push(...U1(l, m, y, E));
        const P = [l, ...S]
          , T = await ui(t, x)
          , j = [];
        let D = ((r = i.flip) == null ? void 0 : r.overflows) || [];
        if (d && j.push(T[h]),
          f) {
          const N = I1(o, s, E);
          j.push(T[N[0]], T[N[1]])
        }
        if (D = [...D, {
          placement: o,
          overflows: j
        }],
          !j.every(N => N <= 0)) {
          var B, I;
          const N = (((B = i.flip) == null ? void 0 : B.index) || 0) + 1
            , W = P[N];
          if (W)
            return {
              data: {
                index: N,
                overflows: D
              },
              reset: {
                placement: W
              }
            };
          let V = (I = D.filter(G => G.overflows[0] <= 0).sort((G, b) => G.overflows[1] - b.overflows[1])[0]) == null ? void 0 : I.placement;
          if (!V)
            switch (v) {
              case "bestFit":
                {
                  var Q;
                  const G = (Q = D.filter(b => {
                    if (k) {
                      const O = Wn(b.placement);
                      return O === p || O === "y"
                    }
                    return !0
                  }
                  ).map(b => [b.placement, b.overflows.filter(O => O > 0).reduce((O, z) => O + z, 0)]).sort((b, O) => b[1] - O[1])[0]) == null ? void 0 : Q[0];
                  G && (V = G);
                  break
                }
              case "initialPlacement":
                V = l;
                break
            }
          if (o !== V)
            return {
              reset: {
                placement: V
              }
            }
        }
        return {}
      }
    }
  };
function Zd(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  }
}
function Jd(e) {
  return j1.some(t => e[t] >= 0)
}
const Q1 = function (e) {
  return e === void 0 && (e = {}),
  {
    name: "hide",
    options: e,
    async fn(t) {
      const { rects: n } = t
        , { strategy: r = "referenceHidden", ...o } = dn(e, t);
      switch (r) {
        case "referenceHidden":
          {
            const i = await ui(t, {
              ...o,
              elementContext: "reference"
            })
              , s = Zd(i, n.reference);
            return {
              data: {
                referenceHiddenOffsets: s,
                referenceHidden: Jd(s)
              }
            }
          }
        case "escaped":
          {
            const i = await ui(t, {
              ...o,
              altBoundary: !0
            })
              , s = Zd(i, n.floating);
            return {
              data: {
                escapedOffsets: s,
                escaped: Jd(s)
              }
            }
          }
        default:
          return {}
      }
    }
  }
};
async function K1(e, t) {
  const { placement: n, platform: r, elements: o } = e
    , i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating))
    , s = fn(n)
    , l = mo(n)
    , a = Wn(n) === "y"
    , u = ["left", "top"].includes(s) ? -1 : 1
    , d = i && a ? -1 : 1
    , f = dn(t, e);
  let { mainAxis: c, crossAxis: v, alignmentAxis: y } = typeof f == "number" ? {
    mainAxis: f,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: f.mainAxis || 0,
    crossAxis: f.crossAxis || 0,
    alignmentAxis: f.alignmentAxis
  };
  return l && typeof y == "number" && (v = l === "end" ? y * -1 : y),
    a ? {
      x: v * d,
      y: c * u
    } : {
      x: c * u,
      y: v * d
    }
}
const G1 = function (e) {
  return e === void 0 && (e = 0),
  {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const { x: o, y: i, placement: s, middlewareData: l } = t
        , a = await K1(t, e);
      return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
        x: o + a.x,
        y: i + a.y,
        data: {
          ...a,
          placement: s
        }
      }
    }
  }
}
  , Y1 = function (e) {
    return e === void 0 && (e = {}),
    {
      name: "shift",
      options: e,
      async fn(t) {
        const { x: n, y: r, placement: o } = t
          , { mainAxis: i = !0, crossAxis: s = !1, limiter: l = {
            fn: x => {
              let { x: h, y: p } = x;
              return {
                x: h,
                y: p
              }
            }
          }, ...a } = dn(e, t)
          , u = {
            x: n,
            y: r
          }
          , d = await ui(t, a)
          , f = Wn(fn(o))
          , c = wc(f);
        let v = u[c]
          , y = u[f];
        if (i) {
          const x = c === "y" ? "top" : "left"
            , h = c === "y" ? "bottom" : "right"
            , p = v + d[x]
            , g = v - d[h];
          v = nu(p, v, g)
        }
        if (s) {
          const x = f === "y" ? "top" : "left"
            , h = f === "y" ? "bottom" : "right"
            , p = y + d[x]
            , g = y - d[h];
          y = nu(p, y, g)
        }
        const m = l.fn({
          ...t,
          [c]: v,
          [f]: y
        });
        return {
          ...m,
          data: {
            x: m.x - n,
            y: m.y - r,
            enabled: {
              [c]: i,
              [f]: s
            }
          }
        }
      }
    }
  }
  , X1 = function (e) {
    return e === void 0 && (e = {}),
    {
      options: e,
      fn(t) {
        const { x: n, y: r, placement: o, rects: i, middlewareData: s } = t
          , { offset: l = 0, mainAxis: a = !0, crossAxis: u = !0 } = dn(e, t)
          , d = {
            x: n,
            y: r
          }
          , f = Wn(o)
          , c = wc(f);
        let v = d[c]
          , y = d[f];
        const m = dn(l, t)
          , x = typeof m == "number" ? {
            mainAxis: m,
            crossAxis: 0
          } : {
            mainAxis: 0,
            crossAxis: 0,
            ...m
          };
        if (a) {
          const g = c === "y" ? "height" : "width"
            , E = i.reference[c] - i.floating[g] + x.mainAxis
            , S = i.reference[c] + i.reference[g] - x.mainAxis;
          v < E ? v = E : v > S && (v = S)
        }
        if (u) {
          var h, p;
          const g = c === "y" ? "width" : "height"
            , E = ["top", "left"].includes(fn(o))
            , S = i.reference[f] - i.floating[g] + (E && ((h = s.offset) == null ? void 0 : h[f]) || 0) + (E ? 0 : x.crossAxis)
            , k = i.reference[f] + i.reference[g] + (E ? 0 : ((p = s.offset) == null ? void 0 : p[f]) || 0) - (E ? x.crossAxis : 0);
          y < S ? y = S : y > k && (y = k)
        }
        return {
          [c]: v,
          [f]: y
        }
      }
    }
  }
  , q1 = function (e) {
    return e === void 0 && (e = {}),
    {
      name: "size",
      options: e,
      async fn(t) {
        var n, r;
        const { placement: o, rects: i, platform: s, elements: l } = t
          , { apply: a = () => { }
            , ...u } = dn(e, t)
          , d = await ui(t, u)
          , f = fn(o)
          , c = mo(o)
          , v = Wn(o) === "y"
          , { width: y, height: m } = i.floating;
        let x, h;
        f === "top" || f === "bottom" ? (x = f,
          h = c === (await (s.isRTL == null ? void 0 : s.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (h = f,
            x = c === "end" ? "top" : "bottom");
        const p = m - d.top - d.bottom
          , g = y - d.left - d.right
          , E = Un(m - d[x], p)
          , S = Un(y - d[h], g)
          , k = !t.middlewareData.shift;
        let P = E
          , T = S;
        if ((n = t.middlewareData.shift) != null && n.enabled.x && (T = g),
          (r = t.middlewareData.shift) != null && r.enabled.y && (P = p),
          k && !c) {
          const D = rt(d.left, 0)
            , B = rt(d.right, 0)
            , I = rt(d.top, 0)
            , Q = rt(d.bottom, 0);
          v ? T = y - 2 * (D !== 0 || B !== 0 ? D + B : rt(d.left, d.right)) : P = m - 2 * (I !== 0 || Q !== 0 ? I + Q : rt(d.top, d.bottom))
        }
        await a({
          ...t,
          availableWidth: T,
          availableHeight: P
        });
        const j = await s.getDimensions(l.floating);
        return y !== j.width || m !== j.height ? {
          reset: {
            rects: !0
          }
        } : {}
      }
    }
  };
function cl() {
  return typeof window < "u"
}
function go(e) {
  return Hm(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function st(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function Xt(e) {
  var t;
  return (t = (Hm(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function Hm(e) {
  return cl() ? e instanceof Node || e instanceof st(e).Node : !1
}
function Dt(e) {
  return cl() ? e instanceof Element || e instanceof st(e).Element : !1
}
function Yt(e) {
  return cl() ? e instanceof HTMLElement || e instanceof st(e).HTMLElement : !1
}
function ef(e) {
  return !cl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof st(e).ShadowRoot
}
function Si(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = Mt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
}
function Z1(e) {
  return ["table", "td", "th"].includes(go(e))
}
function dl(e) {
  return [":popover-open", ":modal"].some(t => {
    try {
      return e.matches(t)
    } catch {
      return !1
    }
  }
  )
}
function Sc(e) {
  const t = Cc()
    , n = Dt(e) ? Mt(e) : e;
  return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(r => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some(r => (n.contain || "").includes(r))
}
function J1(e) {
  let t = Vn(e);
  for (; Yt(t) && !lo(t);) {
    if (Sc(t))
      return t;
    if (dl(t))
      return null;
    t = Vn(t)
  }
  return null
}
function Cc() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
function lo(e) {
  return ["html", "body", "#document"].includes(go(e))
}
function Mt(e) {
  return st(e).getComputedStyle(e)
}
function fl(e) {
  return Dt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  }
}
function Vn(e) {
  if (go(e) === "html")
    return e;
  const t = e.assignedSlot || e.parentNode || ef(e) && e.host || Xt(e);
  return ef(t) ? t.host : t
}
function Qm(e) {
  const t = Vn(e);
  return lo(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Yt(t) && Si(t) ? t : Qm(t)
}
function ci(e, t, n) {
  var r;
  t === void 0 && (t = []),
    n === void 0 && (n = !0);
  const o = Qm(e)
    , i = o === ((r = e.ownerDocument) == null ? void 0 : r.body)
    , s = st(o);
  if (i) {
    const l = ou(s);
    return t.concat(s, s.visualViewport || [], Si(o) ? o : [], l && n ? ci(l) : [])
  }
  return t.concat(o, ci(o, [], n))
}
function ou(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function Km(e) {
  const t = Mt(e);
  let n = parseFloat(t.width) || 0
    , r = parseFloat(t.height) || 0;
  const o = Yt(e)
    , i = o ? e.offsetWidth : n
    , s = o ? e.offsetHeight : r
    , l = Ms(n) !== i || Ms(r) !== s;
  return l && (n = i,
    r = s),
  {
    width: n,
    height: r,
    $: l
  }
}
function bc(e) {
  return Dt(e) ? e : e.contextElement
}
function Wr(e) {
  const t = bc(e);
  if (!Yt(t))
    return Bn(1);
  const n = t.getBoundingClientRect()
    , { width: r, height: o, $: i } = Km(t);
  let s = (i ? Ms(n.width) : n.width) / r
    , l = (i ? Ms(n.height) : n.height) / o;
  return (!s || !Number.isFinite(s)) && (s = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
  {
    x: s,
    y: l
  }
}
const ex = Bn(0);
function Gm(e) {
  const t = st(e);
  return !Cc() || !t.visualViewport ? ex : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  }
}
function tx(e, t, n) {
  return t === void 0 && (t = !1),
    !n || t && n !== st(e) ? !1 : t
}
function gr(e, t, n, r) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !1);
  const o = e.getBoundingClientRect()
    , i = bc(e);
  let s = Bn(1);
  t && (r ? Dt(r) && (s = Wr(r)) : s = Wr(e));
  const l = tx(i, n, r) ? Gm(i) : Bn(0);
  let a = (o.left + l.x) / s.x
    , u = (o.top + l.y) / s.y
    , d = o.width / s.x
    , f = o.height / s.y;
  if (i) {
    const c = st(i)
      , v = r && Dt(r) ? st(r) : r;
    let y = c
      , m = ou(y);
    for (; m && r && v !== y;) {
      const x = Wr(m)
        , h = m.getBoundingClientRect()
        , p = Mt(m)
        , g = h.left + (m.clientLeft + parseFloat(p.paddingLeft)) * x.x
        , E = h.top + (m.clientTop + parseFloat(p.paddingTop)) * x.y;
      a *= x.x,
        u *= x.y,
        d *= x.x,
        f *= x.y,
        a += g,
        u += E,
        y = st(m),
        m = ou(y)
    }
  }
  return Ls({
    width: d,
    height: f,
    x: a,
    y: u
  })
}
function nx(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const i = o === "fixed"
    , s = Xt(r)
    , l = t ? dl(t.floating) : !1;
  if (r === s || l && i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }
    , u = Bn(1);
  const d = Bn(0)
    , f = Yt(r);
  if ((f || !f && !i) && ((go(r) !== "body" || Si(s)) && (a = fl(r)),
    Yt(r))) {
    const c = gr(r);
    u = Wr(r),
      d.x = c.x + r.clientLeft,
      d.y = c.y + r.clientTop
  }
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - a.scrollLeft * u.x + d.x,
    y: n.y * u.y - a.scrollTop * u.y + d.y
  }
}
function rx(e) {
  return Array.from(e.getClientRects())
}
function iu(e, t) {
  const n = fl(e).scrollLeft;
  return t ? t.left + n : gr(Xt(e)).left + n
}
function ox(e) {
  const t = Xt(e)
    , n = fl(e)
    , r = e.ownerDocument.body
    , o = rt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
    , i = rt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + iu(e);
  const l = -n.scrollTop;
  return Mt(r).direction === "rtl" && (s += rt(t.clientWidth, r.clientWidth) - o),
  {
    width: o,
    height: i,
    x: s,
    y: l
  }
}
function ix(e, t) {
  const n = st(e)
    , r = Xt(e)
    , o = n.visualViewport;
  let i = r.clientWidth
    , s = r.clientHeight
    , l = 0
    , a = 0;
  if (o) {
    i = o.width,
      s = o.height;
    const u = Cc();
    (!u || u && t === "fixed") && (l = o.offsetLeft,
      a = o.offsetTop)
  }
  return {
    width: i,
    height: s,
    x: l,
    y: a
  }
}
function sx(e, t) {
  const n = gr(e, !0, t === "fixed")
    , r = n.top + e.clientTop
    , o = n.left + e.clientLeft
    , i = Yt(e) ? Wr(e) : Bn(1)
    , s = e.clientWidth * i.x
    , l = e.clientHeight * i.y
    , a = o * i.x
    , u = r * i.y;
  return {
    width: s,
    height: l,
    x: a,
    y: u
  }
}
function tf(e, t, n) {
  let r;
  if (t === "viewport")
    r = ix(e, n);
  else if (t === "document")
    r = ox(Xt(e));
  else if (Dt(t))
    r = sx(t, n);
  else {
    const o = Gm(e);
    r = {
      ...t,
      x: t.x - o.x,
      y: t.y - o.y
    }
  }
  return Ls(r)
}
function Ym(e, t) {
  const n = Vn(e);
  return n === t || !Dt(n) || lo(n) ? !1 : Mt(n).position === "fixed" || Ym(n, t)
}
function lx(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = ci(e, [], !1).filter(l => Dt(l) && go(l) !== "body")
    , o = null;
  const i = Mt(e).position === "fixed";
  let s = i ? Vn(e) : e;
  for (; Dt(s) && !lo(s);) {
    const l = Mt(s)
      , a = Sc(s);
    !a && l.position === "fixed" && (o = null),
      (i ? !a && !o : !a && l.position === "static" && !!o && ["absolute", "fixed"].includes(o.position) || Si(s) && !a && Ym(e, s)) ? r = r.filter(d => d !== s) : o = l,
      s = Vn(s)
  }
  return t.set(e, r),
    r
}
function ax(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const s = [...n === "clippingAncestors" ? dl(t) ? [] : lx(t, this._c) : [].concat(n), r]
    , l = s[0]
    , a = s.reduce((u, d) => {
      const f = tf(t, d, o);
      return u.top = rt(f.top, u.top),
        u.right = Un(f.right, u.right),
        u.bottom = Un(f.bottom, u.bottom),
        u.left = rt(f.left, u.left),
        u
    }
      , tf(t, l, o));
  return {
    width: a.right - a.left,
    height: a.bottom - a.top,
    x: a.left,
    y: a.top
  }
}
function ux(e) {
  const { width: t, height: n } = Km(e);
  return {
    width: t,
    height: n
  }
}
function cx(e, t, n) {
  const r = Yt(t)
    , o = Xt(t)
    , i = n === "fixed"
    , s = gr(e, !0, i, t);
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const a = Bn(0);
  if (r || !r && !i)
    if ((go(t) !== "body" || Si(o)) && (l = fl(t)),
      r) {
      const v = gr(t, !0, i, t);
      a.x = v.x + t.clientLeft,
        a.y = v.y + t.clientTop
    } else
      o && (a.x = iu(o));
  let u = 0
    , d = 0;
  if (o && !r && !i) {
    const v = o.getBoundingClientRect();
    d = v.top + l.scrollTop,
      u = v.left + l.scrollLeft - iu(o, v)
  }
  const f = s.left + l.scrollLeft - a.x - u
    , c = s.top + l.scrollTop - a.y - d;
  return {
    x: f,
    y: c,
    width: s.width,
    height: s.height
  }
}
function Jl(e) {
  return Mt(e).position === "static"
}
function nf(e, t) {
  if (!Yt(e) || Mt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Xt(e) === n && (n = n.ownerDocument.body),
    n
}
function Xm(e, t) {
  const n = st(e);
  if (dl(e))
    return n;
  if (!Yt(e)) {
    let o = Vn(e);
    for (; o && !lo(o);) {
      if (Dt(o) && !Jl(o))
        return o;
      o = Vn(o)
    }
    return n
  }
  let r = nf(e, t);
  for (; r && Z1(r) && Jl(r);)
    r = nf(r, t);
  return r && lo(r) && Jl(r) && !Sc(r) ? n : r || J1(e) || n
}
const dx = async function (e) {
  const t = this.getOffsetParent || Xm
    , n = this.getDimensions
    , r = await n(e.floating);
  return {
    reference: cx(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  }
};
function fx(e) {
  return Mt(e).direction === "rtl"
}
const px = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nx,
  getDocumentElement: Xt,
  getClippingRect: ax,
  getOffsetParent: Xm,
  getElementRects: dx,
  getClientRects: rx,
  getDimensions: ux,
  getScale: Wr,
  isElement: Dt,
  isRTL: fx
};
function hx(e, t) {
  let n = null, r;
  const o = Xt(e);
  function i() {
    var l;
    clearTimeout(r),
      (l = n) == null || l.disconnect(),
      n = null
  }
  function s(l, a) {
    l === void 0 && (l = !1),
      a === void 0 && (a = 1),
      i();
    const { left: u, top: d, width: f, height: c } = e.getBoundingClientRect();
    if (l || t(),
      !f || !c)
      return;
    const v = Qi(d)
      , y = Qi(o.clientWidth - (u + f))
      , m = Qi(o.clientHeight - (d + c))
      , x = Qi(u)
      , p = {
        rootMargin: -v + "px " + -y + "px " + -m + "px " + -x + "px",
        threshold: rt(0, Un(1, a)) || 1
      };
    let g = !0;
    function E(S) {
      const k = S[0].intersectionRatio;
      if (k !== a) {
        if (!g)
          return s();
        k ? s(!1, k) : r = setTimeout(() => {
          s(!1, 1e-7)
        }
          , 1e3)
      }
      g = !1
    }
    try {
      n = new IntersectionObserver(E, {
        ...p,
        root: o.ownerDocument
      })
    } catch {
      n = new IntersectionObserver(E, p)
    }
    n.observe(e)
  }
  return s(!0),
    i
}
function mx(e, t, n, r) {
  r === void 0 && (r = {});
  const { ancestorScroll: o = !0, ancestorResize: i = !0, elementResize: s = typeof ResizeObserver == "function", layoutShift: l = typeof IntersectionObserver == "function", animationFrame: a = !1 } = r
    , u = bc(e)
    , d = o || i ? [...u ? ci(u) : [], ...ci(t)] : [];
  d.forEach(h => {
    o && h.addEventListener("scroll", n, {
      passive: !0
    }),
      i && h.addEventListener("resize", n)
  }
  );
  const f = u && l ? hx(u, n) : null;
  let c = -1
    , v = null;
  s && (v = new ResizeObserver(h => {
    let [p] = h;
    p && p.target === u && v && (v.unobserve(t),
      cancelAnimationFrame(c),
      c = requestAnimationFrame(() => {
        var g;
        (g = v) == null || g.observe(t)
      }
      )),
      n()
  }
  ),
    u && !a && v.observe(u),
    v.observe(t));
  let y, m = a ? gr(e) : null;
  a && x();
  function x() {
    const h = gr(e);
    m && (h.x !== m.x || h.y !== m.y || h.width !== m.width || h.height !== m.height) && n(),
      m = h,
      y = requestAnimationFrame(x)
  }
  return n(),
    () => {
      var h;
      d.forEach(p => {
        o && p.removeEventListener("scroll", n),
          i && p.removeEventListener("resize", n)
      }
      ),
        f == null || f(),
        (h = v) == null || h.disconnect(),
        v = null,
        a && cancelAnimationFrame(y)
    }
}
const gx = G1
  , vx = Y1
  , yx = H1
  , wx = q1
  , xx = Q1
  , rf = V1
  , Ex = X1
  , Sx = (e, t, n) => {
    const r = new Map
      , o = {
        platform: px,
        ...n
      }
      , i = {
        ...o.platform,
        _c: r
      };
    return W1(e, t, {
      ...o,
      platform: i
    })
  }
  ;
var us = typeof document < "u" ? w.useLayoutEffect : w.useEffect;
function Fs(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length,
        n !== t.length)
        return !1;
      for (r = n; r-- !== 0;)
        if (!Fs(e[r], t[r]))
          return !1;
      return !0
    }
    if (o = Object.keys(e),
      n = o.length,
      n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0;)
      if (!{}.hasOwnProperty.call(t, o[r]))
        return !1;
    for (r = n; r-- !== 0;) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !Fs(e[i], t[i]))
        return !1
    }
    return !0
  }
  return e !== e && t !== t
}
function qm(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function of(e, t) {
  const n = qm(e);
  return Math.round(t * n) / n
}
function ea(e) {
  const t = w.useRef(e);
  return us(() => {
    t.current = e
  }
  ),
    t
}
function Cx(e) {
  e === void 0 && (e = {});
  const { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: o, elements: { reference: i, floating: s } = {}, transform: l = !0, whileElementsMounted: a, open: u } = e
    , [d, f] = w.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1
    })
    , [c, v] = w.useState(r);
  Fs(c, r) || v(r);
  const [y, m] = w.useState(null)
    , [x, h] = w.useState(null)
    , p = w.useCallback(b => {
      b !== k.current && (k.current = b,
        m(b))
    }
      , [])
    , g = w.useCallback(b => {
      b !== P.current && (P.current = b,
        h(b))
    }
      , [])
    , E = i || y
    , S = s || x
    , k = w.useRef(null)
    , P = w.useRef(null)
    , T = w.useRef(d)
    , j = a != null
    , D = ea(a)
    , B = ea(o)
    , I = ea(u)
    , Q = w.useCallback(() => {
      if (!k.current || !P.current)
        return;
      const b = {
        placement: t,
        strategy: n,
        middleware: c
      };
      B.current && (b.platform = B.current),
        Sx(k.current, P.current, b).then(O => {
          const z = {
            ...O,
            isPositioned: I.current !== !1
          };
          N.current && !Fs(T.current, z) && (T.current = z,
            Ei.flushSync(() => {
              f(z)
            }
            ))
        }
        )
    }
      , [c, t, n, B, I]);
  us(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1,
      f(b => ({
        ...b,
        isPositioned: !1
      })))
  }
    , [u]);
  const N = w.useRef(!1);
  us(() => (N.current = !0,
    () => {
      N.current = !1
    }
  ), []),
    us(() => {
      if (E && (k.current = E),
        S && (P.current = S),
        E && S) {
        if (D.current)
          return D.current(E, S, Q);
        Q()
      }
    }
      , [E, S, Q, D, j]);
  const W = w.useMemo(() => ({
    reference: k,
    floating: P,
    setReference: p,
    setFloating: g
  }), [p, g])
    , V = w.useMemo(() => ({
      reference: E,
      floating: S
    }), [E, S])
    , G = w.useMemo(() => {
      const b = {
        position: n,
        left: 0,
        top: 0
      };
      if (!V.floating)
        return b;
      const O = of(V.floating, d.x)
        , z = of(V.floating, d.y);
      return l ? {
        ...b,
        transform: "translate(" + O + "px, " + z + "px)",
        ...qm(V.floating) >= 1.5 && {
          willChange: "transform"
        }
      } : {
        position: n,
        left: O,
        top: z
      }
    }
      , [n, l, V.floating, d.x, d.y]);
  return w.useMemo(() => ({
    ...d,
    update: Q,
    refs: W,
    elements: V,
    floatingStyles: G
  }), [d, Q, W, V, G])
}
const bx = e => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current")
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
      return r && t(r) ? r.current != null ? rf({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? rf({
        element: r,
        padding: o
      }).fn(n) : {}
    }
  }
}
  , kx = (e, t) => ({
    ...gx(e),
    options: [e, t]
  })
  , Px = (e, t) => ({
    ...vx(e),
    options: [e, t]
  })
  , Tx = (e, t) => ({
    ...Ex(e),
    options: [e, t]
  })
  , Rx = (e, t) => ({
    ...yx(e),
    options: [e, t]
  })
  , Ox = (e, t) => ({
    ...wx(e),
    options: [e, t]
  })
  , _x = (e, t) => ({
    ...xx(e),
    options: [e, t]
  })
  , Nx = (e, t) => ({
    ...bx(e),
    options: [e, t]
  });
var Ax = "Arrow"
  , Zm = w.forwardRef((e, t) => {
    const { children: n, width: r = 10, height: o = 5, ...i } = e;
    return C.jsx(qe.svg, {
      ...i,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : C.jsx("polygon", {
        points: "0,0 30,0 15,10"
      })
    })
  }
  );
Zm.displayName = Ax;
var Dx = Zm;
function Mx(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s)
      , a = n.length;
    n = [...n, s];
    function u(f) {
      const { scope: c, children: v, ...y } = f
        , m = (c == null ? void 0 : c[e][a]) || l
        , x = w.useMemo(() => y, Object.values(y));
      return C.jsx(m.Provider, {
        value: x,
        children: v
      })
    }
    function d(f, c) {
      const v = (c == null ? void 0 : c[e][a]) || l
        , y = w.useContext(v);
      if (y)
        return y;
      if (s !== void 0)
        return s;
      throw new Error(`\`${f}\` must be used within \`${i}\``)
    }
    return u.displayName = i + "Provider",
      [u, d]
  }
  const o = () => {
    const i = n.map(s => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({
        [`__scope${e}`]: {
          ...l,
          [e]: a
        }
      }), [l, a])
    }
  }
    ;
  return o.scopeName = e,
    [r, jx(o, ...t)]
}
function jx(...e) {
  const t = e[0];
  if (e.length === 1)
    return t;
  const n = () => {
    const r = e.map(o => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const f = a(i)[`__scope${u}`];
        return {
          ...l,
          ...f
        }
      }
        , {});
      return w.useMemo(() => ({
        [`__scope${t.scopeName}`]: s
      }), [s])
    }
  }
    ;
  return n.scopeName = t.scopeName,
    n
}
function Lx(e) {
  const [t, n] = w.useState(void 0);
  return mr(() => {
    if (e) {
      n({
        width: e.offsetWidth,
        height: e.offsetHeight
      });
      const r = new ResizeObserver(o => {
        if (!Array.isArray(o) || !o.length)
          return;
        const i = o[0];
        let s, l;
        if ("borderBoxSize" in i) {
          const a = i.borderBoxSize
            , u = Array.isArray(a) ? a[0] : a;
          s = u.inlineSize,
            l = u.blockSize
        } else
          s = e.offsetWidth,
            l = e.offsetHeight;
        n({
          width: s,
          height: l
        })
      }
      );
      return r.observe(e, {
        box: "border-box"
      }),
        () => r.unobserve(e)
    } else
      n(void 0)
  }
    , [e]),
    t
}
var Jm = "Popper"
  , [eg, tg] = Mx(Jm)
  , [RC, ng] = eg(Jm)
  , rg = "PopperAnchor"
  , og = w.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e
      , i = ng(rg, n)
      , s = w.useRef(null)
      , l = At(t, s);
    return w.useEffect(() => {
      i.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
      r ? null : C.jsx(qe.div, {
        ...o,
        ref: l
      })
  }
  );
og.displayName = rg;
var kc = "PopperContent"
  , [Fx, Ix] = eg(kc)
  , ig = w.forwardRef((e, t) => {
    var Ve, wt, xt, Ze, qt, Je;
    const { __scopePopper: n, side: r = "bottom", sideOffset: o = 0, align: i = "center", alignOffset: s = 0, arrowPadding: l = 0, avoidCollisions: a = !0, collisionBoundary: u = [], collisionPadding: d = 0, sticky: f = "partial", hideWhenDetached: c = !1, updatePositionStrategy: v = "optimized", onPlaced: y, ...m } = e
      , x = ng(kc, n)
      , [h, p] = w.useState(null)
      , g = At(t, jt => p(jt))
      , [E, S] = w.useState(null)
      , k = Lx(E)
      , P = (k == null ? void 0 : k.width) ?? 0
      , T = (k == null ? void 0 : k.height) ?? 0
      , j = r + (i !== "center" ? "-" + i : "")
      , D = typeof d == "number" ? d : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...d
      }
      , B = Array.isArray(u) ? u : [u]
      , I = B.length > 0
      , Q = {
        padding: D,
        boundary: B.filter($x),
        altBoundary: I
      }
      , { refs: N, floatingStyles: W, placement: V, isPositioned: G, middlewareData: b } = Cx({
        strategy: "fixed",
        placement: j,
        whileElementsMounted: (...jt) => mx(...jt, {
          animationFrame: v === "always"
        }),
        elements: {
          reference: x.anchor
        },
        middleware: [kx({
          mainAxis: o + T,
          alignmentAxis: s
        }), a && Px({
          mainAxis: !0,
          crossAxis: !1,
          limiter: f === "partial" ? Tx() : void 0,
          ...Q
        }), a && Rx({
          ...Q
        }), Ox({
          ...Q,
          apply: ({ elements: jt, rects: hn, availableWidth: Yn, availableHeight: Et }) => {
            const { width: Lt, height: Xn } = hn.reference
              , ve = jt.floating.style;
            ve.setProperty("--radix-popper-available-width", `${Yn}px`),
              ve.setProperty("--radix-popper-available-height", `${Et}px`),
              ve.setProperty("--radix-popper-anchor-width", `${Lt}px`),
              ve.setProperty("--radix-popper-anchor-height", `${Xn}px`)
          }
        }), E && Nx({
          element: E,
          padding: l
        }), Ux({
          arrowWidth: P,
          arrowHeight: T
        }), c && _x({
          strategy: "referenceHidden",
          ...Q
        })]
      })
      , [O, z] = ag(V)
      , L = Gt(y);
    mr(() => {
      G && (L == null || L())
    }
      , [G, L]);
    const $ = (Ve = b.arrow) == null ? void 0 : Ve.x
      , X = (wt = b.arrow) == null ? void 0 : wt.y
      , ee = ((xt = b.arrow) == null ? void 0 : xt.centerOffset) !== 0
      , [_e, q] = w.useState();
    return mr(() => {
      h && q(window.getComputedStyle(h).zIndex)
    }
      , [h]),
      C.jsx("div", {
        ref: N.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...W,
          transform: G ? W.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: _e,
          "--radix-popper-transform-origin": [(Ze = b.transformOrigin) == null ? void 0 : Ze.x, (qt = b.transformOrigin) == null ? void 0 : qt.y].join(" "),
          ...((Je = b.hide) == null ? void 0 : Je.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: e.dir,
        children: C.jsx(Fx, {
          scope: n,
          placedSide: O,
          onArrowChange: S,
          arrowX: $,
          arrowY: X,
          shouldHideArrow: ee,
          children: C.jsx(qe.div, {
            "data-side": O,
            "data-align": z,
            ...m,
            ref: g,
            style: {
              ...m.style,
              animation: G ? void 0 : "none"
            }
          })
        })
      })
  }
  );
ig.displayName = kc;
var sg = "PopperArrow"
  , zx = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
  }
  , lg = w.forwardRef(function (t, n) {
    const { __scopePopper: r, ...o } = t
      , i = Ix(sg, r)
      , s = zx[i.placedSide];
    return C.jsx("span", {
      ref: i.onArrowChange,
      style: {
        position: "absolute",
        left: i.arrowX,
        top: i.arrowY,
        [s]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0"
        }[i.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)"
        }[i.placedSide],
        visibility: i.shouldHideArrow ? "hidden" : void 0
      },
      children: C.jsx(Dx, {
        ...o,
        ref: n,
        style: {
          ...o.style,
          display: "block"
        }
      })
    })
  });
lg.displayName = sg;
function $x(e) {
  return e !== null
}
var Ux = e => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var x, h, p;
    const { placement: n, rects: r, middlewareData: o } = t
      , s = ((x = o.arrow) == null ? void 0 : x.centerOffset) !== 0
      , l = s ? 0 : e.arrowWidth
      , a = s ? 0 : e.arrowHeight
      , [u, d] = ag(n)
      , f = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[d]
      , c = (((h = o.arrow) == null ? void 0 : h.x) ?? 0) + l / 2
      , v = (((p = o.arrow) == null ? void 0 : p.y) ?? 0) + a / 2;
    let y = ""
      , m = "";
    return u === "bottom" ? (y = s ? f : `${c}px`,
      m = `${-a}px`) : u === "top" ? (y = s ? f : `${c}px`,
        m = `${r.floating.height + a}px`) : u === "right" ? (y = `${-a}px`,
          m = s ? f : `${v}px`) : u === "left" && (y = `${r.floating.width + a}px`,
            m = s ? f : `${v}px`),
    {
      data: {
        x: y,
        y: m
      }
    }
  }
});
function ag(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n]
}
var Bx = og
  , Wx = ig
  , Vx = lg
  , [pl, OC] = om("Tooltip", [tg])
  , Pc = tg()
  , ug = "TooltipProvider"
  , Hx = 700
  , sf = "tooltip.open"
  , [Qx, cg] = pl(ug)
  , dg = e => {
    const { __scopeTooltip: t, delayDuration: n = Hx, skipDelayDuration: r = 300, disableHoverableContent: o = !1, children: i } = e
      , [s, l] = w.useState(!0)
      , a = w.useRef(!1)
      , u = w.useRef(0);
    return w.useEffect(() => {
      const d = u.current;
      return () => window.clearTimeout(d)
    }
      , []),
      C.jsx(Qx, {
        scope: t,
        isOpenDelayed: s,
        delayDuration: n,
        onOpen: w.useCallback(() => {
          window.clearTimeout(u.current),
            l(!1)
        }
          , []),
        onClose: w.useCallback(() => {
          window.clearTimeout(u.current),
            u.current = window.setTimeout(() => l(!0), r)
        }
          , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: w.useCallback(d => {
          a.current = d
        }
          , []),
        disableHoverableContent: o,
        children: i
      })
  }
  ;
dg.displayName = ug;
var fg = "Tooltip"
  , [_C, hl] = pl(fg)
  , su = "TooltipTrigger"
  , Kx = w.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e
      , o = hl(su, n)
      , i = cg(su, n)
      , s = Pc(n)
      , l = w.useRef(null)
      , a = At(t, l, o.onTriggerChange)
      , u = w.useRef(!1)
      , d = w.useRef(!1)
      , f = w.useCallback(() => u.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", f), [f]),
      C.jsx(Bx, {
        asChild: !0,
        ...s,
        children: C.jsx(qe.button, {
          "aria-describedby": o.open ? o.contentId : void 0,
          "data-state": o.stateAttribute,
          ...r,
          ref: a,
          onPointerMove: Ce(e.onPointerMove, c => {
            c.pointerType !== "touch" && !d.current && !i.isPointerInTransitRef.current && (o.onTriggerEnter(),
              d.current = !0)
          }
          ),
          onPointerLeave: Ce(e.onPointerLeave, () => {
            o.onTriggerLeave(),
              d.current = !1
          }
          ),
          onPointerDown: Ce(e.onPointerDown, () => {
            u.current = !0,
              document.addEventListener("pointerup", f, {
                once: !0
              })
          }
          ),
          onFocus: Ce(e.onFocus, () => {
            u.current || o.onOpen()
          }
          ),
          onBlur: Ce(e.onBlur, o.onClose),
          onClick: Ce(e.onClick, o.onClose)
        })
      })
  }
  );
Kx.displayName = su;
var Gx = "TooltipPortal"
  , [NC, Yx] = pl(Gx, {
    forceMount: void 0
  })
  , ao = "TooltipContent"
  , pg = w.forwardRef((e, t) => {
    const n = Yx(ao, e.__scopeTooltip)
      , { forceMount: r = n.forceMount, side: o = "top", ...i } = e
      , s = hl(ao, e.__scopeTooltip);
    return C.jsx(hc, {
      present: r || s.open,
      children: s.disableHoverableContent ? C.jsx(hg, {
        side: o,
        ...i,
        ref: t
      }) : C.jsx(Xx, {
        side: o,
        ...i,
        ref: t
      })
    })
  }
  )
  , Xx = w.forwardRef((e, t) => {
    const n = hl(ao, e.__scopeTooltip)
      , r = cg(ao, e.__scopeTooltip)
      , o = w.useRef(null)
      , i = At(t, o)
      , [s, l] = w.useState(null)
      , { trigger: a, onClose: u } = n
      , d = o.current
      , { onPointerInTransitChange: f } = r
      , c = w.useCallback(() => {
        l(null),
          f(!1)
      }
        , [f])
      , v = w.useCallback((y, m) => {
        const x = y.currentTarget
          , h = {
            x: y.clientX,
            y: y.clientY
          }
          , p = eE(h, x.getBoundingClientRect())
          , g = tE(h, p)
          , E = nE(m.getBoundingClientRect())
          , S = oE([...g, ...E]);
        l(S),
          f(!0)
      }
        , [f]);
    return w.useEffect(() => () => c(), [c]),
      w.useEffect(() => {
        if (a && d) {
          const y = x => v(x, d)
            , m = x => v(x, a);
          return a.addEventListener("pointerleave", y),
            d.addEventListener("pointerleave", m),
            () => {
              a.removeEventListener("pointerleave", y),
                d.removeEventListener("pointerleave", m)
            }
        }
      }
        , [a, d, v, c]),
      w.useEffect(() => {
        if (s) {
          const y = m => {
            const x = m.target
              , h = {
                x: m.clientX,
                y: m.clientY
              }
              , p = (a == null ? void 0 : a.contains(x)) || (d == null ? void 0 : d.contains(x))
              , g = !rE(h, s);
            p ? c() : g && (c(),
              u())
          }
            ;
          return document.addEventListener("pointermove", y),
            () => document.removeEventListener("pointermove", y)
        }
      }
        , [a, d, s, u, c]),
      C.jsx(hg, {
        ...e,
        ref: i
      })
  }
  )
  , [qx, Zx] = pl(fg, {
    isInside: !1
  })
  , hg = w.forwardRef((e, t) => {
    const { __scopeTooltip: n, children: r, "aria-label": o, onEscapeKeyDown: i, onPointerDownOutside: s, ...l } = e
      , a = hl(ao, n)
      , u = Pc(n)
      , { onClose: d } = a;
    return w.useEffect(() => (document.addEventListener(sf, d),
      () => document.removeEventListener(sf, d)), [d]),
      w.useEffect(() => {
        if (a.trigger) {
          const f = c => {
            const v = c.target;
            v != null && v.contains(a.trigger) && d()
          }
            ;
          return window.addEventListener("scroll", f, {
            capture: !0
          }),
            () => window.removeEventListener("scroll", f, {
              capture: !0
            })
        }
      }
        , [a.trigger, d]),
      C.jsx(pc, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: f => f.preventDefault(),
        onDismiss: d,
        children: C.jsxs(Wx, {
          "data-state": a.stateAttribute,
          ...u,
          ...l,
          ref: t,
          style: {
            ...l.style,
            "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
          },
          children: [C.jsx(rm, {
            children: r
          }), C.jsx(qx, {
            scope: n,
            isInside: !0,
            children: C.jsx(q0, {
              id: a.contentId,
              role: "tooltip",
              children: o || r
            })
          })]
        })
      })
  }
  );
pg.displayName = ao;
var mg = "TooltipArrow"
  , Jx = w.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e
      , o = Pc(n);
    return Zx(mg, n).isInside ? null : C.jsx(Vx, {
      ...o,
      ...r,
      ref: t
    })
  }
  );
Jx.displayName = mg;
function eE(e, t) {
  const n = Math.abs(t.top - e.y)
    , r = Math.abs(t.bottom - e.y)
    , o = Math.abs(t.right - e.x)
    , i = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, i)) {
    case i:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable")
  }
}
function tE(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({
        x: e.x - n,
        y: e.y + n
      }, {
        x: e.x + n,
        y: e.y + n
      });
      break;
    case "bottom":
      r.push({
        x: e.x - n,
        y: e.y - n
      }, {
        x: e.x + n,
        y: e.y - n
      });
      break;
    case "left":
      r.push({
        x: e.x + n,
        y: e.y - n
      }, {
        x: e.x + n,
        y: e.y + n
      });
      break;
    case "right":
      r.push({
        x: e.x - n,
        y: e.y - n
      }, {
        x: e.x - n,
        y: e.y + n
      });
      break
  }
  return r
}
function nE(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [{
    x: o,
    y: t
  }, {
    x: n,
    y: t
  }, {
    x: n,
    y: r
  }, {
    x: o,
    y: r
  }]
}
function rE(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
    const l = t[i].x
      , a = t[i].y
      , u = t[s].x
      , d = t[s].y;
    a > r != d > r && n < (u - l) * (r - a) / (d - a) + l && (o = !o)
  }
  return o
}
function oE(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    iE(t)
}
function iE(e) {
  if (e.length <= 1)
    return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2;) {
      const i = t[t.length - 1]
        , s = t[t.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
        t.pop();
      else
        break
    }
    t.push(o)
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2;) {
      const i = n[n.length - 1]
        , s = n[n.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
        n.pop();
      else
        break
    }
    n.push(o)
  }
  return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var sE = dg
  , gg = pg;
const lE = sE
  , aE = w.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) => C.jsx(gg, {
    ref: r,
    sideOffset: t,
    className: Gn("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
  }));
aE.displayName = gg.displayName;
var ml = class {
  constructor() {
    this.listeners = new Set,
      this.subscribe = this.subscribe.bind(this)
  }
  subscribe(e) {
    return this.listeners.add(e),
      this.onSubscribe(),
      () => {
        this.listeners.delete(e),
          this.onUnsubscribe()
      }
  }
  hasListeners() {
    return this.listeners.size > 0
  }
  onSubscribe() { }
  onUnsubscribe() { }
}
  , gl = typeof window > "u" || "Deno" in globalThis;
function kt() { }
function uE(e, t) {
  return typeof e == "function" ? e(t) : e
}
function cE(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function dE(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0)
}
function lf(e, t) {
  return typeof e == "function" ? e(t) : e
}
function fE(e, t) {
  return typeof e == "function" ? e(t) : e
}
function af(e, t) {
  const { type: n = "all", exact: r, fetchStatus: o, predicate: i, queryKey: s, stale: l } = e;
  if (s) {
    if (r) {
      if (t.queryHash !== Tc(s, t.options))
        return !1
    } else if (!fi(t.queryKey, s))
      return !1
  }
  if (n !== "all") {
    const a = t.isActive();
    if (n === "active" && !a || n === "inactive" && a)
      return !1
  }
  return !(typeof l == "boolean" && t.isStale() !== l || o && o !== t.state.fetchStatus || i && !i(t))
}
function uf(e, t) {
  const { exact: n, status: r, predicate: o, mutationKey: i } = e;
  if (i) {
    if (!t.options.mutationKey)
      return !1;
    if (n) {
      if (di(t.options.mutationKey) !== di(i))
        return !1
    } else if (!fi(t.options.mutationKey, i))
      return !1
  }
  return !(r && t.state.status !== r || o && !o(t))
}
function Tc(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || di)(e)
}
function di(e) {
  return JSON.stringify(e, (t, n) => lu(n) ? Object.keys(n).sort().reduce((r, o) => (r[o] = n[o],
    r), {}) : n)
}
function fi(e, t) {
  return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? !Object.keys(t).some(n => !fi(e[n], t[n])) : !1
}
function vg(e, t) {
  if (e === t)
    return e;
  const n = cf(e) && cf(t);
  if (n || lu(e) && lu(t)) {
    const r = n ? e : Object.keys(e)
      , o = r.length
      , i = n ? t : Object.keys(t)
      , s = i.length
      , l = n ? [] : {};
    let a = 0;
    for (let u = 0; u < s; u++) {
      const d = n ? u : i[u];
      (!n && r.includes(d) || n) && e[d] === void 0 && t[d] === void 0 ? (l[d] = void 0,
        a++) : (l[d] = vg(e[d], t[d]),
          l[d] === e[d] && e[d] !== void 0 && a++)
    }
    return o === s && a === o ? e : l
  }
  return t
}
function cf(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length
}
function lu(e) {
  if (!df(e))
    return !1;
  const t = e.constructor;
  if (t === void 0)
    return !0;
  const n = t.prototype;
  return !(!df(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function df(e) {
  return Object.prototype.toString.call(e) === "[object Object]"
}
function pE(e) {
  return new Promise(t => {
    setTimeout(t, e)
  }
  )
}
function hE(e, t, n) {
  return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? vg(e, t) : t
}
function mE(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r
}
function gE(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r
}
var Rc = Symbol();
function yg(e, t) {
  return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Rc ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var or, Cn, Hr, Mf, vE = (Mf = class extends ml {
  constructor() {
    super();
    te(this, or);
    te(this, Cn);
    te(this, Hr);
    Y(this, Hr, t => {
      if (!gl && window.addEventListener) {
        const n = () => t();
        return window.addEventListener("visibilitychange", n, !1),
          () => {
            window.removeEventListener("visibilitychange", n)
          }
      }
    }
    )
  }
  onSubscribe() {
    R(this, Cn) || this.setEventListener(R(this, Hr))
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || ((t = R(this, Cn)) == null || t.call(this),
      Y(this, Cn, void 0))
  }
  setEventListener(t) {
    var n;
    Y(this, Hr, t),
      (n = R(this, Cn)) == null || n.call(this),
      Y(this, Cn, t(r => {
        typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
      }
      ))
  }
  setFocused(t) {
    R(this, or) !== t && (Y(this, or, t),
      this.onFocus())
  }
  onFocus() {
    const t = this.isFocused();
    this.listeners.forEach(n => {
      n(t)
    }
    )
  }
  isFocused() {
    var t;
    return typeof R(this, or) == "boolean" ? R(this, or) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
  }
}
  ,
  or = new WeakMap,
  Cn = new WeakMap,
  Hr = new WeakMap,
  Mf), wg = new vE, Qr, bn, Kr, jf, yE = (jf = class extends ml {
    constructor() {
      super();
      te(this, Qr, !0);
      te(this, bn);
      te(this, Kr);
      Y(this, Kr, t => {
        if (!gl && window.addEventListener) {
          const n = () => t(!0)
            , r = () => t(!1);
          return window.addEventListener("online", n, !1),
            window.addEventListener("offline", r, !1),
            () => {
              window.removeEventListener("online", n),
                window.removeEventListener("offline", r)
            }
        }
      }
      )
    }
    onSubscribe() {
      R(this, bn) || this.setEventListener(R(this, Kr))
    }
    onUnsubscribe() {
      var t;
      this.hasListeners() || ((t = R(this, bn)) == null || t.call(this),
        Y(this, bn, void 0))
    }
    setEventListener(t) {
      var n;
      Y(this, Kr, t),
        (n = R(this, bn)) == null || n.call(this),
        Y(this, bn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
      R(this, Qr) !== t && (Y(this, Qr, t),
        this.listeners.forEach(r => {
          r(t)
        }
        ))
    }
    isOnline() {
      return R(this, Qr)
    }
  }
    ,
    Qr = new WeakMap,
    bn = new WeakMap,
    Kr = new WeakMap,
    jf), Is = new yE;
function wE() {
  let e, t;
  const n = new Promise((o, i) => {
    e = o,
      t = i
  }
  );
  n.status = "pending",
    n.catch(() => { }
    );
  function r(o) {
    Object.assign(n, o),
      delete n.resolve,
      delete n.reject
  }
  return n.resolve = o => {
    r({
      status: "fulfilled",
      value: o
    }),
      e(o)
  }
    ,
    n.reject = o => {
      r({
        status: "rejected",
        reason: o
      }),
        t(o)
    }
    ,
    n
}
function xE(e) {
  return Math.min(1e3 * 2 ** e, 3e4)
}
function xg(e) {
  return (e ?? "online") === "online" ? Is.isOnline() : !0
}
var Eg = class extends Error {
  constructor(e) {
    super("CancelledError"),
      this.revert = e == null ? void 0 : e.revert,
      this.silent = e == null ? void 0 : e.silent
  }
}
  ;
function ta(e) {
  return e instanceof Eg
}
function Sg(e) {
  let t = !1, n = 0, r = !1, o;
  const i = wE()
    , s = m => {
      var x;
      r || (c(new Eg(m)),
        (x = e.abort) == null || x.call(e))
    }
    , l = () => {
      t = !0
    }
    , a = () => {
      t = !1
    }
    , u = () => wg.isFocused() && (e.networkMode === "always" || Is.isOnline()) && e.canRun()
    , d = () => xg(e.networkMode) && e.canRun()
    , f = m => {
      var x;
      r || (r = !0,
        (x = e.onSuccess) == null || x.call(e, m),
        o == null || o(),
        i.resolve(m))
    }
    , c = m => {
      var x;
      r || (r = !0,
        (x = e.onError) == null || x.call(e, m),
        o == null || o(),
        i.reject(m))
    }
    , v = () => new Promise(m => {
      var x;
      o = h => {
        (r || u()) && m(h)
      }
        ,
        (x = e.onPause) == null || x.call(e)
    }
    ).then(() => {
      var m;
      o = void 0,
        r || (m = e.onContinue) == null || m.call(e)
    }
    )
    , y = () => {
      if (r)
        return;
      let m;
      const x = n === 0 ? e.initialPromise : void 0;
      try {
        m = x ?? e.fn()
      } catch (h) {
        m = Promise.reject(h)
      }
      Promise.resolve(m).then(f).catch(h => {
        var k;
        if (r)
          return;
        const p = e.retry ?? (gl ? 0 : 3)
          , g = e.retryDelay ?? xE
          , E = typeof g == "function" ? g(n, h) : g
          , S = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, h);
        if (t || !S) {
          c(h);
          return
        }
        n++,
          (k = e.onFail) == null || k.call(e, n, h),
          pE(E).then(() => u() ? void 0 : v()).then(() => {
            t ? c(h) : y()
          }
          )
      }
      )
    }
    ;
  return {
    promise: i,
    cancel: s,
    continue: () => (o == null || o(),
      i),
    cancelRetry: l,
    continueRetry: a,
    canStart: d,
    start: () => (d() ? y() : v().then(y),
      i)
  }
}
function EE() {
  let e = []
    , t = 0
    , n = l => {
      l()
    }
    , r = l => {
      l()
    }
    , o = l => setTimeout(l, 0);
  const i = l => {
    t ? e.push(l) : o(() => {
      n(l)
    }
    )
  }
    , s = () => {
      const l = e;
      e = [],
        l.length && o(() => {
          r(() => {
            l.forEach(a => {
              n(a)
            }
            )
          }
          )
        }
        )
    }
    ;
  return {
    batch: l => {
      let a;
      t++;
      try {
        a = l()
      } finally {
        t--,
          t || s()
      }
      return a
    }
    ,
    batchCalls: l => (...a) => {
      i(() => {
        l(...a)
      }
      )
    }
    ,
    schedule: i,
    setNotifyFunction: l => {
      n = l
    }
    ,
    setBatchNotifyFunction: l => {
      r = l
    }
    ,
    setScheduler: l => {
      o = l
    }
  }
}
var $e = EE(), ir, Lf, Cg = (Lf = class {
  constructor() {
    te(this, ir)
  }
  destroy() {
    this.clearGcTimeout()
  }
  scheduleGc() {
    this.clearGcTimeout(),
      cE(this.gcTime) && Y(this, ir, setTimeout(() => {
        this.optionalRemove()
      }
        , this.gcTime))
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (gl ? 1 / 0 : 5 * 60 * 1e3))
  }
  clearGcTimeout() {
    R(this, ir) && (clearTimeout(R(this, ir)),
      Y(this, ir, void 0))
  }
}
  ,
  ir = new WeakMap,
  Lf), Gr, Yr, ft, je, hi, sr, Pt, en, Ff, SE = (Ff = class extends Cg {
    constructor(t) {
      super();
      te(this, Pt);
      te(this, Gr);
      te(this, Yr);
      te(this, ft);
      te(this, je);
      te(this, hi);
      te(this, sr);
      Y(this, sr, !1),
        Y(this, hi, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        Y(this, ft, t.cache),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        Y(this, Gr, bE(this.options)),
        this.state = t.state ?? R(this, Gr),
        this.scheduleGc()
    }
    get meta() {
      return this.options.meta
    }
    get promise() {
      var t;
      return (t = R(this, je)) == null ? void 0 : t.promise
    }
    setOptions(t) {
      this.options = {
        ...R(this, hi),
        ...t
      },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
      !this.observers.length && this.state.fetchStatus === "idle" && R(this, ft).remove(this)
    }
    setData(t, n) {
      const r = hE(this.state.data, t, this.options);
      return Ae(this, Pt, en).call(this, {
        data: r,
        type: "success",
        dataUpdatedAt: n == null ? void 0 : n.updatedAt,
        manual: n == null ? void 0 : n.manual
      }),
        r
    }
    setState(t, n) {
      Ae(this, Pt, en).call(this, {
        type: "setState",
        state: t,
        setStateOptions: n
      })
    }
    cancel(t) {
      var r, o;
      const n = (r = R(this, je)) == null ? void 0 : r.promise;
      return (o = R(this, je)) == null || o.cancel(t),
        n ? n.then(kt).catch(kt) : Promise.resolve()
    }
    destroy() {
      super.destroy(),
        this.cancel({
          silent: !0
        })
    }
    reset() {
      this.destroy(),
        this.setState(R(this, Gr))
    }
    isActive() {
      return this.observers.some(t => fE(t.options.enabled, this) !== !1)
    }
    isDisabled() {
      return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Rc || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStale() {
      return this.state.isInvalidated ? !0 : this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0
    }
    isStaleByTime(t = 0) {
      return this.state.isInvalidated || this.state.data === void 0 || !dE(this.state.dataUpdatedAt, t)
    }
    onFocus() {
      var n;
      const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
      t == null || t.refetch({
        cancelRefetch: !1
      }),
        (n = R(this, je)) == null || n.continue()
    }
    onOnline() {
      var n;
      const t = this.observers.find(r => r.shouldFetchOnReconnect());
      t == null || t.refetch({
        cancelRefetch: !1
      }),
        (n = R(this, je)) == null || n.continue()
    }
    addObserver(t) {
      this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        R(this, ft).notify({
          type: "observerAdded",
          query: this,
          observer: t
        }))
    }
    removeObserver(t) {
      this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (R(this, je) && (R(this, sr) ? R(this, je).cancel({
          revert: !0
        }) : R(this, je).cancelRetry()),
          this.scheduleGc()),
        R(this, ft).notify({
          type: "observerRemoved",
          query: this,
          observer: t
        }))
    }
    getObserversCount() {
      return this.observers.length
    }
    invalidate() {
      this.state.isInvalidated || Ae(this, Pt, en).call(this, {
        type: "invalidate"
      })
    }
    fetch(t, n) {
      var a, u, d;
      if (this.state.fetchStatus !== "idle") {
        if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
          this.cancel({
            silent: !0
          });
        else if (R(this, je))
          return R(this, je).continueRetry(),
            R(this, je).promise
      }
      if (t && this.setOptions(t),
        !this.options.queryFn) {
        const f = this.observers.find(c => c.options.queryFn);
        f && this.setOptions(f.options)
      }
      const r = new AbortController
        , o = f => {
          Object.defineProperty(f, "signal", {
            enumerable: !0,
            get: () => (Y(this, sr, !0),
              r.signal)
          })
        }
        , i = () => {
          const f = yg(this.options, n)
            , c = {
              queryKey: this.queryKey,
              meta: this.meta
            };
          return o(c),
            Y(this, sr, !1),
            this.options.persister ? this.options.persister(f, c, this) : f(c)
        }
        , s = {
          fetchOptions: n,
          options: this.options,
          queryKey: this.queryKey,
          state: this.state,
          fetchFn: i
        };
      o(s),
        (a = this.options.behavior) == null || a.onFetch(s, this),
        Y(this, Yr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((u = s.fetchOptions) == null ? void 0 : u.meta)) && Ae(this, Pt, en).call(this, {
          type: "fetch",
          meta: (d = s.fetchOptions) == null ? void 0 : d.meta
        });
      const l = f => {
        var c, v, y, m;
        ta(f) && f.silent || Ae(this, Pt, en).call(this, {
          type: "error",
          error: f
        }),
          ta(f) || ((v = (c = R(this, ft).config).onError) == null || v.call(c, f, this),
            (m = (y = R(this, ft).config).onSettled) == null || m.call(y, this.state.data, f, this)),
          this.scheduleGc()
      }
        ;
      return Y(this, je, Sg({
        initialPromise: n == null ? void 0 : n.initialPromise,
        fn: s.fetchFn,
        abort: r.abort.bind(r),
        onSuccess: f => {
          var c, v, y, m;
          if (f === void 0) {
            l(new Error(`${this.queryHash} data is undefined`));
            return
          }
          try {
            this.setData(f)
          } catch (x) {
            l(x);
            return
          }
          (v = (c = R(this, ft).config).onSuccess) == null || v.call(c, f, this),
            (m = (y = R(this, ft).config).onSettled) == null || m.call(y, f, this.state.error, this),
            this.scheduleGc()
        }
        ,
        onError: l,
        onFail: (f, c) => {
          Ae(this, Pt, en).call(this, {
            type: "failed",
            failureCount: f,
            error: c
          })
        }
        ,
        onPause: () => {
          Ae(this, Pt, en).call(this, {
            type: "pause"
          })
        }
        ,
        onContinue: () => {
          Ae(this, Pt, en).call(this, {
            type: "continue"
          })
        }
        ,
        retry: s.options.retry,
        retryDelay: s.options.retryDelay,
        networkMode: s.options.networkMode,
        canRun: () => !0
      })),
        R(this, je).start()
    }
  }
    ,
    Gr = new WeakMap,
    Yr = new WeakMap,
    ft = new WeakMap,
    je = new WeakMap,
    hi = new WeakMap,
    sr = new WeakMap,
    Pt = new WeakSet,
    en = function (t) {
      const n = r => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error
            };
          case "pause":
            return {
              ...r,
              fetchStatus: "paused"
            };
          case "continue":
            return {
              ...r,
              fetchStatus: "fetching"
            };
          case "fetch":
            return {
              ...r,
              ...CE(r.data, this.options),
              fetchMeta: t.meta ?? null
            };
          case "success":
            return {
              ...r,
              data: t.data,
              dataUpdateCount: r.dataUpdateCount + 1,
              dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...!t.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null
              }
            };
          case "error":
            const o = t.error;
            return ta(o) && o.revert && R(this, Yr) ? {
              ...R(this, Yr),
              fetchStatus: "idle"
            } : {
              ...r,
              error: o,
              errorUpdateCount: r.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: r.fetchFailureCount + 1,
              fetchFailureReason: o,
              fetchStatus: "idle",
              status: "error"
            };
          case "invalidate":
            return {
              ...r,
              isInvalidated: !0
            };
          case "setState":
            return {
              ...r,
              ...t.state
            }
        }
      }
        ;
      this.state = n(this.state),
        $e.batch(() => {
          this.observers.forEach(r => {
            r.onQueryUpdate()
          }
          ),
            R(this, ft).notify({
              query: this,
              type: "updated",
              action: t
            })
        }
        )
    }
    ,
    Ff);
function CE(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: xg(t.networkMode) ? "fetching" : "paused",
    ...e === void 0 && {
      error: null,
      status: "pending"
    }
  }
}
function bE(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
    , n = t !== void 0
    , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle"
  }
}
var Bt, If, kE = (If = class extends ml {
  constructor(t = {}) {
    super();
    te(this, Bt);
    this.config = t,
      Y(this, Bt, new Map)
  }
  build(t, n, r) {
    const o = n.queryKey
      , i = n.queryHash ?? Tc(o, n);
    let s = this.get(i);
    return s || (s = new SE({
      cache: this,
      queryKey: o,
      queryHash: i,
      options: t.defaultQueryOptions(n),
      state: r,
      defaultOptions: t.getQueryDefaults(o)
    }),
      this.add(s)),
      s
  }
  add(t) {
    R(this, Bt).has(t.queryHash) || (R(this, Bt).set(t.queryHash, t),
      this.notify({
        type: "added",
        query: t
      }))
  }
  remove(t) {
    const n = R(this, Bt).get(t.queryHash);
    n && (t.destroy(),
      n === t && R(this, Bt).delete(t.queryHash),
      this.notify({
        type: "removed",
        query: t
      }))
  }
  clear() {
    $e.batch(() => {
      this.getAll().forEach(t => {
        this.remove(t)
      }
      )
    }
    )
  }
  get(t) {
    return R(this, Bt).get(t)
  }
  getAll() {
    return [...R(this, Bt).values()]
  }
  find(t) {
    const n = {
      exact: !0,
      ...t
    };
    return this.getAll().find(r => af(n, r))
  }
  findAll(t = {}) {
    const n = this.getAll();
    return Object.keys(t).length > 0 ? n.filter(r => af(t, r)) : n
  }
  notify(t) {
    $e.batch(() => {
      this.listeners.forEach(n => {
        n(t)
      }
      )
    }
    )
  }
  onFocus() {
    $e.batch(() => {
      this.getAll().forEach(t => {
        t.onFocus()
      }
      )
    }
    )
  }
  onOnline() {
    $e.batch(() => {
      this.getAll().forEach(t => {
        t.onOnline()
      }
      )
    }
    )
  }
}
  ,
  Bt = new WeakMap,
  If), Wt, Ie, lr, Vt, yn, zf, PE = (zf = class extends Cg {
    constructor(t) {
      super();
      te(this, Vt);
      te(this, Wt);
      te(this, Ie);
      te(this, lr);
      this.mutationId = t.mutationId,
        Y(this, Ie, t.mutationCache),
        Y(this, Wt, []),
        this.state = t.state || TE(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
      this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
      return this.options.meta
    }
    addObserver(t) {
      R(this, Wt).includes(t) || (R(this, Wt).push(t),
        this.clearGcTimeout(),
        R(this, Ie).notify({
          type: "observerAdded",
          mutation: this,
          observer: t
        }))
    }
    removeObserver(t) {
      Y(this, Wt, R(this, Wt).filter(n => n !== t)),
        this.scheduleGc(),
        R(this, Ie).notify({
          type: "observerRemoved",
          mutation: this,
          observer: t
        })
    }
    optionalRemove() {
      R(this, Wt).length || (this.state.status === "pending" ? this.scheduleGc() : R(this, Ie).remove(this))
    }
    continue() {
      var t;
      return ((t = R(this, lr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
      var o, i, s, l, a, u, d, f, c, v, y, m, x, h, p, g, E, S, k, P;
      Y(this, lr, Sg({
        fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
        onFail: (T, j) => {
          Ae(this, Vt, yn).call(this, {
            type: "failed",
            failureCount: T,
            error: j
          })
        }
        ,
        onPause: () => {
          Ae(this, Vt, yn).call(this, {
            type: "pause"
          })
        }
        ,
        onContinue: () => {
          Ae(this, Vt, yn).call(this, {
            type: "continue"
          })
        }
        ,
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => R(this, Ie).canRun(this)
      }));
      const n = this.state.status === "pending"
        , r = !R(this, lr).canStart();
      try {
        if (!n) {
          Ae(this, Vt, yn).call(this, {
            type: "pending",
            variables: t,
            isPaused: r
          }),
            await ((i = (o = R(this, Ie).config).onMutate) == null ? void 0 : i.call(o, t, this));
          const j = await ((l = (s = this.options).onMutate) == null ? void 0 : l.call(s, t));
          j !== this.state.context && Ae(this, Vt, yn).call(this, {
            type: "pending",
            context: j,
            variables: t,
            isPaused: r
          })
        }
        const T = await R(this, lr).start();
        return await ((u = (a = R(this, Ie).config).onSuccess) == null ? void 0 : u.call(a, T, t, this.state.context, this)),
          await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, T, t, this.state.context)),
          await ((v = (c = R(this, Ie).config).onSettled) == null ? void 0 : v.call(c, T, null, this.state.variables, this.state.context, this)),
          await ((m = (y = this.options).onSettled) == null ? void 0 : m.call(y, T, null, t, this.state.context)),
          Ae(this, Vt, yn).call(this, {
            type: "success",
            data: T
          }),
          T
      } catch (T) {
        try {
          throw await ((h = (x = R(this, Ie).config).onError) == null ? void 0 : h.call(x, T, t, this.state.context, this)),
          await ((g = (p = this.options).onError) == null ? void 0 : g.call(p, T, t, this.state.context)),
          await ((S = (E = R(this, Ie).config).onSettled) == null ? void 0 : S.call(E, void 0, T, this.state.variables, this.state.context, this)),
          await ((P = (k = this.options).onSettled) == null ? void 0 : P.call(k, void 0, T, t, this.state.context)),
          T
        } finally {
          Ae(this, Vt, yn).call(this, {
            type: "error",
            error: T
          })
        }
      } finally {
        R(this, Ie).runNext(this)
      }
    }
  }
    ,
    Wt = new WeakMap,
    Ie = new WeakMap,
    lr = new WeakMap,
    Vt = new WeakSet,
    yn = function (t) {
      const n = r => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              failureCount: t.failureCount,
              failureReason: t.error
            };
          case "pause":
            return {
              ...r,
              isPaused: !0
            };
          case "continue":
            return {
              ...r,
              isPaused: !1
            };
          case "pending":
            return {
              ...r,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now()
            };
          case "success":
            return {
              ...r,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1
            };
          case "error":
            return {
              ...r,
              data: void 0,
              error: t.error,
              failureCount: r.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error"
            }
        }
      }
        ;
      this.state = n(this.state),
        $e.batch(() => {
          R(this, Wt).forEach(r => {
            r.onMutationUpdate(t)
          }
          ),
            R(this, Ie).notify({
              mutation: this,
              type: "updated",
              action: t
            })
        }
        )
    }
    ,
    zf);
function TE() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  }
}
var et, mi, $f, RE = ($f = class extends ml {
  constructor(t = {}) {
    super();
    te(this, et);
    te(this, mi);
    this.config = t,
      Y(this, et, new Map),
      Y(this, mi, Date.now())
  }
  build(t, n, r) {
    const o = new PE({
      mutationCache: this,
      mutationId: ++ki(this, mi)._,
      options: t.defaultMutationOptions(n),
      state: r
    });
    return this.add(o),
      o
  }
  add(t) {
    const n = Ki(t)
      , r = R(this, et).get(n) ?? [];
    r.push(t),
      R(this, et).set(n, r),
      this.notify({
        type: "added",
        mutation: t
      })
  }
  remove(t) {
    var r;
    const n = Ki(t);
    if (R(this, et).has(n)) {
      const o = (r = R(this, et).get(n)) == null ? void 0 : r.filter(i => i !== t);
      o && (o.length === 0 ? R(this, et).delete(n) : R(this, et).set(n, o))
    }
    this.notify({
      type: "removed",
      mutation: t
    })
  }
  canRun(t) {
    var r;
    const n = (r = R(this, et).get(Ki(t))) == null ? void 0 : r.find(o => o.state.status === "pending");
    return !n || n === t
  }
  runNext(t) {
    var r;
    const n = (r = R(this, et).get(Ki(t))) == null ? void 0 : r.find(o => o !== t && o.state.isPaused);
    return (n == null ? void 0 : n.continue()) ?? Promise.resolve()
  }
  clear() {
    $e.batch(() => {
      this.getAll().forEach(t => {
        this.remove(t)
      }
      )
    }
    )
  }
  getAll() {
    return [...R(this, et).values()].flat()
  }
  find(t) {
    const n = {
      exact: !0,
      ...t
    };
    return this.getAll().find(r => uf(n, r))
  }
  findAll(t = {}) {
    return this.getAll().filter(n => uf(t, n))
  }
  notify(t) {
    $e.batch(() => {
      this.listeners.forEach(n => {
        n(t)
      }
      )
    }
    )
  }
  resumePausedMutations() {
    const t = this.getAll().filter(n => n.state.isPaused);
    return $e.batch(() => Promise.all(t.map(n => n.continue().catch(kt))))
  }
}
  ,
  et = new WeakMap,
  mi = new WeakMap,
  $f);
function Ki(e) {
  var t;
  return ((t = e.options.scope) == null ? void 0 : t.id) ?? String(e.mutationId)
}
function ff(e) {
  return {
    onFetch: (t, n) => {
      var d, f, c, v, y;
      const r = t.options
        , o = (c = (f = (d = t.fetchOptions) == null ? void 0 : d.meta) == null ? void 0 : f.fetchMore) == null ? void 0 : c.direction
        , i = ((v = t.state.data) == null ? void 0 : v.pages) || []
        , s = ((y = t.state.data) == null ? void 0 : y.pageParams) || [];
      let l = {
        pages: [],
        pageParams: []
      }
        , a = 0;
      const u = async () => {
        let m = !1;
        const x = g => {
          Object.defineProperty(g, "signal", {
            enumerable: !0,
            get: () => (t.signal.aborted ? m = !0 : t.signal.addEventListener("abort", () => {
              m = !0
            }
            ),
              t.signal)
          })
        }
          , h = yg(t.options, t.fetchOptions)
          , p = async (g, E, S) => {
            if (m)
              return Promise.reject();
            if (E == null && g.pages.length)
              return Promise.resolve(g);
            const k = {
              queryKey: t.queryKey,
              pageParam: E,
              direction: S ? "backward" : "forward",
              meta: t.options.meta
            };
            x(k);
            const P = await h(k)
              , { maxPages: T } = t.options
              , j = S ? gE : mE;
            return {
              pages: j(g.pages, P, T),
              pageParams: j(g.pageParams, E, T)
            }
          }
          ;
        if (o && i.length) {
          const g = o === "backward"
            , E = g ? OE : pf
            , S = {
              pages: i,
              pageParams: s
            }
            , k = E(r, S);
          l = await p(S, k, g)
        } else {
          const g = e ?? i.length;
          do {
            const E = a === 0 ? s[0] ?? r.initialPageParam : pf(r, l);
            if (a > 0 && E == null)
              break;
            l = await p(l, E),
              a++
          } while (a < g)
        }
        return l
      }
        ;
      t.options.persister ? t.fetchFn = () => {
        var m, x;
        return (x = (m = t.options).persister) == null ? void 0 : x.call(m, u, {
          queryKey: t.queryKey,
          meta: t.options.meta,
          signal: t.signal
        }, n)
      }
        : t.fetchFn = u
    }
  }
}
function pf(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function OE(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ye, kn, Pn, Xr, qr, Tn, Zr, Jr, Uf, _E = (Uf = class {
  constructor(e = {}) {
    te(this, ye);
    te(this, kn);
    te(this, Pn);
    te(this, Xr);
    te(this, qr);
    te(this, Tn);
    te(this, Zr);
    te(this, Jr);
    Y(this, ye, e.queryCache || new kE),
      Y(this, kn, e.mutationCache || new RE),
      Y(this, Pn, e.defaultOptions || {}),
      Y(this, Xr, new Map),
      Y(this, qr, new Map),
      Y(this, Tn, 0)
  }
  mount() {
    ki(this, Tn)._++,
      R(this, Tn) === 1 && (Y(this, Zr, wg.subscribe(async e => {
        e && (await this.resumePausedMutations(),
          R(this, ye).onFocus())
      }
      )),
        Y(this, Jr, Is.subscribe(async e => {
          e && (await this.resumePausedMutations(),
            R(this, ye).onOnline())
        }
        )))
  }
  unmount() {
    var e, t;
    ki(this, Tn)._--,
      R(this, Tn) === 0 && ((e = R(this, Zr)) == null || e.call(this),
        Y(this, Zr, void 0),
        (t = R(this, Jr)) == null || t.call(this),
        Y(this, Jr, void 0))
  }
  isFetching(e) {
    return R(this, ye).findAll({
      ...e,
      fetchStatus: "fetching"
    }).length
  }
  isMutating(e) {
    return R(this, kn).findAll({
      ...e,
      status: "pending"
    }).length
  }
  getQueryData(e) {
    var n;
    const t = this.defaultQueryOptions({
      queryKey: e
    });
    return (n = R(this, ye).get(t.queryHash)) == null ? void 0 : n.state.data
  }
  ensureQueryData(e) {
    const t = this.getQueryData(e.queryKey);
    if (t === void 0)
      return this.fetchQuery(e);
    {
      const n = this.defaultQueryOptions(e)
        , r = R(this, ye).build(this, n);
      return e.revalidateIfStale && r.isStaleByTime(lf(n.staleTime, r)) && this.prefetchQuery(n),
        Promise.resolve(t)
    }
  }
  getQueriesData(e) {
    return R(this, ye).findAll(e).map(({ queryKey: t, state: n }) => {
      const r = n.data;
      return [t, r]
    }
    )
  }
  setQueryData(e, t, n) {
    const r = this.defaultQueryOptions({
      queryKey: e
    })
      , o = R(this, ye).get(r.queryHash)
      , i = o == null ? void 0 : o.state.data
      , s = uE(t, i);
    if (s !== void 0)
      return R(this, ye).build(this, r).setData(s, {
        ...n,
        manual: !0
      })
  }
  setQueriesData(e, t, n) {
    return $e.batch(() => R(this, ye).findAll(e).map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)]))
  }
  getQueryState(e) {
    var n;
    const t = this.defaultQueryOptions({
      queryKey: e
    });
    return (n = R(this, ye).get(t.queryHash)) == null ? void 0 : n.state
  }
  removeQueries(e) {
    const t = R(this, ye);
    $e.batch(() => {
      t.findAll(e).forEach(n => {
        t.remove(n)
      }
      )
    }
    )
  }
  resetQueries(e, t) {
    const n = R(this, ye)
      , r = {
        type: "active",
        ...e
      };
    return $e.batch(() => (n.findAll(e).forEach(o => {
      o.reset()
    }
    ),
      this.refetchQueries(r, t)))
  }
  cancelQueries(e = {}, t = {}) {
    const n = {
      revert: !0,
      ...t
    }
      , r = $e.batch(() => R(this, ye).findAll(e).map(o => o.cancel(n)));
    return Promise.all(r).then(kt).catch(kt)
  }
  invalidateQueries(e = {}, t = {}) {
    return $e.batch(() => {
      if (R(this, ye).findAll(e).forEach(r => {
        r.invalidate()
      }
      ),
        e.refetchType === "none")
        return Promise.resolve();
      const n = {
        ...e,
        type: e.refetchType ?? e.type ?? "active"
      };
      return this.refetchQueries(n, t)
    }
    )
  }
  refetchQueries(e = {}, t) {
    const n = {
      ...t,
      cancelRefetch: (t == null ? void 0 : t.cancelRefetch) ?? !0
    }
      , r = $e.batch(() => R(this, ye).findAll(e).filter(o => !o.isDisabled()).map(o => {
        let i = o.fetch(void 0, n);
        return n.throwOnError || (i = i.catch(kt)),
          o.state.fetchStatus === "paused" ? Promise.resolve() : i
      }
      ));
    return Promise.all(r).then(kt)
  }
  fetchQuery(e) {
    const t = this.defaultQueryOptions(e);
    t.retry === void 0 && (t.retry = !1);
    const n = R(this, ye).build(this, t);
    return n.isStaleByTime(lf(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
  }
  prefetchQuery(e) {
    return this.fetchQuery(e).then(kt).catch(kt)
  }
  fetchInfiniteQuery(e) {
    return e.behavior = ff(e.pages),
      this.fetchQuery(e)
  }
  prefetchInfiniteQuery(e) {
    return this.fetchInfiniteQuery(e).then(kt).catch(kt)
  }
  ensureInfiniteQueryData(e) {
    return e.behavior = ff(e.pages),
      this.ensureQueryData(e)
  }
  resumePausedMutations() {
    return Is.isOnline() ? R(this, kn).resumePausedMutations() : Promise.resolve()
  }
  getQueryCache() {
    return R(this, ye)
  }
  getMutationCache() {
    return R(this, kn)
  }
  getDefaultOptions() {
    return R(this, Pn)
  }
  setDefaultOptions(e) {
    Y(this, Pn, e)
  }
  setQueryDefaults(e, t) {
    R(this, Xr).set(di(e), {
      queryKey: e,
      defaultOptions: t
    })
  }
  getQueryDefaults(e) {
    const t = [...R(this, Xr).values()];
    let n = {};
    return t.forEach(r => {
      fi(e, r.queryKey) && (n = {
        ...n,
        ...r.defaultOptions
      })
    }
    ),
      n
  }
  setMutationDefaults(e, t) {
    R(this, qr).set(di(e), {
      mutationKey: e,
      defaultOptions: t
    })
  }
  getMutationDefaults(e) {
    const t = [...R(this, qr).values()];
    let n = {};
    return t.forEach(r => {
      fi(e, r.mutationKey) && (n = {
        ...n,
        ...r.defaultOptions
      })
    }
    ),
      n
  }
  defaultQueryOptions(e) {
    if (e._defaulted)
      return e;
    const t = {
      ...R(this, Pn).queries,
      ...this.getQueryDefaults(e.queryKey),
      ...e,
      _defaulted: !0
    };
    return t.queryHash || (t.queryHash = Tc(t.queryKey, t)),
      t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
      t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
      !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
      t.enabled !== !0 && t.queryFn === Rc && (t.enabled = !1),
      t
  }
  defaultMutationOptions(e) {
    return e != null && e._defaulted ? e : {
      ...R(this, Pn).mutations,
      ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
      ...e,
      _defaulted: !0
    }
  }
  clear() {
    R(this, ye).clear(),
      R(this, kn).clear()
  }
}
  ,
  ye = new WeakMap,
  kn = new WeakMap,
  Pn = new WeakMap,
  Xr = new WeakMap,
  qr = new WeakMap,
  Tn = new WeakMap,
  Zr = new WeakMap,
  Jr = new WeakMap,
  Uf), NE = w.createContext(void 0), AE = ({ client: e, children: t }) => (w.useEffect(() => (e.mount(),
    () => {
      e.unmount()
    }
  ), [e]),
    C.jsx(NE.Provider, {
      value: e,
      children: t
    }));
/**
 * @remix-run/router v1.20.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function zs() {
  return zs = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  }
    ,
    zs.apply(this, arguments)
}
var _n;
(function (e) {
  e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(_n || (_n = {}));
const hf = "popstate";
function DE(e) {
  e === void 0 && (e = {});
  function t(r, o) {
    let { pathname: i, search: s, hash: l } = r.location;
    return au("", {
      pathname: i,
      search: s,
      hash: l
    }, o.state && o.state.usr || null, o.state && o.state.key || "default")
  }
  function n(r, o) {
    return typeof o == "string" ? o : kg(o)
  }
  return jE(t, n, null, e)
}
function Xe(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t)
}
function bg(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t)
    } catch { }
  }
}
function ME() {
  return Math.random().toString(36).substr(2, 8)
}
function mf(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t
  }
}
function au(e, t, n, r) {
  return n === void 0 && (n = null),
    zs({
      pathname: typeof e == "string" ? e : e.pathname,
      search: "",
      hash: ""
    }, typeof t == "string" ? vl(t) : t, {
      state: n,
      key: t && t.key || r || ME()
    })
}
function kg(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function vl(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && (t.hash = e.substr(n),
      e = e.substr(0, n));
    let r = e.indexOf("?");
    r >= 0 && (t.search = e.substr(r),
      e = e.substr(0, r)),
      e && (t.pathname = e)
  }
  return t
}
function jE(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: o = document.defaultView, v5Compat: i = !1 } = r
    , s = o.history
    , l = _n.Pop
    , a = null
    , u = d();
  u == null && (u = 0,
    s.replaceState(zs({}, s.state, {
      idx: u
    }), ""));
  function d() {
    return (s.state || {
      idx: null
    }).idx
  }
  function f() {
    l = _n.Pop;
    let x = d()
      , h = x == null ? null : x - u;
    u = x,
      a && a({
        action: l,
        location: m.location,
        delta: h
      })
  }
  function c(x, h) {
    l = _n.Push;
    let p = au(m.location, x, h);
    u = d() + 1;
    let g = mf(p, u)
      , E = m.createHref(p);
    try {
      s.pushState(g, "", E)
    } catch (S) {
      if (S instanceof DOMException && S.name === "DataCloneError")
        throw S;
      o.location.assign(E)
    }
    i && a && a({
      action: l,
      location: m.location,
      delta: 1
    })
  }
  function v(x, h) {
    l = _n.Replace;
    let p = au(m.location, x, h);
    u = d();
    let g = mf(p, u)
      , E = m.createHref(p);
    s.replaceState(g, "", E),
      i && a && a({
        action: l,
        location: m.location,
        delta: 0
      })
  }
  function y(x) {
    let h = o.location.origin !== "null" ? o.location.origin : o.location.href
      , p = typeof x == "string" ? x : kg(x);
    return p = p.replace(/ $/, "%20"),
      Xe(h, "No window.location.(origin|href) available to create URL for href: " + p),
      new URL(p, h)
  }
  let m = {
    get action() {
      return l
    },
    get location() {
      return e(o, s)
    },
    listen(x) {
      if (a)
        throw new Error("A history only accepts one active listener");
      return o.addEventListener(hf, f),
        a = x,
        () => {
          o.removeEventListener(hf, f),
            a = null
        }
    },
    createHref(x) {
      return t(o, x)
    },
    createURL: y,
    encodeLocation(x) {
      let h = y(x);
      return {
        pathname: h.pathname,
        search: h.search,
        hash: h.hash
      }
    },
    push: c,
    replace: v,
    go(x) {
      return s.go(x)
    }
  };
  return m
}
var gf;
(function (e) {
  e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(gf || (gf = {}));
function LE(e, t, n) {
  return n === void 0 && (n = "/"),
    FE(e, t, n, !1)
}
function FE(e, t, n, r) {
  let o = typeof t == "string" ? vl(t) : t
    , i = Rg(o.pathname || "/", n);
  if (i == null)
    return null;
  let s = Pg(e);
  IE(s);
  let l = null;
  for (let a = 0; l == null && a < s.length; ++a) {
    let u = YE(i);
    l = KE(s[a], u, r)
  }
  return l
}
function Pg(e, t, n, r) {
  t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
  let o = (i, s, l) => {
    let a = {
      relativePath: l === void 0 ? i.path || "" : l,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: s,
      route: i
    };
    a.relativePath.startsWith("/") && (Xe(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
      a.relativePath = a.relativePath.slice(r.length));
    let u = Vr([r, a.relativePath])
      , d = n.concat(a);
    i.children && i.children.length > 0 && (Xe(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
      Pg(i.children, t, d, u)),
      !(i.path == null && !i.index) && t.push({
        path: u,
        score: HE(u, i.index),
        routesMeta: d
      })
  }
    ;
  return e.forEach((i, s) => {
    var l;
    if (i.path === "" || !((l = i.path) != null && l.includes("?")))
      o(i, s);
    else
      for (let a of Tg(i.path))
        o(i, s, a)
  }
  ),
    t
}
function Tg(e) {
  let t = e.split("/");
  if (t.length === 0)
    return [];
  let [n, ...r] = t
    , o = n.endsWith("?")
    , i = n.replace(/\?$/, "");
  if (r.length === 0)
    return o ? [i, ""] : [i];
  let s = Tg(r.join("/"))
    , l = [];
  return l.push(...s.map(a => a === "" ? i : [i, a].join("/"))),
    o && l.push(...s),
    l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}
function IE(e) {
  e.sort((t, n) => t.score !== n.score ? n.score - t.score : QE(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const zE = /^:[\w-]+$/
  , $E = 3
  , UE = 2
  , BE = 1
  , WE = 10
  , VE = -2
  , vf = e => e === "*";
function HE(e, t) {
  let n = e.split("/")
    , r = n.length;
  return n.some(vf) && (r += VE),
    t && (r += UE),
    n.filter(o => !vf(o)).reduce((o, i) => o + (zE.test(i) ? $E : i === "" ? BE : WE), r)
}
function QE(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, o) => r === t[o]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function KE(e, t, n) {
  let { routesMeta: r } = e
    , o = {}
    , i = "/"
    , s = [];
  for (let l = 0; l < r.length; ++l) {
    let a = r[l]
      , u = l === r.length - 1
      , d = i === "/" ? t : t.slice(i.length) || "/"
      , f = yf({
        path: a.relativePath,
        caseSensitive: a.caseSensitive,
        end: u
      }, d)
      , c = a.route;
    if (!f && u && n && !r[r.length - 1].route.index && (f = yf({
      path: a.relativePath,
      caseSensitive: a.caseSensitive,
      end: !1
    }, d)),
      !f)
      return null;
    Object.assign(o, f.params),
      s.push({
        params: o,
        pathname: Vr([i, f.pathname]),
        pathnameBase: XE(Vr([i, f.pathnameBase])),
        route: c
      }),
      f.pathnameBase !== "/" && (i = Vr([i, f.pathnameBase]))
  }
  return s
}
function yf(e, t) {
  typeof e == "string" && (e = {
    path: e,
    caseSensitive: !1,
    end: !0
  });
  let [n, r] = GE(e.path, e.caseSensitive, e.end)
    , o = t.match(n);
  if (!o)
    return null;
  let i = o[0]
    , s = i.replace(/(.)\/+$/, "$1")
    , l = o.slice(1);
  return {
    params: r.reduce((u, d, f) => {
      let { paramName: c, isOptional: v } = d;
      if (c === "*") {
        let m = l[f] || "";
        s = i.slice(0, i.length - m.length).replace(/(.)\/+$/, "$1")
      }
      const y = l[f];
      return v && !y ? u[c] = void 0 : u[c] = (y || "").replace(/%2F/g, "/"),
        u
    }
      , {}),
    pathname: i,
    pathnameBase: s,
    pattern: e
  }
}
function GE(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    bg(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
  let r = []
    , o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, l, a) => (r.push({
      paramName: l,
      isOptional: a != null
    }),
      a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
  return e.endsWith("*") ? (r.push({
    paramName: "*"
  }),
    o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? o += "\\/*$" : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, t ? void 0 : "i"), r]
}
function YE(e) {
  try {
    return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
  } catch (t) {
    return bg(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
      e
  }
}
function Rg(e, t) {
  if (t === "/")
    return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length
    , r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/"
}
const Vr = e => e.join("/").replace(/\/\/+/g, "/")
  , XE = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function qE(e) {
  return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const Og = ["post", "put", "patch", "delete"];
new Set(Og);
const ZE = ["get", ...Og];
new Set(ZE);
/**
 * React Router v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function $s() {
  return $s = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  }
    ,
    $s.apply(this, arguments)
}
const JE = w.createContext(null)
  , eS = w.createContext(null)
  , _g = w.createContext(null)
  , yl = w.createContext(null)
  , wl = w.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
  })
  , Ng = w.createContext(null);
function Oc() {
  return w.useContext(yl) != null
}
function Ag() {
  return Oc() || Xe(!1),
    w.useContext(yl).location
}
function tS(e, t) {
  return nS(e, t)
}
function nS(e, t, n, r) {
  Oc() || Xe(!1);
  let { navigator: o } = w.useContext(_g)
    , { matches: i } = w.useContext(wl)
    , s = i[i.length - 1]
    , l = s ? s.params : {};
  s && s.pathname;
  let a = s ? s.pathnameBase : "/";
  s && s.route;
  let u = Ag(), d;
  if (t) {
    var f;
    let x = typeof t == "string" ? vl(t) : t;
    a === "/" || (f = x.pathname) != null && f.startsWith(a) || Xe(!1),
      d = x
  } else
    d = u;
  let c = d.pathname || "/"
    , v = c;
  if (a !== "/") {
    let x = a.replace(/^\//, "").split("/");
    v = "/" + c.replace(/^\//, "").split("/").slice(x.length).join("/")
  }
  let y = LE(e, {
    pathname: v
  })
    , m = lS(y && y.map(x => Object.assign({}, x, {
      params: Object.assign({}, l, x.params),
      pathname: Vr([a, o.encodeLocation ? o.encodeLocation(x.pathname).pathname : x.pathname]),
      pathnameBase: x.pathnameBase === "/" ? a : Vr([a, o.encodeLocation ? o.encodeLocation(x.pathnameBase).pathname : x.pathnameBase])
    })), i, n, r);
  return t && m ? w.createElement(yl.Provider, {
    value: {
      location: $s({
        pathname: "/",
        search: "",
        hash: "",
        state: null,
        key: "default"
      }, d),
      navigationType: _n.Pop
    }
  }, m) : m
}
function rS() {
  let e = dS()
    , t = qE(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
    , n = e instanceof Error ? e.stack : null
    , o = {
      padding: "0.5rem",
      backgroundColor: "rgba(200,200,200, 0.5)"
    };
  return w.createElement(w.Fragment, null, w.createElement("h2", null, "Unexpected Application Error!"), w.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, t), n ? w.createElement("pre", {
    style: o
  }, n) : null, null)
}
const oS = w.createElement(rS, null);
class iS extends w.Component {
  constructor(t) {
    super(t),
      this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error
      }
  }
  static getDerivedStateFromError(t) {
    return {
      error: t
    }
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
      error: t.error,
      location: t.location,
      revalidation: t.revalidation
    } : {
      error: t.error !== void 0 ? t.error : n.error,
      location: n.location,
      revalidation: t.revalidation || n.revalidation
    }
  }
  componentDidCatch(t, n) {
    console.error("React Router caught the following error during render", t, n)
  }
  render() {
    return this.state.error !== void 0 ? w.createElement(wl.Provider, {
      value: this.props.routeContext
    }, w.createElement(Ng.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children
  }
}
function sS(e) {
  let { routeContext: t, match: n, children: r } = e
    , o = w.useContext(JE);
  return o && o.static && o.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    w.createElement(wl.Provider, {
      value: t
    }, r)
}
function lS(e, t, n, r) {
  var o;
  if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
    var i;
    if (!n)
      return null;
    if (n.errors)
      e = n.matches;
    else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
      e = n.matches;
    else
      return null
  }
  let s = e
    , l = (o = n) == null ? void 0 : o.errors;
  if (l != null) {
    let d = s.findIndex(f => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0);
    d >= 0 || Xe(!1),
      s = s.slice(0, Math.min(s.length, d + 1))
  }
  let a = !1
    , u = -1;
  if (n && r && r.v7_partialHydration)
    for (let d = 0; d < s.length; d++) {
      let f = s[d];
      if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = d),
        f.route.id) {
        let { loaderData: c, errors: v } = n
          , y = f.route.loader && c[f.route.id] === void 0 && (!v || v[f.route.id] === void 0);
        if (f.route.lazy || y) {
          a = !0,
            u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
          break
        }
      }
    }
  return s.reduceRight((d, f, c) => {
    let v, y = !1, m = null, x = null;
    n && (v = l && f.route.id ? l[f.route.id] : void 0,
      m = f.route.errorElement || oS,
      a && (u < 0 && c === 0 ? (y = !0,
        x = null) : u === c && (y = !0,
          x = f.route.hydrateFallbackElement || null)));
    let h = t.concat(s.slice(0, c + 1))
      , p = () => {
        let g;
        return v ? g = m : y ? g = x : f.route.Component ? g = w.createElement(f.route.Component, null) : f.route.element ? g = f.route.element : g = d,
          w.createElement(sS, {
            match: f,
            routeContext: {
              outlet: d,
              matches: h,
              isDataRoute: n != null
            },
            children: g
          })
      }
      ;
    return n && (f.route.ErrorBoundary || f.route.errorElement || c === 0) ? w.createElement(iS, {
      location: n.location,
      revalidation: n.revalidation,
      component: m,
      error: v,
      children: p(),
      routeContext: {
        outlet: null,
        matches: h,
        isDataRoute: !0
      }
    }) : p()
  }
    , null)
}
var uu = function (e) {
  return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(uu || {});
function aS(e) {
  let t = w.useContext(eS);
  return t || Xe(!1),
    t
}
function uS(e) {
  let t = w.useContext(wl);
  return t || Xe(!1),
    t
}
function cS(e) {
  let t = uS()
    , n = t.matches[t.matches.length - 1];
  return n.route.id || Xe(!1),
    n.route.id
}
function dS() {
  var e;
  let t = w.useContext(Ng)
    , n = aS(uu.UseRouteError)
    , r = cS(uu.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function cu(e) {
  Xe(!1)
}
function fS(e) {
  let { basename: t = "/", children: n = null, location: r, navigationType: o = _n.Pop, navigator: i, static: s = !1, future: l } = e;
  Oc() && Xe(!1);
  let a = t.replace(/^\/*/, "/")
    , u = w.useMemo(() => ({
      basename: a,
      navigator: i,
      static: s,
      future: $s({
        v7_relativeSplatPath: !1
      }, l)
    }), [a, l, i, s]);
  typeof r == "string" && (r = vl(r));
  let { pathname: d = "/", search: f = "", hash: c = "", state: v = null, key: y = "default" } = r
    , m = w.useMemo(() => {
      let x = Rg(d, a);
      return x == null ? null : {
        location: {
          pathname: x,
          search: f,
          hash: c,
          state: v,
          key: y
        },
        navigationType: o
      }
    }
      , [a, d, f, c, v, y, o]);
  return m == null ? null : w.createElement(_g.Provider, {
    value: u
  }, w.createElement(yl.Provider, {
    children: n,
    value: m
  }))
}
function pS(e) {
  let { children: t, location: n } = e;
  return tS(du(t), n)
}
new Promise(() => { }
);
function du(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return w.Children.forEach(e, (r, o) => {
    if (!w.isValidElement(r))
      return;
    let i = [...t, o];
    if (r.type === w.Fragment) {
      n.push.apply(n, du(r.props.children, i));
      return
    }
    r.type !== cu && Xe(!1),
      !r.props.index || !r.props.children || Xe(!1);
    let s = {
      id: r.props.id || i.join("-"),
      caseSensitive: r.props.caseSensitive,
      element: r.props.element,
      Component: r.props.Component,
      index: r.props.index,
      path: r.props.path,
      loader: r.props.loader,
      action: r.props.action,
      errorElement: r.props.errorElement,
      ErrorBoundary: r.props.ErrorBoundary,
      hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
      shouldRevalidate: r.props.shouldRevalidate,
      handle: r.props.handle,
      lazy: r.props.lazy
    };
    r.props.children && (s.children = du(r.props.children, i)),
      n.push(s)
  }
  ),
    n
}
/**
 * React Router DOM v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const hS = "6";
try {
  window.__reactRouterVersion = hS
} catch { }
const mS = "startTransition"
  , wf = cv[mS];
function gS(e) {
  let { basename: t, children: n, future: r, window: o } = e
    , i = w.useRef();
  i.current == null && (i.current = DE({
    window: o,
    v5Compat: !0
  }));
  let s = i.current
    , [l, a] = w.useState({
      action: s.action,
      location: s.location
    })
    , { v7_startTransition: u } = r || {}
    , d = w.useCallback(f => {
      u && wf ? wf(() => a(f)) : a(f)
    }
      , [a, u]);
  return w.useLayoutEffect(() => s.listen(d), [s, d]),
    w.createElement(fS, {
      basename: t,
      children: n,
      location: l.location,
      navigationType: l.action,
      navigator: s,
      future: r
    })
}
var xf;
(function (e) {
  e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(xf || (xf = {}));
var Ef;
(function (e) {
  e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Ef || (Ef = {}));
var Dg = {
  exports: {}
}
  , vS = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  , yS = vS
  , wS = yS;
function Mg() { }
function jg() { }
jg.resetWarningCache = Mg;
var xS = function () {
  function e(r, o, i, s, l, a) {
    if (a !== wS) {
      var u = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
      throw u.name = "Invariant Violation",
      u
    }
  }
  e.isRequired = e;
  function t() {
    return e
  }
  var n = {
    array: e,
    bigint: e,
    bool: e,
    func: e,
    number: e,
    object: e,
    string: e,
    symbol: e,
    any: e,
    arrayOf: t,
    element: e,
    elementType: e,
    instanceOf: t,
    node: e,
    objectOf: t,
    oneOf: t,
    oneOfType: t,
    shape: t,
    exact: t,
    checkPropTypes: jg,
    resetWarningCache: Mg
  };
  return n.PropTypes = n,
    n
};
Dg.exports = xS();
var ES = Dg.exports;
const oe = vu(ES);
function vo(e, t, n, r) {
  function o(i) {
    return i instanceof n ? i : new n(function (s) {
      s(i)
    }
    )
  }
  return new (n || (n = Promise))(function (i, s) {
    function l(d) {
      try {
        u(r.next(d))
      } catch (f) {
        s(f)
      }
    }
    function a(d) {
      try {
        u(r.throw(d))
      } catch (f) {
        s(f)
      }
    }
    function u(d) {
      d.done ? i(d.value) : o(d.value).then(l, a)
    }
    u((r = r.apply(e, t || [])).next())
  }
  )
}
function yo(e, t) {
  var n = {
    label: 0,
    sent: function () {
      if (i[0] & 1)
        throw i[1];
      return i[1]
    },
    trys: [],
    ops: []
  }, r, o, i, s = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
  return s.next = l(0),
    s.throw = l(1),
    s.return = l(2),
    typeof Symbol == "function" && (s[Symbol.iterator] = function () {
      return this
    }
    ),
    s;
  function l(u) {
    return function (d) {
      return a([u, d])
    }
  }
  function a(u) {
    if (r)
      throw new TypeError("Generator is already executing.");
    for (; s && (s = 0,
      u[0] && (n = 0)),
      n;)
      try {
        if (r = 1,
          o && (i = u[0] & 2 ? o.return : u[0] ? o.throw || ((i = o.return) && i.call(o),
            0) : o.next) && !(i = i.call(o, u[1])).done)
          return i;
        switch (o = 0,
        i && (u = [u[0] & 2, i.value]),
        u[0]) {
          case 0:
          case 1:
            i = u;
            break;
          case 4:
            return n.label++,
            {
              value: u[1],
              done: !1
            };
          case 5:
            n.label++,
              o = u[1],
              u = [0];
            continue;
          case 7:
            u = n.ops.pop(),
              n.trys.pop();
            continue;
          default:
            if (i = n.trys,
              !(i = i.length > 0 && i[i.length - 1]) && (u[0] === 6 || u[0] === 2)) {
              n = 0;
              continue
            }
            if (u[0] === 3 && (!i || u[1] > i[0] && u[1] < i[3])) {
              n.label = u[1];
              break
            }
            if (u[0] === 6 && n.label < i[1]) {
              n.label = i[1],
                i = u;
              break
            }
            if (i && n.label < i[2]) {
              n.label = i[2],
                n.ops.push(u);
              break
            }
            i[2] && n.ops.pop(),
              n.trys.pop();
            continue
        }
        u = t.call(e, n)
      } catch (d) {
        u = [6, d],
          o = 0
      } finally {
        r = i = 0
      }
    if (u[0] & 5)
      throw u[1];
    return {
      value: u[0] ? u[1] : void 0,
      done: !0
    }
  }
}
function Sf(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n)
    return e;
  var r = n.call(e), o, i = [], s;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = r.next()).done;)
      i.push(o.value)
  } catch (l) {
    s = {
      error: l
    }
  } finally {
    try {
      o && !o.done && (n = r.return) && n.call(r)
    } finally {
      if (s)
        throw s.error
    }
  }
  return i
}
function Cf(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, o = t.length, i; r < o; r++)
      (i || !(r in t)) && (i || (i = Array.prototype.slice.call(t, 0, r)),
        i[r] = t[r]);
  return e.concat(i || Array.prototype.slice.call(t))
}
var SS = new Map([["aac", "audio/aac"], ["abw", "application/x-abiword"], ["arc", "application/x-freearc"], ["avif", "image/avif"], ["avi", "video/x-msvideo"], ["azw", "application/vnd.amazon.ebook"], ["bin", "application/octet-stream"], ["bmp", "image/bmp"], ["bz", "application/x-bzip"], ["bz2", "application/x-bzip2"], ["cda", "application/x-cdf"], ["csh", "application/x-csh"], ["css", "text/css"], ["csv", "text/csv"], ["doc", "application/msword"], ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"], ["eot", "application/vnd.ms-fontobject"], ["epub", "application/epub+zip"], ["gz", "application/gzip"], ["gif", "image/gif"], ["heic", "image/heic"], ["heif", "image/heif"], ["htm", "text/html"], ["html", "text/html"], ["ico", "image/vnd.microsoft.icon"], ["ics", "text/calendar"], ["jar", "application/java-archive"], ["jpeg", "image/jpeg"], ["jpg", "image/jpeg"], ["js", "text/javascript"], ["json", "application/json"], ["jsonld", "application/ld+json"], ["mid", "audio/midi"], ["midi", "audio/midi"], ["mjs", "text/javascript"], ["mp3", "audio/mpeg"], ["mp4", "video/mp4"], ["mpeg", "video/mpeg"], ["mpkg", "application/vnd.apple.installer+xml"], ["odp", "application/vnd.oasis.opendocument.presentation"], ["ods", "application/vnd.oasis.opendocument.spreadsheet"], ["odt", "application/vnd.oasis.opendocument.text"], ["oga", "audio/ogg"], ["ogv", "video/ogg"], ["ogx", "application/ogg"], ["opus", "audio/opus"], ["otf", "font/otf"], ["png", "image/png"], ["pdf", "application/pdf"], ["php", "application/x-httpd-php"], ["ppt", "application/vnd.ms-powerpoint"], ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"], ["rar", "application/vnd.rar"], ["rtf", "application/rtf"], ["sh", "application/x-sh"], ["svg", "image/svg+xml"], ["swf", "application/x-shockwave-flash"], ["tar", "application/x-tar"], ["tif", "image/tiff"], ["tiff", "image/tiff"], ["ts", "video/mp2t"], ["ttf", "font/ttf"], ["txt", "text/plain"], ["vsd", "application/vnd.visio"], ["wav", "audio/wav"], ["weba", "audio/webm"], ["webm", "video/webm"], ["webp", "image/webp"], ["woff", "font/woff"], ["woff2", "font/woff2"], ["xhtml", "application/xhtml+xml"], ["xls", "application/vnd.ms-excel"], ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], ["xml", "application/xml"], ["xul", "application/vnd.mozilla.xul+xml"], ["zip", "application/zip"], ["7z", "application/x-7z-compressed"], ["mkv", "video/x-matroska"], ["mov", "video/quicktime"], ["msg", "application/vnd.ms-outlook"]]);
function Ci(e, t) {
  var n = CS(e);
  if (typeof n.path != "string") {
    var r = e.webkitRelativePath;
    Object.defineProperty(n, "path", {
      value: typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : e.name,
      writable: !1,
      configurable: !1,
      enumerable: !0
    })
  }
  return n
}
function CS(e) {
  var t = e.name
    , n = t && t.lastIndexOf(".") !== -1;
  if (n && !e.type) {
    var r = t.split(".").pop().toLowerCase()
      , o = SS.get(r);
    o && Object.defineProperty(e, "type", {
      value: o,
      writable: !1,
      configurable: !1,
      enumerable: !0
    })
  }
  return e
}
var bS = [".DS_Store", "Thumbs.db"];
function kS(e) {
  return vo(this, void 0, void 0, function () {
    return yo(this, function (t) {
      return Us(e) && PS(e.dataTransfer) ? [2, _S(e.dataTransfer, e.type)] : TS(e) ? [2, RS(e)] : Array.isArray(e) && e.every(function (n) {
        return "getFile" in n && typeof n.getFile == "function"
      }) ? [2, OS(e)] : [2, []]
    })
  })
}
function PS(e) {
  return Us(e)
}
function TS(e) {
  return Us(e) && Us(e.target)
}
function Us(e) {
  return typeof e == "object" && e !== null
}
function RS(e) {
  return fu(e.target.files).map(function (t) {
    return Ci(t)
  })
}
function OS(e) {
  return vo(this, void 0, void 0, function () {
    var t;
    return yo(this, function (n) {
      switch (n.label) {
        case 0:
          return [4, Promise.all(e.map(function (r) {
            return r.getFile()
          }))];
        case 1:
          return t = n.sent(),
            [2, t.map(function (r) {
              return Ci(r)
            })]
      }
    })
  })
}
function _S(e, t) {
  return vo(this, void 0, void 0, function () {
    var n, r;
    return yo(this, function (o) {
      switch (o.label) {
        case 0:
          return e.items ? (n = fu(e.items).filter(function (i) {
            return i.kind === "file"
          }),
            t !== "drop" ? [2, n] : [4, Promise.all(n.map(NS))]) : [3, 2];
        case 1:
          return r = o.sent(),
            [2, bf(Lg(r))];
        case 2:
          return [2, bf(fu(e.files).map(function (i) {
            return Ci(i)
          }))]
      }
    })
  })
}
function bf(e) {
  return e.filter(function (t) {
    return bS.indexOf(t.name) === -1
  })
}
function fu(e) {
  if (e === null)
    return [];
  for (var t = [], n = 0; n < e.length; n++) {
    var r = e[n];
    t.push(r)
  }
  return t
}
function NS(e) {
  if (typeof e.webkitGetAsEntry != "function")
    return kf(e);
  var t = e.webkitGetAsEntry();
  return t && t.isDirectory ? Fg(t) : kf(e)
}
function Lg(e) {
  return e.reduce(function (t, n) {
    return Cf(Cf([], Sf(t), !1), Sf(Array.isArray(n) ? Lg(n) : [n]), !1)
  }, [])
}
function kf(e) {
  var t = e.getAsFile();
  if (!t)
    return Promise.reject("".concat(e, " is not a File"));
  var n = Ci(t);
  return Promise.resolve(n)
}
function AS(e) {
  return vo(this, void 0, void 0, function () {
    return yo(this, function (t) {
      return [2, e.isDirectory ? Fg(e) : DS(e)]
    })
  })
}
function Fg(e) {
  var t = e.createReader();
  return new Promise(function (n, r) {
    var o = [];
    function i() {
      var s = this;
      t.readEntries(function (l) {
        return vo(s, void 0, void 0, function () {
          var a, u, d;
          return yo(this, function (f) {
            switch (f.label) {
              case 0:
                if (l.length)
                  return [3, 5];
                f.label = 1;
              case 1:
                return f.trys.push([1, 3, , 4]),
                  [4, Promise.all(o)];
              case 2:
                return a = f.sent(),
                  n(a),
                  [3, 4];
              case 3:
                return u = f.sent(),
                  r(u),
                  [3, 4];
              case 4:
                return [3, 6];
              case 5:
                d = Promise.all(l.map(AS)),
                  o.push(d),
                  i(),
                  f.label = 6;
              case 6:
                return [2]
            }
          })
        })
      }, function (l) {
        r(l)
      })
    }
    i()
  }
  )
}
function DS(e) {
  return vo(this, void 0, void 0, function () {
    return yo(this, function (t) {
      return [2, new Promise(function (n, r) {
        e.file(function (o) {
          var i = Ci(o, e.fullPath);
          n(i)
        }, function (o) {
          r(o)
        })
      }
      )]
    })
  })
}
var MS = function (e, t) {
  if (e && t) {
    var n = Array.isArray(t) ? t : t.split(",");
    if (n.length === 0)
      return !0;
    var r = e.name || ""
      , o = (e.type || "").toLowerCase()
      , i = o.replace(/\/.*$/, "");
    return n.some(function (s) {
      var l = s.trim().toLowerCase();
      return l.charAt(0) === "." ? r.toLowerCase().endsWith(l) : l.endsWith("/*") ? i === l.replace(/\/.*$/, "") : o === l
    })
  }
  return !0
};
function Pf(e) {
  return FS(e) || LS(e) || zg(e) || jS()
}
function jS() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function LS(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null)
    return Array.from(e)
}
function FS(e) {
  if (Array.isArray(e))
    return pu(e)
}
function Tf(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function (o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable
    })),
      n.push.apply(n, r)
  }
  return n
}
function Rf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Tf(Object(n), !0).forEach(function (r) {
      Ig(e, r, n[r])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Tf(Object(n)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
    })
  }
  return e
}
function Ig(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n,
    e
}
function pi(e, t) {
  return $S(e) || zS(e, t) || zg(e, t) || IS()
}
function IS() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function zg(e, t) {
  if (e) {
    if (typeof e == "string")
      return pu(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor && (n = e.constructor.name),
      n === "Map" || n === "Set")
      return Array.from(e);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return pu(e, t)
  }
}
function pu(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = new Array(t); n < t; n++)
    r[n] = e[n];
  return r
}
function zS(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r = [], o = !0, i = !1, s, l;
    try {
      for (n = n.call(e); !(o = (s = n.next()).done) && (r.push(s.value),
        !(t && r.length === t)); o = !0)
        ;
    } catch (a) {
      i = !0,
        l = a
    } finally {
      try {
        !o && n.return != null && n.return()
      } finally {
        if (i)
          throw l
      }
    }
    return r
  }
}
function $S(e) {
  if (Array.isArray(e))
    return e
}
var US = "file-invalid-type"
  , BS = "file-too-large"
  , WS = "file-too-small"
  , VS = "too-many-files"
  , HS = function (t) {
    t = Array.isArray(t) && t.length === 1 ? t[0] : t;
    var n = Array.isArray(t) ? "one of ".concat(t.join(", ")) : t;
    return {
      code: US,
      message: "File type must be ".concat(n)
    }
  }
  , Of = function (t) {
    return {
      code: BS,
      message: "File is larger than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
    }
  }
  , _f = function (t) {
    return {
      code: WS,
      message: "File is smaller than ".concat(t, " ").concat(t === 1 ? "byte" : "bytes")
    }
  }
  , QS = {
    code: VS,
    message: "Too many files"
  };
function $g(e, t) {
  var n = e.type === "application/x-moz-file" || MS(e, t);
  return [n, n ? null : HS(t)]
}
function Ug(e, t, n) {
  if (er(e.size))
    if (er(t) && er(n)) {
      if (e.size > n)
        return [!1, Of(n)];
      if (e.size < t)
        return [!1, _f(t)]
    } else {
      if (er(t) && e.size < t)
        return [!1, _f(t)];
      if (er(n) && e.size > n)
        return [!1, Of(n)]
    }
  return [!0, null]
}
function er(e) {
  return e != null
}
function KS(e) {
  var t = e.files
    , n = e.accept
    , r = e.minSize
    , o = e.maxSize
    , i = e.multiple
    , s = e.maxFiles
    , l = e.validator;
  return !i && t.length > 1 || i && s >= 1 && t.length > s ? !1 : t.every(function (a) {
    var u = $g(a, n)
      , d = pi(u, 1)
      , f = d[0]
      , c = Ug(a, r, o)
      , v = pi(c, 1)
      , y = v[0]
      , m = l ? l(a) : null;
    return f && y && !m
  })
}
function Bs(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1
}
function Gi(e) {
  return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function (t) {
    return t === "Files" || t === "application/x-moz-file"
  }) : !!e.target && !!e.target.files
}
function Nf(e) {
  e.preventDefault()
}
function GS(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1
}
function YS(e) {
  return e.indexOf("Edge/") !== -1
}
function XS() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.navigator.userAgent;
  return GS(e) || YS(e)
}
function $t() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function (r) {
    for (var o = arguments.length, i = new Array(o > 1 ? o - 1 : 0), s = 1; s < o; s++)
      i[s - 1] = arguments[s];
    return t.some(function (l) {
      return !Bs(r) && l && l.apply(void 0, [r].concat(i)),
        Bs(r)
    })
  }
}
function qS() {
  return "showOpenFilePicker" in window
}
function ZS(e) {
  if (er(e)) {
    var t = Object.entries(e).filter(function (n) {
      var r = pi(n, 2)
        , o = r[0]
        , i = r[1]
        , s = !0;
      return Bg(o) || (console.warn('Skipped "'.concat(o, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')),
        s = !1),
        (!Array.isArray(i) || !i.every(Wg)) && (console.warn('Skipped "'.concat(o, '" because an invalid file extension was provided.')),
          s = !1),
        s
    }).reduce(function (n, r) {
      var o = pi(r, 2)
        , i = o[0]
        , s = o[1];
      return Rf(Rf({}, n), {}, Ig({}, i, s))
    }, {});
    return [{
      description: "Files",
      accept: t
    }]
  }
  return e
}
function JS(e) {
  if (er(e))
    return Object.entries(e).reduce(function (t, n) {
      var r = pi(n, 2)
        , o = r[0]
        , i = r[1];
      return [].concat(Pf(t), [o], Pf(i))
    }, []).filter(function (t) {
      return Bg(t) || Wg(t)
    }).join(",")
}
function eC(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR)
}
function tC(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR)
}
function Bg(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || /\w+\/[-+.\w]+/g.test(e)
}
function Wg(e) {
  return /^.*\.[\w]+$/.test(e)
}
var nC = ["children"]
  , rC = ["open"]
  , oC = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"]
  , iC = ["refKey", "onChange", "onClick"];
function sC(e) {
  return uC(e) || aC(e) || Vg(e) || lC()
}
function lC() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function aC(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null)
    return Array.from(e)
}
function uC(e) {
  if (Array.isArray(e))
    return hu(e)
}
function na(e, t) {
  return fC(e) || dC(e, t) || Vg(e, t) || cC()
}
function cC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function Vg(e, t) {
  if (e) {
    if (typeof e == "string")
      return hu(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor && (n = e.constructor.name),
      n === "Map" || n === "Set")
      return Array.from(e);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return hu(e, t)
  }
}
function hu(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = new Array(t); n < t; n++)
    r[n] = e[n];
  return r
}
function dC(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r = [], o = !0, i = !1, s, l;
    try {
      for (n = n.call(e); !(o = (s = n.next()).done) && (r.push(s.value),
        !(t && r.length === t)); o = !0)
        ;
    } catch (a) {
      i = !0,
        l = a
    } finally {
      try {
        !o && n.return != null && n.return()
      } finally {
        if (i)
          throw l
      }
    }
    return r
  }
}
function fC(e) {
  if (Array.isArray(e))
    return e
}
function Af(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function (o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable
    })),
      n.push.apply(n, r)
  }
  return n
}
function pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Af(Object(n), !0).forEach(function (r) {
      mu(e, r, n[r])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Af(Object(n)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
    })
  }
  return e
}
function mu(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n,
    e
}
function Ws(e, t) {
  if (e == null)
    return {};
  var n = pC(e, t), r, o;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (o = 0; o < i.length; o++)
      r = i[o],
        !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r])
  }
  return n
}
function pC(e, t) {
  if (e == null)
    return {};
  var n = {}, r = Object.keys(e), o, i;
  for (i = 0; i < r.length; i++)
    o = r[i],
      !(t.indexOf(o) >= 0) && (n[o] = e[o]);
  return n
}
var _c = w.forwardRef(function (e, t) {
  var n = e.children
    , r = Ws(e, nC)
    , o = Qg(r)
    , i = o.open
    , s = Ws(o, rC);
  return w.useImperativeHandle(t, function () {
    return {
      open: i
    }
  }, [i]),
    A.createElement(w.Fragment, null, n(pe(pe({}, s), {}, {
      open: i
    })))
});
_c.displayName = "Dropzone";
var Hg = {
  disabled: !1,
  getFilesFromEvent: kS,
  maxSize: 1 / 0,
  minSize: 0,
  multiple: !0,
  maxFiles: 0,
  preventDropOnDocument: !0,
  noClick: !1,
  noKeyboard: !1,
  noDrag: !1,
  noDragEventsBubbling: !1,
  validator: null,
  useFsAccessApi: !0,
  autoFocus: !1
};
_c.defaultProps = Hg;
_c.propTypes = {
  children: oe.func,
  accept: oe.objectOf(oe.arrayOf(oe.string)),
  multiple: oe.bool,
  preventDropOnDocument: oe.bool,
  noClick: oe.bool,
  noKeyboard: oe.bool,
  noDrag: oe.bool,
  noDragEventsBubbling: oe.bool,
  minSize: oe.number,
  maxSize: oe.number,
  maxFiles: oe.number,
  disabled: oe.bool,
  getFilesFromEvent: oe.func,
  onFileDialogCancel: oe.func,
  onFileDialogOpen: oe.func,
  useFsAccessApi: oe.bool,
  autoFocus: oe.bool,
  onDragEnter: oe.func,
  onDragLeave: oe.func,
  onDragOver: oe.func,
  onDrop: oe.func,
  onDropAccepted: oe.func,
  onDropRejected: oe.func,
  onError: oe.func,
  validator: oe.func
};
var gu = {
  isFocused: !1,
  isFileDialogActive: !1,
  isDragActive: !1,
  isDragAccept: !1,
  isDragReject: !1,
  acceptedFiles: [],
  fileRejections: []
};
function Qg() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}
    , t = pe(pe({}, Hg), e)
    , n = t.accept
    , r = t.disabled
    , o = t.getFilesFromEvent
    , i = t.maxSize
    , s = t.minSize
    , l = t.multiple
    , a = t.maxFiles
    , u = t.onDragEnter
    , d = t.onDragLeave
    , f = t.onDragOver
    , c = t.onDrop
    , v = t.onDropAccepted
    , y = t.onDropRejected
    , m = t.onFileDialogCancel
    , x = t.onFileDialogOpen
    , h = t.useFsAccessApi
    , p = t.autoFocus
    , g = t.preventDropOnDocument
    , E = t.noClick
    , S = t.noKeyboard
    , k = t.noDrag
    , P = t.noDragEventsBubbling
    , T = t.onError
    , j = t.validator
    , D = w.useMemo(function () {
      return JS(n)
    }, [n])
    , B = w.useMemo(function () {
      return ZS(n)
    }, [n])
    , I = w.useMemo(function () {
      return typeof x == "function" ? x : Df
    }, [x])
    , Q = w.useMemo(function () {
      return typeof m == "function" ? m : Df
    }, [m])
    , N = w.useRef(null)
    , W = w.useRef(null)
    , V = w.useReducer(hC, gu)
    , G = na(V, 2)
    , b = G[0]
    , O = G[1]
    , z = b.isFocused
    , L = b.isFileDialogActive
    , $ = w.useRef(typeof window < "u" && window.isSecureContext && h && qS())
    , X = function () {
      !$.current && L && setTimeout(function () {
        if (W.current) {
          var U = W.current.files;
          U.length || (O({
            type: "closeDialog"
          }),
            Q())
        }
      }, 300)
    };
  w.useEffect(function () {
    return window.addEventListener("focus", X, !1),
      function () {
        window.removeEventListener("focus", X, !1)
      }
  }, [W, L, Q, $]);
  var ee = w.useRef([])
    , _e = function (U) {
      N.current && N.current.contains(U.target) || (U.preventDefault(),
        ee.current = [])
    };
  w.useEffect(function () {
    return g && (document.addEventListener("dragover", Nf, !1),
      document.addEventListener("drop", _e, !1)),
      function () {
        g && (document.removeEventListener("dragover", Nf),
          document.removeEventListener("drop", _e))
      }
  }, [N, g]),
    w.useEffect(function () {
      return !r && p && N.current && N.current.focus(),
        function () { }
    }, [N, p, r]);
  var q = w.useCallback(function (M) {
    T ? T(M) : console.error(M)
  }, [T])
    , Ve = w.useCallback(function (M) {
      M.preventDefault(),
        M.persist(),
        St(M),
        ee.current = [].concat(sC(ee.current), [M.target]),
        Gi(M) && Promise.resolve(o(M)).then(function (U) {
          if (!(Bs(M) && !P)) {
            var ce = U.length
              , de = ce > 0 && KS({
                files: U,
                accept: D,
                minSize: s,
                maxSize: i,
                multiple: l,
                maxFiles: a,
                validator: j
              })
              , Ne = ce > 0 && !de;
            O({
              isDragAccept: de,
              isDragReject: Ne,
              isDragActive: !0,
              type: "setDraggedFiles"
            }),
              u && u(M)
          }
        }).catch(function (U) {
          return q(U)
        })
    }, [o, u, q, P, D, s, i, l, a, j])
    , wt = w.useCallback(function (M) {
      M.preventDefault(),
        M.persist(),
        St(M);
      var U = Gi(M);
      if (U && M.dataTransfer)
        try {
          M.dataTransfer.dropEffect = "copy"
        } catch { }
      return U && f && f(M),
        !1
    }, [f, P])
    , xt = w.useCallback(function (M) {
      M.preventDefault(),
        M.persist(),
        St(M);
      var U = ee.current.filter(function (de) {
        return N.current && N.current.contains(de)
      })
        , ce = U.indexOf(M.target);
      ce !== -1 && U.splice(ce, 1),
        ee.current = U,
        !(U.length > 0) && (O({
          type: "setDraggedFiles",
          isDragActive: !1,
          isDragAccept: !1,
          isDragReject: !1
        }),
          Gi(M) && d && d(M))
    }, [N, d, P])
    , Ze = w.useCallback(function (M, U) {
      var ce = []
        , de = [];
      M.forEach(function (Ne) {
        var ct = $g(Ne, D)
          , Zt = na(ct, 2)
          , wo = Zt[0]
          , xr = Zt[1]
          , Er = Ug(Ne, s, i)
          , Sr = na(Er, 2)
          , qn = Sr[0]
          , dt = Sr[1]
          , xo = j ? j(Ne) : null;
        if (wo && qn && !xo)
          ce.push(Ne);
        else {
          var H = [xr, dt];
          xo && (H = H.concat(xo)),
            de.push({
              file: Ne,
              errors: H.filter(function (re) {
                return re
              })
            })
        }
      }),
        (!l && ce.length > 1 || l && a >= 1 && ce.length > a) && (ce.forEach(function (Ne) {
          de.push({
            file: Ne,
            errors: [QS]
          })
        }),
          ce.splice(0)),
        O({
          acceptedFiles: ce,
          fileRejections: de,
          type: "setFiles"
        }),
        c && c(ce, de, U),
        de.length > 0 && y && y(de, U),
        ce.length > 0 && v && v(ce, U)
    }, [O, l, D, s, i, a, c, v, y, j])
    , qt = w.useCallback(function (M) {
      M.preventDefault(),
        M.persist(),
        St(M),
        ee.current = [],
        Gi(M) && Promise.resolve(o(M)).then(function (U) {
          Bs(M) && !P || Ze(U, M)
        }).catch(function (U) {
          return q(U)
        }),
        O({
          type: "reset"
        })
    }, [o, Ze, q, P])
    , Je = w.useCallback(function () {
      if ($.current) {
        O({
          type: "openDialog"
        }),
          I();
        var M = {
          multiple: l,
          types: B
        };
        window.showOpenFilePicker(M).then(function (U) {
          return o(U)
        }).then(function (U) {
          Ze(U, null),
            O({
              type: "closeDialog"
            })
        }).catch(function (U) {
          eC(U) ? (Q(U),
            O({
              type: "closeDialog"
            })) : tC(U) ? ($.current = !1,
              W.current ? (W.current.value = null,
                W.current.click()) : q(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : q(U)
        });
        return
      }
      W.current && (O({
        type: "openDialog"
      }),
        I(),
        W.current.value = null,
        W.current.click())
    }, [O, I, Q, h, Ze, q, B, l])
    , jt = w.useCallback(function (M) {
      !N.current || !N.current.isEqualNode(M.target) || (M.key === " " || M.key === "Enter" || M.keyCode === 32 || M.keyCode === 13) && (M.preventDefault(),
        Je())
    }, [N, Je])
    , hn = w.useCallback(function () {
      O({
        type: "focus"
      })
    }, [])
    , Yn = w.useCallback(function () {
      O({
        type: "blur"
      })
    }, [])
    , Et = w.useCallback(function () {
      E || (XS() ? setTimeout(Je, 0) : Je())
    }, [E, Je])
    , Lt = function (U) {
      return r ? null : U
    }
    , Xn = function (U) {
      return S ? null : Lt(U)
    }
    , ve = function (U) {
      return k ? null : Lt(U)
    }
    , St = function (U) {
      P && U.stopPropagation()
    }
    , xl = w.useMemo(function () {
      return function () {
        var M = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}
          , U = M.refKey
          , ce = U === void 0 ? "ref" : U
          , de = M.role
          , Ne = M.onKeyDown
          , ct = M.onFocus
          , Zt = M.onBlur
          , wo = M.onClick
          , xr = M.onDragEnter
          , Er = M.onDragOver
          , Sr = M.onDragLeave
          , qn = M.onDrop
          , dt = Ws(M, oC);
        return pe(pe(mu({
          onKeyDown: Xn($t(Ne, jt)),
          onFocus: Xn($t(ct, hn)),
          onBlur: Xn($t(Zt, Yn)),
          onClick: Lt($t(wo, Et)),
          onDragEnter: ve($t(xr, Ve)),
          onDragOver: ve($t(Er, wt)),
          onDragLeave: ve($t(Sr, xt)),
          onDrop: ve($t(qn, qt)),
          role: typeof de == "string" && de !== "" ? de : "presentation"
        }, ce, N), !r && !S ? {
          tabIndex: 0
        } : {}), dt)
      }
    }, [N, jt, hn, Yn, Et, Ve, wt, xt, qt, S, k, r])
    , El = w.useCallback(function (M) {
      M.stopPropagation()
    }, [])
    , wr = w.useMemo(function () {
      return function () {
        var M = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}
          , U = M.refKey
          , ce = U === void 0 ? "ref" : U
          , de = M.onChange
          , Ne = M.onClick
          , ct = Ws(M, iC)
          , Zt = mu({
            accept: D,
            multiple: l,
            type: "file",
            style: {
              display: "none"
            },
            onChange: Lt($t(de, qt)),
            onClick: Lt($t(Ne, El)),
            tabIndex: -1
          }, ce, W);
        return pe(pe({}, Zt), ct)
      }
    }, [W, n, l, qt, r]);
  return pe(pe({}, b), {}, {
    isFocused: z && !r,
    getRootProps: xl,
    getInputProps: wr,
    rootRef: N,
    inputRef: W,
    open: Lt(Je)
  })
}
function hC(e, t) {
  switch (t.type) {
    case "focus":
      return pe(pe({}, e), {}, {
        isFocused: !0
      });
    case "blur":
      return pe(pe({}, e), {}, {
        isFocused: !1
      });
    case "openDialog":
      return pe(pe({}, gu), {}, {
        isFileDialogActive: !0
      });
    case "closeDialog":
      return pe(pe({}, e), {}, {
        isFileDialogActive: !1
      });
    case "setDraggedFiles":
      return pe(pe({}, e), {}, {
        isDragActive: t.isDragActive,
        isDragAccept: t.isDragAccept,
        isDragReject: t.isDragReject
      });
    case "setFiles":
      return pe(pe({}, e), {}, {
        acceptedFiles: t.acceptedFiles,
        fileRejections: t.fileRejections
      });
    case "reset":
      return pe({}, gu);
    default:
      return e
  }
}
function Df() { }
const mC = Nm("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
})
  , Vs = w.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...o }, i) => {
    const s = r ? ai : "button";
    return C.jsx(s, {
      className: Gn(mC({
        variant: t,
        size: n,
        className: e
      })),
      ref: i,
      ...o
    })
  }
  );
Vs.displayName = "Button";
const gC = e => {
  if (!["image/png", "image/jpeg", "image/jpg", "image/gif", "image/bmp"].includes(e.type))
    throw new Error(`Unsupported file type: ${e.type}. Please upload PNG, JPEG, GIF or BMP files only.`);
  const n = 10 * 1024 * 1024;
  if (e.size > n)
    throw new Error("File size exceeds the 10MB limit.");
  return !0
}
  , vC = (e, t) => {
    const n = t.split(".").slice(0, -1).join(".") + ".webp"
      , r = URL.createObjectURL(e)
      , o = document.createElement("a");
    o.href = r,
      o.download = n,
      document.body.appendChild(o),
      o.click(),
      document.body.removeChild(o),
      URL.revokeObjectURL(r)
  }
  , yC = () => Math.random().toString(36).substring(2, 10);
async function wC(e) {
  return new Promise((t, n) => {
    try {
      const r = new Image
        , o = URL.createObjectURL(e);
      r.onload = () => {
        const i = document.createElement("canvas");
        i.width = r.width,
          i.height = r.height;
        const s = i.getContext("2d");
        if (!s) {
          n(new Error("Could not get canvas context"));
          return
        }
        s.drawImage(r, 0, 0),
          i.toBlob(l => {
            l ? (URL.revokeObjectURL(o),
              t(l)) : n(new Error("Failed to convert image to WebP format"))
          }
            , "image/webp", .85)
      }
        ,
        r.onerror = () => {
          URL.revokeObjectURL(o),
            n(new Error("Failed to load image"))
        }
        ,
        r.src = o
    } catch (r) {
      console.error("Error converting image:", r),
        n(new Error("Failed to convert image to WebP format"))
    }
  }
  )
}
const xC = ({ id: e, file: t, status: n, error: r, onStatusChange: o, onRemove: i }) => {
  const { toast: s } = fc()
    , [l, a] = w.useState(null)
    , [u, d] = w.useState(null)
    , f = async () => {
      try {
        o(e, "processing");
        const y = await wC(t)
          , m = t.size
          , x = y.size
          , h = m - x;
        d(h),
          a(y),
          o(e, "completed"),
          s({
            title: "转换成功",
            description: `${t.name} 已转为 WebP (体积减少了${Math.round(x / m * 100)}%).`,
            duration: 3e3
          })
      } catch (y) {
        console.error("Error processing file:", y);
        const m = y instanceof Error ? y.message : "Unknown error occurred";
        o(e, "error", m),
          s({
            variant: "destructive",
            title: "Conversion Failed",
            description: m,
            duration: 5e3
          })
      }
    }
    , c = () => {
      l && (vC(l, t.name),
        s({
          title: "Download started",
          description: "Your WebP file is downloading...",
          duration: 2e3
        }))
    }
    , v = (y, m = 2) => {
      if (y === 0)
        return "0 Bytes";
      const x = 1024
        , h = m < 0 ? 0 : m
        , p = ["Bytes", "KB", "MB", "GB"]
        , g = Math.floor(Math.log(Math.abs(y)) / Math.log(x));
      return parseFloat((y / Math.pow(x, g)).toFixed(h)) + " " + p[g]
    }
    ;
  return n === "idle" && f(),
    C.jsxs("div", {
      className: "flex flex-col gap-2 p-4 border border-border bg-white rounded-lg shadow-sm",
      children: [C.jsxs("div", {
        className: "flex items-center justify-between",
        children: [C.jsxs("div", {
          className: "flex items-center gap-3 max-w-[70%]",
          children: [C.jsxs("div", {
            className: "w-10 h-10 flex items-center justify-center rounded-md bg-primary/10 text-primary",
            children: [n === "processing" && C.jsx(Ew, {
              className: "animate-spin",
              size: 20
            }), n === "completed" && C.jsx(ww, {
              size: 20
            }), n === "error" && C.jsx(Dm, {
              size: 20
            })]
          }), C.jsxs("div", {
            className: "overflow-hidden",
            children: [C.jsx("p", {
              className: "font-medium text-sm text-text truncate",
              title: t.name,
              children: t.name
            }), C.jsxs("p", {
              className: "text-xs text-text/70",
              children: [v(t.size), " - ", v(u), " =", u !== null && n === "completed" && C.jsxs("span", {
                className: "text-green-500 ml-1",
                children: [v(t.size - u)]
              })]
            })]
          })]
        }), C.jsxs("div", {
          className: "flex gap-2",
          children: [n === "completed" && C.jsx(Vs, {
            variant: "ghost",
            size: "icon",
            onClick: c,
            title: "Download WebP",
            children: C.jsx(xw, {
              size: 18
            })
          }), C.jsx(Vs, {
            variant: "ghost",
            size: "icon",
            onClick: () => i(e),
            title: "Remove",
            children: C.jsx(Sw, {
              size: 18
            })
          })]
        })]
      }), n === "error" && r && C.jsx("div", {
        className: "mt-1 text-xs text-red-500 bg-red-50 p-2 rounded",
        children: r
      })]
    })
}
  , EC = () => {
    const [e, t] = w.useState([])
      , { toast: n } = fc()
      , r = w.useCallback(d => {
        if (e.length >= 5) {
          n({
            variant: "destructive",
            title: "达到上限",
            description: "请先删除部分文件或清空列表。",
            duration: 3e3
          });
          return
        }
        const f = 5 - e.length
          , v = d.slice(0, f).map(y => {
            try {
              return gC(y),
              {
                id: yC(),
                file: y,
                status: "idle"
              }
            } catch (m) {
              const x = m instanceof Error ? m.message : "Invalid file";
              return n({
                variant: "destructive",
                title: "Invalid File",
                description: x,
                duration: 3e3
              }),
                null
            }
          }
          ).filter(Boolean);
        t(y => [...y, ...v]),
          d.length > f && n({
            variant: "default",
            title: "部分文件未添加",
            description: `一次最多只可以处理 ${f} 个文件。`,
            duration: 3e3
          })
      }
        , [e.length, n])
      , o = (d, f, c) => {
        t(v => v.map(y => y.id === d ? {
          ...y,
          status: f,
          error: c
        } : y))
      }
      , i = d => {
        t(f => f.filter(c => c.id !== d))
      }
      , s = () => {
        t([])
      }
      , { getRootProps: l, getInputProps: a, isDragActive: u } = Qg({
        accept: {
          "image/png": [".png"],
          "image/jpeg": [".jpg", ".jpeg"],
          "image/gif": [".gif"],
          "image/bmp": [".bmp"]
        },
        onDrop: r
      });
    return C.jsxs("div", {
      className: "w-full flex flex-col gap-8",
      children: [C.jsxs("div", {
        ...l(),
        className: `flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-10 transition-all cursor-pointer
          ${u ? "border-primary bg-primary/5" : "border-border bg-accent-green/10 hover:border-primary/50 hover:bg-primary/5"}`,
        children: [C.jsx("input", {
          ...a()
        }), C.jsx("div", {
          className: "w-16 h-16 rounded-full flex items-center justify-center bg-primary/10 mb-4",
          children: C.jsx(Cw, {
            className: `text-primary ${u ? "animate-bounce-subtle" : ""}`,
            size: 24
          })
        }), C.jsxs("div", {
          className: "text-center",
          children: [C.jsx("h3", {
            className: "text-base font-semibold text-text",
            children: u ? "Drop images here" : "拖拽或点击上传"
          }), C.jsx("p", {
            className: "text-sm mt-1 text-text/70",
            children: "一次最多5张"
          })]
        })]
      }), e.length > 0 && C.jsxs(C.Fragment, {
        children: [C.jsx("div", {
          className: "space-y-3",
          children: e.map(d => C.jsx(xC, {
            id: d.id,
            file: d.file,
            status: d.status,
            error: d.error,
            onStatusChange: o,
            onRemove: i
          }, d.id))
        }), C.jsx("div", {
          className: "flex justify-center",
          children: C.jsx(Vs, {
            variant: "outline",
            onClick: s,
            className: "border-primary/30 text-primary hover:text-primary-hover hover:border-primary",
            children: "清空列表"
          })
        })]
      })]
    })
  }
  , SC = () => C.jsxs("div", {
    className: "min-h-screen flex flex-col bg-gradient-to-b from-white to-primary/5",
    children: [C.jsx("header", {
      className: "w-full px-6 py-8 flex justify-center",
      children: C.jsx("div", {
        className: "max-w-3xl w-full",
        children: C.jsxs("div", {
          className: "text-center mb-6",
          children: [C.jsx("h2", {
            className: "text-4xl sm:text-5xl font-bold bg-gradient-to-r from-secondary to-primary inline-block text-transparent bg-clip-text",
            children: "PNG to WebP"
          }), C.jsx("p", {
            className: "text-text/80 mt-2 max-w-2xl mx-auto",
            children: "支持 PNG/JPEG/GIF/BMP 转 WebP 格式"
          })]
        })
      })
    }), C.jsx("main", {
      className: "flex-1 w-full px-6 pb-12",
      children: C.jsxs("div", {
        className: "max-w-3xl mx-auto",
        children: [C.jsx(EC, {}), C.jsx("div", {
          className: "mt-12 text-sm text-center text-text/60 max-w-lg mx-auto",
          children: C.jsx("p", {
            children: "WebP 文件通常比相同质量的 PNG 或 JPEG 文件小 25-35%"
          })
        })]
      })
    })]
  })
  , CC = () => {
    const e = Ag();
    return w.useEffect(() => {
      console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
      , [e.pathname]),
      C.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-100",
        children: C.jsxs("div", {
          className: "text-center",
          children: [C.jsx("h1", {
            className: "text-4xl font-bold mb-4",
            children: "404"
          }), C.jsx("p", {
            className: "text-xl text-gray-600 mb-4",
            children: "Oops! Page not found"
          }), C.jsx("a", {
            href: "/",
            className: "text-blue-500 hover:text-blue-700 underline",
            children: "Return to Home"
          })]
        })
      })
  }
  , bC = new _E
  , kC = () => C.jsx(AE, {
    client: bC,
    children: C.jsxs(lE, {
      children: [C.jsx(i1, {}), C.jsx(M1, {}), C.jsx(gS, {
        children: C.jsxs(pS, {
          children: [C.jsx(cu, {
            path: "/",
            element: C.jsx(SC, {})
          }), C.jsx(cu, {
            path: "*",
            element: C.jsx(CC, {})
          })]
        })
      })]
    })
  });
tm(document.getElementById("root")).render(C.jsx(kC, {}));

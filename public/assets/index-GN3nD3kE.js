var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)),
    t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            }));
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  );
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var l = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.for(`react.view_transition`),
      m = Symbol.iterator;
    function h(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (m && e[m]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var g = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      _ = Object.assign,
      v = {};
    function y(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    ((y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function b() {}
    b.prototype = y.prototype;
    function x(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    var S = (x.prototype = new b());
    ((S.constructor = x), _(S, y.prototype), (S.isPureReactComponent = !0));
    var C = Array.isArray;
    function w() {}
    var T = { H: null, A: null, T: null, S: null },
      ee = Object.prototype.hasOwnProperty;
    function E(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function te(e, t) {
      return E(e.type, t, e.props);
    }
    function D(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function ne(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var re = /\/+/g;
    function O(e, t) {
      return typeof e == `object` && e && e.key != null
        ? ne(`` + e.key)
        : t.toString(36);
    }
    function ie(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(w, w)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function ae(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), ae(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + O(e, 0) : a),
          C(o)
            ? ((i = ``),
              c != null && (i = c.replace(re, `$&/`) + `/`),
              ae(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (D(o) &&
                (o = te(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(re, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (C(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + O(a, u)), (c += ae(a, r, i, s, o)));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done; )
          ((a = a.value), (s = l + O(a, u++)), (c += ae(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return ae(ie(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function oe(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        ae(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function se(e) {
      if (e._status === -1) {
        var t = e._result,
          n = t();
        (n.then(
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = t),
              n.status === void 0 && ((n.status = `fulfilled`), (n.value = t)));
          },
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = t),
              n.status === void 0 && ((n.status = `rejected`), (n.reason = t)));
          },
        ),
          e._status === -1 && ((e._status = 0), (e._result = n)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var ce =
      typeof reportError == `function`
        ? reportError
        : function (e) {
            if (
              typeof window == `object` &&
              typeof window.ErrorEvent == `function`
            ) {
              var t = new window.ErrorEvent(`error`, {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == `object` && e && typeof e.message == `string`
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == `object` &&
              typeof process.emit == `function`
            ) {
              process.emit(`uncaughtException`, e);
              return;
            }
            console.error(e);
          };
    function le(e) {
      var t = T.T,
        n = {};
      ((n.types = t === null ? null : t.types), (T.T = n));
      try {
        var r = e(),
          i = T.S;
        (i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(w, ce));
      } catch (e) {
        ce(e);
      } finally {
        (t !== null && n.types !== null && (t.types = n.types), (T.T = t));
      }
    }
    function ue(e) {
      var t = T.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else le(ue.bind(null, e));
    }
    var de = {
      map: oe,
      forEach: function (e, t, n) {
        oe(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          oe(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          oe(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!D(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`,
          );
        return e;
      },
    };
    ((e.Activity = f),
      (e.Children = de),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return T.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = ue),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = _({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !ee.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return E(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            ee.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return E(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = D),
      (e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: { _status: -1, _result: e },
          _init: se,
        };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = le),
      (e.unstable_useCacheRefresh = function () {
        return T.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return T.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return T.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return T.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return T.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return T.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return T.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return T.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return T.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return T.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return T.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return T.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return T.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return T.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return T.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return T.H.useRef(e);
      }),
      (e.useState = function (e) {
        return T.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return T.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return T.H.useTransition();
      }),
      (e.version = `19.3.1`));
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) ((m = !0), S || ((S = !0), te()));
        else {
          var t = n(l);
          t !== null && re(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      C = -1,
      w = 5,
      T = -1;
    function ee() {
      return g ? !0 : !(e.unstable_now() - T < w);
    }
    function E() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        T = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && ee());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && re(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? te() : (S = !1);
        }
      }
    }
    var te;
    if (typeof y == `function`)
      te = function () {
        y(E);
      };
    else if (typeof MessageChannel < `u`) {
      var D = new MessageChannel(),
        ne = D.port2;
      ((D.port1.onmessage = E),
        (te = function () {
          ne.postMessage(null);
        }));
    } else
      te = function () {
        _(E, 0);
      };
    function re(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (w = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), re(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), te()))),
          r
        );
      }),
      (e.unstable_shouldYield = ee),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  f = o((e, t) => {
    t.exports = d();
  }),
  p = o((e) => {
    var t = u();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var i = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      a = Symbol.for(`react.portal`),
      o = Symbol.for(`react.recoverable`),
      s = Symbol.for(`react.optimistic_key`);
    function c(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: a,
        key: r == null ? null : r === s ? s : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
      (e.browser = function (e) {
        return { $$typeof: o, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var r =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(n(299));
        return c(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = l.T,
          n = i.p;
        try {
          if (((l.T = null), (i.p = 2), e)) return e();
        } finally {
          ((l.T = t), (i.p = n), i.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          i.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && i.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            a = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? i.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: a, fetchPriority: o },
              )
            : n === `script` &&
              i.d.X(e, {
                crossOrigin: r,
                integrity: a,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              i.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? i.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          i.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            i.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else i.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        i.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return l.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return l.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.1`));
  }),
  m = o((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = p()));
  }),
  h = o((e) => {
    var t = f(),
      n = u(),
      r = m();
    function i(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function a(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function o(e) {
      for (var t = e, n = t; n && !n.alternate; )
        ((t = n), t.flags & 4098 && (e = t.return), (n = t.return));
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function s(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function c(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = o(e)), t === null)) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (((r = a.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s; ) {
            if (s === n) return (l(a), e);
            if (s === r) return (l(a), t);
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) ((n = a), (r = s));
        else {
          for (var c = !1, u = a.child; u; ) {
            if (u === n) {
              ((c = !0), (n = a), (r = s));
              break;
            }
            if (u === r) {
              ((c = !0), (r = a), (n = s));
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u; ) {
              if (u === n) {
                ((c = !0), (n = s), (r = a));
                break;
              }
              if (u === r) {
                ((c = !0), (r = s), (n = a));
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = p(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function h(e, t, n, r, i, a) {
      for (; e !== null; ) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            h(e.child, t, n, r, i, a))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function g(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function _(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
      )
        e = e.return;
      return t;
    }
    function v(e) {
      var t = [null, null],
        n = g(e);
      return (n === null || y(t, e, n.child, { foundSelf: !1 }), t);
    }
    function y(e, t, n, r) {
      for (; n !== null; ) {
        if (n === t) r.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (r.foundSelf) return ((e[1] = n), !0);
          e[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          y(e, t, n.child, r)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function b(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(i(559));
      }
    }
    var x = null,
      S = null;
    function C(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function w(e, t, n) {
      return e === n ? ((S = e), !1) : e === t && (S !== null && (x = e), !0);
    }
    function T(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function ee(e, t, n) {
      for (var r = 0, i = e; i; i = n(i)) r++;
      i = 0;
      for (var a = t; a; a = n(a)) i++;
      for (; 0 < r - i; ) ((e = n(e)), r--);
      for (; 0 < i - r; ) ((t = n(t)), i--);
      for (; r--; ) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        ((e = n(e)), (t = n(t)));
      }
      return null;
    }
    var E = Object.assign,
      te = Symbol.for(`react.element`),
      D = Symbol.for(`react.transitional.element`),
      ne = Symbol.for(`react.portal`),
      re = Symbol.for(`react.fragment`),
      O = Symbol.for(`react.strict_mode`),
      ie = Symbol.for(`react.profiler`),
      ae = Symbol.for(`react.consumer`),
      oe = Symbol.for(`react.context`),
      se = Symbol.for(`react.forward_ref`),
      ce = Symbol.for(`react.suspense`),
      le = Symbol.for(`react.suspense_list`),
      ue = Symbol.for(`react.memo`),
      de = Symbol.for(`react.lazy`),
      fe = Symbol.for(`react.activity`),
      pe = Symbol.for(`react.legacy_hidden`),
      me = Symbol.for(`react.memo_cache_sentinel`),
      he = Symbol.for(`react.view_transition`),
      ge = Symbol.for(`react.recoverable`),
      _e = Symbol.iterator;
    function ve(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (_e && e[_e]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var ye = Symbol.for(`react.client.reference`);
    function be(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === ye ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case re:
          return `Fragment`;
        case ie:
          return `Profiler`;
        case O:
          return `StrictMode`;
        case ce:
          return `Suspense`;
        case le:
          return `SuspenseList`;
        case fe:
          return `Activity`;
        case he:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case ne:
            return `Portal`;
          case oe:
            return e.displayName || `Context`;
          case ae:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case se:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case ue:
            return (
              (t = e.displayName || null),
              t === null ? be(e.type) || `Memo` : t
            );
          case de:
            ((t = e._payload), (e = e._init));
            try {
              return be(e(t));
            } catch {}
        }
      return null;
    }
    var xe = Array.isArray,
      k = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      A = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Se = { pending: !1, data: null, method: null, action: null },
      Ce = [],
      we = -1;
    function Te(e) {
      return { current: e };
    }
    function Ee(e) {
      0 > we || ((e.current = Ce[we]), (Ce[we] = null), we--);
    }
    function j(e, t) {
      (we++, (Ce[we] = e.current), (e.current = t));
    }
    var De = Te(null),
      Oe = Te(null),
      ke = Te(null),
      Ae = Te(null);
    function je(e, t) {
      switch ((j(ke, t), j(Oe, e), j(De, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = up(t)), (e = dp(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (Ee(De), j(De, e));
    }
    function Me() {
      (Ee(De), Ee(Oe), Ee(ke));
    }
    function Ne(e) {
      var t = e.memoizedState;
      (t !== null && ((sh._currentValue = t.memoizedState), j(Ae, e)),
        (t = De.current));
      var n = dp(t, e.type);
      t !== n && (j(Oe, e), j(De, n));
    }
    function Pe(e) {
      (Oe.current === e && (Ee(De), Ee(Oe)),
        Ae.current === e && (Ee(Ae), (sh._currentValue = Se)));
    }
    var Fe, Ie;
    function Le(e) {
      if (Fe === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((Fe = (t && t[1]) || ``),
            (Ie =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        Fe +
        e +
        Ie
      );
    }
    var Re = !1;
    function ze(e, t) {
      if (!e || Re) return ``;
      Re = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  n = !1;
                  try {
                    var i = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      `props`,
                    );
                    (Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (n = !0),
                      new e());
                  } finally {
                    n &&
                      (i === void 0
                        ? delete e.prototype.props
                        : Object.defineProperty(e.prototype, "props", i));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (
            ;
            i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);
          )
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((Re = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Le(n) : ``;
    }
    function Be(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Le(e.type);
        case 16:
          return Le(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Le(`Suspense Fallback`)
            : Le(`Suspense`);
        case 19:
          return Le(`SuspenseList`);
        case 0:
        case 15:
          return ze(e.type, !1);
        case 11:
          return ze(e.type.render, !1);
        case 1:
          return ze(e.type, !0);
        case 31:
          return Le(`Activity`);
        case 30:
          return Le(`ViewTransition`);
        default:
          return ``;
      }
    }
    function Ve(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Be(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var He = Object.prototype.hasOwnProperty,
      Ue = t.unstable_scheduleCallback,
      We = t.unstable_cancelCallback,
      Ge = t.unstable_shouldYield,
      Ke = t.unstable_requestPaint,
      qe = t.unstable_now,
      Je = t.unstable_getCurrentPriorityLevel,
      Ye = t.unstable_ImmediatePriority,
      Xe = t.unstable_UserBlockingPriority,
      Ze = t.unstable_NormalPriority,
      Qe = t.unstable_LowPriority,
      $e = t.unstable_IdlePriority,
      et = t.log,
      tt = t.unstable_setDisableYieldValue,
      nt = null,
      rt = null;
    function it(e) {
      if (
        (typeof et == `function` && tt(e),
        rt && typeof rt.setStrictMode == `function`)
      )
        try {
          rt.setStrictMode(nt, e);
        } catch {}
    }
    var at = Math.clz32 ? Math.clz32 : ct,
      ot = Math.log,
      st = Math.LN2;
    function ct(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((ot(e) / st) | 0)) | 0);
    }
    var lt = 256,
      ut = 262144,
      dt = 4194304;
    function ft(e) {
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
          return e & -e;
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
    function pt(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = ft(n)))
                : (i = ft(o))
              : (i = ft(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = ft(n)))
                  : (i = ft(o)))
              : (i = ft(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function mt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ht(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n; ) {
          var r = 31 - at(n),
            i = 1 << r;
          ((t |= e[r]), (n &= ~i));
        }
      return t;
    }
    function gt(e, t) {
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
    function _t() {
      var e = dt;
      return ((dt <<= 1), !(dt & 62914560) && (dt = 4194304), e);
    }
    function vt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function yt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function bt(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - at(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && xt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function xt(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - at(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function St(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - at(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function Ct(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : wt(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function wt(e) {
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
    function Tt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function Et() {
      var e = A.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function Dt(e, t) {
      var n = A.p;
      try {
        return ((A.p = e), t());
      } finally {
        A.p = n;
      }
    }
    var Ot = Math.random().toString(36).slice(2),
      kt = `__reactFiber$` + Ot,
      At = `__reactProps$` + Ot,
      jt = `__reactContainer$` + Ot,
      Mt = `__reactEvents$` + Ot,
      Nt = `__reactListeners$` + Ot,
      M = `__reactHandles$` + Ot,
      Pt = `__reactResources$` + Ot,
      Ft = `__reactMarker$` + Ot,
      It = `__reactLoad$` + Ot;
    function Lt(e) {
      (delete e[kt], delete e[At], delete e[Nt], delete e[M]);
    }
    function Rt(e) {
      var t;
      if ((t = e[kt])) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[jt] || n[kt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null; ) {
              if ((n = e[kt])) return n;
              e = fm(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function zt(e) {
      if ((e = e[kt] || e[jt])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Bt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function Vt(e) {
      var t = e[Pt];
      return (
        (t ||= e[Pt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function N(e) {
      e[Ft] = !0;
    }
    function Ht(e) {
      e[It] = void 0;
    }
    var Ut = new Set(),
      Wt = {};
    function Gt(e, t) {
      (Kt(e, t), Kt(e + `Capture`, t));
    }
    function Kt(e, t) {
      for (Wt[e] = t, e = 0; e < t.length; e++) Ut.add(t[e]);
    }
    var qt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      Jt = {},
      Yt = {};
    function Xt(e) {
      return He.call(Yt, e)
        ? !0
        : He.call(Jt, e)
          ? !1
          : qt.test(e)
            ? (Yt[e] = !0)
            : ((Jt[e] = !0), !1);
    }
    var P = !1;
    function Zt() {
      var e = P;
      return ((P = !1), e);
    }
    function Qt(e, t, n) {
      if (Xt(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, n);
        }
      }
    }
    function $t(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, n);
      }
    }
    function en(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, r);
      }
    }
    function tn(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function nn(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function rn(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function an(e) {
      if (!e._valueTracker) {
        var t = nn(e) ? `checked` : `value`;
        e._valueTracker = rn(e, t, `` + e[t]);
      }
    }
    function on(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = nn(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var sn = /[\n"\\]/g;
    function cn(e) {
      return e.replace(sn, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function ln(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + tn(t))
            : e.value !== `` + tn(t) && (e.value = `` + tn(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : dn(e, tn(n))
          : o === `number` && e.value == t
            ? dn(e, tn(e.value))
            : dn(e, tn(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + tn(s))
          : e.removeAttribute(`name`));
    }
    function un(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          an(e);
          return;
        }
        ((n = n == null ? `` : `` + tn(n)),
          (t = t == null ? n : `` + tn(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        an(e));
    }
    function dn(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function fn(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + tn(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function pn(e, t, n) {
      t != null && ((t = `` + tn(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + tn(n));
    }
    function mn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (xe(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = tn(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        an(e));
    }
    function hn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var gn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function _n(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || gn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function vn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``),
            (P = !0));
        for (var a in t)
          ((r = t[a]),
            t.hasOwnProperty(a) && n[a] !== r && (_n(e, a, r), (P = !0)));
      } else for (var o in t) t.hasOwnProperty(o) && _n(e, o, t[o]);
    }
    function yn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var bn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`maskType`, `mask-type`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      xn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Sn(e) {
      return xn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function Cn() {}
    var wn = null;
    function Tn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var En = null,
      Dn = null;
    function On(e) {
      var t = zt(e);
      if (t && (e = t.stateNode)) {
        var n = e[At] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (ln(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + cn(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[At] || null;
                  if (!a) throw Error(i(90));
                  ln(
                    r,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && on(r));
            }
            break a;
          case `textarea`:
            pn(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && fn(e, !!n.multiple, t, !1));
        }
      }
    }
    var kn = !1;
    function An(e, t, n) {
      if (kn) return e(t, n);
      kn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((kn = !1),
          (En !== null || Dn !== null) &&
            (zd(), En && ((t = En), (e = Dn), (Dn = En = null), On(t), e)))
        )
          for (t = 0; t < e.length; t++) On(e[t]);
      }
    }
    function jn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[At] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var Mn =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      Nn = !1;
    if (Mn)
      try {
        var Pn = {};
        (Object.defineProperty(Pn, "passive", {
          get: function () {
            Nn = !0;
          },
        }),
          window.addEventListener(`test`, Pn, Pn),
          window.removeEventListener(`test`, Pn, Pn));
      } catch {
        Nn = !1;
      }
    var Fn = null,
      In = null,
      Ln = null;
    function Rn() {
      if (Ln) return Ln;
      var e,
        t = In,
        n = t.length,
        r,
        i = `value` in Fn ? Fn.value : Fn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Ln = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function zn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Bn() {
      return !0;
    }
    function Vn() {
      return !1;
    }
    function Hn(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? Bn
            : Vn),
          (this.isPropagationStopped = Vn),
          this
        );
      }
      return (
        E(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Bn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Bn));
          },
          persist: function () {},
          isPersistent: Bn,
        }),
        t
      );
    }
    var Un = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Wn = Hn(Un),
      Gn = E({}, Un, { view: 0, detail: 0 }),
      Kn = Hn(Gn),
      qn,
      Jn,
      Yn,
      Xn = E({}, Gn, {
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
        getModifierState: sr,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== Yn &&
                (Yn && e.type === `mousemove`
                  ? ((qn = e.screenX - Yn.screenX),
                    (Jn = e.screenY - Yn.screenY))
                  : (Jn = qn = 0),
                (Yn = e)),
              qn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Jn;
        },
      }),
      Zn = Hn(Xn),
      Qn = Hn(E({}, Xn, { dataTransfer: 0 })),
      $n = Hn(E({}, Gn, { relatedTarget: 0 })),
      er = Hn(
        E({}, Un, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      tr = Hn(
        E({}, Un, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      nr = Hn(E({}, Un, { data: 0 })),
      rr = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      ir = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      ar = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function or(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = ar[e])
          ? !!t[e]
          : !1;
    }
    function sr() {
      return or;
    }
    var cr = Hn(
        E({}, Gn, {
          key: function (e) {
            if (e.key) {
              var t = rr[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = zn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? ir[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: sr,
          charCode: function (e) {
            return e.type === `keypress` ? zn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? zn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      lr = Hn(
        E({}, Xn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      ur = Hn(E({}, Un, { submitter: 0 })),
      dr = Hn(
        E({}, Gn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: sr,
        }),
      ),
      fr = Hn(E({}, Un, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      pr = Hn(
        E({}, Xn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      mr = Hn(E({}, Un, { newState: 0, oldState: 0, source: 0 })),
      hr = [9, 13, 27, 32],
      gr = Mn && `CompositionEvent` in window,
      _r = null;
    Mn && `documentMode` in document && (_r = document.documentMode);
    var vr = Mn && `TextEvent` in window && !_r,
      yr = Mn && (!gr || (_r && 8 < _r && 11 >= _r)),
      br = ` `,
      xr = !1;
    function Sr(e, t) {
      switch (e) {
        case `keyup`:
          return hr.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function Cr(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var wr = !1;
    function Tr(e, t) {
      switch (e) {
        case `compositionend`:
          return Cr(t);
        case `keypress`:
          return t.which === 32 ? ((xr = !0), br) : null;
        case `textInput`:
          return ((e = t.data), e === br && xr ? null : e);
        default:
          return null;
      }
    }
    function Er(e, t) {
      if (wr)
        return e === `compositionend` || (!gr && Sr(e, t))
          ? ((e = Rn()), (Ln = In = Fn = null), (wr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return yr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var Dr = {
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
      week: !0,
    };
    function Or(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!Dr[e.type] : t === `textarea`;
    }
    function kr(e, t, n, r) {
      (En ? (Dn ? Dn.push(r) : (Dn = [r])) : (En = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new Wn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var Ar = null,
      jr = null;
    function Mr(e) {
      Vf(e, 0);
    }
    function Nr(e) {
      if (on(Bt(e))) return e;
    }
    function Pr(e, t) {
      if (e === `change`) return t;
    }
    var Fr = !1;
    if (Mn) {
      var Ir;
      if (Mn) {
        var Lr = `oninput` in document;
        if (!Lr) {
          var Rr = document.createElement(`div`);
          (Rr.setAttribute(`oninput`, `return;`),
            (Lr = typeof Rr.oninput == `function`));
        }
        Ir = Lr;
      } else Ir = !1;
      Fr = Ir && (!document.documentMode || 9 < document.documentMode);
    }
    function zr() {
      Ar && (Ar.detachEvent(`onpropertychange`, Br), (jr = Ar = null));
    }
    function Br(e) {
      if (e.propertyName === `value` && Nr(jr)) {
        var t = [];
        (kr(t, jr, e, Tn(e)), An(Mr, t));
      }
    }
    function Vr(e, t, n) {
      e === `focusin`
        ? (zr(), (Ar = t), (jr = n), Ar.attachEvent(`onpropertychange`, Br))
        : e === `focusout` && zr();
    }
    function Hr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return Nr(jr);
    }
    function Ur(e, t) {
      if (e === `click`) return Nr(t);
    }
    function Wr(e, t) {
      if (e === `input` || e === `change`) return Nr(t);
    }
    function Gr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Kr = typeof Object.is == `function` ? Object.is : Gr;
    function qr(e, t) {
      if (Kr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!He.call(t, i) || !Kr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Jr(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Yr(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Xr(e, t) {
      var n = Yr(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Yr(n);
      }
    }
    function Zr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Zr(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function Qr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Jr(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Jr(e.document);
      }
      return t;
    }
    function $r(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var ei = Mn && `documentMode` in document && 11 >= document.documentMode,
      ti = null,
      ni = null,
      ri = null,
      ii = !1;
    function ai(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      ii ||
        ti == null ||
        ti !== Jr(r) ||
        ((r = ti),
        `selectionStart` in r && $r(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (ri && qr(ri, r)) ||
          ((ri = r),
          (r = Jf(ni, `onSelect`)),
          0 < r.length &&
            ((t = new Wn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = ti))));
    }
    function oi(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var si = {
        animationend: oi(`Animation`, `AnimationEnd`),
        animationiteration: oi(`Animation`, `AnimationIteration`),
        animationstart: oi(`Animation`, `AnimationStart`),
        transitionrun: oi(`Transition`, `TransitionRun`),
        transitionstart: oi(`Transition`, `TransitionStart`),
        transitioncancel: oi(`Transition`, `TransitionCancel`),
        transitionend: oi(`Transition`, `TransitionEnd`),
      },
      ci = {},
      li = {};
    Mn &&
      ((li = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete si.animationend.animation,
        delete si.animationiteration.animation,
        delete si.animationstart.animation),
      `TransitionEvent` in window || delete si.transitionend.transition);
    function ui(e) {
      if (ci[e]) return ci[e];
      if (!si[e]) return e;
      var t = si[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in li) return (ci[e] = t[n]);
      return e;
    }
    var di = ui(`animationend`),
      fi = ui(`animationiteration`),
      pi = ui(`animationstart`),
      mi = ui(`transitionrun`),
      hi = ui(`transitionstart`),
      gi = ui(`transitioncancel`),
      _i = ui(`transitionend`),
      vi = new Map(),
      yi =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    yi.push(`scrollEnd`);
    function bi(e, t) {
      (vi.set(e, t), Gt(t, [e]));
    }
    var xi = 0;
    function Si(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = bd.identifierPrefix;
      var n = xi++;
      return ((e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e));
    }
    function Ci(e) {
      if (e == null || typeof e == `string`) return e;
      var t = null,
        n = Od;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = e[n[r]];
          if (i != null) {
            if (i === `none`) return `none`;
            t = t == null ? i : t + (` ` + i);
          }
        }
      return t ?? e.default;
    }
    function wi(e, t) {
      return (
        (e = Ci(e)),
        (t = Ci(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var Ti =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      Ei = [],
      Di = 0,
      Oi = 0;
    function ki() {
      for (var e = Di, t = (Oi = Di = 0); t < e; ) {
        var n = Ei[t];
        Ei[t++] = null;
        var r = Ei[t];
        Ei[t++] = null;
        var i = Ei[t];
        Ei[t++] = null;
        var a = Ei[t];
        if (((Ei[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && Ni(n, i, a);
      }
    }
    function Ai(e, t, n, r) {
      ((Ei[Di++] = e),
        (Ei[Di++] = t),
        (Ei[Di++] = n),
        (Ei[Di++] = r),
        (Oi |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function ji(e, t, n, r) {
      return (Ai(e, t, n, r), Pi(e));
    }
    function Mi(e, t) {
      return (Ai(e, null, null, t), Pi(e));
    }
    function Ni(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - at(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function Pi(e) {
      if (50 < kd) throw ((kd = 0), (Ad = null), Error(i(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var Fi = {};
    function Ii(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Li(e, t, n, r) {
      return new Ii(e, t, n, r);
    }
    function Ri(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function zi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Li(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 1206910976),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Bi(e, t) {
      e.flags &= 1206910978;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Vi(e, t, n, r, a, o) {
      var s = 0;
      if (((r = e), typeof r == `function`)) Ri(r) && (s = 1);
      else if (typeof r == `string`)
        s = qm(e, n, De.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (r) {
          case fe:
            return (
              (e = Li(31, n, t, a)),
              (e.elementType = fe),
              (e.lanes = o),
              e
            );
          case re:
            return Hi(n.children, a, o, t);
          case O:
            ((s = 8), (a |= 24));
            break;
          case ie:
            return (
              (e = Li(12, n, t, a | 2)),
              (e.elementType = ie),
              (e.lanes = o),
              e
            );
          case ce:
            return (
              (e = Li(13, n, t, a)),
              (e.elementType = ce),
              (e.lanes = o),
              e
            );
          case le:
            return (
              (e = Li(19, n, t, a)),
              (e.elementType = le),
              (e.lanes = o),
              e
            );
          case pe:
          case he:
            return (
              (e = a | 32),
              (e = Li(30, n, t, e)),
              (e.elementType = he),
              (e.lanes = o),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof r == `object` && r)
              switch (r.$$typeof) {
                case oe:
                  s = 10;
                  break a;
                case ae:
                  s = 9;
                  break a;
                case se:
                  s = 11;
                  break a;
                case ue:
                  s = 14;
                  break a;
                case de:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(i(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = Li(s, n, t, a)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Hi(e, t, n, r) {
      return ((e = Li(7, e, r, t)), (e.lanes = n), e);
    }
    function Ui(e, t, n) {
      return ((e = Li(6, e, null, t)), (e.lanes = n), e);
    }
    function Wi(e) {
      var t = Li(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Gi(e, t, n) {
      return (
        (t = Li(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Ki = new WeakMap();
    function qi(e, t) {
      if (typeof e == `object` && e) {
        var n = Ki.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ve(t) }), Ki.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ve(t) };
    }
    var Ji = [],
      Yi = 0,
      Xi = null,
      Zi = 0,
      Qi = [],
      $i = 0,
      ea = null,
      ta = 1,
      na = ``;
    function ra(e, t) {
      ((Ji[Yi++] = Zi), (Ji[Yi++] = Xi), (Xi = e), (Zi = t));
    }
    function ia(e, t, n) {
      ((Qi[$i++] = ta), (Qi[$i++] = na), (Qi[$i++] = ea), (ea = e));
      var r = ta;
      e = na;
      var i = 32 - at(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - at(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (ta = (1 << (32 - at(t) + i)) | (n << i) | r),
          (na = a + e));
      } else ((ta = (1 << a) | (n << i) | r), (na = e));
    }
    function aa(e) {
      e.return !== null && (ra(e, 1), ia(e, 1, 0));
    }
    function oa(e) {
      for (; e === Xi; )
        ((Xi = Ji[--Yi]), (Ji[Yi] = null), (Zi = Ji[--Yi]), (Ji[Yi] = null));
      for (; e === ea; )
        ((ea = Qi[--$i]),
          (Qi[$i] = null),
          (na = Qi[--$i]),
          (Qi[$i] = null),
          (ta = Qi[--$i]),
          (Qi[$i] = null));
    }
    function sa(e, t) {
      ((Qi[$i++] = ta),
        (Qi[$i++] = na),
        (Qi[$i++] = ea),
        (ta = t.id),
        (na = t.overflow),
        (ea = e));
    }
    var ca = null,
      F = null,
      I = !1,
      la = null,
      ua = !1,
      da = Error(i(519));
    function fa(e) {
      throw (
        va(
          qi(
            Error(
              i(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        da
      );
    }
    function pa(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[kt] = e), (t[At] = r), n)) {
        case `dialog`:
          (Q(`cancel`, t), Q(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < zf.length; n++) Q(zf[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Q(`error`, t), Q(`load`, t));
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          (Q(`invalid`, t),
            un(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          (Q(`invalid`, t), mn(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        ep(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = Cn),
            (t = !0))
          : (t = !1),
        t || fa(e, !0));
    }
    function ma(e) {
      for (ca = e.return; ca; )
        switch (ca.tag) {
          case 5:
          case 31:
          case 13:
            ua = !1;
            return;
          case 27:
          case 3:
            ua = !0;
            return;
          default:
            ca = ca.return;
        }
    }
    function ha(e) {
      if (e !== ca) return !1;
      if (!I) return (ma(e), (I = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && F && fa(e),
        ma(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        F = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        F = dm(e);
      } else
        t === 27
          ? ((t = F), Sp(e.type) ? ((e = um), (um = null), (F = e)) : (F = t))
          : (F = ca ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function ga() {
      ((F = ca = null), (I = !1));
    }
    function _a() {
      var e = la;
      return (
        e !== null &&
          (pd === null ? (pd = e) : pd.push.apply(pd, e), (la = null)),
        e
      );
    }
    function va(e) {
      la === null ? (la = [e]) : la.push(e);
    }
    var ya = Te(null),
      ba = null,
      xa = null;
    function Sa(e, t, n) {
      (j(ya, t._currentValue), (t._currentValue = n));
    }
    function Ca(e) {
      ((e._currentValue = ya.current), Ee(ya));
    }
    function wa(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function Ta(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null; ) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  wa(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (((s = a.return), s === null)) throw Error(i(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            wa(s, n, e),
            (s = null));
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (s = a.alternate),
              s !== null && (s.lanes |= n),
              wa(a.return, n, e),
              (s = a.child),
              (s = s === null ? null : s.sibling))
            : (s = a.child);
        if (s !== null) s.return = a;
        else
          for (s = a; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((a = s.sibling), a !== null)) {
              ((a.return = s.return), (s = a));
              break;
            }
            s = s.return;
          }
        a = s;
      }
    }
    function Ea(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null; ) {
        if (!o) {
          if (a.flags & 524288) o = !0;
          else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = a.type;
            Kr(a.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (a === Ae.current) {
          if (((s = a.alternate), s === null)) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        a = a.return;
      }
      return (e !== null && Ta(t, e, n, r), (t.flags |= 262144), e !== null);
    }
    function Da(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Kr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Oa(e) {
      ((ba = e),
        (xa = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function ka(e) {
      return ja(ba, e);
    }
    function Aa(e, t) {
      return (ba === null && Oa(e), ja(e, t));
    }
    function ja(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), xa === null)) {
        if (e === null) throw Error(i(308));
        ((xa = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else xa = xa.next = t;
      return n;
    }
    var Ma =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      Na = t.unstable_scheduleCallback,
      Pa = t.unstable_NormalPriority,
      Fa = {
        $$typeof: oe,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Ia() {
      return { controller: new Ma(), data: new Map(), refCount: 0 };
    }
    function La(e) {
      (e.refCount--,
        e.refCount === 0 &&
          Na(Pa, function () {
            e.controller.abort();
          }));
    }
    function Ra(e, t) {
      if (e.pendingLanes & 4194048) {
        var n = e.transitionTypes;
        for (
          n === null && (n = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var r = t[e];
          n.indexOf(r) === -1 && n.push(r);
        }
      }
    }
    var za = null;
    function Ba(e) {
      var t = e.transitionTypes;
      return ((e.transitionTypes = null), t);
    }
    var Va = null,
      Ha = 0,
      Ua = 0,
      Wa = null;
    function Ga(e, t) {
      if (Va === null) {
        var n = (Va = []);
        ((Ha = 0),
          (Ua = Pf()),
          (Wa = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (Ha++, t.then(Ka, Ka), t);
    }
    function Ka() {
      if (--Ha === 0 && ((za = null), Va !== null)) {
        Wa !== null && (Wa.status = `fulfilled`);
        var e = Va;
        ((Va = null), (Ua = 0), (Wa = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function qa(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Ja = k.S;
    k.S = function (e, t) {
      if (
        ((gd = qe()),
        typeof t == `object` && t && typeof t.then == `function` && Ga(e, t),
        za !== null)
      )
        for (var n = bf; n !== null; ) (Ra(n, za), (n = n.next));
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null; ) (Ra(r, n), (r = r.next));
        if (Ua !== 0) {
          ((r = za), r === null && (r = za = []));
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      Ja !== null && Ja(e, t);
    };
    var Ya = Te(null);
    function Xa() {
      var e = Ya.current;
      return e === null ? G.pooledCache : e;
    }
    function Za(e, t) {
      t === null ? j(Ya, Ya.current) : j(Ya, t.pool);
    }
    function Qa() {
      var e = Xa();
      return e === null ? null : { parent: Fa._currentValue, pool: e };
    }
    var $a = Error(i(460)),
      eo = Error(i(474)),
      to = Error(i(542)),
      no = { then: function () {} };
    function ro(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function io(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(Cn, Cn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            (e = t.reason),
            co(e),
            e === void 0 && !(`reason` in t) ? Error(i(600)) : e
          );
        default:
          if (typeof t.status == `string`) t.then(Cn, Cn);
          else {
            if (((e = G), e !== null && 100 < e.shellSuspendCounter))
              throw Error(i(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), co(e), e);
          }
          throw ((oo = t), $a);
      }
    }
    function ao(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((oo = e), $a)
          : e;
      }
    }
    var oo = null;
    function so() {
      if (oo === null) throw Error(i(459));
      var e = oo;
      return ((oo = null), e);
    }
    function co(e) {
      if (e === $a || e === to) throw Error(i(483));
    }
    var lo = null,
      uo = 0;
    function fo(e) {
      var t = uo;
      return ((uo += 1), lo === null && (lo = []), io(lo, e, t));
    }
    function po(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function mo(e, t) {
      throw t.$$typeof === te
        ? Error(i(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            i(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function ho(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function a(e, t) {
        return ((e = zi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 134217730), n)
                : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 134217730), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = Ui(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === re
          ? ((e = d(e, t, n.props.children, r, n.key)), po(e, n), e)
          : t !== null &&
              (t.elementType === i ||
                (typeof i == `object` &&
                  i &&
                  i.$$typeof === de &&
                  ao(i) === t.type))
            ? ((t = a(t, n.props)), po(t, n), (t.return = e), t)
            : ((t = Vi(n.type, n.key, n.props, null, e.mode, r)),
              po(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Gi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7
          ? ((t = Hi(n, e.mode, r, i)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = Ui(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case D:
              return (
                (n = Vi(t.type, t.key, t.props, null, e.mode, n)),
                po(n, t),
                (n.return = e),
                n
              );
            case ne:
              return ((t = Gi(t, e.mode, n)), (t.return = e), t);
            case de:
              return ((t = ao(t)), f(e, t, n));
          }
          if (xe(t) || ve(t))
            return ((t = Hi(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, fo(t), n);
          if (t.$$typeof === oe) return f(e, Aa(e, t), n);
          mo(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case D:
              return n.key === i ? l(e, t, n, r) : null;
            case ne:
              return n.key === i ? u(e, t, n, r) : null;
            case de:
              return ((n = ao(n)), p(e, t, n, r));
          }
          if (xe(n) || ve(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, fo(n), r);
          if (n.$$typeof === oe) return p(e, t, Aa(e, n), r);
          mo(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case D:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case ne:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case de:
              return ((r = ao(r)), m(e, t, n, r, i));
          }
          if (xe(r) || ve(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, fo(r), i);
          if (r.$$typeof === oe) return m(e, t, n, Aa(t, r), i);
          mo(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), I && ra(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (I && ra(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          I && ra(i, h),
          l
        );
      }
      function g(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(a, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(a, h), I && ra(a, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(a, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (I && ra(a, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, a, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(a, e);
            }),
          I && ra(a, g),
          u
        );
      }
      function _(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === re &&
            o.key === null &&
            o.props.ref === void 0 &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case D:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === re)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = a(r, o.props.children)),
                          po(c, o),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === de &&
                        ao(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.props)),
                        po(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                o.type === re
                  ? ((c = Hi(o.props.children, e.mode, c, o.key)),
                    po(c, o),
                    (c.return = e),
                    (e = c))
                  : ((c = Vi(o.type, o.key, o.props, null, e.mode, c)),
                    po(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case ne:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                ((c = Gi(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case de:
              return ((o = ao(o)), _(e, r, o, c));
          }
          if (xe(o)) return h(e, r, o, c);
          if (ve(o)) {
            if (((l = ve(o)), typeof l != `function`)) throw Error(i(150));
            return ((o = l.call(o)), g(e, r, o, c));
          }
          if (typeof o.then == `function`) return _(e, r, fo(o), c);
          if (o.$$typeof === oe) return _(e, r, Aa(e, o), c);
          mo(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = a(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = Ui(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          uo = 0;
          var i = _(e, t, n, r);
          return ((lo = null), i);
        } catch (t) {
          if (t === $a || t === to) throw t;
          var a = Li(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var go = ho(!0),
      _o = ho(!1),
      vo = !1;
    function yo(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function bo(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function xo(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function So(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), W & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = Pi(e)),
          Ni(e, null, n),
          t
        );
      }
      return (Ai(e, r, t, n), Pi(e));
    }
    function Co(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), St(e, n));
      }
    }
    function wo(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
      } else
        ((e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t));
    }
    var To = !1;
    function Eo() {
      if (To) {
        var e = Wa;
        if (e !== null) throw e;
      }
    }
    function Do(e, t, n, r) {
      To = !1;
      var i = e.updateQueue;
      vo = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (q & f) === f : (r & f) === f) {
            (f !== 0 && f === Ua && (To = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var m = e,
                h = s;
              f = t;
              var g = n;
              switch (h.tag) {
                case 1:
                  if (((m = h.payload), typeof m == `function`)) {
                    d = m.call(g, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = h.payload),
                    (f = typeof m == `function` ? m.call(g, d, f) : m),
                    f == null)
                  )
                    break a;
                  d = E({}, d, f);
                  break a;
                case 2:
                  vo = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f)));
          } else
            ((p = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (sd |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function Oo(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function ko(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) Oo(n[e], t);
    }
    var Ao = Te(null),
      jo = Te(0);
    function Mo(e, t) {
      ((e = od), j(jo, e), j(Ao, t), (od = e | t.baseLanes));
    }
    function No() {
      (j(jo, od), j(Ao, Ao.current));
    }
    function Po() {
      ((od = jo.current), Ee(Ao), Ee(jo));
    }
    var Fo = Te(null),
      Io = null;
    function Lo(e) {
      var t = e.alternate;
      (j(Ho, Ho.current & 1),
        j(Fo, e),
        Io === null &&
          (t === null || Ao.current !== null || t.memoizedState !== null) &&
          (Io = e));
    }
    function Ro(e) {
      (j(Ho, Ho.current), j(Fo, e), Io === null && (Io = e));
    }
    function zo(e) {
      e.tag === 22
        ? (j(Ho, Ho.current), j(Fo, e), Io === null && (Io = e))
        : Bo();
    }
    function Bo() {
      (j(Ho, Ho.current), j(Fo, Fo.current));
    }
    function Vo(e) {
      (Ee(Fo), Io === e && (Io = null), Ee(Ho));
    }
    var Ho = Te(0);
    function Uo(e, t) {
      (j(Fo, Fo.current), j(Ho, t));
    }
    function Wo(e) {
      (Ee(Ho), Ee(Fo), Io === e && (Io = null));
    }
    function Go(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== `independent`
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Ko = 0,
      L = null,
      R = null,
      qo = null,
      Jo = !1,
      Yo = !1,
      Xo = !1,
      Zo = 0,
      Qo = 0,
      $o = null,
      es = 0;
    function z() {
      throw Error(i(321));
    }
    function ts(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Kr(e[n], t[n])) return !1;
      return !0;
    }
    function ns(e, t, n, r, i, a) {
      return (
        (Ko = a),
        (L = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (k.H = e === null || e.memoizedState === null ? vc : yc),
        (Xo = !1),
        (a = n(r, i)),
        (Xo = !1),
        Yo && (a = is(t, n, r, i)),
        rs(e),
        a
      );
    }
    function rs(e) {
      k.H = _c;
      var t = R !== null && R.next !== null;
      if (((Ko = 0), (qo = R = L = null), (Jo = !1), (Qo = 0), ($o = null), t))
        throw Error(i(300));
      e === null ||
        Ic ||
        ((e = e.dependencies), e !== null && Da(e) && (Ic = !0));
    }
    function is(e, t, n, r) {
      L = e;
      var a = 0;
      do {
        if ((Yo && ($o = null), (Qo = 0), (Yo = !1), 25 <= a))
          throw Error(i(301));
        if (((a += 1), (qo = R = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((k.H = bc), (o = t(n, r)));
      } while (Yo);
      return o;
    }
    function as() {
      var e = k.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? ds(t) : t),
        (e = e.useState()[0]),
        (R === null ? null : R.memoizedState) !== e && (L.flags |= 1024),
        t
      );
    }
    function os() {
      var e = Zo !== 0;
      return ((Zo = 0), e);
    }
    function ss(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function cs(e) {
      if (Jo) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Jo = !1;
      }
      ((Ko = 0), (qo = R = L = null), (Yo = !1), (Qo = Zo = 0), ($o = null));
    }
    function ls() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        qo === null ? (L.memoizedState = qo = e) : (qo = qo.next = e),
        qo
      );
    }
    function B() {
      if (R === null) {
        var e = L.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = R.next;
      var t = qo === null ? L.memoizedState : qo.next;
      if (t !== null) ((qo = t), (R = e));
      else {
        if (e === null)
          throw L.alternate === null ? Error(i(467)) : Error(i(310));
        ((R = e),
          (e = {
            memoizedState: R.memoizedState,
            baseState: R.baseState,
            baseQueue: R.baseQueue,
            queue: R.queue,
            next: null,
          }),
          qo === null ? (L.memoizedState = qo = e) : (qo = qo.next = e));
      }
      return qo;
    }
    function us() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function ds(e) {
      var t = Qo;
      return (
        (Qo += 1),
        $o === null && ($o = []),
        (e = io($o, e, t)),
        (t = L),
        (qo === null ? t.memoizedState : qo.next) === null &&
          ((t = t.alternate),
          (k.H = t === null || t.memoizedState === null ? vc : yc)),
        e
      );
    }
    function fs(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return ds(e);
        if (e.$$typeof === ge) return;
        if (e.$$typeof === oe) return ka(e);
      }
      throw Error(i(438, String(e)));
    }
    function ps(e) {
      var t = null,
        n = L.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = L.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = us()), (L.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = me;
      return (t.index++, n);
    }
    function ms(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function hs(e) {
      return gs(B(), R, e);
    }
    function gs(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          ((a.next = o.next), (o.next = s));
        }
        ((t.baseQueue = a = o), (r.pending = null));
      }
      if (((o = e.baseState), a === null)) e.memoizedState = o;
      else {
        t = a.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (Ko & f) === f : (q & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === Ua && (d = !0));
            else if ((Ko & p) === p) {
              ((u = u.next), p === Ua && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (L.lanes |= p),
                (sd |= p));
            ((f = u.action),
              Xo && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (L.lanes |= f),
              (sd |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Kr(o, e.memoizedState) && ((Ic = !0), d && ((n = Wa), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function _s(e) {
      var t = B(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = (a = a.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== a);
        (Kr(o, t.memoizedState) || (Ic = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function vs(e, t, n) {
      var r = L,
        a = B(),
        o = I;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Kr((R || a).memoizedState, n);
      if (
        (s && ((a.memoizedState = n), (Ic = !0)),
        (a = a.queue),
        Us(xs.bind(null, r, a, e), [e]),
        (e =
          a.getSnapshot !== t ||
          s ||
          (qo !== null && !!(qo.memoizedState.tag & 1))),
        Rs(e ? 9 : 8, { destroy: void 0 }, bs.bind(null, r, a, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), G === null)) throw Error(i(349));
        o || Ko & 127 || ys(r, t, n);
      }
      return n;
    }
    function ys(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = L.updateQueue),
        t === null
          ? ((t = us()), (L.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function bs(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), Ss(t) && Cs(e));
    }
    function xs(e, t, n) {
      return n(function () {
        Ss(t) && Cs(e);
      });
    }
    function Ss(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Kr(e, n);
      } catch {
        return !0;
      }
    }
    function Cs(e) {
      var t = Mi(e, 2);
      t !== null && Pd(t, e, 2);
    }
    function ws(e) {
      var t = ls();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Xo)) {
          it(!0);
          try {
            n();
          } finally {
            it(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ms,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Ts(e, t, n, r) {
      return ((e.baseState = n), gs(e, R, typeof r == `function` ? r : ms));
    }
    function Es(e, t, n, r, a) {
      if (mc(e)) throw Error(i(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (k.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), Ds(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function Ds(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = k.T,
          o = {};
        ((o.types = a === null ? null : a.types), (k.T = o));
        try {
          var s = n(i, r),
            c = k.S;
          (c !== null && c(o, s), Os(e, t, s));
        } catch (n) {
          As(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (k.T = a));
        }
      } else
        try {
          ((a = n(i, r)), Os(e, t, a));
        } catch (n) {
          As(e, t, n);
        }
    }
    function Os(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              ks(e, t, n);
            },
            function (n) {
              return As(e, t, n);
            },
          )
        : ks(e, t, n);
    }
    function ks(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        js(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Ds(e, n))));
    }
    function As(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), js(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function js(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Ms(e, t) {
      return t;
    }
    function Ns(e, t) {
      if (I) {
        var n = G.formState;
        if (n !== null) {
          a: {
            var r = L;
            if (I) {
              if (F) {
                b: {
                  for (var i = F, a = ua; i.nodeType !== 8; )
                    if (!a || ((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((F = lm(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              fa(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = ls()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ms,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = dc.bind(null, L, r)),
        (r.dispatch = n),
        (r = ws(!1)),
        (a = pc.bind(null, L, !1, r.queue)),
        (r = ls()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Es.bind(null, L, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function Ps(e) {
      return Fs(B(), R, e);
    }
    function Fs(e, t, n) {
      if (
        ((t = gs(e, t, Ms)[0]),
        (e = hs(ms)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = ds(t);
        } catch (e) {
          throw e === $a ? to : e;
        }
      else r = t;
      t = B();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((L.flags |= 2048),
          Rs(9, { destroy: void 0 }, Is.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function Is(e, t) {
      e.action = t;
    }
    function Ls(e) {
      var t = B(),
        n = R;
      if (n !== null) return Fs(t, n, e);
      (B(), (t = t.memoizedState), (n = B()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function Rs(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = L.updateQueue),
        t === null && ((t = us()), (L.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function zs() {
      return B().memoizedState;
    }
    function Bs(e, t, n, r) {
      var i = ls();
      ((L.flags |= e),
        (i.memoizedState = Rs(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function Vs(e, t, n, r) {
      var i = B();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      R !== null && r !== null && ts(r, R.memoizedState.deps)
        ? (i.memoizedState = Rs(t, a, n, r))
        : ((L.flags |= e), (i.memoizedState = Rs(1 | t, a, n, r)));
    }
    function Hs(e, t) {
      Bs(8390656, 8, e, t);
    }
    function Us(e, t) {
      Vs(2048, 8, e, t);
    }
    function Ws(e) {
      L.flags |= 4;
      var t = L.updateQueue;
      if (t === null) ((t = us()), (L.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Gs(e) {
      var t = B().memoizedState;
      return (
        Ws({ ref: t, nextImpl: e }),
        function () {
          if (W & 2) throw Error(i(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Ks(e, t) {
      return Vs(4, 2, e, t);
    }
    function qs(e, t) {
      return Vs(4, 4, e, t);
    }
    function Js(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Ys(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        Vs(4, 4, Js.bind(null, t, e), n));
    }
    function Xs() {}
    function Zs(e, t) {
      var n = B();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && ts(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Qs(e, t) {
      var n = B();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && ts(t, r[1])) return r[0];
      if (((r = e()), Xo)) {
        it(!0);
        try {
          e();
        } finally {
          it(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function $s(e, t, n) {
      return n === void 0 || (Ko & 1073741824 && !(q & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Md()), (L.lanes |= e), (sd |= e), n);
    }
    function ec(e, t, n, r) {
      return Kr(n, t)
        ? n
        : Ao.current === null
          ? !(Ko & 106) || (Ko & 1073741824 && !(q & 261930))
            ? ((Ic = !0), (e.memoizedState = n))
            : ((e = Md()), (L.lanes |= e), (sd |= e), t)
          : ((e = $s(e, n, r)), Kr(e, t) || (Ic = !0), e);
    }
    function tc(e, t, n, r, i) {
      var a = A.p;
      A.p = a !== 0 && 8 > a ? a : 8;
      var o = k.T,
        s = {};
      ((s.types = o === null ? null : o.types), (k.T = s), pc(e, !1, t, n));
      try {
        var c = i(),
          l = k.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? fc(e, t, qa(c, r), jd(e))
            : fc(e, t, r, jd(e)));
      } catch (n) {
        fc(e, t, { then: function () {}, status: `rejected`, reason: n }, jd());
      } finally {
        ((A.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (k.T = o));
      }
    }
    function nc() {}
    function rc(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = ic(e).queue;
      tc(
        e,
        a,
        t,
        Se,
        n === null
          ? nc
          : function () {
              return (ac(e), n(r));
            },
      );
    }
    function ic(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Se,
        baseState: Se,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ms,
          lastRenderedState: Se,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ms,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function ac(e) {
      var t = ic(e);
      (t.next === null && (t = e.alternate.memoizedState),
        fc(e, t.next.queue, {}, jd()));
    }
    function oc() {
      return ka(sh);
    }
    function sc() {
      return B().memoizedState;
    }
    function cc() {
      return B().memoizedState;
    }
    function lc(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = jd();
            e = xo(n);
            var r = So(t, e, n);
            (r !== null && (Pd(r, t, n), Co(r, t, n)),
              (t = { cache: Ia() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function uc(e, t, n) {
      var r = jd();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        mc(e)
          ? hc(t, n)
          : ((n = ji(e, t, n, r)), n !== null && (Pd(n, e, r), gc(n, t, r))));
    }
    function dc(e, t, n) {
      fc(e, t, n, jd());
    }
    function fc(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (mc(e)) hc(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Kr(s, o)))
              return (Ai(e, t, i, 0), G === null && ki(), !1);
          } catch {}
        if (((n = ji(e, t, i, r)), n !== null))
          return (Pd(n, e, r), gc(n, t, r), !0);
      }
      return !1;
    }
    function pc(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        mc(e))
      ) {
        if (t) throw Error(i(479));
      } else ((t = ji(e, n, r, 2)), t !== null && Pd(t, e, 2));
    }
    function mc(e) {
      var t = e.alternate;
      return e === L || (t !== null && t === L);
    }
    function hc(e, t) {
      Yo = Jo = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function gc(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), St(e, n));
      }
    }
    var _c = {
        readContext: ka,
        use: fs,
        useCallback: z,
        useContext: z,
        useEffect: z,
        useImperativeHandle: z,
        useLayoutEffect: z,
        useInsertionEffect: z,
        useMemo: z,
        useReducer: z,
        useRef: z,
        useState: z,
        useDebugValue: z,
        useDeferredValue: z,
        useTransition: z,
        useSyncExternalStore: z,
        useId: z,
        useHostTransitionStatus: z,
        useFormState: z,
        useActionState: z,
        useOptimistic: z,
        useMemoCache: z,
        useCacheRefresh: z,
        useEffectEvent: z,
      },
      vc = {
        readContext: ka,
        use: fs,
        useCallback: function (e, t) {
          return ((ls().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: ka,
        useEffect: Hs,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            Bs(4194308, 4, Js.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return Bs(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Bs(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = ls();
          t = t === void 0 ? null : t;
          var r = e();
          if (Xo) {
            it(!0);
            try {
              e();
            } finally {
              it(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = ls();
          if (n !== void 0) {
            var i = n(t);
            if (Xo) {
              it(!0);
              try {
                n(t);
              } finally {
                it(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = uc.bind(null, L, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = ls();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = ws(e);
          var t = e.queue,
            n = dc.bind(null, L, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Xs,
        useDeferredValue: function (e, t) {
          return $s(ls(), e, t);
        },
        useTransition: function () {
          var e = ws(!1);
          return (
            (e = tc.bind(null, L, e.queue, !0, !1)),
            (ls().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = L,
            a = ls();
          if (I) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), G === null)) throw Error(i(349));
            q & 127 || ys(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            Hs(xs.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            Rs(9, { destroy: void 0 }, bs.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = ls(),
            t = G.identifierPrefix;
          if (I) {
            var n = na,
              r = ta;
            ((n = (r & ~(1 << (32 - at(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = Zo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = es++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: oc,
        useFormState: Ns,
        useActionState: Ns,
        useOptimistic: function (e) {
          var t = ls();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = pc.bind(null, L, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: ps,
        useCacheRefresh: function () {
          return (ls().memoizedState = lc.bind(null, L));
        },
        useEffectEvent: function (e) {
          var t = ls(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (W & 2) throw Error(i(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      yc = {
        readContext: ka,
        use: fs,
        useCallback: Zs,
        useContext: ka,
        useEffect: Us,
        useImperativeHandle: Ys,
        useInsertionEffect: Ks,
        useLayoutEffect: qs,
        useMemo: Qs,
        useReducer: hs,
        useRef: zs,
        useState: function () {
          return hs(ms);
        },
        useDebugValue: Xs,
        useDeferredValue: function (e, t) {
          return ec(B(), R.memoizedState, e, t);
        },
        useTransition: function () {
          var e = hs(ms)[0],
            t = B().memoizedState;
          return [typeof e == `boolean` ? e : ds(e), t];
        },
        useSyncExternalStore: vs,
        useId: sc,
        useHostTransitionStatus: oc,
        useFormState: Ps,
        useActionState: Ps,
        useOptimistic: function (e, t) {
          return Ts(B(), R, e, t);
        },
        useMemoCache: ps,
        useCacheRefresh: cc,
        useEffectEvent: Gs,
      },
      bc = {
        readContext: ka,
        use: fs,
        useCallback: Zs,
        useContext: ka,
        useEffect: Us,
        useImperativeHandle: Ys,
        useInsertionEffect: Ks,
        useLayoutEffect: qs,
        useMemo: Qs,
        useReducer: _s,
        useRef: zs,
        useState: function () {
          return _s(ms);
        },
        useDebugValue: Xs,
        useDeferredValue: function (e, t) {
          var n = B();
          return R === null ? $s(n, e, t) : ec(n, R.memoizedState, e, t);
        },
        useTransition: function () {
          var e = _s(ms)[0],
            t = B().memoizedState;
          return [typeof e == `boolean` ? e : ds(e), t];
        },
        useSyncExternalStore: vs,
        useId: sc,
        useHostTransitionStatus: oc,
        useFormState: Ls,
        useActionState: Ls,
        useOptimistic: function (e, t) {
          var n = B();
          return R === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : Ts(n, R, e, t);
        },
        useMemoCache: ps,
        useCacheRefresh: cc,
        useEffectEvent: Gs,
      };
    function xc(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : E({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Sc = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = xo(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = So(e, i, r)),
          t !== null && (Pd(t, e, r), Co(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = xo(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = So(e, i, r)),
          t !== null && (Pd(t, e, r), Co(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = jd(),
          r = xo(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = So(e, r, n)),
          t !== null && (Pd(t, e, n), Co(t, e, n)));
      },
    };
    function Cc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !qr(n, r) || !qr(i, a)
            : !0
      );
    }
    function wc(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Sc.enqueueReplaceState(t, t.state, null));
    }
    function Tc(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = E({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Ec(e) {
      Ti(e);
    }
    function Dc(e) {
      console.error(e);
    }
    function Oc(e) {
      Ti(e);
    }
    function kc(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Ac(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function jc(e, t, n) {
      return (
        (n = xo(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          kc(e, t);
        }),
        n
      );
    }
    function Mc(e) {
      return ((e = xo(e)), (e.tag = 3), e);
    }
    function Nc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Ac(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (Ac(t, n, r),
            typeof i != `function` &&
              (yd === null ? (yd = new Set([this])) : yd.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function Pc(e, t, n, r, a) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && Ea(t, n, a, !0),
          (n = Fo.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Io === null ? Kd() : n.alternate === null && Y === 0 && (Y = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                r === no
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === no
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    mf(e, r, a)),
                !1
              );
          }
          throw Error(i(435, n.tag));
        }
        return (mf(e, r, a), Kd(), !1);
      }
      if (I)
        return (
          (t = Fo.current),
          t === null
            ? (r !== da && ((t = Error(i(423), { cause: r })), va(qi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (a &= -a),
              (e.lanes |= a),
              (r = qi(r, n)),
              (a = jc(e.stateNode, r, a)),
              wo(e, a),
              Y !== 4 && (Y = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = a),
              r !== da && ((e = Error(i(422), { cause: r })), va(qi(e, n)))),
          !1
        );
      var o = Error(i(520), { cause: r });
      if (
        ((o = qi(o, n)),
        fd === null ? (fd = [o]) : fd.push(o),
        Y !== 4 && (Y = 2),
        t === null)
      )
        return !0;
      ((r = qi(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = a & -a),
              (n.lanes |= e),
              (e = jc(n.stateNode, r, e)),
              wo(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (yd === null || !yd.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = Mc(a)),
                Nc(a, e, n, r),
                wo(n, a),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Fc = Error(i(461)),
      Ic = !1;
    function Lc(e, t, n, r) {
      t.child = e === null ? _o(t, null, n, r) : go(t, e.child, n, r);
    }
    function Rc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        Oa(t),
        (r = ns(e, t, n, o, a, i)),
        (s = os()),
        e !== null && !Ic
          ? (ss(e, t, i), fl(e, t, i))
          : (I && s && aa(t), (t.flags |= 1), Lc(e, t, r, i), t.child)
      );
    }
    function zc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Ri(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), Bc(e, t, a, r, i))
          : ((e = Vi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !pl(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? qr : n),
          n(o, r) && e.ref === t.ref)
        )
          return fl(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = zi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Bc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (qr(a, r) && e.ref === t.ref) {
          if (((Ic = !1), (t.pendingProps = r = a), pl(e, i)))
            e.flags & 131072 && (Ic = !0);
          else return ((t.lanes = e.lanes), fl(e, t, i));
        }
      }
      return Jc(e, t, n, r, i);
    }
    function Vc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return Uc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Za(t, a === null ? null : a.cachePool),
            a === null ? No() : Mo(t, a),
            zo(t));
        else
          return (
            (r = t.lanes = 536870912),
            Uc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Za(t, null), No(), Bo())
          : (Za(t, a.cachePool), Mo(t, a), Bo(), (t.memoizedState = null));
      return (Lc(e, t, i, n), t.child);
    }
    function Hc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Uc(e, t, n, r, i) {
      var a = Xa();
      return (
        (a = a === null ? null : { parent: Fa._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Za(t, null),
        No(),
        zo(t),
        e !== null && Ea(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function Wc(e, t) {
      return (
        (t = rl({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Gc(e, t, n) {
      return (
        go(t, e.child, null, n),
        (e = Wc(t, t.pendingProps)),
        (e.flags |= 2),
        Vo(t),
        (t.memoizedState = null),
        e
      );
    }
    function Kc(e, t, n) {
      var r = t.pendingProps,
        a = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (I) {
          if (r.mode === `hidden`)
            return (
              (e = Wc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Hc(null, e)
            );
          if (
            (Ro(t),
            (e = F)
              ? ((e = am(e, ua)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ea === null ? null : { id: ta, overflow: na },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ca = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw fa(t);
          return ((t.lanes = 536870912), null);
        }
        return Wc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((Ro(t), a)) {
          if (t.flags & 256) ((t.flags &= -257), (t = Gc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(i(558));
        } else if (
          (Ic || Ea(e, t, n, !1), (a = (n & e.childLanes) !== 0), Ic || a)
        ) {
          if (Ao.current === null) {
            if (
              ((r = G),
              r !== null && ((s = Ct(r, n)), s !== 0 && s !== o.retryLane))
            )
              throw ((o.retryLane = s), Mi(e, s), Pd(r, e, s), Fc);
            Kd();
          }
          t = Gc(e, t, n);
        } else
          ((e = o.treeContext),
            (F = lm(s.nextSibling)),
            (ca = t),
            (I = !0),
            (la = null),
            (ua = !1),
            e !== null && sa(t, e),
            (t = Wc(t, r)),
            (t.flags |= 134221824));
        return t;
      }
      return (
        (e = zi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function qc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Jc(e, t, n, r, i) {
      return (
        Oa(t),
        (n = ns(e, t, n, r, void 0, i)),
        (r = os()),
        e !== null && !Ic
          ? (ss(e, t, i), fl(e, t, i))
          : (I && r && aa(t), (t.flags |= 1), Lc(e, t, n, i), t.child)
      );
    }
    function Yc(e, t, n, r, i, a) {
      return (
        Oa(t),
        (t.updateQueue = null),
        (n = is(t, r, n, i)),
        rs(e),
        (r = os()),
        e !== null && !Ic
          ? (ss(e, t, a), fl(e, t, a))
          : (I && r && aa(t), (t.flags |= 1), Lc(e, t, n, a), t.child)
      );
    }
    function Xc(e, t, n, r, i) {
      if ((Oa(t), t.stateNode === null)) {
        var a = Fi,
          o = n.contextType;
        (typeof o == `object` && o && (a = ka(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Sc),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          yo(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? ka(o) : Fi),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (xc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && Sc.enqueueReplaceState(a, a.state, null),
            Do(t, r, a, i),
            Eo(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Tc(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = Fi), typeof u == `object` && u && (o = ka(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && wc(t, a, r, o)),
          (vo = !1));
        var f = t.memoizedState;
        ((a.state = f),
          Do(t, r, a, i),
          Eo(),
          (l = t.memoizedState),
          s || f !== l || vo
            ? (typeof d == `function` &&
                (xc(t, n, d, r), (l = t.memoizedState)),
              (c = vo || Cc(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          bo(e, t),
          (o = t.memoizedProps),
          (u = Tc(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = Fi),
          typeof l == `object` && l && (c = ka(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && wc(t, a, r, c)),
          (vo = !1),
          (f = t.memoizedState),
          (a.state = f),
          Do(t, r, a, i),
          Eo());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        vo ||
        (e !== null && e.dependencies !== null && Da(e.dependencies))
          ? (typeof s == `function` && (xc(t, n, s, r), (p = t.memoizedState)),
            (u =
              vo ||
              Cc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && Da(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        qc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = go(t, e.child, null, i)),
                (t.child = go(t, null, n, i)))
              : Lc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = fl(e, t, i)),
        e
      );
    }
    function Zc(e, t, n, r) {
      return (ga(), (t.flags |= 256), Lc(e, t, n, r), t.child);
    }
    var Qc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function $c(e) {
      return { baseLanes: e, cachePool: Qa() };
    }
    function el(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= ud), e);
    }
    function tl(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Ho.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (I) {
          if (
            (i ? Lo(t) : Bo(),
            (e = F)
              ? ((e = am(e, ua)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ea === null ? null : { id: ta, overflow: na },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ca = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw fa(t);
          return ((t.lanes = sm(e) ? 32 : 536870912), null);
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (Bo(),
              (i = t.mode),
              (a = rl({ mode: `hidden`, children: a }, i)),
              (r = Hi(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = $c(n)),
              (r.childLanes = el(e, o, n)),
              (t.memoizedState = Qc),
              Hc(null, r))
            : (Lo(t), nl(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return al(e, t, a, o, r, c, s, n);
      }
      return i
        ? (Bo(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = zi(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 1206910976),
          c === null
            ? ((i = Hi(i, a, n, null)), (i.flags |= 2))
            : (i = zi(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          Hc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = $c(n))
            : ((a = i.cachePool),
              a === null
                ? (a = Qa())
                : ((s = Fa._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = el(e, o, n)),
          (t.memoizedState = Qc),
          Hc(e.child, r))
        : (Lo(t),
          (n = e.child),
          (e = n.sibling),
          (n = zi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function nl(e, t) {
      return (
        (t = rl({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function rl(e, t) {
      return ((e = Li(22, e, null, t)), (e.lanes = 0), e);
    }
    function il(e, t, n) {
      return (
        go(t, e.child, null, n),
        (e = nl(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function al(e, t, n, r, a, o, s, c) {
      if (n)
        return t.flags & 256
          ? (Lo(t), (t.flags &= -257), il(e, t, c))
          : t.memoizedState === null
            ? (Bo(),
              (o = a.fallback),
              (s = t.mode),
              (a = rl({ mode: `visible`, children: a.children }, s)),
              (o = Hi(o, s, c, null)),
              (o.flags |= 2),
              (a.return = t),
              (o.return = t),
              (a.sibling = o),
              (t.child = a),
              go(t, e.child, null, c),
              (a = t.child),
              (a.memoizedState = $c(c)),
              (a.childLanes = el(e, r, c)),
              (t.memoizedState = Qc),
              Hc(null, a))
            : (Bo(), (t.child = e.child), (t.flags |= 128), null);
      if ((Lo(t), sm(o))) {
        if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((a = Error(i(419))),
            (a.stack = ``),
            (a.digest = r),
            va({ value: a, source: null, stack: null })),
          il(e, t, c)
        );
      }
      if ((Ic || Ea(e, t, c, !1), (r = (c & e.childLanes) !== 0), Ic || r)) {
        if (Ao.current !== null) return il(e, t, c);
        if (
          ((r = G),
          r !== null && ((a = Ct(r, c)), a !== 0 && a !== s.retryLane))
        )
          throw ((s.retryLane = a), Mi(e, a), Pd(r, e, a), Fc);
        return (om(o) || Kd(), il(e, t, c));
      }
      return om(o)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = s.treeContext),
          (F = lm(o.nextSibling)),
          (ca = t),
          (I = !0),
          (la = null),
          (ua = !1),
          e !== null && sa(t, e),
          (t = nl(t, a.children)),
          (t.flags |= 134221824),
          t);
    }
    function ol(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), wa(e.return, t, n));
    }
    function sl(e) {
      for (var t = null; e !== null; ) {
        var n = e.alternate;
        (n !== null && Go(n) === null && (t = e), (e = e.sibling));
      }
      return t;
    }
    function cl(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function ll(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var n = t.sibling;
        ((t.sibling = e.child), (e.child = t), (t = n));
      }
    }
    function ul(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Ho.current;
      if (t.flags & 128) return (Uo(t, o), null);
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        Uo(t, o),
        i === `backwards` && e !== null
          ? (ll(e), Lc(e, t, r, n), ll(e))
          : Lc(e, t, r, n),
        (r = I ? Zi : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && ol(e, n, t);
          else if (e.tag === 19) ol(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `backwards`:
          ((n = sl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), ll(t)),
            cl(t, !0, i, null, a, r));
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && Go(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          cl(t, !0, n, null, a, r);
          break;
        case `together`:
          cl(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          ((n = sl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            cl(t, !1, i, n, a, r));
      }
      return t.child;
    }
    function dl(e, t, n) {
      var r = t.pendingProps;
      return (Sa(t, t.type, r.value), Lc(e, t, r.children, n), t.child);
    }
    function fl(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (sd |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((Ea(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (
          e = t.child, n = zi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = zi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function pl(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && Da(e)))
      );
    }
    function ml(e, t, n) {
      switch (t.tag) {
        case 3:
          (je(t, t.stateNode.containerInfo),
            Sa(t, Fa, e.memoizedState.cache),
            ga());
          break;
        case 27:
        case 5:
          Ne(t);
          break;
        case 4:
          je(t, t.stateNode.containerInfo);
          break;
        case 10:
          Sa(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Ro(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return (Lo(t), (t.flags |= 128), null);
            r = Ea(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? tl(e, t, n)
              : (Lo(t), (e = fl(e, t, n)), e === null ? null : e.sibling);
          }
          Lo(t);
          break;
        case 19:
          if (t.flags & 128) return ul(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            (r ||= (Ea(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return ul(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Uo(t, Ho.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Vc(e, t, n, t.pendingProps));
        case 24:
          Sa(t, Fa, e.memoizedState.cache);
      }
      return fl(e, t, n);
    }
    function hl(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) Ic = !0;
        else {
          if (!pl(e, n) && !(t.flags & 128)) return ((Ic = !1), ml(e, t, n));
          Ic = !!(e.flags & 131072);
        }
      } else ((Ic = !1), I && t.flags & 1048576 && ia(t, Zi, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = ao(t.elementType)), (t.type = e), typeof e == `function`))
              Ri(e)
                ? ((r = Tc(e, r)), (t.tag = 1), (t = Xc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Jc(null, t, e, r, n)));
            else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === se) {
                  ((t.tag = 11), (t = Rc(null, t, e, r, n)));
                  break a;
                }
                if (a === ue) {
                  ((t.tag = 14), (t = zc(null, t, e, r, n)));
                  break a;
                }
                if (a === oe) {
                  ((t.tag = 10), (t.type = e), (t = dl(null, t, n)));
                  break a;
                }
              }
              throw ((t = be(e) || e), Error(i(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Jc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (a = Tc(r, t.pendingProps)), Xc(e, t, r, a, n));
        case 3:
          a: {
            if ((je(t, t.stateNode.containerInfo), e === null))
              throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((a = o.element), bo(e, t), Do(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Sa(t, Fa, r),
              r !== o.cache && Ta(t, [Fa], n, !0),
              Eo(),
              (r = s.element),
              o.isDehydrated)
            ) {
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Zc(e, t, r, n);
                break a;
              }
              if (r !== a) {
                ((a = qi(Error(i(424)), t)), va(a), (t = Zc(e, t, r, n)));
                break a;
              }
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
              }
              for (
                F = lm(e.firstChild),
                  ca = t,
                  I = !0,
                  la = null,
                  ua = !0,
                  n = _o(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
            } else {
              if ((ga(), r === a)) {
                t = fl(e, t, n);
                break a;
              }
              Lc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            qc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : I || (t.stateNode = fp(t.type, t.pendingProps, ke.current, t))
              : (t.memoizedState = Nm(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Ne(t),
            e === null &&
              I &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, ke.current)),
              (ca = t),
              (ua = !0),
              (a = F),
              Sp(t.type) ? ((um = a), (F = lm(r.firstChild))) : (F = a)),
            Lc(e, t, t.pendingProps.children, n),
            qc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              I &&
              ((a = r = F) &&
                ((r = rm(r, t.type, t.pendingProps, ua)),
                r === null
                  ? (a = !1)
                  : ((t.stateNode = r),
                    (ca = t),
                    (F = lm(r.firstChild)),
                    (ua = !1),
                    (a = !0))),
              a || fa(t)),
            Ne(t),
            (a = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            pp(a, o) ? (r = null) : s !== null && pp(a, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((a = ns(e, t, as, null, null, n)), (sh._currentValue = a)),
            qc(e, t),
            Lc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              I &&
              ((e = n = F) &&
                ((n = im(n, t.pendingProps, ua)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (ca = t), (F = null), (e = !0))),
              e || fa(t)),
            null
          );
        case 13:
          return tl(e, t, n);
        case 4:
          return (
            je(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = go(t, null, r, n)) : Lc(e, t, r, n),
            t.child
          );
        case 11:
          return Rc(e, t, t.type, t.pendingProps, n);
        case 7:
          return ((r = t.pendingProps), qc(e, t), Lc(e, t, r, n), t.child);
        case 8:
          return (Lc(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (Lc(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return dl(e, t, n);
        case 9:
          return (
            (a = t.type._context),
            (r = t.pendingProps.children),
            Oa(t),
            (a = ka(a)),
            (r = r(a)),
            (t.flags |= 1),
            Lc(e, t, r, n),
            t.child
          );
        case 14:
          return zc(e, t, t.type, t.pendingProps, n);
        case 15:
          return Bc(e, t, t.type, t.pendingProps, n);
        case 19:
          return ul(e, t, n);
        case 31:
          return Kc(e, t, n);
        case 22:
          return Vc(e, t, n, t.pendingProps);
        case 24:
          return (
            Oa(t),
            (r = ka(Fa)),
            e === null
              ? ((a = Xa()),
                a === null &&
                  ((a = G),
                  (o = Ia()),
                  (a.pooledCache = o),
                  o.refCount++,
                  o !== null && (a.pooledCacheLanes |= n),
                  (a = o)),
                (t.memoizedState = { parent: r, cache: a }),
                yo(t),
                Sa(t, Fa, a))
              : ((e.lanes & n) !== 0 && (bo(e, t), Do(t, null, null, n), Eo()),
                (a = e.memoizedState),
                (o = t.memoizedState),
                a.parent === r
                  ? ((r = o.cache),
                    Sa(t, Fa, r),
                    r !== a.cache && Ta(t, [Fa], n, !0))
                  : ((a = { parent: r, cache: r }),
                    (t.memoizedState = a),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = a),
                    Sa(t, Fa, r))),
            Lc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (r = t.pendingProps),
            r.name != null && r.name !== `auto`
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : I && aa(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : qc(e, t),
            Lc(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function gl(e) {
      e.flags |= 4;
    }
    function _l(e, t, n, r, i) {
      var a;
      if (
        ((a = !!(e.mode & 32)) &&
          (a =
            n === null
              ? Jm(t, r)
              : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
        a)
      ) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Ud()) e.flags |= 8192;
          else throw ((oo = no), eo);
        }
      } else e.flags &= -16777217;
    }
    function vl(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Ud()) e.flags |= 8192;
        else throw ((oo = no), eo);
      }
    }
    function yl(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : _t()), (e.lanes |= t), (dd |= t)));
    }
    function bl(e, t) {
      if (!I)
        switch (e.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n = e.tail, r = null; n !== null; )
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
            break;
          default:
            for (t = e.tail, n = null; t !== null; )
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
        }
    }
    function V(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 1206910976),
            (r |= i.flags & 1206910976),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function xl(e, t, n) {
      var r = t.pendingProps;
      switch ((oa(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (V(t), null);
        case 1:
          return (V(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Ca(Fa),
            Me(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (ha(t)
                ? gl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), _a())),
            V(t),
            null
          );
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (gl(t),
                o === null ? (V(t), _l(t, a, null, r, n)) : (V(t), vl(t, o)))
              : o
                ? o === e.memoizedState
                  ? (V(t), (t.flags &= -16777217))
                  : (gl(t), V(t), vl(t, o))
                : ((e = e.memoizedProps),
                  e !== r && gl(t),
                  V(t),
                  _l(t, a, e, r, n)),
            null
          );
        case 27:
          if (
            (Pe(t),
            (n = ke.current),
            (a = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && gl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (V(t), (t.subtreeFlags &= -33554433), null);
            }
            ((e = De.current),
              ha(t) ? pa(t, e) : ((e = hm(a, r, n)), (t.stateNode = e), gl(t)));
          }
          return (V(t), (t.subtreeFlags &= -33554433), null);
        case 5:
          if ((Pe(t), (a = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && gl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (V(t), (t.subtreeFlags &= -33554433), null);
            }
            if (((o = De.current), ha(t))) pa(t, o);
            else {
              var s = lp(ke.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    a,
                  );
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        a,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(a, { is: r.is })
                          : s.createElement(a);
                  }
              }
              ((o[kt] = t), (o[At] = r));
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((np(o, a, r), a)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && gl(t);
            }
          }
          return (
            V(t),
            (t.subtreeFlags &= -33554433),
            _l(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && gl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(i(166));
            if (((e = ke.current), ha(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (a = ca),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    r = a.memoizedProps;
                }
              ((e[kt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || fa(t, !0));
            } else
              ((e = lp(e).createTextNode(r)), (e[kt] = t), (t.stateNode = e));
          }
          return (V(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = ha(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(i(557));
                e[kt] = t;
              } else
                (ga(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (e = !1));
            } else
              ((n = _a()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (Vo(t), t) : (Vo(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return (V(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((a = ha(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (
                  ((a = t.memoizedState),
                  (a = a === null ? null : a.dehydrated),
                  !a)
                )
                  throw Error(i(317));
                a[kt] = t;
              } else
                (ga(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (a = !1));
            } else
              ((a = _a()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (a = !0));
            if (!a) return t.flags & 256 ? (Vo(t), t) : (Vo(t), null);
          }
          return (
            Vo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (a = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (a = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== a && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                yl(t, t.updateQueue),
                V(t),
                null)
          );
        case 4:
          return (
            Me(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            V(t),
            null
          );
        case 10:
          return (Ca(t.type), V(t), null);
        case 19:
          if ((Wo(t), (r = t.memoizedState), r === null)) return (V(t), null);
          if (((a = !!(t.flags & 128)), (o = r.rendering), o === null)) {
            if (a) bl(r, !1);
            else {
              if (Y !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = Go(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        bl(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        yl(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (Bi(n, e), (n = n.sibling));
                    return (
                      Uo(t, (Ho.current & 1) | 2),
                      I && ra(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                qe() > _d &&
                ((t.flags |= 128), (a = !0), bl(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!a) {
              if (((e = Go(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (a = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  yl(t, e),
                  bl(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !o.alternate &&
                    !I)
                )
                  return (V(t), null);
              } else
                2 * qe() - r.renderingStartTime > _d &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (a = !0), bl(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          if (r.tail !== null) {
            e = r.tail;
            a: {
              for (n = e; n !== null; ) {
                if (n.alternate !== null) {
                  n = !1;
                  break a;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = qe()),
              (e.sibling = null),
              (o = Ho.current),
              (o = a ? (o & 1) | 2 : o & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || I
                ? Uo(t, o)
                : ((n = o), j(Fo, t), j(Ho, n), Io === null && (Io = t)),
              I && ra(t, r.treeForkCount),
              e
            );
          }
          return (V(t), null);
        case 22:
        case 23:
          return (
            Vo(t),
            Po(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (V(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : V(t),
            (n = t.updateQueue),
            n !== null && yl(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && Ee(Ya),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Ca(Fa),
            V(t),
            null
          );
        case 25:
          return null;
        case 30:
          return ((t.flags |= 33554432), V(t), null);
      }
      throw Error(i(156, t.tag));
    }
    function Sl(e, t) {
      switch ((oa(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Ca(Fa),
            Me(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (Pe(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Vo(t), t.alternate === null)) throw Error(i(340));
            ga();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Vo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(i(340));
            ga();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Wo(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return (Me(), null);
        case 10:
          return (Ca(t.type), null);
        case 22:
        case 23:
          return (
            Vo(t),
            Po(),
            e !== null && Ee(Ya),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (Ca(Fa), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Cl(e, t) {
      switch ((oa(t), t.tag)) {
        case 3:
          (Ca(Fa), Me());
          break;
        case 26:
        case 27:
        case 5:
          Pe(t);
          break;
        case 4:
          Me();
          break;
        case 31:
          t.memoizedState !== null && Vo(t);
          break;
        case 13:
          Vo(t);
          break;
        case 19:
          Wo(t);
          break;
        case 10:
          Ca(t.type);
          break;
        case 22:
        case 23:
          (Vo(t), Po(), e !== null && Ee(Ya));
          break;
        case 24:
          Ca(Fa);
      }
    }
    function wl(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Tl(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function El(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          ko(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function Dl(e, t, n) {
      ((n.props = Tc(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Ol(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              var i = e.stateNode,
                a = Si(e.memoizedProps, i);
              ((i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)),
                (r = i.ref));
              break;
            case 7:
              if (e.stateNode === null) {
                var o = new Fp(e);
                (h(e.child, !1, Qp, o, void 0, void 0), (e.stateNode = o));
              }
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function kl(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Z(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Z(e, t, n);
          }
        else n.current = null;
      }
    }
    function Al(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function jl(e) {
      for (
        var t = e.return;
        t !== null && (Pl(t) && em(e.stateNode, t.stateNode), !Nl(t));
      )
        t = t.return;
    }
    function Ml(e) {
      for (
        var t = e.return;
        t !== null && (Pl(t) && tm(e.stateNode, t.stateNode), !Nl(t));
      )
        t = t.return;
    }
    function Nl(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Pl(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Fl(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Il(e, t, n) {
      try {
        var r = e.stateNode;
        (ip(r, e.type, n, t), (r[At] = t));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Ll(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function Rl(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Ll(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Sp(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function zl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(i, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(i),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = Cn)),
          Al(e, r),
          (P = !0));
      else if (
        i !== 4 &&
        (i === 27 &&
          (Al(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (zl(e, t, n, r), e = e.sibling; e !== null; )
          (zl(e, t, n, r), (e = e.sibling));
    }
    function Bl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          Al(e, r),
          (P = !0));
      else if (
        i !== 4 &&
        (i === 27 && (Al(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Bl(e, t, n, r), e = e.sibling; e !== null; )
          (Bl(e, t, n, r), (e = e.sibling));
    }
    function Vl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        (np(t, r, n), (t[kt] = e), (t[At] = n));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var Hl = !1,
      Ul = null;
    function Wl(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (Hl = !0);
    }
    var Gl = null;
    function Kl() {
      var e = Gl;
      return ((Gl = null), e);
    }
    var ql = 0;
    function Jl(e, t, n, r, i) {
      return ((ql = 0), Yl(e.child, t, n, r, i));
    }
    function Yl(e, t, n, r, i) {
      for (var a = !1; e !== null; ) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            (r.push(s), s.view && (a = !0));
          } else a || (Op(o).view && (a = !0));
          ((Hl = !0), Tp(o, ql === 0 ? t : t + `_` + ql, n), ql++);
        } else
          (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && i) ||
            (Yl(e.child, t, n, r, i) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function Xl(e, t) {
      for (; e !== null; )
        (e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && t) ||
            Xl(e.child, t),
          (e = e.sibling));
    }
    function Zl(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Zl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(i(544));
            var n = t.name;
            ((t = wi(t.default, t.share)),
              t !== `none` && (Jl(e, n, t, null, !1) || Xl(e.child, !1)));
          }
          e = e.sibling;
        }
    }
    function Ql(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = Si(r, n),
          a = wi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? Zl(e)
          : Jl(e, i, a, null, !1)
            ? (Zl(e), n.paired || t || Nd(e, r.onEnter))
            : Xl(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (Ql(e, t), (e = e.sibling));
      else Zl(e);
    }
    function $l(e) {
      if (Ul !== null && Ul.size !== 0) {
        var t = Ul;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = wi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (Jl(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Nd(e, n.onShare))
                          : Xl(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              $l(e);
            }
            e = e.sibling;
          }
      }
    }
    function eu(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = Si(t, e.stateNode),
          r = Ul === null ? void 0 : Ul.get(n),
          i = wi(t.default, r === void 0 ? t.exit : t.share);
        (i !== `none` &&
          (Jl(e, n, i, null, !1)
            ? r === void 0
              ? Nd(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                Ul.delete(n),
                Nd(e, t.onShare))
            : Xl(e.child, !1)),
          Ul !== null && $l(e));
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (eu(e), (e = e.sibling));
      else Ul !== null && $l(e);
    }
    function tu(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = Si(t, e.stateNode);
          ((t = wi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && Jl(e, n, t, (e.memoizedState = []), !1));
        } else e.subtreeFlags & 33554432 && tu(e);
        e = e.sibling;
      }
    }
    function nu(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Xl(e.child, !1));
            }
            nu(e);
          }
          e = e.sibling;
        }
    }
    function ru(e) {
      if (e.tag === 30) ((e.stateNode.paired = null), Xl(e.child, !1), nu(e));
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) (ru(e), (e = e.sibling));
      else nu(e);
    }
    function iu(e) {
      for (e = e.child; e !== null; )
        (e.tag === 30 ? Xl(e.child, !1) : e.subtreeFlags & 33554432 && iu(e),
          (e = e.sibling));
    }
    function au(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null; ) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && ql < a.length) {
            var l = a[ql],
              u = Op(c);
            (l.view || u.view) && (s = !0);
            var d;
            if ((d = !(e.flags & 4))) {
              if (u.clip) d = !0;
              else {
                d = l.rect;
                var f = u.rect;
                d =
                  d.y !== f.y ||
                  d.x !== f.x ||
                  d.height !== f.height ||
                  d.width !== f.width;
              }
            }
            (d && (e.flags |= 4),
              u.abs
                ? (u = !l.abs)
                : ((l = l.rect),
                  (u = u.rect),
                  (u = l.height !== u.height || l.width !== u.width)),
              u && (e.flags |= 32));
          } else e.flags |= 32;
          (e.flags & 4 && Tp(c, ql === 0 ? n : n + `_` + ql, i),
            (s && e.flags & 4) ||
              (Gl === null && (Gl = []),
              Gl.push(c, ql === 0 ? r : r + `_` + ql, t.memoizedProps)),
            ql++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : au(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function ou(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = Si(n, r),
            a = wi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else ((o = e.memoizedState), (e.memoizedState = null));
          r = e;
          var s = e.child;
          ((ql = 0),
            (i = au(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Nd(e, n.onUpdate)));
        } else e.subtreeFlags & 33554432 && ou(e, t);
        e = e.sibling;
      }
    }
    var su = !1,
      H = !1,
      cu = !1,
      lu = !1,
      uu = typeof WeakSet == `function` ? WeakSet : Set,
      du = null,
      fu = !1,
      pu = !1,
      mu = !1,
      hu = !1;
    function gu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = Qr(e)), $r(e))) {
        if (`selectionStart` in e)
          var r = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            r = ((r = e.ownerDocument) && r.defaultView) || window;
            var i = r.getSelection && r.getSelection();
            if (i && i.rangeCount !== 0) {
              r = i.anchorNode;
              var a = i.anchorOffset,
                o = i.focusNode;
              i = i.focusOffset;
              try {
                (r.nodeType, o.nodeType);
              } catch {
                r = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === r && ++u === a && (c = s),
                    p === o && ++d === i && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              r = c === -1 || l === -1 ? null : { start: c, end: l };
            } else r = null;
          }
        r ||= { start: 0, end: 0 };
      } else r = null;
      for (
        cp = { focusedElem: e, selectionRange: r },
          gh = !1,
          n = (n & 335544064) === n,
          du = t,
          t = n ? 9270 : 1024;
        du !== null;
      ) {
        if (((e = du), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && eu(r[a]);
        if (e.alternate === null && e.flags & 2) (n && Wl(e), _u(n));
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              (r !== null && r.memoizedState === null && n && eu(r), _u(n));
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              (n && Wl(e), _u(n));
              continue;
            }
          }
          ((r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (du = r))
              : (n && tu(e), _u(n)));
        }
      }
      Ul = null;
    }
    function _u(e) {
      for (; du !== null; ) {
        var t = du,
          n = e,
          r = t.alternate,
          a = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (a & 1024 && r !== null) {
              ((n = void 0), (a = r.memoizedProps), (r = r.memoizedState));
              var o = t.stateNode;
              try {
                var s = Tc(t.type, a);
                ((n = o.getSnapshotBeforeUpdate(s, r)),
                  (o.__reactInternalSnapshotBeforeUpdate = n));
              } catch (e) {
                Z(t, t.return, e);
              }
            }
            break;
          case 3:
            if (a & 1024) {
              if (((r = t.stateNode.containerInfo), (n = r.nodeType), n === 9))
                nm(r);
              else if (n === 1)
                switch (r.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    nm(r);
                    break;
                  default:
                    r.textContent = ``;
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
          case 30:
            n &&
              r !== null &&
              ((n = Si(r.memoizedProps, r.stateNode)),
              (a = t.memoizedProps),
              (a = wi(a.default, a.update)),
              a !== `none` && Jl(r, n, a, (r.memoizedState = []), !0));
            break;
          default:
            if (a & 1024) throw Error(i(163));
        }
        if (((r = t.sibling), r !== null)) {
          ((r.return = t.return), (du = r));
          break;
        }
        du = t.return;
      }
    }
    function vu(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Lu(e, n), r & 4 && wl(5, n));
          break;
        case 1:
          if ((Lu(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = Tc(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                Z(n, n.return, e);
              }
            }
          }
          (r & 64 && El(n), r & 512 && Ol(n, n.return));
          break;
        case 3:
          if ((Lu(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              ko(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Vl(n);
        case 26:
        case 5:
          (Lu(e, n), t === null && r & 4 && Fl(n), r & 512 && Ol(n, n.return));
          break;
        case 12:
          Lu(e, n);
          break;
        case 31:
          (Lu(e, n), r & 4 && Eu(e, n));
          break;
        case 13:
          (Lu(e, n),
            r & 4 && Du(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || su), !r)) {
            var a = (t !== null && t.memoizedState !== null) || H;
            ((t = su),
              (i = H),
              (su = r),
              (H = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), zu(e, n, r))
                : Lu(e, n),
              (su = t),
              (H = i));
          }
          break;
        case 30:
          (Lu(e, n), r & 512 && Ol(n, n.return));
          break;
        case 7:
          r & 512 && Ol(n, n.return);
        default:
          Lu(e, n);
      }
    }
    function yu(e, t) {
      for (e = e.child; e !== null; ) (bu(e, t), (e = e.sibling));
    }
    function bu(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              var r = n.style;
              typeof r.setProperty == `function`
                ? r.setProperty(`display`, `none`, `important`)
                : (r.display = `none`);
            } else {
              var i = e.stateNode,
                a = e.memoizedProps.style,
                o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
              i.style.display =
                o == null || typeof o == `boolean` ? `` : (`` + o).trim();
            }
          } catch (t) {
            Z(e, e.return, t);
          }
          xu(e, t);
          break;
        case 6:
          try {
            ((e.stateNode.nodeValue = t ? `` : e.memoizedProps), (P = !0));
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? wp(s, !0) : wp(e.stateNode, !1);
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && yu(e, t);
          break;
        default:
          yu(e, t);
      }
    }
    function xu(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          a: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                bu(n, r);
                break a;
              case 22:
                n.memoizedState === null && xu(n, r);
                break a;
              default:
                xu(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function Su(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Su(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Lt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var U = null,
      Cu = !1;
    function wu(e, t, n) {
      for (n = n.child; n !== null; ) (Tu(e, t, n), (n = n.sibling));
    }
    function Tu(e, t, n) {
      if (rt && typeof rt.onCommitFiberUnmount == `function`)
        try {
          rt.onCommitFiberUnmount(nt, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (H || kl(n, t),
            wu(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !H &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (H || kl(n, t), Ml(n));
          var r = U,
            i = Cu;
          (Sp(n.type) && ((U = n.stateNode), (Cu = !1)),
            wu(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (U = r),
            (Cu = i));
          break;
        case 5:
          (H || kl(n, t), Ml(n));
        case 6:
          if (
            (n.tag === 6 && Ml(n),
            (r = U),
            (i = Cu),
            (U = null),
            wu(e, t, n),
            (U = r),
            (Cu = i),
            U !== null)
          ) {
            if (Cu)
              try {
                ((U.nodeType === 9
                  ? U.body
                  : U.nodeName === `HTML`
                    ? U.ownerDocument.body
                    : U
                ).removeChild(n.stateNode),
                  (P = !0));
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                (U.removeChild(n.stateNode), (P = !0));
              } catch (e) {
                Z(n, t, e);
              }
          }
          break;
        case 18:
          U !== null &&
            (Cu
              ? ((e = U),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Hh(e))
              : Cp(U, n.stateNode));
          break;
        case 4:
          ((r = U),
            (i = Cu),
            (U = n.stateNode.containerInfo),
            (Cu = !0),
            wu(e, t, n),
            (U = r),
            (Cu = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Tl(2, n, t), H || Tl(4, n, t), wu(e, t, n));
          break;
        case 1:
          (H ||
            (kl(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Dl(n, t, r)),
            wu(e, t, n));
          break;
        case 21:
          wu(e, t, n);
          break;
        case 22:
          ((H = (r = H) || n.memoizedState !== null), wu(e, t, n), (H = r));
          break;
        case 30:
          (kl(n, t), wu(e, t, n));
          break;
        case 7:
          (H || kl(n, t), wu(e, t, n));
          break;
        default:
          wu(e, t, n);
      }
    }
    function Eu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function Du(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
    }
    function Ou(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new uu()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new uu()),
            t
          );
        default:
          throw Error(i(435, e.tag));
      }
    }
    function ku(e, t) {
      var n = Ou(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function Au(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var a = 0; a < r.length; a++) {
          var o = r[a],
            s = e,
            c = t,
            l = c;
          a: for (; l !== null; ) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  ((U = l.stateNode), (Cu = !1));
                  break a;
                }
                break;
              case 5:
                ((U = l.stateNode), (Cu = !1));
                break a;
              case 3:
              case 4:
                ((U = l.stateNode.containerInfo), (Cu = !0));
                break a;
            }
            l = l.return;
          }
          if (U === null) throw Error(i(160));
          (Tu(s, c, o),
            (U = null),
            (Cu = !1),
            (s = o.alternate),
            s !== null && (s.return = null),
            (o.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (Mu(t, e, n), (t = t.sibling));
    }
    var ju = null;
    function Mu(e, t, n) {
      var r = e.alternate,
        a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var o = 0; o < r.length; o++) {
              var s = r[o];
              s.ref.impl = s.nextImpl;
            }
          (Au(t, e, n),
            Nu(e),
            a & 4 && (Tl(3, e, e.return), wl(3, e), Tl(5, e, e.return)));
          break;
        case 1:
          (Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            a & 64 &&
              su &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t))))));
          break;
        case 26:
          if (
            ((o = ju),
            Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            a & 4)
          ) {
            if (
              ((a = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (su)
                    e.stateNode = fp(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e,
                    );
                  else {
                    a: {
                      ((t = e.type),
                        (n = e.memoizedProps),
                        (a = o.ownerDocument || o));
                      b: switch (t) {
                        case `title`:
                          ((r = a.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[Ft] ||
                              r[kt] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = a.createElement(t)),
                              a.head.insertBefore(
                                r,
                                a.querySelector(`head > title`),
                              )),
                            np(r, t, n),
                            (r[kt] = e),
                            N(r),
                            (t = r));
                          break a;
                        case `link`:
                          if (
                            (o = Gm(`link`, `href`, a).get(t + (n.href || ``)))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`href`) ===
                                  (n.href == null || n.href === ``
                                    ? null
                                    : n.href) &&
                                  r.getAttribute(`rel`) ===
                                    (n.rel == null ? null : n.rel) &&
                                  r.getAttribute(`title`) ===
                                    (n.title == null ? null : n.title) &&
                                  r.getAttribute(`crossorigin`) ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        case `meta`:
                          if (
                            (o = Gm(`meta`, `content`, a).get(
                              t + (n.content || ``),
                            ))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`content`) ===
                                  (n.content == null ? null : `` + n.content) &&
                                  r.getAttribute(`name`) ===
                                    (n.name == null ? null : n.name) &&
                                  r.getAttribute(`property`) ===
                                    (n.property == null ? null : n.property) &&
                                  r.getAttribute(`http-equiv`) ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  r.getAttribute(`charset`) ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        default:
                          throw Error(i(468, t));
                      }
                      ((r[kt] = e), N(r), (t = r));
                    }
                    e.stateNode = t;
                  }
                } else su || Km(o, e.type, e.stateNode);
              } else e.stateNode = Bm(o, n, e.memoizedProps);
            } else
              a === n
                ? n === null &&
                  e.stateNode !== null &&
                  Il(e, e.memoizedProps, r.memoizedProps)
                : (a === null
                    ? ((t = r.stateNode),
                      t === null || H || t.parentNode.removeChild(t))
                    : a.count--,
                  n === null
                    ? su || Km(o, e.type, e.stateNode)
                    : Bm(o, n, e.memoizedProps));
          }
          break;
        case 27:
          (Au(t, e, n),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            r !== null && a & 4 && Il(e, e.memoizedProps, r.memoizedProps));
          break;
        case 5:
          if (
            ((o = cu),
            (cu = !1),
            Au(t, e, n),
            (cu = o),
            Nu(e),
            a & 512 && (H || r === null || kl(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              (hn(t, ``), (P = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          (a & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Il(e, t, r === null ? t : r.memoizedProps)),
            a & 1024 && (lu = !0));
          break;
        case 6:
          if ((Au(t, e, n), Nu(e), a & 4)) {
            if (e.stateNode === null) throw Error(i(162));
            ((t = e.memoizedProps), (n = e.stateNode));
            try {
              ((n.nodeValue = t), (P = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((P = !1),
            (Wm = null),
            (o = ju),
            (ju = bm(t.containerInfo)),
            Au(t, e, n),
            (ju = o),
            Nu(e),
            a & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          (lu && ((lu = !1), Pu(e)), (P = !1));
          break;
        case 4:
          ((a = cu),
            (cu = su),
            (r = Zt()),
            (o = ju),
            (ju = bm(e.stateNode.containerInfo)),
            Au(t, e, n),
            Nu(e),
            (ju = o),
            P && pu && (mu = !0),
            (P = r),
            (cu = a));
          break;
        case 12:
          (Au(t, e, n), Nu(e));
          break;
        case 31:
          (Au(t, e, n),
            Nu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 13:
          (Au(t, e, n),
            Nu(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (hd = qe()),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 22:
          ((o = e.memoizedState !== null),
            (s = r !== null && r.memoizedState !== null));
          var c = su,
            l = H,
            u = cu;
          ((su = c || o),
            (cu = u || o),
            (H = l || s),
            Au(t, e, n),
            (H = l),
            (cu = u),
            (su = c),
            Nu(e),
            a & 8192 &&
              ((t = e.stateNode),
              (t._visibility = o ? t._visibility & -2 : t._visibility | 1),
              !o ||
                r === null ||
                s ||
                su ||
                H ||
                ((t = s || H),
                (n = su),
                (r = H),
                (su = o || su),
                (H = t),
                Ru(e, 2),
                (su = n),
                (H = r)),
              (!o && cu) || yu(e, o)),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), ku(e, n)))));
          break;
        case 19:
          (Au(t, e, n),
            Nu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ku(e, t))));
          break;
        case 30:
          (a & 512 && (H || r === null || kl(r, r.return)),
            (a = Zt()),
            (o = pu),
            (s = (n & 335544064) === n),
            (c = e.memoizedProps),
            (pu = s && wi(c.default, c.update) !== `none`),
            Au(t, e, n),
            Nu(e),
            s && r !== null && P && (e.flags |= 4),
            (pu = o),
            (P = a));
          break;
        case 21:
          break;
        case 7:
          (a & 512 && (H || r === null || kl(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e));
        default:
          (Au(t, e, n), Nu(e));
      }
    }
    function Nu(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (Ll(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var a = e.return; a !== null; ) {
            if (Pl(a)) {
              var o = a.stateNode;
              r === null ? (r = [o]) : r.push(o);
            }
            if (Nl(a)) break;
            a = a.return;
          }
          var s = r;
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              Bl(e, Rl(e), c, s);
              break;
            case 5:
              var l = n.stateNode;
              (n.flags & 32 && (hn(l, ``), (n.flags &= -33)),
                Bl(e, Rl(e), l, s));
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              zl(e, Rl(e), u, s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Pu(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (Pu(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling));
        }
    }
    function Fu(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) (Iu(t, e), (t = t.sibling));
      else ou(t, !1);
    }
    function Iu(e, t) {
      var n = e.alternate;
      if (n === null) Ql(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((hu = fu = !1), Kl(), Fu(t, e), !fu && !mu)) {
              if (((e = Gl), e !== null))
                for (var r = 0; r < e.length; r += 3) {
                  n = e[r];
                  var i = e[r + 1];
                  (Ep(n, e[r + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                        {
                          duration: 0,
                          fill: `forwards`,
                          pseudoElement: `::view-transition-group(` + i + `)`,
                        },
                      ));
                }
              ((e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === `` &&
                  ((e.style.viewTransitionName = `none`),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(root)`,
                    },
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition`,
                    },
                  )),
                (hu = !0));
            }
            Gl = null;
            break;
          case 5:
            Fu(t, e);
            break;
          case 4:
            ((r = fu), (fu = !1), Fu(t, e), fu && (mu = !0), (fu = r));
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? Fu(t, e) : Ql(e, !1));
            break;
          case 30:
            ((r = fu), (i = Kl()), (fu = !1), Fu(t, e), fu && (e.flags |= 4));
            var a = e.memoizedProps,
              o = e.stateNode;
            ((t = Si(a, o)), (o = Si(n.memoizedProps, o)));
            var s = wi(a.default, a.update);
            (s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (ql = 0),
                (t = au(e, n, t, o, s, a, !0)),
                ql !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Nd(e, e.memoizedProps.onUpdate), (Gl = i))
                : i !== null && (i.push.apply(i, Gl), (Gl = i)),
              (fu = e.flags & 32 ? !0 : r));
            break;
          default:
            Fu(t, e);
        }
    }
    function Lu(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          (vu(e, t.alternate, t), (t = t.sibling));
    }
    function Ru(e, t) {
      for (e = e.child; e !== null; ) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Tl(4, n, n.return), Ru(n, r));
            break;
          case 1:
            kl(n, n.return);
            var i = n.stateNode;
            (typeof i.componentWillUnmount == `function` && Dl(n, n.return, i),
              Ru(n, r));
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (kl(n, n.return), (n.tag !== 5 && n.tag !== 27) || Ml(n), Ru(n, r));
            break;
          case 6:
            Ml(n);
            break;
          case 26:
            (kl(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                H ||
                i.parentNode.removeChild(i),
              Ru(n, r));
            break;
          case 22:
            n.memoizedState === null && Ru(n, r);
            break;
          case 30:
            (kl(n, n.return), Ru(n, r));
            break;
          case 7:
            kl(n, n.return);
          default:
            Ru(n, r);
        }
        e = e.sibling;
      }
    }
    function zu(e, t, n) {
      for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags,
          s = !!(n & 1);
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (zu(i, a, n), wl(4, a));
            break;
          case 1:
            if (
              (zu(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                Z(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var c = r.stateNode;
              try {
                var l = i.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < l.length;
                    i++
                  )
                    Oo(l[i], c);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            (s && o & 64 && El(a), Ol(a, a.return));
            break;
          case 27:
            n & 2 && Vl(a);
          case 5:
            ((a.tag !== 5 && a.tag !== 27) || jl(a),
              zu(i, a, n),
              s && r === null && o & 4 && Fl(a),
              Ol(a, a.return));
            break;
          case 6:
            jl(a);
            break;
          case 26:
            ((c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                su ||
                Km(bm(c.ownerDocument), a.type, c),
              zu(i, a, n),
              s && r === null && o & 4 && Fl(a),
              Ol(a, a.return));
            break;
          case 12:
            zu(i, a, n);
            break;
          case 31:
            (zu(i, a, n), s && o & 4 && Eu(i, a));
            break;
          case 13:
            (zu(i, a, n), s && o & 4 && Du(i, a));
            break;
          case 22:
            (a.memoizedState === null && zu(i, a, n), Ol(a, a.return));
            break;
          case 30:
            (zu(i, a, n), Ol(a, a.return));
            break;
          case 7:
            Ol(a, a.return);
          default:
            zu(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Bu(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && La(n)));
    }
    function Vu(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && La(e)));
    }
    function Hu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null; ) (Uu(e, t, n, r), (t = t.sibling));
      else i && iu(t);
    }
    function Uu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        ru(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Hu(e, t, n, r), a & 2048 && wl(9, t));
          break;
        case 1:
          Hu(e, t, n, r);
          break;
        case 3:
          (Hu(e, t, n, r),
            i &&
              hu &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e),
              e.style.viewTransitionName === `root` &&
                (e.style.viewTransitionName = ``),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === `none` &&
                (e.style.viewTransitionName = ``)),
            a & 2048 &&
              ((a = null),
              t.alternate !== null && (a = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== a && (t.refCount++, a != null && La(a))));
          break;
        case 12:
          if (a & 2048) {
            (Hu(e, t, n, r), (a = t.stateNode));
            try {
              var o = t.memoizedProps,
                s = o.id,
                c = o.onPostCommit;
              typeof c == `function` &&
                c(
                  s,
                  t.alternate === null ? `mount` : `update`,
                  a.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              Z(t, t.return, e);
            }
          } else Hu(e, t, n, r);
          break;
        case 31:
          Hu(e, t, n, r);
          break;
        case 13:
          Hu(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((o = t.stateNode),
            (s = t.alternate),
            t.memoizedState === null
              ? (i && s !== null && s.memoizedState !== null && ru(t),
                o._visibility & 2
                  ? Hu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Wu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && ru(s),
                o._visibility & 2 ? Hu(e, t, n, r) : Gu(e, t)),
            a & 2048 && Bu(s, t));
          break;
        case 24:
          (Hu(e, t, n, r), a & 2048 && Vu(t.alternate, t));
          break;
        case 30:
          (i &&
            ((a = t.alternate),
            a !== null && (Xl(a.child, !0), Xl(t.child, !0))),
            Hu(e, t, n, r));
          break;
        default:
          Hu(e, t, n, r);
      }
    }
    function Wu(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null; ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Wu(a, o, s, c, i), wl(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Wu(a, o, s, c, i))
              : u._visibility & 2
                ? Wu(a, o, s, c, i)
                : Gu(a, o),
              i && l & 2048 && Bu(o.alternate, o));
            break;
          case 24:
            (Wu(a, o, s, c, i), i && l & 2048 && Vu(o.alternate, o));
            break;
          default:
            Wu(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Gu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Gu(n, r), i & 2048 && Bu(r.alternate, r));
              break;
            case 24:
              (Gu(n, r), i & 2048 && Vu(r.alternate, r));
              break;
            default:
              Gu(n, r);
          }
          t = t.sibling;
        }
    }
    var Ku = 8192;
    function qu(e, t, n) {
      if (e.subtreeFlags & Ku)
        for (e = e.child; e !== null; ) (Ju(e, t, n), (e = e.sibling));
    }
    function Ju(e, t, n) {
      switch (e.tag) {
        case 26:
          (qu(e, t, n),
            e.flags & Ku &&
              (e.memoizedState === null
                ? ((e = e.stateNode), (t & 335544128) === t && Zm(n, e))
                : Qm(n, ju, e.memoizedState, e.memoizedProps)));
          break;
        case 5:
          (qu(e, t, n),
            e.flags & Ku &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e)));
          break;
        case 3:
        case 4:
          var r = ju;
          ((ju = bm(e.stateNode.containerInfo)), qu(e, t, n), (ju = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Ku), (Ku = 16777216), qu(e, t, n), (Ku = r))
              : qu(e, t, n));
          break;
        case 30:
          if (
            (e.flags & Ku) !== 0 &&
            ((r = e.memoizedProps.name), r != null && r !== `auto`)
          ) {
            var i = e.stateNode;
            ((i.paired = null), Ul === null && (Ul = new Map()), Ul.set(r, i));
          }
          qu(e, t, n);
          break;
        default:
          qu(e, t, n);
      }
    }
    function Yu(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Xu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((du = r), $u(r, e));
          }
        Yu(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) (Zu(e), (e = e.sibling));
    }
    function Zu(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Xu(e), e.flags & 2048 && Tl(9, e, e.return));
          break;
        case 3:
          Xu(e);
          break;
        case 12:
          Xu(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Qu(e))
            : Xu(e);
          break;
        default:
          Xu(e);
      }
    }
    function Qu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((du = r), $u(r, e));
          }
        Yu(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Tl(8, t, t.return), Qu(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Qu(t)));
            break;
          default:
            Qu(t);
        }
        e = e.sibling;
      }
    }
    function $u(e, t) {
      for (; du !== null; ) {
        var n = du;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Tl(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            La(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (du = r));
        else
          a: for (n = e; du !== null; ) {
            r = du;
            var i = r.sibling,
              a = r.return;
            if ((Su(r), r === n)) {
              du = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (du = i));
              break a;
            }
            du = a;
          }
      }
    }
    var ed = {
        getCacheForType: function (e) {
          var t = ka(Fa),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return ka(Fa).controller.signal;
        },
      },
      td = typeof WeakMap == `function` ? WeakMap : Map,
      W = 0,
      G = null,
      K = null,
      q = 0,
      J = 0,
      nd = null,
      rd = !1,
      id = !1,
      ad = !1,
      od = 0,
      Y = 0,
      sd = 0,
      cd = 0,
      ld = 0,
      ud = 0,
      dd = 0,
      fd = null,
      pd = null,
      md = !1,
      hd = 0,
      gd = 0,
      _d = 1 / 0,
      vd = null,
      yd = null,
      X = 0,
      bd = null,
      xd = null,
      Sd = 0,
      Cd = 0,
      wd = null,
      Td = null,
      Ed = null,
      Dd = null,
      Od = null,
      kd = 0,
      Ad = null;
    function jd() {
      return W & 2 && q !== 0 ? q & -q : k.T === null ? Et() : Pf();
    }
    function Md() {
      if (ud === 0) {
        if (!(q & 536870912) || I) {
          var e = ut;
          ((ut <<= 1), !(ut & 3932160) && (ut = 262144), (ud = e));
        } else ud = 536870912;
      }
      return ((e = Fo.current), e !== null && (e.flags |= 32), ud);
    }
    function Nd(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        (r === null && (r = n.ref = Pp(Si(e.memoizedProps, n))),
          Dd === null && (Dd = []),
          Dd.push(t.bind(null, r)));
      }
    }
    function Pd(e, t, n) {
      (((e === G && (J === 2 || J === 9)) || e.cancelPendingCommit !== null) &&
        (Vd(e, 0), Rd(e, q, ud, !1)),
        yt(e, n),
        (W & 2 && e === G) ||
          (e === G && (!(W & 2) && (cd |= n), Y === 4 && Rd(e, q, ud, !1)),
          Ef(e)));
    }
    function Fd(e, t, n) {
      if (W & 6) throw Error(i(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || mt(e, t),
        a = r ? Yd(e, t) : qd(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          id && !r && Rd(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !Ld(n)))
          ((a = qd(e, t, !1)), (o = !1));
        else {
          if (a === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              ((s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                a = fd;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Vd(c, s).flags |= 256),
                  (s = qd(c, s, !1)),
                  s !== 2 && s !== 6)
                ) {
                  if (ad && !l) {
                    ((c.errorRecoveryDisabledLanes |= o), (cd |= o), (a = 4));
                    break a;
                  }
                  ((o = pd),
                    (pd = a),
                    o !== null &&
                      (pd === null ? (pd = o) : pd.push.apply(pd, o)));
                }
                a = s;
              }
              if (((o = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            (Vd(e, 0), Rd(e, t, 0, !0));
            break;
          }
          a: {
            switch (((r = e), (o = a), o)) {
              case 0:
              case 1:
                throw Error(i(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                Rd(r, t, ud, !rd);
                break a;
              case 2:
                pd = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(i(329));
            }
            if ((t & 62914560) === t && ((a = hd + 300 - qe()), 10 < a)) {
              if ((Rd(r, t, ud, !rd), pt(r, 0, !0) !== 0)) break a;
              ((Sd = t),
                (r.timeoutHandle = gp(
                  Id.bind(
                    null,
                    r,
                    n,
                    pd,
                    vd,
                    md,
                    t,
                    ud,
                    cd,
                    dd,
                    rd,
                    o,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  a,
                )));
              break a;
            }
            Id(r, n, pd, vd, md, t, ud, cd, dd, rd, o, null, -0, 0);
          }
          break;
        }
      } while (1);
      Ef(e);
    }
    function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      e.timeoutHandle = -1;
      var m = t.subtreeFlags,
        h = (a & 335544064) === a;
      ((d = null),
        (h || m & 8192 || (m & 16785408) == 16785408) &&
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Cn,
        }),
        (Ul = null),
        Ju(t, a, d),
        h &&
          ((m = d),
          (h = e.containerInfo),
          (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition),
          h != null &&
            (m.count++,
            (m.waitingForViewTransition = !0),
            (m = nh.bind(m)),
            h.finished.then(m, m))),
        (m =
          (a & 62914560) === a
            ? hd - qe()
            : (a & 4194048) === a
              ? gd - qe()
              : 0),
        (m = eh(d, m)),
        m !== null)
          ? ((Sd = a),
            (e.cancelPendingCommit = m(
              nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
            )),
            Rd(e, a, o, !l))
          : nf(e, t, a, n, r, i, o, s, c, l, u, d));
    }
    function Ld(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Kr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Rd(e, t, n, r) {
      ((t = ht(e, t)),
        (t &= ~ld),
        (t &= ~cd),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i; ) {
        var a = 31 - at(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && xt(e, n, t);
    }
    function zd() {
      return W & 6 ? !0 : (Df(0, !1), !1);
    }
    function Bd() {
      if (K !== null) {
        if (J === 0) var e = K.return;
        else ((e = K), (xa = ba = null), cs(e), (lo = null), (uo = 0), (e = K));
        for (; e !== null; ) (Cl(e.alternate, e), (e = e.return));
        K = null;
      }
    }
    function Vd(e, t) {
      var n = e.timeoutHandle;
      return (
        n !== -1 && ((e.timeoutHandle = -1), _p(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (Sd = 0),
        Bd(),
        (G = e),
        (K = n = zi(e.current, null)),
        (q = t),
        (J = 0),
        (nd = null),
        (rd = !1),
        (id = mt(e, t)),
        (ad = !1),
        (dd = ud = ld = cd = sd = Y = 0),
        (pd = fd = null),
        (md = !1),
        (od = ht(e, t)),
        ki(),
        n
      );
    }
    function Hd(e, t) {
      ((L = null),
        (k.H = _c),
        t === $a || t === to
          ? ((t = so()), (J = 3))
          : t === eo
            ? ((t = so()), (J = 4))
            : (J =
                t === Fc
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (nd = t),
        K === null && ((Y = 1), kc(e, qi(t, e.current))));
    }
    function Ud() {
      var e = Fo.current;
      return e === null
        ? !0
        : (q & 4194048) === q
          ? Io === null
          : (q & 62914560) === q || q & 536870912
            ? e === Io
            : !1;
    }
    function Wd() {
      var e = k.H;
      return ((k.H = _c), e === null ? _c : e);
    }
    function Gd() {
      var e = k.A;
      return ((k.A = ed), e);
    }
    function Kd() {
      ((Y = 4),
        rd || ((q & 4194048) !== q && Fo.current !== null) || (id = !0),
        (!(sd & 134217727) && !(cd & 134217727)) ||
          G === null ||
          Rd(G, q, ud, !1));
    }
    function qd(e, t, n) {
      var r = W;
      W |= 2;
      var i = Wd(),
        a = Gd();
      ((G !== e || q !== t) && ((vd = null), Vd(e, t)), (t = !1));
      var o = Y;
      a: do
        try {
          if (J !== 0 && K !== null) {
            var s = K,
              c = nd;
            switch (J) {
              case 8:
                (Bd(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                Fo.current === null && (t = !0);
                var l = J;
                if (((J = 0), (nd = null), $d(e, s, c, l), n && id)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = J), (J = 0), (nd = null), $d(e, s, c, l));
            }
          }
          (Jd(), (o = Y));
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (xa = ba = null),
        (W = r),
        (k.H = i),
        (k.A = a),
        K === null && ((G = null), (q = 0), ki()),
        o
      );
    }
    function Jd() {
      for (; K !== null; ) Zd(K);
    }
    function Yd(e, t) {
      var n = W;
      W |= 2;
      var r = Wd(),
        a = Gd();
      G !== e || q !== t
        ? ((vd = null), (_d = qe() + 500), Vd(e, t))
        : (id = mt(e, t));
      a: do
        try {
          if (J !== 0 && K !== null) {
            t = K;
            var o = nd;
            b: switch (J) {
              case 1:
                ((J = 0), (nd = null), $d(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (ro(o)) {
                  ((J = 0), (nd = null), Qd(t));
                  break;
                }
                ((t = function () {
                  ((J !== 2 && J !== 9) || G !== e || (J = 7), Ef(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                J = 7;
                break a;
              case 4:
                J = 5;
                break a;
              case 7:
                ro(o)
                  ? ((J = 0), (nd = null), Qd(t))
                  : ((J = 0), (nd = null), $d(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (K.tag) {
                  case 26:
                    s = K.memoizedState;
                  case 5:
                  case 27:
                    var c = K;
                    if (s ? Ym(s) : c.stateNode.complete) {
                      ((J = 0), (nd = null));
                      var l = c.sibling;
                      if (l !== null) K = l;
                      else {
                        var u = c.return;
                        u === null ? (K = null) : ((K = u), ef(u));
                      }
                      break b;
                    }
                }
                ((J = 0), (nd = null), $d(e, t, o, 5));
                break;
              case 6:
                ((J = 0), (nd = null), $d(e, t, o, 6));
                break;
              case 8:
                (Bd(), (Y = 6));
                break a;
              default:
                throw Error(i(462));
            }
          }
          Xd();
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        (xa = ba = null),
        (k.H = r),
        (k.A = a),
        (W = n),
        K === null ? ((G = null), (q = 0), ki(), Y) : 0
      );
    }
    function Xd() {
      for (; K !== null && !Ge(); ) Zd(K);
    }
    function Zd(e) {
      var t = hl(e.alternate, e, od);
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (K = t));
    }
    function Qd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Yc(n, t, t.pendingProps, t.type, void 0, q);
          break;
        case 11:
          t = Yc(n, t, t.pendingProps, t.type.render, t.ref, q);
          break;
        case 5:
          cs(t);
          var r = t;
          r === ca &&
            (I
              ? (ma(r), r.tag === 5 && r.stateNode != null && (F = r.stateNode))
              : (ma(r), (I = !0)));
        default:
          (Cl(n, t), (t = K = Bi(t, od)), (t = hl(n, t, od)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (K = t));
    }
    function $d(e, t, n, r) {
      ((xa = ba = null), cs(t), (lo = null), (uo = 0));
      var i = t.return;
      try {
        if (Pc(e, i, t, n, q)) {
          ((Y = 1), kc(e, qi(n, e.current)), (K = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((K = i), t);
        ((Y = 1), kc(e, qi(n, e.current)), (K = null));
        return;
      }
      t.flags & 32768
        ? (I || r === 1
            ? (e = !0)
            : id || q & 536870912
              ? (e = !1)
              : ((rd = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = Fo.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          tf(t, e))
        : ef(t);
    }
    function ef(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          tf(t, rd);
          return;
        }
        e = t.return;
        var n = xl(t.alternate, t, od);
        if (n !== null) {
          K = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          K = t;
          return;
        }
        K = t = e;
      } while (t !== null);
      Y === 0 && (Y = 5);
    }
    function tf(e, t) {
      do {
        var n = Sl(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (K = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          K = e;
          return;
        }
        K = e = n;
      } while (e !== null);
      ((Y = 6), (K = null));
    }
    function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do df();
      while (X !== 0);
      if (W & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        (e === G && ((K = G = null), (q = 0)),
          (xd = t),
          (bd = e),
          (Sd = n),
          (wd = a),
          (Td = r),
          rf(e, t, n, s, c, l, f));
      }
    }
    function rf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Cd = s),
        (s |= Oi),
        bt(e, n, s, r, i, a),
        (Dd = null),
        (n & 335544064) === n
          ? ((Od = Ba(e)), (r = 10262))
          : ((Od = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(Ze, function () {
              return (ff(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Hl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        ((r = k.T), (k.T = null), (i = A.p), (A.p = 2), (a = W), (W |= 4));
        try {
          gu(e, t, n);
        } finally {
          ((W = a), (A.p = i), (k.T = r));
        }
      }
      ((X = 1),
        Hl
          ? (Ed = Mp(
              o,
              e.containerInfo,
              Od,
              sf,
              cf,
              of,
              lf,
              ff,
              af,
              null,
              null,
            ))
          : (sf(), cf(), lf()));
    }
    function af(e) {
      if (X !== 0) {
        var t = bd.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function of() {
      X === 3 && ((X = 0), Iu(xd, bd), (X = 4));
    }
    function sf() {
      if (X === 1) {
        X = 0;
        var e = bd,
          t = xd,
          n = Sd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          ((r = k.T), (k.T = null));
          var i = A.p;
          A.p = 2;
          var a = W;
          W |= 4;
          try {
            ((pu = mu = !1), Mu(t, e, n), (n = cp));
            var o = Qr(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Zr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && $r(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Xr(s, h),
                      v = Xr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((gh = !!sp), (cp = sp = null));
          } finally {
            ((W = a), (A.p = i), (k.T = r));
          }
        }
        ((e.current = t), (X = 2));
      }
    }
    function cf() {
      if (X === 2) {
        X = 0;
        var e = bd,
          t = xd,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = k.T), (k.T = null));
          var r = A.p;
          A.p = 2;
          var i = W;
          W |= 4;
          try {
            vu(e, t.alternate, t);
          } finally {
            ((W = i), (A.p = r), (k.T = n));
          }
        }
        X = 3;
      }
    }
    function lf() {
      if (X === 4 || X === 3) {
        X = 0;
        var e = Ed;
        ((Ed = null), Ke());
        var t = bd,
          n = xd,
          r = Sd,
          i = Td,
          a = (r & 335544064) === r ? 10262 : 10256;
        if (
          ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
            ? (X = 5)
            : ((X = 0), (xd = bd = null), uf(t, t.pendingLanes)),
          (a = t.pendingLanes),
          a === 0 && (yd = null),
          Tt(r),
          (n = n.stateNode),
          rt && typeof rt.onCommitFiberRoot == `function`)
        )
          try {
            rt.onCommitFiberRoot(nt, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          ((n = k.T), (a = A.p), (A.p = 2), (k.T = null));
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            ((k.T = n), (A.p = a));
          }
        }
        if (
          ((i = Dd),
          (o = Od),
          (Od = null),
          i !== null && ((Dd = null), o === null && (o = []), e !== null))
        )
          for (c = 0; c < i.length; c++)
            ((n = (0, i[c])(o)), n !== void 0 && e.finished.finally(n));
        (Sd & 3 && df(),
          Ef(t),
          (a = t.pendingLanes),
          r & 261930 && a & 42
            ? t === Ad
              ? kd++
              : ((kd = 0), (Ad = t))
            : ((kd = 0), (Ad = null)),
          Df(0, !1));
      }
    }
    function uf(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), La(t)));
    }
    function df() {
      return (
        Ed !== null && (Ed.skipTransition(), (Ed = null)),
        sf(),
        cf(),
        lf(),
        ff()
      );
    }
    function ff() {
      if (X !== 5) return !1;
      var e = bd,
        t = Cd;
      Cd = 0;
      var n = Tt(Sd),
        r = k.T,
        a = A.p;
      try {
        ((A.p = 32 > n ? 32 : n), (k.T = null), (n = wd), (wd = null));
        var o = bd,
          s = Sd;
        if (((X = 0), (xd = bd = null), (Sd = 0), W & 6)) throw Error(i(331));
        var c = W;
        if (
          ((W |= 4),
          Zu(o.current),
          Uu(o, o.current, s, n),
          (W = c),
          Df(0, !1),
          rt && typeof rt.onPostCommitFiberRoot == `function`)
        )
          try {
            rt.onPostCommitFiberRoot(nt, o);
          } catch {}
        return !0;
      } finally {
        ((A.p = a), (k.T = r), uf(e, t));
      }
    }
    function pf(e, t, n) {
      ((t = qi(n, t)),
        (t = jc(e.stateNode, t, 2)),
        (e = So(e, t, 2)),
        e !== null && (yt(e, 2), Ef(e)));
    }
    function Z(e, t, n) {
      if (e.tag === 3) pf(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            pf(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (yd === null || !yd.has(r)))
            ) {
              ((e = qi(n, e)),
                (n = Mc(2)),
                (r = So(t, n, 2)),
                r !== null && (Nc(n, r, t, e), yt(r, 2), Ef(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function mf(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new td();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((ad = !0), i.add(n), (e = hf.bind(null, e, t, n)), t.then(e, e));
    }
    function hf(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        G === e &&
          (q & n) === n &&
          (Y === 4 || (Y === 3 && (q & 62914560) === q && 300 > qe() - hd)
            ? W & 2
              ? (ld |= n)
              : Vd(e, 0)
            : (ld |= n),
          dd === q && (dd = 0)),
        Ef(e));
    }
    function gf(e, t) {
      (t === 0 && (t = _t()), (e = Mi(e, t)), e !== null && (yt(e, t), Ef(e)));
    }
    function _f(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), gf(e, n));
    }
    function vf(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      (r !== null && r.delete(t), gf(e, n));
    }
    function yf(e, t) {
      return Ue(e, t);
    }
    var bf = null,
      xf = null,
      Sf = !1,
      Cf = !1,
      wf = !1,
      Tf = 0;
    function Ef(e) {
      (e !== xf &&
        e.next === null &&
        (xf === null ? (bf = xf = e) : (xf = xf.next = e)),
        (Cf = !0),
        Sf || ((Sf = !0), Nf()));
    }
    function Df(e, t) {
      if (!wf && Cf) {
        wf = !0;
        do
          for (var n = !1, r = bf; r !== null; ) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - at(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                ((a = q),
                  (a = pt(
                    r,
                    r === G ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || mt(r, a) || ((n = !0), Mf(r, a)));
            }
            r = r.next;
          }
        while (n);
        wf = !1;
      }
    }
    function Of() {
      kf();
    }
    function kf() {
      Cf = Sf = !1;
      var e = 0;
      Tf !== 0 && hp() && (e = Tf);
      for (var t = qe(), n = null, r = bf; r !== null; ) {
        var i = r.next,
          a = Af(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (bf = i) : (n.next = i),
            i === null && (xf = n))
          : ((n = r), (e !== 0 || a & 3) && (Cf = !0)),
          (r = i));
      }
      ((X !== 0 && X !== 5) || Df(e, !1), Tf !== 0 && (Tf = 0));
    }
    function Af(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - at(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = gt(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = G),
        (n = q),
        (n = pt(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (J === 2 || J === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && We(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || mt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && We(r), Tt(n))) {
          case 2:
          case 8:
            n = Xe;
            break;
          case 32:
            n = Ze;
            break;
          case 268435456:
            n = $e;
            break;
          default:
            n = Ze;
        }
        return (
          (r = jf.bind(null, e)),
          (n = Ue(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && We(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function jf(e, t) {
      if (X !== 0 && X !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (df() && e.callbackNode !== n) return null;
      var r = q;
      return (
        (r = pt(
          e,
          e === G ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (Fd(e, r, t),
            Af(e, qe()),
            e.callbackNode != null && e.callbackNode === n
              ? jf.bind(null, e)
              : null)
      );
    }
    function Mf(e, t) {
      if (df()) return null;
      Fd(e, t, !0);
    }
    function Nf() {
      bp(function () {
        W & 6 ? Ue(Ye, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = Ua;
        (e === 0 && ((e = lt), (lt <<= 1), !(lt & 261888) && (lt = 256)),
          (Tf = e));
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : Sn(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[At] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[At] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Wn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    rc(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = new FormData(i, o)),
                    rc(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var Lf = 0; Lf < yi.length; Lf++) {
      var Rf = yi[Lf];
      bi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    (bi(di, `onAnimationEnd`),
      bi(fi, `onAnimationIteration`),
      bi(pi, `onAnimationStart`),
      bi(`dblclick`, `onDoubleClick`),
      bi(`focusin`, `onFocus`),
      bi(`focusout`, `onBlur`),
      bi(mi, `onTransitionRun`),
      bi(hi, `onTransitionStart`),
      bi(gi, `onTransitionCancel`),
      bi(_i, `onTransitionEnd`),
      Kt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Kt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Kt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Kt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Gt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Gt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Gt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Gt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Gt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Gt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var zf =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      Bf = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(zf),
      );
    function Vf(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                Ti(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                Ti(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[Mt];
      n === void 0 && (n = t[Mt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Gf(t, e, 2, !1), n.add(r));
    }
    function Hf(e, t, n) {
      var r = 0;
      (t && (r |= 4), Gf(n, e, r, t));
    }
    var Uf = `_reactListening` + Math.random().toString(36).slice(2);
    function Wf(e) {
      if (!e[Uf]) {
        ((e[Uf] = !0),
          Ut.forEach(function (t) {
            t !== `selectionchange` &&
              (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Uf] || ((t[Uf] = !0), Hf(`selectionchange`, !1, t));
      }
    }
    function Gf(e, t, n, r) {
      switch (Ch(t)) {
        case 2:
          var i = _h;
          break;
        case 8:
          i = vh;
          break;
        default:
          i = yh;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !Nn ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Kf(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var s = r.tag;
          if (s === 3 || s === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (s === 4)
              for (s = r.return; s !== null; ) {
                var l = s.tag;
                if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; c !== null; ) {
              if (((s = Rt(c)), s === null)) return;
              if (((l = s.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = s;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      An(function () {
        var r = a,
          i = Tn(n),
          s = [];
        a: {
          var c = vi.get(e);
          if (c !== void 0) {
            var l = Wn,
              u = e;
            switch (e) {
              case `keypress`:
                if (zn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = cr;
                break;
              case `focusin`:
                ((u = `focus`), (l = $n));
                break;
              case `focusout`:
                ((u = `blur`), (l = $n));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = $n;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = Zn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Qn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = dr;
                break;
              case di:
              case fi:
              case pi:
                l = er;
                break;
              case _i:
                l = fr;
                break;
              case `scroll`:
              case `scrollend`:
                l = Kn;
                break;
              case `wheel`:
                l = pr;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = tr;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = lr;
                break;
              case `submit`:
                l = ur;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = mr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = jn(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              s.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((l = e === `mouseover` || e === `pointerover`),
              (c = e === `mouseout` || e === `pointerout`),
              l &&
                n !== wn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Rt(u) || u[jt]))
            )
              break a;
            (c || l) &&
              ((u =
                i.window === i
                  ? i
                  : (l = i.ownerDocument)
                    ? l.defaultView || l.parentWindow
                    : window),
              c
                ? ((l = n.relatedTarget || n.toElement),
                  (c = r),
                  (l = l ? Rt(l) : null),
                  l !== null &&
                    ((f = o(l)),
                    (d = l.tag),
                    l !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (l = null))
                : ((c = null), (l = r)),
              c !== l &&
                ((d = Zn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = lr),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = c == null ? u : Bt(c)),
                (h = l == null ? u : Bt(l)),
                (u = new d(g, m + `leave`, c, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Rt(i) === r &&
                  ((d = new d(p, m + `enter`, l, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = c && l ? ee(c, l, Yf) : null),
                c !== null && Xf(s, u, c, d, !1),
                l !== null && f !== null && Xf(s, f, l, d, !0)));
          }
          a: {
            if (
              ((c = r ? Bt(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var _ = Pr;
            else if (Or(c)) {
              if (Fr) _ = Wr;
              else {
                _ = Hr;
                var v = Vr;
              }
            } else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && yn(r.elementType) && (_ = Pr)
                  : (_ = Ur));
            if ((_ &&= _(e, r))) {
              kr(s, _, n, i);
              break a;
            }
            v && v(e, c, r);
          }
          switch (((v = r ? Bt(r) : window), e)) {
            case `focusin`:
              (Or(v) || v.contentEditable === `true`) &&
                ((ti = v), (ni = r), (ri = null));
              break;
            case `focusout`:
              ri = ni = ti = null;
              break;
            case `mousedown`:
              ii = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((ii = !1), ai(s, n, i));
              break;
            case `selectionchange`:
              if (ei) break;
            case `keydown`:
            case `keyup`:
              ai(s, n, i);
          }
          var y;
          if (gr)
            b: {
              switch (e) {
                case `compositionstart`:
                  var b = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  b = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  b = `onCompositionUpdate`;
                  break b;
              }
              b = void 0;
            }
          else
            wr
              ? Sr(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          (b &&
            (yr &&
              n.locale !== `ko` &&
              (wr || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && wr && (y = Rn())
                : ((Fn = i),
                  (In = `value` in Fn ? Fn.value : Fn.textContent),
                  (wr = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new nr(b, e, null, n, i)),
              s.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = Cr(n)), y !== null && (b.data = y)))),
            (y = vr ? Tr(e, n) : Er(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new nr(`onBeforeInput`, `beforeinput`, null, n, i)),
                s.push({ event: v, listeners: b }),
                (v.data = y))),
            If(s, e, r, n, i));
        }
        Vf(s, t);
      });
    }
    function qf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Jf(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = jn(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = jn(e, t)),
            i != null && r.push(qf(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Yf(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xf(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = jn(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = jn(n, a)), l != null && o.push(qf(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Zf = /\r\n?/g,
      Qf = /\u0000|\uFFFD/g;
    function $f(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Zf,
          `
`,
        )
        .replace(Qf, ``);
    }
    function ep(e, t) {
      return ((t = $f(t)), $f(e) === t);
    }
    function $(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || hn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && hn(e, `` + r);
          else return;
          break;
        case `className`:
          $t(e, `class`, r);
          break;
        case `tabIndex`:
          $t(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          $t(e, n, r);
          break;
        case `style`:
          vn(e, r, o);
          return;
        case `data`:
          if (t !== `object`) {
            $t(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (
            (r === `` && (t !== `a` || n !== `href`)) ||
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = Sn(r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, a.name, a, null),
                  $(e, t, `formEncType`, a.formEncType, a, null),
                  $(e, t, `formMethod`, a.formMethod, a, null),
                  $(e, t, `formTarget`, a.formTarget, a, null))
                : ($(e, t, `encType`, a.encType, a, null),
                  $(e, t, `method`, a.method, a, null),
                  $(e, t, `target`, a.target, a, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = Sn(r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = Cn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = Sn(r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `credentialless`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Qt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Qt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)
          )
            ((n = bn.get(n) || n), Qt(e, n, r));
          else return;
      }
      P = !0;
    }
    function tp(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          vn(e, r, o);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) hn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) hn(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = Cn);
          return;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          return;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (!Wt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((a = n.endsWith(`Capture`)),
                (o = n.slice(2, a ? n.length - 7 : void 0)),
                (t = e[At] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(o, t, a),
                typeof r == `function`)
              ) {
                (typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(o, r, a));
                break a;
              }
              ((P = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                    ? e.setAttribute(n, ``)
                    : Qt(e, n, r));
            }
          return;
      }
      P = !0;
    }
    function np(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Q(`error`, e), Q(`load`, e));
          var r = !1,
            a = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    a = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(i(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          (a && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (o = s = a = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    a = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(i(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          un(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in (Q(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(a) && ((c = n[a]), c != null))
              switch (a) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, a, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && fn(e, !!r, n, !0) : fn(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (Q(`invalid`, e), (o = a = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  a = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(i(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          mn(e, r, a, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < zf.length; r++) Q(zf[r], e);
          break;
        case `image`:
          (Q(`error`, e), Q(`load`, e));
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Q(`error`, e), Q(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(i(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (yn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && tp(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    var rp = {};
    function ip(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var a = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  (m !== f && (P = !0), (o = m));
                  break;
                case `name`:
                  (m !== f && (P = !0), (a = m));
                  break;
                case `checked`:
                  (m !== f && (P = !0), (u = m));
                  break;
                case `defaultChecked`:
                  (m !== f && (P = !0), (d = m));
                  break;
                case `value`:
                  (m !== f && (P = !0), (s = m));
                  break;
                case `defaultValue`:
                  (m !== f && (P = !0), (c = m));
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(i(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          ln(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (a in r)
            if (
              ((o = r[a]),
              (l = n[a]),
              r.hasOwnProperty(a) && (o != null || l != null))
            )
              switch (a) {
                case `value`:
                  (o !== l && (P = !0), (p = o));
                  break;
                case `defaultValue`:
                  (o !== l && (P = !0), (c = o));
                  break;
                case `multiple`:
                  (o !== l && (P = !0), (s = o));
                default:
                  o !== l && $(e, t, a, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? fn(e, !!n, n ? [] : ``, !1) : fn(e, !!n, t, !0))
              : fn(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((a = n[c]),
              n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, a);
              }
          for (s in r)
            if (
              ((a = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (a != null || o != null))
            )
              switch (s) {
                case `value`:
                  (a !== o && (P = !0), (p = a));
                  break;
                case `defaultValue`:
                  (a !== o && (P = !0), (m = a));
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (a != null) throw Error(i(91));
                  break;
                default:
                  a !== o && $(e, t, s, a, r, o);
              }
          pn(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  (p !== m && (P = !0),
                    (e.selected =
                      p && typeof p != `function` && typeof p != `symbol`));
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(i(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (yn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  tp(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  tp(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function ap(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function op() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && ap(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                ap(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var sp = null,
      cp = null;
    function lp(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function up(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function dp(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function fp(e, t, n, r) {
      return (
        (n = lp(n).createElement(e)),
        (n[kt] = r),
        (n[At] = t),
        np(n, e, t),
        N(n),
        n
      );
    }
    function pp(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var mp = null;
    function hp() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== mp && ((mp = e), !0)
        : ((mp = null), !1);
    }
    var gp = typeof setTimeout == `function` ? setTimeout : void 0,
      _p = typeof clearTimeout == `function` ? clearTimeout : void 0,
      vp = typeof Promise == `function` ? Promise : void 0,
      yp =
        typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp,
      bp =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : vp === void 0
            ? gp
            : function (e) {
                return vp.resolve(null).then(e).catch(xp);
              };
    function xp(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Sp(e) {
      return e === `head`;
    }
    function Cp(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Hh(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) _m(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), _m(n));
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[Ft] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && _m(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Hh(t);
    }
    function wp(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function Tp(e, t, n) {
      if (
        ((t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``)),
        (e.style.viewTransitionName = t),
        n != null && (e.style.viewTransitionClass = n),
        (n = getComputedStyle(e)),
        n.display === `inline`)
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var r = 1;
        else
          for (var i = (r = 0); i < t.length; i++) {
            var a = t[i];
            0 < a.width && 0 < a.height && r++;
          }
        r === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? `inline-block` : `block`),
          (e.marginTop = `-` + n.paddingTop),
          (e.marginBottom = `-` + n.paddingBottom));
      }
    }
    function Ep(e, t) {
      ((e = e.style), (t = t.style));
      var n =
        t == null
          ? null
          : t.hasOwnProperty(`viewTransitionName`)
            ? t.viewTransitionName
            : t.hasOwnProperty(`view-transition-name`)
              ? t[`view-transition-name`]
              : null;
      ((e.viewTransitionName =
        n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        (n =
          t == null
            ? null
            : t.hasOwnProperty(`viewTransitionClass`)
              ? t.viewTransitionClass
              : t.hasOwnProperty(`view-transition-class`)
                ? t[`view-transition-class`]
                : null),
        (e.viewTransitionClass =
          n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        e.display === `inline-block` &&
          (t == null
            ? (e.display = e.margin = ``)
            : ((n = t.display),
              (e.display = n == null || typeof n == `boolean` ? `` : n),
              (n = t.margin),
              n == null
                ? ((n = t.hasOwnProperty(`marginTop`)
                    ? t.marginTop
                    : t[`margin-top`]),
                  (e.marginTop = n == null || typeof n == `boolean` ? `` : n),
                  (t = t.hasOwnProperty(`marginBottom`)
                    ? t.marginBottom
                    : t[`margin-bottom`]),
                  (e.marginBottom =
                    t == null || typeof t == `boolean` ? `` : t))
                : (e.margin = n))));
    }
    function Dp(e, t, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === `absolute` || t.position === `fixed`,
          clip:
            t.clipPath !== `none` ||
            t.overflow !== `visible` ||
            t.filter !== `none` ||
            t.mask !== `none` ||
            t.mask !== `none` ||
            t.borderRadius !== `0px`,
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= n.innerHeight &&
            e.left <= n.innerWidth,
        }
      );
    }
    function Op(e) {
      return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
    }
    function kp(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var n = getComputedStyle(e);
      return Dp(t, n, e);
    }
    function Ap(e) {
      return e.documentElement.clientHeight;
    }
    function jp(e) {
      (this.addEventListener(`load`, e), this.addEventListener(`error`, e));
    }
    function Mp(e, t, n, r, i, a, o, s, c) {
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var u = l.startViewTransition({
          update: function () {
            var t = l.defaultView,
              n = t.navigation && t.navigation.transition,
              o = l.fonts.status;
            r();
            var s = [];
            if (
              (o === `loaded` &&
                (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)),
              (o = s.length),
              e !== null)
            )
              for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
                var f = c[d];
                if (!f.complete) {
                  var p = f.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < t.innerHeight &&
                    p.left < t.innerWidth
                  ) {
                    if (((u += Xm(f)), u > $m)) {
                      s.length = o;
                      break;
                    }
                    ((f = new Promise(jp.bind(f))), s.push(f));
                  }
                }
              }
            if (0 < s.length)
              return (
                (t = Promise.race([
                  Promise.all(s),
                  new Promise(function (e) {
                    return setTimeout(e, 500);
                  }),
                ]).then(i, i)),
                (n ? Promise.allSettled([n.finished, t]) : t).then(a, a)
              );
            if ((i(), n)) return n.finished.then(a, a);
            a();
          },
          types: n,
        });
        l.__reactViewTransition = u;
        var d = [];
        return (
          u.ready.then(
            function () {
              for (
                var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0;
                t < e.length;
                t++
              ) {
                var n = e[t],
                  r = n.effect,
                  i = r.pseudoElement;
                if (i != null && i.startsWith(`::view-transition`)) {
                  (d.push(n), (n = r.getKeyframes()));
                  for (var a = (i = void 0), s = !0, c = 0; c < n.length; c++) {
                    var u = n[c],
                      f = u.width;
                    if (i === void 0) i = f;
                    else if (i !== f) {
                      s = !1;
                      break;
                    }
                    if (((f = u.height), a === void 0)) a = f;
                    else if (a !== f) {
                      s = !1;
                      break;
                    }
                    (delete u.width,
                      delete u.height,
                      u.transform === `none` && delete u.transform);
                  }
                  s &&
                    i !== void 0 &&
                    a !== void 0 &&
                    (r.setKeyframes(n),
                    (s = getComputedStyle(r.target, r.pseudoElement)),
                    s.width !== i || s.height !== a) &&
                    ((s = n[0]),
                    (s.width = i),
                    (s.height = a),
                    (s = n[n.length - 1]),
                    (s.width = i),
                    (s.height = a),
                    r.setKeyframes(n));
                }
              }
              o();
            },
            function (e) {
              l.__reactViewTransition === u && (l.__reactViewTransition = null);
              try {
                if (typeof e == `object` && e)
                  switch (e.name) {
                    case `InvalidStateError`:
                      (e.message ===
                        `View transition was skipped because document visibility state is hidden.` ||
                        e.message ===
                          `Skipping view transition because document visibility state has become hidden.` ||
                        e.message ===
                          `Skipping view transition because viewport size changed.` ||
                        e.message ===
                          `Transition was aborted because of invalid state`) &&
                        (e = null);
                  }
                e !== null && c(e);
              } finally {
                (r(), i(), o());
              }
            },
          ),
          u.finished.finally(function () {
            for (var e = 0; e < d.length; e++) d[e].cancel();
            (l.__reactViewTransition === u && (l.__reactViewTransition = null),
              s());
          }),
          u
        );
      } catch {
        return (r(), i(), o(), null);
      }
    }
    function Np(e, t) {
      ((this._scope = document.documentElement),
        (this._selector = `::view-transition-` + e + `(` + t + `)`));
    }
    ((Np.prototype.animate = function (e, t) {
      return (
        (t = typeof t == `number` ? { duration: t } : E({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (Np.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            n = e.getAnimations({ subtree: !0 }),
            r = [],
            i = 0;
          i < n.length;
          i++
        ) {
          var a = n[i].effect;
          a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
        }
        return r;
      }),
      (Np.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }));
    function Pp(e) {
      return {
        name: e,
        group: new Np(`group`, e),
        imagePair: new Np(`image-pair`, e),
        old: new Np(`old`, e),
        new: new Np(`new`, e),
      };
    }
    function Fp(e) {
      ((this._fragmentFiber = e),
        (this._observers = this._eventListeners = null));
    }
    Fp.prototype.addEventListener = function (e, t, n) {
      var r = null,
        i = null;
      if (
        !(
          n != null &&
          typeof n != `boolean` &&
          ((r = n.signal || null), r !== null && r.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var a = this._eventListeners;
        if (Bp(a, e, t, n) === -1) {
          var o = this,
            s = t;
          (n != null &&
            typeof n != `boolean` &&
            !0 === n.once &&
            (s = function (r) {
              (o.removeEventListener(e, t, n),
                typeof t == `function` ? t.call(this, r) : t.handleEvent(r));
            }),
            r !== null &&
              ((i = o.removeEventListener.bind(o, e, t, n)),
              r.addEventListener(`abort`, i, { once: !0 }),
              (i = r.removeEventListener.bind(r, `abort`, i))),
            (r = Rp(n)),
            a.push({
              type: e,
              listener: t,
              optionsOrUseCapture: n,
              attachedListener: s,
              cleanup: i,
            }),
            h(this._fragmentFiber.child, !1, Ip, e, s, r));
        }
        this._eventListeners = a;
      }
    };
    function Ip(e, t, n, r) {
      return (b(e).addEventListener(t, n, r), !1);
    }
    Fp.prototype.removeEventListener = function (e, t, n) {
      var r = this._eventListeners;
      if (r !== null && ((t = Bp(r, e, t, n)), t !== -1)) {
        var i = r[t];
        n = i.attachedListener;
        var a = i.cleanup;
        ((i = Rp(i.optionsOrUseCapture)),
          h(this._fragmentFiber.child, !1, Lp, e, n, i),
          r.splice(t, 1),
          a !== null && a());
      }
    };
    function Lp(e, t, n, r) {
      return (b(e).removeEventListener(t, n, r), !1);
    }
    function Rp(e) {
      return e != null &&
        typeof e != `boolean` &&
        (!0 === e.once || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function zp(e) {
      return e == null
        ? `c=0`
        : typeof e == `boolean`
          ? `c=` + (e ? `1` : `0`)
          : `c=` + (e.capture ? `1` : `0`);
    }
    function Bp(e, t, n, r) {
      if (e.length === 0) return -1;
      r = zp(r);
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r)
          return i;
      }
      return -1;
    }
    ((Fp.prototype.dispatchEvent = function (e) {
      var t = g(this._fragmentFiber);
      if (t === null) return !0;
      t = b(t);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !e.bubbles) {
        var r =
          t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
        if (n)
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.addEventListener(
              a.type,
              a.attachedListener,
              Rp(a.optionsOrUseCapture),
            );
          }
        if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
          for (i = 0; i < n.length; i++)
            ((a = n[i]),
              r.removeEventListener(
                a.type,
                a.attachedListener,
                Rp(a.optionsOrUseCapture),
              ));
        return (t.removeChild(r), e);
      }
      return t.dispatchEvent(e);
    }),
      (Fp.prototype.focus = function (e) {
        h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
      }));
    function Vp(e, t) {
      return e.tag !== 6 && ((e = b(e)), pm(e, t));
    }
    Fp.prototype.focusLast = function (e) {
      var t = [];
      h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
      for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
    };
    function Hp(e, t) {
      return (t.push(e), !1);
    }
    Fp.prototype.blur = function () {
      var e = g(this._fragmentFiber);
      e !== null &&
        ((e = b(e)),
        (e = lp(e).activeElement),
        e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
    };
    function Up(e, t) {
      return (
        e.tag !== 6 &&
        ((e = b(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1)
      );
    }
    Fp.prototype.observeUsing = function (e) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
    };
    function Wp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.observe(e)), !1);
    }
    Fp.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        (t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0));
        for (var n = (t = 0); n < Kp.length; n++) {
          var r = Kp[n];
          r.fragmentInstance === this && r.observer === e
            ? e.unobserve(r.instance)
            : (Kp[t++] = r);
        }
        Kp.length = t;
      }
    };
    function Gp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.unobserve(e)), !1);
    }
    var Kp = [],
      qp = !1;
    function Jp(e, t, n) {
      (Kp.push({ fragmentInstance: e, observer: t, instance: n }),
        qp ||
          ((qp = !0),
          mm(function () {
            qp = !1;
            var e = Kp;
            Kp = [];
            for (var t = 0; t < e.length; t++) {
              var n = e[t];
              n.observer.unobserve(n.instance);
            }
          })));
    }
    Fp.prototype.getClientRects = function () {
      var e = [];
      return (h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e);
    };
    function Yp(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        (n.selectNodeContents(e), t.push.apply(t, n.getClientRects()));
      } else ((e = b(e)), t.push.apply(t, e.getClientRects()));
      return !1;
    }
    ((Fp.prototype.getRootNode = function (e) {
      var t = g(this._fragmentFiber);
      return t === null ? this : b(t).getRootNode(e);
    }),
      (Fp.prototype.compareDocumentPosition = function (e) {
        var t = g(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
        var r = b(t);
        if (n.length === 0) {
          if (((n = r), _(this._fragmentFiber))) {
            a: {
              for (t = this._fragmentFiber.return; t !== null; ) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break a;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (n = t);
          }
          t = this._fragmentFiber;
          var i = (r = n.compareDocumentPosition(e));
          return (
            n === e
              ? (i = Node.DOCUMENT_POSITION_CONTAINS)
              : r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((n = v(t)[1]),
                n === null
                  ? (i = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = b(n).compareDocumentPosition(e)),
                    (i =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        ((t = b(n[0])), (i = b(n[n.length - 1])));
        var a = _(this._fragmentFiber) ? t.parentElement : r;
        if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        ((r =
          a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (a =
            a.compareDocumentPosition(i) &
            Node.DOCUMENT_POSITION_CONTAINED_BY));
        var o = t.compareDocumentPosition(e),
          s = i.compareDocumentPosition(e),
          c =
            o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            s & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (s =
            r &&
            a &&
            o & Node.DOCUMENT_POSITION_FOLLOWING &&
            s & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (r && t === e) || (a && i === e) || c || s
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!r && t === e) || (!a && i === e)
                ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                : o),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      }));
    function Xp(e, t, n, r, i) {
      var a = Rt(i);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!a))
          a: {
            for (; a !== null; ) {
              if (a.tag === 7 && (a === t || a.alternate === t)) {
                n = !0;
                break a;
              }
              a = a.return;
            }
            n = !1;
          }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a === null)
          return (
            (a = i.ownerDocument),
            i === a || i === a.documentElement || i === a.body
          );
        a: {
          for (a = t, t = g(t); a !== null; ) {
            if (
              !(
                (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
                (a !== t && a.alternate !== t)
              )
            ) {
              a = !0;
              break a;
            }
            a = a.return;
          }
          a = !1;
        }
        return a;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!a) &&
            !(t = a === n) &&
            ((t = ee(n, a, T)),
            t === null
              ? (t = !1)
              : (h(t, !0, C, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((t = !!a) &&
              !(t = a === r) &&
              ((t = ee(r, a, T)),
              t === null
                ? (t = !1)
                : (h(t, !0, w, a, r),
                  (a = x),
                  (S = x = null),
                  (t = a !== null))),
            t)
          : !1;
    }
    function Zp(e, t) {
      var n = e.ownerDocument.createRange();
      (n.selectNodeContents(e),
        (e = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight,
        ));
    }
    Fp.prototype.scrollIntoView = function (e) {
      if (typeof e == `object`) throw Error(i(566));
      var t = [];
      h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
      var n = !1 !== e;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        if (
          ((r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1]),
          r === null)
        )
          return;
        if (r.tag === 6) {
          ((e = b(r)), Zp(e, n));
          return;
        }
        if (((r = b(r)), r.nodeType !== 9)) {
          if (r.nodeType === 11) {
            ((n = `host` in r ? r.host : null),
              n !== null && n.scrollIntoView(e));
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length); ) {
        var a = t[r];
        (a.tag === 6 ? ((a = b(a)), Zp(a, n)) : b(a).scrollIntoView(e),
          (r += n ? -1 : 1));
      }
    };
    function Qp(e, t) {
      return ((e = b(e)), $p(e, t), !1);
    }
    function $p(e, t) {
      ((e.reactFragments ??= new Set()), e.reactFragments.add(t));
    }
    function em(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.addEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            for (var r = 0, i = 0; i < Kp.length; i++) {
              var a = Kp[i];
              (a.fragmentInstance !== t ||
                a.observer !== n ||
                a.instance !== e) &&
                (Kp[r++] = a);
            }
            ((Kp.length = r), n.observe(e));
          }),
        $p(e, t));
    }
    function tm(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.removeEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nm(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (nm(n), Lt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function rm(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[Ft])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lm(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function im(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function am(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function om(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sm(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cm(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function lm(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var um = null;
    function dm(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lm(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function fm(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pm(e, t) {
      function n() {
        r = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var r = !1;
      try {
        (e.ownerDocument.addEventListener(`focus`, n, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t));
      } finally {
        e.ownerDocument.removeEventListener(`focus`, n, !0);
      }
      return r;
    }
    function mm(e) {
      yp(function () {
        yp(function (t) {
          return e(t);
        });
      });
    }
    function hm(e, t, n) {
      switch (((t = lp(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(i(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(i(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      (n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === Cn && (e.onclick = null),
        Lt(e));
    }
    function _m(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Lt(e);
    }
    var vm = new Map(),
      ym = new Set();
    function bm(e) {
      if (typeof e.getRootNode == `function`) {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var xm = A.d;
    A.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = zd();
      return e || t;
    }
    function Cm(e) {
      var t = zt(e);
      t !== null && t.tag === 5 && t.type === `form` ? ac(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = cn(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              N(t),
              r.head.appendChild(t))));
      }
    }
    function Em(e) {
      (xm.D(e), Tm(`dns-prefetch`, e, null));
    }
    function Dm(e, t) {
      (xm.C(e, t), Tm(`preconnect`, e, t));
    }
    function Om(e, t, n) {
      xm.L(e, t, n);
      var r = wm;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + cn(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + cn(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + cn(n.imageSizes) + `"]`))
          : (i += `[href="` + cn(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Pm(e);
            break;
          case `script`:
            a = Rm(e);
        }
        if (
          !(
            vm.has(a) ||
            ((e = E(
              {
                rel: `preload`,
                href: t === `image` && n && n.imageSrcSet ? void 0 : e,
                as: t,
              },
              n,
            )),
            vm.set(a, e),
            r.querySelector(i) !== null ||
              (t === `style` && r.querySelector(Fm(a))) ||
              (t === `script` && r.querySelector(zm(a))))
          )
        ) {
          var o = r.createElement(`link`);
          (np(o, `link`, e),
            t === `style` &&
              ((o[It] = !0),
              (o.onload = o.onerror =
                function () {
                  Ht(o);
                })),
            N(o),
            r.head.appendChild(o));
        }
      }
    }
    function km(e, t) {
      xm.m(e, t);
      var n = wm;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            cn(r) +
            `"][href="` +
            cn(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Rm(e);
        }
        if (
          !vm.has(a) &&
          ((e = E({ rel: `modulepreload`, href: e }, t)),
          vm.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(zm(a))) return;
          }
          ((r = n.createElement(`link`)),
            np(r, `link`, e),
            N(r),
            n.head.appendChild(r));
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Vt(r).hoistableStyles,
          a = Pm(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            ((e = E({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n));
            var c = (o = r.createElement(`link`));
            (N(c),
              np(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Vm(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function jm(e, t) {
      xm.X(e, t);
      var n = wm;
      if (n && e) {
        var r = Vt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = E({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            N(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Mm(e, t) {
      xm.M(e, t);
      var n = wm;
      if (n && e) {
        var r = Vt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = E({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            N(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var a = (a = ke.current) ? bm(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Vt(a).hoistableStyles),
              (r = t.get(n)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                t.set(n, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Pm(n.href);
            var o = Vt(a).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((a = a.ownerDocument || a),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = a.querySelector(Fm(e)))
                  ? o._p || ((s.instance = o), (s.state.loading = 5))
                  : ((o = vm.get(e)),
                    o ||
                      ((o = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, o)),
                    Lm(a, e, o, s.state))),
              t && r === null)
            )
              throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((n = Rm(n)),
                (t = Vt(a).hoistableScripts),
                (r = t.get(n)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(n, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(i(444, e));
      }
    }
    function Pm(e) {
      return `href="` + cn(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return E({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[It]) {
          r.loading = 1;
          return;
        }
      } else
        ((t = e.createElement(`link`)),
          (t[It] = !0),
          (t.onload = t.onerror = Ht.bind(null, t)),
          np(t, `link`, n),
          N(t),
          e.head.appendChild(t));
      ((r.preload = t),
        t.addEventListener(`load`, function () {
          return (r.loading |= 1);
        }),
        t.addEventListener(`error`, function () {
          return (r.loading |= 2);
        }));
    }
    function Rm(e) {
      return `[src="` + cn(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + cn(n.href) + `"]`);
            if (r) return ((t.instance = r), N(r), r);
            var a = E({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              N(r),
              np(r, `style`, a),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            a = Pm(n.href);
            var o = e.querySelector(Fm(a));
            if (o) return ((t.state.loading |= 4), (t.instance = o), N(o), o);
            ((r = Im(n)),
              (a = vm.get(a)) && Hm(r, a),
              (o = (e.ownerDocument || e).createElement(`link`)),
              N(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              np(o, `link`, r),
              (t.state.loading |= 4),
              Vm(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Rm(n.src)),
              (a = e.querySelector(zm(o)))
                ? ((t.instance = a), N(a), a)
                : ((r = n),
                  (a = vm.get(o)) && ((r = E({}, n)), Um(r, a)),
                  (e = e.ownerDocument || e),
                  (a = e.createElement(`script`)),
                  N(a),
                  np(a, `link`, r),
                  e.head.appendChild(a),
                  (t.instance = a))
            );
          case `void`:
            return null;
          default:
            throw Error(i(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Vm(r, n.precedence, e));
      return t.instance;
    }
    function Vm(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Hm(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Um(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Wm = null;
    function Gm(e, t, n) {
      if (Wm === null) {
        var r = new Map(),
          i = (Wm = new Map());
        i.set(n, r);
      } else ((i = Wm), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[Ft] ||
            a[kt] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Km(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function qm(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled),
                typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Jm(e, t) {
      return (
        e === `img` &&
        t.src != null &&
        t.src !== `` &&
        t.onLoad == null &&
        t.loading !== `lazy`
      );
    }
    function Ym(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Xm(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Zm(e, t) {
      typeof t.decode == `function` &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Xm(t)), e.suspenseyImages.push(t)),
        (e = rh.bind(e)),
        t.decode().then(e, e));
    }
    function Qm(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Pm(r.href),
            a = t.querySelector(Fm(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = nh.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              N(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            N(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            np(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = nh.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var $m = 0;
    function eh(e, t) {
      return (
        e.stylesheets && e.count === 0 && ah(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && ah(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > $m ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function th(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) ah(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          ((e.unsuspend = null), t());
        }
      }
    }
    function nh() {
      (this.count--, th(this));
    }
    function rh() {
      (this.imgCount--, th(this));
    }
    var ih = null;
    function ah(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (ih = new Map()),
          t.forEach(oh, e),
          (ih = null),
          nh.call(e)));
    }
    function oh(e, t) {
      if (!(t.state.loading & 4)) {
        var n = ih.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), ih.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = nh.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var sh = {
      $$typeof: oe,
      Provider: null,
      Consumer: null,
      _currentValue: Se,
      _currentValue2: Se,
      _threadCount: 0,
    };
    function ch(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = vt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = vt(0)),
        (this.hiddenUpdates = vt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ch(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = Li(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = Ia()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        yo(a),
        e
      );
    }
    function uh(e) {
      return e ? ((e = Fi), e) : Fi;
    }
    function dh(e, t, n, r, i, a) {
      ((i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = xo(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = So(e, r, t)),
        n !== null && (Pd(n, e, t), Co(n, e, t)));
    }
    function fh(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ph(e, t) {
      (fh(e, t), (e = e.alternate) && fh(e, t));
    }
    function mh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Mi(e, 67108864);
        (t !== null && Pd(t, e, 67108864), ph(e, 67108864));
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = jd();
        t = wt(t);
        var n = Mi(e, t);
        (n !== null && Pd(n, e, t), ph(e, t));
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = k.T;
      k.T = null;
      var a = A.p;
      try {
        ((A.p = 2), yh(e, t, n, r));
      } finally {
        ((A.p = a), (k.T = i));
      }
    }
    function vh(e, t, n, r) {
      var i = k.T;
      k.T = null;
      var a = A.p;
      try {
        ((A.p = 8), yh(e, t, n, r));
      } finally {
        ((A.p = a), (k.T = i));
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) (Kf(e, t, r, xh, n), Mh(e, r));
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null; ) {
            var a = zt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = ft(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - at(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (Ef(a), !(W & 6) && ((_d = qe() + 500), Df(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = Mi(a, 2)), s !== null && Pd(s, a, 2), zd(), ph(a, 2));
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return ((e = Tn(e)), Sh(e));
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Rt(e)), e !== null)) {
        var t = o(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = s(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((xh = e), null);
    }
    function Ch(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `fullscreenerror`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `resize`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Je()) {
            case Ye:
              return 2;
            case Xe:
              return 8;
            case Ze:
            case Qe:
              return 32;
            case $e:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var wh = !1,
      Th = null,
      Eh = null,
      Dh = null,
      Oh = new Map(),
      kh = new Map(),
      Ah = [],
      jh =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Mh(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          Th = null;
          break;
        case `dragenter`:
        case `dragleave`:
          Eh = null;
          break;
        case `mouseover`:
        case `mouseout`:
          Dh = null;
          break;
        case `pointerover`:
        case `pointerout`:
          Oh.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          kh.delete(t.pointerId);
      }
    }
    function Nh(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = zt(t)), t !== null && mh(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ph(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((Th = Nh(Th, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((Eh = Nh(Eh, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((Dh = Nh(Dh, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Fh(e) {
      var t = Rt(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = s(n)), t !== null)) {
              ((e.blockedOn = t),
                Dt(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                Dt(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ih(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = bh(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((wn = r), n.target.dispatchEvent(r), (wn = null));
        } else return ((t = zt(n)), t !== null && mh(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Lh(e, t, n) {
      Ih(e) && n.delete(t);
    }
    function Rh() {
      ((wh = !1),
        Th !== null && Ih(Th) && (Th = null),
        Eh !== null && Ih(Eh) && (Eh = null),
        Dh !== null && Ih(Dh) && (Dh = null),
        Oh.forEach(Lh),
        kh.forEach(Lh));
    }
    function zh(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        wh ||
          ((wh = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
    }
    var Bh = null;
    function Vh(e) {
      Bh !== e &&
        ((Bh = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Bh === e && (Bh = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (Sh(r || n) === null) continue;
              break;
            }
            var a = zt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              rc(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Hh(e) {
      function t(t) {
        return zh(t, e);
      }
      (Th !== null && zh(Th, e),
        Eh !== null && zh(Eh, e),
        Dh !== null && zh(Dh, e),
        Oh.forEach(t),
        kh.forEach(t));
      for (var n = 0; n < Ah.length; n++) {
        var r = Ah[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Ah.length && ((n = Ah[0]), n.blockedOn === null); )
        (Fh(n), n.blockedOn === null && Ah.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[At] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[At] || null))) s = o.formAction;
              else if (Sh(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Vh(n));
          }
        }
    }
    function Uh() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Wh(e) {
      this._internalRoot = e;
    }
    ((Gh.prototype.render = Wh.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(i(409));
        var n = t.current;
        dh(n, jd(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (dh(e.current, 2, null, e, null, null), zd(), (t[jt] = null));
          }
        }));
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = Et();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        (Ah.splice(n, 0, e), n === 0 && Fh(e));
      }
    };
    var Kh = n.version;
    if (Kh !== `19.3.1`) throw Error(i(527, Kh, `19.3.1`));
    A.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : p(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.1`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: k,
      reconcilerVersion: `19.3.1`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          ((nt = Jh.inject(qh)), (rt = Jh));
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!a(e)) throw Error(i(299));
      var n = !1,
        r = ``,
        o = Ec,
        s = Dc,
        c = Oc;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh)),
        (e[jt] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  g = o((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = h()));
  }),
  _ = c(u(), 1),
  v = g(),
  y = (e) => e?.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
function b(e, t, n = []) {
  if (t == null)
    throw Error(`[lucide]: iconNode is required when icon name is used`);
  return {
    name: y(e),
    size: 24,
    node: t,
    ...(n.length > 0 ? { aliases: n } : {}),
  };
}
var x = (e) => {
    let t = ``,
      n = !1;
    for (let r of e)
      r === `-` || r === `_` || r <= ` `
        ? (n = t.length > 0)
        : (t.length === 0
            ? (t += r.toLowerCase())
            : (t += n ? r.toUpperCase() : r),
          (n = !1));
    return t;
  },
  S = (e) => {
    let t = x(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  C = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  w = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": 2,
    "stroke-linecap": `round`,
    "stroke-linejoin": `round`,
  };
function T(e) {
  return e != null;
}
function ee(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? w.width,
    a = e.size ?? e.height ?? w.height,
    o =
      e.aliases
        ?.filter((e) => typeof e == `string` && e.trim() !== ``)
        .map((e) => `lucide-${e}`) ?? [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(` `).filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? C(...c) : C(`lucide`, ...s, ...c),
    u = t.absoluteStrokeWidth
      ? (Number(t.strokeWidth ?? w[`stroke-width`]) *
          Number(e.size ?? e.width ?? w.width)) /
        Number(t.size ?? t.width ?? w.width)
      : (t.strokeWidth ?? w[`stroke-width`]);
  return [
    `svg`,
    {
      ...Object.entries(w).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...(`color` in t && t.color && { [r(`stroke`)]: t.color }),
      ...(`size` in t &&
        T(t.size) && { [r(`width`)]: t.size, [r(`height`)]: t.size }),
      ...(`width` in t && T(t.width) && { [r(`width`)]: t.width }),
      ...(`height` in t && T(t.height) && { [r(`height`)]: t.height }),
      [r(`stroke-width`)]: u,
      ...(l && { [r(`class`)]: l }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1 ? { [r(`aria-hidden`)]: `true` } : {}),
      ...(`attributes` in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke
          ? { [r(`vector-effect`)]: `non-scaling-stroke`, ...i }
          : i;
      return a ? [n, o, a] : [n, o];
    }),
  ];
}
function E(e, t = {}) {
  return ee(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      "stroke-width": `strokeWidth`,
      "stroke-linecap": `strokeLinecap`,
      "stroke-linejoin": `strokeLinejoin`,
      "vector-effect": `vectorEffect`,
    },
  });
}
var te = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  D = (0, _.createContext)({}),
  ne = () => (0, _.useContext)(D),
  re = (0, _.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: n,
        height: r,
        strokeWidth: i,
        absoluteStrokeWidth: a,
        nonScalingStroke: o,
        className: s = ``,
        children: c,
        iconNode: l = [],
        icon: u = { node: l, aliases: [], size: 24 },
        ...d
      },
      f,
    ) => {
      let {
          size: p = 24,
          strokeWidth: m = 2,
          absoluteStrokeWidth: h = !1,
          nonScalingStroke: g = !1,
          color: v = `currentColor`,
          className: y = ``,
        } = ne() ?? {},
        b = !!c || te(d),
        [x, S, w = []] = E(u, {
          color: e ?? v,
          width: n ?? t ?? p,
          height: r ?? t ?? p,
          strokeWidth: i ?? m,
          absoluteStrokeWidth: a ?? h,
          nonScalingStroke: o ?? g,
          className: C(y, s),
          hasA11yProp: b,
          attributes: d,
        });
      return (0, _.createElement)(x, { ref: f, ...S }, [
        ...w.map(([e, t]) => (0, _.createElement)(e, t)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    },
  );
function O(e, t = [], n = []) {
  let r = typeof e == `string` ? b(e, t, n) : e,
    i = (0, _.forwardRef)(({ className: e, ...t }, n) =>
      (0, _.createElement)(re, { ref: n, icon: r, className: e, ...t }),
    );
  return (r.name && (i.displayName = S(r.name)), i);
}
var ie = {
  name: `arrow-right`,
  size: 24,
  node: [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ],
};
ie.node;
var ae = O(ie),
  oe = {
    name: `bell`,
    size: 24,
    node: [
      [`path`, { d: `M10.268 21a2 2 0 0 0 3.464 0`, key: `vwvbt9` }],
      [
        `path`,
        {
          d: `M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,
          key: `11g9vi`,
        },
      ],
    ],
  };
oe.node;
var se = O(oe),
  ce = {
    name: `bus`,
    size: 24,
    node: [
      [`path`, { d: `M8 6v6`, key: `18i7km` }],
      [`path`, { d: `M15 6v6`, key: `1sg6z9` }],
      [`path`, { d: `M2 12h19.6`, key: `de5uta` }],
      [
        `path`,
        {
          d: `M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3`,
          key: `1wwztk`,
        },
      ],
      [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }],
      [`path`, { d: `M9 18h5`, key: `lrx6i` }],
      [`circle`, { cx: `16`, cy: `18`, r: `2`, key: `1v4tcr` }],
    ],
  };
ce.node;
var le = O(ce),
  ue = {
    name: `calendar-days`,
    size: 24,
    node: [
      [`path`, { d: `M8 2v3`, key: `1ioesn` }],
      [`path`, { d: `M16 2v3`, key: `otl347` }],
      [
        `rect`,
        { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` },
      ],
      [`path`, { d: `M3 9h18`, key: `1pudct` }],
      [`path`, { d: `M8 13h.01`, key: `1sbv64` }],
      [`path`, { d: `M12 13h.01`, key: `y0uutt` }],
      [`path`, { d: `M16 13h.01`, key: `wip0gl` }],
      [`path`, { d: `M8 17h.01`, key: `p3bg7i` }],
      [`path`, { d: `M12 17h.01`, key: `p32p05` }],
      [`path`, { d: `M16 17h.01`, key: `ql8jdd` }],
    ],
  };
ue.node;
var de = O(ue),
  fe = {
    name: `chart-column`,
    size: 24,
    node: [
      [`path`, { d: `M3 3v16a2 2 0 0 0 2 2h16`, key: `c24i48` }],
      [`path`, { d: `M18 17V9`, key: `2bz60n` }],
      [`path`, { d: `M13 17V5`, key: `1frdt8` }],
      [`path`, { d: `M8 17v-3`, key: `17ska0` }],
    ],
    aliases: [`bar-chart-3`],
  };
fe.node;
var pe = O(fe),
  me = {
    name: `chevron-down`,
    size: 24,
    node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
  };
me.node;
var he = O(me),
  ge = {
    name: `chevron-right`,
    size: 24,
    node: [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]],
  };
ge.node;
var _e = O(ge),
  ve = {
    name: `circle-check`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
    ],
    aliases: [`check-circle-2`],
  };
ve.node;
var ye = O(ve),
  be = {
    name: `clock`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
    ],
  };
be.node;
var xe = O(be),
  k = {
    name: `compass`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [
        `path`,
        {
          d: `m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,
          key: `9ktpf1`,
        },
      ],
    ],
  };
k.node;
var A = O(k),
  Se = {
    name: `eye-off`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,
          key: `ct8e1f`,
        },
      ],
      [`path`, { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` }],
      [
        `path`,
        {
          d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,
          key: `13bj9a`,
        },
      ],
      [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
    ],
  };
Se.node;
var Ce = O(Se),
  we = {
    name: `eye`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
          key: `1nclc0`,
        },
      ],
      [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
    ],
  };
we.node;
var Te = O(we),
  Ee = {
    name: `file-down`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
          key: `1oefj6`,
        },
      ],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
      [`path`, { d: `M12 18v-6`, key: `17g6i2` }],
      [`path`, { d: `m9 15 3 3 3-3`, key: `1npd3o` }],
    ],
  };
Ee.node;
var j = O(Ee),
  De = {
    name: `fuel`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5`,
          key: `1wtuz0`,
        },
      ],
      [
        `path`,
        { d: `M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16`, key: `e09ifn` },
      ],
      [`path`, { d: `M2 21h13`, key: `1x0fut` }],
      [`path`, { d: `M3 9h11`, key: `1p7c0w` }],
    ],
  };
De.node;
var Oe = O(De),
  ke = {
    name: `gauge`,
    size: 24,
    node: [
      [`path`, { d: `m12 14 4-4`, key: `9kzdfg` }],
      [`path`, { d: `M3.34 19a10 10 0 1 1 17.32 0`, key: `19p75a` }],
    ],
  };
ke.node;
var Ae = O(ke),
  je = {
    name: `git-branch`,
    size: 24,
    node: [
      [`path`, { d: `M15 6a9 9 0 0 0-9 9V3`, key: `1cii5b` }],
      [`circle`, { cx: `18`, cy: `6`, r: `3`, key: `1h7g24` }],
      [`circle`, { cx: `6`, cy: `18`, r: `3`, key: `fqmcym` }],
    ],
  };
je.node;
var Me = O(je),
  Ne = {
    name: `graduation-cap`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,
          key: `j76jl0`,
        },
      ],
      [`path`, { d: `M22 10v6`, key: `1lu8f3` }],
      [`path`, { d: `M6 12.5V16a6 3 0 0 0 12 0v-3.5`, key: `1r8lef` }],
    ],
  };
Ne.node;
var Pe = O(Ne),
  Fe = {
    name: `house`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`, key: `5wwlr5` },
      ],
      [
        `path`,
        {
          d: `M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,
          key: `r6nss1`,
        },
      ],
    ],
    aliases: [`home`],
  };
Fe.node;
var Ie = O(Fe),
  Le = {
    name: `layers`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,
          key: `zw3jo`,
        },
      ],
      [
        `path`,
        {
          d: `M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,
          key: `1wduqc`,
        },
      ],
      [
        `path`,
        {
          d: `M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,
          key: `kqbvx6`,
        },
      ],
    ],
    aliases: [`layers-3`],
  };
Le.node;
var Re = O(Le),
  ze = {
    name: `layout-dashboard`,
    size: 24,
    node: [
      [
        `rect`,
        { width: `7`, height: `9`, x: `3`, y: `3`, rx: `1`, key: `10lvy0` },
      ],
      [
        `rect`,
        { width: `7`, height: `5`, x: `14`, y: `3`, rx: `1`, key: `16une8` },
      ],
      [
        `rect`,
        { width: `7`, height: `9`, x: `14`, y: `12`, rx: `1`, key: `1hutg5` },
      ],
      [
        `rect`,
        { width: `7`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `ldoo1y` },
      ],
    ],
  };
ze.node;
var Be = O(ze),
  Ve = {
    name: `lock`,
    size: 24,
    node: [
      [
        `rect`,
        {
          width: `18`,
          height: `11`,
          x: `3`,
          y: `11`,
          rx: `2`,
          ry: `2`,
          key: `1w4ew1`,
        },
      ],
      [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }],
    ],
  };
Ve.node;
var He = O(Ve),
  Ue = {
    name: `log-out`,
    size: 24,
    node: [
      [`path`, { d: `m16 17 5-5-5-5`, key: `1bji2h` }],
      [`path`, { d: `M21 12H9`, key: `dn1m92` }],
      [`path`, { d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`, key: `1uf3rs` }],
    ],
  };
Ue.node;
var We = O(Ue),
  Ge = {
    name: `map-pin`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
          key: `1r0f0z`,
        },
      ],
      [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
    ],
  };
Ge.node;
var Ke = O(Ge),
  qe = {
    name: `map`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,
          key: `169xi5`,
        },
      ],
      [`path`, { d: `M15 5.764v15`, key: `1pn4in` }],
      [`path`, { d: `M9 3.236v15`, key: `1uimfh` }],
    ],
  };
qe.node;
var Je = O(qe),
  Ye = {
    name: `message-square`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,
          key: `18887p`,
        },
      ],
    ],
  };
Ye.node;
var Xe = O(Ye),
  Ze = {
    name: `navigation`,
    size: 24,
    node: [
      [`polygon`, { points: `3 11 22 2 13 21 11 13 3 11`, key: `1ltx0t` }],
    ],
  };
Ze.node;
var Qe = O(Ze),
  $e = {
    name: `pause`,
    size: 24,
    node: [
      [
        `rect`,
        { x: `14`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `kaeet6` },
      ],
      [
        `rect`,
        { x: `5`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `1wsw3u` },
      ],
    ],
  };
$e.node;
var et = O($e),
  tt = {
    name: `play`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,
          key: `10ikf1`,
        },
      ],
    ],
  };
tt.node;
var nt = O(tt),
  rt = {
    name: `plus`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `M12 5v14`, key: `s699le` }],
    ],
  };
rt.node;
var it = O(rt),
  at = {
    name: `qr-code`,
    size: 24,
    node: [
      [
        `rect`,
        { width: `5`, height: `5`, x: `3`, y: `3`, rx: `1`, key: `1tu5fj` },
      ],
      [
        `rect`,
        { width: `5`, height: `5`, x: `16`, y: `3`, rx: `1`, key: `1v8r4q` },
      ],
      [
        `rect`,
        { width: `5`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `1x03jg` },
      ],
      [`path`, { d: `M21 16h-3a2 2 0 0 0-2 2v3`, key: `177gqh` }],
      [`path`, { d: `M21 21v.01`, key: `ents32` }],
      [`path`, { d: `M12 7v3a2 2 0 0 1-2 2H7`, key: `8crl2c` }],
      [`path`, { d: `M3 12h.01`, key: `nlz23k` }],
      [`path`, { d: `M12 3h.01`, key: `n36tog` }],
      [`path`, { d: `M12 16v.01`, key: `133mhm` }],
      [`path`, { d: `M16 12h1`, key: `1slzba` }],
      [`path`, { d: `M21 12v.01`, key: `1lwtk9` }],
      [`path`, { d: `M12 21v-1`, key: `1880an` }],
    ],
  };
at.node;
var ot = O(at),
  st = {
    name: `radio`,
    size: 24,
    node: [
      [`path`, { d: `M16.247 7.761a6 6 0 0 1 0 8.478`, key: `1fwjs5` }],
      [`path`, { d: `M19.075 4.933a10 10 0 0 1 0 14.134`, key: `ehdyv1` }],
      [`path`, { d: `M4.925 19.067a10 10 0 0 1 0-14.134`, key: `1q22gi` }],
      [`path`, { d: `M7.753 16.239a6 6 0 0 1 0-8.478`, key: `r2q7qm` }],
      [`circle`, { cx: `12`, cy: `12`, r: `2`, key: `1c9p78` }],
    ],
  };
st.node;
var ct = O(st),
  lt = {
    name: `route`,
    size: 24,
    node: [
      [`circle`, { cx: `6`, cy: `19`, r: `3`, key: `1kj8tv` }],
      [
        `path`,
        {
          d: `M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15`,
          key: `1d8sl`,
        },
      ],
      [`circle`, { cx: `18`, cy: `5`, r: `3`, key: `gq8acd` }],
    ],
  };
lt.node;
var ut = O(lt),
  dt = {
    name: `save`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,
          key: `1c8476`,
        },
      ],
      [
        `path`,
        { d: `M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`, key: `1ydtos` },
      ],
      [`path`, { d: `M7 3v4a1 1 0 0 0 1 1h7`, key: `t51u73` }],
    ],
  };
dt.node;
var ft = O(dt),
  pt = {
    name: `search`,
    size: 24,
    node: [
      [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
      [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
    ],
  };
pt.node;
var mt = O(pt),
  ht = {
    name: `settings`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
          key: `1i5ecw`,
        },
      ],
      [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
    ],
  };
ht.node;
var gt = O(ht),
  _t = {
    name: `shield-check`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
          key: `oel41y`,
        },
      ],
      [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
    ],
  };
_t.node;
var vt = O(_t),
  yt = {
    name: `trash`,
    size: 24,
    node: [
      [`path`, { d: `M10 11v6`, key: `nco0om` }],
      [`path`, { d: `M14 11v6`, key: `outv1u` }],
      [
        `path`,
        { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` },
      ],
      [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
      [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
    ],
    aliases: [`trash-2`],
  };
yt.node;
var bt = O(yt),
  xt = {
    name: `triangle-alert`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
          key: `wmoenq`,
        },
      ],
      [`path`, { d: `M12 9v4`, key: `juzpu7` }],
      [`path`, { d: `M12 17h.01`, key: `p32p05` }],
    ],
    aliases: [`alert-triangle`],
  };
xt.node;
var St = O(xt),
  Ct = {
    name: `user-round`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `8`, r: `5`, key: `1hypcn` }],
      [`path`, { d: `M20 21a8 8 0 0 0-16 0`, key: `rfgkzh` }],
    ],
    aliases: [`user-2`],
  };
Ct.node;
var wt = O(Ct),
  Tt = {
    name: `user`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`, key: `975kel` },
      ],
      [`circle`, { cx: `12`, cy: `7`, r: `4`, key: `17ys0d` }],
    ],
  };
Tt.node;
var Et = O(Tt),
  Dt = {
    name: `users`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` },
      ],
      [`path`, { d: `M16 3.128a4 4 0 0 1 0 7.744`, key: `16gr8j` }],
      [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
      [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
    ],
  };
Dt.node;
var Ot = O(Dt),
  kt = {
    name: `wrench`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,
          key: `1ngwbx`,
        },
      ],
    ],
  };
kt.node;
var At = O(kt),
  jt = {
    name: `zap`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,
          key: `1v7up4`,
        },
      ],
    ],
  };
jt.node;
var Mt = O(jt),
  Nt = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  M = o((e, t) => {
    t.exports = Nt();
  })(),
  Pt = ({ size: e = 26 }) =>
    (0, M.jsx)(`img`, {
      src: `/assets/cdgi-seal.png`,
      alt: `CDGI Official Seal`,
      style: {
        width: `${e}px`,
        height: `${e}px`,
        objectFit: `contain`,
        borderRadius: `50%`,
        display: `inline-block`,
        flexShrink: 0,
      },
    }),
  Ft = ({ size: e = 42 }) =>
    (0, M.jsx)(`img`, {
      src: `/assets/campusride-mark.png`,
      alt: `CampusRide Icon`,
      style: {
        width: `${e}px`,
        height: `auto`,
        objectFit: `contain`,
        display: `inline-block`,
        flexShrink: 0,
        filter: `drop-shadow(0 2px 6px rgba(242, 106, 33, 0.25))`,
      },
    }),
  It = ({ className: e = ``, size: t = `normal`, showSubtitle: n = !0 }) => {
    let r = t === `compact`,
      i = t === `large`,
      a = i ? 48 : r ? 34 : 40,
      o = i ? `26px` : r ? `18px` : `22px`,
      s = i ? `12px` : r ? `9.5px` : `11px`;
    return (0, M.jsxs)(`div`, {
      className: `campusride-brand ${e}`,
      style: { display: `inline-flex`, alignItems: `center`, gap: `10px` },
      children: [
        (0, M.jsx)(Ft, { size: a }),
        (0, M.jsxs)(`div`, {
          style: { display: `flex`, flexDirection: `column` },
          children: [
            (0, M.jsx)(`div`, {
              style: { display: `flex`, alignItems: `baseline` },
              children: (0, M.jsxs)(`span`, {
                style: {
                  fontFamily: `'Outfit', 'Plus Jakarta Sans', sans-serif`,
                  fontWeight: 800,
                  fontSize: o,
                  color: `#0A233A`,
                  letterSpacing: `-0.4px`,
                  lineHeight: 1.1,
                },
                children: [
                  `Campus`,
                  (0, M.jsx)(`span`, {
                    style: { color: `#008374` },
                    children: `Ride`,
                  }),
                ],
              }),
            }),
            n &&
              (0, M.jsx)(`span`, {
                style: {
                  fontFamily: `'Plus Jakarta Sans', sans-serif`,
                  fontWeight: 600,
                  fontSize: s,
                  color: `#64748B`,
                  letterSpacing: `0.2px`,
                  lineHeight: 1.2,
                  marginTop: `1px`,
                },
                children: `Connecting CDGI`,
              }),
          ],
        }),
      ],
    });
  };
function Lt({ onLoginSuccess: e }) {
  let [t, n] = (0, _.useState)(`student`),
    [r, i] = (0, _.useState)(`harsh_gawde@cdgi.edu.in`),
    [a, o] = (0, _.useState)(`student123`),
    [s, c] = (0, _.useState)(!1),
    [l, u] = (0, _.useState)(!0),
    d = (e) => {
      (n(e),
        e === `admin`
          ? (i(`admin@cdgi.edu.in`), o(`admin123`))
          : e === `driver`
            ? (i(`driver@cdgi.edu.in`), o(`driver123`))
            : (i(`harsh_gawde@cdgi.edu.in`), o(`student123`)));
    },
    f = (t) => {
      let n;
      ((n =
        t === `admin`
          ? {
              name: `CDGI Administrator`,
              email: `admin@cdgi.edu.in`,
              role: `admin`,
              department: `CDGI Fleet Control`,
              avatarUrl: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80`,
            }
          : t === `driver`
            ? {
                name: `MR. SUMIT`,
                email: `driver@cdgi.edu.in`,
                role: `driver`,
                busNumber: `Bus #1`,
                route: `Route 1`,
                phone: `+91 9826014120`,
                avatarUrl: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`,
              }
            : {
                name: `Harsh Gawde`,
                email: `harsh_gawde@cdgi.edu.in`,
                role: `student`,
                branch: `AI & DS`,
                year: `3rd Year`,
                preferredStop: `CDGI Main Gate`,
                avatarUrl: `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80`,
              }),
        e && e(n));
    };
  return (0, M.jsx)(`div`, {
    className: `simple-login-page`,
    children: (0, M.jsxs)(`div`, {
      className: `login-card-container`,
      children: [
        (0, M.jsxs)(`div`, {
          className: `login-visual-panel`,
          children: [
            (0, M.jsx)(`img`, {
              src: `/assets/cdgi-gate-cleaned.jpg`,
              alt: `CDGI Campus Main Gate`,
              className: `visual-campus-img`,
              onError: (e) => {
                e.target.src = `/assets/cdgi-illustration.png`;
              },
            }),
            (0, M.jsxs)(`div`, {
              className: `visual-overlay`,
              children: [
                (0, M.jsx)(`span`, {
                  className: `visual-tag`,
                  children: `📍 Khandwa Road, Indore`,
                }),
                (0, M.jsx)(`h3`, {
                  children: `Chameli Devi Group of Institutions`,
                }),
                (0, M.jsx)(`p`, {
                  children: `Smart Transit & Real-Time Campus Fleet Tracking`,
                }),
              ],
            }),
          ],
        }),
        (0, M.jsxs)(`div`, {
          className: `login-form-panel`,
          children: [
            (0, M.jsx)(`div`, {
              className: `form-brand-row`,
              children: (0, M.jsx)(It, { size: `normal`, showSubtitle: !0 }),
            }),
            (0, M.jsxs)(`div`, {
              className: `form-intro`,
              children: [
                (0, M.jsx)(`h2`, { children: `Welcome Back!` }),
                (0, M.jsx)(`p`, {
                  children: `Sign in to access your college transit portal and live schedules.`,
                }),
              ],
            }),
            (0, M.jsxs)(`div`, {
              className: `role-segmented-control`,
              children: [
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `role-tab ${t === `student` ? `active` : ``}`,
                  onClick: () => d(`student`),
                  children: [
                    (0, M.jsx)(Pe, { size: 15 }),
                    (0, M.jsx)(`span`, { children: `Student / Faculty` }),
                  ],
                }),
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `role-tab ${t === `admin` ? `active` : ``}`,
                  onClick: () => d(`admin`),
                  children: [
                    (0, M.jsx)(vt, { size: 15 }),
                    (0, M.jsx)(`span`, { children: `Admin` }),
                  ],
                }),
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `role-tab ${t === `driver` ? `active` : ``}`,
                  onClick: () => d(`driver`),
                  children: [
                    (0, M.jsx)(le, { size: 15 }),
                    (0, M.jsx)(`span`, { children: `Driver` }),
                  ],
                }),
              ],
            }),
            (0, M.jsxs)(`form`, {
              onSubmit: (e) => {
                (e && e.preventDefault && e.preventDefault(), f(t));
              },
              className: `simple-auth-form`,
              children: [
                (0, M.jsxs)(`div`, {
                  className: `input-group`,
                  children: [
                    (0, M.jsx)(`label`, { children: `College ID or Email` }),
                    (0, M.jsxs)(`div`, {
                      className: `input-field-wrap`,
                      children: [
                        (0, M.jsx)(Et, { size: 16, className: `field-icon` }),
                        (0, M.jsx)(`input`, {
                          type: `text`,
                          value: r,
                          onChange: (e) => i(e.target.value),
                          placeholder: `e.g. harsh_gawde@cdgi.edu.in`,
                          required: !0,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  className: `input-group`,
                  children: [
                    (0, M.jsx)(`label`, { children: `Password` }),
                    (0, M.jsxs)(`div`, {
                      className: `input-field-wrap`,
                      children: [
                        (0, M.jsx)(He, { size: 16, className: `field-icon` }),
                        (0, M.jsx)(`input`, {
                          type: s ? `text` : `password`,
                          value: a,
                          onChange: (e) => o(e.target.value),
                          placeholder: `Enter your password`,
                          required: !0,
                        }),
                        (0, M.jsx)(`button`, {
                          type: `button`,
                          className: `eye-toggle-btn`,
                          onClick: () => c(!s),
                          children: s
                            ? (0, M.jsx)(Ce, { size: 16 })
                            : (0, M.jsx)(Te, { size: 16 }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  className: `form-options-row`,
                  children: [
                    (0, M.jsxs)(`label`, {
                      className: `checkbox-wrap`,
                      children: [
                        (0, M.jsx)(`input`, {
                          type: `checkbox`,
                          checked: l,
                          onChange: (e) => u(e.target.checked),
                        }),
                        (0, M.jsx)(`span`, { children: `Remember me` }),
                      ],
                    }),
                    (0, M.jsx)(`span`, {
                      className: `forgot-link`,
                      children: `Official CDGI Transit Portal`,
                    }),
                  ],
                }),
                (0, M.jsxs)(`button`, {
                  type: `submit`,
                  className: `btn-signin-primary`,
                  children: [
                    (0, M.jsxs)(`span`, {
                      children: [
                        `Sign In as `,
                        t === `admin`
                          ? `Administrator`
                          : t === `driver`
                            ? `Driver Pilot`
                            : `Student`,
                      ],
                    }),
                    (0, M.jsx)(ae, { size: 16 }),
                  ],
                }),
              ],
            }),
            (0, M.jsxs)(`div`, {
              className: `quick-demo-login-box`,
              children: [
                (0, M.jsx)(`span`, {
                  className: `demo-hint-label`,
                  children: `Instant 1-Click Launch:`,
                }),
                (0, M.jsxs)(`div`, {
                  className: `demo-btn-row`,
                  children: [
                    (0, M.jsx)(`button`, {
                      type: `button`,
                      className: `demo-pill student`,
                      onClick: () => f(`student`),
                      children: `🎓 Harsh (Student)`,
                    }),
                    (0, M.jsx)(`button`, {
                      type: `button`,
                      className: `demo-pill admin`,
                      onClick: () => f(`admin`),
                      children: `🛡️ CDGI Admin`,
                    }),
                    (0, M.jsx)(`button`, {
                      type: `button`,
                      className: `demo-pill driver`,
                      onClick: () => f(`driver`),
                      children: `🚌 Mr. Sumit (Driver)`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var Rt = [22.6289, 75.8824],
  zt = {
    CDGI: [22.6289, 75.8824],
    "CDGI MAIN GATE": [22.6289, 75.8824],
    CAMPUS: [22.6289, 75.8824],
    "TOLL NAKA": [22.636, 75.8805],
    "TEJAJI NAGAR": [22.645, 75.877],
    "TEJAJI NAGAR SQR": [22.645, 75.877],
    "IT PARK": [22.665, 75.871],
    "CRYSTAL IT PARK": [22.665, 75.871],
    "RAJIV GANDHI SQUARE": [22.6782, 75.8681],
    "RAJIV GANDHI": [22.6782, 75.8681],
    CHOITHRAM: [22.675, 75.862],
    "CHOITHRAM MANDI": [22.675, 75.862],
    BHAWARKUA: [22.6931, 75.8647],
    "BHAWARKUA SQUARE": [22.6931, 75.8647],
    BHANWARKUA: [22.6931, 75.8647],
    "BHANWARKUA THANA": [22.6931, 75.8647],
    NAVLAKHA: [22.701, 75.8745],
    "NAVLAKHA SQR": [22.701, 75.8745],
    INDRAPURI: [22.698, 75.869],
    HOLKAR: [22.6995, 75.866],
    VISHNUPURI: [22.692, 75.869],
    "RAJ WADA": [22.7196, 75.8577],
    RAJWADA: [22.7196, 75.8577],
    "REGAL SQUARE": [22.7188, 75.8752],
    REGAL: [22.7188, 75.8752],
    "HIGH COURT": [22.719, 75.876],
    "56 DUKAN": [22.723, 75.882],
    "56 DUKAN (56MARKET)": [22.723, 75.882],
    CHHAPPAN: [22.723, 75.882],
    "KOTHARI MARKET": [22.7205, 75.8605],
    "KRISHANPURA THANA": [22.7185, 75.859],
    "SADAR BAZAR": [22.7225, 75.852],
    POLOGROUND: [22.735, 75.852],
    MARIMATA: [22.738, 75.851],
    "MARIMATA SQR": [22.738, 75.851],
    "UJJAIN NAKA": [22.748, 75.8505],
    "BANGANGA THANA": [22.755, 75.851],
    BANGANGA: [22.755, 75.851],
    "GOPAL MANDIR": [22.718, 75.855],
    "BADA GANPATI": [22.7208, 75.8458],
    MALHARGANJ: [22.723, 75.842],
    JINSI: [22.725, 75.848],
    "SUBHASH CHOWK": [22.721, 75.858],
    GPO: [22.712, 75.873],
    "RAILWAY STATION": [22.717, 75.868],
    "SARWATE BUS STAND": [22.714, 75.868],
    MADHUMILAN: [22.713, 75.872],
    "CHHOTI GWALTOLI": [22.715, 75.871],
    PALASIA: [22.7244, 75.8906],
    "OLD PALASIA": [22.725, 75.885],
    "PLASIA SQUARE": [22.7244, 75.8906],
    "PLASIA SQUARE (PATWA PETROL PUMP)": [22.7244, 75.8906],
    "GEETA BHAWAN": [22.716, 75.885],
    "GEETA BHAWAN TEMPLE": [22.716, 75.885],
    "GEETA BHAWAN SQUARE BRTS": [22.716, 75.885],
    MANORAMAGANJ: [22.719, 75.883],
    "INDUSTRY HOUSE": [22.725, 75.888],
    "TREASUR ILAND": [22.721, 75.88],
    "TREASUR ILAND (T I)": [22.721, 75.88],
    "INDREAPRASTH TOWER": [22.722, 75.883],
    "ST. PAUL": [22.712, 75.887],
    "ST. PAUL (HANUMAN MANDIR)": [22.712, 75.887],
    "AJAD NAGAR": [22.698, 75.892],
    "AJAD NAGAR JAIL": [22.698, 75.892],
    MUSAKHEDI: [22.698, 75.905],
    "MUSAKHEDI SQR": [22.698, 75.905],
    "BENGALI SQUARE": [22.718, 75.908],
    PIPLIYAHANA: [22.712, 75.903],
    "WORLD CUP SQUARE": [22.715, 75.905],
    KHAJRANA: [22.731, 75.905],
    "KHAJRANA TEMPLE": [22.735, 75.908],
    KANADIA: [22.718, 75.935],
    "KANADIA ROAD": [22.718, 75.925],
    "TILLAUR KHURD": [22.665, 75.928],
    DEVGURADIA: [22.678, 75.932],
    RALAMANDAL: [22.655, 75.915],
    "VIJAY NAGAR": [22.7533, 75.8937],
    "VIJAY NAGAR SQR": [22.7533, 75.8937],
    SATYASAI: [22.761, 75.897],
    "SATYASAI CHAURAHA": [22.761, 75.897],
    "BOMBAY HOSPITAL": [22.762, 75.902],
    "BAPAT SQUARE": [22.758, 75.878],
    SUKHLIA: [22.755, 75.875],
    "RADISSON SQUARE": [22.748, 75.908],
    "STAR SQUARE": [22.748, 75.908],
    "STAR SQR": [22.748, 75.908],
    "MR 10": [22.755, 75.905],
    "DEWAS NAKA": [22.775, 75.92],
    MANGLIYA: [22.795, 75.935],
    "MANGLIYA (STATE BANK)": [22.795, 75.935],
    LASUDIA: [22.782, 75.918],
    "PARDESHI PURA": [22.734, 75.875],
    "PARDESHI PURA (TEMPO STAND)": [22.734, 75.875],
    NANDANAGAR: [22.741, 75.877],
    "MALVIYA NAGAR": [22.745, 75.885],
    "CLERK COLONY": [22.748, 75.873],
    PALIYA: [22.7912, 75.7621],
    HATOD: [22.775, 75.731],
    "GANDHI NAGAR": [22.7486, 75.8035],
    AIRPORT: [22.7279, 75.8089],
    AERODRUM: [22.7279, 75.8089],
    "AERODRUM THANA": [22.7279, 75.8089],
    "AERODRUM THANA (CITY BUS STOP)": [22.7279, 75.8089],
    "VIDHYA DHAM": [22.7245, 75.815],
    "VIDHYA DHAM TEMPLE (MAIN ROAD)": [22.7245, 75.815],
    "KALANI NAGAR": [22.7214, 75.8231],
    "KALANI NAGAR (MAIN ROAD)": [22.7214, 75.8231],
    "SHIKSHAK NAGAR": [22.718, 75.831],
    HOSPITAL: [22.715, 75.839],
    "RAMCHANDRA NAGAR": [22.712, 75.845],
    "RAMCHANDRA NAGAR (PETROL PUMP) BHATIYA": [22.712, 75.845],
    "CHHOTA BANGADA": [22.755, 75.795],
    "CHHOTA BANGADA (R R CITY)": [22.755, 75.795],
    "SUPER CORRIDOR": [22.758, 75.812],
    "CHANDAN NAGAR": [22.705, 75.815],
    "CHANDAN NAGAR THANA": [22.705, 75.815],
    "YASH HOTEL": [22.705, 75.815],
    "YASH HOTEL (CHANDAN NAGAR THANA)": [22.705, 75.815],
    "DHAR ROAD": [22.708, 75.81],
    GANGWAL: [22.711, 75.842],
    "GANGWAL BUS STAND": [22.711, 75.842],
    "NURANI NAGAR": [22.709, 75.825],
    "LUCKY BAKERY": [22.722, 75.818],
    "LUCKY NAKERY": [22.722, 75.818],
    "MHOW NAKA": [22.705, 75.845],
    "MHOW NAKA (KALA GHODA K PEECHE)": [22.705, 75.845],
    ANNAPURNA: [22.695, 75.838],
    "ANNAPURNA TEMPLE": [22.695, 75.838],
    "VAISHALI NAGAR": [22.698, 75.832],
    "GOPUR SQUARE": [22.691, 75.828],
    "FOOTI KOTHI": [22.697, 75.825],
    "RAJENDRA NAGAR": [22.662, 75.82],
    "SILICON CITY": [22.645, 75.815],
    RAU: [22.63, 75.805],
    "RAU BYPASS": [22.63, 75.805],
    "RAU BYPASS SOR.": [22.63, 75.805],
    "CAT ROAD": [22.65, 75.818],
    MHOW: [22.5539, 75.7618],
    "PATIDAR HOSPITAL DHAR": [22.595, 75.295],
    "BUS STAND DHAMNOD": [22.215, 75.47],
    "AMBA CHANDAN": [22.585, 75.785],
    "AMBA CHANDAN MAIN ROAD": [22.585, 75.785],
    SANAWAD: [22.18, 76.06],
    "SANAWAD BUS STAND": [22.18, 76.06],
    SIMROL: [22.525, 75.92],
    KASTURBAGRAM: [22.618, 75.887],
    "BAI GRAM": [22.61, 75.89],
    "MAKSHI ROAD": [23.18, 76.15],
    "MAKSHI ROAD (DALDA SQR.)": [22.75, 75.89],
    MATMOR: [22.685, 75.845],
    "MATMOR (HP PETROL PUMP)": [22.685, 75.845],
    "SHYAM GARDEN": [22.73, 75.885],
    "RAI ACADEMY SCHOOL": [22.715, 75.875],
    "PRABHU TOL KANTA": [22.64, 75.88],
    "BEEMA SQR": [22.735, 75.892],
    "AGNIBAN PRESS": [22.718, 75.865],
    "ASTHA CINEMA": [22.715, 75.855],
    "NARMADA SQR.": [22.705, 75.895],
    "NARMADA SQR. (VIP PHASE-4RING ROAD)": [22.705, 75.895],
    "OM SHANTI OM": [22.725, 75.86],
    GIRIRAJ: [22.715, 75.87],
  },
  Bt = {
    1: [22.7912, 75.7621],
    2: [22.755, 75.851],
    3: [22.761, 75.897],
    4: [22.705, 75.845],
    5: [22.755, 75.795],
    6: [22.734, 75.875],
    7: [22.665, 75.928],
    8: [22.585, 75.785],
    9: [22.63, 75.805],
    10: [22.705, 75.815],
    11: [22.795, 75.935],
    12: [22.718, 75.865],
    13: [22.705, 75.895],
    14: [22.6931, 75.8647],
    16: [22.715, 75.855],
    17: [22.709, 75.825],
    18: [22.722, 75.818],
    19: [22.748, 75.908],
    20: [22.725, 75.86],
    21: [22.525, 75.92],
    27: [22.715, 75.87],
    30: [22.68, 75.75],
    31: [22.5539, 75.7618],
    32: [22.75, 75.89],
    33: [22.685, 75.845],
    35: [22.73, 75.885],
    36: [22.715, 75.875],
    37: [22.64, 75.88],
    38: [22.735, 75.892],
  };
function Vt(e, t = 0, n = 10, r = 1) {
  if (!e) return Rt;
  let i = e.trim().toUpperCase();
  if (i.includes(`CDGI`) || i === `CAMPUS` || t === n - 1) return Rt;
  if (zt[i]) return zt[i];
  for (let [e, t] of Object.entries(zt))
    if (i.includes(e) || e.includes(i)) return t;
  if (i.includes(`PALASIA`) || i.includes(`PLASIA`)) return [22.7244, 75.8906];
  if (i.includes(`VIJAY NAGAR`)) return [22.7533, 75.8937];
  if (i.includes(`BHAWARKUA`) || i.includes(`BHANWARKUA`))
    return [22.6931, 75.8647];
  if (i.includes(`REGAL`) || i.includes(`HIGH COURT`))
    return [22.7188, 75.8752];
  if (i.includes(`RAJWADA`) || i.includes(`RAJ WADA`))
    return [22.7196, 75.8577];
  if (i.includes(`AERODRUM`) || i.includes(`AIRPORT`))
    return [22.7279, 75.8089];
  if (i.includes(`GEETA BHAWAN`)) return [22.716, 75.885];
  if (i.includes(`BANGANGA`) || i.includes(`MARIMATA`)) return [22.755, 75.851];
  if (i.includes(`MHOW`) || i.includes(`RAU`)) return [22.63, 75.805];
  if (i.includes(`RING ROAD`) || i.includes(`BENGALI`)) return [22.718, 75.908];
  if (i.includes(`MANGLIYA`) || i.includes(`DEWAS NAKA`))
    return [22.785, 75.925];
  if (i.includes(`KHAJRANA`)) return [22.731, 75.905];
  if (i.includes(`ANNAPURNA`) || i.includes(`GOPUR`)) return [22.695, 75.838];
  if (i.includes(`CHANDAN NAGAR`) || i.includes(`DHAR`))
    return [22.705, 75.815];
  if (i.includes(`IT PARK`) || i.includes(`TEJAJI`)) return [22.655, 75.874];
  let a = Bt[r] || Bt[1],
    o = n > 1 ? t / (n - 1) : 0.5,
    s = a[0] + (Rt[0] - a[0]) * o + Math.sin(t) * 0.0025,
    c = a[1] + (Rt[1] - a[1]) * o + Math.cos(t) * 0.0025;
  return [Number(s.toFixed(4)), Number(c.toFixed(4))];
}
var N = [
    {
      id: 1,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      driverPhone: `+91 9826014120`,
      status: `On Time`,
      capacity: 42,
      origin: `PALIYA`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `PALIYA`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 2,
          name: `HATOD`,
          morningPickup: `07:32 AM`,
          eveningDropoff: `04:13 PM`,
        },
        {
          stopNumber: 3,
          name: `GANDHI NAGAR`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 4,
          name: `AERODRUM THANA (CITY BUS STOP)`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 5,
          name: `VIDHYA DHAM TEMPLE (MAIN ROAD)`,
          morningPickup: `07:51 AM`,
          eveningDropoff: `03:54 PM`,
        },
        {
          stopNumber: 6,
          name: `KALANI NAGAR (MAIN ROAD)`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 7,
          name: `SHIKSHAK NAGAR`,
          morningPickup: `07:54 AM`,
          eveningDropoff: `03:51 PM`,
        },
        {
          stopNumber: 8,
          name: `HOSPITAL`,
          morningPickup: `07:56 AM`,
          eveningDropoff: `03:49 PM`,
        },
        {
          stopNumber: 9,
          name: `RAMCHANDRA NAGAR (PETROL PUMP) BHATIYA`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 10,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 10,
    },
    {
      id: 2,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      driverPhone: `+91 9826024120`,
      status: `Delayed`,
      capacity: 42,
      origin: `BANGANGA THANA`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `BANGANGA THANA`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 2,
          name: `UJJAIN NAKA`,
          morningPickup: `07:38 AM`,
          eveningDropoff: `04:07 PM`,
        },
        {
          stopNumber: 3,
          name: `MARIMATA SQR`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 4,
          name: `POLOGROUND`,
          morningPickup: `07:41 AM`,
          eveningDropoff: `04:04 PM`,
        },
        {
          stopNumber: 5,
          name: `NARAYAN BAUG`,
          morningPickup: `07:44 AM`,
          eveningDropoff: `04:01 PM`,
        },
        {
          stopNumber: 6,
          name: `SADAR BAZAR`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 7,
          name: `KRISHANPURA THANA`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 8,
          name: `KOTHARI MARKET`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 9,
          name: `REGAL SQUARE`,
          morningPickup: `07:54 AM`,
          eveningDropoff: `03:51 PM`,
        },
        {
          stopNumber: 10,
          name: `56 DUKAN (56MARKET)`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 11,
          name: `HIGH COURT (MONIKA GALAXY)`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 12,
          name: `TREASUR ILAND (T I)`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 13,
          name: `INDREAPRASTH TOWER`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 14,
          name: `PLASIA SQUARE (PATWA PETROL PUMP)`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 15,
          name: `SHEIKH HATIM`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 16,
          name: `GEETA BHAWAN TEMPLE`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 17,
          name: `GEETA BHAWAN SQUARE BRTS`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 18,
          name: `ST. PAUL (HANUMAN MANDIR)`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 19,
          name: `AJAD NAGAR JAIL`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 20,
          name: `MUSAKHEDI SQR`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 21,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 21,
    },
    {
      id: 3,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      driverPhone: `+91 9826034120`,
      status: `On Time`,
      capacity: 42,
      origin: `SATYASAI CHAURAHA`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `SATYASAI CHAURAHA`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 2,
          name: `SALIMAR TOWNSHIP`,
          morningPickup: `07:41 AM`,
          eveningDropoff: `04:04 PM`,
        },
        {
          stopNumber: 3,
          name: `MAHINDRA SHOWROOM`,
          morningPickup: `07:42 AM`,
          eveningDropoff: `04:03 PM`,
        },
        {
          stopNumber: 4,
          name: `SCHWME NO. 114`,
          morningPickup: `07:43 AM`,
          eveningDropoff: `04:02 PM`,
        },
        {
          stopNumber: 5,
          name: `SCHEME NO. 78`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 6,
          name: `SANGEET KLA ACADEMY 78`,
          morningPickup: `07:46 AM`,
          eveningDropoff: `03:59 PM`,
        },
        {
          stopNumber: 7,
          name: `NARMADA COLONY SQR`,
          morningPickup: `07:47 AM`,
          eveningDropoff: `03:58 PM`,
        },
        {
          stopNumber: 8,
          name: `PRESTIGE COLLEGE`,
          morningPickup: `07:48 AM`,
          eveningDropoff: `03:57 PM`,
        },
        {
          stopNumber: 9,
          name: `LIFE CARE HOSPITAL`,
          morningPickup: `07:49 AM`,
          eveningDropoff: `03:56 PM`,
        },
        {
          stopNumber: 10,
          name: `NYAY NAGAR CHAURAHA`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 11,
          name: `MR-10 CHAURAHA`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 12,
          name: `HEERA NAGAR CHAURAHA`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 13,
          name: `BAPAT CHAURAHA`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 14,
          name: `FOURTUNE LANDMARK`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 15,
          name: `MEGHDOOT GARDEN`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 16,
          name: `KRISHANA DAIRY`,
          morningPickup: `08:03 AM`,
          eveningDropoff: `03:42 PM`,
        },
        {
          stopNumber: 17,
          name: `VIJAY NAGAR`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 18,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 18,
    },
    {
      id: 4,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      driverPhone: `+91 9826044120`,
      status: `On Time`,
      capacity: 42,
      origin: `MHOW NAKA (KALA GHODA K PEECHE)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `MHOW NAKA (KALA GHODA K PEECHE)`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 2,
          name: `DRAVID NAGAR`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 3,
          name: `RANJEET HANUMAN TEMPLE`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 4,
          name: `SHANKAR KIRANA (GUMASTA NAGAR)`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 5,
          name: `SHIVA TEMPLE (GUMASTA NAGAR)`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 6,
          name: `SETHI GATE MAIN ROAD`,
          morningPickup: `08:09 AM`,
          eveningDropoff: `03:36 PM`,
        },
        {
          stopNumber: 7,
          name: `DOMINOS PIZZA SHOP`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 8,
          name: `LAKSHAMAN SINGH GAUR HATE (RING ROAD)`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 9,
          name: `SUDAMA NAGAR (60 FIT)`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 10,
          name: `MAHARASHTRA BANK (OPP.SURABHI SWEET)`,
          morningPickup: `08:16 AM`,
          eveningDropoff: `03:29 PM`,
        },
        {
          stopNumber: 11,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 11,
    },
    {
      id: 5,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      driverPhone: `+91 9826054120`,
      status: `On Time`,
      capacity: 42,
      origin: `CHHOTA BANGADA (R R CITY)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `CHHOTA BANGADA (R R CITY)`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 2,
          name: `VIDHYA PAILESH`,
          morningPickup: `07:33 AM`,
          eveningDropoff: `04:12 PM`,
        },
        {
          stopNumber: 3,
          name: `YADAV DHARMSHALA`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 4,
          name: `RUKMANI COLONY`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 5,
          name: `INDORE WAYER`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 6,
          name: `51 NO. MAJDOOR CHAUK`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 7,
          name: `KHADA GANPATI`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 8,
          name: `GURUDWARA`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 9,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 9,
    },
    {
      id: 6,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      driverPhone: `+91 9826064120`,
      status: `On Time`,
      capacity: 42,
      origin: `PARDESHI PURA (TEMPO STAND)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `PARDESHI PURA (TEMPO STAND)`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 2,
          name: `TEEN PULIYA`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 3,
          name: `NANDA NAGAR`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 4,
          name: `PATNIPURA`,
          morningPickup: `08:03 AM`,
          eveningDropoff: `03:42 PM`,
        },
        {
          stopNumber: 5,
          name: `MALWA IL (SHANI MANDIR)`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 6,
          name: `MARUTI SHOWROOM`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 7,
          name: `RANI SATI GATE`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 8,
          name: `LENTURN SQR`,
          morningPickup: `08:07 AM`,
          eveningDropoff: `03:38 PM`,
        },
        {
          stopNumber: 9,
          name: `JANJEERWALA SOR`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 10,
          name: `DHOBI GHAT`,
          morningPickup: `08:09 AM`,
          eveningDropoff: `03:36 PM`,
        },
        {
          stopNumber: 11,
          name: `INDUSTRY HOUSE`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 12,
          name: `PALASIYA THANA`,
          morningPickup: `08:11 AM`,
          eveningDropoff: `03:34 PM`,
        },
        {
          stopNumber: 13,
          name: `NAVNEET TOWER`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 14,
          name: `ANAND BAZAR SQR`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 15,
          name: `PUSHP NAGAR`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 16,
          name: `SAKET NAGAR (PARSHWANATH PAN WALA)`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 17,
          name: `PIPLIY AHANA SOR`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 18,
          name: `APS SCHOOL`,
          morningPickup: `08:28 AM`,
          eveningDropoff: `03:17 PM`,
        },
        {
          stopNumber: 19,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 19,
    },
    {
      id: 7,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      driverPhone: `+91 9826074120`,
      status: `In Maintenance`,
      capacity: 42,
      origin: `TILLAUR KHURD`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `TILLAUR KHURD`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 2,
          name: `TILLAUR BUJURG`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 3,
          name: `PIPALDA`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 4,
          name: `KAMPEL`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 5,
          name: `PIDWAYI (MAIN ROAD)`,
          morningPickup: `08:03 AM`,
          eveningDropoff: `03:42 PM`,
        },
        {
          stopNumber: 6,
          name: `JAMNIYA`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 7,
          name: `SANAWDIYA`,
          morningPickup: `08:18 AM`,
          eveningDropoff: `03:27 PM`,
        },
        {
          stopNumber: 8,
          name: `PATTHAR MOHALLA (PUL K NICHE)`,
          morningPickup: `08:28 AM`,
          eveningDropoff: `03:17 PM`,
        },
        {
          stopNumber: 9,
          name: `TEJA JI NAGAR (PUL K NICHE)`,
          morningPickup: `08:33 AM`,
          eveningDropoff: `03:12 PM`,
        },
        {
          stopNumber: 10,
          name: `ASHRAWAD FATA (MAIN ROAD)`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 11,
          name: `KAPAL GHATI`,
          morningPickup: `08:36 AM`,
          eveningDropoff: `03:09 PM`,
        },
        {
          stopNumber: 12,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 12,
    },
    {
      id: 8,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      driverPhone: `+91 9826084120`,
      status: `On Time`,
      capacity: 42,
      origin: `AMBA CHANDAN MAIN ROAD`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `AMBA CHANDAN MAIN ROAD`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 2,
          name: `KODARIYA GAON`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 3,
          name: `PRASHANTI HOSPITAL`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 4,
          name: `DREAM LAND TALKIES`,
          morningPickup: `07:48 AM`,
          eveningDropoff: `03:57 PM`,
        },
        {
          stopNumber: 5,
          name: `MHOW HARI GATE`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 6,
          name: `MHOW BAKERY`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 7,
          name: `KISHAN GANJ`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 8,
          name: `VETERNARY COLLEGE`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 9,
          name: `RAU BYPASS SQR.`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 10,
          name: `KAPALGHATI`,
          morningPickup: `08:42 AM`,
          eveningDropoff: `03:03 PM`,
        },
        {
          stopNumber: 11,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 11,
    },
    {
      id: 9,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      driverPhone: `+91 9826094120`,
      status: `On Time`,
      capacity: 42,
      origin: `RAU BYPASS SOR.`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `RAU BYPASS SOR.`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 2,
          name: `MAMA KA DHABA`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 3,
          name: `RAU BUS STAND`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 4,
          name: `RAU MUKTIDHAM`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 5,
          name: `SILICON CITY MAIN GATE`,
          morningPickup: `08:09 AM`,
          eveningDropoff: `03:36 PM`,
        },
        {
          stopNumber: 6,
          name: `SHIV CITY MAIN GATE`,
          morningPickup: `08:11 AM`,
          eveningDropoff: `03:34 PM`,
        },
        {
          stopNumber: 7,
          name: `SILICON CITY CLUB HOUSE`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 8,
          name: `SILICON CITY (PANI TANKI)`,
          morningPickup: `08:14 AM`,
          eveningDropoff: `03:31 PM`,
        },
        {
          stopNumber: 9,
          name: `SILICON CITY (DR. JOSHI CLINIC)`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 10,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 10,
    },
    {
      id: 10,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      driverPhone: `+91 9826104120`,
      status: `On Time`,
      capacity: 42,
      origin: `YASH HOTEL (CHANDAN NAGAR THANA)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `YASH HOTEL (CHANDAN NAGAR THANA)`,
          morningPickup: `06:50 AM`,
          eveningDropoff: `04:55 PM`,
        },
        {
          stopNumber: 2,
          name: `SHRI JI VATIKA`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 3,
          name: `DASTUR GARDEN`,
          morningPickup: `07:53 AM`,
          eveningDropoff: `03:52 PM`,
        },
        {
          stopNumber: 4,
          name: `FUTI KOTHI (AGRASEN DHAM)`,
          morningPickup: `07:54 AM`,
          eveningDropoff: `03:51 PM`,
        },
        {
          stopNumber: 5,
          name: `SHANKAR ACHARYA`,
          morningPickup: `07:56 AM`,
          eveningDropoff: `03:49 PM`,
        },
        {
          stopNumber: 6,
          name: `MAA BHAGWATI DWAR`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 7,
          name: `HAWA BANGLOW`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 8,
          name: `VIDUR NAGAR`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 9,
          name: `HARIDWAR GAUSHALA`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 10,
          name: `CAT SQR. (CITY BUS STSNADO`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 11,
          name: `PARMANU NAGAR`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 12,
          name: `TREASURE FANTASY (MAIN GATE)`,
          morningPickup: `08:11 AM`,
          eveningDropoff: `03:34 PM`,
        },
        {
          stopNumber: 13,
          name: `DURGA NAGAR`,
          morningPickup: `08:18 AM`,
          eveningDropoff: `03:27 PM`,
        },
        {
          stopNumber: 14,
          name: `RAJENDRA NAGAR THANA`,
          morningPickup: `08:21 AM`,
          eveningDropoff: `03:24 PM`,
        },
        {
          stopNumber: 15,
          name: `BIJALPUR SQR.`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 16,
          name: `ARJUN NAGAR (RING ROAD)`,
          morningPickup: `08:24 AM`,
          eveningDropoff: `03:21 PM`,
        },
        {
          stopNumber: 17,
          name: `AMRAT HOTEL`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 18,
          name: `GURUDWARA (PIPLIYAPALA)`,
          morningPickup: `08:30 AM`,
          eveningDropoff: `03:15 PM`,
        },
        {
          stopNumber: 19,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 19,
    },
    {
      id: 11,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      driverPhone: `+91 9826114120`,
      status: `On Time`,
      capacity: 42,
      origin: `MANGLIYA (STATE BANK)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `MANGLIYA (STATE BANK)`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 2,
          name: `PANCHVATI`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 3,
          name: `DEWAS NAKA`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 4,
          name: `KALIKA MATA MANDIR (VIJAY NAGAR)`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 5,
          name: `RASOMA SQR.`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 6,
          name: `SWAGAT GARDEN`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 7,
          name: `DAINIK BHASKAR`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 8,
          name: `DNS HOSPITAL (LIG SQR)`,
          morningPickup: `08:03 AM`,
          eveningDropoff: `03:42 PM`,
        },
        {
          stopNumber: 9,
          name: `SAKET SQR.`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 10,
          name: `PATRAKAR SQR.`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 11,
          name: `SANVID NAGAR SABAJI MANDI SQR.`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 12,
          name: `SAKET TILAK SQR.`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 13,
          name: `NAKODA SWEETS (TELEPHONE COLONY)`,
          morningPickup: `08:18 AM`,
          eveningDropoff: `03:27 PM`,
        },
        {
          stopNumber: 14,
          name: `ADARSH SHISHU BIHAR SCHOOL`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 15,
          name: `POLICE LINE TIRAHA`,
          morningPickup: `08:23 AM`,
          eveningDropoff: `03:22 PM`,
        },
        {
          stopNumber: 16,
          name: `COLAMBIYA CONVENT SCHOOL (NEEL NAGAR)`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 17,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 17,
    },
    {
      id: 12,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      driverPhone: `+91 9826124120`,
      status: `On Time`,
      capacity: 42,
      origin: `AGNIBAN PRESS`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `AGNIBAN PRESS`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 2,
          name: `JAIL ROAD SQR.`,
          morningPickup: `07:46 AM`,
          eveningDropoff: `03:59 PM`,
        },
        {
          stopNumber: 3,
          name: `NAGAR NIGAM`,
          morningPickup: `07:47 AM`,
          eveningDropoff: `03:58 PM`,
        },
        {
          stopNumber: 4,
          name: `RAMBAG SQR.`,
          morningPickup: `07:48 AM`,
          eveningDropoff: `03:57 PM`,
        },
        {
          stopNumber: 5,
          name: `IMLI BAZAR`,
          morningPickup: `07:49 AM`,
          eveningDropoff: `03:56 PM`,
        },
        {
          stopNumber: 6,
          name: `JUNA RISALA`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 7,
          name: `ZINSI`,
          morningPickup: `07:51 AM`,
          eveningDropoff: `03:54 PM`,
        },
        {
          stopNumber: 8,
          name: `BADA GANPATI CHAURAHA`,
          morningPickup: `07:56 AM`,
          eveningDropoff: `03:49 PM`,
        },
        {
          stopNumber: 9,
          name: `ANTIM CHAURAHA`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 10,
          name: `RAJMOHALLA SQR. (RIKSA STAND)`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 11,
          name: `VAISHNAV SCHOOL (RAJMOHALLA PETROL PUMP)`,
          morningPickup: `07:59 AM`,
          eveningDropoff: `03:46 PM`,
        },
        {
          stopNumber: 12,
          name: `MUKERI PURA`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 13,
          name: `MALGANJ`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 14,
          name: `BOMBAY BAZAR`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 15,
          name: `GURUDWARA(BATA SHOW ROOM)`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 16,
          name: `SEFI HOTEL`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 17,
          name: `CHHOTI GWAL TOLI`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 18,
          name: `MADHUMILAN SQR.`,
          morningPickup: `08:11 AM`,
          eveningDropoff: `03:34 PM`,
        },
        {
          stopNumber: 19,
          name: `G.P.O`,
          morningPickup: `08:16 AM`,
          eveningDropoff: `03:29 PM`,
        },
        {
          stopNumber: 20,
          name: `NAVLAKHA (PETROL PUMP)`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 21,
          name: `BHAWARKUA (PANI KI TANKI)`,
          morningPickup: `08:23 AM`,
          eveningDropoff: `03:22 PM`,
        },
        {
          stopNumber: 22,
          name: `SAI BAUG`,
          morningPickup: `08:30 AM`,
          eveningDropoff: `03:15 PM`,
        },
        {
          stopNumber: 23,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 23,
    },
    {
      id: 13,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      driverPhone: `+91 9826134120`,
      status: `On Time`,
      capacity: 42,
      origin: `NARMADA SQR. (VIP PHASE-4RING ROAD)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `NARMADA SQR. (VIP PHASE-4RING ROAD)`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 2,
          name: `RETI MANDI`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 3,
          name: `BIDLA MANDIR(MAIN GATE)`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 4,
          name: `RAJENDRA NAGAR (BUS STAND)`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 5,
          name: `RAJENDRA NAGAR (TIRAHA)`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 6,
          name: `DADHICHI SQR.`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 7,
          name: `NAVNEET GARDEN(ANNAPURNA ROAD)`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 8,
          name: `VAISHALI NAGAR (MAIN GATE)`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 9,
          name: `VINAY NAGAR`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 10,
          name: `CHOITHRAM BRIDGE`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 11,
          name: `CHOITHRAM MANDI MAIN GATE`,
          morningPickup: `08:24 AM`,
          eveningDropoff: `03:21 PM`,
        },
        {
          stopNumber: 12,
          name: `KHANDWA NAKA`,
          morningPickup: `08:30 AM`,
          eveningDropoff: `03:15 PM`,
        },
        {
          stopNumber: 13,
          name: `LIMBODI`,
          morningPickup: `08:32 AM`,
          eveningDropoff: `03:13 PM`,
        },
        {
          stopNumber: 14,
          name: `NEW RANI BAUG`,
          morningPickup: `08:33 AM`,
          eveningDropoff: `03:12 PM`,
        },
        {
          stopNumber: 15,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 15,
    },
    {
      id: 14,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      driverPhone: `+91 9826144120`,
      status: `On Time`,
      capacity: 42,
      origin: `BHANWARKUA THANA (TITUS) BRTS`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `BHANWARKUA THANA (TITUS) BRTS`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 2,
          name: `MEDI SQR. BRTS`,
          morningPickup: `08:21 AM`,
          eveningDropoff: `03:24 PM`,
        },
        {
          stopNumber: 3,
          name: `BHOLARAM USTAD GATE (AB ROAD)`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 4,
          name: `RAJIV GANDHI SQR.`,
          morningPickup: `08:23 AM`,
          eveningDropoff: `03:22 PM`,
        },
        {
          stopNumber: 5,
          name: `GITANJALI HOSTEL`,
          morningPickup: `08:24 AM`,
          eveningDropoff: `03:21 PM`,
        },
        {
          stopNumber: 6,
          name: `DINDAYAL GARDEN (PAANI KI TANKI)`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 7,
          name: `MINAKSHI GIRLS HOSTEL`,
          morningPickup: `08:26 AM`,
          eveningDropoff: `03:19 PM`,
        },
        {
          stopNumber: 8,
          name: `TEJA JI NAGAR (PUL K NICHE)`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 9,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 9,
    },
    {
      id: 16,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      driverPhone: `+91 9826164120`,
      status: `On Time`,
      capacity: 42,
      origin: `ASTHA CINEMA`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `ASTHA CINEMA`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 2,
          name: `MIG THANA ATAL DWAR`,
          morningPickup: `07:54 AM`,
          eveningDropoff: `03:51 PM`,
        },
        {
          stopNumber: 3,
          name: `LIG SQR. CHL APPOLO`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 4,
          name: `BANGALI SQR.`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 5,
          name: `SABJI MANDI`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 6,
          name: `NAV FACTORY`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 7,
          name: `NEMAWAR ROAD BYPASS`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 8,
          name: `BY PASS`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 9,
          name: `HOTEL RESI DENT PARK`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 10,
          name: `SILVAR SPRING BY PASS`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 11,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 11,
    },
    {
      id: 17,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      driverPhone: `+91 9826174120`,
      status: `On Time`,
      capacity: 42,
      origin: `NURANI NAGAR`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `NURANI NAGAR`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 2,
          name: `SIRPUR`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 3,
          name: `CHANDAN NAGAR (CHAUKI)`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 4,
          name: `GANGA NAGAR`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 5,
          name: `D-MART (ZILA HOSPITAL)`,
          morningPickup: `08:07 AM`,
          eveningDropoff: `03:38 PM`,
        },
        {
          stopNumber: 6,
          name: `GANGWAL BUS STAND`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 7,
          name: `MOGLINE (SARAFA SCHOOL)`,
          morningPickup: `08:14 AM`,
          eveningDropoff: `03:31 PM`,
        },
        {
          stopNumber: 8,
          name: `MAHOW NAKA`,
          morningPickup: `08:16 AM`,
          eveningDropoff: `03:29 PM`,
        },
        {
          stopNumber: 9,
          name: `NAI DUNIYA`,
          morningPickup: `08:18 AM`,
          eveningDropoff: `03:27 PM`,
        },
        {
          stopNumber: 10,
          name: `R.T. O.`,
          morningPickup: `08:19 AM`,
          eveningDropoff: `03:26 PM`,
        },
        {
          stopNumber: 11,
          name: `RAJMAHAL COLONY`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 12,
          name: `G-COMPLEX`,
          morningPickup: `08:21 AM`,
          eveningDropoff: `03:24 PM`,
        },
        {
          stopNumber: 13,
          name: `MANIK BAGH BRIDGE`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 14,
          name: `STATE BANK LEARNING CENTER`,
          morningPickup: `08:23 AM`,
          eveningDropoff: `03:22 PM`,
        },
        {
          stopNumber: 15,
          name: `GURUDWARA (RING ROAD)`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 16,
          name: `PRATIKSHA DHABA`,
          morningPickup: `08:26 AM`,
          eveningDropoff: `03:19 PM`,
        },
        {
          stopNumber: 17,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 17,
    },
    {
      id: 18,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      driverPhone: `+91 9826184120`,
      status: `On Time`,
      capacity: 42,
      origin: `LUCKY NAKERY`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `LUCKY NAKERY`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 2,
          name: `SHRINATH JWELERS`,
          morningPickup: `07:56 AM`,
          eveningDropoff: `03:49 PM`,
        },
        {
          stopNumber: 3,
          name: `JAROLIYA MARKET`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 4,
          name: `GOPUR POLICE CHAUKI`,
          morningPickup: `07:59 AM`,
          eveningDropoff: `03:46 PM`,
        },
        {
          stopNumber: 5,
          name: `NARMADA NAGAR(HANUMAN MANDIR)`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 6,
          name: `MISHRA NAGAR`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 7,
          name: `POOJA HOSPITAL`,
          morningPickup: `08:03 AM`,
          eveningDropoff: `03:42 PM`,
        },
        {
          stopNumber: 8,
          name: `ANNAPURNA TEMPLE`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 9,
          name: `BANK COLONY`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 10,
          name: `USHA NAGAR`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 11,
          name: `LALBAG PAILESH (MAIN GATE)`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 12,
          name: `JAIRAMPUR COLONY`,
          morningPickup: `08:09 AM`,
          eveningDropoff: `03:36 PM`,
        },
        {
          stopNumber: 13,
          name: `COLLECTOR SQR (CITY BUS STOP)`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 14,
          name: `JABRAN COLONY`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 15,
          name: `NIRMAL LAUNDRY`,
          morningPickup: `08:14 AM`,
          eveningDropoff: `03:31 PM`,
        },
        {
          stopNumber: 16,
          name: `TOWER SQR.(TIMES SQR BLDNG)`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 17,
          name: `APPLE HOSPITAL (NAFISH BAIKARY)`,
          morningPickup: `08:16 AM`,
          eveningDropoff: `03:29 PM`,
        },
        {
          stopNumber: 18,
          name: `BHANWARKUA(PANI KI TANKI)`,
          morningPickup: `08:17 AM`,
          eveningDropoff: `03:28 PM`,
        },
        {
          stopNumber: 19,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 19,
    },
    {
      id: 19,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      driverPhone: `+91 9826194120`,
      status: `On Time`,
      capacity: 42,
      origin: `STAR SQR.`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `STAR SQR.`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 2,
          name: `SAMAR PARK`,
          morningPickup: `07:36 AM`,
          eveningDropoff: `04:09 PM`,
        },
        {
          stopNumber: 3,
          name: `TULSI NAGAR`,
          morningPickup: `07:37 AM`,
          eveningDropoff: `04:08 PM`,
        },
        {
          stopNumber: 4,
          name: `BALAJI HIGHTS`,
          morningPickup: `07:42 AM`,
          eveningDropoff: `04:03 PM`,
        },
        {
          stopNumber: 5,
          name: `MAHALAKSHMI NAGAR GATE`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 6,
          name: `BOMBAY HOSPITAL`,
          morningPickup: `07:47 AM`,
          eveningDropoff: `03:58 PM`,
        },
        {
          stopNumber: 7,
          name: `MALVIYA PETROL PUMP`,
          morningPickup: `07:48 AM`,
          eveningDropoff: `03:57 PM`,
        },
        {
          stopNumber: 8,
          name: `VELOCITY TALKIES`,
          morningPickup: `07:49 AM`,
          eveningDropoff: `03:56 PM`,
        },
        {
          stopNumber: 9,
          name: `BARFANI DHAM (RING ROAD)`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 10,
          name: `KHAJRANA SQR.`,
          morningPickup: `07:53 AM`,
          eveningDropoff: `03:52 PM`,
        },
        {
          stopNumber: 11,
          name: `MAYUR HOSPITAL (RING ROAD)`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 12,
          name: `HANUMAN TEMPLE (RING ROAD)`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 13,
          name: `PIPALYAHANA (PAPA BAKERY)`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 14,
          name: `PINK CITY (RING ROAD)`,
          morningPickup: `08:04 AM`,
          eveningDropoff: `03:41 PM`,
        },
        {
          stopNumber: 15,
          name: `MUSHAKHEDI SQR.`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 16,
          name: `CITY BUS STOP PANI KI TANKI`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 17,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 17,
    },
    {
      id: 20,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      driverPhone: `+91 9826204120`,
      status: `On Time`,
      capacity: 42,
      origin: `OM SHANTI OM`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `OM SHANTI OM`,
          morningPickup: `07:20 AM`,
          eveningDropoff: `04:25 PM`,
        },
        {
          stopNumber: 2,
          name: `PITHAMPUR (IECHER SQR.)`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 3,
          name: `PITHAMPUR BUS STAND`,
          morningPickup: `07:42 AM`,
          eveningDropoff: `04:03 PM`,
        },
        {
          stopNumber: 4,
          name: `CHHATRACHHAYA (MAIN ROAD)`,
          morningPickup: `07:43 AM`,
          eveningDropoff: `04:02 PM`,
        },
        {
          stopNumber: 5,
          name: `HOUSING SQR. (MAIN ROAD)`,
          morningPickup: `07:44 AM`,
          eveningDropoff: `04:01 PM`,
        },
        {
          stopNumber: 6,
          name: `CHAUPATI SQR. (MAIN ROAD)`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 7,
          name: `RAU BYPASS`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 8,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 8,
    },
    {
      id: 21,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      driverPhone: `+91 9826214120`,
      status: `On Time`,
      capacity: 42,
      origin: `SANAWAD BUS STAND`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `SANAWAD BUS STAND`,
          morningPickup: `06:50 AM`,
          eveningDropoff: `04:55 PM`,
        },
        {
          stopNumber: 2,
          name: `MORTAKA SQR. (OMKARESHWAR ROAD)`,
          morningPickup: `06:52 AM`,
          eveningDropoff: `04:53 PM`,
        },
        {
          stopNumber: 3,
          name: `TRIKON SQR.`,
          morningPickup: `06:55 AM`,
          eveningDropoff: `04:50 PM`,
        },
        {
          stopNumber: 4,
          name: `POLITECHNIC COLLEGE`,
          morningPickup: `06:57 AM`,
          eveningDropoff: `04:48 PM`,
        },
        {
          stopNumber: 5,
          name: `BARWAH MAIN ROAD (SATKAR DHABA)`,
          morningPickup: `07:10 AM`,
          eveningDropoff: `04:35 PM`,
        },
        {
          stopNumber: 6,
          name: `DASHHARA MAIDAN BARWAH`,
          morningPickup: `07:12 AM`,
          eveningDropoff: `04:33 PM`,
        },
        {
          stopNumber: 7,
          name: `PURNIMA HOSPITAL`,
          morningPickup: `07:13 AM`,
          eveningDropoff: `04:32 PM`,
        },
        {
          stopNumber: 8,
          name: `BARWAH (LAL PUMP)`,
          morningPickup: `07:15 AM`,
          eveningDropoff: `04:30 PM`,
        },
        {
          stopNumber: 9,
          name: `TARA NAGAR`,
          morningPickup: `07:17 AM`,
          eveningDropoff: `04:28 PM`,
        },
        {
          stopNumber: 10,
          name: `BALWADA FHATA`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 11,
          name: `CHORAL`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 12,
          name: `TALAI NAKA`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 13,
          name: `SIMROL BUS STAND`,
          morningPickup: `08:30 AM`,
          eveningDropoff: `03:15 PM`,
        },
        {
          stopNumber: 14,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 14,
    },
    {
      id: 27,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      driverPhone: `+91 9826274120`,
      status: `On Time`,
      capacity: 42,
      origin: `GIRIRAJ`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `GIRIRAJ`,
          morningPickup: `07:20 AM`,
          eveningDropoff: `04:25 PM`,
        },
        {
          stopNumber: 2,
          name: `BNP GATE`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 3,
          name: `SHIVSHAKTI`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 4,
          name: `AWAS NAGAR`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 5,
          name: `RELIENCE PETROL PUMP MANDI`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 6,
          name: `DEWAS UJJAIN SOR.`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 7,
          name: `SAYA JI`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 8,
          name: `OMAX CITY`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 9,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 9,
    },
    {
      id: 30,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      driverPhone: `+91 9826304120`,
      status: `On Time`,
      capacity: 42,
      origin: `PATIDAR HOSPITAL DHAR`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `PATIDAR HOSPITAL DHAR`,
          morningPickup: `06:30 AM`,
          eveningDropoff: `05:15 PM`,
        },
        {
          stopNumber: 2,
          name: `GHODA CHAUPATI`,
          morningPickup: `06:32 AM`,
          eveningDropoff: `05:13 PM`,
        },
        {
          stopNumber: 3,
          name: `TRIMURTI SOR`,
          morningPickup: `06:35 AM`,
          eveningDropoff: `05:10 PM`,
        },
        {
          stopNumber: 4,
          name: `LABAR`,
          morningPickup: `07:00 AM`,
          eveningDropoff: `04:45 PM`,
        },
        {
          stopNumber: 5,
          name: `GHATA BILLOD`,
          morningPickup: `07:05 AM`,
          eveningDropoff: `04:40 PM`,
        },
        {
          stopNumber: 6,
          name: `BETMA`,
          morningPickup: `07:15 AM`,
          eveningDropoff: `04:30 PM`,
        },
        {
          stopNumber: 7,
          name: `TALAWALI FOUR LAN`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 8,
          name: `RANGWASA`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 9,
          name: `RAU SQR`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 10,
          name: `TEJA JI NAGAR (PUL K NEECHE)`,
          morningPickup: `08:40 AM`,
          eveningDropoff: `03:05 PM`,
        },
        {
          stopNumber: 11,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 11,
    },
    {
      id: 31,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      driverPhone: `+91 9826314120`,
      status: `On Time`,
      capacity: 42,
      origin: `BUS STAND DHAMNOD`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `BUS STAND DHAMNOD`,
          morningPickup: `06:20 AM`,
          eveningDropoff: `05:25 PM`,
        },
        {
          stopNumber: 2,
          name: `MAHESHWAR FHATA`,
          morningPickup: `06:22 AM`,
          eveningDropoff: `05:23 PM`,
        },
        {
          stopNumber: 3,
          name: `KAKADDA CHAUKI (BYPASS)`,
          morningPickup: `06:42 AM`,
          eveningDropoff: `05:03 PM`,
        },
        {
          stopNumber: 4,
          name: `MANPUR`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 5,
          name: `BICHAULI FATA`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 6,
          name: `JAMLI`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 7,
          name: `GAWALI PLASIYA`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 8,
          name: `HYDRABADI BASTI`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 9,
          name: `DHAR NAKA`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 10,
          name: `MHOW GAON`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 11,
          name: `SHANTI NAGAR MHOW`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 12,
          name: `TEJA JI NAGAR (PUL K NEECHE)`,
          morningPickup: `08:40 AM`,
          eveningDropoff: `03:05 PM`,
        },
        {
          stopNumber: 13,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 13,
    },
    {
      id: 32,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      driverPhone: `+91 9826324120`,
      status: `On Time`,
      capacity: 42,
      origin: `MAKSHI ROAD (DALDA SQR.)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `MAKSHI ROAD (DALDA SQR.)`,
          morningPickup: `06:30 AM`,
          eveningDropoff: `05:15 PM`,
        },
        {
          stopNumber: 2,
          name: `CHAMUNDA MAT SOR.`,
          morningPickup: `06:40 AM`,
          eveningDropoff: `05:05 PM`,
        },
        {
          stopNumber: 3,
          name: `TOWER SQR. FREEGANJ`,
          morningPickup: `06:42 AM`,
          eveningDropoff: `05:03 PM`,
        },
        {
          stopNumber: 4,
          name: `INDIRA GANDHI SQR. FREE GANJ`,
          morningPickup: `06:43 AM`,
          eveningDropoff: `05:02 PM`,
        },
        {
          stopNumber: 5,
          name: `TIN BATTI SOR.`,
          morningPickup: `06:45 AM`,
          eveningDropoff: `05:00 PM`,
        },
        {
          stopNumber: 6,
          name: `SINDHI COLONY (3-BATTI)`,
          morningPickup: `06:46 AM`,
          eveningDropoff: `04:59 PM`,
        },
        {
          stopNumber: 7,
          name: `DO TALAB SQR.`,
          morningPickup: `06:47 AM`,
          eveningDropoff: `04:58 PM`,
        },
        {
          stopNumber: 8,
          name: `NANA KHEDA`,
          morningPickup: `06:50 AM`,
          eveningDropoff: `04:55 PM`,
        },
        {
          stopNumber: 9,
          name: `LAL GATE FOUR LAN (INDORE ROAD)`,
          morningPickup: `06:52 AM`,
          eveningDropoff: `04:53 PM`,
        },
        {
          stopNumber: 10,
          name: `D-MART`,
          morningPickup: `06:55 AM`,
          eveningDropoff: `04:50 PM`,
        },
        {
          stopNumber: 11,
          name: `TRIVENI SANGAM`,
          morningPickup: `06:56 AM`,
          eveningDropoff: `04:49 PM`,
        },
        {
          stopNumber: 12,
          name: `SANVER BYPASS`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 13,
          name: `ALWASA`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 14,
          name: `ARVINDO HOSPITAL (INDORE)`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 15,
          name: `LAV KUSH SQR.`,
          morningPickup: `07:57 AM`,
          eveningDropoff: `03:48 PM`,
        },
        {
          stopNumber: 16,
          name: `MR-10 SQR`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 17,
          name: `GAURI NAGAR`,
          morningPickup: `08:07 AM`,
          eveningDropoff: `03:38 PM`,
        },
        {
          stopNumber: 18,
          name: `SAMPAT HIL`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 19,
          name: `DEWGURADIYA PUL K PAHLE`,
          morningPickup: `08:37 AM`,
          eveningDropoff: `03:08 PM`,
        },
        {
          stopNumber: 20,
          name: `SILVER SPRING`,
          morningPickup: `08:38 AM`,
          eveningDropoff: `03:07 PM`,
        },
        {
          stopNumber: 21,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 21,
    },
    {
      id: 33,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      driverPhone: `+91 9826334120`,
      status: `On Time`,
      capacity: 42,
      origin: `MATMOR (HP PETROL PUMP)`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `MATMOR (HP PETROL PUMP)`,
          morningPickup: `06:25 AM`,
          eveningDropoff: `05:20 PM`,
        },
        {
          stopNumber: 2,
          name: `MOKHA PIPLIYA`,
          morningPickup: `06:30 AM`,
          eveningDropoff: `05:15 PM`,
        },
        {
          stopNumber: 3,
          name: `AMARPURA`,
          morningPickup: `06:32 AM`,
          eveningDropoff: `05:13 PM`,
        },
        {
          stopNumber: 4,
          name: `BAGALI`,
          morningPickup: `06:45 AM`,
          eveningDropoff: `05:00 PM`,
        },
        {
          stopNumber: 5,
          name: `HATPIPLIYA`,
          morningPickup: `07:00 AM`,
          eveningDropoff: `04:45 PM`,
        },
        {
          stopNumber: 6,
          name: `CHAPRA`,
          morningPickup: `07:10 AM`,
          eveningDropoff: `04:35 PM`,
        },
        {
          stopNumber: 7,
          name: `GURADIYA FATA`,
          morningPickup: `07:11 AM`,
          eveningDropoff: `04:34 PM`,
        },
        {
          stopNumber: 8,
          name: `SHAMBAJI NAGAR`,
          morningPickup: `07:20 AM`,
          eveningDropoff: `04:25 PM`,
        },
        {
          stopNumber: 9,
          name: `KARNAWAD FATA`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 10,
          name: `RAVGARH`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 11,
          name: `AKBARPUR`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 12,
          name: `DOUBLE CHAUKI`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 13,
          name: `BAWLIYA`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 14,
          name: `KHUDAIL`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 15,
          name: `8MEAL`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 16,
          name: `7 MEAL`,
          morningPickup: `07:58 AM`,
          eveningDropoff: `03:47 PM`,
        },
        {
          stopNumber: 17,
          name: `DUDHIYA`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 18,
          name: `DEVGURADIYA`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 19,
          name: `NEMAWAR BYPASS`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 20,
          name: `PATTHAR MOHALLA PUL`,
          morningPickup: `08:13 AM`,
          eveningDropoff: `03:32 PM`,
        },
        {
          stopNumber: 21,
          name: `SILWAR SPRING (D-MART K SAMNE)`,
          morningPickup: `08:15 AM`,
          eveningDropoff: `03:30 PM`,
        },
        {
          stopNumber: 22,
          name: `TEJA JI NAGAR (PUL K NEECHE)`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 23,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 23,
    },
    {
      id: 35,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      driverPhone: `+91 9826354120`,
      status: `On Time`,
      capacity: 42,
      origin: `SHYAM GARDEN`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `SHYAM GARDEN`,
          morningPickup: `07:15 AM`,
          eveningDropoff: `04:30 PM`,
        },
        {
          stopNumber: 2,
          name: `BEEMA SOR`,
          morningPickup: `07:20 AM`,
          eveningDropoff: `04:25 PM`,
        },
        {
          stopNumber: 3,
          name: `RAMDEW SQR. (SENDHAV KI DUKAN)`,
          morningPickup: `07:25 AM`,
          eveningDropoff: `04:20 PM`,
        },
        {
          stopNumber: 4,
          name: `MUKHARJI NAGAR SQR.`,
          morningPickup: `07:26 AM`,
          eveningDropoff: `04:19 PM`,
        },
        {
          stopNumber: 5,
          name: `PAYNIOR SCHOOL (NARMADA SCHOOL)`,
          morningPickup: `07:27 AM`,
          eveningDropoff: `04:18 PM`,
        },
        {
          stopNumber: 6,
          name: `KARMDEEP SQR. (NEW BRIDGE)`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 7,
          name: `CIVIL LINE POWER HOUSE`,
          morningPickup: `07:35 AM`,
          eveningDropoff: `04:10 PM`,
        },
        {
          stopNumber: 8,
          name: `VAN MANDAL`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 9,
          name: `RAM NAGAR`,
          morningPickup: `07:45 AM`,
          eveningDropoff: `04:00 PM`,
        },
        {
          stopNumber: 10,
          name: `KELA DEVI MANDIR`,
          morningPickup: `07:46 AM`,
          eveningDropoff: `03:59 PM`,
        },
        {
          stopNumber: 11,
          name: `JAWAHAR NAGAR`,
          morningPickup: `07:47 AM`,
          eveningDropoff: `03:58 PM`,
        },
        {
          stopNumber: 12,
          name: `VIKAS NAGAR`,
          morningPickup: `07:48 AM`,
          eveningDropoff: `03:57 PM`,
        },
        {
          stopNumber: 13,
          name: `TATA SQR.`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 14,
          name: `AMONA SOR.`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 15,
          name: `RASOOLPUR`,
          morningPickup: `07:53 AM`,
          eveningDropoff: `03:52 PM`,
        },
        {
          stopNumber: 16,
          name: `KSHIPRA K PAHLE`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 17,
          name: `KSHIPRA K BAD`,
          morningPickup: `08:01 AM`,
          eveningDropoff: `03:44 PM`,
        },
        {
          stopNumber: 18,
          name: `DAKACHYA PULK NICHE`,
          morningPickup: `08:07 AM`,
          eveningDropoff: `03:38 PM`,
        },
        {
          stopNumber: 19,
          name: `DELHI PUBLIC SCHOOL`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 20,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 20,
    },
    {
      id: 36,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      driverPhone: `+91 9826364120`,
      status: `On Time`,
      capacity: 42,
      origin: `RAI ACADEMY SCHOOL`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `RAI ACADEMY SCHOOL`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 2,
          name: `GANESHBAG COLONY`,
          morningPickup: `07:52 AM`,
          eveningDropoff: `03:53 PM`,
        },
        {
          stopNumber: 3,
          name: `NEEL AKASH SCHOOL`,
          morningPickup: `07:54 AM`,
          eveningDropoff: `03:51 PM`,
        },
        {
          stopNumber: 4,
          name: `KACHRA PLANT`,
          morningPickup: `07:56 AM`,
          eveningDropoff: `03:49 PM`,
        },
        {
          stopNumber: 5,
          name: `KHADA GANPATI`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 6,
          name: `MAHESH GAURD`,
          morningPickup: `08:02 AM`,
          eveningDropoff: `03:43 PM`,
        },
        {
          stopNumber: 7,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 7,
    },
    {
      id: 37,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      driverPhone: `+91 9826374120`,
      status: `On Time`,
      capacity: 42,
      origin: `PRABHU TOL KANTA`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `PRABHU TOL KANTA`,
          morningPickup: `07:55 AM`,
          eveningDropoff: `03:50 PM`,
        },
        {
          stopNumber: 2,
          name: `PALDA ZIM`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 3,
          name: `PALDA NAKA`,
          morningPickup: `08:05 AM`,
          eveningDropoff: `03:40 PM`,
        },
        {
          stopNumber: 4,
          name: `PALDA SHANI MANDIR`,
          morningPickup: `08:06 AM`,
          eveningDropoff: `03:39 PM`,
        },
        {
          stopNumber: 5,
          name: `TEEN IMLI (PUL K NEECHE)`,
          morningPickup: `08:08 AM`,
          eveningDropoff: `03:37 PM`,
        },
        {
          stopNumber: 6,
          name: `CHIDAWAT PETROL PUMP`,
          morningPickup: `08:10 AM`,
          eveningDropoff: `03:35 PM`,
        },
        {
          stopNumber: 7,
          name: `PRAKASH NAGAR`,
          morningPickup: `08:12 AM`,
          eveningDropoff: `03:33 PM`,
        },
        {
          stopNumber: 8,
          name: `R K HOSPITAL`,
          morningPickup: `08:14 AM`,
          eveningDropoff: `03:31 PM`,
        },
        {
          stopNumber: 9,
          name: `AGRASEN SOR`,
          morningPickup: `08:18 AM`,
          eveningDropoff: `03:27 PM`,
        },
        {
          stopNumber: 10,
          name: `VIKRAM TAWAR`,
          morningPickup: `08:20 AM`,
          eveningDropoff: `03:25 PM`,
        },
        {
          stopNumber: 11,
          name: `SAPNA SANGEETA`,
          morningPickup: `08:22 AM`,
          eveningDropoff: `03:23 PM`,
        },
        {
          stopNumber: 12,
          name: `APPLE HOSPITAL`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 13,
          name: `BILAWALI TALAB`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 14,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 14,
    },
    {
      id: 38,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      driverPhone: `+91 9826384120`,
      status: `On Time`,
      capacity: 42,
      origin: `BEEMA SQR`,
      destination: `CDGI`,
      stops: [
        {
          stopNumber: 1,
          name: `BEEMA SQR`,
          morningPickup: `07:00 AM`,
          eveningDropoff: `04:45 PM`,
        },
        {
          stopNumber: 2,
          name: `GAJRA GEYAR`,
          morningPickup: `07:10 AM`,
          eveningDropoff: `04:35 PM`,
        },
        {
          stopNumber: 3,
          name: `KHIRCHI SOR`,
          morningPickup: `07:12 AM`,
          eveningDropoff: `04:33 PM`,
        },
        {
          stopNumber: 4,
          name: `BHOPAL SQR`,
          morningPickup: `07:20 AM`,
          eveningDropoff: `04:25 PM`,
        },
        {
          stopNumber: 5,
          name: `DEWAS BUS STAND (NATRAJ HOTEL)`,
          morningPickup: `07:30 AM`,
          eveningDropoff: `04:15 PM`,
        },
        {
          stopNumber: 6,
          name: `PUMP CHAURAHA`,
          morningPickup: `07:40 AM`,
          eveningDropoff: `04:05 PM`,
        },
        {
          stopNumber: 7,
          name: `SAYA JI GATE`,
          morningPickup: `07:50 AM`,
          eveningDropoff: `03:55 PM`,
        },
        {
          stopNumber: 8,
          name: `KELA MATA MANDIR`,
          morningPickup: `08:00 AM`,
          eveningDropoff: `03:45 PM`,
        },
        {
          stopNumber: 9,
          name: `DAKACHYA (PUL K NICHE)`,
          morningPickup: `08:25 AM`,
          eveningDropoff: `03:20 PM`,
        },
        {
          stopNumber: 10,
          name: `DELHI PUBLIC SCHOOL`,
          morningPickup: `08:35 AM`,
          eveningDropoff: `03:10 PM`,
        },
        {
          stopNumber: 11,
          name: `CDGI`,
          morningPickup: `08:45 AM`,
          eveningDropoff: `03:00 PM`,
        },
      ],
      totalStops: 11,
    },
  ],
  Ht = [
    {
      id: 1,
      number: `Bus #1`,
      driver: `MR. SUMIT`,
      phone: `+91 9826014120`,
      route: `Route 1`,
      origin: `PALIYA`,
      destination: `CDGI`,
      location: `KALANI NAGAR (MAIN ROAD)`,
      status: `On Time`,
      time: `07:25 AM`,
      capacity: 42,
      totalStops: 10,
      x: 200,
      y: 140,
    },
    {
      id: 2,
      number: `Bus #2`,
      driver: `MR. JAVED`,
      phone: `+91 9826024120`,
      route: `Route 2`,
      origin: `BANGANGA THANA`,
      destination: `CDGI`,
      location: `HIGH COURT (MONIKA GALAXY)`,
      status: `Delayed`,
      time: `07:35 AM`,
      capacity: 42,
      totalStops: 21,
      x: 235,
      y: 165,
    },
    {
      id: 3,
      number: `Bus #3`,
      driver: `MR. ASHU`,
      phone: `+91 9826034120`,
      route: `Route 3`,
      origin: `SATYASAI CHAURAHA`,
      destination: `CDGI`,
      location: `NYAY NAGAR CHAURAHA`,
      status: `On Time`,
      time: `07:40 AM`,
      capacity: 42,
      totalStops: 18,
      x: 270,
      y: 190,
    },
    {
      id: 4,
      number: `Bus #4`,
      driver: `NATTHU SINGH`,
      phone: `+91 9826044120`,
      route: `Route 4`,
      origin: `MHOW NAKA (KALA GHODA K PEECHE)`,
      destination: `CDGI`,
      location: `SETHI GATE MAIN ROAD`,
      status: `On Time`,
      time: `07:55 AM`,
      capacity: 42,
      totalStops: 11,
      x: 305,
      y: 215,
    },
    {
      id: 5,
      number: `Bus #5`,
      driver: `MR. MUNNALAL CHAUHAN`,
      phone: `+91 9826054120`,
      route: `Route 5`,
      origin: `CHHOTA BANGADA (R R CITY)`,
      destination: `CDGI`,
      location: `INDORE WAYER`,
      status: `On Time`,
      time: `07:30 AM`,
      capacity: 42,
      totalStops: 9,
      x: 340,
      y: 240,
    },
    {
      id: 6,
      number: `Bus #6`,
      driver: `MR. CHAND SANA`,
      phone: `+91 9826064120`,
      route: `Route 6`,
      origin: `PARDESHI PURA (TEMPO STAND)`,
      destination: `CDGI`,
      location: `DHOBI GHAT`,
      status: `On Time`,
      time: `08:00 AM`,
      capacity: 42,
      totalStops: 19,
      x: 375,
      y: 265,
    },
    {
      id: 7,
      number: `Bus #7`,
      driver: `MR. MADAN RAJORIYA`,
      phone: `+91 9826074120`,
      route: `Route 7`,
      origin: `TILLAUR KHURD`,
      destination: `CDGI`,
      location: `SANAWDIYA`,
      status: `In Maintenance`,
      time: `07:45 AM`,
      capacity: 42,
      totalStops: 12,
      x: 410,
      y: 290,
    },
    {
      id: 8,
      number: `Bus #8`,
      driver: `MR. RAHIMUDDIN QURESHI`,
      phone: `+91 9826084120`,
      route: `Route 8`,
      origin: `AMBA CHANDAN MAIN ROAD`,
      destination: `CDGI`,
      location: `MHOW BAKERY`,
      status: `On Time`,
      time: `07:35 AM`,
      capacity: 42,
      totalStops: 11,
      x: 445,
      y: 315,
    },
    {
      id: 9,
      number: `Bus #9`,
      driver: `MR. PINTU CHAUHAN`,
      phone: `+91 9826094120`,
      route: `Route 9`,
      origin: `RAU BYPASS SOR.`,
      destination: `CDGI`,
      location: `SHIV CITY MAIN GATE`,
      status: `On Time`,
      time: `08:00 AM`,
      capacity: 42,
      totalStops: 10,
      x: 480,
      y: 340,
    },
    {
      id: 10,
      number: `Bus #10`,
      driver: `MR. BABU`,
      phone: `+91 9826104120`,
      route: `Route 10`,
      origin: `YASH HOTEL (CHANDAN NAGAR THANA)`,
      destination: `CDGI`,
      location: `CAT SQR. (CITY BUS STSNADO`,
      status: `On Time`,
      time: `06:50 AM`,
      capacity: 42,
      totalStops: 19,
      x: 515,
      y: 145,
    },
    {
      id: 11,
      number: `Bus #11`,
      driver: `MR. RAM NIWAS`,
      phone: `+91 9826114120`,
      route: `Route 11`,
      origin: `MANGLIYA (STATE BANK)`,
      destination: `CDGI`,
      location: `SAKET SQR.`,
      status: `On Time`,
      time: `07:30 AM`,
      capacity: 42,
      totalStops: 17,
      x: 550,
      y: 170,
    },
    {
      id: 12,
      number: `Bus #12`,
      driver: `MR. AZHAR KHAN`,
      phone: `+91 9826124120`,
      route: `Route 12`,
      origin: `AGNIBAN PRESS`,
      destination: `CDGI`,
      location: `MUKERI PURA`,
      status: `On Time`,
      time: `07:45 AM`,
      capacity: 42,
      totalStops: 23,
      x: 585,
      y: 195,
    },
    {
      id: 13,
      number: `Bus #13`,
      driver: `MR. WASIM`,
      phone: `+91 9826134120`,
      route: `Route 13`,
      origin: `NARMADA SQR. (VIP PHASE-4RING ROAD)`,
      destination: `CDGI`,
      location: `VAISHALI NAGAR (MAIN GATE)`,
      status: `On Time`,
      time: `08:00 AM`,
      capacity: 42,
      totalStops: 15,
      x: 220,
      y: 220,
    },
    {
      id: 14,
      number: `Bus #14`,
      driver: `MR. RAJESH TARLE`,
      phone: `+91 9826144120`,
      route: `Route 14`,
      origin: `BHANWARKUA THANA (TITUS) BRTS`,
      destination: `CDGI`,
      location: `GITANJALI HOSTEL`,
      status: `On Time`,
      time: `08:20 AM`,
      capacity: 42,
      totalStops: 9,
      x: 255,
      y: 245,
    },
    {
      id: 16,
      number: `Bus #16`,
      driver: `MR. KALAM`,
      phone: `+91 9826164120`,
      route: `Route 16`,
      origin: `ASTHA CINEMA`,
      destination: `CDGI`,
      location: `NAV FACTORY`,
      status: `On Time`,
      time: `07:50 AM`,
      capacity: 42,
      totalStops: 11,
      x: 290,
      y: 270,
    },
    {
      id: 17,
      number: `Bus #17`,
      driver: `MR.CHAND MAMU`,
      phone: `+91 9826174120`,
      route: `Route 17`,
      origin: `NURANI NAGAR`,
      destination: `CDGI`,
      location: `NAI DUNIYA`,
      status: `On Time`,
      time: `07:55 AM`,
      capacity: 42,
      totalStops: 17,
      x: 325,
      y: 295,
    },
    {
      id: 18,
      number: `Bus #18`,
      driver: `MR. JAGDEESH PAWAR`,
      phone: `+91 9826184120`,
      route: `Route 18`,
      origin: `LUCKY NAKERY`,
      destination: `CDGI`,
      location: `USHA NAGAR`,
      status: `On Time`,
      time: `07:55 AM`,
      capacity: 42,
      totalStops: 19,
      x: 360,
      y: 320,
    },
    {
      id: 19,
      number: `Bus #19`,
      driver: `MR. NAHSIR`,
      phone: `+91 9826194120`,
      route: `Route 19`,
      origin: `STAR SQR.`,
      destination: `CDGI`,
      location: `BARFANI DHAM (RING ROAD)`,
      status: `On Time`,
      time: `07:35 AM`,
      capacity: 42,
      totalStops: 17,
      x: 395,
      y: 345,
    },
    {
      id: 20,
      number: `Bus #20`,
      driver: `MR. SHIVA`,
      phone: `+91 9826204120`,
      route: `Route 20`,
      origin: `OM SHANTI OM`,
      destination: `CDGI`,
      location: `HOUSING SQR. (MAIN ROAD)`,
      status: `On Time`,
      time: `07:20 AM`,
      capacity: 42,
      totalStops: 8,
      x: 430,
      y: 150,
    },
    {
      id: 21,
      number: `Bus #21`,
      driver: `MR. GAURI SHANKAR`,
      phone: `+91 9826214120`,
      route: `Route 21`,
      origin: `SANAWAD BUS STAND`,
      destination: `CDGI`,
      location: `BARWAH (LAL PUMP)`,
      status: `On Time`,
      time: `06:50 AM`,
      capacity: 42,
      totalStops: 14,
      x: 465,
      y: 175,
    },
    {
      id: 27,
      number: `Bus #27`,
      driver: `MR. YUNUS`,
      phone: `+91 9826274120`,
      route: `Route 27`,
      origin: `GIRIRAJ`,
      destination: `CDGI`,
      location: `RELIENCE PETROL PUMP MANDI`,
      status: `On Time`,
      time: `07:20 AM`,
      capacity: 42,
      totalStops: 9,
      x: 500,
      y: 200,
    },
    {
      id: 30,
      number: `Bus #30`,
      driver: `MR. RAM SINGH`,
      phone: `+91 9826304120`,
      route: `Route 30`,
      origin: `PATIDAR HOSPITAL DHAR`,
      destination: `CDGI`,
      location: `BETMA`,
      status: `On Time`,
      time: `06:30 AM`,
      capacity: 42,
      totalStops: 11,
      x: 535,
      y: 225,
    },
    {
      id: 31,
      number: `Bus #31`,
      driver: `MR. BALIRAM`,
      phone: `+91 9826314120`,
      route: `Route 31`,
      origin: `BUS STAND DHAMNOD`,
      destination: `CDGI`,
      location: `GAWALI PLASIYA`,
      status: `On Time`,
      time: `06:20 AM`,
      capacity: 42,
      totalStops: 13,
      x: 570,
      y: 250,
    },
    {
      id: 32,
      number: `Bus #32`,
      driver: `MR. SHABBIR`,
      phone: `+91 9826324120`,
      route: `Route 32`,
      origin: `MAKSHI ROAD (DALDA SQR.)`,
      destination: `CDGI`,
      location: `TRIVENI SANGAM`,
      status: `On Time`,
      time: `06:30 AM`,
      capacity: 42,
      totalStops: 21,
      x: 205,
      y: 275,
    },
    {
      id: 33,
      number: `Bus #33`,
      driver: `MR SAMRATH SINGH`,
      phone: `+91 9826334120`,
      route: `Route 33`,
      origin: `MATMOR (HP PETROL PUMP)`,
      destination: `CDGI`,
      location: `DOUBLE CHAUKI`,
      status: `On Time`,
      time: `06:25 AM`,
      capacity: 42,
      totalStops: 23,
      x: 240,
      y: 300,
    },
    {
      id: 35,
      number: `Bus #35`,
      driver: `MR. ZALIL KHAN`,
      phone: `+91 9826354120`,
      route: `Route 35`,
      origin: `SHYAM GARDEN`,
      destination: `CDGI`,
      location: `JAWAHAR NAGAR`,
      status: `On Time`,
      time: `07:15 AM`,
      capacity: 42,
      totalStops: 20,
      x: 275,
      y: 325,
    },
    {
      id: 36,
      number: `Bus #36`,
      driver: `MR. SHUBHAM`,
      phone: `+91 9826364120`,
      route: `Route 36`,
      origin: `RAI ACADEMY SCHOOL`,
      destination: `CDGI`,
      location: `KACHRA PLANT`,
      status: `On Time`,
      time: `07:50 AM`,
      capacity: 42,
      totalStops: 7,
      x: 310,
      y: 350,
    },
    {
      id: 37,
      number: `Bus #37`,
      driver: `MR. IMRAM`,
      phone: `+91 9826374120`,
      route: `Route 37`,
      origin: `PRABHU TOL KANTA`,
      destination: `CDGI`,
      location: `R K HOSPITAL`,
      status: `On Time`,
      time: `07:55 AM`,
      capacity: 42,
      totalStops: 14,
      x: 345,
      y: 155,
    },
    {
      id: 38,
      number: `Bus #38`,
      driver: `MR. IRFAN SHAIKH`,
      phone: `+91 9826384120`,
      route: `Route 38`,
      origin: `BEEMA SQR`,
      destination: `CDGI`,
      location: `PUMP CHAURAHA`,
      status: `On Time`,
      time: `07:00 AM`,
      capacity: 42,
      totalStops: 11,
      x: 380,
      y: 180,
    },
  ],
  Ut = [
    {
      id: 1,
      stopName: `PALIYA`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 2,
      stopName: `HATOD`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:32 AM`,
      eveningDropoff: `04:13 PM`,
    },
    {
      id: 3,
      stopName: `GANDHI NAGAR`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 4,
      stopName: `AERODRUM THANA (CITY BUS STOP)`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 5,
      stopName: `VIDHYA DHAM TEMPLE (MAIN ROAD)`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:51 AM`,
      eveningDropoff: `03:54 PM`,
    },
    {
      id: 6,
      stopName: `KALANI NAGAR (MAIN ROAD)`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 7,
      stopName: `SHIKSHAK NAGAR`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:54 AM`,
      eveningDropoff: `03:51 PM`,
    },
    {
      id: 8,
      stopName: `HOSPITAL`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `07:56 AM`,
      eveningDropoff: `03:49 PM`,
    },
    {
      id: 9,
      stopName: `RAMCHANDRA NAGAR (PETROL PUMP) BHATIYA`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 10,
      stopName: `CDGI`,
      routeNumber: 1,
      routeName: `Route 1`,
      busNumber: `Bus #1`,
      driverName: `MR. SUMIT`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 11,
      stopName: `BANGANGA THANA`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 12,
      stopName: `UJJAIN NAKA`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:38 AM`,
      eveningDropoff: `04:07 PM`,
    },
    {
      id: 13,
      stopName: `MARIMATA SQR`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 14,
      stopName: `POLOGROUND`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:41 AM`,
      eveningDropoff: `04:04 PM`,
    },
    {
      id: 15,
      stopName: `NARAYAN BAUG`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:44 AM`,
      eveningDropoff: `04:01 PM`,
    },
    {
      id: 16,
      stopName: `SADAR BAZAR`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 17,
      stopName: `KRISHANPURA THANA`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 18,
      stopName: `KOTHARI MARKET`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 19,
      stopName: `REGAL SQUARE`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:54 AM`,
      eveningDropoff: `03:51 PM`,
    },
    {
      id: 20,
      stopName: `56 DUKAN (56MARKET)`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 21,
      stopName: `HIGH COURT (MONIKA GALAXY)`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 22,
      stopName: `TREASUR ILAND (T I)`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 23,
      stopName: `INDREAPRASTH TOWER`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 24,
      stopName: `PLASIA SQUARE (PATWA PETROL PUMP)`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 25,
      stopName: `SHEIKH HATIM`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 26,
      stopName: `GEETA BHAWAN TEMPLE`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 27,
      stopName: `GEETA BHAWAN SQUARE BRTS`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 28,
      stopName: `ST. PAUL (HANUMAN MANDIR)`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 29,
      stopName: `AJAD NAGAR JAIL`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 30,
      stopName: `MUSAKHEDI SQR`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 31,
      stopName: `CDGI`,
      routeNumber: 2,
      routeName: `Route 2`,
      busNumber: `Bus #2`,
      driverName: `MR. JAVED`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 32,
      stopName: `SATYASAI CHAURAHA`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 33,
      stopName: `SALIMAR TOWNSHIP`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:41 AM`,
      eveningDropoff: `04:04 PM`,
    },
    {
      id: 34,
      stopName: `MAHINDRA SHOWROOM`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:42 AM`,
      eveningDropoff: `04:03 PM`,
    },
    {
      id: 35,
      stopName: `SCHWME NO. 114`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:43 AM`,
      eveningDropoff: `04:02 PM`,
    },
    {
      id: 36,
      stopName: `SCHEME NO. 78`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 37,
      stopName: `SANGEET KLA ACADEMY 78`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:46 AM`,
      eveningDropoff: `03:59 PM`,
    },
    {
      id: 38,
      stopName: `NARMADA COLONY SQR`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:47 AM`,
      eveningDropoff: `03:58 PM`,
    },
    {
      id: 39,
      stopName: `PRESTIGE COLLEGE`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:48 AM`,
      eveningDropoff: `03:57 PM`,
    },
    {
      id: 40,
      stopName: `LIFE CARE HOSPITAL`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:49 AM`,
      eveningDropoff: `03:56 PM`,
    },
    {
      id: 41,
      stopName: `NYAY NAGAR CHAURAHA`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 42,
      stopName: `MR-10 CHAURAHA`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 43,
      stopName: `HEERA NAGAR CHAURAHA`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 44,
      stopName: `BAPAT CHAURAHA`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 45,
      stopName: `FOURTUNE LANDMARK`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 46,
      stopName: `MEGHDOOT GARDEN`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 47,
      stopName: `KRISHANA DAIRY`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:03 AM`,
      eveningDropoff: `03:42 PM`,
    },
    {
      id: 48,
      stopName: `VIJAY NAGAR`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 49,
      stopName: `CDGI`,
      routeNumber: 3,
      routeName: `Route 3`,
      busNumber: `Bus #3`,
      driverName: `MR. ASHU`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 50,
      stopName: `MHOW NAKA (KALA GHODA K PEECHE)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 51,
      stopName: `DRAVID NAGAR`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 52,
      stopName: `RANJEET HANUMAN TEMPLE`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 53,
      stopName: `SHANKAR KIRANA (GUMASTA NAGAR)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 54,
      stopName: `SHIVA TEMPLE (GUMASTA NAGAR)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 55,
      stopName: `SETHI GATE MAIN ROAD`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:09 AM`,
      eveningDropoff: `03:36 PM`,
    },
    {
      id: 56,
      stopName: `DOMINOS PIZZA SHOP`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 57,
      stopName: `LAKSHAMAN SINGH GAUR HATE (RING ROAD)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 58,
      stopName: `SUDAMA NAGAR (60 FIT)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 59,
      stopName: `MAHARASHTRA BANK (OPP.SURABHI SWEET)`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:16 AM`,
      eveningDropoff: `03:29 PM`,
    },
    {
      id: 60,
      stopName: `CDGI`,
      routeNumber: 4,
      routeName: `Route 4`,
      busNumber: `Bus #4`,
      driverName: `NATTHU SINGH`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 61,
      stopName: `CHHOTA BANGADA (R R CITY)`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 62,
      stopName: `VIDHYA PAILESH`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:33 AM`,
      eveningDropoff: `04:12 PM`,
    },
    {
      id: 63,
      stopName: `YADAV DHARMSHALA`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 64,
      stopName: `RUKMANI COLONY`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 65,
      stopName: `INDORE WAYER`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 66,
      stopName: `51 NO. MAJDOOR CHAUK`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 67,
      stopName: `KHADA GANPATI`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 68,
      stopName: `GURUDWARA`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 69,
      stopName: `CDGI`,
      routeNumber: 5,
      routeName: `Route 5`,
      busNumber: `Bus #5`,
      driverName: `MR. MUNNALAL CHAUHAN`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 70,
      stopName: `PARDESHI PURA (TEMPO STAND)`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 71,
      stopName: `TEEN PULIYA`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 72,
      stopName: `NANDA NAGAR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 73,
      stopName: `PATNIPURA`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:03 AM`,
      eveningDropoff: `03:42 PM`,
    },
    {
      id: 74,
      stopName: `MALWA IL (SHANI MANDIR)`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 75,
      stopName: `MARUTI SHOWROOM`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 76,
      stopName: `RANI SATI GATE`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 77,
      stopName: `LENTURN SQR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:07 AM`,
      eveningDropoff: `03:38 PM`,
    },
    {
      id: 78,
      stopName: `JANJEERWALA SOR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 79,
      stopName: `DHOBI GHAT`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:09 AM`,
      eveningDropoff: `03:36 PM`,
    },
    {
      id: 80,
      stopName: `INDUSTRY HOUSE`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 81,
      stopName: `PALASIYA THANA`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:11 AM`,
      eveningDropoff: `03:34 PM`,
    },
    {
      id: 82,
      stopName: `NAVNEET TOWER`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 83,
      stopName: `ANAND BAZAR SQR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 84,
      stopName: `PUSHP NAGAR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 85,
      stopName: `SAKET NAGAR (PARSHWANATH PAN WALA)`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 86,
      stopName: `PIPLIY AHANA SOR`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 87,
      stopName: `APS SCHOOL`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:28 AM`,
      eveningDropoff: `03:17 PM`,
    },
    {
      id: 88,
      stopName: `CDGI`,
      routeNumber: 6,
      routeName: `Route 6`,
      busNumber: `Bus #6`,
      driverName: `MR. CHAND SANA`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 89,
      stopName: `TILLAUR KHURD`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 90,
      stopName: `TILLAUR BUJURG`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 91,
      stopName: `PIPALDA`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 92,
      stopName: `KAMPEL`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 93,
      stopName: `PIDWAYI (MAIN ROAD)`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:03 AM`,
      eveningDropoff: `03:42 PM`,
    },
    {
      id: 94,
      stopName: `JAMNIYA`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 95,
      stopName: `SANAWDIYA`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:18 AM`,
      eveningDropoff: `03:27 PM`,
    },
    {
      id: 96,
      stopName: `PATTHAR MOHALLA (PUL K NICHE)`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:28 AM`,
      eveningDropoff: `03:17 PM`,
    },
    {
      id: 97,
      stopName: `TEJA JI NAGAR (PUL K NICHE)`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:33 AM`,
      eveningDropoff: `03:12 PM`,
    },
    {
      id: 98,
      stopName: `ASHRAWAD FATA (MAIN ROAD)`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 99,
      stopName: `KAPAL GHATI`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:36 AM`,
      eveningDropoff: `03:09 PM`,
    },
    {
      id: 100,
      stopName: `CDGI`,
      routeNumber: 7,
      routeName: `Route 7`,
      busNumber: `Bus #7`,
      driverName: `MR. MADAN RAJORIYA`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 101,
      stopName: `AMBA CHANDAN MAIN ROAD`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 102,
      stopName: `KODARIYA GAON`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 103,
      stopName: `PRASHANTI HOSPITAL`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 104,
      stopName: `DREAM LAND TALKIES`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:48 AM`,
      eveningDropoff: `03:57 PM`,
    },
    {
      id: 105,
      stopName: `MHOW HARI GATE`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 106,
      stopName: `MHOW BAKERY`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 107,
      stopName: `KISHAN GANJ`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 108,
      stopName: `VETERNARY COLLEGE`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 109,
      stopName: `RAU BYPASS SQR.`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 110,
      stopName: `KAPALGHATI`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `08:42 AM`,
      eveningDropoff: `03:03 PM`,
    },
    {
      id: 111,
      stopName: `CDGI`,
      routeNumber: 8,
      routeName: `Route 8`,
      busNumber: `Bus #8`,
      driverName: `MR. RAHIMUDDIN QURESHI`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 112,
      stopName: `RAU BYPASS SOR.`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 113,
      stopName: `MAMA KA DHABA`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 114,
      stopName: `RAU BUS STAND`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 115,
      stopName: `RAU MUKTIDHAM`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 116,
      stopName: `SILICON CITY MAIN GATE`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:09 AM`,
      eveningDropoff: `03:36 PM`,
    },
    {
      id: 117,
      stopName: `SHIV CITY MAIN GATE`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:11 AM`,
      eveningDropoff: `03:34 PM`,
    },
    {
      id: 118,
      stopName: `SILICON CITY CLUB HOUSE`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 119,
      stopName: `SILICON CITY (PANI TANKI)`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:14 AM`,
      eveningDropoff: `03:31 PM`,
    },
    {
      id: 120,
      stopName: `SILICON CITY (DR. JOSHI CLINIC)`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 121,
      stopName: `CDGI`,
      routeNumber: 9,
      routeName: `Route 9`,
      busNumber: `Bus #9`,
      driverName: `MR. PINTU CHAUHAN`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 122,
      stopName: `YASH HOTEL (CHANDAN NAGAR THANA)`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `06:50 AM`,
      eveningDropoff: `04:55 PM`,
    },
    {
      id: 123,
      stopName: `SHRI JI VATIKA`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 124,
      stopName: `DASTUR GARDEN`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:53 AM`,
      eveningDropoff: `03:52 PM`,
    },
    {
      id: 125,
      stopName: `FUTI KOTHI (AGRASEN DHAM)`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:54 AM`,
      eveningDropoff: `03:51 PM`,
    },
    {
      id: 126,
      stopName: `SHANKAR ACHARYA`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:56 AM`,
      eveningDropoff: `03:49 PM`,
    },
    {
      id: 127,
      stopName: `MAA BHAGWATI DWAR`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 128,
      stopName: `HAWA BANGLOW`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 129,
      stopName: `VIDUR NAGAR`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 130,
      stopName: `HARIDWAR GAUSHALA`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 131,
      stopName: `CAT SQR. (CITY BUS STSNADO`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 132,
      stopName: `PARMANU NAGAR`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 133,
      stopName: `TREASURE FANTASY (MAIN GATE)`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:11 AM`,
      eveningDropoff: `03:34 PM`,
    },
    {
      id: 134,
      stopName: `DURGA NAGAR`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:18 AM`,
      eveningDropoff: `03:27 PM`,
    },
    {
      id: 135,
      stopName: `RAJENDRA NAGAR THANA`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:21 AM`,
      eveningDropoff: `03:24 PM`,
    },
    {
      id: 136,
      stopName: `BIJALPUR SQR.`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 137,
      stopName: `ARJUN NAGAR (RING ROAD)`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:24 AM`,
      eveningDropoff: `03:21 PM`,
    },
    {
      id: 138,
      stopName: `AMRAT HOTEL`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 139,
      stopName: `GURUDWARA (PIPLIYAPALA)`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:30 AM`,
      eveningDropoff: `03:15 PM`,
    },
    {
      id: 140,
      stopName: `CDGI`,
      routeNumber: 10,
      routeName: `Route 10`,
      busNumber: `Bus #10`,
      driverName: `MR. BABU`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 141,
      stopName: `MANGLIYA (STATE BANK)`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 142,
      stopName: `PANCHVATI`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 143,
      stopName: `DEWAS NAKA`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 144,
      stopName: `KALIKA MATA MANDIR (VIJAY NAGAR)`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 145,
      stopName: `RASOMA SQR.`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 146,
      stopName: `SWAGAT GARDEN`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 147,
      stopName: `DAINIK BHASKAR`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 148,
      stopName: `DNS HOSPITAL (LIG SQR)`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:03 AM`,
      eveningDropoff: `03:42 PM`,
    },
    {
      id: 149,
      stopName: `SAKET SQR.`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 150,
      stopName: `PATRAKAR SQR.`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 151,
      stopName: `SANVID NAGAR SABAJI MANDI SQR.`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 152,
      stopName: `SAKET TILAK SQR.`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 153,
      stopName: `NAKODA SWEETS (TELEPHONE COLONY)`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:18 AM`,
      eveningDropoff: `03:27 PM`,
    },
    {
      id: 154,
      stopName: `ADARSH SHISHU BIHAR SCHOOL`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 155,
      stopName: `POLICE LINE TIRAHA`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:23 AM`,
      eveningDropoff: `03:22 PM`,
    },
    {
      id: 156,
      stopName: `COLAMBIYA CONVENT SCHOOL (NEEL NAGAR)`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 157,
      stopName: `CDGI`,
      routeNumber: 11,
      routeName: `Route 11`,
      busNumber: `Bus #11`,
      driverName: `MR. RAM NIWAS`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 158,
      stopName: `AGNIBAN PRESS`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 159,
      stopName: `JAIL ROAD SQR.`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:46 AM`,
      eveningDropoff: `03:59 PM`,
    },
    {
      id: 160,
      stopName: `NAGAR NIGAM`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:47 AM`,
      eveningDropoff: `03:58 PM`,
    },
    {
      id: 161,
      stopName: `RAMBAG SQR.`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:48 AM`,
      eveningDropoff: `03:57 PM`,
    },
    {
      id: 162,
      stopName: `IMLI BAZAR`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:49 AM`,
      eveningDropoff: `03:56 PM`,
    },
    {
      id: 163,
      stopName: `JUNA RISALA`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 164,
      stopName: `ZINSI`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:51 AM`,
      eveningDropoff: `03:54 PM`,
    },
    {
      id: 165,
      stopName: `BADA GANPATI CHAURAHA`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:56 AM`,
      eveningDropoff: `03:49 PM`,
    },
    {
      id: 166,
      stopName: `ANTIM CHAURAHA`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 167,
      stopName: `RAJMOHALLA SQR. (RIKSA STAND)`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 168,
      stopName: `VAISHNAV SCHOOL (RAJMOHALLA PETROL PUMP)`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `07:59 AM`,
      eveningDropoff: `03:46 PM`,
    },
    {
      id: 169,
      stopName: `MUKERI PURA`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 170,
      stopName: `MALGANJ`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 171,
      stopName: `BOMBAY BAZAR`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 172,
      stopName: `GURUDWARA(BATA SHOW ROOM)`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 173,
      stopName: `SEFI HOTEL`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 174,
      stopName: `CHHOTI GWAL TOLI`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 175,
      stopName: `MADHUMILAN SQR.`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:11 AM`,
      eveningDropoff: `03:34 PM`,
    },
    {
      id: 176,
      stopName: `G.P.O`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:16 AM`,
      eveningDropoff: `03:29 PM`,
    },
    {
      id: 177,
      stopName: `NAVLAKHA (PETROL PUMP)`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 178,
      stopName: `BHAWARKUA (PANI KI TANKI)`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:23 AM`,
      eveningDropoff: `03:22 PM`,
    },
    {
      id: 179,
      stopName: `SAI BAUG`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:30 AM`,
      eveningDropoff: `03:15 PM`,
    },
    {
      id: 180,
      stopName: `CDGI`,
      routeNumber: 12,
      routeName: `Route 12`,
      busNumber: `Bus #12`,
      driverName: `MR. AZHAR KHAN`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 181,
      stopName: `NARMADA SQR. (VIP PHASE-4RING ROAD)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 182,
      stopName: `RETI MANDI`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 183,
      stopName: `BIDLA MANDIR(MAIN GATE)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 184,
      stopName: `RAJENDRA NAGAR (BUS STAND)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 185,
      stopName: `RAJENDRA NAGAR (TIRAHA)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 186,
      stopName: `DADHICHI SQR.`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 187,
      stopName: `NAVNEET GARDEN(ANNAPURNA ROAD)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 188,
      stopName: `VAISHALI NAGAR (MAIN GATE)`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 189,
      stopName: `VINAY NAGAR`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 190,
      stopName: `CHOITHRAM BRIDGE`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 191,
      stopName: `CHOITHRAM MANDI MAIN GATE`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:24 AM`,
      eveningDropoff: `03:21 PM`,
    },
    {
      id: 192,
      stopName: `KHANDWA NAKA`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:30 AM`,
      eveningDropoff: `03:15 PM`,
    },
    {
      id: 193,
      stopName: `LIMBODI`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:32 AM`,
      eveningDropoff: `03:13 PM`,
    },
    {
      id: 194,
      stopName: `NEW RANI BAUG`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:33 AM`,
      eveningDropoff: `03:12 PM`,
    },
    {
      id: 195,
      stopName: `CDGI`,
      routeNumber: 13,
      routeName: `Route 13`,
      busNumber: `Bus #13`,
      driverName: `MR. WASIM`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 196,
      stopName: `BHANWARKUA THANA (TITUS) BRTS`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 197,
      stopName: `MEDI SQR. BRTS`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:21 AM`,
      eveningDropoff: `03:24 PM`,
    },
    {
      id: 198,
      stopName: `BHOLARAM USTAD GATE (AB ROAD)`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 199,
      stopName: `RAJIV GANDHI SQR.`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:23 AM`,
      eveningDropoff: `03:22 PM`,
    },
    {
      id: 200,
      stopName: `GITANJALI HOSTEL`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:24 AM`,
      eveningDropoff: `03:21 PM`,
    },
    {
      id: 201,
      stopName: `DINDAYAL GARDEN (PAANI KI TANKI)`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 202,
      stopName: `MINAKSHI GIRLS HOSTEL`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:26 AM`,
      eveningDropoff: `03:19 PM`,
    },
    {
      id: 203,
      stopName: `TEJA JI NAGAR (PUL K NICHE)`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 204,
      stopName: `CDGI`,
      routeNumber: 14,
      routeName: `Route 14`,
      busNumber: `Bus #14`,
      driverName: `MR. RAJESH TARLE`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 205,
      stopName: `ASTHA CINEMA`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 206,
      stopName: `MIG THANA ATAL DWAR`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `07:54 AM`,
      eveningDropoff: `03:51 PM`,
    },
    {
      id: 207,
      stopName: `LIG SQR. CHL APPOLO`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 208,
      stopName: `BANGALI SQR.`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 209,
      stopName: `SABJI MANDI`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 210,
      stopName: `NAV FACTORY`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 211,
      stopName: `NEMAWAR ROAD BYPASS`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 212,
      stopName: `BY PASS`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 213,
      stopName: `HOTEL RESI DENT PARK`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 214,
      stopName: `SILVAR SPRING BY PASS`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 215,
      stopName: `CDGI`,
      routeNumber: 16,
      routeName: `Route 16`,
      busNumber: `Bus #16`,
      driverName: `MR. KALAM`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 216,
      stopName: `NURANI NAGAR`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 217,
      stopName: `SIRPUR`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 218,
      stopName: `CHANDAN NAGAR (CHAUKI)`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 219,
      stopName: `GANGA NAGAR`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 220,
      stopName: `D-MART (ZILA HOSPITAL)`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:07 AM`,
      eveningDropoff: `03:38 PM`,
    },
    {
      id: 221,
      stopName: `GANGWAL BUS STAND`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 222,
      stopName: `MOGLINE (SARAFA SCHOOL)`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:14 AM`,
      eveningDropoff: `03:31 PM`,
    },
    {
      id: 223,
      stopName: `MAHOW NAKA`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:16 AM`,
      eveningDropoff: `03:29 PM`,
    },
    {
      id: 224,
      stopName: `NAI DUNIYA`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:18 AM`,
      eveningDropoff: `03:27 PM`,
    },
    {
      id: 225,
      stopName: `R.T. O.`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:19 AM`,
      eveningDropoff: `03:26 PM`,
    },
    {
      id: 226,
      stopName: `RAJMAHAL COLONY`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 227,
      stopName: `G-COMPLEX`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:21 AM`,
      eveningDropoff: `03:24 PM`,
    },
    {
      id: 228,
      stopName: `MANIK BAGH BRIDGE`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 229,
      stopName: `STATE BANK LEARNING CENTER`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:23 AM`,
      eveningDropoff: `03:22 PM`,
    },
    {
      id: 230,
      stopName: `GURUDWARA (RING ROAD)`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 231,
      stopName: `PRATIKSHA DHABA`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:26 AM`,
      eveningDropoff: `03:19 PM`,
    },
    {
      id: 232,
      stopName: `CDGI`,
      routeNumber: 17,
      routeName: `Route 17`,
      busNumber: `Bus #17`,
      driverName: `MR.CHAND MAMU`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 233,
      stopName: `LUCKY NAKERY`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 234,
      stopName: `SHRINATH JWELERS`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `07:56 AM`,
      eveningDropoff: `03:49 PM`,
    },
    {
      id: 235,
      stopName: `JAROLIYA MARKET`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 236,
      stopName: `GOPUR POLICE CHAUKI`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `07:59 AM`,
      eveningDropoff: `03:46 PM`,
    },
    {
      id: 237,
      stopName: `NARMADA NAGAR(HANUMAN MANDIR)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 238,
      stopName: `MISHRA NAGAR`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 239,
      stopName: `POOJA HOSPITAL`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:03 AM`,
      eveningDropoff: `03:42 PM`,
    },
    {
      id: 240,
      stopName: `ANNAPURNA TEMPLE`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 241,
      stopName: `BANK COLONY`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 242,
      stopName: `USHA NAGAR`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 243,
      stopName: `LALBAG PAILESH (MAIN GATE)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 244,
      stopName: `JAIRAMPUR COLONY`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:09 AM`,
      eveningDropoff: `03:36 PM`,
    },
    {
      id: 245,
      stopName: `COLLECTOR SQR (CITY BUS STOP)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 246,
      stopName: `JABRAN COLONY`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 247,
      stopName: `NIRMAL LAUNDRY`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:14 AM`,
      eveningDropoff: `03:31 PM`,
    },
    {
      id: 248,
      stopName: `TOWER SQR.(TIMES SQR BLDNG)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 249,
      stopName: `APPLE HOSPITAL (NAFISH BAIKARY)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:16 AM`,
      eveningDropoff: `03:29 PM`,
    },
    {
      id: 250,
      stopName: `BHANWARKUA(PANI KI TANKI)`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:17 AM`,
      eveningDropoff: `03:28 PM`,
    },
    {
      id: 251,
      stopName: `CDGI`,
      routeNumber: 18,
      routeName: `Route 18`,
      busNumber: `Bus #18`,
      driverName: `MR. JAGDEESH PAWAR`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 252,
      stopName: `STAR SQR.`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 253,
      stopName: `SAMAR PARK`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:36 AM`,
      eveningDropoff: `04:09 PM`,
    },
    {
      id: 254,
      stopName: `TULSI NAGAR`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:37 AM`,
      eveningDropoff: `04:08 PM`,
    },
    {
      id: 255,
      stopName: `BALAJI HIGHTS`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:42 AM`,
      eveningDropoff: `04:03 PM`,
    },
    {
      id: 256,
      stopName: `MAHALAKSHMI NAGAR GATE`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 257,
      stopName: `BOMBAY HOSPITAL`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:47 AM`,
      eveningDropoff: `03:58 PM`,
    },
    {
      id: 258,
      stopName: `MALVIYA PETROL PUMP`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:48 AM`,
      eveningDropoff: `03:57 PM`,
    },
    {
      id: 259,
      stopName: `VELOCITY TALKIES`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:49 AM`,
      eveningDropoff: `03:56 PM`,
    },
    {
      id: 260,
      stopName: `BARFANI DHAM (RING ROAD)`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 261,
      stopName: `KHAJRANA SQR.`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:53 AM`,
      eveningDropoff: `03:52 PM`,
    },
    {
      id: 262,
      stopName: `MAYUR HOSPITAL (RING ROAD)`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 263,
      stopName: `HANUMAN TEMPLE (RING ROAD)`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 264,
      stopName: `PIPALYAHANA (PAPA BAKERY)`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 265,
      stopName: `PINK CITY (RING ROAD)`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `08:04 AM`,
      eveningDropoff: `03:41 PM`,
    },
    {
      id: 266,
      stopName: `MUSHAKHEDI SQR.`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 267,
      stopName: `CITY BUS STOP PANI KI TANKI`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 268,
      stopName: `CDGI`,
      routeNumber: 19,
      routeName: `Route 19`,
      busNumber: `Bus #19`,
      driverName: `MR. NAHSIR`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 269,
      stopName: `OM SHANTI OM`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:20 AM`,
      eveningDropoff: `04:25 PM`,
    },
    {
      id: 270,
      stopName: `PITHAMPUR (IECHER SQR.)`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 271,
      stopName: `PITHAMPUR BUS STAND`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:42 AM`,
      eveningDropoff: `04:03 PM`,
    },
    {
      id: 272,
      stopName: `CHHATRACHHAYA (MAIN ROAD)`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:43 AM`,
      eveningDropoff: `04:02 PM`,
    },
    {
      id: 273,
      stopName: `HOUSING SQR. (MAIN ROAD)`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:44 AM`,
      eveningDropoff: `04:01 PM`,
    },
    {
      id: 274,
      stopName: `CHAUPATI SQR. (MAIN ROAD)`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 275,
      stopName: `RAU BYPASS`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 276,
      stopName: `CDGI`,
      routeNumber: 20,
      routeName: `Route 20`,
      busNumber: `Bus #20`,
      driverName: `MR. SHIVA`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 277,
      stopName: `SANAWAD BUS STAND`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `06:50 AM`,
      eveningDropoff: `04:55 PM`,
    },
    {
      id: 278,
      stopName: `MORTAKA SQR. (OMKARESHWAR ROAD)`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `06:52 AM`,
      eveningDropoff: `04:53 PM`,
    },
    {
      id: 279,
      stopName: `TRIKON SQR.`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `06:55 AM`,
      eveningDropoff: `04:50 PM`,
    },
    {
      id: 280,
      stopName: `POLITECHNIC COLLEGE`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `06:57 AM`,
      eveningDropoff: `04:48 PM`,
    },
    {
      id: 281,
      stopName: `BARWAH MAIN ROAD (SATKAR DHABA)`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:10 AM`,
      eveningDropoff: `04:35 PM`,
    },
    {
      id: 282,
      stopName: `DASHHARA MAIDAN BARWAH`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:12 AM`,
      eveningDropoff: `04:33 PM`,
    },
    {
      id: 283,
      stopName: `PURNIMA HOSPITAL`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:13 AM`,
      eveningDropoff: `04:32 PM`,
    },
    {
      id: 284,
      stopName: `BARWAH (LAL PUMP)`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:15 AM`,
      eveningDropoff: `04:30 PM`,
    },
    {
      id: 285,
      stopName: `TARA NAGAR`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:17 AM`,
      eveningDropoff: `04:28 PM`,
    },
    {
      id: 286,
      stopName: `BALWADA FHATA`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 287,
      stopName: `CHORAL`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 288,
      stopName: `TALAI NAKA`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 289,
      stopName: `SIMROL BUS STAND`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `08:30 AM`,
      eveningDropoff: `03:15 PM`,
    },
    {
      id: 290,
      stopName: `CDGI`,
      routeNumber: 21,
      routeName: `Route 21`,
      busNumber: `Bus #21`,
      driverName: `MR. GAURI SHANKAR`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 291,
      stopName: `GIRIRAJ`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:20 AM`,
      eveningDropoff: `04:25 PM`,
    },
    {
      id: 292,
      stopName: `BNP GATE`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 293,
      stopName: `SHIVSHAKTI`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 294,
      stopName: `AWAS NAGAR`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 295,
      stopName: `RELIENCE PETROL PUMP MANDI`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 296,
      stopName: `DEWAS UJJAIN SOR.`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 297,
      stopName: `SAYA JI`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 298,
      stopName: `OMAX CITY`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 299,
      stopName: `CDGI`,
      routeNumber: 27,
      routeName: `Route 27`,
      busNumber: `Bus #27`,
      driverName: `MR. YUNUS`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 300,
      stopName: `PATIDAR HOSPITAL DHAR`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `06:30 AM`,
      eveningDropoff: `05:15 PM`,
    },
    {
      id: 301,
      stopName: `GHODA CHAUPATI`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `06:32 AM`,
      eveningDropoff: `05:13 PM`,
    },
    {
      id: 302,
      stopName: `TRIMURTI SOR`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `06:35 AM`,
      eveningDropoff: `05:10 PM`,
    },
    {
      id: 303,
      stopName: `LABAR`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `07:00 AM`,
      eveningDropoff: `04:45 PM`,
    },
    {
      id: 304,
      stopName: `GHATA BILLOD`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `07:05 AM`,
      eveningDropoff: `04:40 PM`,
    },
    {
      id: 305,
      stopName: `BETMA`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `07:15 AM`,
      eveningDropoff: `04:30 PM`,
    },
    {
      id: 306,
      stopName: `TALAWALI FOUR LAN`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 307,
      stopName: `RANGWASA`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 308,
      stopName: `RAU SQR`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 309,
      stopName: `TEJA JI NAGAR (PUL K NEECHE)`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `08:40 AM`,
      eveningDropoff: `03:05 PM`,
    },
    {
      id: 310,
      stopName: `CDGI`,
      routeNumber: 30,
      routeName: `Route 30`,
      busNumber: `Bus #30`,
      driverName: `MR. RAM SINGH`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 311,
      stopName: `BUS STAND DHAMNOD`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `06:20 AM`,
      eveningDropoff: `05:25 PM`,
    },
    {
      id: 312,
      stopName: `MAHESHWAR FHATA`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `06:22 AM`,
      eveningDropoff: `05:23 PM`,
    },
    {
      id: 313,
      stopName: `KAKADDA CHAUKI (BYPASS)`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `06:42 AM`,
      eveningDropoff: `05:03 PM`,
    },
    {
      id: 314,
      stopName: `MANPUR`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 315,
      stopName: `BICHAULI FATA`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 316,
      stopName: `JAMLI`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 317,
      stopName: `GAWALI PLASIYA`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 318,
      stopName: `HYDRABADI BASTI`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 319,
      stopName: `DHAR NAKA`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 320,
      stopName: `MHOW GAON`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 321,
      stopName: `SHANTI NAGAR MHOW`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 322,
      stopName: `TEJA JI NAGAR (PUL K NEECHE)`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `08:40 AM`,
      eveningDropoff: `03:05 PM`,
    },
    {
      id: 323,
      stopName: `CDGI`,
      routeNumber: 31,
      routeName: `Route 31`,
      busNumber: `Bus #31`,
      driverName: `MR. BALIRAM`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 324,
      stopName: `MAKSHI ROAD (DALDA SQR.)`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:30 AM`,
      eveningDropoff: `05:15 PM`,
    },
    {
      id: 325,
      stopName: `CHAMUNDA MAT SOR.`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:40 AM`,
      eveningDropoff: `05:05 PM`,
    },
    {
      id: 326,
      stopName: `TOWER SQR. FREEGANJ`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:42 AM`,
      eveningDropoff: `05:03 PM`,
    },
    {
      id: 327,
      stopName: `INDIRA GANDHI SQR. FREE GANJ`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:43 AM`,
      eveningDropoff: `05:02 PM`,
    },
    {
      id: 328,
      stopName: `TIN BATTI SOR.`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:45 AM`,
      eveningDropoff: `05:00 PM`,
    },
    {
      id: 329,
      stopName: `SINDHI COLONY (3-BATTI)`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:46 AM`,
      eveningDropoff: `04:59 PM`,
    },
    {
      id: 330,
      stopName: `DO TALAB SQR.`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:47 AM`,
      eveningDropoff: `04:58 PM`,
    },
    {
      id: 331,
      stopName: `NANA KHEDA`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:50 AM`,
      eveningDropoff: `04:55 PM`,
    },
    {
      id: 332,
      stopName: `LAL GATE FOUR LAN (INDORE ROAD)`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:52 AM`,
      eveningDropoff: `04:53 PM`,
    },
    {
      id: 333,
      stopName: `D-MART`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:55 AM`,
      eveningDropoff: `04:50 PM`,
    },
    {
      id: 334,
      stopName: `TRIVENI SANGAM`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `06:56 AM`,
      eveningDropoff: `04:49 PM`,
    },
    {
      id: 335,
      stopName: `SANVER BYPASS`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 336,
      stopName: `ALWASA`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 337,
      stopName: `ARVINDO HOSPITAL (INDORE)`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 338,
      stopName: `LAV KUSH SQR.`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `07:57 AM`,
      eveningDropoff: `03:48 PM`,
    },
    {
      id: 339,
      stopName: `MR-10 SQR`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 340,
      stopName: `GAURI NAGAR`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:07 AM`,
      eveningDropoff: `03:38 PM`,
    },
    {
      id: 341,
      stopName: `SAMPAT HIL`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 342,
      stopName: `DEWGURADIYA PUL K PAHLE`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:37 AM`,
      eveningDropoff: `03:08 PM`,
    },
    {
      id: 343,
      stopName: `SILVER SPRING`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:38 AM`,
      eveningDropoff: `03:07 PM`,
    },
    {
      id: 344,
      stopName: `CDGI`,
      routeNumber: 32,
      routeName: `Route 32`,
      busNumber: `Bus #32`,
      driverName: `MR. SHABBIR`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 345,
      stopName: `MATMOR (HP PETROL PUMP)`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `06:25 AM`,
      eveningDropoff: `05:20 PM`,
    },
    {
      id: 346,
      stopName: `MOKHA PIPLIYA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `06:30 AM`,
      eveningDropoff: `05:15 PM`,
    },
    {
      id: 347,
      stopName: `AMARPURA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `06:32 AM`,
      eveningDropoff: `05:13 PM`,
    },
    {
      id: 348,
      stopName: `BAGALI`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `06:45 AM`,
      eveningDropoff: `05:00 PM`,
    },
    {
      id: 349,
      stopName: `HATPIPLIYA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:00 AM`,
      eveningDropoff: `04:45 PM`,
    },
    {
      id: 350,
      stopName: `CHAPRA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:10 AM`,
      eveningDropoff: `04:35 PM`,
    },
    {
      id: 351,
      stopName: `GURADIYA FATA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:11 AM`,
      eveningDropoff: `04:34 PM`,
    },
    {
      id: 352,
      stopName: `SHAMBAJI NAGAR`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:20 AM`,
      eveningDropoff: `04:25 PM`,
    },
    {
      id: 353,
      stopName: `KARNAWAD FATA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 354,
      stopName: `RAVGARH`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 355,
      stopName: `AKBARPUR`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 356,
      stopName: `DOUBLE CHAUKI`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 357,
      stopName: `BAWLIYA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 358,
      stopName: `KHUDAIL`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 359,
      stopName: `8MEAL`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 360,
      stopName: `7 MEAL`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `07:58 AM`,
      eveningDropoff: `03:47 PM`,
    },
    {
      id: 361,
      stopName: `DUDHIYA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 362,
      stopName: `DEVGURADIYA`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 363,
      stopName: `NEMAWAR BYPASS`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 364,
      stopName: `PATTHAR MOHALLA PUL`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:13 AM`,
      eveningDropoff: `03:32 PM`,
    },
    {
      id: 365,
      stopName: `SILWAR SPRING (D-MART K SAMNE)`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:15 AM`,
      eveningDropoff: `03:30 PM`,
    },
    {
      id: 366,
      stopName: `TEJA JI NAGAR (PUL K NEECHE)`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 367,
      stopName: `CDGI`,
      routeNumber: 33,
      routeName: `Route 33`,
      busNumber: `Bus #33`,
      driverName: `MR SAMRATH SINGH`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 368,
      stopName: `SHYAM GARDEN`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:15 AM`,
      eveningDropoff: `04:30 PM`,
    },
    {
      id: 369,
      stopName: `BEEMA SOR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:20 AM`,
      eveningDropoff: `04:25 PM`,
    },
    {
      id: 370,
      stopName: `RAMDEW SQR. (SENDHAV KI DUKAN)`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:25 AM`,
      eveningDropoff: `04:20 PM`,
    },
    {
      id: 371,
      stopName: `MUKHARJI NAGAR SQR.`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:26 AM`,
      eveningDropoff: `04:19 PM`,
    },
    {
      id: 372,
      stopName: `PAYNIOR SCHOOL (NARMADA SCHOOL)`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:27 AM`,
      eveningDropoff: `04:18 PM`,
    },
    {
      id: 373,
      stopName: `KARMDEEP SQR. (NEW BRIDGE)`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 374,
      stopName: `CIVIL LINE POWER HOUSE`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:35 AM`,
      eveningDropoff: `04:10 PM`,
    },
    {
      id: 375,
      stopName: `VAN MANDAL`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 376,
      stopName: `RAM NAGAR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:45 AM`,
      eveningDropoff: `04:00 PM`,
    },
    {
      id: 377,
      stopName: `KELA DEVI MANDIR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:46 AM`,
      eveningDropoff: `03:59 PM`,
    },
    {
      id: 378,
      stopName: `JAWAHAR NAGAR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:47 AM`,
      eveningDropoff: `03:58 PM`,
    },
    {
      id: 379,
      stopName: `VIKAS NAGAR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:48 AM`,
      eveningDropoff: `03:57 PM`,
    },
    {
      id: 380,
      stopName: `TATA SQR.`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 381,
      stopName: `AMONA SOR.`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 382,
      stopName: `RASOOLPUR`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `07:53 AM`,
      eveningDropoff: `03:52 PM`,
    },
    {
      id: 383,
      stopName: `KSHIPRA K PAHLE`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 384,
      stopName: `KSHIPRA K BAD`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `08:01 AM`,
      eveningDropoff: `03:44 PM`,
    },
    {
      id: 385,
      stopName: `DAKACHYA PULK NICHE`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `08:07 AM`,
      eveningDropoff: `03:38 PM`,
    },
    {
      id: 386,
      stopName: `DELHI PUBLIC SCHOOL`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 387,
      stopName: `CDGI`,
      routeNumber: 35,
      routeName: `Route 35`,
      busNumber: `Bus #35`,
      driverName: `MR. ZALIL KHAN`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 388,
      stopName: `RAI ACADEMY SCHOOL`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 389,
      stopName: `GANESHBAG COLONY`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `07:52 AM`,
      eveningDropoff: `03:53 PM`,
    },
    {
      id: 390,
      stopName: `NEEL AKASH SCHOOL`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `07:54 AM`,
      eveningDropoff: `03:51 PM`,
    },
    {
      id: 391,
      stopName: `KACHRA PLANT`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `07:56 AM`,
      eveningDropoff: `03:49 PM`,
    },
    {
      id: 392,
      stopName: `KHADA GANPATI`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 393,
      stopName: `MAHESH GAURD`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `08:02 AM`,
      eveningDropoff: `03:43 PM`,
    },
    {
      id: 394,
      stopName: `CDGI`,
      routeNumber: 36,
      routeName: `Route 36`,
      busNumber: `Bus #36`,
      driverName: `MR. SHUBHAM`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 395,
      stopName: `PRABHU TOL KANTA`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `07:55 AM`,
      eveningDropoff: `03:50 PM`,
    },
    {
      id: 396,
      stopName: `PALDA ZIM`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 397,
      stopName: `PALDA NAKA`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:05 AM`,
      eveningDropoff: `03:40 PM`,
    },
    {
      id: 398,
      stopName: `PALDA SHANI MANDIR`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:06 AM`,
      eveningDropoff: `03:39 PM`,
    },
    {
      id: 399,
      stopName: `TEEN IMLI (PUL K NEECHE)`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:08 AM`,
      eveningDropoff: `03:37 PM`,
    },
    {
      id: 400,
      stopName: `CHIDAWAT PETROL PUMP`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:10 AM`,
      eveningDropoff: `03:35 PM`,
    },
    {
      id: 401,
      stopName: `PRAKASH NAGAR`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:12 AM`,
      eveningDropoff: `03:33 PM`,
    },
    {
      id: 402,
      stopName: `R K HOSPITAL`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:14 AM`,
      eveningDropoff: `03:31 PM`,
    },
    {
      id: 403,
      stopName: `AGRASEN SOR`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:18 AM`,
      eveningDropoff: `03:27 PM`,
    },
    {
      id: 404,
      stopName: `VIKRAM TAWAR`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:20 AM`,
      eveningDropoff: `03:25 PM`,
    },
    {
      id: 405,
      stopName: `SAPNA SANGEETA`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:22 AM`,
      eveningDropoff: `03:23 PM`,
    },
    {
      id: 406,
      stopName: `APPLE HOSPITAL`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 407,
      stopName: `BILAWALI TALAB`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 408,
      stopName: `CDGI`,
      routeNumber: 37,
      routeName: `Route 37`,
      busNumber: `Bus #37`,
      driverName: `MR. IMRAM`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
    {
      id: 409,
      stopName: `BEEMA SQR`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:00 AM`,
      eveningDropoff: `04:45 PM`,
    },
    {
      id: 410,
      stopName: `GAJRA GEYAR`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:10 AM`,
      eveningDropoff: `04:35 PM`,
    },
    {
      id: 411,
      stopName: `KHIRCHI SOR`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:12 AM`,
      eveningDropoff: `04:33 PM`,
    },
    {
      id: 412,
      stopName: `BHOPAL SQR`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:20 AM`,
      eveningDropoff: `04:25 PM`,
    },
    {
      id: 413,
      stopName: `DEWAS BUS STAND (NATRAJ HOTEL)`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:30 AM`,
      eveningDropoff: `04:15 PM`,
    },
    {
      id: 414,
      stopName: `PUMP CHAURAHA`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:40 AM`,
      eveningDropoff: `04:05 PM`,
    },
    {
      id: 415,
      stopName: `SAYA JI GATE`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `07:50 AM`,
      eveningDropoff: `03:55 PM`,
    },
    {
      id: 416,
      stopName: `KELA MATA MANDIR`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `08:00 AM`,
      eveningDropoff: `03:45 PM`,
    },
    {
      id: 417,
      stopName: `DAKACHYA (PUL K NICHE)`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `08:25 AM`,
      eveningDropoff: `03:20 PM`,
    },
    {
      id: 418,
      stopName: `DELHI PUBLIC SCHOOL`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `08:35 AM`,
      eveningDropoff: `03:10 PM`,
    },
    {
      id: 419,
      stopName: `CDGI`,
      routeNumber: 38,
      routeName: `Route 38`,
      busNumber: `Bus #38`,
      driverName: `MR. IRFAN SHAIKH`,
      morningPickup: `08:45 AM`,
      eveningDropoff: `03:00 PM`,
    },
  ],
  Wt = {
    totalBuses: 29,
    activeBuses: 27,
    maintenanceBuses: 1,
    totalRoutes: 29,
    totalStops: 386,
    registeredStudents: 2480,
  };
function Gt(e) {
  if (!e || !e.trim()) return [];
  let t = e.trim().toLowerCase(),
    n = t
      .replace(/palasia/g, `plasia`)
      .replace(/bhawarkua/g, `bhanwarkua`)
      .replace(/rajwada/g, `raj wada`);
  return Ut.filter((e) => {
    let r = String(e.stopName || ``).toLowerCase(),
      i = String(e.routeName || ``).toLowerCase(),
      a = String(e.busNumber || ``).toLowerCase(),
      o = String(e.driverName || ``).toLowerCase();
    return (
      r.includes(t) ||
      i.includes(t) ||
      a.includes(t) ||
      o.includes(t) ||
      r.includes(n) ||
      (t.includes(`palasia`) && r.includes(`plasia`)) ||
      (t.includes(`bhawar`) && r.includes(`bhanwar`))
    );
  });
}
var Kt = `modulepreload`,
  qt = function (e) {
    return `/` + e;
  },
  Jt = {},
  Yt = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Xt = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw ((e[t] = void 0), n);
      },
    );
    return ((e[t] = i), i);
  },
  P = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = qt(t, n);
            let r = s(t),
              i = Yt(r);
            return Xt(Jt, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              if ((i ? e.styles : e.all).has(r.href)) return;
              let t = document.createElement(`link`);
              if (
                ((t.rel = i ? `stylesheet` : Kt),
                i || (t.as = `script`),
                (t.crossOrigin = ``),
                (t.href = r.href),
                a && t.setAttribute(`nonce`, a),
                document.head.appendChild(t),
                i)
              )
                return new Promise((e, n) => {
                  (t.addEventListener(`load`, e),
                    t.addEventListener(`error`, () =>
                      n(Error(`Unable to preload CSS for ${r}`)),
                    ));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Zt = [
    `#005A50`,
    `#F26A21`,
    `#0284c7`,
    `#7c3aed`,
    `#db2777`,
    `#059669`,
    `#d97706`,
    `#dc2626`,
    `#0891b2`,
    `#4f46e5`,
    `#16a34a`,
    `#ea580c`,
    `#0369a1`,
    `#9333ea`,
    `#e11d48`,
  ];
function Qt({
  routeId: e = 1,
  onSelectStop: t = null,
  height: n = `460px`,
  showControls: r = !0,
}) {
  let i = (0, _.useRef)(null),
    a = (0, _.useRef)(null),
    o = (0, _.useRef)(null),
    s = (0, _.useRef)(null),
    l = (0, _.useRef)(null),
    u = (0, _.useRef)(null),
    d = (0, _.useRef)(null),
    [f, p] = (0, _.useState)(e),
    [m, h] = (0, _.useState)(`single`),
    [g, v] = (0, _.useState)(!0),
    [y, b] = (0, _.useState)(0.35),
    [x, S] = (0, _.useState)(!1),
    [C, w] = (0, _.useState)(``),
    [T, ee] = (0, _.useState)(!1),
    E = (0, _.useMemo)(() => N.find((e) => e.id === Number(f)) || N[0], [f]),
    te = (0, _.useMemo)(() => {
      if (!C || C.trim().length < 2) return [];
      let e = C.trim().toUpperCase();
      return Ut.filter(
        (t) =>
          t.stopName.toUpperCase().includes(e) ||
          t.routeName.toUpperCase().includes(e) ||
          t.busNumber.toUpperCase().includes(e),
      ).slice(0, 8);
    }, [C]);
  ((0, _.useEffect)(() => {
    let e = !0;
    async function t() {
      if (typeof window < `u` && i.current)
        try {
          let t = await P(
              () =>
                import(`./leaflet-src-BfEyPGcr.js`).then((e) =>
                  c(e.default, 1),
                ),
              [],
            ),
            n = t.default || t;
          if (((d.current = n), !e || !i.current)) return;
          if (!a.current) {
            let e = n.map(i.current, {
              center: Rt,
              zoom: 12,
              zoomControl: !1,
              attributionControl: !1,
            });
            (n
              .tileLayer(`https://tile.openstreetmap.org/{z}/{x}/{y}.png`, {
                maxZoom: 19,
              })
              .addTo(e),
              n.control.zoom({ position: `topright` }).addTo(e),
              (s.current = n.layerGroup().addTo(e)),
              (o.current = n.layerGroup().addTo(e)),
              (l.current = n.layerGroup().addTo(e)),
              (a.current = e),
              S(!0));
          }
        } catch (e) {
          console.error(`Leaflet load error:`, e);
        }
    }
    return (
      t(),
      () => {
        ((e = !1), (a.current &&= (a.current.remove(), null)));
      }
    );
  }, []),
    (0, _.useEffect)(() => {
      let e = a.current,
        n = d.current;
      if (!e || !n || !o.current || !s.current || !l.current) return;
      (o.current.clearLayers(),
        s.current.clearLayers(),
        l.current.clearLayers(),
        (u.current = null));
      let r = n.divIcon({
        className: `custom-leaflet-div-icon`,
        html: `
      <div class="leaflet-cdgi-campus-marker">
        <div class="marker-pulse"></div>
        <div class="marker-inner cdgi-hub">🎓</div>
        <div class="marker-callout">CDGI Main Gate</div>
      </div>
    `,
        iconSize: [42, 42],
        iconAnchor: [21, 21],
      });
      if (
        (n.marker(Rt, { icon: r, zIndexOffset: 2e3 }).addTo(o.current)
          .bindPopup(`
      <div class="leaflet-popup-card">
        <div class="popup-header" style="background:#005A50;color:#fff;">
          <strong>🎓 Chameli Devi Group of Institutions (CDGI)</strong>
        </div>
        <div class="popup-body">
          <p><strong>Location:</strong> Khandwa Road, Near Toll Naka, Indore</p>
          <p><strong>Fleet Hub:</strong> Central Terminal for all 29 Official Routes</p>
          <p><strong>Shift Arrival:</strong> 08:35 AM • <strong>Shift Departure:</strong> 04:30 PM</p>
        </div>
      </div>
    `),
        m === `all`)
      ) {
        let t = n.latLngBounds([]);
        (t.extend(Rt),
          N.forEach((e, r) => {
            let i = Zt[r % Zt.length],
              a = e.stops || [],
              c = [];
            if (
              (a.forEach((r, s) => {
                let l = Vt(r.name, s, a.length, e.id);
                if (
                  (c.push(l),
                  t.extend(l),
                  s === 0 || s === Math.floor(a.length / 2))
                ) {
                  let t = `
              <div class="leaflet-transit-stop-marker" style="background:${i};">
                <div class="stop-badge" style="background:#fff;color:${i};font-weight:700;">${r.stopNumber}</div>
              </div>
            `,
                    a = n.divIcon({
                      className: `custom-leaflet-div-icon`,
                      html: t,
                      iconSize: [22, 22],
                      iconAnchor: [11, 11],
                    });
                  n.marker(l, { icon: a }).addTo(o.current).bindPopup(`
              <div class="leaflet-popup-card">
                <div class="popup-header" style="background:${i};color:#fff;">
                  <strong>${e.routeName} • Stop #${r.stopNumber}</strong>
                </div>
                <div class="popup-body">
                  <p><strong>Stop Name:</strong> ${r.name}</p>
                  <p><strong>Bus:</strong> ${e.busNumber} • <strong>Driver:</strong> ${e.driverName}</p>
                  <p><strong>Morning Pickup:</strong> ${r.morningPickup} | <strong>Drop:</strong> ${r.eveningDropoff}</p>
                </div>
              </div>
            `);
                }
              }),
              c.length > 1)
            ) {
              n.polyline(c, {
                color: i,
                weight: 3.5,
                opacity: 0.75,
                lineCap: `round`,
                lineJoin: `round`,
              }).addTo(s.current);
              let t = c[Math.floor(c.length * 0.4)] || c[0],
                r = `
            <div class="leaflet-network-bus-pill" style="border-color:${i};">
              <span class="bus-tiny-dot" style="background:${i};"></span>
              <strong>${e.busNumber}</strong>
            </div>
          `,
                a = n.divIcon({
                  className: `custom-leaflet-div-icon`,
                  html: r,
                  iconSize: [64, 22],
                  iconAnchor: [32, 11],
                });
              n.marker(t, { icon: a }).addTo(l.current).bindPopup(`
            <div class="leaflet-popup-card">
              <div class="popup-header" style="background:${i};color:#fff;">
                <strong>🚌 ${e.busNumber} (${e.routeName})</strong>
              </div>
              <div class="popup-body">
                <p><strong>Origin:</strong> ${e.origin} ➔ CDGI Main Gate</p>
                <p><strong>Pilot:</strong> ${e.driverName} (${e.driverPhone})</p>
                <p><strong>Total Stops:</strong> ${e.stops.length} Managed Boarding Points</p>
              </div>
            </div>
          `);
            }
          }),
          t.isValid() && e.fitBounds(t, { padding: [30, 30] }));
        return;
      }
      let i = E.stops || [],
        c = [];
      if (
        (i.forEach((e, r) => {
          let a = Vt(e.name, r, i.length, E.id);
          if ((c.push(a), r === i.length - 1)) return;
          let s = `
        <div class="leaflet-transit-stop-marker">
          <div class="stop-badge">${e.stopNumber}</div>
        </div>
      `,
            l = n.divIcon({
              className: `custom-leaflet-div-icon`,
              html: s,
              iconSize: [26, 26],
              iconAnchor: [13, 13],
            }),
            u = n.marker(a, { icon: l }).addTo(o.current),
            d = `
        <div class="leaflet-popup-card">
          <div class="popup-header">
            <strong>Stop #${e.stopNumber}: ${e.name}</strong>
          </div>
          <div class="popup-body">
            <p><strong>Route:</strong> ${E.routeName} (${E.busNumber})</p>
            <p><strong>Driver:</strong> ${E.driverName} (${E.driverPhone})</p>
            <div class="popup-timings">
              <span>🌅 Morning Pickup: <b>${e.morningPickup}</b></span>
              <span>🌆 Evening Drop: <b>${e.eveningDropoff}</b></span>
            </div>
          </div>
        </div>
      `;
          (u.bindPopup(d), t && u.on(`click`, () => t(e)));
        }),
        c.length > 1)
      ) {
        let t = n
          .polyline(c, {
            color: `#005A50`,
            weight: 5.5,
            opacity: 0.9,
            lineCap: `round`,
            lineJoin: `round`,
          })
          .addTo(s.current);
        e.fitBounds(t.getBounds(), { padding: [40, 40] });
      }
    }, [f, m, x]),
    (0, _.useEffect)(() => {
      if (m !== `single`) return;
      let e = a.current,
        t = d.current;
      if (!e || !t || !o.current) return;
      let n = E.stops || [];
      if (n.length < 2) return;
      let r = n.length - 1,
        i = y * r,
        s = Math.min(Math.floor(i), r - 1),
        c = i - s,
        l = Vt(n[s].name, s, n.length, E.id),
        f = Vt(n[s + 1].name, s + 1, n.length, E.id),
        p = l[0] + (f[0] - l[0]) * c,
        h = l[1] + (f[1] - l[1]) * c,
        g = n[s + 1]?.name || `CDGI Main Gate`,
        _ = `
      <div class="leaflet-live-bus-marker">
        <div class="bus-pulse-ring"></div>
        <div class="bus-badge-inner">🚌</div>
        <div class="bus-label-tag">${E.busNumber} • Live GPS</div>
      </div>
    `,
        v = t.divIcon({
          className: `custom-bus-div-icon`,
          html: _,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });
      u.current
        ? u.current.setLatLng([p, h])
        : (u.current = t
            .marker([p, h], { icon: v, zIndexOffset: 1500 })
            .addTo(o.current));
      let b = `
      <div class="leaflet-popup-card">
        <div class="popup-header" style="background:#005A50;color:#fff;">
          <strong>🚌 ${E.busNumber} • Real-Time GPS</strong>
        </div>
        <div class="popup-body">
          <p><strong>Route:</strong> ${E.routeName} (${E.origin} ➔ CDGI)</p>
          <p><strong>Driver:</strong> ${E.driverName} • ${E.driverPhone}</p>
          <p><strong>Approaching:</strong> <span style="color:#005A50;font-weight:700;">${g}</span></p>
          <p><strong>Live Speed:</strong> 42 km/h (Normal Corridors)</p>
          <p><strong>Status:</strong> <span style="color:#059669;font-weight:700;">● Active on Schedule</span></p>
        </div>
      </div>
    `;
      u.current.bindPopup(b);
    }, [y, f, m, x]),
    (0, _.useEffect)(() => {
      if (!g || m !== `single`) return;
      let e = setInterval(() => {
        b((e) => {
          let t = e + 0.012;
          return t >= 1 ? 0.05 : t;
        });
      }, 1200);
      return () => clearInterval(e);
    }, [g, m]));
  let D = () => {
      a.current && a.current.flyTo(Rt, 14, { duration: 1.2 });
    },
    ne = () => {
      a.current &&
        u.current &&
        a.current.flyTo(u.current.getLatLng(), 15, { duration: 1.2 });
    },
    re = (e) => {
      (w(``),
        ee(!1),
        h(`single`),
        p(e.routeNumber),
        setTimeout(() => {
          if (a.current) {
            let t = Vt(e.stopName, 1, 10, e.routeNumber);
            a.current.flyTo(t, 15, { duration: 1.2 });
          }
        }, 200));
    };
  return (0, M.jsxs)(`div`, {
    className: `live-leaflet-map-wrapper`,
    style: { height: n },
    children: [
      r &&
        (0, M.jsxs)(`div`, {
          className: `map-floating-ribbon`,
          children: [
            (0, M.jsxs)(`div`, {
              className: `map-view-toggle-pills`,
              children: [
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `view-pill-btn ${m === `single` ? `active` : ``}`,
                  onClick: () => h(`single`),
                  children: [
                    (0, M.jsx)(le, { size: 13 }),
                    (0, M.jsx)(`span`, { children: `Route Focus` }),
                  ],
                }),
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `view-pill-btn ${m === `all` ? `active` : ``}`,
                  onClick: () => h(`all`),
                  children: [
                    (0, M.jsx)(Re, { size: 13 }),
                    (0, M.jsx)(`span`, { children: `All 29 Routes Network` }),
                  ],
                }),
              ],
            }),
            m === `single` &&
              (0, M.jsxs)(`div`, {
                className: `ribbon-route-picker`,
                children: [
                  (0, M.jsx)(`span`, {
                    className: `ribbon-label`,
                    children: `Route:`,
                  }),
                  (0, M.jsx)(`select`, {
                    value: f,
                    onChange: (e) => p(Number(e.target.value)),
                    className: `ribbon-select`,
                    children: N.map((e) =>
                      (0, M.jsxs)(
                        `option`,
                        {
                          value: e.id,
                          children: [
                            e.routeName,
                            `: `,
                            e.origin,
                            ` ➔ CDGI (`,
                            e.busNumber,
                            `) • `,
                            e.stops.length,
                            ` stops`,
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                ],
              }),
            (0, M.jsxs)(`div`, {
              className: `map-search-box-wrap`,
              children: [
                (0, M.jsx)(mt, { size: 13, className: `search-icon` }),
                (0, M.jsx)(`input`, {
                  type: `text`,
                  placeholder: `Search 419 stops (e.g. Palasia, Bhawarkua)...`,
                  value: C,
                  onChange: (e) => {
                    (w(e.target.value), ee(!0));
                  },
                  onFocus: () => ee(!0),
                  className: `map-search-input`,
                }),
                T &&
                  te.length > 0 &&
                  (0, M.jsx)(`div`, {
                    className: `map-search-dropdown-menu`,
                    children: te.map((e) =>
                      (0, M.jsxs)(
                        `div`,
                        {
                          className: `map-search-item`,
                          onClick: () => re(e),
                          children: [
                            (0, M.jsx)(`strong`, { children: e.stopName }),
                            (0, M.jsxs)(`small`, {
                              children: [
                                e.routeName,
                                ` (`,
                                e.busNumber,
                                `) • Pickup: `,
                                e.morningPickup,
                              ],
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
              ],
            }),
            (0, M.jsxs)(`div`, {
              className: `ribbon-actions`,
              children: [
                m === `single` &&
                  (0, M.jsxs)(`button`, {
                    type: `button`,
                    className: `ribbon-btn`,
                    onClick: () => v(!g),
                    title: g
                      ? `Pause GPS tracking`
                      : `Resume live GPS tracking`,
                    children: [
                      g
                        ? (0, M.jsx)(et, { size: 13 })
                        : (0, M.jsx)(nt, { size: 13 }),
                      (0, M.jsx)(`span`, { children: g ? `Live` : `Paused` }),
                    ],
                  }),
                m === `single` &&
                  (0, M.jsxs)(`button`, {
                    type: `button`,
                    className: `ribbon-btn`,
                    onClick: ne,
                    title: `Center active bus`,
                    children: [
                      (0, M.jsx)(Qe, { size: 13 }),
                      (0, M.jsx)(`span`, { children: `Bus` }),
                    ],
                  }),
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `ribbon-btn highlight`,
                  onClick: D,
                  title: `Recenter to CDGI Campus`,
                  children: [
                    (0, M.jsx)(A, { size: 13 }),
                    (0, M.jsx)(`span`, { children: `Campus` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      (0, M.jsx)(`div`, { ref: i, className: `leaflet-map-container` }),
      (0, M.jsxs)(`div`, {
        className: `map-bottom-telemetry-badge`,
        children: [
          (0, M.jsx)(`span`, { className: `live-dot-pulse`, children: `●` }),
          (0, M.jsx)(`span`, {
            children:
              m === `all`
                ? `Active Network: 29 CDGI Transit Routes • 419 Indore Stops Plotted`
                : `${E.routeName} (${E.busNumber}) • Driver: ${E.driverName} (${E.driverPhone}) • ${E.stops.length} Stops`,
          }),
        ],
      }),
    ],
  });
}
function $t({
  user: e,
  onLogout: t,
  onUpdateUser: n = null,
  onBack: r = null,
}) {
  let i = e?.role || `student`,
    [a, o] = (0, _.useState)(
      i === `student` ? `profile` : i === `admin` ? `fleet` : `profile`,
    ),
    [s, c] = (0, _.useState)(
      e?.name ||
        (i === `admin`
          ? `CDGI Administrator`
          : i === `driver`
            ? `MR. SUMIT`
            : `Harsh Gawde`),
    ),
    [l, u] = (0, _.useState)(
      e?.email ||
        (i === `admin`
          ? `admin@cdgi.edu.in`
          : i === `driver`
            ? `driver@cdgi.edu.in`
            : `student@cdgi.edu.in`),
    ),
    [d, f] = (0, _.useState)(e?.phone || `+91 98260 14120`),
    [p, m] = (0, _.useState)(
      e?.avatarUrl ||
        `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80`,
    ),
    [h, g] = (0, _.useState)(1),
    [v, y] = (0, _.useState)(`GANDHI NAGAR`),
    [b, x] = (0, _.useState)(`5 mins`),
    [S, C] = (0, _.useState)(`Both Shifts`),
    [w, T] = (0, _.useState)(!0),
    [ee, E] = (0, _.useState)(!0),
    [te, D] = (0, _.useState)(!0),
    [ne, re] = (0, _.useState)(`+91 98260 98765`),
    [O, ie] = (0, _.useState)(!0),
    [ae, oe] = (0, _.useState)(`3 seconds`),
    [ce, ue] = (0, _.useState)(`100 meters`),
    [de, fe] = (0, _.useState)(`40 km/h`),
    [pe, me] = (0, _.useState)(`+91 731 4243600`),
    [he, ge] = (0, _.useState)(``),
    [_e, ve] = (0, _.useState)(!1),
    be = N.find((e) => e.id === Number(h)) || N[0],
    xe = (e) => {
      (ge(e), setTimeout(() => ge(``), 3e3));
    },
    k = async (t) => {
      (t && t.preventDefault && t.preventDefault(), ve(!0));
      let r = {
        name: s,
        email: l,
        phone: d,
        avatarUrl: p,
        selectedRouteId: h,
        selectedStop: v,
        alertWindow: b,
        pushEnabled: w,
        smsEnabled: ee,
        parentAlerts: te,
        parentPhone: ne,
        gpsInterval: ae,
        geofenceRadius: ce,
        speedLimit: de,
      };
      try {
        (sessionStorage.setItem(`cdgi_user_settings`, JSON.stringify(r)),
          await fetch(`/api/settings`, {
            method: `POST`,
            headers: { "Content-Type": `application/json` },
            body: JSON.stringify(r),
          }).catch(() => null),
          n && n({ ...e, name: s, email: l, phone: d, avatarUrl: p }),
          xe(`✅ Preferences & Settings saved successfully!`));
      } catch {
        xe(`Settings saved locally.`);
      } finally {
        ve(!1);
      }
    };
  return (0, M.jsxs)(`div`, {
    className: `unified-settings-root`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `settings-page-header`,
        children: [
          (0, M.jsxs)(`div`, {
            children: [
              (0, M.jsx)(`h2`, {
                children: `⚙️ Preferences & Account Settings`,
              }),
              (0, M.jsx)(`p`, {
                children: `Configure personal profiles, transit routes, SMS notifications, and security options.`,
              }),
            ],
          }),
          r &&
            (0, M.jsx)(`button`, {
              type: `button`,
              className: `settings-back-btn`,
              onClick: r,
              children: `← Back to Dashboard`,
            }),
        ],
      }),
      he &&
        (0, M.jsxs)(`div`, {
          className: `settings-toast-banner`,
          children: [
            (0, M.jsx)(ye, { size: 16 }),
            (0, M.jsx)(`span`, { children: he }),
          ],
        }),
      (0, M.jsxs)(`div`, {
        className: `settings-split-layout`,
        children: [
          (0, M.jsxs)(`aside`, {
            className: `settings-nav-sidebar`,
            children: [
              (0, M.jsxs)(`button`, {
                type: `button`,
                className: `settings-tab-btn ${a === `profile` ? `active` : ``}`,
                onClick: () => o(`profile`),
                children: [
                  (0, M.jsx)(Et, { size: 16 }),
                  (0, M.jsx)(`span`, { children: `Profile & Account` }),
                ],
              }),
              (0, M.jsxs)(`button`, {
                type: `button`,
                className: `settings-tab-btn ${a === `transit` ? `active` : ``}`,
                onClick: () => o(`transit`),
                children: [
                  (0, M.jsx)(ut, { size: 16 }),
                  (0, M.jsx)(`span`, { children: `Transit & Bus Route` }),
                ],
              }),
              (0, M.jsxs)(`button`, {
                type: `button`,
                className: `settings-tab-btn ${a === `notifications` ? `active` : ``}`,
                onClick: () => o(`notifications`),
                children: [
                  (0, M.jsx)(se, { size: 16 }),
                  (0, M.jsx)(`span`, { children: `Alerts & Notifications` }),
                ],
              }),
              i === `student` &&
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `settings-tab-btn ${a === `pass` ? `active` : ``}`,
                  onClick: () => o(`pass`),
                  children: [
                    (0, M.jsx)(ot, { size: 16 }),
                    (0, M.jsx)(`span`, { children: `Digital Transit Pass` }),
                  ],
                }),
              (i === `admin` || i === `driver`) &&
                (0, M.jsxs)(`button`, {
                  type: `button`,
                  className: `settings-tab-btn ${a === `fleet` ? `active` : ``}`,
                  onClick: () => o(`fleet`),
                  children: [
                    (0, M.jsx)(Ae, { size: 16 }),
                    (0, M.jsx)(`span`, { children: `Fleet & GPS System` }),
                  ],
                }),
              (0, M.jsx)(`hr`, { className: `settings-sidebar-hr` }),
              (0, M.jsxs)(`button`, {
                type: `button`,
                className: `settings-tab-btn logout-danger-btn`,
                onClick: t,
                children: [
                  (0, M.jsx)(We, { size: 16 }),
                  (0, M.jsx)(`span`, { children: `Sign Out` }),
                ],
              }),
            ],
          }),
          (0, M.jsxs)(`div`, {
            className: `settings-tab-content-card`,
            children: [
              a === `profile` &&
                (0, M.jsxs)(`form`, {
                  onSubmit: k,
                  className: `settings-form-section`,
                  children: [
                    (0, M.jsx)(`h3`, {
                      className: `section-title`,
                      children: `Personal Profile Details`,
                    }),
                    (0, M.jsx)(`p`, {
                      className: `section-subtitle`,
                      children: `Update your official college contact details and transit identity.`,
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `profile-photo-row`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: p,
                          alt: s,
                          className: `profile-large-avatar`,
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `photo-actions`,
                          children: [
                            (0, M.jsx)(`strong`, { children: s }),
                            (0, M.jsx)(`span`, {
                              children:
                                i === `admin`
                                  ? `CDGI Central Administrator`
                                  : i === `driver`
                                    ? `CDGI Fleet Pilot`
                                    : `B.Tech AI & DS • 3rd Year`,
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `avatar-presets-row`,
                              children: [
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `preset-btn`,
                                  onClick: () =>
                                    m(
                                      `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80`,
                                    ),
                                  children: `Avatar 1`,
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `preset-btn`,
                                  onClick: () =>
                                    m(
                                      `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
                                    ),
                                  children: `Avatar 2`,
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `preset-btn`,
                                  onClick: () =>
                                    m(
                                      `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`,
                                    ),
                                  children: `Avatar 3`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `settings-form-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, { children: `Full Name` }),
                            (0, M.jsx)(`input`, {
                              type: `text`,
                              value: s,
                              onChange: (e) => c(e.target.value),
                              required: !0,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `College Email Address`,
                            }),
                            (0, M.jsx)(`input`, {
                              type: `email`,
                              value: l,
                              onChange: (e) => u(e.target.value),
                              required: !0,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Mobile Number (For SMS Tracking)`,
                            }),
                            (0, M.jsx)(`input`, {
                              type: `tel`,
                              value: d,
                              onChange: (e) => f(e.target.value),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Institutional Role`,
                            }),
                            (0, M.jsx)(`input`, {
                              type: `text`,
                              value:
                                i === `admin`
                                  ? `System Administrator`
                                  : i === `driver`
                                    ? `Commercial Transit Driver`
                                    : `Undergraduate Student`,
                              disabled: !0,
                              style: { background: `#f1f5f9` },
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`button`, {
                      type: `submit`,
                      className: `btn-save-settings`,
                      disabled: _e,
                      children: [
                        (0, M.jsx)(ft, { size: 16 }),
                        (0, M.jsx)(`span`, {
                          children: _e ? `Saving...` : `Save Profile Changes`,
                        }),
                      ],
                    }),
                  ],
                }),
              a === `transit` &&
                (0, M.jsxs)(`form`, {
                  onSubmit: k,
                  className: `settings-form-section`,
                  children: [
                    (0, M.jsx)(`h3`, {
                      className: `section-title`,
                      children: `Bus Route & Timetable Preferences`,
                    }),
                    (0, M.jsx)(`p`, {
                      className: `section-subtitle`,
                      children: `Select your primary daily bus route and boarding stop across Indore metro.`,
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `settings-form-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `form-group full-width`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Assigned Transit Route (from 29 Official CDGI Routes)`,
                            }),
                            (0, M.jsx)(`select`, {
                              value: h,
                              onChange: (e) => g(Number(e.target.value)),
                              children: N.map((e) =>
                                (0, M.jsxs)(
                                  `option`,
                                  {
                                    value: e.id,
                                    children: [
                                      e.routeName,
                                      `: `,
                                      e.origin,
                                      ` ➔ CDGI Main Gate (`,
                                      e.busNumber,
                                      ` • Driver: `,
                                      e.driverName,
                                      `)`,
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Primary Boarding Stop (Morning Pickup)`,
                            }),
                            (0, M.jsx)(`select`, {
                              value: v,
                              onChange: (e) => y(e.target.value),
                              children: be.stops.map((e) =>
                                (0, M.jsxs)(
                                  `option`,
                                  {
                                    value: e.name,
                                    children: [
                                      `Stop #`,
                                      e.stopNumber,
                                      `: `,
                                      e.name,
                                      ` (`,
                                      e.morningPickup,
                                      `)`,
                                    ],
                                  },
                                  e.stopNumber,
                                ),
                              ),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Arrival Alert Notification Window`,
                            }),
                            (0, M.jsxs)(`select`, {
                              value: b,
                              onChange: (e) => x(e.target.value),
                              children: [
                                (0, M.jsx)(`option`, {
                                  value: `2 mins`,
                                  children: `2 Minutes Before Stop`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `5 mins`,
                                  children: `5 Minutes Before Stop`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `10 mins`,
                                  children: `10 Minutes Before Stop`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `15 mins`,
                                  children: `15 Minutes Before Stop`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Daily Commute Shift`,
                            }),
                            (0, M.jsxs)(`select`, {
                              value: S,
                              onChange: (e) => C(e.target.value),
                              children: [
                                (0, M.jsx)(`option`, {
                                  value: `Morning Pickup`,
                                  children: `Morning Pickup Only (07:25 AM)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `Evening Return`,
                                  children: `Evening Return Only (03:00 PM)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `Both Shifts`,
                                  children: `Both Shifts (Daily Roundtrip)`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `route-preview-badge-card`,
                      children: [
                        (0, M.jsx)(le, { size: 20, color: `#005A50` }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsxs)(`strong`, {
                              children: [
                                `Selected Route: `,
                                be.routeName,
                                ` (`,
                                be.busNumber,
                                `)`,
                              ],
                            }),
                            (0, M.jsxs)(`p`, {
                              children: [
                                be.origin,
                                ` ➔ CDGI Campus • Total `,
                                be.stops.length,
                                ` Stops • Driver: `,
                                be.driverName,
                                ` (`,
                                be.driverPhone,
                                `)`,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`button`, {
                      type: `submit`,
                      className: `btn-save-settings`,
                      children: [
                        (0, M.jsx)(ft, { size: 16 }),
                        (0, M.jsx)(`span`, {
                          children: `Save Route Preferences`,
                        }),
                      ],
                    }),
                  ],
                }),
              a === `notifications` &&
                (0, M.jsxs)(`form`, {
                  onSubmit: k,
                  className: `settings-form-section`,
                  children: [
                    (0, M.jsx)(`h3`, {
                      className: `section-title`,
                      children: `Safety & Broadcast Alert Notifications`,
                    }),
                    (0, M.jsx)(`p`, {
                      className: `section-subtitle`,
                      children: `Customize how and when you receive real-time bus tracking alerts.`,
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `toggle-settings-list`,
                      children: [
                        (0, M.jsxs)(`label`, {
                          className: `toggle-item-row`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `toggle-info`,
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `Real-time Push Notifications`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `Receive instant alerts in your browser when your bus is approaching.`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`input`, {
                              type: `checkbox`,
                              checked: w,
                              onChange: (e) => T(e.target.checked),
                              className: `ios-switch`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`label`, {
                          className: `toggle-item-row`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `toggle-info`,
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `SMS Arrival Notifications`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `Send SMS message to mobile when the bus departs the previous stop.`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`input`, {
                              type: `checkbox`,
                              checked: ee,
                              onChange: (e) => E(e.target.checked),
                              className: `ios-switch`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`label`, {
                          className: `toggle-item-row`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `toggle-info`,
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `Parent / Guardian Automated Arrival Ping`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `Automatically notifies parent mobile when student safely boards or reaches campus.`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`input`, {
                              type: `checkbox`,
                              checked: te,
                              onChange: (e) => D(e.target.checked),
                              className: `ios-switch`,
                            }),
                          ],
                        }),
                        te &&
                          (0, M.jsxs)(`div`, {
                            className: `form-group`,
                            style: { marginLeft: `12px`, marginTop: `4px` },
                            children: [
                              (0, M.jsx)(`label`, {
                                children: `Guardian Mobile Number`,
                              }),
                              (0, M.jsx)(`input`, {
                                type: `tel`,
                                value: ne,
                                onChange: (e) => re(e.target.value),
                                placeholder: `+91 98260 00000`,
                              }),
                            ],
                          }),
                        (0, M.jsxs)(`label`, {
                          className: `toggle-item-row`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `toggle-info`,
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `Traffic Congestion & Delay Advisories`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `Receive alerts if heavy traffic is reported on Khandwa Road / AB Road.`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`input`, {
                              type: `checkbox`,
                              checked: O,
                              onChange: (e) => ie(e.target.checked),
                              className: `ios-switch`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`button`, {
                      type: `submit`,
                      className: `btn-save-settings`,
                      children: [
                        (0, M.jsx)(ft, { size: 16 }),
                        (0, M.jsx)(`span`, {
                          children: `Save Notification Settings`,
                        }),
                      ],
                    }),
                  ],
                }),
              a === `pass` &&
                (0, M.jsxs)(`div`, {
                  className: `settings-form-section`,
                  children: [
                    (0, M.jsx)(`h3`, {
                      className: `section-title`,
                      children: `Official CDGI Digital Transit Pass`,
                    }),
                    (0, M.jsx)(`p`, {
                      className: `section-subtitle`,
                      children: `Show this pass to the bus pilot or campus gate security for entry.`,
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `digital-transit-pass-card`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `pass-card-top-ribbon`,
                          children: [
                            (0, M.jsx)(Pt, { size: 32 }),
                            (0, M.jsxs)(`div`, {
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `CHAMELI DEVI GROUP OF INSTITUTIONS`,
                                }),
                                (0, M.jsx)(`small`, {
                                  children: `Official Campus Transit Pass • 2026-2027`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`span`, {
                              className: `pass-status-pill`,
                              children: `● ACTIVE VERIFIED`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `pass-card-body`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `pass-photo-col`,
                              children: [
                                (0, M.jsx)(`img`, {
                                  src: p,
                                  alt: s,
                                  className: `pass-student-photo`,
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `pass-role-badge`,
                                  children: `STUDENT`,
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `pass-meta-col`,
                              children: [
                                (0, M.jsx)(`h4`, {
                                  className: `pass-student-name`,
                                  children: s,
                                }),
                                (0, M.jsxs)(`p`, {
                                  className: `pass-id-line`,
                                  children: [
                                    `ID: `,
                                    (0, M.jsx)(`strong`, {
                                      children: `CDGI2023-AI-104`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`p`, {
                                  className: `pass-branch-line`,
                                  children: `B.Tech Artificial Intelligence & Data Science`,
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `pass-grid-chips`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `pass-chip`,
                                      children: [
                                        (0, M.jsx)(`span`, {
                                          children: `Assigned Route:`,
                                        }),
                                        (0, M.jsxs)(`strong`, {
                                          children: [
                                            be.routeName,
                                            ` (`,
                                            be.busNumber,
                                            `)`,
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, M.jsxs)(`div`, {
                                      className: `pass-chip`,
                                      children: [
                                        (0, M.jsx)(`span`, {
                                          children: `Boarding Stop:`,
                                        }),
                                        (0, M.jsx)(`strong`, { children: v }),
                                      ],
                                    }),
                                    (0, M.jsxs)(`div`, {
                                      className: `pass-chip`,
                                      children: [
                                        (0, M.jsx)(`span`, {
                                          children: `Shift Timing:`,
                                        }),
                                        (0, M.jsx)(`strong`, {
                                          children: `07:25 AM Pickup | 03:00 PM Drop`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `pass-qr-col`,
                              children: (0, M.jsxs)(`div`, {
                                className: `qr-box-mock`,
                                children: [
                                  (0, M.jsx)(ot, {
                                    size: 70,
                                    color: `#005A50`,
                                  }),
                                  (0, M.jsx)(`small`, {
                                    children: `Scan for Gate Access`,
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `pass-card-footer`,
                          children: [
                            (0, M.jsx)(`span`, {
                              children: `Issued by: CDGI Transport Control Office • Khandwa Road, Indore`,
                            }),
                            (0, M.jsx)(`span`, {
                              children: `Emergency SOS: +91 731 4243600`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `pass-download-actions`,
                      children: (0, M.jsxs)(`button`, {
                        type: `button`,
                        className: `btn-download-pass`,
                        onClick: () => {
                          xe(`Digital Transit Pass downloaded (PDF format)!`);
                        },
                        children: [
                          (0, M.jsx)(j, { size: 16 }),
                          (0, M.jsx)(`span`, {
                            children: `Download Digital Bus Pass (PDF)`,
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              a === `fleet` &&
                (0, M.jsxs)(`form`, {
                  onSubmit: k,
                  className: `settings-form-section`,
                  children: [
                    (0, M.jsx)(`h3`, {
                      className: `section-title`,
                      children: `Fleet GPS & Telemetry Configuration`,
                    }),
                    (0, M.jsx)(`p`, {
                      className: `section-subtitle`,
                      children: `Real-time transponder refresh rates and safety geofence thresholds.`,
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `settings-form-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `GPS Update Interval`,
                            }),
                            (0, M.jsxs)(`select`, {
                              value: ae,
                              onChange: (e) => oe(e.target.value),
                              children: [
                                (0, M.jsx)(`option`, {
                                  value: `1 second`,
                                  children: `1 Second (High Precision)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `3 seconds`,
                                  children: `3 Seconds (Standard Recommended)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `10 seconds`,
                                  children: `10 Seconds (Battery Saver)`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Geofence Alert Boundary`,
                            }),
                            (0, M.jsxs)(`select`, {
                              value: ce,
                              onChange: (e) => ue(e.target.value),
                              children: [
                                (0, M.jsx)(`option`, {
                                  value: `50 meters`,
                                  children: `50 Meters from CDGI Main Gate`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `100 meters`,
                                  children: `100 Meters from Toll Naka`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `250 meters`,
                                  children: `250 Meters Campus Buffer`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Campus Speed Governor Alert`,
                            }),
                            (0, M.jsxs)(`select`, {
                              value: de,
                              onChange: (e) => fe(e.target.value),
                              children: [
                                (0, M.jsx)(`option`, {
                                  value: `30 km/h`,
                                  children: `30 km/h (Strict Inside Academic Area)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `40 km/h`,
                                  children: `40 km/h (Campus Ring Road Standard)`,
                                }),
                                (0, M.jsx)(`option`, {
                                  value: `50 km/h`,
                                  children: `50 km/h (Highway Transit Corridor)`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `form-group`,
                          children: [
                            (0, M.jsx)(`label`, {
                              children: `Emergency Dispatch Hotline`,
                            }),
                            (0, M.jsx)(`input`, {
                              type: `tel`,
                              value: pe,
                              onChange: (e) => me(e.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`button`, {
                      type: `submit`,
                      className: `btn-save-settings`,
                      children: [
                        (0, M.jsx)(ft, { size: 16 }),
                        (0, M.jsx)(`span`, {
                          children: `Save Fleet Configurations`,
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var en = `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80`,
  tn = [
    {
      id: 1,
      name: `Route A`,
      busNo: `Bus #4`,
      route: `City → CDGI Main Gate`,
      nextStop: `CDGI Main Gate`,
      eta: 2,
      etaTime: `10:18 AM`,
      status: `On Time`,
      x: 440,
      y: 280,
      color: `green`,
      stops: [`City Center`, `Bhawarkua`, `CDGI Main Gate`],
      times: [`8:10 AM`, `9:20 AM`, `11:30 AM`],
    },
    {
      id: 2,
      name: `Route B`,
      busNo: `Bus #2`,
      route: `Hostels → Academic Block`,
      nextStop: `Academic Block`,
      eta: 8,
      etaTime: `10:25 AM`,
      status: `On Time`,
      x: 180,
      y: 190,
      color: `blue`,
      stops: [`Hostels`, `Library`, `Academic Block`],
      times: [`8:25 AM`, `10:15 AM`, `12:40 PM`],
    },
    {
      id: 3,
      name: `Route C`,
      busNo: `Bus #6`,
      route: `Boarding → CDGI`,
      nextStop: `Hostel Block`,
      eta: 14,
      etaTime: `10:35 AM`,
      status: `On Time`,
      x: 320,
      y: 140,
      color: `orange`,
      stops: [`Boarding Point`, `Palasia`, `CDGI Main Gate`],
      times: [`8:00 AM`, `9:45 AM`, `12:00 PM`],
    },
  ],
  nn = [
    {
      id: 1,
      title: `Bus #4 (City → CDGI Main Gate)`,
      desc: `Route A • 2 mins ago • 11:30 AM`,
      unread: !0,
      kind: `bus`,
      iconColor: `teal`,
      letter: `A`,
    },
    {
      id: 2,
      title: `Route B maintenance`,
      desc: `Service may be affected • 1 hr ago`,
      unread: !0,
      kind: `alert`,
      iconColor: `orange`,
      letter: `A`,
    },
    {
      id: 3,
      title: `New route added`,
      desc: `Route D • 3 hrs ago`,
      unread: !1,
      kind: `info`,
      iconColor: `mint`,
      letter: `i`,
    },
  ],
  rn = [
    {
      time: `8:10 AM`,
      subject: `Data Structures`,
      room: `B-201`,
      color: `green`,
    },
    {
      time: `9:20 AM`,
      subject: `Machine Learning`,
      room: `Lab-1`,
      color: `blue`,
    },
    {
      time: `11:30 AM`,
      subject: `Web Technologies`,
      room: `C-302`,
      color: `blue`,
    },
    {
      time: `1:30 PM`,
      subject: `Data Analytics`,
      room: `B-201`,
      color: `orange`,
    },
    { time: `3:00 PM`, subject: `OOPM`, room: `C-304`, color: `blue` },
  ],
  an = [
    { icon: Ie, label: `Dashboard` },
    { icon: Ke, label: `Live Tracking` },
    { icon: ut, label: `My Routes` },
    { icon: se, label: `Notifications`, badge: 3 },
    { icon: gt, label: `Settings` },
  ];
function on({ user: e, onLogout: t, onSwitchToAdmin: n }) {
  let [r, i] = (0, _.useState)(`Dashboard`),
    [a, o] = (0, _.useState)(``),
    [s, c] = (0, _.useState)(tn),
    [l, u] = (0, _.useState)(1),
    [d, f] = (0, _.useState)(nn),
    [p, m] = (0, _.useState)(1),
    [h, g] = (0, _.useState)(!1),
    v = e?.name || `Harsh Gawde`,
    y = (0, _.useMemo)(() => Gt(a), [a]),
    b = d.filter((e) => e.unread).length,
    x = s.find((e) => e.id === l) || s[0] || tn[0],
    S = (e) => {
      (i(e), g(!1));
    };
  return (0, M.jsxs)(`div`, {
    className: `student-portal-app`,
    children: [
      (0, M.jsxs)(`aside`, {
        className: `portal-sidebar`,
        children: [
          (0, M.jsx)(`div`, {
            className: `sidebar-brand-wrapper`,
            children: (0, M.jsx)(It, { size: `normal`, showSubtitle: !0 }),
          }),
          (0, M.jsx)(`nav`, {
            className: `sidebar-nav`,
            children: an.map(({ icon: e, label: t, badge: n }) =>
              (0, M.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `nav-button-item ${r === t ? `active` : ``}`,
                  onClick: () => S(t),
                  children: [
                    (0, M.jsx)(e, { size: 19 }),
                    (0, M.jsx)(`span`, { children: t }),
                    n &&
                      (0, M.jsx)(`span`, {
                        className: `nav-red-badge`,
                        children: n,
                      }),
                  ],
                },
                t,
              ),
            ),
          }),
          (0, M.jsxs)(`div`, {
            className: `sidebar-footer-art`,
            children: [
              (0, M.jsx)(`div`, {
                className: `footer-sketch-container`,
                children: (0, M.jsx)(`img`, {
                  src: `/assets/cdgi-illustration.png`,
                  alt: `CDGI Campus Architecture`,
                  className: `footer-building-sketch`,
                  onError: (e) => {
                    e.target.style.display = `none`;
                  },
                }),
              }),
              (0, M.jsxs)(`div`, {
                className: `footer-script-tagline`,
                children: [
                  (0, M.jsx)(`em`, { children: `Better Connectivity` }),
                  (0, M.jsx)(`span`, { children: `for a Smarter Campus!` }),
                  (0, M.jsx)(`span`, {
                    className: `bus-doodle`,
                    children: `🚌`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `portal-main-area`,
        children: [
          (0, M.jsxs)(`header`, {
            className: `portal-topbar`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `topbar-search-box`,
                style: { position: `relative` },
                children: [
                  (0, M.jsx)(mt, { size: 17, className: `search-icon` }),
                  (0, M.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search 380+ Indore stops, routes, drivers...`,
                    value: a,
                    onChange: (e) => o(e.target.value),
                  }),
                  a.trim().length > 1 &&
                    (0, M.jsx)(`div`, {
                      className: `search-results-popup`,
                      children:
                        y.length > 0
                          ? y.slice(0, 8).map((e, t) =>
                              (0, M.jsxs)(
                                `div`,
                                {
                                  className: `search-item-row`,
                                  onClick: () => {
                                    (S(`My Routes`), o(``));
                                  },
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `search-item-main`,
                                      children: [
                                        (0, M.jsx)(Ke, {
                                          size: 14,
                                          color: `#005A50`,
                                        }),
                                        (0, M.jsxs)(`div`, {
                                          children: [
                                            (0, M.jsx)(`strong`, {
                                              children: e.stopName,
                                            }),
                                            (0, M.jsxs)(`small`, {
                                              children: [
                                                e.routeName,
                                                ` (`,
                                                e.busNumber,
                                                `) • Driver: `,
                                                e.driverName,
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, M.jsxs)(`div`, {
                                      className: `search-item-timings`,
                                      children: [
                                        (0, M.jsxs)(`span`, {
                                          className: `pickup-time`,
                                          children: [
                                            `Pickup: `,
                                            e.morningPickup,
                                          ],
                                        }),
                                        (0, M.jsxs)(`span`, {
                                          className: `drop-time`,
                                          children: [
                                            `Drop: `,
                                            e.eveningDropoff,
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                t,
                              ),
                            )
                          : (0, M.jsxs)(`div`, {
                              className: `search-no-results`,
                              children: [`No stops found for "`, a, `"`],
                            }),
                    }),
                ],
              }),
              (0, M.jsxs)(`div`, {
                className: `topbar-user-section`,
                children: [
                  n &&
                    (0, M.jsxs)(`button`, {
                      type: `button`,
                      className: `role-switcher-pill-btn`,
                      onClick: n,
                      title: `Switch to Admin Dashboard View`,
                      children: [
                        (0, M.jsx)(vt, { size: 15 }),
                        (0, M.jsx)(`span`, { children: `Admin View` }),
                      ],
                    }),
                  (0, M.jsxs)(`button`, {
                    type: `button`,
                    className: `topbar-bell-btn`,
                    onClick: () => S(`Notifications`),
                    title: `Notifications`,
                    children: [
                      (0, M.jsx)(se, { size: 20 }),
                      b > 0 &&
                        (0, M.jsx)(`span`, {
                          className: `bell-badge-count`,
                          children: b,
                        }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `user-profile-widget`,
                    onClick: () => g(!h),
                    children: [
                      (0, M.jsx)(`img`, {
                        src: en,
                        alt: `Student Harsh Gawde`,
                        className: `user-profile-avatar`,
                      }),
                      (0, M.jsxs)(`div`, {
                        className: `user-profile-details`,
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `user-profile-name`,
                            children: v,
                          }),
                          (0, M.jsx)(`span`, {
                            className: `user-profile-role`,
                            children: `Student`,
                          }),
                        ],
                      }),
                      (0, M.jsx)(he, {
                        size: 14,
                        className: `profile-chevron`,
                      }),
                      h &&
                        (0, M.jsxs)(`div`, {
                          className: `profile-dropdown-menu`,
                          onClick: (e) => e.stopPropagation(),
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `profile-dropdown-info`,
                              children: [
                                (0, M.jsx)(`strong`, { children: v }),
                                (0, M.jsx)(`span`, {
                                  children: `student@cdgi.edu.in`,
                                }),
                                (0, M.jsx)(`small`, {
                                  children: `B.Tech AI & DS • 3rd Year`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`hr`, {}),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              onClick: () => S(`Settings`),
                              children: [
                                (0, M.jsx)(wt, { size: 15 }),
                                ` Settings`,
                              ],
                            }),
                            n &&
                              (0, M.jsxs)(`button`, {
                                type: `button`,
                                onClick: n,
                                children: [
                                  (0, M.jsx)(vt, { size: 15 }),
                                  ` Switch to Admin View`,
                                ],
                              }),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              className: `menu-logout-btn`,
                              onClick: t,
                              children: [
                                (0, M.jsx)(We, { size: 15 }),
                                ` Sign Out`,
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, M.jsxs)(`main`, {
            className: `portal-dashboard-body`,
            children: [
              r === `Dashboard` &&
                (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsxs)(`section`, {
                      className: `student-greeting-banner`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `greeting-left`,
                          children: [
                            (0, M.jsx)(`div`, {
                              className: `greeting-avatar-ring`,
                              children: (0, M.jsx)(`img`, {
                                src: en,
                                alt: `Harsh`,
                              }),
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `greeting-text`,
                              children: [
                                (0, M.jsxs)(`h2`, {
                                  children: [
                                    `Good Morning, `,
                                    (v || `Harsh`).split(` `)[0],
                                    ` 👋`,
                                  ],
                                }),
                                (0, M.jsx)(`p`, {
                                  children: `Ready for your next ride?`,
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `greeting-tags`,
                                  children: [
                                    (0, M.jsx)(`span`, {
                                      children: `CDGI, Indore`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      className: `tag-separator`,
                                      children: `|`,
                                    }),
                                    (0, M.jsx)(`span`, { children: `AI & DS` }),
                                    (0, M.jsx)(`span`, {
                                      className: `tag-separator`,
                                      children: `|`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      children: `3rd Year`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `greeting-right-card`,
                          children: [
                            (0, M.jsx)(`img`, {
                              src: `/assets/cdgi-gate-cleaned.jpg`,
                              alt: `CDGI Building`,
                              className: `greeting-college-image`,
                              onError: (e) => {
                                e.target.src = `/assets/cdgi-illustration.png`;
                              },
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `greeting-script-overlay`,
                              children: [
                                (0, M.jsx)(`span`, { children: `CDGI` }),
                                (0, M.jsx)(`em`, {
                                  children: `Better Together`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`section`, {
                      className: `student-stats-row`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `student-stat-card card-mint`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `stat-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `stat-icon-wrapper mint-bg`,
                                  children: (0, M.jsx)(le, {
                                    size: 22,
                                    color: `#005A50`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `stat-label`,
                                  children: `Next Bus`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `stat-main-title`,
                              children: x.name,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `stat-subtext`,
                              children: `Arriving at your stop`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `stat-action-row`,
                              children: (0, M.jsxs)(`button`, {
                                type: `button`,
                                className: `pill-action-btn mint-pill`,
                                onClick: () => S(`Live Tracking`),
                                children: [
                                  (0, M.jsxs)(`span`, {
                                    children: [x.eta, ` mins`],
                                  }),
                                  (0, M.jsx)(_e, { size: 13 }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `student-stat-card card-sky`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `stat-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `stat-icon-wrapper sky-bg`,
                                  children: (0, M.jsx)(de, {
                                    size: 22,
                                    color: `#0284c7`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `stat-label`,
                                  children: `Today's Classes`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `stat-main-title`,
                              children: `3 / 5`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `stat-subtext`,
                              children: `2 classes completed`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `stat-action-row`,
                              children: (0, M.jsxs)(`button`, {
                                type: `button`,
                                className: `link-action-btn`,
                                onClick: () => S(`Settings`),
                                children: [
                                  (0, M.jsx)(`span`, {
                                    children: `View Schedule`,
                                  }),
                                  (0, M.jsx)(_e, { size: 13 }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `student-stat-card card-purple`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `stat-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `stat-icon-wrapper purple-bg`,
                                  children: (0, M.jsx)(Me, {
                                    size: 22,
                                    color: `#7c3aed`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `stat-label`,
                                  children: `My Routes`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `stat-main-title`,
                              children: `2 Active`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `stat-subtext`,
                              children: `A & B`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `stat-action-row`,
                              children: (0, M.jsxs)(`button`, {
                                type: `button`,
                                className: `link-action-btn`,
                                onClick: () => S(`My Routes`),
                                children: [
                                  (0, M.jsx)(`span`, {
                                    children: `View Routes`,
                                  }),
                                  (0, M.jsx)(_e, { size: 13 }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `student-stat-card card-peach`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `stat-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `stat-icon-wrapper peach-bg`,
                                  children: (0, M.jsx)(se, {
                                    size: 22,
                                    color: `#ea580c`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `stat-label`,
                                  children: `Unread Notifications`,
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `stat-top-link`,
                                  onClick: () => S(`Notifications`),
                                  children: `Manage →`,
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`h3`, {
                              className: `stat-main-title`,
                              children: [b, ` New`],
                            }),
                            (0, M.jsx)(`p`, {
                              className: `stat-subtext`,
                              children: `Bus delay, maintenance`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `stat-action-row`,
                              children: (0, M.jsxs)(`button`, {
                                type: `button`,
                                className: `link-action-btn`,
                                onClick: () => S(`Notifications`),
                                children: [
                                  (0, M.jsx)(`span`, { children: `View All` }),
                                  (0, M.jsx)(_e, { size: 13 }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `student-middle-grid`,
                      children: [
                        (0, M.jsx)(`div`, {
                          className: `middle-left-panel`,
                          children: (0, M.jsxs)(`div`, {
                            className: `panel-white-card`,
                            children: [
                              (0, M.jsxs)(`div`, {
                                className: `panel-header-row`,
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    className: `panel-header-title`,
                                    children: [
                                      (0, M.jsx)(`div`, {
                                        className: `panel-title-icon-box`,
                                        children: (0, M.jsx)(le, {
                                          size: 18,
                                          color: `#ffffff`,
                                        }),
                                      }),
                                      (0, M.jsxs)(`div`, {
                                        children: [
                                          (0, M.jsx)(`h4`, {
                                            children: `Live Bus Tracking`,
                                          }),
                                          (0, M.jsx)(`p`, {
                                            children: `Track your bus in real-time`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, M.jsx)(`button`, {
                                    type: `button`,
                                    className: `panel-view-all-link`,
                                    onClick: () => S(`Live Tracking`),
                                    children: `View All Buses →`,
                                  }),
                                ],
                              }),
                              (0, M.jsx)(Qt, { routeId: 1, height: `390px` }),
                            ],
                          }),
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `middle-right-panel`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-white-card upcoming-card`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-header-row`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `panel-simple-title`,
                                      children: [
                                        (0, M.jsx)(xe, {
                                          size: 16,
                                          color: `#005A50`,
                                        }),
                                        (0, M.jsx)(`h4`, {
                                          children: `Upcoming Buses`,
                                        }),
                                      ],
                                    }),
                                    (0, M.jsx)(`button`, {
                                      type: `button`,
                                      className: `panel-view-all-link`,
                                      onClick: () => S(`My Routes`),
                                      children: `View All →`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `upcoming-bus-list`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `upcoming-bus-item`,
                                      children: [
                                        (0, M.jsx)(`div`, {
                                          className: `route-circle-badge circle-green`,
                                          children: `A`,
                                        }),
                                        (0, M.jsxs)(`div`, {
                                          className: `upcoming-item-details`,
                                          children: [
                                            (0, M.jsxs)(`div`, {
                                              className: `upcoming-item-top`,
                                              children: [
                                                (0, M.jsx)(`strong`, {
                                                  children: `Route A`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  className: `route-path-text`,
                                                  children: `(City → CDGI Main Gate)`,
                                                }),
                                              ],
                                            }),
                                            (0, M.jsxs)(`div`, {
                                              className: `upcoming-time-pills`,
                                              children: [
                                                (0, M.jsx)(`span`, {
                                                  children: `8:10 AM`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  children: `9:20 AM`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  children: `11:30 AM`,
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, M.jsx)(_e, {
                                          size: 15,
                                          className: `item-arrow`,
                                        }),
                                      ],
                                    }),
                                    (0, M.jsxs)(`div`, {
                                      className: `upcoming-bus-item`,
                                      children: [
                                        (0, M.jsx)(`div`, {
                                          className: `route-circle-badge circle-blue`,
                                          children: `B`,
                                        }),
                                        (0, M.jsxs)(`div`, {
                                          className: `upcoming-item-details`,
                                          children: [
                                            (0, M.jsxs)(`div`, {
                                              className: `upcoming-item-top`,
                                              children: [
                                                (0, M.jsx)(`strong`, {
                                                  children: `Route B`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  className: `route-path-text`,
                                                  children: `(Hostels → Academic Block)`,
                                                }),
                                              ],
                                            }),
                                            (0, M.jsxs)(`div`, {
                                              className: `upcoming-time-pills`,
                                              children: [
                                                (0, M.jsx)(`span`, {
                                                  children: `8:25 AM`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  children: `10:15 AM`,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  children: `12:40 PM`,
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, M.jsx)(_e, {
                                          size: 15,
                                          className: `item-arrow`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `view-all-routes-btn`,
                                  onClick: () => S(`My Routes`),
                                  children: [
                                    (0, M.jsx)(Me, { size: 16 }),
                                    (0, M.jsx)(`span`, {
                                      children: `View All Routes`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `panel-white-card notifications-card`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-header-row`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `panel-simple-title`,
                                      children: [
                                        (0, M.jsx)(xe, {
                                          size: 16,
                                          color: `#005A50`,
                                        }),
                                        (0, M.jsx)(`h4`, {
                                          children: `Recent Notifications`,
                                        }),
                                      ],
                                    }),
                                    (0, M.jsx)(`button`, {
                                      type: `button`,
                                      className: `panel-view-all-link`,
                                      onClick: () => S(`Notifications`),
                                      children: `View All →`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `recent-notif-list`,
                                  children: d.map((e) =>
                                    (0, M.jsxs)(
                                      `div`,
                                      {
                                        className: `recent-notif-item`,
                                        children: [
                                          (0, M.jsx)(`div`, {
                                            className: `notif-icon-circle ${e.iconColor}`,
                                            children: e.letter,
                                          }),
                                          (0, M.jsxs)(`div`, {
                                            className: `recent-notif-details`,
                                            children: [
                                              (0, M.jsx)(`strong`, {
                                                children: e.title,
                                              }),
                                              (0, M.jsx)(`p`, {
                                                children: e.desc,
                                              }),
                                            ],
                                          }),
                                          (0, M.jsx)(_e, {
                                            size: 14,
                                            className: `item-arrow`,
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `student-bottom-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-card-quick`,
                          children: [
                            (0, M.jsx)(`div`, {
                              className: `panel-header-row`,
                              children: (0, M.jsxs)(`div`, {
                                className: `panel-simple-title`,
                                children: [
                                  (0, M.jsx)(Mt, {
                                    size: 16,
                                    color: `#005A50`,
                                  }),
                                  (0, M.jsx)(`h4`, {
                                    children: `Quick Actions`,
                                  }),
                                ],
                              }),
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `quick-actions-2x2`,
                              children: [
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `quick-tile tile-mint`,
                                  onClick: () => S(`Live Tracking`),
                                  children: [
                                    (0, M.jsx)(le, { size: 22 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Track Live Bus`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `quick-tile tile-sky`,
                                  onClick: () => S(`My Routes`),
                                  children: [
                                    (0, M.jsx)(Me, { size: 22 }),
                                    (0, M.jsx)(`span`, {
                                      children: `View My Routes`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `quick-tile tile-peach`,
                                  onClick: () => S(`Notifications`),
                                  children: [
                                    (0, M.jsx)(se, { size: 22 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Notifications`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `quick-tile tile-purple`,
                                  onClick: () => S(`Live Tracking`),
                                  children: [
                                    (0, M.jsx)(Je, { size: 22 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Campus Map`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-card-schedule`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-header-row`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-simple-title`,
                                  children: [
                                    (0, M.jsx)(de, {
                                      size: 16,
                                      color: `#005A50`,
                                    }),
                                    (0, M.jsx)(`h4`, {
                                      children: `My Today's Schedule`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `panel-view-all-link`,
                                  onClick: () => S(`Settings`),
                                  children: `View All →`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `schedule-items-list`,
                              children: rn.map((e, t) =>
                                (0, M.jsxs)(
                                  `div`,
                                  {
                                    className: `schedule-row-item`,
                                    children: [
                                      (0, M.jsx)(`span`, {
                                        className: `schedule-bullet ${e.color}`,
                                      }),
                                      (0, M.jsx)(`span`, {
                                        className: `schedule-time-text`,
                                        children: e.time,
                                      }),
                                      (0, M.jsx)(`strong`, {
                                        className: `schedule-subject-name`,
                                        children: e.subject,
                                      }),
                                      (0, M.jsxs)(`span`, {
                                        className: `schedule-room-badge`,
                                        children: [`(`, e.room, `)`],
                                      }),
                                    ],
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-card-promo`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `promo-bus-photo-wrapper`,
                              children: [
                                (0, M.jsx)(`img`, {
                                  src: `/assets/cdgi-formal-gate-bus.jpg`,
                                  alt: `CDGI Green Bus`,
                                  className: `promo-bus-image`,
                                  onError: (e) => {
                                    e.target.src = `/assets/cdgi-gate-hd.jpg`;
                                  },
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `promo-script-header`,
                                  children: [
                                    (0, M.jsx)(`em`, { children: `Safe Ride` }),
                                    (0, M.jsx)(`span`, {
                                      children: `Happy Campus!`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `promo-bus-badge`,
                                  children: (0, M.jsx)(le, {
                                    size: 18,
                                    color: `#005A50`,
                                  }),
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `promo-quote-body`,
                              children: [
                                (0, M.jsx)(`p`, {
                                  children: `"Because every journey brings you closer to your dreams."`,
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `promo-footer-brand`,
                                  children: [
                                    (0, M.jsx)(`span`, {
                                      children: `CampusRide`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      className: `divider`,
                                      children: `|`,
                                    }),
                                    (0, M.jsx)(`span`, { children: `CDGI` }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              r === `Live Tracking` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-container`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsx)(`h2`, {
                          children: `📍 Live Transit Map & Radar`,
                        }),
                        (0, M.jsx)(`button`, {
                          type: `button`,
                          className: `subpage-back-btn`,
                          onClick: () => S(`Dashboard`),
                          children: `← Back to Dashboard`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      style: { padding: `16px` },
                      children: (0, M.jsx)(Qt, { routeId: 1, height: `520px` }),
                    }),
                  ],
                }),
              r === `My Routes` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-container`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsxs)(`h2`, {
                              children: [
                                `🔀 Official CDGI Transit Routes (`,
                                N.length,
                                ` Routes • 380+ Stops)`,
                              ],
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                color: `#64748b`,
                                fontSize: `12.5px`,
                                margin: `4px 0 0`,
                              },
                              children: `Connected to official transit database: Indore, Mhow, Dewas, Sanawad, Pithampur & Dhar`,
                            }),
                          ],
                        }),
                        (0, M.jsx)(`button`, {
                          type: `button`,
                          className: `subpage-back-btn`,
                          onClick: () => S(`Dashboard`),
                          children: `← Back to Dashboard`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `subpage-routes-grid`,
                      children: N.map((e) =>
                        (0, M.jsxs)(
                          `div`,
                          {
                            className: `panel-white-card`,
                            style: { padding: `18px` },
                            children: [
                              (0, M.jsxs)(`div`, {
                                style: {
                                  display: `flex`,
                                  justifyContent: `space-between`,
                                  alignItems: `center`,
                                  marginBottom: `8px`,
                                },
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    style: {
                                      display: `flex`,
                                      alignItems: `center`,
                                      gap: `8px`,
                                    },
                                    children: [
                                      (0, M.jsx)(`span`, {
                                        className: `route-badge-pill`,
                                        children: e.busNumber,
                                      }),
                                      (0, M.jsx)(`h3`, {
                                        style: { margin: 0, fontSize: `15px` },
                                        children: e.routeName,
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`span`, {
                                    className: `stops-count-pill`,
                                    children: [e.totalStops, ` Stops`],
                                  }),
                                ],
                              }),
                              (0, M.jsxs)(`p`, {
                                style: {
                                  color: `#005A50`,
                                  fontWeight: 700,
                                  margin: `6px 0 2px`,
                                  fontSize: `13px`,
                                },
                                children: [`Driver: `, e.driverName],
                              }),
                              (0, M.jsxs)(`p`, {
                                style: {
                                  color: `#64748b`,
                                  fontSize: `12px`,
                                  margin: `0 0 10px`,
                                },
                                children: [
                                  (0, M.jsx)(`strong`, { children: `Route:` }),
                                  ` `,
                                  e.origin,
                                  ` ➔ CDGI Main Gate (Arrival: 08:45 AM | Departure: 03:00 PM)`,
                                ],
                              }),
                              (0, M.jsxs)(`details`, {
                                style: { marginTop: `10px`, fontSize: `12px` },
                                children: [
                                  (0, M.jsxs)(`summary`, {
                                    style: {
                                      cursor: `pointer`,
                                      fontWeight: 700,
                                      color: `#005A50`,
                                    },
                                    children: [
                                      `View All `,
                                      (e.stops || []).length,
                                      ` Stops & Pickup Timings ▾`,
                                    ],
                                  }),
                                  (0, M.jsx)(`div`, {
                                    className: `route-stops-scroll-list`,
                                    children: (e.stops || []).map((e, t) =>
                                      (0, M.jsxs)(
                                        `div`,
                                        {
                                          className: `route-stop-row-item`,
                                          children: [
                                            (0, M.jsxs)(`span`, {
                                              children: [
                                                e.stopNumber || t + 1,
                                                `. `,
                                                e.name,
                                              ],
                                            }),
                                            (0, M.jsx)(`span`, {
                                              className: `stop-time-tag`,
                                              children:
                                                e.morningPickup || `08:00 AM`,
                                            }),
                                          ],
                                        },
                                        t,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                  ],
                }),
              r === `Notifications` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-container`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsx)(`h2`, {
                          children: `🔔 Real-time Notifications & Alerts`,
                        }),
                        (0, M.jsx)(`button`, {
                          type: `button`,
                          className: `subpage-back-btn`,
                          onClick: () => S(`Dashboard`),
                          children: `← Back to Dashboard`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      style: { padding: `20px` },
                      children: d.map((e) =>
                        (0, M.jsxs)(
                          `div`,
                          {
                            style: {
                              display: `flex`,
                              alignItems: `center`,
                              gap: `14px`,
                              padding: `12px 0`,
                              borderBottom: `1px solid #f1f5f9`,
                            },
                            children: [
                              (0, M.jsx)(`div`, {
                                className: `notif-icon-circle ${e.iconColor}`,
                                children: e.letter,
                              }),
                              (0, M.jsxs)(`div`, {
                                children: [
                                  (0, M.jsx)(`strong`, { children: e.title }),
                                  (0, M.jsx)(`p`, {
                                    style: {
                                      fontSize: `12px`,
                                      color: `#64748b`,
                                    },
                                    children: e.desc,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                  ],
                }),
              r === `Settings` &&
                (0, M.jsx)($t, {
                  user: e,
                  onLogout: t,
                  onBack: () => S(`Dashboard`),
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var sn = `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80`,
  cn = {
    buses: Ht,
    routes: N,
    stops: Ut.slice(0, 50),
    students: [
      {
        id: 1,
        studentId: `CDGI1001`,
        name: `Riya Sharma`,
        department: `CSE - 2nd Year`,
        bus: `Bus #6`,
      },
      {
        id: 2,
        studentId: `CDGI1002`,
        name: `Aarav Patel`,
        department: `IT - 3rd Year`,
        bus: `Bus #1`,
      },
      {
        id: 3,
        studentId: `CDGI1003`,
        name: `Ananya Jain`,
        department: `ECE - 1st Year`,
        bus: `Bus #4`,
      },
      {
        id: 4,
        studentId: `CDGI1004`,
        name: `Harsh Gawde`,
        department: `AI & DS - 3rd Year`,
        bus: `Bus #4`,
      },
    ],
    activities: [
      {
        id: 1,
        title: `Bus #4 (NATTHU SINGH) reached Main Gate`,
        detail: `Route 4 • 2 min ago`,
        type: `bus`,
        color: `green`,
      },
      {
        id: 2,
        title: `Bus #2 (MR. JAVED) delayed by 5 mins at Regal Sqr`,
        detail: `Route 2 • 12 min ago`,
        type: `alert`,
        color: `orange`,
      },
      {
        id: 3,
        title: `Student Riya Sharma boarded Bus #6 at Palasia`,
        detail: `Route 6 • 18 min ago`,
        type: `student`,
        color: `blue`,
      },
      {
        id: 4,
        title: `Bus #7 (MR. MADAN) entered Kampel`,
        detail: `Route 7 • 25 min ago`,
        type: `bus`,
        color: `green`,
      },
    ],
    recentNotifications: [
      {
        id: 1,
        title: `Maintenance required for Bus #7 (MR. MADAN)`,
        detail: `Engine check scheduled • 1 hr ago`,
        icon: At,
        color: `red`,
      },
      {
        id: 2,
        title: `Route 3 (MR. ASHU) Morning Schedule Active`,
        detail: `Vijay Nagar to CDGI Main Gate • 3 hrs ago`,
        icon: it,
        color: `green`,
      },
      {
        id: 3,
        title: `Route 12 (MR. AZHAR KHAN) Traffic Advisory`,
        detail: `Bada Ganpati route normal • 5 hrs ago`,
        icon: Xe,
        color: `blue`,
      },
      {
        id: 4,
        title: `Reminder: Fuel refill for Bus #5 (MR. MUNNALAL)`,
        detail: `Due in 2 days • 6 hrs ago`,
        icon: Oe,
        color: `orange`,
      },
    ],
  };
function ln({ user: e, onLogout: t, onSwitchToStudent: n }) {
  let [r, i] = (0, _.useState)(`dashboard`),
    [a, o] = (0, _.useState)(cn),
    [s, c] = (0, _.useState)(``),
    [l, u] = (0, _.useState)(4),
    [d, f] = (0, _.useState)(1),
    [p, m] = (0, _.useState)(!1),
    [h, g] = (0, _.useState)(null),
    [v, y] = (0, _.useState)(``),
    [b, x] = (0, _.useState)({
      number: ``,
      driver: ``,
      route: `Route A`,
      location: `CDGI Main Gate`,
      status: `On Time`,
    }),
    [S, C] = (0, _.useState)({
      name: ``,
      start: ``,
      destination: ``,
      stops: 5,
    }),
    [w, T] = (0, _.useState)({ title: ``, detail: `Broadcast to all campus` }),
    ee = e?.name || `Admin`,
    E = (e) => {
      (y(e), setTimeout(() => y(``), 3e3));
    };
  (0, _.useMemo)(
    () => a.buses.find((e) => e.id === l) || a.buses[3] || a.buses[0],
    [a.buses, l],
  );
  let te = (0, _.useMemo)(() => {
    if (!s.trim()) return a.buses.slice(0, 6);
    let e = s.toLowerCase().trim();
    return a.buses.filter((t) => {
      let n = String(t.number || ``).toLowerCase(),
        r = String(t.driver || ``).toLowerCase(),
        i = String(t.route || ``).toLowerCase(),
        a = String(t.location || ``).toLowerCase();
      return n.includes(e) || r.includes(e) || i.includes(e) || a.includes(e);
    });
  }, [a.buses, s]);
  return (0, M.jsxs)(`div`, {
    className: `admin-portal-app`,
    children: [
      (0, M.jsxs)(`aside`, {
        className: `admin-sidebar`,
        children: [
          (0, M.jsx)(`div`, {
            className: `sidebar-brand-wrapper`,
            children: (0, M.jsx)(It, { size: `normal`, showSubtitle: !0 }),
          }),
          (0, M.jsx)(`nav`, {
            className: `admin-nav-list`,
            children: [
              { id: `dashboard`, label: `Dashboard`, icon: Be },
              { id: `tracking`, label: `Live Tracking`, icon: Ke },
              { id: `routes`, label: `Routes`, icon: ut },
              { id: `buses`, label: `Buses`, icon: le },
              { id: `stops`, label: `Stops`, icon: Ke },
              { id: `students`, label: `Students`, icon: Ot },
              {
                id: `notifications`,
                label: `Notifications`,
                icon: se,
                badge: 3,
              },
              { id: `reports`, label: `Reports`, icon: pe },
              { id: `settings`, label: `Settings`, icon: gt },
            ].map(({ id: e, label: t, icon: n, badge: a }) =>
              (0, M.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `admin-nav-item ${r === e ? `active` : ``}`,
                  onClick: () => i(e),
                  children: [
                    (0, M.jsx)(n, { size: 18 }),
                    (0, M.jsx)(`span`, { children: t }),
                    a &&
                      (0, M.jsx)(`span`, {
                        className: `nav-red-badge`,
                        children: a,
                      }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, M.jsxs)(`div`, {
            className: `admin-sidebar-footer`,
            children: [
              (0, M.jsx)(`div`, {
                className: `footer-sketch-container`,
                children: (0, M.jsx)(`img`, {
                  src: `/assets/cdgi-illustration.png`,
                  alt: `Chameli Devi Group of Institutions`,
                  className: `footer-building-sketch`,
                  onError: (e) => {
                    e.target.style.display = `none`;
                  },
                }),
              }),
              (0, M.jsx)(`strong`, {
                className: `footer-college-title`,
                children: `Chameli Devi Group of Institutions`,
              }),
              (0, M.jsx)(`span`, {
                className: `footer-subtext`,
                children: `Better Connectivity for a Smarter Campus`,
              }),
            ],
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `admin-main-area`,
        children: [
          (0, M.jsxs)(`header`, {
            className: `admin-topbar`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `admin-search-box`,
                children: [
                  (0, M.jsx)(mt, { size: 17, className: `search-icon` }),
                  (0, M.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search buses, routes, stops, or students...`,
                    value: s,
                    onChange: (e) => c(e.target.value),
                  }),
                ],
              }),
              (0, M.jsxs)(`div`, {
                className: `topbar-user-section`,
                children: [
                  n &&
                    (0, M.jsxs)(`button`, {
                      type: `button`,
                      className: `role-switcher-pill-btn`,
                      onClick: n,
                      title: `Switch to Student Dashboard View`,
                      children: [
                        (0, M.jsx)(Pe, { size: 15 }),
                        (0, M.jsx)(`span`, { children: `Student View` }),
                      ],
                    }),
                  (0, M.jsxs)(`button`, {
                    type: `button`,
                    className: `topbar-bell-btn`,
                    onClick: () => i(`notifications`),
                    title: `Notifications`,
                    children: [
                      (0, M.jsx)(se, { size: 20 }),
                      (0, M.jsx)(`span`, {
                        className: `bell-badge-count`,
                        children: `3`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `user-profile-widget`,
                    onClick: () => m(!p),
                    children: [
                      (0, M.jsx)(`img`, {
                        src: sn,
                        alt: `Admin`,
                        className: `user-profile-avatar`,
                      }),
                      (0, M.jsxs)(`div`, {
                        className: `user-profile-details`,
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `user-profile-name`,
                            children: `Admin`,
                          }),
                          (0, M.jsx)(`span`, {
                            className: `user-profile-role`,
                            children: `CDGI Admin`,
                          }),
                        ],
                      }),
                      (0, M.jsx)(he, {
                        size: 14,
                        className: `profile-chevron`,
                      }),
                      p &&
                        (0, M.jsxs)(`div`, {
                          className: `profile-dropdown-menu`,
                          onClick: (e) => e.stopPropagation(),
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `profile-dropdown-info`,
                              children: [
                                (0, M.jsx)(`strong`, {
                                  children: `CDGI Administrator`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `admin@cdgi.edu.in`,
                                }),
                                (0, M.jsx)(`small`, {
                                  children: `Fleet & Operations Control`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`hr`, {}),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              onClick: () => i(`settings`),
                              children: [
                                (0, M.jsx)(gt, { size: 15 }),
                                ` System Settings`,
                              ],
                            }),
                            n &&
                              (0, M.jsxs)(`button`, {
                                type: `button`,
                                onClick: n,
                                children: [
                                  (0, M.jsx)(Pe, { size: 15 }),
                                  ` Switch to Student View`,
                                ],
                              }),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              className: `menu-logout-btn`,
                              onClick: t,
                              children: [
                                (0, M.jsx)(We, { size: 15 }),
                                ` Sign Out`,
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, M.jsxs)(`main`, {
            className: `admin-dashboard-body`,
            children: [
              v &&
                (0, M.jsxs)(`div`, {
                  className: `admin-toast-banner`,
                  children: [
                    (0, M.jsx)(ye, { size: 16 }),
                    (0, M.jsx)(`span`, { children: v }),
                  ],
                }),
              r === `dashboard` &&
                (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `admin-welcome-row`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `welcome-left`,
                          children: [
                            (0, M.jsxs)(`h2`, {
                              children: [`👋 Welcome Back, `, ee, `!`],
                            }),
                            (0, M.jsx)(`p`, {
                              children: `Here's what's happening with CampusRide today.`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `admin-date-badge`,
                          children: [
                            (0, M.jsx)(xe, { size: 14 }),
                            (0, M.jsx)(`span`, {
                              children: `12 Oct 2026, Mon, 10:24 AM`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `admin-kpi-row`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `admin-kpi-card kpi-mint`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-box mint-box`,
                                  children: (0, M.jsx)(le, {
                                    size: 22,
                                    color: `#005A50`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Total Buses`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-number`,
                              children: a.buses.length,
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `kpi-subtext`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `active-dot green`,
                                }),
                                ` `,
                                a.buses.filter((e) => e.status === `On Time`)
                                  .length,
                                ` Active `,
                                (0, M.jsx)(`span`, {
                                  className: `sep`,
                                  children: `|`,
                                }),
                                ` `,
                                a.buses.filter((e) => e.status !== `On Time`)
                                  .length,
                                ` In Maintenance`,
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `admin-kpi-card kpi-sky`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-box sky-box`,
                                  children: (0, M.jsx)(ut, {
                                    size: 22,
                                    color: `#0284c7`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Total Routes`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-number`,
                              children: a.routes.length,
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `kpi-subtext`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `active-dot blue`,
                                }),
                                ` `,
                                a.routes.length - 1,
                                ` Active `,
                                (0, M.jsx)(`span`, {
                                  className: `sep`,
                                  children: `|`,
                                }),
                                ` 1 Planned`,
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `admin-kpi-card kpi-peach`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-box peach-box`,
                                  children: (0, M.jsx)(Ke, {
                                    size: 22,
                                    color: `#ea580c`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Total Stops`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-number`,
                              children: Wt.totalStops,
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `kpi-subtext`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `active-dot orange`,
                                }),
                                ` `,
                                Wt.totalStops - 12,
                                ` Active `,
                                (0, M.jsx)(`span`, {
                                  className: `sep`,
                                  children: `|`,
                                }),
                                ` 12 Inactive`,
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `admin-kpi-card kpi-purple`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-box purple-box`,
                                  children: (0, M.jsx)(Ot, {
                                    size: 22,
                                    color: `#7c3aed`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Registered Students`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-number`,
                              children: `2,480`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `kpi-subtext growth`,
                              children: (0, M.jsx)(`span`, {
                                children: `+12% from last month ↗`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `admin-middle-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `admin-map-card panel-white-card`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-header-row`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-simple-title`,
                                  children: [
                                    (0, M.jsx)(Ke, {
                                      size: 17,
                                      color: `#005A50`,
                                    }),
                                    (0, M.jsx)(`h4`, {
                                      children: `Live Bus Tracking`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `map-status-legend-pills`,
                                  children: [
                                    (0, M.jsxs)(`span`, {
                                      className: `status-pill-entry`,
                                      children: [
                                        (0, M.jsx)(`i`, {
                                          className: `dot green`,
                                        }),
                                        ` On Time`,
                                      ],
                                    }),
                                    (0, M.jsxs)(`span`, {
                                      className: `status-pill-entry`,
                                      children: [
                                        (0, M.jsx)(`i`, {
                                          className: `dot yellow`,
                                        }),
                                        ` Delayed`,
                                      ],
                                    }),
                                    (0, M.jsxs)(`span`, {
                                      className: `status-pill-entry`,
                                      children: [
                                        (0, M.jsx)(`i`, {
                                          className: `dot red`,
                                        }),
                                        ` Offline`,
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, M.jsx)(Qt, { height: `410px` }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `admin-middle-right`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-white-card activity-card`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-header-row`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `panel-simple-title`,
                                      children: [
                                        (0, M.jsx)(se, {
                                          size: 16,
                                          color: `#005A50`,
                                        }),
                                        (0, M.jsx)(`h4`, {
                                          children: `Live Activity`,
                                        }),
                                      ],
                                    }),
                                    (0, M.jsx)(`button`, {
                                      type: `button`,
                                      className: `panel-view-all-link`,
                                      onClick: () => i(`tracking`),
                                      children: `View All`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `admin-activity-list`,
                                  children: a.activities.map((e) =>
                                    (0, M.jsxs)(
                                      `div`,
                                      {
                                        className: `admin-activity-item`,
                                        children: [
                                          (0, M.jsxs)(`div`, {
                                            className: `act-icon-box ${e.color}`,
                                            children: [
                                              e.type === `bus` &&
                                                (0, M.jsx)(le, { size: 14 }),
                                              e.type === `alert` &&
                                                (0, M.jsx)(St, { size: 14 }),
                                              e.type === `student` &&
                                                (0, M.jsx)(Et, { size: 14 }),
                                            ],
                                          }),
                                          (0, M.jsxs)(`div`, {
                                            className: `act-details`,
                                            children: [
                                              (0, M.jsx)(`strong`, {
                                                children: e.title,
                                              }),
                                              (0, M.jsx)(`p`, {
                                                children: e.detail,
                                              }),
                                            ],
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `panel-white-card performance-card`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-header-row`,
                                  children: [
                                    (0, M.jsxs)(`div`, {
                                      className: `panel-simple-title`,
                                      children: [
                                        (0, M.jsx)(pe, {
                                          size: 16,
                                          color: `#005A50`,
                                        }),
                                        (0, M.jsx)(`h4`, {
                                          children: `Route Performance`,
                                        }),
                                      ],
                                    }),
                                    (0, M.jsx)(`span`, {
                                      className: `perf-dropdown-tag`,
                                      children: `Last 7 Days ▾`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `route-perf-bars`,
                                  children: a.routes.slice(0, 4).map((e, t) => {
                                    let n =
                                        e.routeName ||
                                        e.name ||
                                        `Route ${t + 1}`,
                                      r = e.origin || e.start || `Indore`,
                                      i = e.destination || `CDGI`,
                                      a = e.performance || 95 - t * 4;
                                    return (0, M.jsxs)(
                                      `div`,
                                      {
                                        className: `perf-bar-entry`,
                                        children: [
                                          (0, M.jsxs)(`div`, {
                                            className: `perf-bar-label-row`,
                                            children: [
                                              (0, M.jsxs)(`span`, {
                                                className: `route-label-name`,
                                                children: [
                                                  n,
                                                  ` `,
                                                  (0, M.jsxs)(`small`, {
                                                    children: [
                                                      `(`,
                                                      r,
                                                      ` → `,
                                                      i,
                                                      `)`,
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, M.jsxs)(`strong`, {
                                                className: `route-label-percent`,
                                                children: [a, `%`],
                                              }),
                                            ],
                                          }),
                                          (0, M.jsx)(`div`, {
                                            className: `perf-bar-track`,
                                            children: (0, M.jsx)(`div`, {
                                              className: `perf-bar-fill bar-${t}`,
                                              style: { width: `${a}%` },
                                            }),
                                          }),
                                        ],
                                      },
                                      e.id || t,
                                    );
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `admin-bottom-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-buses-table-card`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-header-row`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-simple-title`,
                                  children: [
                                    (0, M.jsx)(le, {
                                      size: 16,
                                      color: `#005A50`,
                                    }),
                                    (0, M.jsx)(`h4`, {
                                      children: `Recent Buses`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `panel-view-all-link`,
                                  onClick: () => i(`buses`),
                                  children: `View All`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `table-responsive`,
                              children: (0, M.jsxs)(`table`, {
                                className: `admin-recent-table`,
                                children: [
                                  (0, M.jsx)(`thead`, {
                                    children: (0, M.jsxs)(`tr`, {
                                      children: [
                                        (0, M.jsx)(`th`, {
                                          children: `Bus No.`,
                                        }),
                                        (0, M.jsx)(`th`, { children: `Route` }),
                                        (0, M.jsx)(`th`, {
                                          children: `Current Location`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Status`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Last Updated`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  (0, M.jsx)(`tbody`, {
                                    children: te.map((e) =>
                                      (0, M.jsxs)(
                                        `tr`,
                                        {
                                          children: [
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`strong`, {
                                                children: e.number,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: e.route,
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: e.location,
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`span`, {
                                                className: `status-tag ${e.status === `On Time` ? `tag-green` : e.status === `Delayed` ? `tag-yellow` : `tag-gray`}`,
                                                children: e.status,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: e.time,
                                            }),
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-quick-actions-card`,
                          children: [
                            (0, M.jsx)(`div`, {
                              className: `panel-header-row`,
                              children: (0, M.jsxs)(`div`, {
                                className: `panel-simple-title`,
                                children: [
                                  (0, M.jsx)(Mt, {
                                    size: 16,
                                    color: `#005A50`,
                                  }),
                                  (0, M.jsx)(`h4`, {
                                    children: `Quick Actions`,
                                  }),
                                ],
                              }),
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `admin-quick-2x2`,
                              children: [
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `admin-qa-btn qa-mint`,
                                  onClick: () => g(`bus`),
                                  children: [
                                    (0, M.jsx)(le, { size: 20 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Add New Bus`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `admin-qa-btn qa-sky`,
                                  onClick: () => g(`route`),
                                  children: [
                                    (0, M.jsx)(ut, { size: 20 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Add Route`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `admin-qa-btn qa-purple`,
                                  onClick: () => g(`stop`),
                                  children: [
                                    (0, M.jsx)(Ke, { size: 20 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Add Stop`,
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `admin-qa-btn qa-peach`,
                                  onClick: () => g(`notification`),
                                  children: [
                                    (0, M.jsx)(se, { size: 20 }),
                                    (0, M.jsx)(`span`, {
                                      children: `Send Notification`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `admin-connected-promo`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `promo-text-side`,
                                  children: [
                                    (0, M.jsx)(`strong`, {
                                      children: `Keep Students Connected`,
                                    }),
                                    (0, M.jsx)(`p`, {
                                      children: `Track • Notify • Ensure Safety`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `promo-bus-art`,
                                  children: `🚌`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card bottom-notifications-card`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-header-row`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-simple-title`,
                                  children: [
                                    (0, M.jsx)(se, {
                                      size: 16,
                                      color: `#005A50`,
                                    }),
                                    (0, M.jsx)(`h4`, {
                                      children: `Recent Notifications`,
                                    }),
                                  ],
                                }),
                                (0, M.jsx)(`button`, {
                                  type: `button`,
                                  className: `panel-view-all-link`,
                                  onClick: () => i(`notifications`),
                                  children: `View All`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `admin-notif-column`,
                              children: a.recentNotifications.map((e) => {
                                let t = e.icon;
                                return (0, M.jsxs)(
                                  `div`,
                                  {
                                    className: `admin-notif-entry`,
                                    children: [
                                      (0, M.jsx)(`div`, {
                                        className: `notif-icon-box ${e.color}`,
                                        children: (0, M.jsx)(t, { size: 14 }),
                                      }),
                                      (0, M.jsxs)(`div`, {
                                        className: `notif-entry-text`,
                                        children: [
                                          (0, M.jsx)(`strong`, {
                                            children: e.title,
                                          }),
                                          (0, M.jsx)(`p`, {
                                            children: e.detail,
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  e.id,
                                );
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              r === `buses` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsx)(`h2`, {
                          children: `🚌 Fleet & Vehicle Management`,
                        }),
                        (0, M.jsxs)(`button`, {
                          type: `button`,
                          className: `btn-primary-admin`,
                          onClick: () => g(`bus`),
                          children: [(0, M.jsx)(it, { size: 16 }), ` Add Bus`],
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `admin-recent-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Bus Number` }),
                                (0, M.jsx)(`th`, { children: `Driver` }),
                                (0, M.jsx)(`th`, {
                                  children: `Assigned Route`,
                                }),
                                (0, M.jsx)(`th`, { children: `Location` }),
                                (0, M.jsx)(`th`, { children: `Status` }),
                                (0, M.jsx)(`th`, { children: `Actions` }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: a.buses.map((e) =>
                              (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: e.number,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, { children: e.driver }),
                                    (0, M.jsx)(`td`, { children: e.route }),
                                    (0, M.jsx)(`td`, { children: e.location }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        className: `status-tag ${e.status === `On Time` ? `tag-green` : e.status === `Delayed` ? `tag-yellow` : `tag-gray`}`,
                                        children: e.status,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`button`, {
                                        type: `button`,
                                        style: {
                                          background: `transparent`,
                                          border: `none`,
                                          color: `#dc2626`,
                                          cursor: `pointer`,
                                        },
                                        onClick: () => {
                                          (o((t) => ({
                                            ...t,
                                            buses: t.buses.filter(
                                              (t) => t.id !== e.id,
                                            ),
                                          })),
                                            E(`Removed ${e.number}`));
                                        },
                                        children: (0, M.jsx)(bt, { size: 15 }),
                                      }),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              r === `tracking` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`h2`, {
                              children: `📍 Live Campus Fleet Tracking`,
                            }),
                            (0, M.jsxs)(`p`, {
                              style: {
                                color: `#64748b`,
                                fontSize: `13px`,
                                margin: `4px 0 0`,
                              },
                              children: [
                                `Real-time GPS monitor across `,
                                a.buses.length,
                                ` active CDGI transit buses`,
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsx)(`button`, {
                          type: `button`,
                          className: `btn-primary-admin`,
                          onClick: () => i(`dashboard`),
                          children: `← Back to Dashboard`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      style: { marginBottom: `20px`, padding: `16px` },
                      children: (0, M.jsx)(Qt, { height: `500px` }),
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `panel-white-card`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          style: { margin: `0 0 14px`, fontSize: `15px` },
                          children: `Fleet Telemetry Status`,
                        }),
                        (0, M.jsx)(`div`, {
                          style: {
                            display: `grid`,
                            gridTemplateColumns: `repeat(auto-fill, minmax(280px, 1fr))`,
                            gap: `14px`,
                          },
                          children: a.buses.map((e) =>
                            (0, M.jsxs)(
                              `div`,
                              {
                                style: {
                                  border: `1px solid #e2e8f0`,
                                  borderRadius: `10px`,
                                  padding: `14px`,
                                  background: `#fafbfc`,
                                },
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    style: {
                                      display: `flex`,
                                      justifyContent: `space-between`,
                                      alignItems: `center`,
                                      marginBottom: `8px`,
                                    },
                                    children: [
                                      (0, M.jsx)(`strong`, {
                                        style: {
                                          color: `#005A50`,
                                          fontSize: `15px`,
                                        },
                                        children: e.number,
                                      }),
                                      (0, M.jsx)(`span`, {
                                        className: `status-tag ${e.status === `On Time` ? `tag-green` : `tag-yellow`}`,
                                        children: e.status,
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`p`, {
                                    style: {
                                      margin: `4px 0`,
                                      fontSize: `13px`,
                                      color: `#1e293b`,
                                    },
                                    children: [
                                      (0, M.jsx)(`strong`, {
                                        children: `Driver:`,
                                      }),
                                      ` `,
                                      e.driver,
                                    ],
                                  }),
                                  (0, M.jsxs)(`p`, {
                                    style: {
                                      margin: `4px 0`,
                                      fontSize: `12px`,
                                      color: `#64748b`,
                                    },
                                    children: [
                                      (0, M.jsx)(`strong`, {
                                        children: `Route:`,
                                      }),
                                      ` `,
                                      e.route,
                                    ],
                                  }),
                                  (0, M.jsxs)(`p`, {
                                    style: {
                                      margin: `4px 0`,
                                      fontSize: `12px`,
                                      color: `#64748b`,
                                    },
                                    children: [
                                      (0, M.jsx)(`strong`, {
                                        children: `Current Location:`,
                                      }),
                                      ` `,
                                      e.location,
                                    ],
                                  }),
                                  (0, M.jsxs)(`p`, {
                                    style: {
                                      margin: `4px 0`,
                                      fontSize: `11px`,
                                      color: `#94a3b8`,
                                    },
                                    children: [
                                      `Arrival: `,
                                      e.time || `08:45 AM`,
                                    ],
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              r === `routes` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsxs)(`h2`, {
                              children: [
                                `🔀 Campus Transit Routes (`,
                                a.routes.length,
                                ` Active Routes)`,
                              ],
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                color: `#64748b`,
                                fontSize: `13px`,
                                margin: `4px 0 0`,
                              },
                              children: `Connected to Official CDGI Indore Bus Transit Timetable`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`button`, {
                          type: `button`,
                          className: `btn-primary-admin`,
                          onClick: () => g(`route`),
                          children: [
                            (0, M.jsx)(it, { size: 16 }),
                            ` Add Route`,
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `admin-recent-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Route Name` }),
                                (0, M.jsx)(`th`, {
                                  children: `Starting Point`,
                                }),
                                (0, M.jsx)(`th`, { children: `Destination` }),
                                (0, M.jsx)(`th`, { children: `Total Stops` }),
                                (0, M.jsx)(`th`, { children: `Performance` }),
                                (0, M.jsx)(`th`, { children: `Status` }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: a.routes.map((e, t) => {
                              let n = e.routeName || e.name || `Route ${t + 1}`,
                                r = e.origin || e.start || `Start`,
                                i = e.destination || `CDGI`,
                                a = Array.isArray(e.stops)
                                  ? e.stops.length
                                  : e.totalStops || e.stops || 0,
                                o = e.performance || 94 - ((t * 3) % 15);
                              return (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: n,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, { children: r }),
                                    (0, M.jsx)(`td`, { children: i }),
                                    (0, M.jsxs)(`td`, {
                                      children: [a, ` stops`],
                                    }),
                                    (0, M.jsxs)(`td`, {
                                      children: [o, `% on-time`],
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        className: `status-tag tag-green`,
                                        children: e.status || `Active`,
                                      }),
                                    }),
                                  ],
                                },
                                e.id || t,
                              );
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              r === `stops` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsxs)(`div`, {
                        children: [
                          (0, M.jsxs)(`h2`, {
                            children: [
                              `📍 Transit Stops Database (`,
                              Ut.length,
                              ` Official Stops)`,
                            ],
                          }),
                          (0, M.jsx)(`p`, {
                            style: {
                              color: `#64748b`,
                              fontSize: `13px`,
                              margin: `4px 0 0`,
                            },
                            children: `Full pickup and drop-off coverage across Indore, Mhow, Dewas, Sanawad, Pithampur & Dhar`,
                          }),
                        ],
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `admin-recent-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Stop #` }),
                                (0, M.jsx)(`th`, {
                                  children: `Stop Location / Landmark`,
                                }),
                                (0, M.jsx)(`th`, {
                                  children: `Assigned Route`,
                                }),
                                (0, M.jsx)(`th`, { children: `Assigned Bus` }),
                                (0, M.jsx)(`th`, { children: `Driver Name` }),
                                (0, M.jsx)(`th`, {
                                  children: `Morning Pickup`,
                                }),
                                (0, M.jsx)(`th`, {
                                  children: `Evening Dropoff`,
                                }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: Ut.slice(0, 50).map((e, t) =>
                              (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsxs)(`strong`, {
                                        children: [`#`, t + 1],
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        style: {
                                          fontWeight: 600,
                                          color: `#0f172a`,
                                        },
                                        children: e.stopName,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        className: `status-tag tag-blue`,
                                        children: e.routeName,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: e.busNumber,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: e.driverName,
                                    }),
                                    (0, M.jsx)(`td`, {
                                      style: {
                                        color: `#005A50`,
                                        fontWeight: 600,
                                      },
                                      children: e.morningPickup,
                                    }),
                                    (0, M.jsx)(`td`, {
                                      style: {
                                        color: `#f26a21`,
                                        fontWeight: 600,
                                      },
                                      children: e.eveningDropoff,
                                    }),
                                  ],
                                },
                                e.id || t,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              r === `reports` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`h2`, {
                              children: `📊 Fleet Analytics & Operations Report`,
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                color: `#64748b`,
                                fontSize: `13px`,
                                margin: `4px 0 0`,
                              },
                              children: `Transit performance metrics and ridership analytics for CDGI Campus`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`button`, {
                          type: `button`,
                          className: `btn-primary-admin`,
                          onClick: () => window.print(),
                          children: [
                            (0, M.jsx)(j, { size: 16 }),
                            ` Export Report`,
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))`,
                        gap: `16px`,
                        marginBottom: `20px`,
                      },
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(`span`, {
                              style: { fontSize: `12px`, color: `#64748b` },
                              children: `Total Active Routes`,
                            }),
                            (0, M.jsx)(`h3`, {
                              style: {
                                fontSize: `28px`,
                                color: `#005A50`,
                                margin: `8px 0 4px`,
                              },
                              children: Wt.totalRoutes,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#059669` },
                              children: `100% Operational`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(`span`, {
                              style: { fontSize: `12px`, color: `#64748b` },
                              children: `Total Transit Stops`,
                            }),
                            (0, M.jsx)(`h3`, {
                              style: {
                                fontSize: `28px`,
                                color: `#0284c7`,
                                margin: `8px 0 4px`,
                              },
                              children: Wt.totalStops,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#64748b` },
                              children: `Covering entire Indore Metro`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(`span`, {
                              style: { fontSize: `12px`, color: `#64748b` },
                              children: `Fleet Capacity`,
                            }),
                            (0, M.jsx)(`h3`, {
                              style: {
                                fontSize: `28px`,
                                color: `#f59e0b`,
                                margin: `8px 0 4px`,
                              },
                              children: Wt.totalCapacity,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#64748b` },
                              children: `Seats per shift`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(`span`, {
                              style: { fontSize: `12px`, color: `#64748b` },
                              children: `Avg On-Time Rate`,
                            }),
                            (0, M.jsx)(`h3`, {
                              style: {
                                fontSize: `28px`,
                                color: `#10b981`,
                                margin: `8px 0 4px`,
                              },
                              children: `96.4%`,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#059669` },
                              children: `+2.1% from last month`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `panel-white-card`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          style: { margin: `0 0 16px`, fontSize: `15px` },
                          children: `Route Reliability Matrix`,
                        }),
                        (0, M.jsxs)(`table`, {
                          className: `admin-recent-table`,
                          children: [
                            (0, M.jsx)(`thead`, {
                              children: (0, M.jsxs)(`tr`, {
                                children: [
                                  (0, M.jsx)(`th`, { children: `Route` }),
                                  (0, M.jsx)(`th`, {
                                    children: `Starting Origin`,
                                  }),
                                  (0, M.jsx)(`th`, { children: `Stops` }),
                                  (0, M.jsx)(`th`, {
                                    children: `Punctuality Rate`,
                                  }),
                                  (0, M.jsx)(`th`, {
                                    children: `Avg Ridership`,
                                  }),
                                ],
                              }),
                            }),
                            (0, M.jsx)(`tbody`, {
                              children: a.routes
                                .slice(0, 10)
                                .map((e, t) =>
                                  (0, M.jsxs)(
                                    `tr`,
                                    {
                                      children: [
                                        (0, M.jsx)(`td`, {
                                          children: (0, M.jsx)(`strong`, {
                                            children: e.routeName || e.name,
                                          }),
                                        }),
                                        (0, M.jsx)(`td`, {
                                          children: e.origin || e.start,
                                        }),
                                        (0, M.jsx)(`td`, {
                                          children: Array.isArray(e.stops)
                                            ? e.stops.length
                                            : e.totalStops || e.stops || 0,
                                        }),
                                        (0, M.jsx)(`td`, {
                                          children: (0, M.jsxs)(`div`, {
                                            style: {
                                              display: `flex`,
                                              alignItems: `center`,
                                              gap: `8px`,
                                            },
                                            children: [
                                              (0, M.jsx)(`div`, {
                                                style: {
                                                  width: `80px`,
                                                  height: `6px`,
                                                  background: `#e2e8f0`,
                                                  borderRadius: `3px`,
                                                },
                                                children: (0, M.jsx)(`div`, {
                                                  style: {
                                                    width: `${92 + (t % 6)}%`,
                                                    height: `100%`,
                                                    background: `#005A50`,
                                                    borderRadius: `3px`,
                                                  },
                                                }),
                                              }),
                                              (0, M.jsxs)(`span`, {
                                                children: [92 + (t % 6), `%`],
                                              }),
                                            ],
                                          }),
                                        }),
                                        (0, M.jsxs)(`td`, {
                                          children: [
                                            38 + (t % 5),
                                            ` / 42 seats`,
                                          ],
                                        }),
                                      ],
                                    },
                                    e.id || t,
                                  ),
                                ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              r === `notifications` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `subpage-header`,
                      children: [
                        (0, M.jsx)(`h2`, {
                          children: `🔔 Broadcast Announcements`,
                        }),
                        (0, M.jsxs)(`button`, {
                          type: `button`,
                          className: `btn-primary-admin`,
                          onClick: () => g(`notification`),
                          children: [
                            (0, M.jsx)(it, { size: 16 }),
                            ` New Broadcast`,
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: a.recentNotifications.map((e) =>
                        (0, M.jsxs)(
                          `div`,
                          {
                            style: {
                              display: `flex`,
                              alignItems: `center`,
                              gap: `12px`,
                              padding: `14px 0`,
                              borderBottom: `1px solid #f1f5f9`,
                            },
                            children: [
                              (0, M.jsx)(`div`, {
                                className: `notif-icon-box ${e.color}`,
                                style: { width: `32px`, height: `32px` },
                                children: (0, M.jsx)(e.icon, { size: 16 }),
                              }),
                              (0, M.jsxs)(`div`, {
                                children: [
                                  (0, M.jsx)(`strong`, {
                                    style: { fontSize: `13.5px` },
                                    children: e.title,
                                  }),
                                  (0, M.jsx)(`p`, {
                                    style: {
                                      fontSize: `12px`,
                                      color: `#64748b`,
                                    },
                                    children: e.detail,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                  ],
                }),
              r === `students` &&
                (0, M.jsxs)(`div`, {
                  className: `subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsx)(`h2`, {
                        children: `👥 Registered Students (Transit Passes)`,
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `admin-recent-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Student ID` }),
                                (0, M.jsx)(`th`, { children: `Full Name` }),
                                (0, M.jsx)(`th`, {
                                  children: `Department / Year`,
                                }),
                                (0, M.jsx)(`th`, { children: `Assigned Bus` }),
                                (0, M.jsx)(`th`, { children: `Pass Status` }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: a.students.map((e) =>
                              (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: e.studentId,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, { children: e.name }),
                                    (0, M.jsx)(`td`, {
                                      children: e.department,
                                    }),
                                    (0, M.jsx)(`td`, { children: e.bus }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        className: `status-tag tag-green`,
                                        children: `Verified`,
                                      }),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              r === `settings` &&
                (0, M.jsx)($t, {
                  user: e,
                  onLogout: t,
                  onBack: () => i(`dashboard`),
                }),
            ],
          }),
        ],
      }),
      h === `bus` &&
        (0, M.jsx)(`div`, {
          className: `admin-modal-backdrop`,
          onClick: () => g(null),
          children: (0, M.jsxs)(`div`, {
            className: `admin-modal-card`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, M.jsx)(`h3`, { children: `Add New Bus` }),
              (0, M.jsxs)(`form`, {
                onSubmit: (e) => {
                  if ((e.preventDefault(), !b.number)) return;
                  let t = {
                    id: Date.now(),
                    number: b.number,
                    driver: b.driver || `Assigned Driver`,
                    route: b.route,
                    location: b.location,
                    status: b.status,
                    time: `Just now`,
                    x: 350,
                    y: 200,
                  };
                  (o((e) => ({ ...e, buses: [t, ...e.buses] })),
                    g(null),
                    E(`Added ${b.number} successfully!`),
                    x({
                      number: ``,
                      driver: ``,
                      route: `Route A`,
                      location: `CDGI Main Gate`,
                      status: `On Time`,
                    }));
                },
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, {
                        children: `Bus Number (e.g. Bus #9)`,
                      }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: b.number,
                        onChange: (e) => x({ ...b, number: e.target.value }),
                        placeholder: `Bus #9`,
                        required: !0,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Driver Name` }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: b.driver,
                        onChange: (e) => x({ ...b, driver: e.target.value }),
                        placeholder: `Driver Name`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Assigned Route` }),
                      (0, M.jsxs)(`select`, {
                        value: b.route,
                        onChange: (e) => x({ ...b, route: e.target.value }),
                        children: [
                          (0, M.jsx)(`option`, {
                            value: `Route A`,
                            children: `Route A (City → CDGI Main Gate)`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Route B`,
                            children: `Route B (Hostels → Academic Block)`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Route C`,
                            children: `Route C (Boarding → CDGI)`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Route D`,
                            children: `Route D (Main Gate → Hostels)`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-actions`,
                    children: [
                      (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn-cancel`,
                        onClick: () => g(null),
                        children: `Cancel`,
                      }),
                      (0, M.jsx)(`button`, {
                        type: `submit`,
                        className: `btn-submit`,
                        children: `Add Bus`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      h === `route` &&
        (0, M.jsx)(`div`, {
          className: `admin-modal-backdrop`,
          onClick: () => g(null),
          children: (0, M.jsxs)(`div`, {
            className: `admin-modal-card`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, M.jsx)(`h3`, { children: `Add New Route` }),
              (0, M.jsxs)(`form`, {
                onSubmit: (e) => {
                  if ((e.preventDefault(), !S.name)) return;
                  let t = {
                    id: Date.now(),
                    name: S.name,
                    routeName: S.name,
                    start: S.start || `Campus`,
                    origin: S.start || `Campus`,
                    destination: S.destination || `City`,
                    stops: Number(S.stops) || 5,
                    totalStops: Number(S.stops) || 5,
                    performance: 90,
                    status: `Active`,
                  };
                  (o((e) => ({ ...e, routes: [...e.routes, t] })),
                    g(null),
                    E(`Added ${S.name} successfully!`));
                },
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, {
                        children: `Route Name (e.g. Route F)`,
                      }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: S.name,
                        onChange: (e) => C({ ...S, name: e.target.value }),
                        placeholder: `Route F`,
                        required: !0,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Start Point` }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: S.start,
                        onChange: (e) => C({ ...S, start: e.target.value }),
                        placeholder: `e.g. Rajwada`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Destination` }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: S.destination,
                        onChange: (e) =>
                          C({ ...S, destination: e.target.value }),
                        placeholder: `CDGI Main Gate`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-actions`,
                    children: [
                      (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn-cancel`,
                        onClick: () => g(null),
                        children: `Cancel`,
                      }),
                      (0, M.jsx)(`button`, {
                        type: `submit`,
                        className: `btn-submit`,
                        children: `Add Route`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      h === `notification` &&
        (0, M.jsx)(`div`, {
          className: `admin-modal-backdrop`,
          onClick: () => g(null),
          children: (0, M.jsxs)(`div`, {
            className: `admin-modal-card`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, M.jsx)(`h3`, { children: `Send Campus Transit Alert` }),
              (0, M.jsxs)(`form`, {
                onSubmit: (e) => {
                  if ((e.preventDefault(), !w.title)) return;
                  let t = {
                    id: Date.now(),
                    title: w.title,
                    detail: `${w.detail} • Just now`,
                    icon: se,
                    color: `green`,
                  };
                  (o((e) => ({
                    ...e,
                    recentNotifications: [t, ...e.recentNotifications],
                  })),
                    g(null),
                    E(`Campus Notification Broadcasted!`));
                },
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Alert Title` }),
                      (0, M.jsx)(`input`, {
                        type: `text`,
                        value: w.title,
                        onChange: (e) => T({ ...w, title: e.target.value }),
                        placeholder: `e.g. Route B Slight Delay due to Khandwa Rd Traffic`,
                        required: !0,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Audience / Target` }),
                      (0, M.jsxs)(`select`, {
                        value: w.detail,
                        onChange: (e) => T({ ...w, detail: e.target.value }),
                        children: [
                          (0, M.jsx)(`option`, {
                            value: `Broadcast to all Students`,
                            children: `All Students`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Broadcast to Drivers`,
                            children: `All Drivers`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `General Campus Alert`,
                            children: `General Campus`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-actions`,
                    children: [
                      (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn-cancel`,
                        onClick: () => g(null),
                        children: `Cancel`,
                      }),
                      (0, M.jsx)(`button`, {
                        type: `submit`,
                        className: `btn-submit`,
                        children: `Broadcast Alert`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
var un = `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`,
  dn = [
    {
      id: 101,
      name: `Harsh Gawde`,
      studentId: `CDGI2023-AI-104`,
      stop: `GANDHI NAGAR`,
      branch: `AI & DS (3rd Year)`,
      status: `Boarded`,
      time: `07:46 AM`,
    },
    {
      id: 102,
      name: `Riya Sharma`,
      studentId: `CDGI2023-CS-042`,
      stop: `KALANI NAGAR (MAIN ROAD)`,
      branch: `CSE (2nd Year)`,
      status: `Boarded`,
      time: `07:53 AM`,
    },
    {
      id: 103,
      name: `Aarav Patel`,
      studentId: `CDGI2023-IT-089`,
      stop: `SHIKSHAK NAGAR`,
      branch: `IT (3rd Year)`,
      status: `Boarded`,
      time: `07:55 AM`,
    },
    {
      id: 104,
      name: `Ananya Jain`,
      studentId: `CDGI2024-EC-015`,
      stop: `AERODRUM THANA (CITY BUS STOP)`,
      branch: `ECE (1st Year)`,
      status: `Waiting`,
      time: `-`,
    },
    {
      id: 105,
      name: `Vikram Singh`,
      studentId: `CDGI2022-ME-112`,
      stop: `RAMCHANDRA NAGAR`,
      branch: `ME (4th Year)`,
      status: `Waiting`,
      time: `-`,
    },
    {
      id: 106,
      name: `Pooja Verma`,
      studentId: `CDGI2023-CS-154`,
      stop: `HOSPITAL`,
      branch: `CSE (2nd Year)`,
      status: `Waiting`,
      time: `-`,
    },
  ];
function fn({
  user: e,
  onLogout: t,
  onSwitchToStudent: n,
  onSwitchToAdmin: r,
}) {
  let [i, a] = (0, _.useState)(`dashboard`),
    [o, s] = (0, _.useState)(1),
    [c, l] = (0, _.useState)(3),
    [u, d] = (0, _.useState)(`In Progress`),
    [f, p] = (0, _.useState)(dn),
    [m, h] = (0, _.useState)(``),
    [g, v] = (0, _.useState)(``),
    [y, b] = (0, _.useState)(!1),
    [x, S] = (0, _.useState)(!1),
    [C, w] = (0, _.useState)(`5`),
    [T, ee] = (0, _.useState)(`Traffic Congestion`),
    [E, te] = (0, _.useState)(!1),
    D = (0, _.useMemo)(() => N.find((e) => e.id === Number(o)) || N[0], [o]),
    ne = e?.name || D.driverName || `MR. SUMIT`,
    re = e?.busNumber || D.busNumber || `Bus #1`;
  e?.phone || D.driverPhone;
  let O = (e) => {
      (v(e), setTimeout(() => v(``), 3200));
    },
    ie = () => {
      if (c < D.stops.length - 1) {
        let e = c + 1;
        l(e);
        let t = D.stops[e];
        O(`Arrived at ${t.name} (Stop #${t.stopNumber})`);
      } else
        (d(`Completed`), O(`Trip Completed! Reached CDGI Central Campus.`));
    },
    oe = (e) => {
      p((t) =>
        t.map((t) => {
          if (t.id === e) {
            let e = t.status === `Boarded` ? `Waiting` : `Boarded`;
            return {
              ...t,
              status: e,
              time: e === `Boarded` ? `Just now` : `-`,
            };
          }
          return t;
        }),
      );
    },
    ce = (e) => {
      (e.preventDefault(),
        S(!1),
        O(`Broadcasted ${C} mins delay alert to all passengers.`));
    },
    ue = () => {
      (te(!0),
        O(`EMERGENCY SOS SENT to CDGI Transport Desk (+91 731 4243600)`));
    },
    de = f.filter((e) => e.status === `Boarded`).length,
    fe = D.stops[c] || D.stops[0],
    pe = D.stops[c + 1],
    me = (0, _.useMemo)(() => {
      if (!m.trim()) return f;
      let e = m.toLowerCase();
      return f.filter(
        (t) =>
          t.name.toLowerCase().includes(e) ||
          t.studentId.toLowerCase().includes(e) ||
          t.stop.toLowerCase().includes(e) ||
          t.branch.toLowerCase().includes(e),
      );
    }, [f, m]);
  return (0, M.jsxs)(`div`, {
    className: `driver-portal-app`,
    children: [
      (0, M.jsxs)(`aside`, {
        className: `driver-sidebar`,
        children: [
          (0, M.jsx)(`div`, {
            className: `driver-brand-wrapper`,
            children: (0, M.jsx)(It, { size: `normal`, showSubtitle: !0 }),
          }),
          (0, M.jsx)(`nav`, {
            className: `driver-nav-list`,
            children: [
              { id: `dashboard`, label: `Trip Dashboard`, icon: Be },
              { id: `stops`, label: `Route & Stops`, icon: ut },
              {
                id: `students`,
                label: `Passenger Manifest`,
                icon: Ot,
                badge: f.length,
              },
              { id: `inspection`, label: `Bus Health & Fuel`, icon: Ae },
              { id: `alerts`, label: `Dispatch Alerts`, icon: se, badge: 2 },
              { id: `settings`, label: `Driver Profile`, icon: vt },
            ].map(({ id: e, label: t, icon: n, badge: r }) =>
              (0, M.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `driver-nav-item ${i === e ? `active` : ``}`,
                  onClick: () => a(e),
                  children: [
                    (0, M.jsx)(n, { size: 18 }),
                    (0, M.jsx)(`span`, { children: t }),
                    r &&
                      (0, M.jsx)(`span`, {
                        className: `nav-badge-pill`,
                        children: r,
                      }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, M.jsxs)(`div`, {
            className: `driver-sidebar-footer`,
            children: [
              (0, M.jsx)(`div`, {
                className: `footer-sketch-container`,
                children: (0, M.jsx)(`img`, {
                  src: `/assets/cdgi-illustration.png`,
                  alt: `Chameli Devi Group of Institutions`,
                  className: `footer-building-sketch`,
                  onError: (e) => {
                    e.target.style.display = `none`;
                  },
                }),
              }),
              (0, M.jsx)(`strong`, {
                className: `footer-college-title`,
                children: `Chameli Devi Group of Institutions`,
              }),
              (0, M.jsx)(`span`, {
                className: `footer-subtext`,
                children: `Safe Ride • Smart Campus Transit`,
              }),
            ],
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `driver-main-area`,
        children: [
          (0, M.jsxs)(`header`, {
            className: `driver-topbar`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `driver-search-box`,
                children: [
                  (0, M.jsx)(mt, { size: 17, className: `search-icon` }),
                  (0, M.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search assigned stops, students, timings...`,
                    value: m,
                    onChange: (e) => h(e.target.value),
                  }),
                ],
              }),
              (0, M.jsxs)(`div`, {
                className: `topbar-right-actions`,
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `route-select-wrapper`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `route-select-label`,
                        children: `Active Route:`,
                      }),
                      (0, M.jsx)(`select`, {
                        value: o,
                        onChange: (e) => {
                          (s(Number(e.target.value)),
                            l(0),
                            O(`Switched to Route ${e.target.value}`));
                        },
                        className: `route-dropdown-select`,
                        children: N.slice(0, 15).map((e) =>
                          (0, M.jsxs)(
                            `option`,
                            {
                              value: e.id,
                              children: [
                                e.routeName,
                                ` (`,
                                e.origin,
                                ` ➔ CDGI) • `,
                                e.busNumber,
                              ],
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                  n &&
                    (0, M.jsxs)(`button`, {
                      type: `button`,
                      className: `role-pill-btn`,
                      onClick: n,
                      title: `Switch to Student Dashboard View`,
                      children: [
                        (0, M.jsx)(Pe, { size: 15 }),
                        (0, M.jsx)(`span`, { children: `Student View` }),
                      ],
                    }),
                  r &&
                    (0, M.jsxs)(`button`, {
                      type: `button`,
                      className: `role-pill-btn`,
                      onClick: r,
                      title: `Switch to Admin Dashboard View`,
                      children: [
                        (0, M.jsx)(vt, { size: 15 }),
                        (0, M.jsx)(`span`, { children: `Admin View` }),
                      ],
                    }),
                  (0, M.jsxs)(`button`, {
                    type: `button`,
                    className: `topbar-bell-btn`,
                    onClick: () => a(`alerts`),
                    title: `Notifications`,
                    children: [
                      (0, M.jsx)(se, { size: 20 }),
                      (0, M.jsx)(`span`, {
                        className: `bell-badge-count`,
                        children: `2`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `driver-profile-widget`,
                    onClick: () => b(!y),
                    children: [
                      (0, M.jsx)(`img`, {
                        src: un,
                        alt: ne,
                        className: `driver-avatar-img`,
                      }),
                      (0, M.jsxs)(`div`, {
                        className: `driver-profile-details`,
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `driver-profile-name`,
                            children: ne,
                          }),
                          (0, M.jsxs)(`span`, {
                            className: `driver-profile-role`,
                            children: [re, ` Pilot`],
                          }),
                        ],
                      }),
                      (0, M.jsx)(he, {
                        size: 14,
                        className: `profile-chevron`,
                      }),
                      y &&
                        (0, M.jsxs)(`div`, {
                          className: `profile-dropdown-menu`,
                          onClick: (e) => e.stopPropagation(),
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `profile-dropdown-info`,
                              children: [
                                (0, M.jsx)(`strong`, { children: ne }),
                                (0, M.jsxs)(`span`, {
                                  children: [re, ` • `, D.routeName],
                                }),
                                (0, M.jsx)(`small`, {
                                  children: `CDGI Commercial Pilot • ID: DRV-042`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`hr`, {}),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              onClick: () => a(`settings`),
                              children: [
                                (0, M.jsx)(vt, { size: 15 }),
                                ` Driver Credentials`,
                              ],
                            }),
                            (0, M.jsxs)(`button`, {
                              type: `button`,
                              className: `menu-logout-btn`,
                              onClick: t,
                              children: [
                                (0, M.jsx)(We, { size: 15 }),
                                ` Sign Out`,
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, M.jsxs)(`main`, {
            className: `driver-dashboard-body`,
            children: [
              g &&
                (0, M.jsxs)(`div`, {
                  className: `driver-toast-banner`,
                  children: [
                    (0, M.jsx)(ye, { size: 16 }),
                    (0, M.jsx)(`span`, { children: g }),
                  ],
                }),
              E &&
                (0, M.jsxs)(`div`, {
                  className: `driver-sos-banner`,
                  children: [
                    (0, M.jsx)(St, { size: 18 }),
                    (0, M.jsxs)(`div`, {
                      children: [
                        (0, M.jsx)(`strong`, {
                          children: `SOS EMERGENCY MODE ACTIVATED`,
                        }),
                        (0, M.jsx)(`p`, {
                          children: `Campus Security & Transport Head alerted with live GPS coordinates.`,
                        }),
                      ],
                    }),
                    (0, M.jsx)(`button`, {
                      type: `button`,
                      onClick: () => te(!1),
                      className: `sos-dismiss-btn`,
                      children: `Clear SOS`,
                    }),
                  ],
                }),
              i === `dashboard` &&
                (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsxs)(`section`, {
                      className: `driver-greeting-banner`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `greeting-left`,
                          children: [
                            (0, M.jsx)(`div`, {
                              className: `driver-avatar-ring`,
                              children: (0, M.jsx)(`img`, { src: un, alt: ne }),
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `greeting-text`,
                              children: [
                                (0, M.jsxs)(`h2`, {
                                  children: [
                                    `Good Morning, `,
                                    ne.split(` `)[1] || ne,
                                    ` 👋`,
                                  ],
                                }),
                                (0, M.jsxs)(`p`, {
                                  children: [
                                    `Current Assignment: `,
                                    (0, M.jsxs)(`strong`, {
                                      children: [
                                        D.routeName,
                                        ` (`,
                                        D.origin,
                                        ` ➔ CDGI Main Gate)`,
                                      ],
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`div`, {
                                  className: `greeting-tags`,
                                  children: [
                                    (0, M.jsx)(`span`, { children: re }),
                                    (0, M.jsx)(`span`, {
                                      className: `tag-separator`,
                                      children: `|`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      children: `Morning Pickup Shift`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      className: `tag-separator`,
                                      children: `|`,
                                    }),
                                    (0, M.jsx)(`span`, {
                                      className: `status-live-tag`,
                                      children: `● Live Tracking ON`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsx)(`div`, {
                          className: `greeting-right-controls`,
                          children: (0, M.jsxs)(`div`, {
                            className: `trip-hud-box`,
                            children: [
                              (0, M.jsx)(`span`, {
                                className: `hud-label`,
                                children: `Trip Status`,
                              }),
                              (0, M.jsx)(`strong`, {
                                className: `hud-status-badge ${u === `In Progress` ? `status-green` : `status-blue`}`,
                                children: u,
                              }),
                              (0, M.jsxs)(`div`, {
                                className: `hud-actions-row`,
                                children: [
                                  (0, M.jsxs)(`button`, {
                                    type: `button`,
                                    className: `btn-next-stop`,
                                    onClick: ie,
                                    disabled: u === `Completed`,
                                    children: [
                                      (0, M.jsx)(ye, { size: 16 }),
                                      (0, M.jsx)(`span`, {
                                        children:
                                          u === `Completed`
                                            ? `Trip Ended`
                                            : `Mark Next Stop`,
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`button`, {
                                    type: `button`,
                                    className: `btn-report-delay`,
                                    onClick: () => S(!0),
                                    children: [
                                      (0, M.jsx)(xe, { size: 15 }),
                                      (0, M.jsx)(`span`, {
                                        children: `Report Delay`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`section`, {
                      className: `driver-kpi-row`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `driver-kpi-card card-mint`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-wrapper mint-bg`,
                                  children: (0, M.jsx)(le, {
                                    size: 22,
                                    color: `#005A50`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Assigned Vehicle`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-main-title`,
                              children: re,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `kpi-subtext`,
                              children: `Tata Starbus • 42 Seater`,
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `kpi-footer-row`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `tag-green`,
                                  children: `Fuel: 86%`,
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `sep`,
                                  children: `•`,
                                }),
                                (0, M.jsx)(`span`, {
                                  children: `Tire: 34 PSI`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `driver-kpi-card card-sky`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-wrapper sky-bg`,
                                  children: (0, M.jsx)(ut, {
                                    size: 22,
                                    color: `#0284c7`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Active Route`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-main-title`,
                              children: D.routeName,
                            }),
                            (0, M.jsxs)(`p`, {
                              className: `kpi-subtext`,
                              children: [D.totalStops, ` Total Stops`],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `kpi-footer-row`,
                              children: (0, M.jsxs)(`span`, {
                                children: [
                                  c + 1,
                                  ` of `,
                                  D.stops.length,
                                  ` stops passed`,
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `driver-kpi-card card-purple`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-wrapper purple-bg`,
                                  children: (0, M.jsx)(Ot, {
                                    size: 22,
                                    color: `#7c3aed`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Passenger Count`,
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`h3`, {
                              className: `kpi-main-title`,
                              children: [de, ` / 42`],
                            }),
                            (0, M.jsx)(`p`, {
                              className: `kpi-subtext`,
                              children: `Students boarded on this route`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `kpi-footer-row`,
                              children: (0, M.jsxs)(`span`, {
                                className: `tag-purple`,
                                children: [42 - de, ` Seats Available`],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `driver-kpi-card card-peach`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `kpi-card-top`,
                              children: [
                                (0, M.jsx)(`div`, {
                                  className: `kpi-icon-wrapper peach-bg`,
                                  children: (0, M.jsx)(Ae, {
                                    size: 22,
                                    color: `#ea580c`,
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `kpi-label`,
                                  children: `Punctuality Score`,
                                }),
                              ],
                            }),
                            (0, M.jsx)(`h3`, {
                              className: `kpi-main-title`,
                              children: `98.4%`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `kpi-subtext`,
                              children: `On-time transit performance`,
                            }),
                            (0, M.jsx)(`div`, {
                              className: `kpi-footer-row`,
                              children: (0, M.jsx)(`span`, {
                                className: `tag-green`,
                                children: `On Schedule (ETA 8:45 AM)`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `driver-middle-grid`,
                      children: [
                        (0, M.jsx)(`div`, {
                          className: `middle-left-panel`,
                          children: (0, M.jsxs)(`div`, {
                            className: `panel-white-card`,
                            children: [
                              (0, M.jsxs)(`div`, {
                                className: `panel-header-row`,
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    className: `panel-header-title`,
                                    children: [
                                      (0, M.jsx)(`div`, {
                                        className: `panel-title-icon-box`,
                                        children: (0, M.jsx)(Qe, {
                                          size: 18,
                                          color: `#ffffff`,
                                        }),
                                      }),
                                      (0, M.jsxs)(`div`, {
                                        children: [
                                          (0, M.jsx)(`h4`, {
                                            children: `Live Route Navigation`,
                                          }),
                                          (0, M.jsxs)(`p`, {
                                            children: [
                                              D.origin,
                                              ` ➔ CDGI Main Gate (`,
                                              D.routeName,
                                              `)`,
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`div`, {
                                    className: `speed-pill`,
                                    children: [
                                      (0, M.jsx)(Ae, {
                                        size: 15,
                                        color: `#005A50`,
                                      }),
                                      (0, M.jsx)(`strong`, {
                                        children: `38 km/h`,
                                      }),
                                      (0, M.jsx)(`small`, {
                                        children: `(Speed Limit: 50)`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, M.jsx)(Qt, { routeId: o, height: `360px` }),
                              (0, M.jsxs)(`div`, {
                                className: `driver-hud-banner`,
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    className: `hud-stop-col`,
                                    children: [
                                      (0, M.jsxs)(`span`, {
                                        className: `hud-col-label`,
                                        children: [
                                          `Current Stop (# `,
                                          fe.stopNumber,
                                          `)`,
                                        ],
                                      }),
                                      (0, M.jsx)(`strong`, {
                                        className: `hud-col-title`,
                                        children: fe.name,
                                      }),
                                      (0, M.jsxs)(`span`, {
                                        className: `hud-col-time`,
                                        children: [
                                          `Scheduled Pickup: `,
                                          fe.morningPickup,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, M.jsx)(`div`, {
                                    className: `hud-arrow-sep`,
                                    children: (0, M.jsx)(ae, {
                                      size: 20,
                                      color: `#005A50`,
                                    }),
                                  }),
                                  (0, M.jsxs)(`div`, {
                                    className: `hud-stop-col`,
                                    children: [
                                      (0, M.jsx)(`span`, {
                                        className: `hud-col-label`,
                                        children: `Next Stop`,
                                      }),
                                      (0, M.jsx)(`strong`, {
                                        className: `hud-col-title`,
                                        children: pe
                                          ? pe.name
                                          : `CDGI Central Gate`,
                                      }),
                                      (0, M.jsxs)(`span`, {
                                        className: `hud-col-time`,
                                        children: [
                                          `Est. Arrival: `,
                                          pe ? pe.morningPickup : `08:45 AM`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`button`, {
                                    type: `button`,
                                    className: `btn-confirm-stop`,
                                    onClick: ie,
                                    children: [
                                      (0, M.jsx)(ye, { size: 16 }),
                                      (0, M.jsx)(`span`, {
                                        children: `Arrived & Advance`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        (0, M.jsx)(`div`, {
                          className: `middle-right-panel`,
                          children: (0, M.jsxs)(`div`, {
                            className: `panel-white-card stops-checklist-card`,
                            children: [
                              (0, M.jsxs)(`div`, {
                                className: `panel-header-row`,
                                children: [
                                  (0, M.jsxs)(`div`, {
                                    className: `panel-simple-title`,
                                    children: [
                                      (0, M.jsx)(xe, {
                                        size: 16,
                                        color: `#005A50`,
                                      }),
                                      (0, M.jsx)(`h4`, {
                                        children: `Route Stop Timetable`,
                                      }),
                                    ],
                                  }),
                                  (0, M.jsxs)(`span`, {
                                    className: `stop-count-pill`,
                                    children: [D.stops.length, ` Stops`],
                                  }),
                                ],
                              }),
                              (0, M.jsx)(`div`, {
                                className: `driver-stops-scroll-list`,
                                children: D.stops.map((e, t) => {
                                  let n = t < c,
                                    r = t === c;
                                  return (0, M.jsxs)(
                                    `div`,
                                    {
                                      className: `driver-stop-entry ${n ? `passed` : r ? `current` : `upcoming`}`,
                                      children: [
                                        (0, M.jsxs)(`div`, {
                                          className: `stop-marker-column`,
                                          children: [
                                            (0, M.jsx)(`div`, {
                                              className: `stop-marker-dot`,
                                              children: n ? `✓` : e.stopNumber,
                                            }),
                                            t < D.stops.length - 1 &&
                                              (0, M.jsx)(`div`, {
                                                className: `stop-timeline-line`,
                                              }),
                                          ],
                                        }),
                                        (0, M.jsxs)(`div`, {
                                          className: `stop-info-body`,
                                          children: [
                                            (0, M.jsxs)(`div`, {
                                              className: `stop-info-top`,
                                              children: [
                                                (0, M.jsx)(`strong`, {
                                                  children: e.name,
                                                }),
                                                (0, M.jsx)(`span`, {
                                                  className: `stop-pickup-badge`,
                                                  children: e.morningPickup,
                                                }),
                                              ],
                                            }),
                                            (0, M.jsxs)(`div`, {
                                              className: `stop-info-sub`,
                                              children: [
                                                (0, M.jsxs)(`small`, {
                                                  children: [
                                                    `Evening Drop: `,
                                                    e.eveningDropoff,
                                                  ],
                                                }),
                                                r &&
                                                  (0, M.jsx)(`span`, {
                                                    className: `badge-current-now`,
                                                    children: `Active Stop`,
                                                  }),
                                                n &&
                                                  (0, M.jsx)(`span`, {
                                                    className: `badge-passed`,
                                                    children: `Completed`,
                                                  }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    e.stopNumber,
                                  );
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `driver-bottom-grid`,
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card passenger-manifest-card`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              className: `panel-header-row`,
                              children: [
                                (0, M.jsxs)(`div`, {
                                  className: `panel-simple-title`,
                                  children: [
                                    (0, M.jsx)(Ot, {
                                      size: 16,
                                      color: `#005A50`,
                                    }),
                                    (0, M.jsxs)(`h4`, {
                                      children: [
                                        `Student Passenger Roster (`,
                                        me.length,
                                        `)`,
                                      ],
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`span`, {
                                  className: `roster-boarded-count`,
                                  children: [de, ` Boarded`],
                                }),
                              ],
                            }),
                            (0, M.jsx)(`div`, {
                              className: `table-responsive-wrap`,
                              children: (0, M.jsxs)(`table`, {
                                className: `driver-roster-table`,
                                children: [
                                  (0, M.jsx)(`thead`, {
                                    children: (0, M.jsxs)(`tr`, {
                                      children: [
                                        (0, M.jsx)(`th`, {
                                          children: `Student Name`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `College ID`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Boarding Stop`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Department`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Status`,
                                        }),
                                        (0, M.jsx)(`th`, {
                                          children: `Action`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  (0, M.jsx)(`tbody`, {
                                    children: me.map((e) =>
                                      (0, M.jsxs)(
                                        `tr`,
                                        {
                                          children: [
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`strong`, {
                                                children: e.name,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`code`, {
                                                children: e.studentId,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: e.stop,
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`small`, {
                                                children: e.branch,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`span`, {
                                                className: `status-pill ${e.status === `Boarded` ? `pill-green` : `pill-orange`}`,
                                                children: e.status,
                                              }),
                                            }),
                                            (0, M.jsx)(`td`, {
                                              children: (0, M.jsx)(`button`, {
                                                type: `button`,
                                                className: `btn-toggle-boarding ${e.status === `Boarded` ? `btn-unboard` : `btn-board`}`,
                                                onClick: () => oe(e.id),
                                                children:
                                                  e.status === `Boarded`
                                                    ? `Mark Absent`
                                                    : `Board Student`,
                                              }),
                                            }),
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card driver-actions-card`,
                          children: [
                            (0, M.jsx)(`div`, {
                              className: `panel-header-row`,
                              children: (0, M.jsxs)(`div`, {
                                className: `panel-simple-title`,
                                children: [
                                  (0, M.jsx)(vt, {
                                    size: 16,
                                    color: `#005A50`,
                                  }),
                                  (0, M.jsx)(`h4`, {
                                    children: `Pilot Quick Actions & Safety`,
                                  }),
                                ],
                              }),
                            }),
                            (0, M.jsxs)(`div`, {
                              className: `driver-action-buttons-list`,
                              children: [
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `driver-action-tile tile-amber`,
                                  onClick: () => S(!0),
                                  children: [
                                    (0, M.jsx)(xe, { size: 20 }),
                                    (0, M.jsxs)(`div`, {
                                      children: [
                                        (0, M.jsx)(`strong`, {
                                          children: `Broadcast Delay to Students`,
                                        }),
                                        (0, M.jsx)(`small`, {
                                          children: `Send SMS & In-App alert (e.g. 5-10 min delay)`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `driver-action-tile tile-blue`,
                                  onClick: () =>
                                    O(
                                      `Traffic alert logged for Khandwa Road corridor.`,
                                    ),
                                  children: [
                                    (0, M.jsx)(ct, { size: 20 }),
                                    (0, M.jsxs)(`div`, {
                                      children: [
                                        (0, M.jsx)(`strong`, {
                                          children: `Report Road Congestion`,
                                        }),
                                        (0, M.jsx)(`small`, {
                                          children: `Notifies dispatch & suggests bypass routes`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`button`, {
                                  type: `button`,
                                  className: `driver-action-tile tile-red`,
                                  onClick: ue,
                                  children: [
                                    (0, M.jsx)(St, { size: 20 }),
                                    (0, M.jsxs)(`div`, {
                                      children: [
                                        (0, M.jsx)(`strong`, {
                                          children: `Emergency SOS Breakdown`,
                                        }),
                                        (0, M.jsx)(`small`, {
                                          children: `Direct priority call to CDGI Security (+91 731 4243600)`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              i === `stops` &&
                (0, M.jsxs)(`div`, {
                  className: `driver-subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsxs)(`div`, {
                        children: [
                          (0, M.jsxs)(`h2`, {
                            children: [`🔀 Route Timetable: `, D.routeName],
                          }),
                          (0, M.jsxs)(`p`, {
                            style: {
                              color: `#64748b`,
                              fontSize: `13px`,
                              margin: `4px 0 0`,
                            },
                            children: [
                              `Origin: `,
                              D.origin,
                              ` ➔ Destination: CDGI Main Gate (`,
                              D.totalStops,
                              ` Stops)`,
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `driver-roster-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Stop #` }),
                                (0, M.jsx)(`th`, {
                                  children: `Landmark / Stop Name`,
                                }),
                                (0, M.jsx)(`th`, {
                                  children: `Morning Pickup Time`,
                                }),
                                (0, M.jsx)(`th`, {
                                  children: `Evening Dropoff Time`,
                                }),
                                (0, M.jsx)(`th`, { children: `Status` }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: D.stops.map((e, t) =>
                              (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsxs)(`strong`, {
                                        children: [`#`, e.stopNumber],
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: e.name,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      style: {
                                        color: `#005A50`,
                                        fontWeight: 700,
                                      },
                                      children: e.morningPickup,
                                    }),
                                    (0, M.jsx)(`td`, {
                                      style: {
                                        color: `#F26A21`,
                                        fontWeight: 700,
                                      },
                                      children: e.eveningDropoff,
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children:
                                        t < c
                                          ? (0, M.jsx)(`span`, {
                                              className: `status-pill pill-green`,
                                              children: `Passed`,
                                            })
                                          : t === c
                                            ? (0, M.jsx)(`span`, {
                                                className: `status-pill pill-orange`,
                                                children: `Active Stop`,
                                              })
                                            : (0, M.jsx)(`span`, {
                                                className: `status-pill`,
                                                style: {
                                                  background: `#f1f5f9`,
                                                  color: `#64748b`,
                                                },
                                                children: `Scheduled`,
                                              }),
                                    }),
                                  ],
                                },
                                e.stopNumber,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              i === `students` &&
                (0, M.jsxs)(`div`, {
                  className: `driver-subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsxs)(`div`, {
                        children: [
                          (0, M.jsx)(`h2`, {
                            children: `👥 Full Passenger Attendance Roster`,
                          }),
                          (0, M.jsxs)(`p`, {
                            style: {
                              color: `#64748b`,
                              fontSize: `13px`,
                              margin: `4px 0 0`,
                            },
                            children: [re, ` Assigned Transit Pass Holders`],
                          }),
                        ],
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`table`, {
                        className: `driver-roster-table`,
                        children: [
                          (0, M.jsx)(`thead`, {
                            children: (0, M.jsxs)(`tr`, {
                              children: [
                                (0, M.jsx)(`th`, { children: `Student Name` }),
                                (0, M.jsx)(`th`, { children: `Roll Number` }),
                                (0, M.jsx)(`th`, { children: `Branch & Year` }),
                                (0, M.jsx)(`th`, { children: `Boarding Stop` }),
                                (0, M.jsx)(`th`, { children: `Status` }),
                                (0, M.jsx)(`th`, { children: `Action` }),
                              ],
                            }),
                          }),
                          (0, M.jsx)(`tbody`, {
                            children: f.map((e) =>
                              (0, M.jsxs)(
                                `tr`,
                                {
                                  children: [
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`strong`, {
                                        children: e.name,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`code`, {
                                        children: e.studentId,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, { children: e.branch }),
                                    (0, M.jsx)(`td`, { children: e.stop }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`span`, {
                                        className: `status-pill ${e.status === `Boarded` ? `pill-green` : `pill-orange`}`,
                                        children: e.status,
                                      }),
                                    }),
                                    (0, M.jsx)(`td`, {
                                      children: (0, M.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn-toggle-boarding ${e.status === `Boarded` ? `btn-unboard` : `btn-board`}`,
                                        onClick: () => oe(e.id),
                                        children:
                                          e.status === `Boarded`
                                            ? `Mark Absent`
                                            : `Board Student`,
                                      }),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              i === `inspection` &&
                (0, M.jsxs)(`div`, {
                  className: `driver-subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsxs)(`div`, {
                        children: [
                          (0, M.jsx)(`h2`, {
                            children: `🔧 Pre-Trip Vehicle Inspection Checklist`,
                          }),
                          (0, M.jsxs)(`p`, {
                            style: {
                              color: `#64748b`,
                              fontSize: `13px`,
                              margin: `4px 0 0`,
                            },
                            children: [
                              `Daily Safety Audit for `,
                              re,
                              ` (Tata Starbus 42-Seater)`,
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, M.jsxs)(`div`, {
                      style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(auto-fit, minmax(240px, 1fr))`,
                        gap: `16px`,
                        marginBottom: `20px`,
                      },
                      children: [
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(Oe, { size: 24, color: `#005A50` }),
                            (0, M.jsx)(`h4`, {
                              style: { margin: `8px 0 4px`, fontSize: `14px` },
                              children: `Diesel Fuel Tank`,
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                fontSize: `24px`,
                                fontWeight: 800,
                                color: `#005A50`,
                                margin: 0,
                              },
                              children: `86%`,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#059669` },
                              children: `Sufficient for 180 km`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(Ae, { size: 24, color: `#0284c7` }),
                            (0, M.jsx)(`h4`, {
                              style: { margin: `8px 0 4px`, fontSize: `14px` },
                              children: `Tire Pressure`,
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                fontSize: `24px`,
                                fontWeight: 800,
                                color: `#0284c7`,
                                margin: 0,
                              },
                              children: `34 PSI`,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#059669` },
                              children: `All 6 tires nominal`,
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `panel-white-card`,
                          style: { padding: `16px` },
                          children: [
                            (0, M.jsx)(At, { size: 24, color: `#F26A21` }),
                            (0, M.jsx)(`h4`, {
                              style: { margin: `8px 0 4px`, fontSize: `14px` },
                              children: `Engine & Brakes`,
                            }),
                            (0, M.jsx)(`p`, {
                              style: {
                                fontSize: `24px`,
                                fontWeight: 800,
                                color: `#059669`,
                                margin: 0,
                              },
                              children: `PASSED`,
                            }),
                            (0, M.jsx)(`small`, {
                              style: { color: `#64748b` },
                              children: `Serviced 3 days ago`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: `panel-white-card`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          style: { margin: `0 0 14px` },
                          children: `Safety Verification Items`,
                        }),
                        (0, M.jsxs)(`div`, {
                          style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: `12px`,
                          },
                          children: [
                            (0, M.jsxs)(`label`, {
                              style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: `10px`,
                              },
                              children: [
                                (0, M.jsx)(`input`, {
                                  type: `checkbox`,
                                  defaultChecked: !0,
                                }),
                                ` First Aid Kit & Emergency Medical Kit Verified`,
                              ],
                            }),
                            (0, M.jsxs)(`label`, {
                              style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: `10px`,
                              },
                              children: [
                                (0, M.jsx)(`input`, {
                                  type: `checkbox`,
                                  defaultChecked: !0,
                                }),
                                ` Fire Extinguisher (CO2 2kg) Inspected & Charged`,
                              ],
                            }),
                            (0, M.jsxs)(`label`, {
                              style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: `10px`,
                              },
                              children: [
                                (0, M.jsx)(`input`, {
                                  type: `checkbox`,
                                  defaultChecked: !0,
                                }),
                                ` GPS Tracking Transponder Connected to CDGI Server`,
                              ],
                            }),
                            (0, M.jsxs)(`label`, {
                              style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: `10px`,
                              },
                              children: [
                                (0, M.jsx)(`input`, {
                                  type: `checkbox`,
                                  defaultChecked: !0,
                                }),
                                ` Emergency Exit Doors Unlocked & Tested`,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              i === `alerts` &&
                (0, M.jsxs)(`div`, {
                  className: `driver-subpage-panel`,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: `subpage-header`,
                      children: (0, M.jsx)(`h2`, {
                        children: `🔔 Dispatch & Traffic Announcements`,
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `panel-white-card`,
                      children: (0, M.jsxs)(`div`, {
                        style: {
                          display: `flex`,
                          flexDirection: `column`,
                          gap: `14px`,
                        },
                        children: [
                          (0, M.jsxs)(`div`, {
                            style: {
                              padding: `14px`,
                              borderLeft: `4px solid #005A50`,
                              background: `#f8fafc`,
                              borderRadius: `4px`,
                            },
                            children: [
                              (0, M.jsx)(`strong`, {
                                children: `Route 1 Morning Transit Operational`,
                              }),
                              (0, M.jsx)(`p`, {
                                style: {
                                  margin: `4px 0 0`,
                                  fontSize: `13px`,
                                  color: `#64748b`,
                                },
                                children: `All 10 stops active. Follow standard pickup schedule.`,
                              }),
                            ],
                          }),
                          (0, M.jsxs)(`div`, {
                            style: {
                              padding: `14px`,
                              borderLeft: `4px solid #F26A21`,
                              background: `#fff7ed`,
                              borderRadius: `4px`,
                            },
                            children: [
                              (0, M.jsx)(`strong`, {
                                children: `Advisory: Khandwa Road Construction`,
                              }),
                              (0, M.jsx)(`p`, {
                                style: {
                                  margin: `4px 0 0`,
                                  fontSize: `13px`,
                                  color: `#64748b`,
                                },
                                children: `Expect minor 5-minute delays near Tejaji Nagar intersection.`,
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              i === `settings` &&
                (0, M.jsx)($t, {
                  user: e,
                  onLogout: t,
                  onBack: () => a(`dashboard`),
                }),
            ],
          }),
        ],
      }),
      x &&
        (0, M.jsx)(`div`, {
          className: `driver-modal-backdrop`,
          onClick: () => S(!1),
          children: (0, M.jsxs)(`div`, {
            className: `driver-modal-card`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, M.jsx)(`h3`, { children: `Broadcast Delay Alert` }),
              (0, M.jsxs)(`p`, {
                style: {
                  color: `#64748b`,
                  fontSize: `13px`,
                  margin: `4px 0 16px`,
                },
                children: [
                  `Send instant notification to all waiting students on `,
                  D.routeName,
                ],
              }),
              (0, M.jsxs)(`form`, {
                onSubmit: ce,
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, {
                        children: `Estimated Delay (Minutes)`,
                      }),
                      (0, M.jsxs)(`select`, {
                        value: C,
                        onChange: (e) => w(e.target.value),
                        children: [
                          (0, M.jsx)(`option`, {
                            value: `5`,
                            children: `5 Minutes`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `10`,
                            children: `10 Minutes`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `15`,
                            children: `15 Minutes`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `20`,
                            children: `20+ Minutes`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-input-field`,
                    children: [
                      (0, M.jsx)(`label`, { children: `Reason for Delay` }),
                      (0, M.jsxs)(`select`, {
                        value: T,
                        onChange: (e) => ee(e.target.value),
                        children: [
                          (0, M.jsx)(`option`, {
                            value: `Traffic Congestion`,
                            children: `Heavy Traffic on Khandwa Road`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Weather / Rain`,
                            children: `Rain / Low Visibility`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Minor Maintenance`,
                            children: `Tire Check / Fuel Stop`,
                          }),
                          (0, M.jsx)(`option`, {
                            value: `Road Diverted`,
                            children: `Police Route Diversion`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `modal-actions`,
                    children: [
                      (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn-cancel`,
                        onClick: () => S(!1),
                        children: `Cancel`,
                      }),
                      (0, M.jsx)(`button`, {
                        type: `submit`,
                        className: `btn-submit`,
                        children: `Broadcast Delay`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
var pn = fn,
  mn = {
    name: `Admin`,
    email: `admin@cdgi.edu.in`,
    role: `admin`,
    department: `CDGI Admin`,
    avatarUrl: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80`,
  },
  hn = {
    name: `Harsh Gawde`,
    email: `student@cdgi.edu.in`,
    role: `student`,
    department: `AI & DS | 3rd Year`,
    avatarUrl: `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80`,
  },
  gn = {
    name: `MR. SUMIT`,
    email: `driver@cdgi.edu.in`,
    role: `driver`,
    busNumber: `Bus #1`,
    route: `Route 1`,
    phone: `+91 9826014120`,
    avatarUrl: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`,
  };
function _n() {
  let [e, t] = (0, _.useState)(() => {
      try {
        let e = new URLSearchParams(window.location.search).get(`view`);
        if (e === `admin`) return mn;
        if (e === `student`) return hn;
        if (e === `driver`) return gn;
        let t = sessionStorage.getItem(`cdgi_current_user`);
        return t ? JSON.parse(t) : null;
      } catch {
        return null;
      }
    }),
    n = (e) => {
      t(e);
      try {
        sessionStorage.setItem(`cdgi_current_user`, JSON.stringify(e));
      } catch (e) {
        console.error(e);
      }
    },
    r = () => {
      t(null);
      try {
        (sessionStorage.removeItem(`cdgi_current_user`),
          window.location.search &&
            window.history.replaceState(
              {},
              document.title,
              window.location.pathname,
            ));
      } catch (e) {
        console.error(e);
      }
    },
    i = () => {
      t(hn);
      try {
        sessionStorage.setItem(`cdgi_current_user`, JSON.stringify(hn));
      } catch (e) {
        console.error(e);
      }
    },
    a = () => {
      t(mn);
      try {
        sessionStorage.setItem(`cdgi_current_user`, JSON.stringify(mn));
      } catch (e) {
        console.error(e);
      }
    };
  return e
    ? e.role === `admin`
      ? (0, M.jsx)(ln, { user: e, onLogout: r, onSwitchToStudent: i })
      : e.role === `driver`
        ? (0, M.jsx)(pn, {
            user: e,
            onLogout: r,
            onSwitchToStudent: i,
            onSwitchToAdmin: a,
          })
        : (0, M.jsx)(on, { user: e, onLogout: r, onSwitchToAdmin: a })
    : (0, M.jsx)(Lt, { onLoginSuccess: n });
}
var vn = class extends _.Component {
  constructor(e) {
    (super(e), (this.state = { hasError: !1, error: null }));
  }
  static getDerivedStateFromError(e) {
    return { hasError: !0, error: e };
  }
  componentDidCatch(e, t) {
    console.error(`CampusRide Application Error:`, e, t);
  }
  render() {
    return this.state.hasError
      ? (0, M.jsx)(`div`, {
          style: {
            minHeight: `100vh`,
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            backgroundColor: `#f8fafc`,
            padding: `24px`,
            fontFamily: `system-ui, -apple-system, sans-serif`,
          },
          children: (0, M.jsxs)(`div`, {
            style: {
              background: `#ffffff`,
              borderRadius: `16px`,
              boxShadow: `0 10px 30px rgba(0,0,0,0.08)`,
              maxWidth: `540px`,
              width: `100%`,
              padding: `32px`,
              textAlign: `center`,
              border: `1px solid #e2e8f0`,
            },
            children: [
              (0, M.jsx)(`div`, {
                style: { fontSize: `48px`, marginBottom: `16px` },
                children: `🚌`,
              }),
              (0, M.jsx)(`h2`, {
                style: {
                  color: `#0f172a`,
                  margin: `0 0 8px`,
                  fontSize: `20px`,
                },
                children: `Notice in CampusRide Portal`,
              }),
              (0, M.jsx)(`p`, {
                style: {
                  color: `#64748b`,
                  fontSize: `14px`,
                  margin: `0 0 20px`,
                },
                children: String(
                  this.state.error?.message ||
                    `An unexpected error occurred while loading this view.`,
                ),
              }),
              (0, M.jsxs)(`div`, {
                style: {
                  display: `flex`,
                  gap: `12px`,
                  justifyContent: `center`,
                },
                children: [
                  (0, M.jsx)(`button`, {
                    onClick: () => {
                      try {
                        sessionStorage.clear();
                      } catch {}
                      window.location.href = window.location.pathname;
                    },
                    style: {
                      padding: `10px 20px`,
                      backgroundColor: `#005A50`,
                      color: `#ffffff`,
                      border: `none`,
                      borderRadius: `8px`,
                      fontWeight: 600,
                      cursor: `pointer`,
                    },
                    children: `Go to Login`,
                  }),
                  (0, M.jsx)(`button`, {
                    onClick: () => window.location.reload(),
                    style: {
                      padding: `10px 20px`,
                      backgroundColor: `#f1f5f9`,
                      color: `#0f172a`,
                      border: `1px solid #cbd5e1`,
                      borderRadius: `8px`,
                      fontWeight: 600,
                      cursor: `pointer`,
                    },
                    children: `Reload Page`,
                  }),
                ],
              }),
            ],
          }),
        })
      : this.props.children;
  }
};
(0, v.createRoot)(document.getElementById(`root`)).render(
  (0, M.jsx)(_.StrictMode, {
    children: (0, M.jsx)(vn, { children: (0, M.jsx)(_n, {}) }),
  }),
);
export { o as t };

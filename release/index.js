var Sn = Object.defineProperty;
var An = (A, f, M) => f in A ? Sn(A, f, { enumerable: !0, configurable: !0, writable: !0, value: M }) : A[f] = M;
var j = (A, f, M) => (An(A, typeof f != "symbol" ? f + "" : f, M), M);
(function() {
  var A, f, M, L, Ut, zt, Ft, xt, rt, G, Ht, wt, kt, $t, it = {}, ot = [], Le = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Q = Array.isArray;
  function I(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function Tt(t) {
    t && t.parentNode && t.parentNode.removeChild(t);
  }
  function Et(t, e, n) {
    var r, i, a, o = {};
    for (a in e)
      a == "key" ? r = e[a] : a == "ref" ? i = e[a] : o[a] = e[a];
    if (arguments.length > 2 && (o.children = arguments.length > 3 ? A.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null)
      for (a in t.defaultProps)
        o[a] === void 0 && (o[a] = t.defaultProps[a]);
    return at(t, o, r, i, null);
  }
  function at(t, e, n, r, i) {
    var a = { type: t, props: e, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++M, __i: -1, __u: 0 };
    return i == null && f.vnode != null && f.vnode(a), a;
  }
  function Y(t) {
    return t.children;
  }
  function D(t, e) {
    this.props = t, this.context = e;
  }
  function F(t, e) {
    if (e == null)
      return t.__ ? F(t.__, t.__i + 1) : null;
    for (var n; e < t.__k.length; e++)
      if ((n = t.__k[e]) != null && n.__e != null)
        return n.__e;
    return typeof t.type == "function" ? F(t) : null;
  }
  function Be(t) {
    if (t.__P && t.__d) {
      var e = t.__v, n = e.__e, r = [], i = [], a = I({}, e);
      a.__v = e.__v + 1, f.vnode && f.vnode(a), Nt(t.__P, a, e, t.__n, t.__P.namespaceURI, 32 & e.__u ? [n] : null, r, n ?? F(e), !!(32 & e.__u), i), a.__v = e.__v, a.__.__k[a.__i] = a, Qt(r, a, i), e.__e = e.__ = null, a.__e != n && Ot(a);
    }
  }
  function Ot(t) {
    if ((t = t.__) != null && t.__c != null)
      return t.__e = t.__c.base = null, t.__k.some(function(e) {
        if (e != null && e.__e != null)
          return t.__e = t.__c.base = e.__e;
      }), Ot(t);
  }
  function jt(t) {
    (!t.__d && (t.__d = !0) && L.push(t) && !lt.__r++ || Ut != f.debounceRendering) && ((Ut = f.debounceRendering) || zt)(lt);
  }
  function lt() {
    try {
      for (var t, e = 1; L.length; )
        L.length > e && L.sort(Ft), t = L.shift(), e = L.length, Be(t);
    } finally {
      L.length = lt.__r = 0;
    }
  }
  function Yt(t, e, n, r, i, a, o, s, _, c, u) {
    var p, l, d, y, w, g, b = r && r.__k || ot, m = e.length;
    for (_ = Re(n, e, b, _, m), p = 0; p < m; p++)
      (d = n.__k[p]) != null && (l = d.__i != -1 && b[d.__i] || it, d.__i = p, g = Nt(t, d, l, i, a, o, s, _, c, u), y = d.__e, d.ref && l.ref != d.ref && (l.ref && St(l.ref, null, d), u.push(d.ref, d.__c || y, d)), w == null && y != null && (w = y), 4 & d.__u ? (_ = Wt(d, _, t), l.__e && (l.__e = null)) : typeof d.type == "function" && g !== void 0 ? _ = g : y && (_ = y.nextSibling), d.__u &= -7);
    return n.__e = w, _;
  }
  function Re(t, e, n, r, i) {
    var a, o, s, _, c, u = n.length, p = u, l = 0;
    for (t.__k = new Array(i), a = 0; a < i; a++)
      (o = e[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? o = t.__k[a] = at(null, o, null, null, null) : Q(o) ? o = t.__k[a] = at(Y, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? o = t.__k[a] = at(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : t.__k[a] = o, _ = a + l, o.__ = t, o.__b = t.__b + 1, s = null, (c = o.__i = Ue(o, n, _, p)) != -1 && (p--, (s = n[c]) && (s.__u |= 2)), s == null || s.__v == null ? (c == -1 && (i > u ? l-- : i < u && l++), typeof o.type != "function" && (o.__u |= 4)) : c != _ && (c == _ - 1 ? l-- : c == _ + 1 ? l++ : (c > _ ? l-- : l++, o.__u |= 4))) : t.__k[a] = null;
    if (p)
      for (a = 0; a < u; a++)
        (s = n[a]) != null && !(2 & s.__u) && (s.__e == r && (r = F(s)), Jt(s, s));
    return r;
  }
  function Wt(t, e, n) {
    var r, i;
    if (typeof t.type == "function") {
      for (r = t.__k, i = 0; r && i < r.length; i++)
        r[i] && (r[i].__ = t, e = Wt(r[i], e, n));
      return e;
    }
    t.__e != e && (e && t.type && !e.parentNode && (e = F(t)), e = n.insertBefore(t.__e, e || null));
    do
      e = e && e.nextSibling;
    while (e != null && e.nodeType == 8);
    return e;
  }
  function st(t, e) {
    return e = e || [], t == null || typeof t == "boolean" || (Q(t) ? t.some(function(n) {
      st(n, e);
    }) : e.push(t)), e;
  }
  function Ue(t, e, n, r) {
    var i, a, o, s = t.key, _ = t.type, c = e[n], u = c != null && (2 & c.__u) == 0;
    if (c === null && s == null || u && s == c.key && _ == c.type)
      return n;
    if (r > (u ? 1 : 0)) {
      for (i = n - 1, a = n + 1; i >= 0 || a < e.length; )
        if ((c = e[o = i >= 0 ? i-- : a++]) != null && !(2 & c.__u) && s == c.key && _ == c.type)
          return o;
    }
    return -1;
  }
  function qt(t, e, n) {
    e[0] == "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || Le.test(e) ? n : n + "px";
  }
  function ct(t, e, n, r, i) {
    var a, o;
    t:
      if (e == "style")
        if (typeof n == "string")
          t.style.cssText = n;
        else {
          if (typeof r == "string" && (t.style.cssText = r = ""), r)
            for (e in r)
              n && e in n || qt(t.style, e, "");
          if (n)
            for (e in n)
              r && n[e] == r[e] || qt(t.style, e, n[e]);
        }
      else if (e[0] == "o" && e[1] == "n")
        a = e != (e = e.replace(Ht, "$1")), o = e.toLowerCase(), e = o in t || e == "onFocusOut" || e == "onFocusIn" ? o.slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + a] = n, n ? r ? n[G] = r[G] : (n[G] = wt, t.addEventListener(e, a ? $t : kt, a)) : t.removeEventListener(e, a ? $t : kt, a);
      else {
        if (i == "http://www.w3.org/2000/svg")
          e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
        else if (e != "width" && e != "height" && e != "href" && e != "list" && e != "form" && e != "tabIndex" && e != "download" && e != "rowSpan" && e != "colSpan" && e != "role" && e != "popover" && e in t)
          try {
            t[e] = n ?? "";
            break t;
          } catch {
          }
        typeof n == "function" || (n == null || n === !1 && e[4] != "-" ? t.removeAttribute(e) : t.setAttribute(e, e == "popover" && n == 1 ? "" : n));
      }
  }
  function Vt(t) {
    return function(e) {
      if (this.l) {
        var n = this.l[e.type + t];
        if (e[rt] == null)
          e[rt] = wt++;
        else if (e[rt] < n[G])
          return;
        return n(f.event ? f.event(e) : e);
      }
    };
  }
  function Nt(t, e, n, r, i, a, o, s, _, c) {
    var u, p, l, d, y, w, g, b, m, x, S, E, R, yt, q, nt, v = e.type;
    if (e.constructor !== void 0)
      return null;
    128 & n.__u && (_ = !!(32 & n.__u), a = [s = e.__e = n.__e]), (u = f.__b) && u(e);
    t:
      if (typeof v == "function") {
        p = o.length;
        try {
          if (m = e.props, x = v.prototype && v.prototype.render, S = (u = v.contextType) && r[u.__c], E = u ? S ? S.props.value : u.__ : r, n.__c ? b = (l = e.__c = n.__c).__ = l.__E : (x ? e.__c = l = new v(m, E) : (e.__c = l = new D(m, E), l.constructor = v, l.render = Fe), S && S.sub(l), l.state || (l.state = {}), l.__n = r, d = l.__d = !0, l.__h = [], l._sb = []), x && l.__s == null && (l.__s = l.state), x && v.getDerivedStateFromProps != null && (l.__s == l.state && (l.__s = I({}, l.__s)), I(l.__s, v.getDerivedStateFromProps(m, l.__s))), y = l.props, w = l.state, l.__v = e, d)
            x && v.getDerivedStateFromProps == null && l.componentWillMount != null && l.componentWillMount(), x && l.componentDidMount != null && l.__h.push(l.componentDidMount);
          else {
            if (x && v.getDerivedStateFromProps == null && m !== y && l.componentWillReceiveProps != null && l.componentWillReceiveProps(m, E), e.__v == n.__v || !l.__e && l.shouldComponentUpdate != null && l.shouldComponentUpdate(m, l.__s, E) === !1) {
              e.__v != n.__v && (l.props = m, l.state = l.__s, l.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.some(function(T) {
                T && (T.__ = e);
              }), ot.push.apply(l.__h, l._sb), l._sb = [], l.__h.length && o.push(l), s = F(n);
              break t;
            }
            l.componentWillUpdate != null && l.componentWillUpdate(m, l.__s, E), x && l.componentDidUpdate != null && l.__h.push(function() {
              l.componentDidUpdate(y, w, g);
            });
          }
          if (l.context = E, l.props = m, l.__P = t, l.__e = !1, R = f.__r, yt = 0, x)
            l.state = l.__s, l.__d = !1, R && R(e), u = l.render(l.props, l.state, l.context), ot.push.apply(l.__h, l._sb), l._sb = [];
          else
            do
              l.__d = !1, R && R(e), u = l.render(l.props, l.state, l.context), l.state = l.__s;
            while (l.__d && ++yt < 25);
          l.state = l.__s, l.getChildContext != null && (r = I(I({}, r), l.getChildContext())), x && !d && l.getSnapshotBeforeUpdate != null && (g = l.getSnapshotBeforeUpdate(y, w)), q = u != null && u.type === Y && u.key == null ? Kt(u.props.children) : u, s = Yt(t, Q(q) ? q : [q], e, n, r, i, a, o, s, _, c), l.base = e.__e, e.__u &= -161, l.__h.length && o.push(l), b && (l.__E = l.__ = null);
        } catch (T) {
          if (o.length = p, e.__v = null, _ || a != null) {
            if (T.then) {
              for (e.__u |= _ ? 160 : 128; s && s.nodeType == 8 && s.nextSibling; )
                s = s.nextSibling;
              a != null && (a[a.indexOf(s)] = null), e.__e = s;
            } else if (a != null)
              for (nt = a.length; nt--; )
                Tt(a[nt]);
          } else
            e.__e = n.__e;
          e.__k == null && (e.__k = n.__k || []), T.then || Gt(e), f.__e(T, e, n);
        }
      } else
        a == null && e.__v == n.__v ? (e.__k = n.__k, e.__e = n.__e) : s = e.__e = ze(n.__e, e, n, r, i, a, o, _, c);
    return (u = f.diffed) && u(e), 128 & e.__u ? void 0 : s;
  }
  function Gt(t) {
    t && (t.__c && (t.__c.__e = !0), t.__k && t.__k.some(Gt));
  }
  function Qt(t, e, n) {
    for (var r = 0; r < n.length; r++)
      St(n[r], n[++r], n[++r]);
    f.__c && f.__c(e, t), t.some(function(i) {
      try {
        t = i.__h, i.__h = [], t.some(function(a) {
          a.call(i);
        });
      } catch (a) {
        f.__e(a, i.__v);
      }
    });
  }
  function Kt(t) {
    return typeof t != "object" || t == null || t.__b > 0 ? t : Q(t) ? t.map(Kt) : t.constructor !== void 0 ? null : I({}, t);
  }
  function ze(t, e, n, r, i, a, o, s, _) {
    var c, u, p, l, d, y, w, g = n.props || it, b = e.props, m = e.type;
    if (m == "svg" ? i = "http://www.w3.org/2000/svg" : m == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), a != null) {
      for (c = 0; c < a.length; c++)
        if ((d = a[c]) && "setAttribute" in d == !!m && (m ? d.localName == m : d.nodeType == 3)) {
          t = d, a[c] = null;
          break;
        }
    }
    if (t == null) {
      if (m == null)
        return document.createTextNode(b);
      t = document.createElementNS(i, m, b.is && b), s && (f.__m && f.__m(e, a), s = !1), a = null;
    }
    if (m == null)
      g === b || s && t.data == b || (t.data = b);
    else {
      if (a = m == "textarea" && b.defaultValue != null ? null : a && A.call(t.childNodes), !s && a != null)
        for (g = {}, c = 0; c < t.attributes.length; c++)
          g[(d = t.attributes[c]).name] = d.value;
      for (c in g)
        d = g[c], c == "dangerouslySetInnerHTML" ? p = d : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || ct(t, c, null, d, i);
      for (c in b)
        d = b[c], c == "children" ? l = d : c == "dangerouslySetInnerHTML" ? u = d : c == "value" ? y = d : c == "checked" ? w = d : s && typeof d != "function" || g[c] === d || ct(t, c, d, g[c], i);
      if (u)
        s || p && (u.__html == p.__html || u.__html == t.innerHTML) || (t.innerHTML = u.__html), e.__k = [];
      else if (p && (t.innerHTML = ""), Yt(e.type == "template" ? t.content : t, Q(l) ? l : [l], e, n, r, m == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, a, o, a ? a[0] : n.__k && F(n, 0), s, _), a != null)
        for (c = a.length; c--; )
          Tt(a[c]);
      s && m != "textarea" || (c = "value", m == "progress" && y == null ? t.removeAttribute("value") : y != null && (y !== t[c] || m == "progress" && !y || m == "option" && y != g[c]) && ct(t, c, y, g[c], i), c = "checked", w != null && w != t[c] && ct(t, c, w, g[c], i));
    }
    return t;
  }
  function St(t, e, n) {
    try {
      if (typeof t == "function") {
        var r = typeof t.__u == "function";
        r && t.__u(), r && e == null || (t.__u = t(e));
      } else
        t.current = e;
    } catch (i) {
      f.__e(i, n);
    }
  }
  function Jt(t, e, n) {
    var r, i;
    if (f.unmount && f.unmount(t), (r = t.ref) && (r.current && r.current != t.__e || St(r, null, e)), (r = t.__c) != null) {
      if (r.componentWillUnmount)
        try {
          r.componentWillUnmount();
        } catch (a) {
          f.__e(a, e);
        }
      r.base = r.__P = r.__n = null;
    }
    if (r = t.__k)
      for (i = 0; i < r.length; i++)
        r[i] && Jt(r[i], e, n || typeof t.type != "function");
    n || Tt(t.__e), t.__c = t.__ = t.__e = void 0;
  }
  function Fe(t, e, n) {
    return this.constructor(t, n);
  }
  function He(t, e, n) {
    var r, i, a, o;
    e == document && (e = document.documentElement), f.__ && f.__(t, e), i = (r = typeof n == "function") ? null : n && n.__k || e.__k, a = [], o = [], Nt(e, t = (!r && n || e).__k = Et(Y, null, [t]), i || it, it, e.namespaceURI, !r && n ? [n] : i ? null : e.firstChild ? A.call(e.childNodes) : null, a, !r && n ? n : i ? i.__e : e.firstChild, r, o), Qt(a, t, o), t.props.children = null;
  }
  A = ot.slice, f = { __e: function(t, e, n, r) {
    for (var i, a, o; e = e.__; )
      if ((i = e.__c) && !i.__)
        try {
          if ((a = i.constructor) && a.getDerivedStateFromError != null && (i.setState(a.getDerivedStateFromError(t)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(t, r || {}), o = i.__d), o)
            return i.__E = i;
        } catch (s) {
          t = s;
        }
    throw t;
  } }, M = 0, D.prototype.setState = function(t, e) {
    var n;
    n = this.__s != null && this.__s != this.state ? this.__s : this.__s = I({}, this.state), typeof t == "function" && (t = t(I({}, n), this.props)), t && I(n, t), t != null && this.__v && (e && this._sb.push(e), jt(this));
  }, D.prototype.forceUpdate = function(t) {
    this.__v && (this.__e = !0, t && this.__h.push(t), jt(this));
  }, D.prototype.render = Y, L = [], zt = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Ft = function(t, e) {
    return t.__v.__b - e.__v.__b;
  }, lt.__r = 0, xt = Math.random().toString(8), rt = "__d" + xt, G = "__a" + xt, Ht = /(PointerCapture)$|Capture$/i, wt = 0, kt = Vt(!1), $t = Vt(!0);
  var Oe = 0;
  function h(t, e, n, r, i, a) {
    e || (e = {});
    var o, s, _ = e;
    if ("ref" in _)
      for (s in _ = {}, e)
        s == "ref" ? o = e[s] : _[s] = e[s];
    var c = { type: t, props: _, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Oe, __i: -1, __u: 0, __source: i, __self: a };
    if (typeof t == "function" && (o = t.defaultProps))
      for (s in o)
        _[s] === void 0 && (_[s] = o[s]);
    return f.vnode && f.vnode(c), c;
  }
  var K, k, At, Zt, _t = 0, Xt = [], $ = f, te = $.__b, ee = $.__r, ne = $.diffed, re = $.__c, ie = $.unmount, oe = $.__;
  function Ct(t, e) {
    $.__h && $.__h(k, t, _t || e), _t = 0;
    var n = k.__H || (k.__H = { __: [], __h: [] });
    return t >= n.__.length && n.__.push({}), n.__[t];
  }
  function N(t) {
    return _t = 1, je(ce, t);
  }
  function je(t, e, n) {
    var r = Ct(K++, 2);
    if (r.t = t, !r.__c && (r.__ = [n ? n(e) : ce(void 0, e), function(s) {
      var _ = r.__N ? r.__N[0] : r.__[0], c = r.t(_, s);
      _ !== c && (r.__N = [c, r.__[1]], r.__c.setState({}));
    }], r.__c = k, !k.__f)) {
      var i = function(s, _, c) {
        if (!r.__c.__H)
          return !0;
        var u = !1, p = r.__c.props !== s;
        if (r.__c.__H.__.some(function(d) {
          if (d.__N) {
            u = !0;
            var y = d.__[0];
            d.__ = d.__N, d.__N = void 0, y !== d.__[0] && (p = !0);
          }
        }), a) {
          var l = a.call(this, s, _, c);
          return u ? l || p : l;
        }
        return !u || p;
      };
      k.__f = !0;
      var a = k.shouldComponentUpdate, o = k.componentWillUpdate;
      k.componentWillUpdate = function(s, _, c) {
        if (this.__e) {
          var u = a;
          a = void 0, i(s, _, c), a = u;
        }
        o && o.call(this, s, _, c);
      }, k.shouldComponentUpdate = i;
    }
    return r.__N || r.__;
  }
  function ae(t, e) {
    var n = Ct(K++, 3);
    !$.__s && se(n.__H, e) && (n.__ = t, n.u = e, k.__H.__h.push(n));
  }
  function Ye(t) {
    return _t = 5, We(function() {
      return { current: t };
    }, []);
  }
  function We(t, e) {
    var n = Ct(K++, 7);
    return se(n.__H, e) && (n.__ = t(), n.__H = e, n.__h = t), n.__;
  }
  function qe() {
    for (var t; t = Xt.shift(); ) {
      var e = t.__H;
      if (t.__P && e)
        try {
          e.__h.some(ut), e.__h.some(It), e.__h = [];
        } catch (n) {
          e.__h = [], $.__e(n, t.__v);
        }
    }
  }
  $.__b = function(t) {
    k = null, te && te(t);
  }, $.__ = function(t, e) {
    t && e.__k && e.__k.__m && (t.__m = e.__k.__m), oe && oe(t, e);
  }, $.__r = function(t) {
    ee && ee(t), K = 0;
    var e = (k = t.__c).__H;
    e && (At === k ? (e.__h = [], k.__h = [], e.__.some(function(n) {
      n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
    })) : (e.__h.some(ut), e.__h.some(It), e.__h = [], K = 0)), At = k;
  }, $.diffed = function(t) {
    ne && ne(t);
    var e = t.__c;
    e && e.__H && (e.__H.__h.length && (Xt.push(e) !== 1 && Zt === $.requestAnimationFrame || ((Zt = $.requestAnimationFrame) || Ve)(qe)), e.__H.__.some(function(n) {
      n.u && (n.__H = n.u, n.u = void 0);
    })), At = k = null;
  }, $.__c = function(t, e) {
    e.some(function(n) {
      try {
        n.__h.some(ut), n.__h = n.__h.filter(function(r) {
          return !r.__ || It(r);
        });
      } catch (r) {
        e.some(function(i) {
          i.__h && (i.__h = []);
        }), e = [], $.__e(r, n.__v);
      }
    }), re && re(t, e);
  }, $.unmount = function(t) {
    ie && ie(t);
    var e, n = t.__c;
    n && n.__H && (n.__H.__.some(function(r) {
      try {
        ut(r);
      } catch (i) {
        e = i;
      }
    }), n.__H = void 0, e && $.__e(e, n.__v));
  };
  var le = typeof requestAnimationFrame == "function";
  function Ve(t) {
    var e, n = function() {
      clearTimeout(r), le && cancelAnimationFrame(e), setTimeout(t);
    }, r = setTimeout(n, 35);
    le && (e = requestAnimationFrame(n));
  }
  function ut(t) {
    var e = k, n = t.__c;
    typeof n == "function" && (t.__c = void 0, n()), k = e;
  }
  function It(t) {
    var e = k;
    t.__c = t.__(), k = e;
  }
  function se(t, e) {
    return !t || t.length !== e.length || e.some(function(n, r) {
      return n !== t[r];
    });
  }
  function ce(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ge(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function _e(t, e) {
    for (var n in t)
      if (n !== "__source" && !(n in e))
        return !0;
    for (var r in e)
      if (r !== "__source" && t[r] !== e[r])
        return !0;
    return !1;
  }
  function ue(t, e) {
    this.props = t, this.context = e;
  }
  (ue.prototype = new D()).isPureReactComponent = !0, ue.prototype.shouldComponentUpdate = function(t, e) {
    return _e(this.props, t) || _e(this.state, e);
  };
  var de = f.__b;
  f.__b = function(t) {
    t.type && t.type.__f && t.ref && (t.props.ref = t.ref, t.ref = null), de && de(t);
  };
  var Qe = f.__e;
  f.__e = function(t, e, n, r) {
    if (t.then) {
      for (var i, a = e; a = a.__; )
        if ((i = a.__c) && i.__c)
          return e.__e == null && (e.__e = n.__e, e.__k = n.__k || []), i.__c(t, e);
    }
    Qe(t, e, n, r);
  };
  var pe = f.unmount;
  function fe(t, e, n) {
    return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach(function(r) {
      typeof r.__c == "function" && r.__c();
    }), t.__c.__H = null), (t = Ge({}, t)).__c != null && (t.__c.__P === n && (t.__c.__P = e), t.__c.__e = !0, t.__c = null), t.__k = t.__k && t.__k.map(function(r) {
      return fe(r, e, n);
    })), t;
  }
  function he(t, e, n) {
    return t && n && (t.__v = null, t.__k = t.__k && t.__k.map(function(r) {
      return he(r, e, n);
    }), t.__c && t.__c.__P === e && (t.__e && n.appendChild(t.__e), t.__c.__e = !0, t.__c.__P = n)), t;
  }
  function Dt() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function me(t) {
    var e = t.__ && t.__.__c;
    return e && e.__a && e.__a(t);
  }
  function dt() {
    this.i = null, this.l = null;
  }
  f.unmount = function(t) {
    var e = t.__c;
    e && (e.__z = !0), e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), pe && pe(t);
  }, (Dt.prototype = new D()).__c = function(t, e) {
    var n = e.__c, r = this;
    r.o == null && (r.o = []), r.o.push(n);
    var i = me(r.__v), a = !1, o = function() {
      a || r.__z || (a = !0, n.__R = null, i ? i(_) : _());
    };
    n.__R = o;
    var s = n.__P;
    n.__P = null;
    var _ = function() {
      if (!--r.__u) {
        if (r.state.__a) {
          var c = r.state.__a;
          r.__v.__k[0] = he(c, c.__c.__P, c.__c.__O);
        }
        var u;
        for (r.setState({ __a: r.__b = null }); u = r.o.pop(); )
          u.__P = s, u.forceUpdate();
      }
    };
    r.__u++ || 32 & e.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), t.then(o, o);
  }, Dt.prototype.componentWillUnmount = function() {
    this.o = [];
  }, Dt.prototype.render = function(t, e) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), r = this.__v.__k[0].__c;
        this.__v.__k[0] = fe(this.__b, n, r.__O = r.__P);
      }
      this.__b = null;
    }
    var i = e.__a && Et(Y, null, t.fallback);
    return i && (i.__u &= -33), [Et(Y, null, e.__a ? null : t.children), i];
  };
  var ye = function(t, e, n) {
    if (++n[1] === n[0] && t.l.delete(e), t.props.revealOrder && (t.props.revealOrder[0] !== "t" || !t.l.size))
      for (n = t.i; n; ) {
        for (; n.length > 3; )
          n.pop()();
        if (n[1] < n[0])
          break;
        t.i = n = n[2];
      }
  };
  (dt.prototype = new D()).__a = function(t) {
    var e = this, n = me(e.__v), r = e.l.get(t);
    return r[0]++, function(i) {
      var a = function() {
        e.props.revealOrder ? (r.push(i), ye(e, t, r)) : i();
      };
      n ? n(a) : a();
    };
  }, dt.prototype.render = function(t) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var e = st(t.children);
    t.revealOrder && t.revealOrder[0] === "b" && e.reverse();
    for (var n = e.length; n--; )
      this.l.set(e[n], this.i = [1, 0, this.i]);
    return t.children;
  }, dt.prototype.componentDidUpdate = dt.prototype.componentDidMount = function() {
    var t = this;
    this.l.forEach(function(e, n) {
      ye(t, n, e);
    });
  };
  var Ke = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Je = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ze = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Xe = /[A-Z0-9]/g, tn = typeof document < "u", en = function(t) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(t);
  };
  function pt(t, e, n) {
    return e.__k == null && (e.textContent = ""), He(t, e), typeof n == "function" && n(), t ? t.__c : null;
  }
  D.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
    Object.defineProperty(D.prototype, t, { configurable: !0, get: function() {
      return this["UNSAFE_" + t];
    }, set: function(e) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
    } });
  });
  var ge = f.event;
  f.event = function(t) {
    return ge && (t = ge(t)), t.persist = function() {
    }, t.isPropagationStopped = function() {
      return this.cancelBubble;
    }, t.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, t.nativeEvent = t;
  };
  var nn = { configurable: !0, get: function() {
    return this.class;
  } }, ve = f.vnode;
  f.vnode = function(t) {
    typeof t.type == "string" && function(e) {
      var n = e.props, r = e.type, i = {}, a = r.indexOf("-") == -1;
      for (var o in n) {
        var s = n[o];
        if (!(o === "value" && "defaultValue" in n && s == null || tn && o === "children" && r === "noscript" || o === "class" || o === "className")) {
          var _ = o.toLowerCase();
          o === "defaultValue" && "value" in n && n.value == null ? o = "value" : o === "download" && s === !0 ? s = "" : _ === "translate" && s === "no" ? s = !1 : _[0] === "o" && _[1] === "n" ? _ === "ondoubleclick" ? o = "ondblclick" : _ !== "onchange" || r !== "input" && r !== "textarea" || en(n.type) ? _ === "onfocus" ? o = "onfocusin" : _ === "onblur" ? o = "onfocusout" : Ze.test(o) && (o = _) : _ = o = "oninput" : a && Je.test(o) ? o = o.replace(Xe, "-$&").toLowerCase() : s === null && (s = void 0), _ === "oninput" && i[o = _] && (o = "oninputCapture"), i[o] = s;
        }
      }
      r == "select" && (i.multiple && Array.isArray(i.value) && (i.value = st(n.children).forEach(function(c) {
        c.props.selected = i.value.indexOf(c.props.value) != -1;
      })), i.defaultValue != null && (i.value = st(n.children).forEach(function(c) {
        c.props.selected = i.multiple ? i.defaultValue.indexOf(c.props.value) != -1 : i.defaultValue == c.props.value;
      }))), n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", nn)) : n.className && (i.class = i.className = n.className), e.props = i;
    }(t), t.$$typeof = Ke, ve && ve(t);
  };
  var be = f.__r;
  f.__r = function(t) {
    be && be(t), t.__c;
  };
  var xe = f.diffed;
  f.diffed = function(t) {
    xe && xe(t);
    var e = t.props, n = t.__e;
    n != null && t.type === "textarea" && "value" in e && e.value !== n.value && (n.value = e.value == null ? "" : e.value);
  };
  const rn = {
    name: "daily-trace-entry",
    author: "每日留痕",
    url: "https://github.com/pjq1992-prog/daily-trace-blinko-plugin",
    version: "1.0.1",
    minAppVersion: "0.0.0",
    displayName: {
      default: "Daily Trace Entry",
      zh: "每日留痕入口"
    },
    description: {
      default: "Search Daily Trace records and view daily summaries directly inside Blinko.",
      zh: "在 Blinko 中直接检索每日留痕记录、查看每日日报。"
    },
    readme: {
      default: "README.md",
      zh: "README.md"
    }
  }, on = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, an = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, we = "daily-trace-entry", ln = "apiBase", Pt = "daily-trace-entry:apiBase", B = "http://192.168.3.165:8787";
  let Mt = null;
  function W(t, e = B) {
    if (typeof t != "string")
      return e;
    let n = t.trim();
    return n ? (n = n.replace(/\/+$/g, ""), n || e) : e;
  }
  function sn(t) {
    if (typeof t != "string")
      return !1;
    const e = W(t, "");
    if (!e)
      return !1;
    try {
      const n = new URL(e);
      return (n.protocol === "http:" || n.protocol === "https:") && !!n.hostname;
    } catch {
      return !1;
    }
  }
  function ke() {
    return Mt ?? B;
  }
  function $e(t = {}) {
    var r, i;
    if (t.storage !== void 0 || t.config !== void 0)
      return t;
    if (typeof window > "u")
      return { storage: null, config: null };
    let e = null;
    try {
      e = window.localStorage ?? null;
    } catch {
      e = null;
    }
    let n = null;
    try {
      n = ((i = (r = window.Blinko) == null ? void 0 : r.api) == null ? void 0 : i.config) ?? null;
    } catch {
      n = null;
    }
    return { storage: e, config: n };
  }
  async function ft(t = {}) {
    var o, s, _, c;
    const { storage: e, config: n } = $e(t);
    let r, i = !1;
    try {
      const u = await ((s = (o = n == null ? void 0 : n.getPluginConfig) == null ? void 0 : o.query) == null ? void 0 : s.call(o, { pluginName: we }));
      if (u && typeof u == "object" && "apiBase" in u) {
        const p = u.apiBase;
        typeof p == "string" && p.trim() && (r = p, i = !0);
      }
    } catch {
    }
    if (!i)
      try {
        const u = (_ = e == null ? void 0 : e.getItem) == null ? void 0 : _.call(e, Pt);
        typeof u == "string" && u.trim() && (r = u);
      } catch {
      }
    const a = W(r ?? B);
    if (Mt = a, i)
      try {
        (c = e == null ? void 0 : e.setItem) == null || c.call(e, Pt, a);
      } catch {
      }
    return a;
  }
  async function cn(t, e = {}) {
    var s;
    const { storage: n, config: r } = $e(e), i = W(t, B);
    let a = !1;
    try {
      n && typeof n.setItem == "function" && (n.setItem(Pt, i), a = !0);
    } catch {
      a = !1;
    }
    let o = !1;
    try {
      const _ = (s = r == null ? void 0 : r.setPluginConfig) == null ? void 0 : s.mutate;
      typeof _ == "function" && (await _({ pluginName: we, key: ln, value: i }), o = !0);
    } catch {
      o = !1;
    }
    return Mt = i, { value: i, persistedToBlinko: o, persistedToLocal: a };
  }
  class H extends Error {
    constructor(n, r, i = {}) {
      super(r);
      j(this, "kind");
      j(this, "status");
      j(this, "url");
      this.name = "ApiError", this.kind = n, this.status = i.status, this.url = i.url, i.cause !== void 0 && (this.cause = i.cause);
    }
  }
  const Te = 1e4, _n = /^(\d{4})-(\d{2})-(\d{2})$/;
  function J(t) {
    if (typeof t != "string")
      return !1;
    const e = _n.exec(t);
    if (!e)
      return !1;
    const n = Number(e[1]), r = Number(e[2]), i = Number(e[3]);
    if (r < 1 || r > 12 || i < 1 || i > 31)
      return !1;
    const a = new Date(Date.UTC(n, r - 1, i));
    return a.getUTCFullYear() === n && a.getUTCMonth() === r - 1 && a.getUTCDate() === i;
  }
  function O(t = /* @__PURE__ */ new Date()) {
    const e = t instanceof Date && !Number.isNaN(t.getTime()) ? t : /* @__PURE__ */ new Date(), n = e.getFullYear(), r = String(e.getMonth() + 1).padStart(2, "0"), i = String(e.getDate()).padStart(2, "0");
    return `${n}-${r}-${i}`;
  }
  function ht(t, e = /* @__PURE__ */ new Date()) {
    if (t instanceof Date && !Number.isNaN(t.getTime()))
      return O(t);
    if (typeof t == "number" && Number.isFinite(t)) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return O(n);
    }
    if (typeof t == "string" && t.trim()) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return O(n);
    }
    return O(e);
  }
  function un(t, e = {}) {
    const n = W(t), r = [];
    if (typeof e.q == "string") {
      const i = e.q.trim();
      i && r.push(`q=${encodeURIComponent(i)}`);
    }
    if (typeof e.semantic == "string") {
      const i = e.semantic.trim();
      i && r.push(`semantic=${encodeURIComponent(i)}`);
    }
    if (e.day !== void 0 && e.day !== null && String(e.day).trim() !== "") {
      const i = String(e.day).trim();
      if (!J(i))
        throw new RangeError(`Invalid day: expected YYYY-MM-DD, got "${i}"`);
      r.push(`day=${encodeURIComponent(i)}`);
    }
    if (e.limit !== void 0 && e.limit !== null) {
      const i = Number(e.limit);
      if (!Number.isInteger(i) || i <= 0)
        throw new RangeError(`Invalid limit: expected a positive integer, got "${e.limit}"`);
      r.push(`limit=${i}`);
    }
    return r.length > 0 ? `${n}/records?${r.join("&")}` : `${n}/records`;
  }
  function dn(t, e) {
    if (!J(e))
      throw new RangeError(`Invalid date: expected YYYY-MM-DD, got "${String(e)}"`);
    return `${W(t)}/daily/${e}.md`;
  }
  function pn(t) {
    if (!t || typeof t != "object")
      return !1;
    const e = t.name;
    return e === "AbortError" || e === "TimeoutError";
  }
  function Ee(t) {
    if (t instanceof H)
      switch (t.kind) {
        case "timeout":
          return `请求超时：每日留痕服务在 ${Math.round(Te / 1e3)} 秒内未响应，请检查 API 地址与网络。`;
        case "network":
          return "无法连接到每日留痕服务：请检查 API 地址是否正确、服务是否已启动，以及 Blinko 页面跨域访问（CORS）是否已放行。";
        case "http":
          return `每日留痕服务返回错误（HTTP ${t.status ?? "未知"}）。`;
        case "aborted":
          return "请求已取消。";
        case "invalid":
          return t.message || "请求参数无效。";
      }
    return t instanceof RangeError || t instanceof Error && t.message ? t.message : "发生未知错误，请稍后重试。";
  }
  async function Ne(t, e = {}) {
    const n = e.timeoutMs ?? Te, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new H("network", "当前环境不支持 fetch。", { url: t });
    const i = typeof AbortController < "u" ? new AbortController() : void 0;
    let a = !1;
    const o = i ? setTimeout(() => {
      a = !0, i.abort();
    }, n) : void 0;
    try {
      const s = await r(t, {
        method: "GET",
        headers: { Accept: "text/markdown, text/plain, */*" },
        signal: i == null ? void 0 : i.signal
      });
      if (!s.ok) {
        let _ = "";
        try {
          _ = (await s.text()).trim().slice(0, 200);
        } catch {
          _ = "";
        }
        throw new H(
          "http",
          `HTTP ${s.status}${_ ? `: ${_}` : ""}`,
          { status: s.status, url: t }
        );
      }
      return await s.text();
    } catch (s) {
      throw s instanceof H ? s : pn(s) ? a ? new H("timeout", `Request timed out after ${n}ms`, { url: t, cause: s }) : new H("aborted", "Request was aborted", { url: t, cause: s }) : new H(
        "network",
        `Network request failed: ${s instanceof Error ? s.message : String(s)}`,
        { url: t, cause: s }
      );
    } finally {
      o !== void 0 && clearTimeout(o);
    }
  }
  async function fn(t, e = {}, n = {}) {
    const r = un(t, e);
    return Ne(r, n);
  }
  async function hn(t, e, n = {}) {
    const r = dn(t, e);
    return Ne(r, n);
  }
  const mn = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function Lt(t) {
    return (t == null ? "" : String(t)).replace(/[&<>"']/g, (n) => mn[n] ?? n);
  }
  function Z(t) {
    return t.split("`").map((n, r) => r % 2 === 1 ? `<code class="dt-inline-code">${n}</code>` : n.replace(/\*\*([^*]+)\*\*/g, '<strong class="dt-strong">$1</strong>')).join("");
  }
  function yn(t) {
    const n = (t == null ? "" : String(t)).replace(/\r\n?/g, `
`).split(`
`), r = [];
    let i = [], a = [], o = null, s = !1, _ = [];
    const c = () => {
      i.length !== 0 && (r.push(`<p class="dt-p">${i.map(Z).join("<br/>")}</p>`), i = []);
    }, u = () => {
      o && (r.push(`</${o}>`), o = null);
    }, p = () => {
      if (a.length === 0)
        return;
      const d = a.map((y) => `<p class="dt-p">${Z(y)}</p>`).join("");
      r.push(`<blockquote class="dt-quote">${d}</blockquote>`), a = [];
    }, l = () => {
      c(), u(), p();
    };
    for (const d of n) {
      const y = d.trim();
      if (y.startsWith("```")) {
        l(), s ? (r.push(`<pre class="dt-pre"><code class="dt-code">${Lt(_.join(`
`))}</code></pre>`), s = !1, _ = []) : (s = !0, _ = []);
        continue;
      }
      if (s) {
        _.push(d);
        continue;
      }
      const w = Lt(d), g = w.trim();
      if (!g) {
        l();
        continue;
      }
      if (/^([-*_])(?:\s*\1){2,}$/.test(y)) {
        l(), r.push('<hr class="dt-hr"/>');
        continue;
      }
      const b = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(g);
      if (b) {
        l();
        const E = b[1].length;
        r.push(`<h${E} class="dt-heading dt-h${E}">${Z(b[2])}</h${E}>`);
        continue;
      }
      const m = /^&gt;\s?(.*)$/.exec(g);
      if (m) {
        c(), u(), a.push(m[1]);
        continue;
      }
      const x = /^\s*[-*+]\s+(.*)$/.exec(w);
      if (x) {
        c(), p(), o !== "ul" && (u(), o = "ul", r.push('<ul class="dt-list">')), r.push(`<li class="dt-li">${Z(x[1])}</li>`);
        continue;
      }
      const S = /^\s*\d+[.)]\s+(.*)$/.exec(w);
      if (S) {
        c(), p(), o !== "ol" && (u(), o = "ol", r.push('<ol class="dt-list">')), r.push(`<li class="dt-li">${Z(S[1])}</li>`);
        continue;
      }
      o && u(), p(), i.push(g);
    }
    return s && r.push(`<pre class="dt-pre"><code class="dt-code">${Lt(_.join(`
`))}</code></pre>`), l(), r.join("");
  }
  const Se = `
.dt-root { font-family: inherit; color: inherit; width: 100%; max-width: 860px; min-width: 280px; box-sizing: border-box; line-height: 1.5; }
.dt-root * { box-sizing: border-box; }
.dt-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.dt-title { font-size: 16px; font-weight: 600; margin: 0; }
.dt-sub { font-size: 12px; opacity: .7; margin-top: 2px; word-break: break-all; }
.dt-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-end; margin-bottom: 10px; }
.dt-field { display: flex; flex-direction: column; gap: 4px; font-size: 12px; opacity: .9; }
.dt-field-growth { flex: 1 1 220px; min-width: 180px; }
.dt-input { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(128,128,128,.4); background: rgba(128,128,128,.08); color: inherit; font-size: 14px; outline: none; width: 100%; }
.dt-input:focus { border-color: rgba(128,128,128,.8); }
.dt-input-num { width: 84px; }
.dt-btn { height: 34px; padding: 0 14px; border-radius: 8px; border: 1px solid rgba(128,128,128,.45); background: rgba(128,128,128,.12); color: inherit; cursor: pointer; font-size: 14px; white-space: nowrap; }
.dt-btn:hover:not(:disabled) { background: rgba(128,128,128,.22); }
.dt-btn:disabled { opacity: .55; cursor: not-allowed; }
.dt-btn-primary { background: #2563eb; border-color: #2563eb; color: #fff; }
.dt-btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.dt-btn-close { height: 28px; padding: 0 10px; }
.dt-status { padding: 10px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.1); }
.dt-error { padding: 10px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; border: 1px solid rgba(239,68,68,.45); background: rgba(239,68,68,.1); color: #ef4444; white-space: pre-wrap; }
.dt-empty { padding: 16px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.1); text-align: center; opacity: .8; }
.dt-hint { padding: 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; background: rgba(128,128,128,.08); opacity: .8; }
.dt-result { margin-top: 10px; border: 1px solid rgba(128,128,128,.3); border-radius: 8px; overflow: hidden; }
.dt-result-title { padding: 8px 12px; font-size: 12px; font-weight: 600; background: rgba(128,128,128,.12); border-bottom: 1px solid rgba(128,128,128,.25); }
.dt-markdown { padding: 12px; max-height: 55vh; overflow: auto; font-size: 14px; word-break: break-word; }
.dt-markdown > :first-child { margin-top: 0; }
.dt-markdown > :last-child { margin-bottom: 0; }
.dt-markdown .dt-p { margin: 0 0 8px; }
.dt-markdown .dt-heading { margin: 12px 0 6px; font-weight: 600; line-height: 1.3; }
.dt-markdown .dt-h1 { font-size: 18px; }
.dt-markdown .dt-h2 { font-size: 16px; }
.dt-markdown .dt-h3 { font-size: 15px; }
.dt-markdown .dt-h4, .dt-markdown .dt-h5, .dt-markdown .dt-h6 { font-size: 14px; }
.dt-markdown .dt-list { margin: 0 0 8px; padding-left: 22px; }
.dt-markdown .dt-li { margin: 2px 0; }
.dt-markdown .dt-quote { margin: 0 0 8px; padding: 4px 10px; border-left: 3px solid rgba(128,128,128,.5); opacity: .9; }
.dt-markdown .dt-quote .dt-p { margin: 2px 0; }
.dt-markdown .dt-pre { margin: 0 0 8px; padding: 10px; border-radius: 6px; background: rgba(128,128,128,.14); overflow: auto; font-size: 12px; }
.dt-markdown .dt-inline-code { padding: 1px 4px; border-radius: 4px; background: rgba(128,128,128,.16); font-size: 13px; }
.dt-markdown .dt-hr { border: none; border-top: 1px solid rgba(128,128,128,.35); margin: 10px 0; }
.dt-setting-row { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.dt-setting-label { font-size: 13px; font-weight: 600; }
.dt-setting-help { font-size: 12px; opacity: .7; }
.dt-setting-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.dt-setting-msg { font-size: 13px; margin-bottom: 10px; }
.dt-setting-msg-ok { color: #16a34a; }
.dt-setting-msg-err { color: #ef4444; }
.dt-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
.dt-overlay-card { width: 100%; max-width: 900px; max-height: 90vh; overflow: auto; background: #fff; color: #111; border-radius: 12px; padding: 16px; box-shadow: 0 20px 60px rgba(0,0,0,.35); }
@media (prefers-color-scheme: dark) {
  .dt-overlay-card { background: #18181b; color: #f4f4f5; }
}
`;
  function gn(t) {
    const e = t.trim();
    if (!e)
      return;
    if (!/^[1-9]\d*$/.test(e))
      return null;
    const n = Number(e);
    return !Number.isSafeInteger(n) || n <= 0 ? null : n;
  }
  function Ae(t) {
    const [e, n] = N(t.initialQuery ?? ""), [r, i] = N(t.initialDay ?? ""), [a, o] = N(t.initialLimit ?? "20"), [s, _] = N(ke()), [c, u] = N(""), [p, l] = N(""), [d, y] = N(!1), [w, g] = N(null), [b, m] = N(!1), x = Ye(0), S = (v) => {
      const T = ++x.current;
      return y(!0), g(null), m(!0), u(""), l(v), T;
    }, E = async (v, T, P, V) => {
      const U = v.trim(), z = T.trim(), gt = gn(P);
      if (!U && !z) {
        g("请输入关键词，或选择要过滤的日期。"), m(!1);
        return;
      }
      if (gt === null) {
        g("Limit 需为大于 0 的整数（留空使用默认值 20）。"), m(!1);
        return;
      }
      if (z && !J(z)) {
        g("日期格式应为 YYYY-MM-DD。"), m(!1);
        return;
      }
      const Rt = [`搜索：${U || "（全部）"}`];
      z && Rt.push(`日期 ${z}`), gt !== void 0 && Rt.push(`limit ${gt}`);
      const vt = S(Rt.join(" · "));
      try {
        const bt = V ?? await ft();
        if (vt !== x.current)
          return;
        _(bt);
        const Nn = await fn(bt, {
          q: U || void 0,
          day: z || void 0,
          limit: gt
        });
        if (vt !== x.current)
          return;
        u(Nn);
      } catch (bt) {
        if (vt !== x.current)
          return;
        g(Ee(bt));
      } finally {
        vt === x.current && y(!1);
      }
    }, R = async (v, T) => {
      const P = J(v) ? v : O(), V = S(`日报 · ${P}`);
      try {
        const U = T ?? await ft();
        if (V !== x.current)
          return;
        _(U);
        const z = await hn(U, P);
        if (V !== x.current)
          return;
        u(z);
      } catch (U) {
        if (V !== x.current)
          return;
        g(Ee(U));
      } finally {
        V === x.current && y(!1);
      }
    };
    ae(() => {
      let v = !1;
      return (async () => {
        const T = await ft();
        if (!v && (_(T), t.autoSearch))
          if (t.initialMode === "daily") {
            const P = J(t.initialDay) ? t.initialDay : O();
            await R(P, T);
          } else {
            const P = (t.initialQuery ?? "").trim();
            P && await E(
              P,
              t.initialDay ?? "",
              t.initialLimit ?? "20",
              T
            );
          }
      })(), () => {
        v = !0, x.current++;
      };
    }, []);
    const yt = (v) => {
      v.preventDefault(), E(e, r, a);
    }, q = () => {
      R(O());
    }, nt = b && !d && !w && c.trim() === "";
    return /* @__PURE__ */ h("div", { class: "dt-root", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ h("style", { children: Se }),
      /* @__PURE__ */ h("div", { class: "dt-header", children: [
        /* @__PURE__ */ h("div", { children: [
          /* @__PURE__ */ h("h3", { class: "dt-title", children: "每日留痕" }),
          /* @__PURE__ */ h("div", { class: "dt-sub", children: [
            "API: ",
            s,
            "（可在 设置 → 插件设置 → 每日留痕入口 ⚙ 修改）"
          ] })
        ] }),
        t.onClose && /* @__PURE__ */ h("button", { type: "button", class: "dt-btn dt-btn-close", onClick: t.onClose, children: "关闭" })
      ] }),
      /* @__PURE__ */ h("form", { class: "dt-toolbar", onSubmit: yt, children: [
        /* @__PURE__ */ h("label", { class: "dt-field dt-field-growth", children: [
          /* @__PURE__ */ h("span", { children: "关键词" }),
          /* @__PURE__ */ h(
            "input",
            {
              class: "dt-input",
              type: "text",
              value: e,
              placeholder: "输入关键词，例如：周报、会议、项目名",
              onInput: (v) => n(v.currentTarget.value),
              "aria-label": "搜索关键词"
            }
          )
        ] }),
        /* @__PURE__ */ h("label", { class: "dt-field", children: [
          /* @__PURE__ */ h("span", { children: "日期过滤（可选）" }),
          /* @__PURE__ */ h(
            "input",
            {
              class: "dt-input",
              type: "date",
              value: r,
              onInput: (v) => i(v.currentTarget.value),
              "aria-label": "日期过滤"
            }
          )
        ] }),
        /* @__PURE__ */ h("label", { class: "dt-field", children: [
          /* @__PURE__ */ h("span", { children: "Limit" }),
          /* @__PURE__ */ h(
            "input",
            {
              class: "dt-input dt-input-num",
              type: "number",
              min: "1",
              step: "1",
              value: a,
              placeholder: "20",
              onInput: (v) => o(v.currentTarget.value),
              "aria-label": "返回结果数量上限"
            }
          )
        ] }),
        /* @__PURE__ */ h("button", { type: "submit", class: "dt-btn dt-btn-primary", disabled: d, children: d ? "搜索中…" : "搜索" }),
        /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            class: "dt-btn",
            disabled: d,
            onClick: q,
            children: "今日日报"
          }
        )
      ] }),
      d && /* @__PURE__ */ h("div", { class: "dt-status", role: "status", "aria-live": "polite", children: [
        "正在请求每日留痕服务（",
        s,
        "）…"
      ] }),
      w && /* @__PURE__ */ h("div", { class: "dt-error", role: "alert", children: w }),
      !d && !w && !b && /* @__PURE__ */ h("div", { class: "dt-hint", children: "输入关键词后点击「搜索」，或点击「今日日报」查看当天日报。也可以在笔记右键菜单中选择「在每日留痕中搜索」。" }),
      nt && /* @__PURE__ */ h("div", { class: "dt-empty", children: "没有找到结果（接口返回空内容）。" }),
      !d && !w && c.trim() !== "" && /* @__PURE__ */ h("div", { class: "dt-result", children: [
        /* @__PURE__ */ h("div", { class: "dt-result-title", children: p }),
        /* @__PURE__ */ h(
          "div",
          {
            class: "dt-markdown",
            dangerouslySetInnerHTML: { __html: yn(c) }
          }
        )
      ] })
    ] });
  }
  function mt(t, e) {
    var n, r;
    try {
      const i = window.Blinko;
      (r = (n = i == null ? void 0 : i.toast) == null ? void 0 : n[t]) == null || r.call(n, e);
    } catch {
    }
  }
  function vn() {
    const [t, e] = N(ke()), [n, r] = N(!1), [i, a] = N(null);
    ae(() => {
      let _ = !0;
      return ft().then((c) => {
        _ && e(c);
      }), () => {
        _ = !1;
      };
    }, []);
    const o = async () => {
      var c, u;
      const _ = t.trim() === "" ? B : t;
      if (!sn(_)) {
        const p = "请输入合法的 API 地址（以 http:// 或 https:// 开头）。";
        a({ type: "err", text: p }), mt("error", p);
        return;
      }
      r(!0), a(null);
      try {
        const p = await cn(_);
        if (e(p.value), !p.persistedToBlinko && !p.persistedToLocal) {
          const l = "保存失败：Blinko 设置与 localStorage 均不可用。";
          a({ type: "err", text: l }), mt("error", l);
        } else {
          const l = p.persistedToBlinko || p.persistedToLocal ? "" : "（未持久化）", d = `已保存 API 地址：${p.value}${l}`;
          a({ type: "ok", text: d }), mt("success", d);
          try {
            (u = (c = window.Blinko) == null ? void 0 : c.closeDialog) == null || u.call(c);
          } catch {
          }
        }
      } catch (p) {
        const l = `保存失败：${p instanceof Error ? p.message : String(p)}`;
        a({ type: "err", text: l }), mt("error", l);
      } finally {
        r(!1);
      }
    }, s = () => {
      e(B), a(null);
    };
    return /* @__PURE__ */ h("div", { class: "dt-root dt-setting", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ h("style", { children: Se }),
      /* @__PURE__ */ h("div", { class: "dt-setting-row", children: [
        /* @__PURE__ */ h("label", { class: "dt-setting-label", for: "dt-api-base", children: "每日留痕 API 地址" }),
        /* @__PURE__ */ h(
          "input",
          {
            id: "dt-api-base",
            class: "dt-input",
            type: "text",
            value: t,
            placeholder: B,
            onInput: (_) => e(_.currentTarget.value)
          }
        ),
        /* @__PURE__ */ h("div", { class: "dt-setting-help", children: [
          "默认值：",
          B,
          "。末尾斜杠会自动去除。保存时会优先写入 Blinko 插件配置，同时镜像到浏览器 localStorage 作为回退。"
        ] }),
        /* @__PURE__ */ h("div", { class: "dt-setting-help", children: [
          "当前填写值：",
          /* @__PURE__ */ h("code", { children: W(t) })
        ] })
      ] }),
      i && /* @__PURE__ */ h(
        "div",
        {
          class: `dt-setting-msg ${i.type === "ok" ? "dt-setting-msg-ok" : "dt-setting-msg-err"}`,
          role: i.type === "err" ? "alert" : "status",
          children: i.text
        }
      ),
      /* @__PURE__ */ h("div", { class: "dt-setting-actions", children: [
        /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            class: "dt-btn dt-btn-primary",
            disabled: n,
            onClick: o,
            children: n ? "保存中…" : "保存设置"
          }
        ),
        /* @__PURE__ */ h("button", { type: "button", class: "dt-btn", disabled: n, onClick: s, children: "恢复默认" })
      ] })
    ] });
  }
  function Ce(t) {
    return t.replace(/\s+/g, " ").trim();
  }
  function bn(t, e = 30) {
    if (!t || typeof t != "object")
      return "";
    if (typeof t.title == "string") {
      const n = Ce(t.title);
      if (n)
        return n;
    }
    if (typeof t.content == "string") {
      const n = Ce(t.content);
      if (n)
        return Array.from(n).slice(0, e).join("");
    }
    return "";
  }
  function xn(t, e = /* @__PURE__ */ new Date()) {
    if (!t || typeof t != "object")
      return ht(void 0, e);
    if (t.createdAt !== void 0 && t.createdAt !== null) {
      const n = ht(t.createdAt, e);
      if (Ie(t.createdAt))
        return n;
    }
    return t.updatedAt !== void 0 && t.updatedAt !== null && Ie(t.updatedAt) ? ht(t.updatedAt, e) : ht(void 0, e);
  }
  function Ie(t) {
    return t instanceof Date ? !Number.isNaN(t.getTime()) : typeof t == "number" ? Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) : typeof t == "string" && t.trim() ? !Number.isNaN(new Date(t).getTime()) : !1;
  }
  const C = "dt-floating-entry", Bt = "dt-floating-entry-style", wn = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>", kn = `
#${C} {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(128, 128, 128, .35);
  background: rgba(24, 24, 27, .88);
  color: #f4f4f5;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(0, 0, 0, .28);
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
#${C}:hover { background: rgba(24, 24, 27, .98); }
#${C}:active { transform: scale(.97); }
#${C}:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
#${C} svg { flex: 0 0 auto; width: 16px; height: 16px; }
@media (max-width: 640px) {
  #${C} {
    right: 12px;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    padding: 0 12px;
  }
}
`, X = /* @__PURE__ */ new WeakMap();
  function De(t) {
    try {
      return t.defaultView ?? (typeof window < "u" ? window : void 0);
    } catch {
      return;
    }
  }
  function Pe(t) {
    if (t.getElementById(Bt))
      return;
    const e = t.createElement("style");
    e.id = Bt, e.textContent = kn;
    const n = t.head ?? t.body;
    n == null || n.appendChild(e);
  }
  function $n(t) {
    const e = t.createElement("button");
    return e.id = C, e.setAttribute("type", "button"), e.setAttribute("title", "每日留痕：搜索记录 / 查看日报"), e.setAttribute("aria-label", "每日留痕"), e.innerHTML = `${wn}<span>每日留痕</span>`, e;
  }
  function Tn(t, e) {
    var c, u;
    Pe(t);
    const n = X.get(t);
    if (n)
      return n.onClick = e, t.getElementById(C) || (c = t.body) == null || c.appendChild(n.button), () => Me(t);
    const r = $n(t), i = {
      button: r,
      onClick: e,
      listener: () => {
        try {
          i.onClick();
        } catch (p) {
          console.warn("[daily-trace-entry] floating entry click failed", p);
        }
      }
    };
    r.addEventListener("click", i.listener), i.listener, (u = t.body) == null || u.appendChild(r), X.set(t, i);
    const a = () => {
      var l;
      if (!X.has(t))
        return;
      Pe(t), t.getElementById(C) || (l = t.body) == null || l.appendChild(i.button);
    }, o = De(t), s = (o == null ? void 0 : o.MutationObserver) ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
    if (typeof s == "function")
      try {
        const p = new s(() => a()), l = t.body ?? t.documentElement;
        l && p.observe(l, { childList: !0, subtree: !0 }), i.observer = p;
      } catch (p) {
        console.warn("[daily-trace-entry] failed to observe floating entry", p);
      }
    const _ = (o == null ? void 0 : o.setInterval) ?? (typeof setInterval < "u" ? setInterval : void 0);
    if (typeof _ == "function")
      try {
        i.intervalId = _(a, 1500);
      } catch {
      }
    return () => Me(t);
  }
  function Me(t) {
    var n, r, i, a, o;
    const e = X.get(t);
    if (e) {
      if (e.button.removeEventListener("click", e.listener), (n = e.observer) == null || n.disconnect(), e.intervalId !== void 0) {
        const s = De(t), _ = (s == null ? void 0 : s.clearInterval) ?? (typeof clearInterval < "u" ? clearInterval : void 0);
        try {
          typeof _ == "function" && _(e.intervalId);
        } catch {
        }
      }
      (i = (r = e.button).remove) == null || i.call(r), X.delete(t);
    }
    (a = t.getElementById(C)) == null || a.remove(), (o = t.getElementById(Bt)) == null || o.remove();
  }
  const tt = "daily-trace-entry", En = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";
  function et() {
    try {
      return window.Blinko;
    } catch {
      return;
    }
  }
  System.register([], (t) => ({
    execute: () => {
      t(
        "default",
        class {
          constructor() {
            j(this, "withSettingPanel", !0);
            j(this, "removeFloatingEntry");
            j(this, "renderSettingPanel", () => {
              const n = document.createElement("div");
              return pt(/* @__PURE__ */ h(vn, {}), n), n;
            });
            Object.assign(this, rn);
          }
          async init() {
            var n, r, i, a;
            this.initI18n();
            try {
              const o = et();
              (n = o == null ? void 0 : o.addToolBarIcon) == null || n.call(o, {
                name: `${tt}-search`,
                icon: En,
                placement: "top",
                tooltip: "每日留痕：搜索记录 / 查看日报",
                maxWidth: 480,
                onClick: () => this.openPanel()
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register toolbar icon", o);
            }
            try {
              const o = et();
              (r = o == null ? void 0 : o.addRightClickMenu) == null || r.call(o, {
                name: `${tt}-search-note`,
                label: "在每日留痕中搜索",
                icon: "tabler:search",
                onClick: (s) => {
                  const _ = bn(s);
                  this.openPanel({
                    initialQuery: _,
                    autoSearch: !!_.trim()
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register search menu", o);
            }
            try {
              const o = et();
              (i = o == null ? void 0 : o.addRightClickMenu) == null || i.call(o, {
                name: `${tt}-daily-note`,
                label: "查看当日日报",
                icon: "tabler:calendar",
                onClick: (s) => {
                  const _ = xn(s);
                  this.openPanel({
                    initialMode: "daily",
                    initialDay: _,
                    autoSearch: !0
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register daily menu", o);
            }
            try {
              (a = this.removeFloatingEntry) == null || a.call(this), this.removeFloatingEntry = Tn(
                document,
                () => this.openPanel()
              );
            } catch (o) {
              console.warn("[daily-trace-entry] failed to mount floating entry", o);
            }
          }
          initI18n() {
            var n, r, i, a;
            try {
              const o = et();
              (r = (n = o == null ? void 0 : o.i18n) == null ? void 0 : n.addResourceBundle) == null || r.call(n, "en", "translation", on), (a = (i = o == null ? void 0 : o.i18n) == null ? void 0 : i.addResourceBundle) == null || a.call(i, "zh", "translation", an);
            } catch (o) {
              console.warn("[daily-trace-entry] i18n init failed", o);
            }
          }
          openPanel(n = {}) {
            const r = {
              initialQuery: n.initialQuery,
              initialDay: n.initialDay,
              initialLimit: n.initialLimit,
              initialMode: n.initialMode,
              autoSearch: n.autoSearch
            }, i = n.initialMode === "daily" ? "每日留痕 · 日报" : "每日留痕";
            try {
              const a = et();
              if (typeof (a == null ? void 0 : a.showDialog) == "function") {
                a.showDialog({
                  title: i,
                  size: "lg",
                  content: () => {
                    const o = document.createElement("div");
                    return o.setAttribute("data-plugin", tt), pt(/* @__PURE__ */ h(Ae, { ...r }), o), o;
                  }
                });
                return;
              }
            } catch (a) {
              console.warn("[daily-trace-entry] showDialog failed, using fallback overlay", a);
            }
            this.openFallbackOverlay(i, r);
          }
          openFallbackOverlay(n, r) {
            const i = document.createElement("div");
            i.className = "dt-overlay", i.setAttribute("data-plugin", tt);
            const a = document.createElement("div");
            a.className = "dt-overlay-card", i.appendChild(a);
            const o = () => {
              pt(null, a), i.remove(), document.removeEventListener("keydown", s);
            }, s = (_) => {
              _.key === "Escape" && o();
            };
            i.addEventListener("click", (_) => {
              _.target === i && o();
            }), document.addEventListener("keydown", s), a.setAttribute("aria-label", n), pt(/* @__PURE__ */ h(Ae, { ...r, onClose: o }), a), document.body.appendChild(i);
          }
          destroy() {
            var n;
            try {
              (n = this.removeFloatingEntry) == null || n.call(this);
            } catch (r) {
              console.warn("[daily-trace-entry] failed to remove floating entry", r);
            }
            this.removeFloatingEntry = void 0, console.log("[daily-trace-entry] plugin destroyed");
          }
        }
      );
    }
  }));
})();

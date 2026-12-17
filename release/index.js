var yn = Object.defineProperty;
var vn = (P, p, I) => p in P ? yn(P, p, { enumerable: !0, configurable: !0, writable: !0, value: I }) : P[p] = I;
var Y = (P, p, I) => (vn(P, typeof p != "symbol" ? p + "" : p, I), I);
(function() {
  var P, p, I, M, Ut, Rt, Bt, vt, et, V, Lt, bt, xt, wt, nt = {}, rt = [], Pe = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Q = Array.isArray;
  function A(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function kt(t) {
    t && t.parentNode && t.parentNode.removeChild(t);
  }
  function $t(t, e, n) {
    var r, i, o, a = {};
    for (o in e)
      o == "key" ? r = e[o] : o == "ref" ? i = e[o] : a[o] = e[o];
    if (arguments.length > 2 && (a.children = arguments.length > 3 ? P.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null)
      for (o in t.defaultProps)
        a[o] === void 0 && (a[o] = t.defaultProps[o]);
    return it(t, a, r, i, null);
  }
  function it(t, e, n, r, i) {
    var o = { type: t, props: e, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++I, __i: -1, __u: 0 };
    return i == null && p.vnode != null && p.vnode(o), o;
  }
  function j(t) {
    return t.children;
  }
  function C(t, e) {
    this.props = t, this.context = e;
  }
  function z(t, e) {
    if (e == null)
      return t.__ ? z(t.__, t.__i + 1) : null;
    for (var n; e < t.__k.length; e++)
      if ((n = t.__k[e]) != null && n.__e != null)
        return n.__e;
    return typeof t.type == "function" ? z(t) : null;
  }
  function Ae(t) {
    if (t.__P && t.__d) {
      var e = t.__v, n = e.__e, r = [], i = [], o = A({}, e);
      o.__v = e.__v + 1, p.vnode && p.vnode(o), Tt(t.__P, o, e, t.__n, t.__P.namespaceURI, 32 & e.__u ? [n] : null, r, n ?? z(e), !!(32 & e.__u), i), o.__v = e.__v, o.__.__k[o.__i] = o, Yt(r, o, i), e.__e = e.__ = null, o.__e != n && zt(o);
    }
  }
  function zt(t) {
    if ((t = t.__) != null && t.__c != null)
      return t.__e = t.__c.base = null, t.__k.some(function(e) {
        if (e != null && e.__e != null)
          return t.__e = t.__c.base = e.__e;
      }), zt(t);
  }
  function Ht(t) {
    (!t.__d && (t.__d = !0) && M.push(t) && !ot.__r++ || Ut != p.debounceRendering) && ((Ut = p.debounceRendering) || Rt)(ot);
  }
  function ot() {
    try {
      for (var t, e = 1; M.length; )
        M.length > e && M.sort(Bt), t = M.shift(), e = M.length, Ae(t);
    } finally {
      M.length = ot.__r = 0;
    }
  }
  function Ot(t, e, n, r, i, o, a, s, _, c, u) {
    var f, l, d, g, w, y, b = r && r.__k || rt, m = e.length;
    for (_ = Ce(n, e, b, _, m), f = 0; f < m; f++)
      (d = n.__k[f]) != null && (l = d.__i != -1 && b[d.__i] || nt, d.__i = f, y = Tt(t, d, l, i, o, a, s, _, c, u), g = d.__e, d.ref && l.ref != d.ref && (l.ref && St(l.ref, null, d), u.push(d.ref, d.__c || g, d)), w == null && g != null && (w = g), 4 & d.__u ? (_ = jt(d, _, t), l.__e && (l.__e = null)) : typeof d.type == "function" && y !== void 0 ? _ = y : g && (_ = g.nextSibling), d.__u &= -7);
    return n.__e = w, _;
  }
  function Ce(t, e, n, r, i) {
    var o, a, s, _, c, u = n.length, f = u, l = 0;
    for (t.__k = new Array(i), o = 0; o < i; o++)
      (a = e[o]) != null && typeof a != "boolean" && typeof a != "function" ? (typeof a == "string" || typeof a == "number" || typeof a == "bigint" || a.constructor == String ? a = t.__k[o] = it(null, a, null, null, null) : Q(a) ? a = t.__k[o] = it(j, { children: a }, null, null, null) : a.constructor === void 0 && a.__b > 0 ? a = t.__k[o] = it(a.type, a.props, a.key, a.ref ? a.ref : null, a.__v) : t.__k[o] = a, _ = o + l, a.__ = t, a.__b = t.__b + 1, s = null, (c = a.__i = Ee(a, n, _, f)) != -1 && (f--, (s = n[c]) && (s.__u |= 2)), s == null || s.__v == null ? (c == -1 && (i > u ? l-- : i < u && l++), typeof a.type != "function" && (a.__u |= 4)) : c != _ && (c == _ - 1 ? l-- : c == _ + 1 ? l++ : (c > _ ? l-- : l++, a.__u |= 4))) : t.__k[o] = null;
    if (f)
      for (o = 0; o < u; o++)
        (s = n[o]) != null && !(2 & s.__u) && (s.__e == r && (r = z(s)), Qt(s, s));
    return r;
  }
  function jt(t, e, n) {
    var r, i;
    if (typeof t.type == "function") {
      for (r = t.__k, i = 0; r && i < r.length; i++)
        r[i] && (r[i].__ = t, e = jt(r[i], e, n));
      return e;
    }
    t.__e != e && (e && t.type && !e.parentNode && (e = z(t)), e = n.insertBefore(t.__e, e || null));
    do
      e = e && e.nextSibling;
    while (e != null && e.nodeType == 8);
    return e;
  }
  function at(t, e) {
    return e = e || [], t == null || typeof t == "boolean" || (Q(t) ? t.some(function(n) {
      at(n, e);
    }) : e.push(t)), e;
  }
  function Ee(t, e, n, r) {
    var i, o, a, s = t.key, _ = t.type, c = e[n], u = c != null && (2 & c.__u) == 0;
    if (c === null && s == null || u && s == c.key && _ == c.type)
      return n;
    if (r > (u ? 1 : 0)) {
      for (i = n - 1, o = n + 1; i >= 0 || o < e.length; )
        if ((c = e[a = i >= 0 ? i-- : o++]) != null && !(2 & c.__u) && s == c.key && _ == c.type)
          return a;
    }
    return -1;
  }
  function Ft(t, e, n) {
    e[0] == "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || Pe.test(e) ? n : n + "px";
  }
  function lt(t, e, n, r, i) {
    var o, a;
    t:
      if (e == "style")
        if (typeof n == "string")
          t.style.cssText = n;
        else {
          if (typeof r == "string" && (t.style.cssText = r = ""), r)
            for (e in r)
              n && e in n || Ft(t.style, e, "");
          if (n)
            for (e in n)
              r && n[e] == r[e] || Ft(t.style, e, n[e]);
        }
      else if (e[0] == "o" && e[1] == "n")
        o = e != (e = e.replace(Lt, "$1")), a = e.toLowerCase(), e = a in t || e == "onFocusOut" || e == "onFocusIn" ? a.slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + o] = n, n ? r ? n[V] = r[V] : (n[V] = bt, t.addEventListener(e, o ? wt : xt, o)) : t.removeEventListener(e, o ? wt : xt, o);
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
  function Wt(t) {
    return function(e) {
      if (this.l) {
        var n = this.l[e.type + t];
        if (e[et] == null)
          e[et] = bt++;
        else if (e[et] < n[V])
          return;
        return n(p.event ? p.event(e) : e);
      }
    };
  }
  function Tt(t, e, n, r, i, o, a, s, _, c) {
    var u, f, l, d, g, w, y, b, m, x, D, S, R, ht, W, tt, v = e.type;
    if (e.constructor !== void 0)
      return null;
    128 & n.__u && (_ = !!(32 & n.__u), o = [s = e.__e = n.__e]), (u = p.__b) && u(e);
    t:
      if (typeof v == "function") {
        f = a.length;
        try {
          if (m = e.props, x = v.prototype && v.prototype.render, D = (u = v.contextType) && r[u.__c], S = u ? D ? D.props.value : u.__ : r, n.__c ? b = (l = e.__c = n.__c).__ = l.__E : (x ? e.__c = l = new v(m, S) : (e.__c = l = new C(m, S), l.constructor = v, l.render = Me), D && D.sub(l), l.state || (l.state = {}), l.__n = r, d = l.__d = !0, l.__h = [], l._sb = []), x && l.__s == null && (l.__s = l.state), x && v.getDerivedStateFromProps != null && (l.__s == l.state && (l.__s = A({}, l.__s)), A(l.__s, v.getDerivedStateFromProps(m, l.__s))), g = l.props, w = l.state, l.__v = e, d)
            x && v.getDerivedStateFromProps == null && l.componentWillMount != null && l.componentWillMount(), x && l.componentDidMount != null && l.__h.push(l.componentDidMount);
          else {
            if (x && v.getDerivedStateFromProps == null && m !== g && l.componentWillReceiveProps != null && l.componentWillReceiveProps(m, S), e.__v == n.__v || !l.__e && l.shouldComponentUpdate != null && l.shouldComponentUpdate(m, l.__s, S) === !1) {
              e.__v != n.__v && (l.props = m, l.state = l.__s, l.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.some(function(T) {
                T && (T.__ = e);
              }), rt.push.apply(l.__h, l._sb), l._sb = [], l.__h.length && a.push(l), s = z(n);
              break t;
            }
            l.componentWillUpdate != null && l.componentWillUpdate(m, l.__s, S), x && l.componentDidUpdate != null && l.__h.push(function() {
              l.componentDidUpdate(g, w, y);
            });
          }
          if (l.context = S, l.props = m, l.__P = t, l.__e = !1, R = p.__r, ht = 0, x)
            l.state = l.__s, l.__d = !1, R && R(e), u = l.render(l.props, l.state, l.context), rt.push.apply(l.__h, l._sb), l._sb = [];
          else
            do
              l.__d = !1, R && R(e), u = l.render(l.props, l.state, l.context), l.state = l.__s;
            while (l.__d && ++ht < 25);
          l.state = l.__s, l.getChildContext != null && (r = A(A({}, r), l.getChildContext())), x && !d && l.getSnapshotBeforeUpdate != null && (y = l.getSnapshotBeforeUpdate(g, w)), W = u != null && u.type === j && u.key == null ? Vt(u.props.children) : u, s = Ot(t, Q(W) ? W : [W], e, n, r, i, o, a, s, _, c), l.base = e.__e, e.__u &= -161, l.__h.length && a.push(l), b && (l.__E = l.__ = null);
        } catch (T) {
          if (a.length = f, e.__v = null, _ || o != null) {
            if (T.then) {
              for (e.__u |= _ ? 160 : 128; s && s.nodeType == 8 && s.nextSibling; )
                s = s.nextSibling;
              o != null && (o[o.indexOf(s)] = null), e.__e = s;
            } else if (o != null)
              for (tt = o.length; tt--; )
                kt(o[tt]);
          } else
            e.__e = n.__e;
          e.__k == null && (e.__k = n.__k || []), T.then || qt(e), p.__e(T, e, n);
        }
      } else
        o == null && e.__v == n.__v ? (e.__k = n.__k, e.__e = n.__e) : s = e.__e = Ie(n.__e, e, n, r, i, o, a, _, c);
    return (u = p.diffed) && u(e), 128 & e.__u ? void 0 : s;
  }
  function qt(t) {
    t && (t.__c && (t.__c.__e = !0), t.__k && t.__k.some(qt));
  }
  function Yt(t, e, n) {
    for (var r = 0; r < n.length; r++)
      St(n[r], n[++r], n[++r]);
    p.__c && p.__c(e, t), t.some(function(i) {
      try {
        t = i.__h, i.__h = [], t.some(function(o) {
          o.call(i);
        });
      } catch (o) {
        p.__e(o, i.__v);
      }
    });
  }
  function Vt(t) {
    return typeof t != "object" || t == null || t.__b > 0 ? t : Q(t) ? t.map(Vt) : t.constructor !== void 0 ? null : A({}, t);
  }
  function Ie(t, e, n, r, i, o, a, s, _) {
    var c, u, f, l, d, g, w, y = n.props || nt, b = e.props, m = e.type;
    if (m == "svg" ? i = "http://www.w3.org/2000/svg" : m == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o != null) {
      for (c = 0; c < o.length; c++)
        if ((d = o[c]) && "setAttribute" in d == !!m && (m ? d.localName == m : d.nodeType == 3)) {
          t = d, o[c] = null;
          break;
        }
    }
    if (t == null) {
      if (m == null)
        return document.createTextNode(b);
      t = document.createElementNS(i, m, b.is && b), s && (p.__m && p.__m(e, o), s = !1), o = null;
    }
    if (m == null)
      y === b || s && t.data == b || (t.data = b);
    else {
      if (o = m == "textarea" && b.defaultValue != null ? null : o && P.call(t.childNodes), !s && o != null)
        for (y = {}, c = 0; c < t.attributes.length; c++)
          y[(d = t.attributes[c]).name] = d.value;
      for (c in y)
        d = y[c], c == "dangerouslySetInnerHTML" ? f = d : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || lt(t, c, null, d, i);
      for (c in b)
        d = b[c], c == "children" ? l = d : c == "dangerouslySetInnerHTML" ? u = d : c == "value" ? g = d : c == "checked" ? w = d : s && typeof d != "function" || y[c] === d || lt(t, c, d, y[c], i);
      if (u)
        s || f && (u.__html == f.__html || u.__html == t.innerHTML) || (t.innerHTML = u.__html), e.__k = [];
      else if (f && (t.innerHTML = ""), Ot(e.type == "template" ? t.content : t, Q(l) ? l : [l], e, n, r, m == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, o, a, o ? o[0] : n.__k && z(n, 0), s, _), o != null)
        for (c = o.length; c--; )
          kt(o[c]);
      s && m != "textarea" || (c = "value", m == "progress" && g == null ? t.removeAttribute("value") : g != null && (g !== t[c] || m == "progress" && !g || m == "option" && g != y[c]) && lt(t, c, g, y[c], i), c = "checked", w != null && w != t[c] && lt(t, c, w, y[c], i));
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
      p.__e(i, n);
    }
  }
  function Qt(t, e, n) {
    var r, i;
    if (p.unmount && p.unmount(t), (r = t.ref) && (r.current && r.current != t.__e || St(r, null, e)), (r = t.__c) != null) {
      if (r.componentWillUnmount)
        try {
          r.componentWillUnmount();
        } catch (o) {
          p.__e(o, e);
        }
      r.base = r.__P = r.__n = null;
    }
    if (r = t.__k)
      for (i = 0; i < r.length; i++)
        r[i] && Qt(r[i], e, n || typeof t.type != "function");
    n || kt(t.__e), t.__c = t.__ = t.__e = void 0;
  }
  function Me(t, e, n) {
    return this.constructor(t, n);
  }
  function Ue(t, e, n) {
    var r, i, o, a;
    e == document && (e = document.documentElement), p.__ && p.__(t, e), i = (r = typeof n == "function") ? null : n && n.__k || e.__k, o = [], a = [], Tt(e, t = (!r && n || e).__k = $t(j, null, [t]), i || nt, nt, e.namespaceURI, !r && n ? [n] : i ? null : e.firstChild ? P.call(e.childNodes) : null, o, !r && n ? n : i ? i.__e : e.firstChild, r, a), Yt(o, t, a), t.props.children = null;
  }
  P = rt.slice, p = { __e: function(t, e, n, r) {
    for (var i, o, a; e = e.__; )
      if ((i = e.__c) && !i.__)
        try {
          if ((o = i.constructor) && o.getDerivedStateFromError != null && (i.setState(o.getDerivedStateFromError(t)), a = i.__d), i.componentDidCatch != null && (i.componentDidCatch(t, r || {}), a = i.__d), a)
            return i.__E = i;
        } catch (s) {
          t = s;
        }
    throw t;
  } }, I = 0, C.prototype.setState = function(t, e) {
    var n;
    n = this.__s != null && this.__s != this.state ? this.__s : this.__s = A({}, this.state), typeof t == "function" && (t = t(A({}, n), this.props)), t && A(n, t), t != null && this.__v && (e && this._sb.push(e), Ht(this));
  }, C.prototype.forceUpdate = function(t) {
    this.__v && (this.__e = !0, t && this.__h.push(t), Ht(this));
  }, C.prototype.render = j, M = [], Rt = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Bt = function(t, e) {
    return t.__v.__b - e.__v.__b;
  }, ot.__r = 0, vt = Math.random().toString(8), et = "__d" + vt, V = "__a" + vt, Lt = /(PointerCapture)$|Capture$/i, bt = 0, xt = Wt(!1), wt = Wt(!0);
  var Re = 0;
  function h(t, e, n, r, i, o) {
    e || (e = {});
    var a, s, _ = e;
    if ("ref" in _)
      for (s in _ = {}, e)
        s == "ref" ? a = e[s] : _[s] = e[s];
    var c = { type: t, props: _, key: n, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Re, __i: -1, __u: 0, __source: i, __self: o };
    if (typeof t == "function" && (a = t.defaultProps))
      for (s in a)
        _[s] === void 0 && (_[s] = a[s]);
    return p.vnode && p.vnode(c), c;
  }
  var G, k, Nt, Gt, st = 0, Kt = [], $ = p, Jt = $.__b, Zt = $.__r, Xt = $.diffed, te = $.__c, ee = $.unmount, ne = $.__;
  function Dt(t, e) {
    $.__h && $.__h(k, t, st || e), st = 0;
    var n = k.__H || (k.__H = { __: [], __h: [] });
    return t >= n.__.length && n.__.push({}), n.__[t];
  }
  function N(t) {
    return st = 1, Be(ae, t);
  }
  function Be(t, e, n) {
    var r = Dt(G++, 2);
    if (r.t = t, !r.__c && (r.__ = [n ? n(e) : ae(void 0, e), function(s) {
      var _ = r.__N ? r.__N[0] : r.__[0], c = r.t(_, s);
      _ !== c && (r.__N = [c, r.__[1]], r.__c.setState({}));
    }], r.__c = k, !k.__f)) {
      var i = function(s, _, c) {
        if (!r.__c.__H)
          return !0;
        var u = !1, f = r.__c.props !== s;
        if (r.__c.__H.__.some(function(d) {
          if (d.__N) {
            u = !0;
            var g = d.__[0];
            d.__ = d.__N, d.__N = void 0, g !== d.__[0] && (f = !0);
          }
        }), o) {
          var l = o.call(this, s, _, c);
          return u ? l || f : l;
        }
        return !u || f;
      };
      k.__f = !0;
      var o = k.shouldComponentUpdate, a = k.componentWillUpdate;
      k.componentWillUpdate = function(s, _, c) {
        if (this.__e) {
          var u = o;
          o = void 0, i(s, _, c), o = u;
        }
        a && a.call(this, s, _, c);
      }, k.shouldComponentUpdate = i;
    }
    return r.__N || r.__;
  }
  function re(t, e) {
    var n = Dt(G++, 3);
    !$.__s && oe(n.__H, e) && (n.__ = t, n.u = e, k.__H.__h.push(n));
  }
  function Le(t) {
    return st = 5, ze(function() {
      return { current: t };
    }, []);
  }
  function ze(t, e) {
    var n = Dt(G++, 7);
    return oe(n.__H, e) && (n.__ = t(), n.__H = e, n.__h = t), n.__;
  }
  function He() {
    for (var t; t = Kt.shift(); ) {
      var e = t.__H;
      if (t.__P && e)
        try {
          e.__h.some(ct), e.__h.some(Pt), e.__h = [];
        } catch (n) {
          e.__h = [], $.__e(n, t.__v);
        }
    }
  }
  $.__b = function(t) {
    k = null, Jt && Jt(t);
  }, $.__ = function(t, e) {
    t && e.__k && e.__k.__m && (t.__m = e.__k.__m), ne && ne(t, e);
  }, $.__r = function(t) {
    Zt && Zt(t), G = 0;
    var e = (k = t.__c).__H;
    e && (Nt === k ? (e.__h = [], k.__h = [], e.__.some(function(n) {
      n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
    })) : (e.__h.some(ct), e.__h.some(Pt), e.__h = [], G = 0)), Nt = k;
  }, $.diffed = function(t) {
    Xt && Xt(t);
    var e = t.__c;
    e && e.__H && (e.__H.__h.length && (Kt.push(e) !== 1 && Gt === $.requestAnimationFrame || ((Gt = $.requestAnimationFrame) || Oe)(He)), e.__H.__.some(function(n) {
      n.u && (n.__H = n.u, n.u = void 0);
    })), Nt = k = null;
  }, $.__c = function(t, e) {
    e.some(function(n) {
      try {
        n.__h.some(ct), n.__h = n.__h.filter(function(r) {
          return !r.__ || Pt(r);
        });
      } catch (r) {
        e.some(function(i) {
          i.__h && (i.__h = []);
        }), e = [], $.__e(r, n.__v);
      }
    }), te && te(t, e);
  }, $.unmount = function(t) {
    ee && ee(t);
    var e, n = t.__c;
    n && n.__H && (n.__H.__.some(function(r) {
      try {
        ct(r);
      } catch (i) {
        e = i;
      }
    }), n.__H = void 0, e && $.__e(e, n.__v));
  };
  var ie = typeof requestAnimationFrame == "function";
  function Oe(t) {
    var e, n = function() {
      clearTimeout(r), ie && cancelAnimationFrame(e), setTimeout(t);
    }, r = setTimeout(n, 35);
    ie && (e = requestAnimationFrame(n));
  }
  function ct(t) {
    var e = k, n = t.__c;
    typeof n == "function" && (t.__c = void 0, n()), k = e;
  }
  function Pt(t) {
    var e = k;
    t.__c = t.__(), k = e;
  }
  function oe(t, e) {
    return !t || t.length !== e.length || e.some(function(n, r) {
      return n !== t[r];
    });
  }
  function ae(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function je(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function le(t, e) {
    for (var n in t)
      if (n !== "__source" && !(n in e))
        return !0;
    for (var r in e)
      if (r !== "__source" && t[r] !== e[r])
        return !0;
    return !1;
  }
  function se(t, e) {
    this.props = t, this.context = e;
  }
  (se.prototype = new C()).isPureReactComponent = !0, se.prototype.shouldComponentUpdate = function(t, e) {
    return le(this.props, t) || le(this.state, e);
  };
  var ce = p.__b;
  p.__b = function(t) {
    t.type && t.type.__f && t.ref && (t.props.ref = t.ref, t.ref = null), ce && ce(t);
  };
  var Fe = p.__e;
  p.__e = function(t, e, n, r) {
    if (t.then) {
      for (var i, o = e; o = o.__; )
        if ((i = o.__c) && i.__c)
          return e.__e == null && (e.__e = n.__e, e.__k = n.__k || []), i.__c(t, e);
    }
    Fe(t, e, n, r);
  };
  var _e = p.unmount;
  function ue(t, e, n) {
    return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach(function(r) {
      typeof r.__c == "function" && r.__c();
    }), t.__c.__H = null), (t = je({}, t)).__c != null && (t.__c.__P === n && (t.__c.__P = e), t.__c.__e = !0, t.__c = null), t.__k = t.__k && t.__k.map(function(r) {
      return ue(r, e, n);
    })), t;
  }
  function de(t, e, n) {
    return t && n && (t.__v = null, t.__k = t.__k && t.__k.map(function(r) {
      return de(r, e, n);
    }), t.__c && t.__c.__P === e && (t.__e && n.appendChild(t.__e), t.__c.__e = !0, t.__c.__P = n)), t;
  }
  function At() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function pe(t) {
    var e = t.__ && t.__.__c;
    return e && e.__a && e.__a(t);
  }
  function _t() {
    this.i = null, this.l = null;
  }
  p.unmount = function(t) {
    var e = t.__c;
    e && (e.__z = !0), e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), _e && _e(t);
  }, (At.prototype = new C()).__c = function(t, e) {
    var n = e.__c, r = this;
    r.o == null && (r.o = []), r.o.push(n);
    var i = pe(r.__v), o = !1, a = function() {
      o || r.__z || (o = !0, n.__R = null, i ? i(_) : _());
    };
    n.__R = a;
    var s = n.__P;
    n.__P = null;
    var _ = function() {
      if (!--r.__u) {
        if (r.state.__a) {
          var c = r.state.__a;
          r.__v.__k[0] = de(c, c.__c.__P, c.__c.__O);
        }
        var u;
        for (r.setState({ __a: r.__b = null }); u = r.o.pop(); )
          u.__P = s, u.forceUpdate();
      }
    };
    r.__u++ || 32 & e.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), t.then(a, a);
  }, At.prototype.componentWillUnmount = function() {
    this.o = [];
  }, At.prototype.render = function(t, e) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), r = this.__v.__k[0].__c;
        this.__v.__k[0] = ue(this.__b, n, r.__O = r.__P);
      }
      this.__b = null;
    }
    var i = e.__a && $t(j, null, t.fallback);
    return i && (i.__u &= -33), [$t(j, null, e.__a ? null : t.children), i];
  };
  var fe = function(t, e, n) {
    if (++n[1] === n[0] && t.l.delete(e), t.props.revealOrder && (t.props.revealOrder[0] !== "t" || !t.l.size))
      for (n = t.i; n; ) {
        for (; n.length > 3; )
          n.pop()();
        if (n[1] < n[0])
          break;
        t.i = n = n[2];
      }
  };
  (_t.prototype = new C()).__a = function(t) {
    var e = this, n = pe(e.__v), r = e.l.get(t);
    return r[0]++, function(i) {
      var o = function() {
        e.props.revealOrder ? (r.push(i), fe(e, t, r)) : i();
      };
      n ? n(o) : o();
    };
  }, _t.prototype.render = function(t) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var e = at(t.children);
    t.revealOrder && t.revealOrder[0] === "b" && e.reverse();
    for (var n = e.length; n--; )
      this.l.set(e[n], this.i = [1, 0, this.i]);
    return t.children;
  }, _t.prototype.componentDidUpdate = _t.prototype.componentDidMount = function() {
    var t = this;
    this.l.forEach(function(e, n) {
      fe(t, n, e);
    });
  };
  var We = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, qe = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ye = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ve = /[A-Z0-9]/g, Qe = typeof document < "u", Ge = function(t) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(t);
  };
  function ut(t, e, n) {
    return e.__k == null && (e.textContent = ""), Ue(t, e), typeof n == "function" && n(), t ? t.__c : null;
  }
  C.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
    Object.defineProperty(C.prototype, t, { configurable: !0, get: function() {
      return this["UNSAFE_" + t];
    }, set: function(e) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
    } });
  });
  var he = p.event;
  p.event = function(t) {
    return he && (t = he(t)), t.persist = function() {
    }, t.isPropagationStopped = function() {
      return this.cancelBubble;
    }, t.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, t.nativeEvent = t;
  };
  var Ke = { configurable: !0, get: function() {
    return this.class;
  } }, me = p.vnode;
  p.vnode = function(t) {
    typeof t.type == "string" && function(e) {
      var n = e.props, r = e.type, i = {}, o = r.indexOf("-") == -1;
      for (var a in n) {
        var s = n[a];
        if (!(a === "value" && "defaultValue" in n && s == null || Qe && a === "children" && r === "noscript" || a === "class" || a === "className")) {
          var _ = a.toLowerCase();
          a === "defaultValue" && "value" in n && n.value == null ? a = "value" : a === "download" && s === !0 ? s = "" : _ === "translate" && s === "no" ? s = !1 : _[0] === "o" && _[1] === "n" ? _ === "ondoubleclick" ? a = "ondblclick" : _ !== "onchange" || r !== "input" && r !== "textarea" || Ge(n.type) ? _ === "onfocus" ? a = "onfocusin" : _ === "onblur" ? a = "onfocusout" : Ye.test(a) && (a = _) : _ = a = "oninput" : o && qe.test(a) ? a = a.replace(Ve, "-$&").toLowerCase() : s === null && (s = void 0), _ === "oninput" && i[a = _] && (a = "oninputCapture"), i[a] = s;
        }
      }
      r == "select" && (i.multiple && Array.isArray(i.value) && (i.value = at(n.children).forEach(function(c) {
        c.props.selected = i.value.indexOf(c.props.value) != -1;
      })), i.defaultValue != null && (i.value = at(n.children).forEach(function(c) {
        c.props.selected = i.multiple ? i.defaultValue.indexOf(c.props.value) != -1 : i.defaultValue == c.props.value;
      }))), n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", Ke)) : n.className && (i.class = i.className = n.className), e.props = i;
    }(t), t.$$typeof = We, me && me(t);
  };
  var ge = p.__r;
  p.__r = function(t) {
    ge && ge(t), t.__c;
  };
  var ye = p.diffed;
  p.diffed = function(t) {
    ye && ye(t);
    var e = t.props, n = t.__e;
    n != null && t.type === "textarea" && "value" in e && e.value !== n.value && (n.value = e.value == null ? "" : e.value);
  };
  const Je = {
    name: "daily-trace-entry",
    author: "每日留痕",
    url: "https://github.com/pjq1992-prog/daily-trace-blinko-plugin",
    version: "1.0.0",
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
  }, Ze = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, Xe = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, ve = "daily-trace-entry", tn = "apiBase", Ct = "daily-trace-entry:apiBase", U = "http://192.168.3.165:8787";
  let Et = null;
  function F(t, e = U) {
    if (typeof t != "string")
      return e;
    let n = t.trim();
    return n ? (n = n.replace(/\/+$/g, ""), n || e) : e;
  }
  function en(t) {
    if (typeof t != "string")
      return !1;
    const e = F(t, "");
    if (!e)
      return !1;
    try {
      const n = new URL(e);
      return (n.protocol === "http:" || n.protocol === "https:") && !!n.hostname;
    } catch {
      return !1;
    }
  }
  function be() {
    return Et ?? U;
  }
  function xe(t = {}) {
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
  async function dt(t = {}) {
    var a, s, _, c;
    const { storage: e, config: n } = xe(t);
    let r, i = !1;
    try {
      const u = await ((s = (a = n == null ? void 0 : n.getPluginConfig) == null ? void 0 : a.query) == null ? void 0 : s.call(a, { pluginName: ve }));
      if (u && typeof u == "object" && "apiBase" in u) {
        const f = u.apiBase;
        typeof f == "string" && f.trim() && (r = f, i = !0);
      }
    } catch {
    }
    if (!i)
      try {
        const u = (_ = e == null ? void 0 : e.getItem) == null ? void 0 : _.call(e, Ct);
        typeof u == "string" && u.trim() && (r = u);
      } catch {
      }
    const o = F(r ?? U);
    if (Et = o, i)
      try {
        (c = e == null ? void 0 : e.setItem) == null || c.call(e, Ct, o);
      } catch {
      }
    return o;
  }
  async function nn(t, e = {}) {
    var s;
    const { storage: n, config: r } = xe(e), i = F(t, U);
    let o = !1;
    try {
      n && typeof n.setItem == "function" && (n.setItem(Ct, i), o = !0);
    } catch {
      o = !1;
    }
    let a = !1;
    try {
      const _ = (s = r == null ? void 0 : r.setPluginConfig) == null ? void 0 : s.mutate;
      typeof _ == "function" && (await _({ pluginName: ve, key: tn, value: i }), a = !0);
    } catch {
      a = !1;
    }
    return Et = i, { value: i, persistedToBlinko: a, persistedToLocal: o };
  }
  class H extends Error {
    constructor(n, r, i = {}) {
      super(r);
      Y(this, "kind");
      Y(this, "status");
      Y(this, "url");
      this.name = "ApiError", this.kind = n, this.status = i.status, this.url = i.url, i.cause !== void 0 && (this.cause = i.cause);
    }
  }
  const we = 1e4, rn = /^(\d{4})-(\d{2})-(\d{2})$/;
  function K(t) {
    if (typeof t != "string")
      return !1;
    const e = rn.exec(t);
    if (!e)
      return !1;
    const n = Number(e[1]), r = Number(e[2]), i = Number(e[3]);
    if (r < 1 || r > 12 || i < 1 || i > 31)
      return !1;
    const o = new Date(Date.UTC(n, r - 1, i));
    return o.getUTCFullYear() === n && o.getUTCMonth() === r - 1 && o.getUTCDate() === i;
  }
  function O(t = /* @__PURE__ */ new Date()) {
    const e = t instanceof Date && !Number.isNaN(t.getTime()) ? t : /* @__PURE__ */ new Date(), n = e.getFullYear(), r = String(e.getMonth() + 1).padStart(2, "0"), i = String(e.getDate()).padStart(2, "0");
    return `${n}-${r}-${i}`;
  }
  function pt(t, e = /* @__PURE__ */ new Date()) {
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
  function on(t, e = {}) {
    const n = F(t), r = [];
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
      if (!K(i))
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
  function an(t, e) {
    if (!K(e))
      throw new RangeError(`Invalid date: expected YYYY-MM-DD, got "${String(e)}"`);
    return `${F(t)}/daily/${e}.md`;
  }
  function ln(t) {
    if (!t || typeof t != "object")
      return !1;
    const e = t.name;
    return e === "AbortError" || e === "TimeoutError";
  }
  function ke(t) {
    if (t instanceof H)
      switch (t.kind) {
        case "timeout":
          return `请求超时：每日留痕服务在 ${Math.round(we / 1e3)} 秒内未响应，请检查 API 地址与网络。`;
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
  async function $e(t, e = {}) {
    const n = e.timeoutMs ?? we, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new H("network", "当前环境不支持 fetch。", { url: t });
    const i = typeof AbortController < "u" ? new AbortController() : void 0;
    let o = !1;
    const a = i ? setTimeout(() => {
      o = !0, i.abort();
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
      throw s instanceof H ? s : ln(s) ? o ? new H("timeout", `Request timed out after ${n}ms`, { url: t, cause: s }) : new H("aborted", "Request was aborted", { url: t, cause: s }) : new H(
        "network",
        `Network request failed: ${s instanceof Error ? s.message : String(s)}`,
        { url: t, cause: s }
      );
    } finally {
      a !== void 0 && clearTimeout(a);
    }
  }
  async function sn(t, e = {}, n = {}) {
    const r = on(t, e);
    return $e(r, n);
  }
  async function cn(t, e, n = {}) {
    const r = an(t, e);
    return $e(r, n);
  }
  const _n = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function It(t) {
    return (t == null ? "" : String(t)).replace(/[&<>"']/g, (n) => _n[n] ?? n);
  }
  function J(t) {
    return t.split("`").map((n, r) => r % 2 === 1 ? `<code class="dt-inline-code">${n}</code>` : n.replace(/\*\*([^*]+)\*\*/g, '<strong class="dt-strong">$1</strong>')).join("");
  }
  function un(t) {
    const n = (t == null ? "" : String(t)).replace(/\r\n?/g, `
`).split(`
`), r = [];
    let i = [], o = [], a = null, s = !1, _ = [];
    const c = () => {
      i.length !== 0 && (r.push(`<p class="dt-p">${i.map(J).join("<br/>")}</p>`), i = []);
    }, u = () => {
      a && (r.push(`</${a}>`), a = null);
    }, f = () => {
      if (o.length === 0)
        return;
      const d = o.map((g) => `<p class="dt-p">${J(g)}</p>`).join("");
      r.push(`<blockquote class="dt-quote">${d}</blockquote>`), o = [];
    }, l = () => {
      c(), u(), f();
    };
    for (const d of n) {
      const g = d.trim();
      if (g.startsWith("```")) {
        l(), s ? (r.push(`<pre class="dt-pre"><code class="dt-code">${It(_.join(`
`))}</code></pre>`), s = !1, _ = []) : (s = !0, _ = []);
        continue;
      }
      if (s) {
        _.push(d);
        continue;
      }
      const w = It(d), y = w.trim();
      if (!y) {
        l();
        continue;
      }
      if (/^([-*_])(?:\s*\1){2,}$/.test(g)) {
        l(), r.push('<hr class="dt-hr"/>');
        continue;
      }
      const b = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(y);
      if (b) {
        l();
        const S = b[1].length;
        r.push(`<h${S} class="dt-heading dt-h${S}">${J(b[2])}</h${S}>`);
        continue;
      }
      const m = /^&gt;\s?(.*)$/.exec(y);
      if (m) {
        c(), u(), o.push(m[1]);
        continue;
      }
      const x = /^\s*[-*+]\s+(.*)$/.exec(w);
      if (x) {
        c(), f(), a !== "ul" && (u(), a = "ul", r.push('<ul class="dt-list">')), r.push(`<li class="dt-li">${J(x[1])}</li>`);
        continue;
      }
      const D = /^\s*\d+[.)]\s+(.*)$/.exec(w);
      if (D) {
        c(), f(), a !== "ol" && (u(), a = "ol", r.push('<ol class="dt-list">')), r.push(`<li class="dt-li">${J(D[1])}</li>`);
        continue;
      }
      a && u(), f(), i.push(y);
    }
    return s && r.push(`<pre class="dt-pre"><code class="dt-code">${It(_.join(`
`))}</code></pre>`), l(), r.join("");
  }
  const Te = `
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
  function dn(t) {
    const e = t.trim();
    if (!e)
      return;
    if (!/^[1-9]\d*$/.test(e))
      return null;
    const n = Number(e);
    return !Number.isSafeInteger(n) || n <= 0 ? null : n;
  }
  function Se(t) {
    const [e, n] = N(t.initialQuery ?? ""), [r, i] = N(t.initialDay ?? ""), [o, a] = N(t.initialLimit ?? "20"), [s, _] = N(be()), [c, u] = N(""), [f, l] = N(""), [d, g] = N(!1), [w, y] = N(null), [b, m] = N(!1), x = Le(0), D = (v) => {
      const T = ++x.current;
      return g(!0), y(null), m(!0), u(""), l(v), T;
    }, S = async (v, T, E, q) => {
      const B = v.trim(), L = T.trim(), mt = dn(E);
      if (!B && !L) {
        y("请输入关键词，或选择要过滤的日期。"), m(!1);
        return;
      }
      if (mt === null) {
        y("Limit 需为大于 0 的整数（留空使用默认值 20）。"), m(!1);
        return;
      }
      if (L && !K(L)) {
        y("日期格式应为 YYYY-MM-DD。"), m(!1);
        return;
      }
      const Mt = [`搜索：${B || "（全部）"}`];
      L && Mt.push(`日期 ${L}`), mt !== void 0 && Mt.push(`limit ${mt}`);
      const gt = D(Mt.join(" · "));
      try {
        const yt = q ?? await dt();
        if (gt !== x.current)
          return;
        _(yt);
        const gn = await sn(yt, {
          q: B || void 0,
          day: L || void 0,
          limit: mt
        });
        if (gt !== x.current)
          return;
        u(gn);
      } catch (yt) {
        if (gt !== x.current)
          return;
        y(ke(yt));
      } finally {
        gt === x.current && g(!1);
      }
    }, R = async (v, T) => {
      const E = K(v) ? v : O(), q = D(`日报 · ${E}`);
      try {
        const B = T ?? await dt();
        if (q !== x.current)
          return;
        _(B);
        const L = await cn(B, E);
        if (q !== x.current)
          return;
        u(L);
      } catch (B) {
        if (q !== x.current)
          return;
        y(ke(B));
      } finally {
        q === x.current && g(!1);
      }
    };
    re(() => {
      let v = !1;
      return (async () => {
        const T = await dt();
        if (!v && (_(T), t.autoSearch))
          if (t.initialMode === "daily") {
            const E = K(t.initialDay) ? t.initialDay : O();
            await R(E, T);
          } else {
            const E = (t.initialQuery ?? "").trim();
            E && await S(
              E,
              t.initialDay ?? "",
              t.initialLimit ?? "20",
              T
            );
          }
      })(), () => {
        v = !0, x.current++;
      };
    }, []);
    const ht = (v) => {
      v.preventDefault(), S(e, r, o);
    }, W = () => {
      R(O());
    }, tt = b && !d && !w && c.trim() === "";
    return /* @__PURE__ */ h("div", { class: "dt-root", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ h("style", { children: Te }),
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
      /* @__PURE__ */ h("form", { class: "dt-toolbar", onSubmit: ht, children: [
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
              value: o,
              placeholder: "20",
              onInput: (v) => a(v.currentTarget.value),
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
            onClick: W,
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
      tt && /* @__PURE__ */ h("div", { class: "dt-empty", children: "没有找到结果（接口返回空内容）。" }),
      !d && !w && c.trim() !== "" && /* @__PURE__ */ h("div", { class: "dt-result", children: [
        /* @__PURE__ */ h("div", { class: "dt-result-title", children: f }),
        /* @__PURE__ */ h(
          "div",
          {
            class: "dt-markdown",
            dangerouslySetInnerHTML: { __html: un(c) }
          }
        )
      ] })
    ] });
  }
  function ft(t, e) {
    var n, r;
    try {
      const i = window.Blinko;
      (r = (n = i == null ? void 0 : i.toast) == null ? void 0 : n[t]) == null || r.call(n, e);
    } catch {
    }
  }
  function pn() {
    const [t, e] = N(be()), [n, r] = N(!1), [i, o] = N(null);
    re(() => {
      let _ = !0;
      return dt().then((c) => {
        _ && e(c);
      }), () => {
        _ = !1;
      };
    }, []);
    const a = async () => {
      var c, u;
      const _ = t.trim() === "" ? U : t;
      if (!en(_)) {
        const f = "请输入合法的 API 地址（以 http:// 或 https:// 开头）。";
        o({ type: "err", text: f }), ft("error", f);
        return;
      }
      r(!0), o(null);
      try {
        const f = await nn(_);
        if (e(f.value), !f.persistedToBlinko && !f.persistedToLocal) {
          const l = "保存失败：Blinko 设置与 localStorage 均不可用。";
          o({ type: "err", text: l }), ft("error", l);
        } else {
          const l = f.persistedToBlinko || f.persistedToLocal ? "" : "（未持久化）", d = `已保存 API 地址：${f.value}${l}`;
          o({ type: "ok", text: d }), ft("success", d);
          try {
            (u = (c = window.Blinko) == null ? void 0 : c.closeDialog) == null || u.call(c);
          } catch {
          }
        }
      } catch (f) {
        const l = `保存失败：${f instanceof Error ? f.message : String(f)}`;
        o({ type: "err", text: l }), ft("error", l);
      } finally {
        r(!1);
      }
    }, s = () => {
      e(U), o(null);
    };
    return /* @__PURE__ */ h("div", { class: "dt-root dt-setting", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ h("style", { children: Te }),
      /* @__PURE__ */ h("div", { class: "dt-setting-row", children: [
        /* @__PURE__ */ h("label", { class: "dt-setting-label", for: "dt-api-base", children: "每日留痕 API 地址" }),
        /* @__PURE__ */ h(
          "input",
          {
            id: "dt-api-base",
            class: "dt-input",
            type: "text",
            value: t,
            placeholder: U,
            onInput: (_) => e(_.currentTarget.value)
          }
        ),
        /* @__PURE__ */ h("div", { class: "dt-setting-help", children: [
          "默认值：",
          U,
          "。末尾斜杠会自动去除。保存时会优先写入 Blinko 插件配置，同时镜像到浏览器 localStorage 作为回退。"
        ] }),
        /* @__PURE__ */ h("div", { class: "dt-setting-help", children: [
          "当前填写值：",
          /* @__PURE__ */ h("code", { children: F(t) })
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
            onClick: a,
            children: n ? "保存中…" : "保存设置"
          }
        ),
        /* @__PURE__ */ h("button", { type: "button", class: "dt-btn", disabled: n, onClick: s, children: "恢复默认" })
      ] })
    ] });
  }
  function Ne(t) {
    return t.replace(/\s+/g, " ").trim();
  }
  function fn(t, e = 30) {
    if (!t || typeof t != "object")
      return "";
    if (typeof t.title == "string") {
      const n = Ne(t.title);
      if (n)
        return n;
    }
    if (typeof t.content == "string") {
      const n = Ne(t.content);
      if (n)
        return Array.from(n).slice(0, e).join("");
    }
    return "";
  }
  function hn(t, e = /* @__PURE__ */ new Date()) {
    if (!t || typeof t != "object")
      return pt(void 0, e);
    if (t.createdAt !== void 0 && t.createdAt !== null) {
      const n = pt(t.createdAt, e);
      if (De(t.createdAt))
        return n;
    }
    return t.updatedAt !== void 0 && t.updatedAt !== null && De(t.updatedAt) ? pt(t.updatedAt, e) : pt(void 0, e);
  }
  function De(t) {
    return t instanceof Date ? !Number.isNaN(t.getTime()) : typeof t == "number" ? Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) : typeof t == "string" && t.trim() ? !Number.isNaN(new Date(t).getTime()) : !1;
  }
  const Z = "daily-trace-entry", mn = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";
  function X() {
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
            Y(this, "withSettingPanel", !0);
            Y(this, "renderSettingPanel", () => {
              const n = document.createElement("div");
              return ut(/* @__PURE__ */ h(pn, {}), n), n;
            });
            Object.assign(this, Je);
          }
          async init() {
            var n, r, i;
            this.initI18n();
            try {
              const o = X();
              (n = o == null ? void 0 : o.addToolBarIcon) == null || n.call(o, {
                name: `${Z}-search`,
                icon: mn,
                placement: "top",
                tooltip: "每日留痕：搜索记录 / 查看日报",
                maxWidth: 480,
                onClick: () => this.openPanel()
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register toolbar icon", o);
            }
            try {
              const o = X();
              (r = o == null ? void 0 : o.addRightClickMenu) == null || r.call(o, {
                name: `${Z}-search-note`,
                label: "在每日留痕中搜索",
                icon: "tabler:search",
                onClick: (a) => {
                  const s = fn(a);
                  this.openPanel({
                    initialQuery: s,
                    autoSearch: !!s.trim()
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register search menu", o);
            }
            try {
              const o = X();
              (i = o == null ? void 0 : o.addRightClickMenu) == null || i.call(o, {
                name: `${Z}-daily-note`,
                label: "查看当日日报",
                icon: "tabler:calendar",
                onClick: (a) => {
                  const s = hn(a);
                  this.openPanel({
                    initialMode: "daily",
                    initialDay: s,
                    autoSearch: !0
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register daily menu", o);
            }
          }
          initI18n() {
            var n, r, i, o;
            try {
              const a = X();
              (r = (n = a == null ? void 0 : a.i18n) == null ? void 0 : n.addResourceBundle) == null || r.call(n, "en", "translation", Ze), (o = (i = a == null ? void 0 : a.i18n) == null ? void 0 : i.addResourceBundle) == null || o.call(i, "zh", "translation", Xe);
            } catch (a) {
              console.warn("[daily-trace-entry] i18n init failed", a);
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
              const o = X();
              if (typeof (o == null ? void 0 : o.showDialog) == "function") {
                o.showDialog({
                  title: i,
                  size: "lg",
                  content: () => {
                    const a = document.createElement("div");
                    return a.setAttribute("data-plugin", Z), ut(/* @__PURE__ */ h(Se, { ...r }), a), a;
                  }
                });
                return;
              }
            } catch (o) {
              console.warn("[daily-trace-entry] showDialog failed, using fallback overlay", o);
            }
            this.openFallbackOverlay(i, r);
          }
          openFallbackOverlay(n, r) {
            const i = document.createElement("div");
            i.className = "dt-overlay", i.setAttribute("data-plugin", Z);
            const o = document.createElement("div");
            o.className = "dt-overlay-card", i.appendChild(o);
            const a = () => {
              ut(null, o), i.remove(), document.removeEventListener("keydown", s);
            }, s = (_) => {
              _.key === "Escape" && a();
            };
            i.addEventListener("click", (_) => {
              _.target === i && a();
            }), document.addEventListener("keydown", s), o.setAttribute("aria-label", n), ut(/* @__PURE__ */ h(Se, { ...r, onClose: a }), o), document.body.appendChild(i);
          }
          destroy() {
            console.log("[daily-trace-entry] plugin destroyed");
          }
        }
      );
    }
  }));
})();

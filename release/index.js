var or = Object.defineProperty;
var ar = (z, g, Y) => g in z ? or(z, g, { enumerable: !0, configurable: !0, writable: !0, value: Y }) : z[g] = Y;
var nt = (z, g, Y) => (ar(z, typeof g != "symbol" ? g + "" : g, Y), Y);
(function() {
  var z, g, Y, G, ge, me, ye, Ot, yt, lt, be, jt, Bt, Ut, bt = {}, xt = [], vn = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, ct = Array.isArray;
  function j(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function Ht(t) {
    t && t.parentNode && t.parentNode.removeChild(t);
  }
  function qt(t, e, n) {
    var r, i, o, a = {};
    for (o in e)
      o == "key" ? r = e[o] : o == "ref" ? i = e[o] : a[o] = e[o];
    if (arguments.length > 2 && (a.children = arguments.length > 3 ? z.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null)
      for (o in t.defaultProps)
        a[o] === void 0 && (a[o] = t.defaultProps[o]);
    return vt(t, a, r, i, null);
  }
  function vt(t, e, n, r, i) {
    var o = { type: t, props: e, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++Y, __i: -1, __u: 0 };
    return i == null && g.vnode != null && g.vnode(o), o;
  }
  function W(t) {
    return t.children;
  }
  function B(t, e) {
    this.props = t, this.context = e;
  }
  function Q(t, e) {
    if (e == null)
      return t.__ ? Q(t.__, t.__i + 1) : null;
    for (var n; e < t.__k.length; e++)
      if ((n = t.__k[e]) != null && n.__e != null)
        return n.__e;
    return typeof t.type == "function" ? Q(t) : null;
  }
  function wn(t) {
    if (t.__P && t.__d) {
      var e = t.__v, n = e.__e, r = [], i = [], o = j({}, e);
      o.__v = e.__v + 1, g.vnode && g.vnode(o), Yt(t.__P, o, e, t.__n, t.__P.namespaceURI, 32 & e.__u ? [n] : null, r, n ?? Q(e), !!(32 & e.__u), i), o.__v = e.__v, o.__.__k[o.__i] = o, Ne(r, o, i), e.__e = e.__ = null, o.__e != n && xe(o);
    }
  }
  function xe(t) {
    if ((t = t.__) != null && t.__c != null)
      return t.__e = t.__c.base = null, t.__k.some(function(e) {
        if (e != null && e.__e != null)
          return t.__e = t.__c.base = e.__e;
      }), xe(t);
  }
  function ve(t) {
    (!t.__d && (t.__d = !0) && G.push(t) && !wt.__r++ || ge != g.debounceRendering) && ((ge = g.debounceRendering) || me)(wt);
  }
  function wt() {
    try {
      for (var t, e = 1; G.length; )
        G.length > e && G.sort(ye), t = G.shift(), e = G.length, wn(t);
    } finally {
      G.length = wt.__r = 0;
    }
  }
  function we(t, e, n, r, i, o, a, s, c, u, f) {
    var h, l, p, _, m, y, v = r && r.__k || xt, x = e.length;
    for (c = kn(n, e, v, c, x), h = 0; h < x; h++)
      (p = n.__k[h]) != null && (l = p.__i != -1 && v[p.__i] || bt, p.__i = h, y = Yt(t, p, l, i, o, a, s, c, u, f), _ = p.__e, p.ref && l.ref != p.ref && (l.ref && Gt(l.ref, null, p), f.push(p.ref, p.__c || _, p)), m == null && _ != null && (m = _), 4 & p.__u ? (c = ke(p, c, t), l.__e && (l.__e = null)) : typeof p.type == "function" && y !== void 0 ? c = y : _ && (c = _.nextSibling), p.__u &= -7);
    return n.__e = m, c;
  }
  function kn(t, e, n, r, i) {
    var o, a, s, c, u, f = n.length, h = f, l = 0;
    for (t.__k = new Array(i), o = 0; o < i; o++)
      (a = e[o]) != null && typeof a != "boolean" && typeof a != "function" ? (typeof a == "string" || typeof a == "number" || typeof a == "bigint" || a.constructor == String ? a = t.__k[o] = vt(null, a, null, null, null) : ct(a) ? a = t.__k[o] = vt(W, { children: a }, null, null, null) : a.constructor === void 0 && a.__b > 0 ? a = t.__k[o] = vt(a.type, a.props, a.key, a.ref ? a.ref : null, a.__v) : t.__k[o] = a, c = o + l, a.__ = t, a.__b = t.__b + 1, s = null, (u = a.__i = En(a, n, c, h)) != -1 && (h--, (s = n[u]) && (s.__u |= 2)), s == null || s.__v == null ? (u == -1 && (i > f ? l-- : i < f && l++), typeof a.type != "function" && (a.__u |= 4)) : u != c && (u == c - 1 ? l-- : u == c + 1 ? l++ : (u > c ? l-- : l++, a.__u |= 4))) : t.__k[o] = null;
    if (h)
      for (o = 0; o < f; o++)
        (s = n[o]) != null && !(2 & s.__u) && (s.__e == r && (r = Q(s)), Le(s, s));
    return r;
  }
  function ke(t, e, n) {
    var r, i;
    if (typeof t.type == "function") {
      for (r = t.__k, i = 0; r && i < r.length; i++)
        r[i] && (r[i].__ = t, e = ke(r[i], e, n));
      return e;
    }
    t.__e != e && (e && t.type && !e.parentNode && (e = Q(t)), e = n.insertBefore(t.__e, e || null));
    do
      e = e && e.nextSibling;
    while (e != null && e.nodeType == 8);
    return e;
  }
  function kt(t, e) {
    return e = e || [], t == null || typeof t == "boolean" || (ct(t) ? t.some(function(n) {
      kt(n, e);
    }) : e.push(t)), e;
  }
  function En(t, e, n, r) {
    var i, o, a, s = t.key, c = t.type, u = e[n], f = u != null && (2 & u.__u) == 0;
    if (u === null && s == null || f && s == u.key && c == u.type)
      return n;
    if (r > (f ? 1 : 0)) {
      for (i = n - 1, o = n + 1; i >= 0 || o < e.length; )
        if ((u = e[a = i >= 0 ? i-- : o++]) != null && !(2 & u.__u) && s == u.key && c == u.type)
          return a;
    }
    return -1;
  }
  function Ee(t, e, n) {
    e[0] == "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || vn.test(e) ? n : n + "px";
  }
  function Et(t, e, n, r, i) {
    var o, a;
    t:
      if (e == "style")
        if (typeof n == "string")
          t.style.cssText = n;
        else {
          if (typeof r == "string" && (t.style.cssText = r = ""), r)
            for (e in r)
              n && e in n || Ee(t.style, e, "");
          if (n)
            for (e in n)
              r && n[e] == r[e] || Ee(t.style, e, n[e]);
        }
      else if (e[0] == "o" && e[1] == "n")
        o = e != (e = e.replace(be, "$1")), a = e.toLowerCase(), e = a in t || e == "onFocusOut" || e == "onFocusIn" ? a.slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + o] = n, n ? r ? n[lt] = r[lt] : (n[lt] = jt, t.addEventListener(e, o ? Ut : Bt, o)) : t.removeEventListener(e, o ? Ut : Bt, o);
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
  function $e(t) {
    return function(e) {
      if (this.l) {
        var n = this.l[e.type + t];
        if (e[yt] == null)
          e[yt] = jt++;
        else if (e[yt] < n[lt])
          return;
        return n(g.event ? g.event(e) : e);
      }
    };
  }
  function Yt(t, e, n, r, i, o, a, s, c, u) {
    var f, h, l, p, _, m, y, v, x, $, R, T, U, I, D, st, M = e.type;
    if (e.constructor !== void 0)
      return null;
    128 & n.__u && (c = !!(32 & n.__u), o = [s = e.__e = n.__e]), (f = g.__b) && f(e);
    t:
      if (typeof M == "function") {
        h = a.length;
        try {
          if (x = e.props, $ = M.prototype && M.prototype.render, R = (f = M.contextType) && r[f.__c], T = f ? R ? R.props.value : f.__ : r, n.__c ? v = (l = e.__c = n.__c).__ = l.__E : ($ ? e.__c = l = new M(x, T) : (e.__c = l = new B(x, T), l.constructor = M, l.render = An), R && R.sub(l), l.state || (l.state = {}), l.__n = r, p = l.__d = !0, l.__h = [], l._sb = []), $ && l.__s == null && (l.__s = l.state), $ && M.getDerivedStateFromProps != null && (l.__s == l.state && (l.__s = j({}, l.__s)), j(l.__s, M.getDerivedStateFromProps(x, l.__s))), _ = l.props, m = l.state, l.__v = e, p)
            $ && M.getDerivedStateFromProps == null && l.componentWillMount != null && l.componentWillMount(), $ && l.componentDidMount != null && l.__h.push(l.componentDidMount);
          else {
            if ($ && M.getDerivedStateFromProps == null && x !== _ && l.componentWillReceiveProps != null && l.componentWillReceiveProps(x, T), e.__v == n.__v || !l.__e && l.shouldComponentUpdate != null && l.shouldComponentUpdate(x, l.__s, T) === !1) {
              e.__v != n.__v && (l.props = x, l.state = l.__s, l.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.some(function(P) {
                P && (P.__ = e);
              }), xt.push.apply(l.__h, l._sb), l._sb = [], l.__h.length && a.push(l), s = Q(n);
              break t;
            }
            l.componentWillUpdate != null && l.componentWillUpdate(x, l.__s, T), $ && l.componentDidUpdate != null && l.__h.push(function() {
              l.componentDidUpdate(_, m, y);
            });
          }
          if (l.context = T, l.props = x, l.__P = t, l.__e = !1, U = g.__r, I = 0, $)
            l.state = l.__s, l.__d = !1, U && U(e), f = l.render(l.props, l.state, l.context), xt.push.apply(l.__h, l._sb), l._sb = [];
          else
            do
              l.__d = !1, U && U(e), f = l.render(l.props, l.state, l.context), l.state = l.__s;
            while (l.__d && ++I < 25);
          l.state = l.__s, l.getChildContext != null && (r = j(j({}, r), l.getChildContext())), $ && !p && l.getSnapshotBeforeUpdate != null && (y = l.getSnapshotBeforeUpdate(_, m)), D = f != null && f.type === W && f.key == null ? Te(f.props.children) : f, s = we(t, ct(D) ? D : [D], e, n, r, i, o, a, s, c, u), l.base = e.__e, e.__u &= -161, l.__h.length && a.push(l), v && (l.__E = l.__ = null);
        } catch (P) {
          if (a.length = h, e.__v = null, c || o != null) {
            if (P.then) {
              for (e.__u |= c ? 160 : 128; s && s.nodeType == 8 && s.nextSibling; )
                s = s.nextSibling;
              o != null && (o[o.indexOf(s)] = null), e.__e = s;
            } else if (o != null)
              for (st = o.length; st--; )
                Ht(o[st]);
          } else
            e.__e = n.__e;
          e.__k == null && (e.__k = n.__k || []), P.then || Ae(e), g.__e(P, e, n);
        }
      } else
        o == null && e.__v == n.__v ? (e.__k = n.__k, e.__e = n.__e) : s = e.__e = $n(n.__e, e, n, r, i, o, a, c, u);
    return (f = g.diffed) && f(e), 128 & e.__u ? void 0 : s;
  }
  function Ae(t) {
    t && (t.__c && (t.__c.__e = !0), t.__k && t.__k.some(Ae));
  }
  function Ne(t, e, n) {
    for (var r = 0; r < n.length; r++)
      Gt(n[r], n[++r], n[++r]);
    g.__c && g.__c(e, t), t.some(function(i) {
      try {
        t = i.__h, i.__h = [], t.some(function(o) {
          o.call(i);
        });
      } catch (o) {
        g.__e(o, i.__v);
      }
    });
  }
  function Te(t) {
    return typeof t != "object" || t == null || t.__b > 0 ? t : ct(t) ? t.map(Te) : t.constructor !== void 0 ? null : j({}, t);
  }
  function $n(t, e, n, r, i, o, a, s, c) {
    var u, f, h, l, p, _, m, y = n.props || bt, v = e.props, x = e.type;
    if (x == "svg" ? i = "http://www.w3.org/2000/svg" : x == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o != null) {
      for (u = 0; u < o.length; u++)
        if ((p = o[u]) && "setAttribute" in p == !!x && (x ? p.localName == x : p.nodeType == 3)) {
          t = p, o[u] = null;
          break;
        }
    }
    if (t == null) {
      if (x == null)
        return document.createTextNode(v);
      t = document.createElementNS(i, x, v.is && v), s && (g.__m && g.__m(e, o), s = !1), o = null;
    }
    if (x == null)
      y === v || s && t.data == v || (t.data = v);
    else {
      if (o = x == "textarea" && v.defaultValue != null ? null : o && z.call(t.childNodes), !s && o != null)
        for (y = {}, u = 0; u < t.attributes.length; u++)
          y[(p = t.attributes[u]).name] = p.value;
      for (u in y)
        p = y[u], u == "dangerouslySetInnerHTML" ? h = p : u == "children" || u in v || u == "value" && "defaultValue" in v || u == "checked" && "defaultChecked" in v || Et(t, u, null, p, i);
      for (u in v)
        p = v[u], u == "children" ? l = p : u == "dangerouslySetInnerHTML" ? f = p : u == "value" ? _ = p : u == "checked" ? m = p : s && typeof p != "function" || y[u] === p || Et(t, u, p, y[u], i);
      if (f)
        s || h && (f.__html == h.__html || f.__html == t.innerHTML) || (t.innerHTML = f.__html), e.__k = [];
      else if (h && (t.innerHTML = ""), we(e.type == "template" ? t.content : t, ct(l) ? l : [l], e, n, r, x == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, o, a, o ? o[0] : n.__k && Q(n, 0), s, c), o != null)
        for (u = o.length; u--; )
          Ht(o[u]);
      s && x != "textarea" || (u = "value", x == "progress" && _ == null ? t.removeAttribute("value") : _ != null && (_ !== t[u] || x == "progress" && !_ || x == "option" && _ != y[u]) && Et(t, u, _, y[u], i), u = "checked", m != null && m != t[u] && Et(t, u, m, y[u], i));
    }
    return t;
  }
  function Gt(t, e, n) {
    try {
      if (typeof t == "function") {
        var r = typeof t.__u == "function";
        r && t.__u(), r && e == null || (t.__u = t(e));
      } else
        t.current = e;
    } catch (i) {
      g.__e(i, n);
    }
  }
  function Le(t, e, n) {
    var r, i;
    if (g.unmount && g.unmount(t), (r = t.ref) && (r.current && r.current != t.__e || Gt(r, null, e)), (r = t.__c) != null) {
      if (r.componentWillUnmount)
        try {
          r.componentWillUnmount();
        } catch (o) {
          g.__e(o, e);
        }
      r.base = r.__P = r.__n = null;
    }
    if (r = t.__k)
      for (i = 0; i < r.length; i++)
        r[i] && Le(r[i], e, n || typeof t.type != "function");
    n || Ht(t.__e), t.__c = t.__ = t.__e = void 0;
  }
  function An(t, e, n) {
    return this.constructor(t, n);
  }
  function Nn(t, e, n) {
    var r, i, o, a;
    e == document && (e = document.documentElement), g.__ && g.__(t, e), i = (r = typeof n == "function") ? null : n && n.__k || e.__k, o = [], a = [], Yt(e, t = (!r && n || e).__k = qt(W, null, [t]), i || bt, bt, e.namespaceURI, !r && n ? [n] : i ? null : e.firstChild ? z.call(e.childNodes) : null, o, !r && n ? n : i ? i.__e : e.firstChild, r, a), Ne(o, t, a), t.props.children = null;
  }
  z = xt.slice, g = { __e: function(t, e, n, r) {
    for (var i, o, a; e = e.__; )
      if ((i = e.__c) && !i.__)
        try {
          if ((o = i.constructor) && o.getDerivedStateFromError != null && (i.setState(o.getDerivedStateFromError(t)), a = i.__d), i.componentDidCatch != null && (i.componentDidCatch(t, r || {}), a = i.__d), a)
            return i.__E = i;
        } catch (s) {
          t = s;
        }
    throw t;
  } }, Y = 0, B.prototype.setState = function(t, e) {
    var n;
    n = this.__s != null && this.__s != this.state ? this.__s : this.__s = j({}, this.state), typeof t == "function" && (t = t(j({}, n), this.props)), t && j(n, t), t != null && this.__v && (e && this._sb.push(e), ve(this));
  }, B.prototype.forceUpdate = function(t) {
    this.__v && (this.__e = !0, t && this.__h.push(t), ve(this));
  }, B.prototype.render = W, G = [], me = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, ye = function(t, e) {
    return t.__v.__b - e.__v.__b;
  }, wt.__r = 0, Ot = Math.random().toString(8), yt = "__d" + Ot, lt = "__a" + Ot, be = /(PointerCapture)$|Capture$/i, jt = 0, Bt = $e(!1), Ut = $e(!0);
  var Tn = 0;
  function d(t, e, n, r, i, o) {
    e || (e = {});
    var a, s, c = e;
    if ("ref" in c)
      for (s in c = {}, e)
        s == "ref" ? a = e[s] : c[s] = e[s];
    var u = { type: t, props: c, key: n, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Tn, __i: -1, __u: 0, __source: i, __self: o };
    if (typeof t == "function" && (a = t.defaultProps))
      for (s in a)
        c[s] === void 0 && (c[s] = a[s]);
    return g.vnode && g.vnode(u), u;
  }
  var dt, k, Wt, Ce, $t = 0, Ie = [], E = g, Se = E.__b, Pe = E.__r, De = E.diffed, Me = E.__c, Re = E.unmount, Fe = E.__;
  function Kt(t, e) {
    E.__h && E.__h(k, t, $t || e), $t = 0;
    var n = k.__H || (k.__H = { __: [], __h: [] });
    return t >= n.__.length && n.__.push({}), n.__[t];
  }
  function A(t) {
    return $t = 1, Ln(Be, t);
  }
  function Ln(t, e, n) {
    var r = Kt(dt++, 2);
    if (r.t = t, !r.__c && (r.__ = [n ? n(e) : Be(void 0, e), function(s) {
      var c = r.__N ? r.__N[0] : r.__[0], u = r.t(c, s);
      c !== u && (r.__N = [u, r.__[1]], r.__c.setState({}));
    }], r.__c = k, !k.__f)) {
      var i = function(s, c, u) {
        if (!r.__c.__H)
          return !0;
        var f = !1, h = r.__c.props !== s;
        if (r.__c.__H.__.some(function(p) {
          if (p.__N) {
            f = !0;
            var _ = p.__[0];
            p.__ = p.__N, p.__N = void 0, _ !== p.__[0] && (h = !0);
          }
        }), o) {
          var l = o.call(this, s, c, u);
          return f ? l || h : l;
        }
        return !f || h;
      };
      k.__f = !0;
      var o = k.shouldComponentUpdate, a = k.componentWillUpdate;
      k.componentWillUpdate = function(s, c, u) {
        if (this.__e) {
          var f = o;
          o = void 0, i(s, c, u), o = f;
        }
        a && a.call(this, s, c, u);
      }, k.shouldComponentUpdate = i;
    }
    return r.__N || r.__;
  }
  function At(t, e) {
    var n = Kt(dt++, 3);
    !E.__s && je(n.__H, e) && (n.__ = t, n.u = e, k.__H.__h.push(n));
  }
  function ze(t) {
    return $t = 5, Cn(function() {
      return { current: t };
    }, []);
  }
  function Cn(t, e) {
    var n = Kt(dt++, 7);
    return je(n.__H, e) && (n.__ = t(), n.__H = e, n.__h = t), n.__;
  }
  function In() {
    for (var t; t = Ie.shift(); ) {
      var e = t.__H;
      if (t.__P && e)
        try {
          e.__h.some(Nt), e.__h.some(Vt), e.__h = [];
        } catch (n) {
          e.__h = [], E.__e(n, t.__v);
        }
    }
  }
  E.__b = function(t) {
    k = null, Se && Se(t);
  }, E.__ = function(t, e) {
    t && e.__k && e.__k.__m && (t.__m = e.__k.__m), Fe && Fe(t, e);
  }, E.__r = function(t) {
    Pe && Pe(t), dt = 0;
    var e = (k = t.__c).__H;
    e && (Wt === k ? (e.__h = [], k.__h = [], e.__.some(function(n) {
      n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
    })) : (e.__h.some(Nt), e.__h.some(Vt), e.__h = [], dt = 0)), Wt = k;
  }, E.diffed = function(t) {
    De && De(t);
    var e = t.__c;
    e && e.__H && (e.__H.__h.length && (Ie.push(e) !== 1 && Ce === E.requestAnimationFrame || ((Ce = E.requestAnimationFrame) || Sn)(In)), e.__H.__.some(function(n) {
      n.u && (n.__H = n.u, n.u = void 0);
    })), Wt = k = null;
  }, E.__c = function(t, e) {
    e.some(function(n) {
      try {
        n.__h.some(Nt), n.__h = n.__h.filter(function(r) {
          return !r.__ || Vt(r);
        });
      } catch (r) {
        e.some(function(i) {
          i.__h && (i.__h = []);
        }), e = [], E.__e(r, n.__v);
      }
    }), Me && Me(t, e);
  }, E.unmount = function(t) {
    Re && Re(t);
    var e, n = t.__c;
    n && n.__H && (n.__H.__.some(function(r) {
      try {
        Nt(r);
      } catch (i) {
        e = i;
      }
    }), n.__H = void 0, e && E.__e(e, n.__v));
  };
  var Oe = typeof requestAnimationFrame == "function";
  function Sn(t) {
    var e, n = function() {
      clearTimeout(r), Oe && cancelAnimationFrame(e), setTimeout(t);
    }, r = setTimeout(n, 35);
    Oe && (e = requestAnimationFrame(n));
  }
  function Nt(t) {
    var e = k, n = t.__c;
    typeof n == "function" && (t.__c = void 0, n()), k = e;
  }
  function Vt(t) {
    var e = k;
    t.__c = t.__(), k = e;
  }
  function je(t, e) {
    return !t || t.length !== e.length || e.some(function(n, r) {
      return n !== t[r];
    });
  }
  function Be(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Pn(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function Ue(t, e) {
    for (var n in t)
      if (n !== "__source" && !(n in e))
        return !0;
    for (var r in e)
      if (r !== "__source" && t[r] !== e[r])
        return !0;
    return !1;
  }
  function He(t, e) {
    this.props = t, this.context = e;
  }
  (He.prototype = new B()).isPureReactComponent = !0, He.prototype.shouldComponentUpdate = function(t, e) {
    return Ue(this.props, t) || Ue(this.state, e);
  };
  var qe = g.__b;
  g.__b = function(t) {
    t.type && t.type.__f && t.ref && (t.props.ref = t.ref, t.ref = null), qe && qe(t);
  };
  var Dn = g.__e;
  g.__e = function(t, e, n, r) {
    if (t.then) {
      for (var i, o = e; o = o.__; )
        if ((i = o.__c) && i.__c)
          return e.__e == null && (e.__e = n.__e, e.__k = n.__k || []), i.__c(t, e);
    }
    Dn(t, e, n, r);
  };
  var Ye = g.unmount;
  function Ge(t, e, n) {
    return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach(function(r) {
      typeof r.__c == "function" && r.__c();
    }), t.__c.__H = null), (t = Pn({}, t)).__c != null && (t.__c.__P === n && (t.__c.__P = e), t.__c.__e = !0, t.__c = null), t.__k = t.__k && t.__k.map(function(r) {
      return Ge(r, e, n);
    })), t;
  }
  function We(t, e, n) {
    return t && n && (t.__v = null, t.__k = t.__k && t.__k.map(function(r) {
      return We(r, e, n);
    }), t.__c && t.__c.__P === e && (t.__e && n.appendChild(t.__e), t.__c.__e = !0, t.__c.__P = n)), t;
  }
  function Xt() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function Ke(t) {
    var e = t.__ && t.__.__c;
    return e && e.__a && e.__a(t);
  }
  function Tt() {
    this.i = null, this.l = null;
  }
  g.unmount = function(t) {
    var e = t.__c;
    e && (e.__z = !0), e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), Ye && Ye(t);
  }, (Xt.prototype = new B()).__c = function(t, e) {
    var n = e.__c, r = this;
    r.o == null && (r.o = []), r.o.push(n);
    var i = Ke(r.__v), o = !1, a = function() {
      o || r.__z || (o = !0, n.__R = null, i ? i(c) : c());
    };
    n.__R = a;
    var s = n.__P;
    n.__P = null;
    var c = function() {
      if (!--r.__u) {
        if (r.state.__a) {
          var u = r.state.__a;
          r.__v.__k[0] = We(u, u.__c.__P, u.__c.__O);
        }
        var f;
        for (r.setState({ __a: r.__b = null }); f = r.o.pop(); )
          f.__P = s, f.forceUpdate();
      }
    };
    r.__u++ || 32 & e.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), t.then(a, a);
  }, Xt.prototype.componentWillUnmount = function() {
    this.o = [];
  }, Xt.prototype.render = function(t, e) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), r = this.__v.__k[0].__c;
        this.__v.__k[0] = Ge(this.__b, n, r.__O = r.__P);
      }
      this.__b = null;
    }
    var i = e.__a && qt(W, null, t.fallback);
    return i && (i.__u &= -33), [qt(W, null, e.__a ? null : t.children), i];
  };
  var Ve = function(t, e, n) {
    if (++n[1] === n[0] && t.l.delete(e), t.props.revealOrder && (t.props.revealOrder[0] !== "t" || !t.l.size))
      for (n = t.i; n; ) {
        for (; n.length > 3; )
          n.pop()();
        if (n[1] < n[0])
          break;
        t.i = n = n[2];
      }
  };
  (Tt.prototype = new B()).__a = function(t) {
    var e = this, n = Ke(e.__v), r = e.l.get(t);
    return r[0]++, function(i) {
      var o = function() {
        e.props.revealOrder ? (r.push(i), Ve(e, t, r)) : i();
      };
      n ? n(o) : o();
    };
  }, Tt.prototype.render = function(t) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var e = kt(t.children);
    t.revealOrder && t.revealOrder[0] === "b" && e.reverse();
    for (var n = e.length; n--; )
      this.l.set(e[n], this.i = [1, 0, this.i]);
    return t.children;
  }, Tt.prototype.componentDidUpdate = Tt.prototype.componentDidMount = function() {
    var t = this;
    this.l.forEach(function(e, n) {
      Ve(t, n, e);
    });
  };
  var Mn = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Rn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Fn = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, zn = /[A-Z0-9]/g, On = typeof document < "u", jn = function(t) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(t);
  };
  function Lt(t, e, n) {
    return e.__k == null && (e.textContent = ""), Nn(t, e), typeof n == "function" && n(), t ? t.__c : null;
  }
  B.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
    Object.defineProperty(B.prototype, t, { configurable: !0, get: function() {
      return this["UNSAFE_" + t];
    }, set: function(e) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
    } });
  });
  var Xe = g.event;
  g.event = function(t) {
    return Xe && (t = Xe(t)), t.persist = function() {
    }, t.isPropagationStopped = function() {
      return this.cancelBubble;
    }, t.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, t.nativeEvent = t;
  };
  var Bn = { configurable: !0, get: function() {
    return this.class;
  } }, Qe = g.vnode;
  g.vnode = function(t) {
    typeof t.type == "string" && function(e) {
      var n = e.props, r = e.type, i = {}, o = r.indexOf("-") == -1;
      for (var a in n) {
        var s = n[a];
        if (!(a === "value" && "defaultValue" in n && s == null || On && a === "children" && r === "noscript" || a === "class" || a === "className")) {
          var c = a.toLowerCase();
          a === "defaultValue" && "value" in n && n.value == null ? a = "value" : a === "download" && s === !0 ? s = "" : c === "translate" && s === "no" ? s = !1 : c[0] === "o" && c[1] === "n" ? c === "ondoubleclick" ? a = "ondblclick" : c !== "onchange" || r !== "input" && r !== "textarea" || jn(n.type) ? c === "onfocus" ? a = "onfocusin" : c === "onblur" ? a = "onfocusout" : Fn.test(a) && (a = c) : c = a = "oninput" : o && Rn.test(a) ? a = a.replace(zn, "-$&").toLowerCase() : s === null && (s = void 0), c === "oninput" && i[a = c] && (a = "oninputCapture"), i[a] = s;
        }
      }
      r == "select" && (i.multiple && Array.isArray(i.value) && (i.value = kt(n.children).forEach(function(u) {
        u.props.selected = i.value.indexOf(u.props.value) != -1;
      })), i.defaultValue != null && (i.value = kt(n.children).forEach(function(u) {
        u.props.selected = i.multiple ? i.defaultValue.indexOf(u.props.value) != -1 : i.defaultValue == u.props.value;
      }))), n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", Bn)) : n.className && (i.class = i.className = n.className), e.props = i;
    }(t), t.$$typeof = Mn, Qe && Qe(t);
  };
  var Je = g.__r;
  g.__r = function(t) {
    Je && Je(t), t.__c;
  };
  var Ze = g.diffed;
  g.diffed = function(t) {
    Ze && Ze(t);
    var e = t.props, n = t.__e;
    n != null && t.type === "textarea" && "value" in e && e.value !== n.value && (n.value = e.value == null ? "" : e.value);
  };
  const Un = {
    name: "daily-trace-entry",
    author: "每日留痕",
    url: "https://github.com/pjq1992-prog/daily-trace-blinko-plugin",
    version: "1.0.3",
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
  }, Hn = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, qn = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, Ct = "daily-trace-entry", Yn = "apiBase", Qt = "daily-trace-entry:apiBase", K = "http://192.168.3.165:8787", Gn = "fileToken", Jt = "daily-trace-entry:fileToken";
  let Zt = null, te = null;
  function J(t, e = K) {
    if (typeof t != "string")
      return e;
    let n = t.trim();
    return n ? (n = n.replace(/\/+$/g, ""), n || e) : e;
  }
  function ee(t) {
    return typeof t != "string" ? "" : t.trim();
  }
  function Wn(t) {
    if (typeof t != "string")
      return !1;
    const e = J(t, "");
    if (!e)
      return !1;
    try {
      const n = new URL(e);
      return (n.protocol === "http:" || n.protocol === "https:") && !!n.hostname;
    } catch {
      return !1;
    }
  }
  function tn() {
    return Zt ?? K;
  }
  function en() {
    return te ?? "";
  }
  function It(t = {}) {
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
  async function St(t = {}) {
    var a, s, c, u;
    const { storage: e, config: n } = It(t);
    let r, i = !1;
    try {
      const f = await ((s = (a = n == null ? void 0 : n.getPluginConfig) == null ? void 0 : a.query) == null ? void 0 : s.call(a, { pluginName: Ct }));
      if (f && typeof f == "object" && "apiBase" in f) {
        const h = f.apiBase;
        typeof h == "string" && h.trim() && (r = h, i = !0);
      }
    } catch {
    }
    if (!i)
      try {
        const f = (c = e == null ? void 0 : e.getItem) == null ? void 0 : c.call(e, Qt);
        typeof f == "string" && f.trim() && (r = f);
      } catch {
      }
    const o = J(r ?? K);
    if (Zt = o, i)
      try {
        (u = e == null ? void 0 : e.setItem) == null || u.call(e, Qt, o);
      } catch {
      }
    return o;
  }
  async function Kn(t, e = {}) {
    var s;
    const { storage: n, config: r } = It(e), i = J(t, K);
    let o = !1;
    try {
      n && typeof n.setItem == "function" && (n.setItem(Qt, i), o = !0);
    } catch {
      o = !1;
    }
    let a = !1;
    try {
      const c = (s = r == null ? void 0 : r.setPluginConfig) == null ? void 0 : s.mutate;
      typeof c == "function" && (await c({ pluginName: Ct, key: Yn, value: i }), a = !0);
    } catch {
      a = !1;
    }
    return Zt = i, { value: i, persistedToBlinko: a, persistedToLocal: o };
  }
  async function ne(t = {}) {
    var a, s, c, u;
    const { storage: e, config: n } = It(t);
    let r, i = !1;
    try {
      const f = await ((s = (a = n == null ? void 0 : n.getPluginConfig) == null ? void 0 : a.query) == null ? void 0 : s.call(a, { pluginName: Ct }));
      if (f && typeof f == "object" && "fileToken" in f) {
        const h = f.fileToken;
        typeof h == "string" && (r = h, i = !0);
      }
    } catch {
    }
    if (!i)
      try {
        const f = (c = e == null ? void 0 : e.getItem) == null ? void 0 : c.call(e, Jt);
        typeof f == "string" && (r = f);
      } catch {
      }
    const o = ee(r);
    if (te = o, i)
      try {
        (u = e == null ? void 0 : e.setItem) == null || u.call(e, Jt, o);
      } catch {
      }
    return o;
  }
  async function Vn(t, e = {}) {
    var s;
    const { storage: n, config: r } = It(e), i = ee(t);
    let o = !1;
    try {
      n && typeof n.setItem == "function" && (n.setItem(Jt, i), o = !0);
    } catch {
      o = !1;
    }
    let a = !1;
    try {
      const c = (s = r == null ? void 0 : r.setPluginConfig) == null ? void 0 : s.mutate;
      typeof c == "function" && (await c({ pluginName: Ct, key: Gn, value: i }), a = !0);
    } catch {
      a = !1;
    }
    return te = i, { value: i, persistedToBlinko: a, persistedToLocal: o };
  }
  class N extends Error {
    constructor(n, r, i = {}) {
      super(r);
      nt(this, "kind");
      nt(this, "status");
      nt(this, "url");
      this.name = "ApiError", this.kind = n, this.status = i.status, this.url = i.url, i.cause !== void 0 && (this.cause = i.cause);
    }
  }
  const ie = 1e4, Xn = /^(\d{4})-(\d{2})-(\d{2})$/;
  function ut(t) {
    if (typeof t != "string")
      return !1;
    const e = Xn.exec(t);
    if (!e)
      return !1;
    const n = Number(e[1]), r = Number(e[2]), i = Number(e[3]);
    if (r < 1 || r > 12 || i < 1 || i > 31)
      return !1;
    const o = new Date(Date.UTC(n, r - 1, i));
    return o.getUTCFullYear() === n && o.getUTCMonth() === r - 1 && o.getUTCDate() === i;
  }
  function Z(t = /* @__PURE__ */ new Date()) {
    const e = t instanceof Date && !Number.isNaN(t.getTime()) ? t : /* @__PURE__ */ new Date(), n = e.getFullYear(), r = String(e.getMonth() + 1).padStart(2, "0"), i = String(e.getDate()).padStart(2, "0");
    return `${n}-${r}-${i}`;
  }
  function Pt(t, e = /* @__PURE__ */ new Date()) {
    if (t instanceof Date && !Number.isNaN(t.getTime()))
      return Z(t);
    if (typeof t == "number" && Number.isFinite(t)) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return Z(n);
    }
    if (typeof t == "string" && t.trim()) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return Z(n);
    }
    return Z(e);
  }
  function Qn(t, e = {}) {
    const n = J(t), r = [];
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
      if (!ut(i))
        throw new RangeError(`Invalid day: expected YYYY-MM-DD, got "${i}"`);
      r.push(`day=${encodeURIComponent(i)}`);
    }
    if (e.limit !== void 0 && e.limit !== null) {
      const i = Number(e.limit);
      if (!Number.isInteger(i) || i <= 0)
        throw new RangeError(`Invalid limit: expected a positive integer, got "${e.limit}"`);
      r.push(`limit=${i}`);
    }
    return r.length > 0 ? `${n}/records.json?${r.join("&")}` : `${n}/records.json`;
  }
  function Jn(t, e) {
    if (!ut(e))
      throw new RangeError(`Invalid date: expected YYYY-MM-DD, got "${String(e)}"`);
    return `${J(t)}/daily/${e}.md`;
  }
  function pt(t, e, n, r = {}) {
    const i = J(t), o = encodeURIComponent(String(e ?? "")), a = [], s = typeof n == "string" ? n.trim() : "";
    s && a.push(`token=${encodeURIComponent(s)}`), r.download && a.push("download=1");
    const c = a.length > 0 ? `?${a.join("&")}` : "";
    return `${i}/files/${o}${c}`;
  }
  function nn(t) {
    if (!t || typeof t != "object")
      return !1;
    const e = t.name;
    return e === "AbortError" || e === "TimeoutError";
  }
  function rn(t) {
    if (t instanceof N)
      switch (t.kind) {
        case "timeout":
          return `请求超时：每日留痕服务在 ${Math.round(ie / 1e3)} 秒内未响应，请检查 API 地址与网络。`;
        case "network":
          return "无法连接到每日留痕服务：请检查 API 地址是否正确、服务是否已启动，以及 Blinko 页面跨域访问（CORS）是否已放行。";
        case "http":
          return `每日留痕服务返回错误（HTTP ${t.status ?? "未知"}）。`;
        case "aborted":
          return "请求已取消。";
        case "invalid":
          return t.message || "请求参数无效。";
        case "server":
          return `每日留痕服务返回错误：${t.message || "未知错误"}。`;
      }
    return t instanceof RangeError || t instanceof Error && t.message ? t.message : "发生未知错误，请稍后重试。";
  }
  async function Zn(t, e = {}) {
    const n = e.timeoutMs ?? ie, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new N("network", "当前环境不支持 fetch。", { url: t });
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
        let c = "";
        try {
          c = (await s.text()).trim().slice(0, 200);
        } catch {
          c = "";
        }
        throw new N(
          "http",
          `HTTP ${s.status}${c ? `: ${c}` : ""}`,
          { status: s.status, url: t }
        );
      }
      return await s.text();
    } catch (s) {
      throw s instanceof N ? s : nn(s) ? o ? new N("timeout", `Request timed out after ${n}ms`, { url: t, cause: s }) : new N("aborted", "Request was aborted", { url: t, cause: s }) : new N(
        "network",
        `Network request failed: ${s instanceof Error ? s.message : String(s)}`,
        { url: t, cause: s }
      );
    } finally {
      a !== void 0 && clearTimeout(a);
    }
  }
  async function ti(t, e = {}) {
    const n = e.timeoutMs ?? ie, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new N("network", "当前环境不支持 fetch。", { url: t });
    const i = typeof AbortController < "u" ? new AbortController() : void 0;
    let o = !1;
    const a = i ? setTimeout(() => {
      o = !0, i.abort();
    }, n) : void 0;
    try {
      const s = await r(t, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: i == null ? void 0 : i.signal
      });
      if (!s.ok) {
        let u = "";
        try {
          u = (await s.text()).trim().slice(0, 200);
        } catch {
          u = "";
        }
        throw new N(
          "http",
          `HTTP ${s.status}${u ? `: ${u}` : ""}`,
          { status: s.status, url: t }
        );
      }
      let c;
      try {
        c = await s.json();
      } catch (u) {
        throw new N("invalid", "每日留痕服务返回的不是有效 JSON。", {
          url: t,
          cause: u
        });
      }
      if (c && typeof c == "object" && c.ok === !1) {
        const u = c.error;
        throw new N(
          "server",
          typeof u == "string" && u.trim() ? u.trim() : "服务处理失败",
          { url: t }
        );
      }
      return c;
    } catch (s) {
      throw s instanceof N ? s : nn(s) ? o ? new N("timeout", `Request timed out after ${n}ms`, { url: t, cause: s }) : new N("aborted", "Request was aborted", { url: t, cause: s }) : new N(
        "network",
        `Network request failed: ${s instanceof Error ? s.message : String(s)}`,
        { url: t, cause: s }
      );
    } finally {
      a !== void 0 && clearTimeout(a);
    }
  }
  async function ei(t, e = {}, n = {}) {
    const r = Qn(t, e);
    return ti(r, n);
  }
  async function ni(t, e, n = {}) {
    const r = Jn(t, e);
    return Zn(r, n);
  }
  const C = "dt-floating-entry", re = "dt-floating-entry-style", oe = "dt-floating-pos-v1", Dt = "dt-panel-open", Mt = "dt-panel-close", ft = "dt-floating-dragging", ht = "dt-floating-hidden", ii = 5, V = 8, ri = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>", oi = `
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
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: none;
  box-shadow: 0 6px 20px rgba(0, 0, 0, .28);
  -webkit-tap-highlight-color: transparent;
  transition: left .18s ease, top .18s ease, opacity .15s ease, visibility .15s ease;
}
#${C}:hover { background: rgba(24, 24, 27, .98); }
#${C}:active { transform: scale(.97); }
#${C}:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
#${C} svg { flex: 0 0 auto; width: 16px; height: 16px; }
#${C}.${ft} {
  cursor: grabbing;
  transition: none !important;
}
#${C}.${ft}:active { transform: none; }
#${C}.${ht} {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
@media (max-width: 768px) {
  #${C} {
    right: 12px;
    bottom: calc(80px + env(safe-area-inset-bottom, 0px));
    padding: 0 12px;
  }
}
`;
  function ae(t, e, n) {
    return !Number.isFinite(t) || t < e ? e : t > n ? n : t;
  }
  function it(t) {
    return ae(t, 0, 1);
  }
  function se(t, e, n = V) {
    const r = Math.max(0, Number.isFinite(t.width) ? t.width : 0), i = Math.max(0, Number.isFinite(t.height) ? t.height : 0), o = Number.isFinite(e.width) ? e.width : 0, a = Number.isFinite(e.height) ? e.height : 0, s = Math.max(n, o - n - r), c = Math.max(n, a - n - i);
    return {
      left: ae(t.left, n, s),
      top: ae(t.top, n, c),
      width: r,
      height: i
    };
  }
  function ai(t, e, n = V) {
    const r = se(t, e, n), i = Math.max(n, e.width - n - r.width), a = r.left + r.width / 2 <= e.width / 2 ? "left" : "right";
    return {
      left: a === "left" ? n : i,
      top: r.top,
      edge: a
    };
  }
  function si(t, e, n = V) {
    const r = Math.max(0, e.width - t.width - n * 2), i = Math.max(0, e.height - t.height - n * 2);
    return {
      xRatio: r > 0 ? it((t.left - n) / r) : 0,
      yRatio: i > 0 ? it((t.top - n) / i) : 0
    };
  }
  function li(t, e, n, r = V) {
    const i = Math.max(0, n.width - e.width - r * 2), o = Math.max(0, n.height - e.height - r * 2), a = r + it(t.xRatio) * i, s = r + it(t.yRatio) * o, c = se(
      { left: a, top: s, width: e.width, height: e.height },
      n,
      r
    );
    return { left: c.left, top: c.top };
  }
  function ci(t) {
    let e = t;
    if (typeof t == "string")
      try {
        e = JSON.parse(t);
      } catch {
        return null;
      }
    if (!e || typeof e != "object" || Array.isArray(e))
      return null;
    const n = e, r = Number(n.xRatio), i = Number(n.yRatio);
    return !Number.isFinite(r) || !Number.isFinite(i) ? null : { xRatio: it(r), yRatio: it(i) };
  }
  const rt = /* @__PURE__ */ new WeakMap();
  function Rt(t) {
    try {
      return t.defaultView ?? (typeof window < "u" ? window : void 0);
    } catch {
      return;
    }
  }
  function le(t) {
    try {
      const e = t ?? (typeof document < "u" ? document : null), n = e ? Rt(e) : typeof window < "u" ? window : void 0;
      return (n == null ? void 0 : n.localStorage) ?? (e == null ? void 0 : e.localStorage) ?? null;
    } catch {
      return null;
    }
  }
  function di(t) {
    const e = le(t);
    if (!e || typeof e.getItem != "function")
      return null;
    try {
      return ci(e.getItem(oe));
    } catch {
      return null;
    }
  }
  function ui(t, e) {
    const n = le(t);
    if (!(!n || typeof n.setItem != "function"))
      try {
        n.setItem(oe, JSON.stringify(e));
      } catch {
      }
  }
  function pi(t) {
    const e = le(t);
    if (!(!e || typeof e.removeItem != "function"))
      try {
        e.removeItem(oe);
      } catch {
      }
  }
  function on(t) {
    if (t.getElementById(re))
      return;
    const e = t.createElement("style");
    e.id = re, e.textContent = oi;
    const n = t.head ?? t.body;
    n == null || n.appendChild(e);
  }
  function fi(t) {
    const e = t.createElement("button");
    return e.id = C, e.setAttribute("type", "button"), e.setAttribute("title", "每日留痕：搜索记录 / 查看日报（可拖动）"), e.setAttribute("aria-label", "每日留痕"), e.innerHTML = `${ri}<span>每日留痕</span>`, e;
  }
  function ce(t, e) {
    const n = t.classList;
    if (n && typeof n.add == "function") {
      n.add(e);
      return;
    }
    const i = String(t.className ?? "").split(/\s+/).filter(Boolean);
    i.includes(e) || (i.push(e), t.className = i.join(" "));
  }
  function de(t, e) {
    const n = t.classList;
    if (n && typeof n.remove == "function") {
      n.remove(e);
      return;
    }
    const i = String(t.className ?? "").split(/\s+/).filter(Boolean).filter((o) => o !== e);
    t.className = i.join(" ");
  }
  function hi(t, e) {
    const n = t.classList;
    return n && typeof n.contains == "function" ? n.contains(e) : String(t.className ?? "").split(/\s+/).includes(e);
  }
  function ue(t) {
    var i, o;
    const e = Rt(t);
    let n = Number(e == null ? void 0 : e.innerWidth), r = Number(e == null ? void 0 : e.innerHeight);
    return (!Number.isFinite(n) || n <= 0) && (n = Number(((i = t.documentElement) == null ? void 0 : i.clientWidth) ?? 0)), (!Number.isFinite(r) || r <= 0) && (r = Number(((o = t.documentElement) == null ? void 0 : o.clientHeight) ?? 0)), {
      width: Number.isFinite(n) && n > 0 ? n : 0,
      height: Number.isFinite(r) && r > 0 ? r : 0
    };
  }
  function an(t, e) {
    if (typeof t == "number" && Number.isFinite(t))
      return t;
    if (typeof t == "string") {
      const n = parseFloat(t);
      if (Number.isFinite(n))
        return n;
    }
    return e;
  }
  function sn(t) {
    let e = null;
    try {
      e = typeof t.getBoundingClientRect == "function" ? t.getBoundingClientRect() : null;
    } catch {
      e = null;
    }
    const n = t.style, r = e && Number.isFinite(e.width) && e.width > 0 ? e.width : Number(t.offsetWidth) > 0 ? Number(t.offsetWidth) : 96, i = e && Number.isFinite(e.height) && e.height > 0 ? e.height : Number(t.offsetHeight) > 0 ? Number(t.offsetHeight) : 44, o = e && Number.isFinite(e.left) ? e.left : an(n == null ? void 0 : n.left, 0), a = e && Number.isFinite(e.top) ? e.top : an(n == null ? void 0 : n.top, 0);
    return { left: o, top: a, width: r, height: i };
  }
  function pe(t, e, n) {
    const r = t.style;
    r && (r.left = `${Math.round(e)}px`, r.top = `${Math.round(n)}px`, r.right = "auto", r.bottom = "auto");
  }
  function _i(t) {
    const e = t == null ? void 0 : t.style;
    e && (e.left = "", e.top = "", e.right = "", e.bottom = "");
  }
  function ln(t, e, n) {
    const r = ue(t);
    if (r.width <= 0 || r.height <= 0)
      return;
    const i = sn(e.button), o = li(
      n,
      { width: i.width, height: i.height },
      r,
      V
    );
    pe(e.button, o.left, o.top);
  }
  function tt(t, e, n) {
    var r;
    try {
      (r = t.addEventListener) == null || r.call(t, e, n);
    } catch {
    }
  }
  function O(t, e, n) {
    var r;
    try {
      (r = t.removeEventListener) == null || r.call(t, e, n);
    } catch {
    }
  }
  function gi(t, e) {
    var f, h;
    on(t);
    const n = rt.get(t);
    if (n)
      return n.onClick = e, t.getElementById(C) || (f = t.body) == null || f.appendChild(n.button), () => cn(t);
    const r = fi(t), i = {
      button: r,
      onClick: e,
      listener: () => {
      },
      pointerDownListener: () => {
      },
      pointerMoveListener: () => {
      },
      pointerUpListener: () => {
      },
      resizeListener: () => {
      },
      panelOpenListener: () => {
      },
      panelCloseListener: () => {
      },
      drag: null,
      ratios: null,
      openPanels: 0,
      hidden: !1,
      suppressClick: !1
    };
    i.listener = (l) => {
      if (i.suppressClick) {
        i.suppressClick = !1, l && typeof l.preventDefault == "function" && l.preventDefault(), l && typeof l.stopPropagation == "function" && l.stopPropagation();
        return;
      }
      try {
        i.onClick();
      } catch (p) {
        console.warn("[daily-trace-entry] floating entry click failed", p);
      }
    }, i.pointerDownListener = (l) => {
      var m;
      if (!l || i.drag || l.isPrimary === !1 || typeof l.button == "number" && l.button !== 0)
        return;
      i.suppressClick = !1;
      const p = sn(r), _ = typeof l.pointerId == "number" ? l.pointerId : null;
      if (i.drag = {
        pointerId: _,
        startX: Number(l.clientX) || 0,
        startY: Number(l.clientY) || 0,
        startLeft: p.left,
        startTop: p.top,
        lastLeft: p.left,
        lastTop: p.top,
        width: p.width,
        height: p.height,
        dragging: !1
      }, _ !== null)
        try {
          (m = r.setPointerCapture) == null || m.call(r, _);
        } catch {
        }
      tt(t, "pointermove", i.pointerMoveListener), tt(t, "pointerup", i.pointerUpListener), tt(t, "pointercancel", i.pointerUpListener);
    }, i.pointerMoveListener = (l) => {
      const p = i.drag;
      if (!p || !l || p.pointerId !== null && l.pointerId !== void 0 && l.pointerId !== p.pointerId)
        return;
      const _ = (Number(l.clientX) || 0) - p.startX, m = (Number(l.clientY) || 0) - p.startY;
      if (!p.dragging) {
        if (Math.hypot(_, m) < ii)
          return;
        p.dragging = !0, i.suppressClick = !0, ce(r, ft);
      }
      typeof l.preventDefault == "function" && l.preventDefault();
      const y = ue(t);
      if (y.width <= 0 || y.height <= 0)
        return;
      const v = se(
        {
          left: p.startLeft + _,
          top: p.startTop + m,
          width: p.width,
          height: p.height
        },
        y,
        V
      );
      p.lastLeft = v.left, p.lastTop = v.top, pe(r, v.left, v.top);
    }, i.pointerUpListener = (l) => {
      var v;
      const p = i.drag;
      if (!p || p.pointerId !== null && (l == null ? void 0 : l.pointerId) !== void 0 && l.pointerId !== p.pointerId)
        return;
      if (O(t, "pointermove", i.pointerMoveListener), O(t, "pointerup", i.pointerUpListener), O(t, "pointercancel", i.pointerUpListener), p.pointerId !== null)
        try {
          (v = r.releasePointerCapture) == null || v.call(r, p.pointerId);
        } catch {
        }
      if (i.drag = null, !p.dragging)
        return;
      de(r, ft);
      const _ = ue(t);
      if (_.width <= 0 || _.height <= 0)
        return;
      const m = ai(
        { left: p.lastLeft, top: p.lastTop, width: p.width, height: p.height },
        _,
        V
      );
      pe(r, m.left, m.top);
      const y = si(
        { left: m.left, top: m.top, width: p.width, height: p.height },
        _,
        V
      );
      i.ratios = y, ui(t, y);
    }, i.resizeListener = () => {
      i.ratios && ln(t, i, i.ratios);
    }, i.panelOpenListener = () => {
      i.openPanels += 1, i.hidden = !0, ce(r, ht);
    }, i.panelCloseListener = () => {
      i.openPanels = Math.max(0, i.openPanels - 1), i.openPanels === 0 && (i.hidden = !1, de(r, ht));
    }, r.addEventListener("click", i.listener), r.addEventListener("pointerdown", i.pointerDownListener), (h = t.body) == null || h.appendChild(r), rt.set(t, i), tt(t, "resize", i.resizeListener), tt(t, "orientationchange", i.resizeListener), tt(t, Dt, i.panelOpenListener), tt(t, Mt, i.panelCloseListener);
    const o = di(t);
    o && (i.ratios = o, ln(t, i, o));
    const a = () => {
      var p;
      if (!rt.has(t))
        return;
      on(t), t.getElementById(C) || ((p = t.body) == null || p.appendChild(i.button), i.hidden && !hi(i.button, ht) && ce(i.button, ht));
    }, s = Rt(t), c = (s == null ? void 0 : s.MutationObserver) ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
    if (typeof c == "function")
      try {
        const l = new c(() => a()), p = t.body ?? t.documentElement;
        p && l.observe(p, { childList: !0, subtree: !0 }), i.observer = l;
      } catch (l) {
        console.warn("[daily-trace-entry] failed to observe floating entry", l);
      }
    const u = (s == null ? void 0 : s.setInterval) ?? (typeof setInterval < "u" ? setInterval : void 0);
    if (typeof u == "function")
      try {
        i.intervalId = u(a, 1500);
      } catch {
      }
    return () => cn(t);
  }
  function mi(t) {
    const e = t ?? (typeof document < "u" ? document : null);
    pi(e);
    const n = (e == null ? void 0 : e.getElementById(C)) ?? null;
    if (_i(n), n && de(n, ft), e) {
      const r = rt.get(e);
      r && (r.ratios = null, r.drag && (r.drag = null));
    }
  }
  function cn(t) {
    var n, r, i, o, a, s, c, u;
    const e = rt.get(t);
    if (e) {
      if (e.button.removeEventListener("click", e.listener), e.button.removeEventListener("pointerdown", e.pointerDownListener), O(t, "pointermove", e.pointerMoveListener), O(t, "pointerup", e.pointerUpListener), O(t, "pointercancel", e.pointerUpListener), O(t, "resize", e.resizeListener), O(t, "orientationchange", e.resizeListener), O(t, Dt, e.panelOpenListener), O(t, Mt, e.panelCloseListener), ((n = e.drag) == null ? void 0 : n.pointerId) != null)
        try {
          (i = (r = e.button).releasePointerCapture) == null || i.call(r, e.drag.pointerId);
        } catch {
        }
      if (e.drag = null, (o = e.observer) == null || o.disconnect(), e.intervalId !== void 0) {
        const f = Rt(t), h = (f == null ? void 0 : f.clearInterval) ?? (typeof clearInterval < "u" ? clearInterval : void 0);
        try {
          typeof h == "function" && h(e.intervalId);
        } catch {
        }
      }
      (s = (a = e.button).remove) == null || s.call(a), rt.delete(t);
    }
    (c = t.getElementById(C)) == null || c.remove(), (u = t.getElementById(re)) == null || u.remove();
  }
  const yi = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function X(t) {
    return (t == null ? "" : String(t)).replace(/[&<>"']/g, (n) => yi[n] ?? n);
  }
  function _t(t) {
    return t.split("`").map((n, r) => r % 2 === 1 ? `<code class="dt-inline-code">${n}</code>` : n.replace(/\*\*([^*]+)\*\*/g, '<strong class="dt-strong">$1</strong>')).join("");
  }
  function bi(t) {
    const n = (t == null ? "" : String(t)).replace(/\r\n?/g, `
`).split(`
`), r = [];
    let i = [], o = [], a = null, s = !1, c = [];
    const u = () => {
      i.length !== 0 && (r.push(`<p class="dt-p">${i.map(_t).join("<br/>")}</p>`), i = []);
    }, f = () => {
      a && (r.push(`</${a}>`), a = null);
    }, h = () => {
      if (o.length === 0)
        return;
      const p = o.map((_) => `<p class="dt-p">${_t(_)}</p>`).join("");
      r.push(`<blockquote class="dt-quote">${p}</blockquote>`), o = [];
    }, l = () => {
      u(), f(), h();
    };
    for (const p of n) {
      const _ = p.trim();
      if (_.startsWith("```")) {
        l(), s ? (r.push(`<pre class="dt-pre"><code class="dt-code">${X(c.join(`
`))}</code></pre>`), s = !1, c = []) : (s = !0, c = []);
        continue;
      }
      if (s) {
        c.push(p);
        continue;
      }
      const m = X(p), y = m.trim();
      if (!y) {
        l();
        continue;
      }
      if (/^([-*_])(?:\s*\1){2,}$/.test(_)) {
        l(), r.push('<hr class="dt-hr"/>');
        continue;
      }
      const v = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(y);
      if (v) {
        l();
        const T = v[1].length;
        r.push(`<h${T} class="dt-heading dt-h${T}">${_t(v[2])}</h${T}>`);
        continue;
      }
      const x = /^&gt;\s?(.*)$/.exec(y);
      if (x) {
        u(), f(), o.push(x[1]);
        continue;
      }
      const $ = /^\s*[-*+]\s+(.*)$/.exec(m);
      if ($) {
        u(), h(), a !== "ul" && (f(), a = "ul", r.push('<ul class="dt-list">')), r.push(`<li class="dt-li">${_t($[1])}</li>`);
        continue;
      }
      const R = /^\s*\d+[.)]\s+(.*)$/.exec(m);
      if (R) {
        u(), h(), a !== "ol" && (f(), a = "ol", r.push('<ol class="dt-list">')), r.push(`<li class="dt-li">${_t(R[1])}</li>`);
        continue;
      }
      a && f(), h(), i.push(y);
    }
    return s && r.push(`<pre class="dt-pre"><code class="dt-code">${X(c.join(`
`))}</code></pre>`), l(), r.join("");
  }
  const dn = {
    title: "标题",
    summary: "摘要",
    raw_note: "正文",
    attachment_ocr: "附件文字",
    attachment_caption: "附件描述"
  }, xi = {
    who: "人物",
    org: "机构",
    project: "项目",
    place: "地点",
    amount: "金额",
    date: "日期",
    status: "状态",
    keyword: "关键词",
    type: "类型"
  }, vi = {
    pdf: "PDF",
    photo: "图片",
    voice: "语音",
    memo: "备忘",
    todo: "待办",
    other: "其他"
  }, un = {
    needs_review: "待确认",
    done: ""
  };
  function w(t) {
    return typeof t == "string" ? t : t == null ? "" : String(t);
  }
  function ot(t) {
    return t && typeof t == "object" && !Array.isArray(t) ? t : null;
  }
  function Ft(t, e) {
    const n = typeof t == "number" ? t : Number(t);
    return !Number.isFinite(n) || n < 0 ? e : Math.floor(n);
  }
  function wi(t) {
    const e = ot(t);
    if (!e)
      return null;
    const n = w(e.text), i = w(e.excerpt) || n;
    if (!i.trim())
      return null;
    const o = w(e.field), a = w(e.label) || dn[o] || o || "片段", s = w(e.filename);
    return {
      field: o,
      label: a,
      text: n,
      excerpt: i,
      ...s ? { filename: s } : {}
    };
  }
  function ki(t) {
    const e = ot(t);
    if (!e)
      return null;
    const n = w(e.field), r = w(e.value).trim();
    return r ? { field: n, value: r } : null;
  }
  function pn(t) {
    const e = ot(t);
    if (!e)
      return null;
    const n = w(e.filename).trim();
    if (!n)
      return null;
    const r = w(e.path), i = w(e.id).trim(), o = w(e.mime).trim(), a = w(e.kind).trim(), s = typeof e.matched == "boolean" ? e.matched : void 0;
    return {
      filename: n,
      path: r,
      ...i ? { id: i } : {},
      ...o ? { mime: o } : {},
      ...a ? { kind: a } : {},
      ...s !== void 0 ? { matched: s } : {}
    };
  }
  function Ei(t) {
    return t.id ? `id:${t.id}` : `file:${t.filename}|${t.path}`;
  }
  function fn(t, e) {
    return t.id && e.id && t.id === e.id ? !0 : t.filename !== e.filename ? !1 : !t.path || !e.path ? !0 : t.path === e.path;
  }
  function $i(t) {
    const e = ot(t);
    if (!e)
      return null;
    const n = Array.isArray(e.highlights) ? e.highlights.map(wi).filter((c) => c !== null).slice(0, 4) : [], r = Array.isArray(e.entities) ? e.entities.map(ki).filter((c) => c !== null) : [], i = Array.isArray(e.attachments) ? e.attachments.map(pn).filter((c) => c !== null) : [], o = Array.isArray(e.all_attachments) ? e.all_attachments.map(pn).filter((c) => c !== null) : null, a = o !== null, s = o !== null ? o : i.map((c) => ({ ...c, matched: c.matched ?? !0 }));
    return {
      id: w(e.id),
      day: w(e.day),
      createdAt: w(e.created_at) || w(e.createdAt),
      kind: w(e.kind),
      status: w(e.status),
      title: w(e.title),
      highlights: n,
      entities: r,
      attachments: i,
      allAttachments: s,
      allAttachmentsComplete: a,
      entityTotal: Ft(e.entity_total, r.length),
      attachmentTotal: Ft(e.attachment_total, i.length)
    };
  }
  function Ai(t) {
    const e = ot(t) ?? {}, n = Array.isArray(e.records) ? e.records.map($i).filter((o) => o !== null) : [], r = ot(e.query) ?? {}, i = {
      q: typeof r.q == "string" ? r.q : null,
      semantic: typeof r.semantic == "string" ? r.semantic : null,
      day: typeof r.day == "string" ? r.day : null,
      limit: typeof r.limit == "number" && Number.isFinite(r.limit) ? r.limit : null
    };
    return {
      ok: e.ok !== !1,
      query: i,
      querySummary: w(e.query_summary),
      total: Ft(e.total, n.length),
      returned: Ft(e.returned, n.length),
      records: n
    };
  }
  function Ni(t) {
    const e = w(t), n = /* @__PURE__ */ new Set(), r = [];
    for (const i of e.split(/\s+/)) {
      const o = i.trim();
      if (!o)
        continue;
      const a = o.toLowerCase();
      n.has(a) || (n.add(a), r.push(o));
    }
    return r;
  }
  function Ti(t) {
    return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function Li(t, e) {
    const n = w(t), r = Ni(e);
    if (!n)
      return "";
    if (r.length === 0)
      return X(n);
    const o = [...r].sort((f, h) => h.length - f.length).map(Ti).join("|");
    let a;
    try {
      a = new RegExp(o, "gi");
    } catch {
      return X(n);
    }
    let s = "", c = 0, u;
    for (; (u = a.exec(n)) !== null; ) {
      if (u[0].length === 0) {
        a.lastIndex += 1;
        continue;
      }
      u.index > c && (s += X(n.slice(c, u.index))), s += `<mark class="dt-mark">${X(u[0])}</mark>`, c = u.index + u[0].length;
    }
    return c < n.length && (s += X(n.slice(c))), s;
  }
  function Ci(t, e) {
    return dn[t] || e || t || "片段";
  }
  function Ii(t) {
    return xi[t] || t || "标签";
  }
  function Si(t) {
    return vi[t.toLowerCase()] || "其他";
  }
  function Pi(t) {
    const e = t.toLowerCase();
    return e in un ? un[e] || null : t || null;
  }
  const Di = /* @__PURE__ */ new Set([
    "image/heic",
    "image/heif",
    "image/heic-sequence",
    "image/heif-sequence",
    "image/tiff",
    "image/tif",
    "image/x-adobe-dng"
  ]), Mi = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "bmp", "avif"]);
  function hn(t) {
    if (!t)
      return !1;
    const n = (typeof t.mime == "string" ? t.mime : "").split(";")[0].trim().toLowerCase();
    if (n.startsWith("image/") && !Di.has(n))
      return !0;
    const r = typeof t.filename == "string" ? t.filename.trim() : "", i = r.lastIndexOf(".");
    if (i < 0 || i === r.length - 1)
      return !1;
    const o = r.slice(i + 1).toLowerCase();
    return Mi.has(o);
  }
  function Ri(t, e) {
    const n = typeof e == "string" ? e.trim() : "";
    if (!n || !Array.isArray(t))
      return null;
    const r = t.find((o) => o && o.filename === n);
    if (r)
      return r;
    const i = n.toLowerCase();
    return t.find((o) => o && o.filename.trim().toLowerCase() === i) ?? null;
  }
  function Fi(t, e = 0) {
    const n = t.day || (t.createdAt ? t.createdAt.slice(0, 10) : ""), r = t.status.toLowerCase();
    return {
      id: t.id || `record-${e}`,
      title: t.title.trim() || "未命名记录",
      day: n,
      kind: t.kind,
      kindLabel: Si(t.kind),
      status: t.status,
      statusLabel: Pi(t.status),
      statusTone: r === "needs_review" ? "warning" : "normal",
      highlights: t.highlights.slice(0, 4).map((i, o) => ({
        key: `${i.field || i.label}-${o}`,
        field: i.field,
        label: Ci(i.field, i.label),
        excerpt: i.excerpt || i.text,
        ...i.filename ? { filename: i.filename } : {}
      })),
      entities: t.entities.map((i, o) => ({
        key: `${i.field}-${i.value}-${o}`,
        field: i.field,
        label: Ii(i.field),
        value: i.value
      })),
      hiddenEntityCount: Math.max(0, t.entityTotal - t.entities.length),
      attachments: t.attachments.map((i, o) => ({
        key: `${i.filename}-${o}`,
        filename: i.filename,
        path: i.path,
        ...i.id ? { id: i.id } : {},
        ...i.mime ? { mime: i.mime } : {},
        ...i.kind ? { kind: i.kind } : {},
        matched: !0,
        previewable: hn(i)
      })),
      allAttachments: t.allAttachments.map((i, o) => ({
        key: `${Ei(i)}-${o}`,
        filename: i.filename,
        path: i.path,
        ...i.id ? { id: i.id } : {},
        ...i.mime ? { mime: i.mime } : {},
        ...i.kind ? { kind: i.kind } : {},
        matched: typeof i.matched == "boolean" ? i.matched : t.attachments.some((a) => fn(i, a)),
        previewable: hn(i)
      })),
      showAllAttachments: t.allAttachmentsComplete && t.allAttachments.length > 0 && (t.attachmentTotal > t.attachments.length || t.allAttachments.some(
        (i) => !t.attachments.some((o) => fn(i, o))
      )),
      hiddenAttachmentCount: Math.max(0, t.attachmentTotal - t.attachments.length)
    };
  }
  function zi(t, e = {}) {
    const n = (e.q ?? t.query.q ?? "").trim(), r = (e.day ?? t.query.day ?? "").trim(), i = t.total, o = t.returned, a = `找到 ${i} 条相关记录`, s = o < i ? `${a}（显示前 ${o} 条）` : a, c = [];
    return n && c.push({ key: "q", label: "关键词", value: n, text: `关键词：${n}` }), r && c.push({ key: "day", label: "日期", value: r, text: `日期：${r}` }), {
      text: s,
      total: i,
      returned: o,
      filters: c,
      matchHint: n ? "仅显示与关键词关联的内容" : null
    };
  }
  function Oi(t = {}) {
    const e = (t.q ?? "").trim(), n = (t.day ?? "").trim(), r = e ? `没有找到与「${e}」相关的记录` : n ? `没有找到 ${n} 的记录` : "没有找到相关记录", i = [];
    return e && i.push("换个更短或更常见的关键词"), n && i.push("去掉日期过滤试试"), i.length === 0 && i.push("换个关键词再搜索"), { title: r, hint: `建议：${i.join("，或")}。` };
  }
  const _n = `
.dt-root {
  font-family: inherit;
  color: var(--foreground, inherit);
  width: 100%;
  max-width: 860px;
  min-width: 280px;
  box-sizing: border-box;
  line-height: 1.5;
}
.dt-root * { box-sizing: border-box; }
.dt-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.dt-header-main { min-width: 0; }
.dt-title { font-size: 17px; font-weight: 600; margin: 0; }
.dt-sub { font-size: 12px; opacity: .7; margin-top: 2px; word-break: break-all; }
.dt-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
.dt-search-box { flex: 1 1 260px; min-width: 180px; }
.dt-input {
  height: 38px;
  padding: 0 12px;
  border-radius: var(--radius, 8px);
  border: 1px solid var(--border, rgba(128,128,128,.35));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  width: 100%;
}
.dt-input::placeholder { color: inherit; opacity: .5; }
.dt-input:focus { border-color: var(--primary, rgba(128,128,128,.8)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary, #2563eb) 18%, transparent); }
.dt-date-field { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; opacity: .95; flex: 0 1 auto; }
.dt-date-label { opacity: .7; white-space: nowrap; }
.dt-input-date { width: 148px; padding: 0 8px; }
.dt-actions { display: flex; gap: 8px; flex: 0 0 auto; }
.dt-btn {
  min-height: 38px;
  padding: 0 14px;
  border-radius: var(--radius, 8px);
  border: 1px solid var(--border, rgba(128,128,128,.4));
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: background .15s ease, opacity .15s ease;
}
.dt-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--foreground, #888) 8%, transparent); }
.dt-btn:disabled { opacity: .55; cursor: not-allowed; }
.dt-btn-primary {
  background: var(--primary, #2563eb);
  border-color: var(--primary, #2563eb);
  color: var(--primary-foreground, #fff);
}
.dt-btn-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--primary, #2563eb) 88%, #000);
}
.dt-btn-secondary { background: var(--secondbackground, rgba(128,128,128,.08)); }
.dt-btn-close { min-height: 30px; padding: 0 10px; font-size: 13px; }
.dt-btn-retry { min-height: 30px; padding: 0 10px; font-size: 13px; }
.dt-link-btn {
  border: none;
  background: transparent;
  color: var(--primary, #2563eb);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
}
.dt-link-btn:hover { text-decoration: underline; }
.dt-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--radius, 8px);
  font-size: 13px;
  margin-bottom: 10px;
  background: var(--secondbackground, rgba(128,128,128,.08));
  opacity: .85;
}
.dt-spinner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  display: inline-block;
  animation: dt-spin .8s linear infinite;
}
@keyframes dt-spin { to { transform: rotate(360deg); } }
.dt-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius, 8px);
  font-size: 13px;
  margin-bottom: 10px;
  border: 1px solid color-mix(in srgb, #ef4444 45%, transparent);
  background: color-mix(in srgb, #ef4444 10%, transparent);
  color: color-mix(in srgb, #ef4444 82%, var(--foreground, #111));
}
.dt-error-text { white-space: pre-wrap; word-break: break-word; min-width: 0; }
.dt-guide {
  padding: 18px 14px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.06));
  border: 1px dashed var(--border, rgba(128,128,128,.3));
  text-align: center;
}
.dt-guide-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.dt-guide-hint { font-size: 13px; opacity: .75; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.dt-example {
  border: 1px solid var(--border, rgba(128,128,128,.35));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-family: inherit;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.dt-example:hover { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }
.dt-results { margin-top: 4px; }
.dt-summary {
  padding: 10px 12px;
  border-radius: var(--radius, 10px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  border: 1px solid var(--border, rgba(128,128,128,.25));
  margin-bottom: 12px;
}
.dt-summary-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.dt-summary-text { font-size: 14px; font-weight: 600; }
.dt-filter-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.dt-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  background: color-mix(in srgb, var(--primary, #2563eb) 12%, transparent);
  color: var(--foreground, inherit);
  border: 1px solid color-mix(in srgb, var(--primary, #2563eb) 25%, transparent);
  max-width: 100%;
  word-break: break-all;
}
.dt-chip-x {
  border: none;
  background: transparent;
  color: inherit;
  opacity: .65;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  padding: 1px 4px;
  border-radius: 999px;
}
.dt-chip-x:hover { opacity: 1; background: color-mix(in srgb, var(--foreground, #888) 12%, transparent); }
.dt-match-hint { font-size: 12px; opacity: .65; margin-top: 6px; }
.dt-card-list { display: flex; flex-direction: column; gap: 12px; max-height: 60vh; overflow-y: auto; padding: 1px 1px 4px; }
.dt-card {
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  color: var(--foreground, inherit);
  border: 1px solid var(--border, rgba(128,128,128,.28));
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.dt-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.dt-card-title {
  font-size: 15px;
  font-weight: 600;
  margin: 0;
  line-height: 1.4;
  min-width: 0;
  flex: 1 1 160px;
  word-break: break-word;
  overflow-wrap: anywhere;
}
.dt-badges { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex: 0 0 auto; }
.dt-badge {
  font-size: 11px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--border, rgba(128,128,128,.3));
  background: var(--secondbackground, rgba(128,128,128,.1));
  color: inherit;
  white-space: nowrap;
}
.dt-badge-date { opacity: .85; font-variant-numeric: tabular-nums; }
.dt-badge-kind { font-weight: 600; }
.dt-badge-warning {
  border-color: color-mix(in srgb, #f59e0b 45%, transparent);
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: color-mix(in srgb, #b45309 85%, var(--foreground, #111));
}
.dt-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dt-highlights { gap: 6px; }
.dt-highlight {
  padding: 8px 10px;
  border-radius: var(--radius, 8px);
  background: color-mix(in srgb, var(--foreground, #888) 5%, transparent);
  border: 1px solid var(--border, rgba(128,128,128,.18));
  min-width: 0;
}
.dt-highlight-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
.dt-tag {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  line-height: 1;
  padding: 3px 7px;
  border-radius: var(--radius, 6px);
  background: color-mix(in srgb, var(--primary, #2563eb) 14%, transparent);
  color: inherit;
  white-space: nowrap;
}
.dt-filename { font-size: 11px; opacity: .65; word-break: break-all; }
.dt-highlight-text { font-size: 13px; line-height: 1.65; word-break: break-word; overflow-wrap: anywhere; }
.dt-highlight-text .dt-mark, .dt-mark {
  background: color-mix(in srgb, var(--primary, #f59e0b) 28%, transparent);
  color: inherit;
  padding: 0 2px;
  border-radius: 3px;
  font-weight: 600;
}
.dt-section-row { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dt-section-label { font-size: 12px; opacity: .6; white-space: nowrap; padding-top: 3px; flex: 0 0 auto; }
.dt-chips { display: flex; flex-wrap: wrap; gap: 6px; min-width: 0; }
.dt-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--border, rgba(128,128,128,.28));
  background: var(--secondbackground, rgba(128,128,128,.08));
  color: inherit;
  font-size: 12px;
  line-height: 1.4;
  max-width: 100%;
  word-break: break-all;
}
.dt-chip-label { opacity: .6; }
.dt-chip-value { font-weight: 500; }
.dt-chip-file { border-radius: var(--radius, 8px); }
.dt-chip-link {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: border-color .15s ease, background .15s ease, color .15s ease;
}
.dt-chip-link:hover {
  border-color: var(--primary, #2563eb);
  background: color-mix(in srgb, var(--primary, #2563eb) 12%, transparent);
  color: var(--primary, #2563eb);
}
.dt-chip-link:focus-visible { outline: 2px solid var(--primary, #2563eb); outline-offset: 1px; }
.dt-chip-static { cursor: default; }
.dt-file-icon { display: inline-flex; align-items: center; opacity: .7; flex: 0 0 auto; }
.dt-ext-icon { display: inline-flex; align-items: center; opacity: .55; flex: 0 0 auto; }
.dt-filename-link {
  font-size: 11px;
  color: var(--primary, #2563eb);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  word-break: break-all;
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
}
.dt-filename-link:hover { opacity: .8; }
.dt-filename-static { font-size: 11px; opacity: .65; word-break: break-all; }
.dt-note { font-size: 11px; opacity: .6; padding-left: 44px; }
.dt-all-attachments { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border, rgba(128,128,128,.25)); }
.dt-all-attachments .dt-chips { gap: 6px; }
.dt-match-badge {
  display: inline-flex;
  align-items: center;
  font-size: 10px;
  line-height: 1;
  padding: 2px 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--primary, #2563eb) 14%, transparent);
  color: var(--primary, #2563eb);
  border: 1px solid color-mix(in srgb, var(--primary, #2563eb) 25%, transparent);
  white-space: nowrap;
}
.dt-toggle-attachments {
  align-self: flex-start;
  margin-top: 6px;
  min-height: 26px;
  padding: 0 8px;
  font-size: 12px;
  border: 1px solid var(--border, rgba(128,128,128,.35));
  border-radius: 999px;
  background: transparent;
  color: var(--primary, #2563eb);
  cursor: pointer;
  font-family: inherit;
}
.dt-toggle-attachments:hover { background: color-mix(in srgb, var(--primary, #2563eb) 10%, transparent); }
.dt-empty {
  padding: 28px 16px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.06));
  border: 1px dashed var(--border, rgba(128,128,128,.3));
  text-align: center;
}
.dt-empty-title { font-size: 14px; font-weight: 600; word-break: break-word; }
.dt-empty-hint { font-size: 12px; opacity: .65; margin-top: 6px; }
.dt-skeleton-list { display: flex; flex-direction: column; gap: 12px; margin-top: 4px; }
.dt-skeleton-card { gap: 8px; }
.dt-skeleton-line {
  height: 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--foreground, #888) 10%, transparent);
  width: 100%;
  animation: dt-pulse 1.2s ease-in-out infinite;
}
.dt-skeleton-title { height: 14px; width: 45%; }
.dt-skeleton-short { width: 65%; }
@keyframes dt-pulse { 0%, 100% { opacity: .45; } 50% { opacity: .9; } }
.dt-daily-card {
  margin-top: 4px;
  border-radius: var(--radius-xl, 14px);
  background: var(--secondbackground, rgba(128,128,128,.07));
  color: var(--foreground, inherit);
  border: 1px solid var(--border, rgba(128,128,128,.28));
  overflow: hidden;
}
.dt-daily-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border, rgba(128,128,128,.24));
}
.dt-daily-title { font-size: 13px; font-weight: 600; }
.dt-daily-card .dt-btn-secondary { min-height: 32px; padding: 0 10px; font-size: 12px; }
.dt-markdown { padding: 14px; max-height: 55vh; overflow: auto; font-size: 14px; word-break: break-word; overflow-wrap: anywhere; }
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
.dt-markdown .dt-quote { margin: 0 0 8px; padding: 4px 10px; border-left: 3px solid var(--border, rgba(128,128,128,.5)); opacity: .9; }
.dt-markdown .dt-quote .dt-p { margin: 2px 0; }
.dt-markdown .dt-pre { margin: 0 0 8px; padding: 10px; border-radius: var(--radius, 6px); background: color-mix(in srgb, var(--foreground, #888) 9%, transparent); overflow: auto; font-size: 12px; }
.dt-markdown .dt-inline-code { padding: 1px 4px; border-radius: 4px; background: color-mix(in srgb, var(--foreground, #888) 12%, transparent); font-size: 13px; }
.dt-markdown .dt-hr { border: none; border-top: 1px solid var(--border, rgba(128,128,128,.35)); margin: 10px 0; }
.dt-setting-row { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.dt-setting-label { font-size: 13px; font-weight: 600; }
.dt-setting-help { font-size: 12px; opacity: .7; }
.dt-setting-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.dt-setting-msg { font-size: 13px; margin-bottom: 10px; }
.dt-setting-msg-ok { color: #16a34a; }
.dt-setting-msg-err { color: #ef4444; }
.dt-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
.dt-overlay-card {
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow: auto;
  background: var(--background, #fff);
  color: var(--foreground, #111);
  border-radius: var(--radius-xl, 14px);
  padding: 16px;
  box-shadow: 0 20px 60px rgba(0,0,0,.35);
}
.dt-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(0, 0, 0, .78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
}
.dt-lightbox-panel {
  width: 100%;
  max-width: 1100px;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #f4f4f5;
  min-width: 0;
}
.dt-lightbox-head, .dt-lightbox-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 10px;
  border-radius: var(--radius, 10px);
  background: rgba(24, 24, 27, .88);
  border: 1px solid rgba(255, 255, 255, .14);
  min-width: 0;
}
.dt-lightbox-name {
  font-size: 13px;
  font-weight: 600;
  word-break: break-all;
  overflow-wrap: anywhere;
  min-width: 0;
  flex: 1 1 120px;
}
.dt-lightbox-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex: 0 0 auto; }
.dt-lightbox-btn, .dt-lightbox-close {
  min-height: 32px;
  padding: 0 10px;
  font-size: 12px;
  text-decoration: none;
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: var(--radius, 8px);
  background: rgba(255, 255, 255, .08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
}
.dt-lightbox-btn:hover, .dt-lightbox-close:hover { background: rgba(255, 255, 255, .18); }
.dt-lightbox-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  max-height: calc(100vh - 150px);
  overflow: hidden;
}
.dt-lightbox-img {
  display: block;
  max-width: 100%;
  max-height: calc(100vh - 150px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: var(--radius, 8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, .45);
  background: transparent;
}
.dt-lightbox-status {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: #f4f4f5;
  background: rgba(24, 24, 27, .55);
  border-radius: var(--radius, 8px);
}
.dt-lightbox-error { color: #fecaca; }
.dt-lightbox-foot { font-size: 12px; }
@media (prefers-color-scheme: dark) {
  .dt-overlay-card { background: var(--background, #18181b); color: var(--foreground, #f4f4f5); }
}
@media (max-width: 640px) {
  .dt-root { max-width: 100%; min-width: 0; }
  .dt-toolbar { gap: 8px; align-items: stretch; }
  .dt-search-box { flex: 1 1 100%; min-width: 0; }
  .dt-date-field { flex: 1 1 auto; min-width: 0; }
  .dt-input-date { flex: 1 1 auto; width: 100%; min-width: 0; }
  .dt-actions { flex: 1 1 100%; }
  .dt-actions .dt-btn { flex: 1 1 0; min-height: 42px; }
  .dt-btn { min-height: 42px; }
  .dt-input { height: 42px; font-size: 16px; }
  .dt-card { padding: 12px; border-radius: var(--radius-xl, 12px); }
  .dt-card-list { max-height: 62vh; gap: 10px; }
  .dt-section-row { flex-direction: column; gap: 4px; }
  .dt-note { padding-left: 0; }
  .dt-markdown { padding: 12px; }
  .dt-overlay { padding: 10px; }
  .dt-overlay-card { padding: 12px; max-height: 94vh; }
  .dt-lightbox { padding: 8px; }
  .dt-lightbox-head, .dt-lightbox-foot { padding: 6px 8px; }
  .dt-lightbox-stage { max-height: calc(100vh - 170px); }
  .dt-lightbox-img { max-height: calc(100vh - 170px); }
  .dt-lightbox-actions .dt-lightbox-btn,
  .dt-lightbox-actions .dt-lightbox-close { min-height: 40px; padding: 0 12px; font-size: 13px; }
}
`, ji = 20, Bi = ["发票", "合同", "项目名"], Ui = "<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/></svg>", Hi = "<svg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/><path d='M15 3h6v6'/><path d='M10 14 21 3'/></svg>";
  function gn({
    attachment: t,
    baseUrl: e,
    fileToken: n,
    onPreview: r,
    showMatchedBadge: i
  }) {
    const o = t.id ? pt(e, t.id, n) : null, a = (c) => {
      t.previewable && (c.metaKey || c.ctrlKey || c.shiftKey || c.altKey || (c.preventDefault(), !(!t.id || !o) && r({
        filename: t.filename,
        url: o,
        downloadUrl: pt(e, t.id, n, { download: !0 })
      })));
    }, s = /* @__PURE__ */ d(W, { children: [
      /* @__PURE__ */ d("span", { class: "dt-file-icon", dangerouslySetInnerHTML: { __html: Ui } }),
      /* @__PURE__ */ d("span", { class: "dt-chip-value", children: t.filename }),
      i && t.matched && /* @__PURE__ */ d("span", { class: "dt-match-badge", children: "匹配" }),
      o && /* @__PURE__ */ d(
        "span",
        {
          class: "dt-ext-icon",
          title: t.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件",
          dangerouslySetInnerHTML: { __html: Hi }
        }
      )
    ] });
    return o ? /* @__PURE__ */ d(
      "a",
      {
        class: "dt-chip dt-chip-file dt-chip-link",
        href: o,
        target: "_blank",
        rel: "noopener noreferrer",
        title: t.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件",
        onClick: a,
        children: s
      }
    ) : /* @__PURE__ */ d("span", { class: "dt-chip dt-chip-file dt-chip-static", children: s });
  }
  function qi({
    model: t,
    keywords: e,
    baseUrl: n,
    fileToken: r,
    onPreview: i
  }) {
    const [o, a] = A(!1), s = t.entities.length + t.hiddenEntityCount, c = [...t.attachments, ...t.allAttachments], u = t.attachments.length > 0 || t.showAllAttachments || t.hiddenAttachmentCount > 0, f = (l) => {
      l.id && i({
        filename: l.filename,
        url: pt(n, l.id, r),
        downloadUrl: pt(n, l.id, r, { download: !0 })
      });
    }, h = (l) => {
      const p = Ri(c, l);
      if (!p || !p.id)
        return /* @__PURE__ */ d("span", { class: "dt-filename-static", children: l });
      const _ = pt(n, p.id, r), m = (y) => {
        p.previewable && (y.metaKey || y.ctrlKey || y.shiftKey || y.altKey || (y.preventDefault(), f(p)));
      };
      return /* @__PURE__ */ d(
        "a",
        {
          class: "dt-filename-link",
          href: _,
          target: "_blank",
          rel: "noopener noreferrer",
          title: p.previewable ? "点击预览图片；右键/长按可新标签打开" : "新标签打开附件",
          onClick: m,
          children: l
        }
      );
    };
    return /* @__PURE__ */ d("article", { class: "dt-card", children: [
      /* @__PURE__ */ d("header", { class: "dt-card-head", children: [
        /* @__PURE__ */ d("h4", { class: "dt-card-title", children: t.title }),
        /* @__PURE__ */ d("div", { class: "dt-badges", children: [
          t.day && /* @__PURE__ */ d("span", { class: "dt-badge dt-badge-date", children: t.day }),
          /* @__PURE__ */ d("span", { class: "dt-badge dt-badge-kind", children: t.kindLabel }),
          t.statusLabel && /* @__PURE__ */ d(
            "span",
            {
              class: `dt-badge dt-badge-status ${t.statusTone === "warning" ? "dt-badge-warning" : ""}`,
              children: t.statusLabel
            }
          )
        ] })
      ] }),
      t.highlights.length > 0 && /* @__PURE__ */ d("section", { class: "dt-section dt-highlights", children: t.highlights.map((l) => /* @__PURE__ */ d("div", { class: "dt-highlight", children: [
        /* @__PURE__ */ d("div", { class: "dt-highlight-meta", children: [
          /* @__PURE__ */ d("span", { class: "dt-tag dt-tag-field", children: l.label }),
          l.filename && h(l.filename)
        ] }),
        /* @__PURE__ */ d(
          "div",
          {
            class: "dt-highlight-text",
            dangerouslySetInnerHTML: {
              __html: Li(l.excerpt, e)
            }
          }
        )
      ] }, l.key)) }),
      (t.entities.length > 0 || t.hiddenEntityCount > 0) && /* @__PURE__ */ d("section", { class: "dt-section dt-entities", children: [
        /* @__PURE__ */ d("div", { class: "dt-section-row", children: [
          /* @__PURE__ */ d("span", { class: "dt-section-label", children: "匹配标签" }),
          /* @__PURE__ */ d("div", { class: "dt-chips", children: t.entities.map((l) => /* @__PURE__ */ d("span", { class: "dt-chip", children: [
            /* @__PURE__ */ d("span", { class: "dt-chip-label", children: l.label }),
            /* @__PURE__ */ d("span", { class: "dt-chip-value", children: l.value })
          ] }, l.key)) })
        ] }),
        t.hiddenEntityCount > 0 && /* @__PURE__ */ d("div", { class: "dt-note", children: [
          "共 ",
          s,
          " 个标签，已隐藏 ",
          t.hiddenEntityCount,
          " 个无关标签"
        ] })
      ] }),
      u && /* @__PURE__ */ d("section", { class: "dt-section dt-attachments", children: [
        /* @__PURE__ */ d("div", { class: "dt-section-row", children: [
          /* @__PURE__ */ d("span", { class: "dt-section-label", children: "匹配附件" }),
          /* @__PURE__ */ d("div", { class: "dt-chips", children: t.attachments.map((l) => /* @__PURE__ */ d(
            gn,
            {
              attachment: l,
              baseUrl: n,
              fileToken: r,
              onPreview: i
            },
            l.key
          )) })
        ] }),
        t.showAllAttachments && /* @__PURE__ */ d(W, { children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              class: "dt-toggle-attachments",
              "aria-expanded": o,
              onClick: () => a((l) => !l),
              children: o ? "收起附件" : `查看全部 ${t.allAttachments.length} 个附件`
            }
          ),
          o && /* @__PURE__ */ d("div", { class: "dt-all-attachments", children: /* @__PURE__ */ d("div", { class: "dt-chips", children: t.allAttachments.map((l) => /* @__PURE__ */ d(
            gn,
            {
              attachment: l,
              baseUrl: n,
              fileToken: r,
              onPreview: i,
              showMatchedBadge: !0
            },
            l.key
          )) }) })
        ] }),
        !t.showAllAttachments && t.hiddenAttachmentCount > 0 && /* @__PURE__ */ d("div", { class: "dt-note", children: [
          "另有 ",
          t.hiddenAttachmentCount,
          " 个附件未匹配"
        ] })
      ] })
    ] });
  }
  function Yi({ item: t, onClose: e }) {
    const [n, r] = A("loading");
    return At(() => {
      var a;
      r("loading");
      const i = (s) => {
        s.key === "Escape" && (typeof s.preventDefault == "function" && s.preventDefault(), typeof s.stopPropagation == "function" && s.stopPropagation(), typeof s.stopImmediatePropagation == "function" && s.stopImmediatePropagation(), e());
      };
      typeof document < "u" && document.addEventListener("keydown", i, !0);
      let o = null;
      try {
        (a = document.body) != null && a.style && (o = document.body.style.overflow, document.body.style.overflow = "hidden");
      } catch {
        o = null;
      }
      return () => {
        var s;
        typeof document < "u" && document.removeEventListener("keydown", i, !0);
        try {
          (s = document.body) != null && s.style && o !== null && (document.body.style.overflow = o);
        } catch {
        }
      };
    }, [t.url]), /* @__PURE__ */ d(
      "div",
      {
        class: "dt-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `图片预览：${t.filename}`,
        onClick: (i) => {
          i.target === i.currentTarget && e();
        },
        children: /* @__PURE__ */ d("div", { class: "dt-lightbox-panel", children: [
          /* @__PURE__ */ d("div", { class: "dt-lightbox-head", children: [
            /* @__PURE__ */ d("span", { class: "dt-lightbox-name", children: t.filename }),
            /* @__PURE__ */ d("div", { class: "dt-lightbox-actions", children: [
              /* @__PURE__ */ d(
                "a",
                {
                  class: "dt-lightbox-btn",
                  href: t.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: "新标签打开"
                }
              ),
              /* @__PURE__ */ d("a", { class: "dt-lightbox-btn", href: t.downloadUrl, download: t.filename, children: "下载" }),
              /* @__PURE__ */ d("button", { type: "button", class: "dt-lightbox-close", onClick: e, children: "关闭" })
            ] })
          ] }),
          /* @__PURE__ */ d("div", { class: "dt-lightbox-stage", children: [
            n === "loading" && /* @__PURE__ */ d("div", { class: "dt-lightbox-status", children: "图片加载中…" }),
            n === "error" && /* @__PURE__ */ d("div", { class: "dt-lightbox-status dt-lightbox-error", children: "图片加载失败：可尝试点击「新标签打开」，或检查设置中的文件访问 Token 是否正确。" }),
            /* @__PURE__ */ d(
              "img",
              {
                class: "dt-lightbox-img",
                src: t.url,
                alt: t.filename,
                style: n === "loaded" ? void 0 : { opacity: 0 },
                onLoad: () => r("loaded"),
                onError: () => r("error")
              }
            )
          ] }),
          /* @__PURE__ */ d("div", { class: "dt-lightbox-foot", children: [
            /* @__PURE__ */ d("span", { class: "dt-lightbox-name", children: t.filename }),
            /* @__PURE__ */ d("div", { class: "dt-lightbox-actions", children: [
              /* @__PURE__ */ d(
                "a",
                {
                  class: "dt-lightbox-btn",
                  href: t.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: "新标签打开"
                }
              ),
              /* @__PURE__ */ d("a", { class: "dt-lightbox-btn", href: t.downloadUrl, download: t.filename, children: "下载" })
            ] })
          ] })
        ] })
      }
    );
  }
  function Gi() {
    return /* @__PURE__ */ d("div", { class: "dt-skeleton-list", "aria-hidden": "true", children: [0, 1].map((t) => /* @__PURE__ */ d("div", { class: "dt-card dt-skeleton-card", children: [
      /* @__PURE__ */ d("div", { class: "dt-skeleton-line dt-skeleton-title" }),
      /* @__PURE__ */ d("div", { class: "dt-skeleton-line" }),
      /* @__PURE__ */ d("div", { class: "dt-skeleton-line dt-skeleton-short" })
    ] }, t)) });
  }
  function mn(t) {
    const [e, n] = A(t.initialQuery ?? ""), [r, i] = A(t.initialDay ?? ""), [o, a] = A("idle"), [s, c] = A(null), [u, f] = A({ q: "", day: "" }), [h, l] = A(null), [p, _] = A(!1), [m, y] = A(null), [v, x] = A(tn()), [$, R] = A(en()), [T, U] = A(null), I = ze(0), D = ze(null), st = () => {
      const b = ++I.current;
      return _(!0), y(null), b;
    }, M = async () => {
      const [b, S] = await Promise.all([St(), ne()]);
      return x(b), R(S), { base: b, token: S };
    }, P = async (b, S, H) => {
      const F = b.trim(), L = S.trim();
      if (D.current = () => void P(F, L, H), !F && !L) {
        y("请输入关键词，或选择日期进行浏览。"), a("idle"), c(null);
        return;
      }
      if (L && !ut(L)) {
        y("日期格式应为 YYYY-MM-DD。");
        return;
      }
      const q = st();
      a("search"), f({ q: F, day: L }), c(null);
      try {
        const _e = H ?? await M();
        if (q !== I.current)
          return;
        const rr = await ei(_e.base, {
          q: F || void 0,
          day: L || void 0,
          limit: ji
        });
        if (q !== I.current)
          return;
        c(Ai(rr));
      } catch (_e) {
        if (q !== I.current)
          return;
        c(null), y(rn(_e));
      } finally {
        q === I.current && _(!1);
      }
    }, fe = async (b, S) => {
      const H = ut(b) ? b : Z();
      D.current = () => void fe(H, S);
      const F = st();
      a("daily"), l(null);
      try {
        const L = S ?? await St();
        if (F !== I.current)
          return;
        const q = await ni(L, H);
        if (F !== I.current)
          return;
        l({ date: H, markdown: q });
      } catch (L) {
        if (F !== I.current)
          return;
        l(null), y(rn(L));
      } finally {
        F === I.current && _(!1);
      }
    };
    At(() => {
      let b = !1;
      return (async () => {
        const [S, H] = await Promise.all([St(), ne()]);
        if (b)
          return;
        x(S), R(H);
        const F = { base: S, token: H };
        if (t.autoSearch)
          if (t.initialMode === "daily") {
            const L = ut(t.initialDay) ? t.initialDay : Z();
            await fe(L, S);
          } else {
            const L = (t.initialQuery ?? "").trim(), q = (t.initialDay ?? "").trim();
            (L || q) && await P(L, q, F);
          }
      })(), () => {
        b = !0, I.current++;
      };
    }, []), At(() => {
      if (!(typeof document > "u")) {
        try {
          const b = typeof Event == "function" ? new Event(Dt) : { type: Dt };
          document.dispatchEvent(b);
        } catch {
        }
        return () => {
          try {
            if (typeof document > "u")
              return;
            const b = typeof Event == "function" ? new Event(Mt) : { type: Mt };
            document.dispatchEvent(b);
          } catch {
          }
        };
      }
    }, []);
    const Qi = (b) => {
      b.preventDefault(), P(e, r);
    }, Ji = () => {
      fe(Z());
    }, zt = () => {
      I.current++, n(""), i(""), c(null), l(null), y(null), _(!1), a("idle"), f({ q: "", day: "" }), U(null), D.current = null;
    }, Zi = () => {
      n(""), r.trim() ? P("", r) : zt();
    }, tr = () => {
      i(""), e.trim() ? P(e, "") : zt();
    }, er = (b) => {
      n(b), P(b, r);
    }, nr = (b) => U(b), ir = () => U(null), et = o === "search" && s && !p && !m ? zi(s, u) : null, xn = o === "search" && s !== null && !p && !m && s.records.length === 0, he = xn ? Oi(u) : null;
    return /* @__PURE__ */ d("div", { class: "dt-root", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ d("style", { children: _n }),
      /* @__PURE__ */ d("div", { class: "dt-header", children: [
        /* @__PURE__ */ d("div", { class: "dt-header-main", children: [
          /* @__PURE__ */ d("h3", { class: "dt-title", children: "每日留痕" }),
          o === "daily" && h && /* @__PURE__ */ d("span", { class: "dt-sub", children: [
            "日报 · ",
            h.date
          ] })
        ] }),
        t.onClose && /* @__PURE__ */ d("button", { type: "button", class: "dt-btn dt-btn-close", onClick: t.onClose, children: "关闭" })
      ] }),
      /* @__PURE__ */ d("form", { class: "dt-toolbar", onSubmit: Qi, children: [
        /* @__PURE__ */ d("div", { class: "dt-search-box", children: /* @__PURE__ */ d(
          "input",
          {
            class: "dt-input dt-input-keyword",
            type: "text",
            value: e,
            placeholder: "输入关键词搜索，例如：发票、合同、项目名",
            onInput: (b) => n(b.currentTarget.value),
            "aria-label": "搜索关键词"
          }
        ) }),
        /* @__PURE__ */ d("label", { class: "dt-date-field", children: [
          /* @__PURE__ */ d("span", { class: "dt-date-label", children: "日期" }),
          /* @__PURE__ */ d(
            "input",
            {
              class: "dt-input dt-input-date",
              type: "date",
              value: r,
              onInput: (b) => i(b.currentTarget.value),
              "aria-label": "日期过滤（可选）"
            }
          )
        ] }),
        /* @__PURE__ */ d("div", { class: "dt-actions", children: [
          /* @__PURE__ */ d("button", { type: "submit", class: "dt-btn dt-btn-primary", disabled: p, children: p && o === "search" ? "搜索中…" : "搜索" }),
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              class: "dt-btn dt-btn-secondary",
              disabled: p,
              onClick: Ji,
              children: "今日日报"
            }
          )
        ] })
      ] }),
      p && /* @__PURE__ */ d("div", { class: "dt-status", role: "status", "aria-live": "polite", children: [
        /* @__PURE__ */ d("span", { class: "dt-spinner", "aria-hidden": "true" }),
        o === "daily" ? "正在加载日报…" : "正在搜索…"
      ] }),
      m && /* @__PURE__ */ d("div", { class: "dt-error", role: "alert", children: [
        /* @__PURE__ */ d("div", { class: "dt-error-text", children: m }),
        D.current && /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            class: "dt-btn dt-btn-retry",
            onClick: () => {
              var b;
              return (b = D.current) == null ? void 0 : b.call(D);
            },
            children: "重试"
          }
        )
      ] }),
      o === "idle" && !m && !p && /* @__PURE__ */ d("div", { class: "dt-guide", children: [
        /* @__PURE__ */ d("div", { class: "dt-guide-title", children: "搜索每日留痕记录" }),
        /* @__PURE__ */ d("div", { class: "dt-guide-hint", children: [
          "试试搜索：",
          Bi.map((b) => /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              class: "dt-example",
              onClick: () => er(b),
              children: b
            },
            b
          ))
        ] })
      ] }),
      p && o === "search" && /* @__PURE__ */ d(Gi, {}),
      et && s && /* @__PURE__ */ d("div", { class: "dt-results", children: [
        /* @__PURE__ */ d("div", { class: "dt-summary", children: [
          /* @__PURE__ */ d("div", { class: "dt-summary-line", children: [
            /* @__PURE__ */ d("span", { class: "dt-summary-text", children: et.text }),
            et.filters.length > 0 && /* @__PURE__ */ d("button", { type: "button", class: "dt-link-btn", onClick: zt, children: "重置" })
          ] }),
          et.filters.length > 0 && /* @__PURE__ */ d("div", { class: "dt-filter-chips", children: et.filters.map((b) => /* @__PURE__ */ d("span", { class: "dt-filter-chip", children: [
            /* @__PURE__ */ d("span", { children: b.text }),
            /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                class: "dt-chip-x",
                "aria-label": `清除${b.label}筛选`,
                onClick: b.key === "q" ? Zi : tr,
                children: "×"
              }
            )
          ] }, b.key)) }),
          et.matchHint && /* @__PURE__ */ d("div", { class: "dt-match-hint", children: et.matchHint })
        ] }),
        xn && he && /* @__PURE__ */ d("div", { class: "dt-empty", children: [
          /* @__PURE__ */ d("div", { class: "dt-empty-title", children: he.title }),
          /* @__PURE__ */ d("div", { class: "dt-empty-hint", children: he.hint })
        ] }),
        s.records.length > 0 && /* @__PURE__ */ d("div", { class: "dt-card-list", children: s.records.map((b, S) => /* @__PURE__ */ d(
          qi,
          {
            model: Fi(b, S),
            keywords: u.q,
            baseUrl: v,
            fileToken: $,
            onPreview: nr
          },
          b.id || `record-${S}`
        )) })
      ] }),
      o === "daily" && !p && !m && h && /* @__PURE__ */ d("div", { class: "dt-daily-card", children: [
        /* @__PURE__ */ d("div", { class: "dt-daily-head", children: [
          /* @__PURE__ */ d("span", { class: "dt-daily-title", children: [
            "每日日报 · ",
            h.date
          ] }),
          /* @__PURE__ */ d("button", { type: "button", class: "dt-btn dt-btn-secondary", onClick: zt, children: "返回搜索" })
        ] }),
        /* @__PURE__ */ d(
          "div",
          {
            class: "dt-markdown",
            dangerouslySetInnerHTML: { __html: bi(h.markdown) }
          }
        )
      ] }),
      T && /* @__PURE__ */ d(Yi, { item: T, onClose: ir }, T.url)
    ] });
  }
  function at(t, e) {
    var n, r;
    try {
      const i = window.Blinko;
      (r = (n = i == null ? void 0 : i.toast) == null ? void 0 : n[t]) == null || r.call(n, e);
    } catch {
    }
  }
  function Wi() {
    const [t, e] = A(tn()), [n, r] = A(en()), [i, o] = A(!1), [a, s] = A(null);
    At(() => {
      let h = !0;
      return Promise.all([St(), ne()]).then(([l, p]) => {
        h && (e(l), r(p));
      }), () => {
        h = !1;
      };
    }, []);
    const c = async () => {
      var l, p;
      const h = t.trim() === "" ? K : t;
      if (!Wn(h)) {
        const _ = "请输入合法的 API 地址（以 http:// 或 https:// 开头）。";
        s({ type: "err", text: _ }), at("error", _);
        return;
      }
      o(!0), s(null);
      try {
        const [_, m] = await Promise.all([
          Kn(h),
          Vn(n)
        ]);
        e(_.value), r(m.value);
        const y = _.persistedToBlinko || _.persistedToLocal, v = m.persistedToBlinko || m.persistedToLocal;
        if (!y && !v) {
          const x = "保存失败：Blinko 设置与 localStorage 均不可用。";
          s({ type: "err", text: x }), at("error", x);
        } else {
          const x = m.value ? "，文件访问 Token 已保存" : "，文件访问 Token 留空（不携带 token）", $ = `已保存 API 地址：${_.value}${x}`;
          s({ type: "ok", text: $ }), at("success", $);
          try {
            (p = (l = window.Blinko) == null ? void 0 : l.closeDialog) == null || p.call(l);
          } catch {
          }
        }
      } catch (_) {
        const m = `保存失败：${_ instanceof Error ? _.message : String(_)}`;
        s({ type: "err", text: m }), at("error", m);
      } finally {
        o(!1);
      }
    }, u = () => {
      e(K), s(null);
    }, f = () => {
      try {
        mi();
        const h = "已恢复悬浮按钮默认位置";
        s({ type: "ok", text: h }), at("success", h);
      } catch (h) {
        const l = `恢复默认位置失败：${h instanceof Error ? h.message : String(h)}`;
        s({ type: "err", text: l }), at("error", l);
      }
    };
    return /* @__PURE__ */ d("div", { class: "dt-root dt-setting", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ d("style", { children: _n }),
      /* @__PURE__ */ d("div", { class: "dt-setting-row", children: [
        /* @__PURE__ */ d("label", { class: "dt-setting-label", for: "dt-api-base", children: "每日留痕 API 地址" }),
        /* @__PURE__ */ d(
          "input",
          {
            id: "dt-api-base",
            class: "dt-input",
            type: "text",
            value: t,
            placeholder: K,
            onInput: (h) => e(h.currentTarget.value)
          }
        ),
        /* @__PURE__ */ d("div", { class: "dt-setting-help", children: [
          "默认值：",
          K,
          "。末尾斜杠会自动去除。保存时会优先写入 Blinko 插件配置，同时镜像到浏览器 localStorage 作为回退。"
        ] }),
        /* @__PURE__ */ d("div", { class: "dt-setting-help", children: [
          "当前填写值：",
          /* @__PURE__ */ d("code", { children: J(t) })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { class: "dt-setting-row", children: [
        /* @__PURE__ */ d("label", { class: "dt-setting-label", for: "dt-file-token", children: "文件访问 Token（可选）" }),
        /* @__PURE__ */ d(
          "input",
          {
            id: "dt-file-token",
            class: "dt-input",
            type: "password",
            value: n,
            placeholder: "留空则不带 token（后端未设置 FILE_ACCESS_TOKEN 时留空）",
            autocomplete: "off",
            onInput: (h) => r(h.currentTarget.value)
          }
        ),
        /* @__PURE__ */ d("div", { class: "dt-setting-help", children: [
          "当每日留痕后端设置了 FILE_ACCESS_TOKEN 时填写同一 token，插件会在附件与图片 URL 后附带 ",
          /* @__PURE__ */ d("code", { children: "?token=…" }),
          " 访问文件；留空则不带 token。"
        ] }),
        /* @__PURE__ */ d("div", { class: "dt-setting-help", children: [
          "当前填写值：",
          ee(n) ? "已填写（保存后生效）" : "未填写"
        ] })
      ] }),
      a && /* @__PURE__ */ d(
        "div",
        {
          class: `dt-setting-msg ${a.type === "ok" ? "dt-setting-msg-ok" : "dt-setting-msg-err"}`,
          role: a.type === "err" ? "alert" : "status",
          children: a.text
        }
      ),
      /* @__PURE__ */ d("div", { class: "dt-setting-actions", children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            class: "dt-btn dt-btn-primary",
            disabled: i,
            onClick: c,
            children: i ? "保存中…" : "保存设置"
          }
        ),
        /* @__PURE__ */ d("button", { type: "button", class: "dt-btn", disabled: i, onClick: u, children: "恢复默认" }),
        /* @__PURE__ */ d("button", { type: "button", class: "dt-btn", disabled: i, onClick: f, children: "恢复悬浮按钮默认位置" })
      ] })
    ] });
  }
  function yn(t) {
    return t.replace(/\s+/g, " ").trim();
  }
  function Ki(t, e = 30) {
    if (!t || typeof t != "object")
      return "";
    if (typeof t.title == "string") {
      const n = yn(t.title);
      if (n)
        return n;
    }
    if (typeof t.content == "string") {
      const n = yn(t.content);
      if (n)
        return Array.from(n).slice(0, e).join("");
    }
    return "";
  }
  function Vi(t, e = /* @__PURE__ */ new Date()) {
    if (!t || typeof t != "object")
      return Pt(void 0, e);
    if (t.createdAt !== void 0 && t.createdAt !== null) {
      const n = Pt(t.createdAt, e);
      if (bn(t.createdAt))
        return n;
    }
    return t.updatedAt !== void 0 && t.updatedAt !== null && bn(t.updatedAt) ? Pt(t.updatedAt, e) : Pt(void 0, e);
  }
  function bn(t) {
    return t instanceof Date ? !Number.isNaN(t.getTime()) : typeof t == "number" ? Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) : typeof t == "string" && t.trim() ? !Number.isNaN(new Date(t).getTime()) : !1;
  }
  const gt = "daily-trace-entry", Xi = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";
  function mt() {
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
            nt(this, "withSettingPanel", !0);
            nt(this, "removeFloatingEntry");
            nt(this, "renderSettingPanel", () => {
              const n = document.createElement("div");
              return Lt(/* @__PURE__ */ d(Wi, {}), n), n;
            });
            Object.assign(this, Un);
          }
          async init() {
            var n, r, i, o;
            this.initI18n();
            try {
              const a = mt();
              (n = a == null ? void 0 : a.addToolBarIcon) == null || n.call(a, {
                name: `${gt}-search`,
                icon: Xi,
                placement: "top",
                tooltip: "每日留痕：搜索记录 / 查看日报",
                maxWidth: 480,
                onClick: () => this.openPanel()
              });
            } catch (a) {
              console.warn("[daily-trace-entry] failed to register toolbar icon", a);
            }
            try {
              const a = mt();
              (r = a == null ? void 0 : a.addRightClickMenu) == null || r.call(a, {
                name: `${gt}-search-note`,
                label: "在每日留痕中搜索",
                icon: "tabler:search",
                onClick: (s) => {
                  const c = Ki(s);
                  this.openPanel({
                    initialQuery: c,
                    autoSearch: !!c.trim()
                  });
                }
              });
            } catch (a) {
              console.warn("[daily-trace-entry] failed to register search menu", a);
            }
            try {
              const a = mt();
              (i = a == null ? void 0 : a.addRightClickMenu) == null || i.call(a, {
                name: `${gt}-daily-note`,
                label: "查看当日日报",
                icon: "tabler:calendar",
                onClick: (s) => {
                  const c = Vi(s);
                  this.openPanel({
                    initialMode: "daily",
                    initialDay: c,
                    autoSearch: !0
                  });
                }
              });
            } catch (a) {
              console.warn("[daily-trace-entry] failed to register daily menu", a);
            }
            try {
              (o = this.removeFloatingEntry) == null || o.call(this), this.removeFloatingEntry = gi(
                document,
                () => this.openPanel()
              );
            } catch (a) {
              console.warn("[daily-trace-entry] failed to mount floating entry", a);
            }
          }
          initI18n() {
            var n, r, i, o;
            try {
              const a = mt();
              (r = (n = a == null ? void 0 : a.i18n) == null ? void 0 : n.addResourceBundle) == null || r.call(n, "en", "translation", Hn), (o = (i = a == null ? void 0 : a.i18n) == null ? void 0 : i.addResourceBundle) == null || o.call(i, "zh", "translation", qn);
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
              const o = mt();
              if (typeof (o == null ? void 0 : o.showDialog) == "function") {
                o.showDialog({
                  title: i,
                  size: "lg",
                  content: () => {
                    const a = document.createElement("div");
                    return a.setAttribute("data-plugin", gt), Lt(/* @__PURE__ */ d(mn, { ...r }), a), a;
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
            i.className = "dt-overlay", i.setAttribute("data-plugin", gt);
            const o = document.createElement("div");
            o.className = "dt-overlay-card", i.appendChild(o);
            const a = () => {
              Lt(null, o), i.remove(), document.removeEventListener("keydown", s);
            }, s = (c) => {
              c.key === "Escape" && a();
            };
            i.addEventListener("click", (c) => {
              c.target === i && a();
            }), document.addEventListener("keydown", s), o.setAttribute("aria-label", n), Lt(/* @__PURE__ */ d(mn, { ...r, onClose: a }), o), document.body.appendChild(i);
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

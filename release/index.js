var rr = Object.defineProperty;
var ir = (L, h, H) => h in L ? rr(L, h, { enumerable: !0, configurable: !0, writable: !0, value: H }) : L[h] = H;
var Q = (L, h, H) => (ir(L, typeof h != "symbol" ? h + "" : h, H), H);
(function() {
  var L, h, H, U, Ot, qt, Yt, Tt, dt, tt, Wt, Et, At, Ct, ct = {}, ut = [], Fe = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, et = Array.isArray;
  function R(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function St(t) {
    t && t.parentNode && t.parentNode.removeChild(t);
  }
  function Nt(t, e, n) {
    var r, i, a, o = {};
    for (a in e)
      a == "key" ? r = e[a] : a == "ref" ? i = e[a] : o[a] = e[a];
    if (arguments.length > 2 && (o.children = arguments.length > 3 ? L.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null)
      for (a in t.defaultProps)
        o[a] === void 0 && (o[a] = t.defaultProps[a]);
    return pt(t, o, r, i, null);
  }
  function pt(t, e, n, r, i) {
    var a = { type: t, props: e, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++H, __i: -1, __u: 0 };
    return i == null && h.vnode != null && h.vnode(a), a;
  }
  function K(t) {
    return t.children;
  }
  function B(t, e) {
    this.props = t, this.context = e;
  }
  function Y(t, e) {
    if (e == null)
      return t.__ ? Y(t.__, t.__i + 1) : null;
    for (var n; e < t.__k.length; e++)
      if ((n = t.__k[e]) != null && n.__e != null)
        return n.__e;
    return typeof t.type == "function" ? Y(t) : null;
  }
  function Oe(t) {
    if (t.__P && t.__d) {
      var e = t.__v, n = e.__e, r = [], i = [], a = R({}, e);
      a.__v = e.__v + 1, h.vnode && h.vnode(a), It(t.__P, a, e, t.__n, t.__P.namespaceURI, 32 & e.__u ? [n] : null, r, n ?? Y(e), !!(32 & e.__u), i), a.__v = e.__v, a.__.__k[a.__i] = a, te(r, a, i), e.__e = e.__ = null, a.__e != n && Vt(a);
    }
  }
  function Vt(t) {
    if ((t = t.__) != null && t.__c != null)
      return t.__e = t.__c.base = null, t.__k.some(function(e) {
        if (e != null && e.__e != null)
          return t.__e = t.__c.base = e.__e;
      }), Vt(t);
  }
  function Gt(t) {
    (!t.__d && (t.__d = !0) && U.push(t) && !_t.__r++ || Ot != h.debounceRendering) && ((Ot = h.debounceRendering) || qt)(_t);
  }
  function _t() {
    try {
      for (var t, e = 1; U.length; )
        U.length > e && U.sort(Yt), t = U.shift(), e = U.length, Oe(t);
    } finally {
      U.length = _t.__r = 0;
    }
  }
  function Qt(t, e, n, r, i, a, o, l, c, d, p) {
    var f, s, _, b, x, v, m = r && r.__k || ut, g = e.length;
    for (c = qe(n, e, m, c, g), f = 0; f < g; f++)
      (_ = n.__k[f]) != null && (s = _.__i != -1 && m[_.__i] || ct, _.__i = f, v = It(t, _, s, i, a, o, l, c, d, p), b = _.__e, _.ref && s.ref != _.ref && (s.ref && Dt(s.ref, null, _), p.push(_.ref, _.__c || b, _)), x == null && b != null && (x = b), 4 & _.__u ? (c = Kt(_, c, t), s.__e && (s.__e = null)) : typeof _.type == "function" && v !== void 0 ? c = v : b && (c = b.nextSibling), _.__u &= -7);
    return n.__e = x, c;
  }
  function qe(t, e, n, r, i) {
    var a, o, l, c, d, p = n.length, f = p, s = 0;
    for (t.__k = new Array(i), a = 0; a < i; a++)
      (o = e[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? o = t.__k[a] = pt(null, o, null, null, null) : et(o) ? o = t.__k[a] = pt(K, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? o = t.__k[a] = pt(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : t.__k[a] = o, c = a + s, o.__ = t, o.__b = t.__b + 1, l = null, (d = o.__i = Ye(o, n, c, f)) != -1 && (f--, (l = n[d]) && (l.__u |= 2)), l == null || l.__v == null ? (d == -1 && (i > p ? s-- : i < p && s++), typeof o.type != "function" && (o.__u |= 4)) : d != c && (d == c - 1 ? s-- : d == c + 1 ? s++ : (d > c ? s-- : s++, o.__u |= 4))) : t.__k[a] = null;
    if (f)
      for (a = 0; a < p; a++)
        (l = n[a]) != null && !(2 & l.__u) && (l.__e == r && (r = Y(l)), ne(l, l));
    return r;
  }
  function Kt(t, e, n) {
    var r, i;
    if (typeof t.type == "function") {
      for (r = t.__k, i = 0; r && i < r.length; i++)
        r[i] && (r[i].__ = t, e = Kt(r[i], e, n));
      return e;
    }
    t.__e != e && (e && t.type && !e.parentNode && (e = Y(t)), e = n.insertBefore(t.__e, e || null));
    do
      e = e && e.nextSibling;
    while (e != null && e.nodeType == 8);
    return e;
  }
  function ft(t, e) {
    return e = e || [], t == null || typeof t == "boolean" || (et(t) ? t.some(function(n) {
      ft(n, e);
    }) : e.push(t)), e;
  }
  function Ye(t, e, n, r) {
    var i, a, o, l = t.key, c = t.type, d = e[n], p = d != null && (2 & d.__u) == 0;
    if (d === null && l == null || p && l == d.key && c == d.type)
      return n;
    if (r > (p ? 1 : 0)) {
      for (i = n - 1, a = n + 1; i >= 0 || a < e.length; )
        if ((d = e[o = i >= 0 ? i-- : a++]) != null && !(2 & d.__u) && l == d.key && c == d.type)
          return o;
    }
    return -1;
  }
  function Jt(t, e, n) {
    e[0] == "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || Fe.test(e) ? n : n + "px";
  }
  function ht(t, e, n, r, i) {
    var a, o;
    t:
      if (e == "style")
        if (typeof n == "string")
          t.style.cssText = n;
        else {
          if (typeof r == "string" && (t.style.cssText = r = ""), r)
            for (e in r)
              n && e in n || Jt(t.style, e, "");
          if (n)
            for (e in n)
              r && n[e] == r[e] || Jt(t.style, e, n[e]);
        }
      else if (e[0] == "o" && e[1] == "n")
        a = e != (e = e.replace(Wt, "$1")), o = e.toLowerCase(), e = o in t || e == "onFocusOut" || e == "onFocusIn" ? o.slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + a] = n, n ? r ? n[tt] = r[tt] : (n[tt] = Et, t.addEventListener(e, a ? Ct : At, a)) : t.removeEventListener(e, a ? Ct : At, a);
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
  function Xt(t) {
    return function(e) {
      if (this.l) {
        var n = this.l[e.type + t];
        if (e[dt] == null)
          e[dt] = Et++;
        else if (e[dt] < n[tt])
          return;
        return n(h.event ? h.event(e) : e);
      }
    };
  }
  function It(t, e, n, r, i, a, o, l, c, d) {
    var p, f, s, _, b, x, v, m, g, T, A, C, V, $t, j, st, S = e.type;
    if (e.constructor !== void 0)
      return null;
    128 & n.__u && (c = !!(32 & n.__u), a = [l = e.__e = n.__e]), (p = h.__b) && p(e);
    t:
      if (typeof S == "function") {
        f = o.length;
        try {
          if (g = e.props, T = S.prototype && S.prototype.render, A = (p = S.contextType) && r[p.__c], C = p ? A ? A.props.value : p.__ : r, n.__c ? m = (s = e.__c = n.__c).__ = s.__E : (T ? e.__c = s = new S(g, C) : (e.__c = s = new B(g, C), s.constructor = S, s.render = Ve), A && A.sub(s), s.state || (s.state = {}), s.__n = r, _ = s.__d = !0, s.__h = [], s._sb = []), T && s.__s == null && (s.__s = s.state), T && S.getDerivedStateFromProps != null && (s.__s == s.state && (s.__s = R({}, s.__s)), R(s.__s, S.getDerivedStateFromProps(g, s.__s))), b = s.props, x = s.state, s.__v = e, _)
            T && S.getDerivedStateFromProps == null && s.componentWillMount != null && s.componentWillMount(), T && s.componentDidMount != null && s.__h.push(s.componentDidMount);
          else {
            if (T && S.getDerivedStateFromProps == null && g !== b && s.componentWillReceiveProps != null && s.componentWillReceiveProps(g, C), e.__v == n.__v || !s.__e && s.shouldComponentUpdate != null && s.shouldComponentUpdate(g, s.__s, C) === !1) {
              e.__v != n.__v && (s.props = g, s.state = s.__s, s.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.some(function(q) {
                q && (q.__ = e);
              }), ut.push.apply(s.__h, s._sb), s._sb = [], s.__h.length && o.push(s), l = Y(n);
              break t;
            }
            s.componentWillUpdate != null && s.componentWillUpdate(g, s.__s, C), T && s.componentDidUpdate != null && s.__h.push(function() {
              s.componentDidUpdate(b, x, v);
            });
          }
          if (s.context = C, s.props = g, s.__P = t, s.__e = !1, V = h.__r, $t = 0, T)
            s.state = s.__s, s.__d = !1, V && V(e), p = s.render(s.props, s.state, s.context), ut.push.apply(s.__h, s._sb), s._sb = [];
          else
            do
              s.__d = !1, V && V(e), p = s.render(s.props, s.state, s.context), s.state = s.__s;
            while (s.__d && ++$t < 25);
          s.state = s.__s, s.getChildContext != null && (r = R(R({}, r), s.getChildContext())), T && !_ && s.getSnapshotBeforeUpdate != null && (v = s.getSnapshotBeforeUpdate(b, x)), j = p != null && p.type === K && p.key == null ? ee(p.props.children) : p, l = Qt(t, et(j) ? j : [j], e, n, r, i, a, o, l, c, d), s.base = e.__e, e.__u &= -161, s.__h.length && o.push(s), m && (s.__E = s.__ = null);
        } catch (q) {
          if (o.length = f, e.__v = null, c || a != null) {
            if (q.then) {
              for (e.__u |= c ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; )
                l = l.nextSibling;
              a != null && (a[a.indexOf(l)] = null), e.__e = l;
            } else if (a != null)
              for (st = a.length; st--; )
                St(a[st]);
          } else
            e.__e = n.__e;
          e.__k == null && (e.__k = n.__k || []), q.then || Zt(e), h.__e(q, e, n);
        }
      } else
        a == null && e.__v == n.__v ? (e.__k = n.__k, e.__e = n.__e) : l = e.__e = We(n.__e, e, n, r, i, a, o, c, d);
    return (p = h.diffed) && p(e), 128 & e.__u ? void 0 : l;
  }
  function Zt(t) {
    t && (t.__c && (t.__c.__e = !0), t.__k && t.__k.some(Zt));
  }
  function te(t, e, n) {
    for (var r = 0; r < n.length; r++)
      Dt(n[r], n[++r], n[++r]);
    h.__c && h.__c(e, t), t.some(function(i) {
      try {
        t = i.__h, i.__h = [], t.some(function(a) {
          a.call(i);
        });
      } catch (a) {
        h.__e(a, i.__v);
      }
    });
  }
  function ee(t) {
    return typeof t != "object" || t == null || t.__b > 0 ? t : et(t) ? t.map(ee) : t.constructor !== void 0 ? null : R({}, t);
  }
  function We(t, e, n, r, i, a, o, l, c) {
    var d, p, f, s, _, b, x, v = n.props || ct, m = e.props, g = e.type;
    if (g == "svg" ? i = "http://www.w3.org/2000/svg" : g == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), a != null) {
      for (d = 0; d < a.length; d++)
        if ((_ = a[d]) && "setAttribute" in _ == !!g && (g ? _.localName == g : _.nodeType == 3)) {
          t = _, a[d] = null;
          break;
        }
    }
    if (t == null) {
      if (g == null)
        return document.createTextNode(m);
      t = document.createElementNS(i, g, m.is && m), l && (h.__m && h.__m(e, a), l = !1), a = null;
    }
    if (g == null)
      v === m || l && t.data == m || (t.data = m);
    else {
      if (a = g == "textarea" && m.defaultValue != null ? null : a && L.call(t.childNodes), !l && a != null)
        for (v = {}, d = 0; d < t.attributes.length; d++)
          v[(_ = t.attributes[d]).name] = _.value;
      for (d in v)
        _ = v[d], d == "dangerouslySetInnerHTML" ? f = _ : d == "children" || d in m || d == "value" && "defaultValue" in m || d == "checked" && "defaultChecked" in m || ht(t, d, null, _, i);
      for (d in m)
        _ = m[d], d == "children" ? s = _ : d == "dangerouslySetInnerHTML" ? p = _ : d == "value" ? b = _ : d == "checked" ? x = _ : l && typeof _ != "function" || v[d] === _ || ht(t, d, _, v[d], i);
      if (p)
        l || f && (p.__html == f.__html || p.__html == t.innerHTML) || (t.innerHTML = p.__html), e.__k = [];
      else if (f && (t.innerHTML = ""), Qt(e.type == "template" ? t.content : t, et(s) ? s : [s], e, n, r, g == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, a, o, a ? a[0] : n.__k && Y(n, 0), l, c), a != null)
        for (d = a.length; d--; )
          St(a[d]);
      l && g != "textarea" || (d = "value", g == "progress" && b == null ? t.removeAttribute("value") : b != null && (b !== t[d] || g == "progress" && !b || g == "option" && b != v[d]) && ht(t, d, b, v[d], i), d = "checked", x != null && x != t[d] && ht(t, d, x, v[d], i));
    }
    return t;
  }
  function Dt(t, e, n) {
    try {
      if (typeof t == "function") {
        var r = typeof t.__u == "function";
        r && t.__u(), r && e == null || (t.__u = t(e));
      } else
        t.current = e;
    } catch (i) {
      h.__e(i, n);
    }
  }
  function ne(t, e, n) {
    var r, i;
    if (h.unmount && h.unmount(t), (r = t.ref) && (r.current && r.current != t.__e || Dt(r, null, e)), (r = t.__c) != null) {
      if (r.componentWillUnmount)
        try {
          r.componentWillUnmount();
        } catch (a) {
          h.__e(a, e);
        }
      r.base = r.__P = r.__n = null;
    }
    if (r = t.__k)
      for (i = 0; i < r.length; i++)
        r[i] && ne(r[i], e, n || typeof t.type != "function");
    n || St(t.__e), t.__c = t.__ = t.__e = void 0;
  }
  function Ve(t, e, n) {
    return this.constructor(t, n);
  }
  function Ge(t, e, n) {
    var r, i, a, o;
    e == document && (e = document.documentElement), h.__ && h.__(t, e), i = (r = typeof n == "function") ? null : n && n.__k || e.__k, a = [], o = [], It(e, t = (!r && n || e).__k = Nt(K, null, [t]), i || ct, ct, e.namespaceURI, !r && n ? [n] : i ? null : e.firstChild ? L.call(e.childNodes) : null, a, !r && n ? n : i ? i.__e : e.firstChild, r, o), te(a, t, o), t.props.children = null;
  }
  L = ut.slice, h = { __e: function(t, e, n, r) {
    for (var i, a, o; e = e.__; )
      if ((i = e.__c) && !i.__)
        try {
          if ((a = i.constructor) && a.getDerivedStateFromError != null && (i.setState(a.getDerivedStateFromError(t)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(t, r || {}), o = i.__d), o)
            return i.__E = i;
        } catch (l) {
          t = l;
        }
    throw t;
  } }, H = 0, B.prototype.setState = function(t, e) {
    var n;
    n = this.__s != null && this.__s != this.state ? this.__s : this.__s = R({}, this.state), typeof t == "function" && (t = t(R({}, n), this.props)), t && R(n, t), t != null && this.__v && (e && this._sb.push(e), Gt(this));
  }, B.prototype.forceUpdate = function(t) {
    this.__v && (this.__e = !0, t && this.__h.push(t), Gt(this));
  }, B.prototype.render = K, U = [], qt = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Yt = function(t, e) {
    return t.__v.__b - e.__v.__b;
  }, _t.__r = 0, Tt = Math.random().toString(8), dt = "__d" + Tt, tt = "__a" + Tt, Wt = /(PointerCapture)$|Capture$/i, Et = 0, At = Xt(!1), Ct = Xt(!0);
  var Qe = 0;
  function u(t, e, n, r, i, a) {
    e || (e = {});
    var o, l, c = e;
    if ("ref" in c)
      for (l in c = {}, e)
        l == "ref" ? o = e[l] : c[l] = e[l];
    var d = { type: t, props: c, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Qe, __i: -1, __u: 0, __source: i, __self: a };
    if (typeof t == "function" && (o = t.defaultProps))
      for (l in o)
        c[l] === void 0 && (c[l] = o[l]);
    return h.vnode && h.vnode(d), d;
  }
  var nt, w, Lt, re, gt = 0, ie = [], k = h, ae = k.__b, oe = k.__r, le = k.diffed, se = k.__c, de = k.unmount, ce = k.__;
  function Pt(t, e) {
    k.__h && k.__h(w, t, gt || e), gt = 0;
    var n = w.__H || (w.__H = { __: [], __h: [] });
    return t >= n.__.length && n.__.push({}), n.__[t];
  }
  function I(t) {
    return gt = 1, Ke(he, t);
  }
  function Ke(t, e, n) {
    var r = Pt(nt++, 2);
    if (r.t = t, !r.__c && (r.__ = [n ? n(e) : he(void 0, e), function(l) {
      var c = r.__N ? r.__N[0] : r.__[0], d = r.t(c, l);
      c !== d && (r.__N = [d, r.__[1]], r.__c.setState({}));
    }], r.__c = w, !w.__f)) {
      var i = function(l, c, d) {
        if (!r.__c.__H)
          return !0;
        var p = !1, f = r.__c.props !== l;
        if (r.__c.__H.__.some(function(_) {
          if (_.__N) {
            p = !0;
            var b = _.__[0];
            _.__ = _.__N, _.__N = void 0, b !== _.__[0] && (f = !0);
          }
        }), a) {
          var s = a.call(this, l, c, d);
          return p ? s || f : s;
        }
        return !p || f;
      };
      w.__f = !0;
      var a = w.shouldComponentUpdate, o = w.componentWillUpdate;
      w.componentWillUpdate = function(l, c, d) {
        if (this.__e) {
          var p = a;
          a = void 0, i(l, c, d), a = p;
        }
        o && o.call(this, l, c, d);
      }, w.shouldComponentUpdate = i;
    }
    return r.__N || r.__;
  }
  function ue(t, e) {
    var n = Pt(nt++, 3);
    !k.__s && fe(n.__H, e) && (n.__ = t, n.u = e, w.__H.__h.push(n));
  }
  function pe(t) {
    return gt = 5, Je(function() {
      return { current: t };
    }, []);
  }
  function Je(t, e) {
    var n = Pt(nt++, 7);
    return fe(n.__H, e) && (n.__ = t(), n.__H = e, n.__h = t), n.__;
  }
  function Xe() {
    for (var t; t = ie.shift(); ) {
      var e = t.__H;
      if (t.__P && e)
        try {
          e.__h.some(mt), e.__h.some(Mt), e.__h = [];
        } catch (n) {
          e.__h = [], k.__e(n, t.__v);
        }
    }
  }
  k.__b = function(t) {
    w = null, ae && ae(t);
  }, k.__ = function(t, e) {
    t && e.__k && e.__k.__m && (t.__m = e.__k.__m), ce && ce(t, e);
  }, k.__r = function(t) {
    oe && oe(t), nt = 0;
    var e = (w = t.__c).__H;
    e && (Lt === w ? (e.__h = [], w.__h = [], e.__.some(function(n) {
      n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
    })) : (e.__h.some(mt), e.__h.some(Mt), e.__h = [], nt = 0)), Lt = w;
  }, k.diffed = function(t) {
    le && le(t);
    var e = t.__c;
    e && e.__H && (e.__H.__h.length && (ie.push(e) !== 1 && re === k.requestAnimationFrame || ((re = k.requestAnimationFrame) || Ze)(Xe)), e.__H.__.some(function(n) {
      n.u && (n.__H = n.u, n.u = void 0);
    })), Lt = w = null;
  }, k.__c = function(t, e) {
    e.some(function(n) {
      try {
        n.__h.some(mt), n.__h = n.__h.filter(function(r) {
          return !r.__ || Mt(r);
        });
      } catch (r) {
        e.some(function(i) {
          i.__h && (i.__h = []);
        }), e = [], k.__e(r, n.__v);
      }
    }), se && se(t, e);
  }, k.unmount = function(t) {
    de && de(t);
    var e, n = t.__c;
    n && n.__H && (n.__H.__.some(function(r) {
      try {
        mt(r);
      } catch (i) {
        e = i;
      }
    }), n.__H = void 0, e && k.__e(e, n.__v));
  };
  var _e = typeof requestAnimationFrame == "function";
  function Ze(t) {
    var e, n = function() {
      clearTimeout(r), _e && cancelAnimationFrame(e), setTimeout(t);
    }, r = setTimeout(n, 35);
    _e && (e = requestAnimationFrame(n));
  }
  function mt(t) {
    var e = w, n = t.__c;
    typeof n == "function" && (t.__c = void 0, n()), w = e;
  }
  function Mt(t) {
    var e = w;
    t.__c = t.__(), w = e;
  }
  function fe(t, e) {
    return !t || t.length !== e.length || e.some(function(n, r) {
      return n !== t[r];
    });
  }
  function he(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function tn(t, e) {
    for (var n in e)
      t[n] = e[n];
    return t;
  }
  function ge(t, e) {
    for (var n in t)
      if (n !== "__source" && !(n in e))
        return !0;
    for (var r in e)
      if (r !== "__source" && t[r] !== e[r])
        return !0;
    return !1;
  }
  function me(t, e) {
    this.props = t, this.context = e;
  }
  (me.prototype = new B()).isPureReactComponent = !0, me.prototype.shouldComponentUpdate = function(t, e) {
    return ge(this.props, t) || ge(this.state, e);
  };
  var ye = h.__b;
  h.__b = function(t) {
    t.type && t.type.__f && t.ref && (t.props.ref = t.ref, t.ref = null), ye && ye(t);
  };
  var en = h.__e;
  h.__e = function(t, e, n, r) {
    if (t.then) {
      for (var i, a = e; a = a.__; )
        if ((i = a.__c) && i.__c)
          return e.__e == null && (e.__e = n.__e, e.__k = n.__k || []), i.__c(t, e);
    }
    en(t, e, n, r);
  };
  var be = h.unmount;
  function ve(t, e, n) {
    return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach(function(r) {
      typeof r.__c == "function" && r.__c();
    }), t.__c.__H = null), (t = tn({}, t)).__c != null && (t.__c.__P === n && (t.__c.__P = e), t.__c.__e = !0, t.__c = null), t.__k = t.__k && t.__k.map(function(r) {
      return ve(r, e, n);
    })), t;
  }
  function xe(t, e, n) {
    return t && n && (t.__v = null, t.__k = t.__k && t.__k.map(function(r) {
      return xe(r, e, n);
    }), t.__c && t.__c.__P === e && (t.__e && n.appendChild(t.__e), t.__c.__e = !0, t.__c.__P = n)), t;
  }
  function zt() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function we(t) {
    var e = t.__ && t.__.__c;
    return e && e.__a && e.__a(t);
  }
  function yt() {
    this.i = null, this.l = null;
  }
  h.unmount = function(t) {
    var e = t.__c;
    e && (e.__z = !0), e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), be && be(t);
  }, (zt.prototype = new B()).__c = function(t, e) {
    var n = e.__c, r = this;
    r.o == null && (r.o = []), r.o.push(n);
    var i = we(r.__v), a = !1, o = function() {
      a || r.__z || (a = !0, n.__R = null, i ? i(c) : c());
    };
    n.__R = o;
    var l = n.__P;
    n.__P = null;
    var c = function() {
      if (!--r.__u) {
        if (r.state.__a) {
          var d = r.state.__a;
          r.__v.__k[0] = xe(d, d.__c.__P, d.__c.__O);
        }
        var p;
        for (r.setState({ __a: r.__b = null }); p = r.o.pop(); )
          p.__P = l, p.forceUpdate();
      }
    };
    r.__u++ || 32 & e.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), t.then(o, o);
  }, zt.prototype.componentWillUnmount = function() {
    this.o = [];
  }, zt.prototype.render = function(t, e) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), r = this.__v.__k[0].__c;
        this.__v.__k[0] = ve(this.__b, n, r.__O = r.__P);
      }
      this.__b = null;
    }
    var i = e.__a && Nt(K, null, t.fallback);
    return i && (i.__u &= -33), [Nt(K, null, e.__a ? null : t.children), i];
  };
  var ke = function(t, e, n) {
    if (++n[1] === n[0] && t.l.delete(e), t.props.revealOrder && (t.props.revealOrder[0] !== "t" || !t.l.size))
      for (n = t.i; n; ) {
        for (; n.length > 3; )
          n.pop()();
        if (n[1] < n[0])
          break;
        t.i = n = n[2];
      }
  };
  (yt.prototype = new B()).__a = function(t) {
    var e = this, n = we(e.__v), r = e.l.get(t);
    return r[0]++, function(i) {
      var a = function() {
        e.props.revealOrder ? (r.push(i), ke(e, t, r)) : i();
      };
      n ? n(a) : a();
    };
  }, yt.prototype.render = function(t) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var e = ft(t.children);
    t.revealOrder && t.revealOrder[0] === "b" && e.reverse();
    for (var n = e.length; n--; )
      this.l.set(e[n], this.i = [1, 0, this.i]);
    return t.children;
  }, yt.prototype.componentDidUpdate = yt.prototype.componentDidMount = function() {
    var t = this;
    this.l.forEach(function(e, n) {
      ke(t, n, e);
    });
  };
  var nn = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, rn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, an = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, on = /[A-Z0-9]/g, ln = typeof document < "u", sn = function(t) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(t);
  };
  function bt(t, e, n) {
    return e.__k == null && (e.textContent = ""), Ge(t, e), typeof n == "function" && n(), t ? t.__c : null;
  }
  B.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
    Object.defineProperty(B.prototype, t, { configurable: !0, get: function() {
      return this["UNSAFE_" + t];
    }, set: function(e) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
    } });
  });
  var $e = h.event;
  h.event = function(t) {
    return $e && (t = $e(t)), t.persist = function() {
    }, t.isPropagationStopped = function() {
      return this.cancelBubble;
    }, t.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, t.nativeEvent = t;
  };
  var dn = { configurable: !0, get: function() {
    return this.class;
  } }, Te = h.vnode;
  h.vnode = function(t) {
    typeof t.type == "string" && function(e) {
      var n = e.props, r = e.type, i = {}, a = r.indexOf("-") == -1;
      for (var o in n) {
        var l = n[o];
        if (!(o === "value" && "defaultValue" in n && l == null || ln && o === "children" && r === "noscript" || o === "class" || o === "className")) {
          var c = o.toLowerCase();
          o === "defaultValue" && "value" in n && n.value == null ? o = "value" : o === "download" && l === !0 ? l = "" : c === "translate" && l === "no" ? l = !1 : c[0] === "o" && c[1] === "n" ? c === "ondoubleclick" ? o = "ondblclick" : c !== "onchange" || r !== "input" && r !== "textarea" || sn(n.type) ? c === "onfocus" ? o = "onfocusin" : c === "onblur" ? o = "onfocusout" : an.test(o) && (o = c) : c = o = "oninput" : a && rn.test(o) ? o = o.replace(on, "-$&").toLowerCase() : l === null && (l = void 0), c === "oninput" && i[o = c] && (o = "oninputCapture"), i[o] = l;
        }
      }
      r == "select" && (i.multiple && Array.isArray(i.value) && (i.value = ft(n.children).forEach(function(d) {
        d.props.selected = i.value.indexOf(d.props.value) != -1;
      })), i.defaultValue != null && (i.value = ft(n.children).forEach(function(d) {
        d.props.selected = i.multiple ? i.defaultValue.indexOf(d.props.value) != -1 : i.defaultValue == d.props.value;
      }))), n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", dn)) : n.className && (i.class = i.className = n.className), e.props = i;
    }(t), t.$$typeof = nn, Te && Te(t);
  };
  var Ee = h.__r;
  h.__r = function(t) {
    Ee && Ee(t), t.__c;
  };
  var Ae = h.diffed;
  h.diffed = function(t) {
    Ae && Ae(t);
    var e = t.props, n = t.__e;
    n != null && t.type === "textarea" && "value" in e && e.value !== n.value && (n.value = e.value == null ? "" : e.value);
  };
  const cn = {
    name: "daily-trace-entry",
    author: "每日留痕",
    url: "https://github.com/pjq1992-prog/daily-trace-blinko-plugin",
    version: "1.0.2",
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
  }, un = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, pn = {
    "dailyTrace.title": "每日留痕",
    "dailyTrace.tooltip": "每日留痕：搜索记录 / 查看日报",
    "dailyTrace.search": "在每日留痕中搜索",
    "dailyTrace.daily": "查看当日日报",
    "dailyTrace.apiBase": "每日留痕 API 地址",
    "dailyTrace.saved": "设置已保存"
  }, Ce = "daily-trace-entry", _n = "apiBase", Rt = "daily-trace-entry:apiBase", F = "http://192.168.3.165:8787";
  let Bt = null;
  function J(t, e = F) {
    if (typeof t != "string")
      return e;
    let n = t.trim();
    return n ? (n = n.replace(/\/+$/g, ""), n || e) : e;
  }
  function fn(t) {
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
  function hn() {
    return Bt ?? F;
  }
  function Se(t = {}) {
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
  async function vt(t = {}) {
    var o, l, c, d;
    const { storage: e, config: n } = Se(t);
    let r, i = !1;
    try {
      const p = await ((l = (o = n == null ? void 0 : n.getPluginConfig) == null ? void 0 : o.query) == null ? void 0 : l.call(o, { pluginName: Ce }));
      if (p && typeof p == "object" && "apiBase" in p) {
        const f = p.apiBase;
        typeof f == "string" && f.trim() && (r = f, i = !0);
      }
    } catch {
    }
    if (!i)
      try {
        const p = (c = e == null ? void 0 : e.getItem) == null ? void 0 : c.call(e, Rt);
        typeof p == "string" && p.trim() && (r = p);
      } catch {
      }
    const a = J(r ?? F);
    if (Bt = a, i)
      try {
        (d = e == null ? void 0 : e.setItem) == null || d.call(e, Rt, a);
      } catch {
      }
    return a;
  }
  async function gn(t, e = {}) {
    var l;
    const { storage: n, config: r } = Se(e), i = J(t, F);
    let a = !1;
    try {
      n && typeof n.setItem == "function" && (n.setItem(Rt, i), a = !0);
    } catch {
      a = !1;
    }
    let o = !1;
    try {
      const c = (l = r == null ? void 0 : r.setPluginConfig) == null ? void 0 : l.mutate;
      typeof c == "function" && (await c({ pluginName: Ce, key: _n, value: i }), o = !0);
    } catch {
      o = !1;
    }
    return Bt = i, { value: i, persistedToBlinko: o, persistedToLocal: a };
  }
  class E extends Error {
    constructor(n, r, i = {}) {
      super(r);
      Q(this, "kind");
      Q(this, "status");
      Q(this, "url");
      this.name = "ApiError", this.kind = n, this.status = i.status, this.url = i.url, i.cause !== void 0 && (this.cause = i.cause);
    }
  }
  const jt = 1e4, mn = /^(\d{4})-(\d{2})-(\d{2})$/;
  function rt(t) {
    if (typeof t != "string")
      return !1;
    const e = mn.exec(t);
    if (!e)
      return !1;
    const n = Number(e[1]), r = Number(e[2]), i = Number(e[3]);
    if (r < 1 || r > 12 || i < 1 || i > 31)
      return !1;
    const a = new Date(Date.UTC(n, r - 1, i));
    return a.getUTCFullYear() === n && a.getUTCMonth() === r - 1 && a.getUTCDate() === i;
  }
  function W(t = /* @__PURE__ */ new Date()) {
    const e = t instanceof Date && !Number.isNaN(t.getTime()) ? t : /* @__PURE__ */ new Date(), n = e.getFullYear(), r = String(e.getMonth() + 1).padStart(2, "0"), i = String(e.getDate()).padStart(2, "0");
    return `${n}-${r}-${i}`;
  }
  function xt(t, e = /* @__PURE__ */ new Date()) {
    if (t instanceof Date && !Number.isNaN(t.getTime()))
      return W(t);
    if (typeof t == "number" && Number.isFinite(t)) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return W(n);
    }
    if (typeof t == "string" && t.trim()) {
      const n = new Date(t);
      if (!Number.isNaN(n.getTime()))
        return W(n);
    }
    return W(e);
  }
  function yn(t, e = {}) {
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
      if (!rt(i))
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
  function bn(t, e) {
    if (!rt(e))
      throw new RangeError(`Invalid date: expected YYYY-MM-DD, got "${String(e)}"`);
    return `${J(t)}/daily/${e}.md`;
  }
  function Ne(t) {
    if (!t || typeof t != "object")
      return !1;
    const e = t.name;
    return e === "AbortError" || e === "TimeoutError";
  }
  function Ie(t) {
    if (t instanceof E)
      switch (t.kind) {
        case "timeout":
          return `请求超时：每日留痕服务在 ${Math.round(jt / 1e3)} 秒内未响应，请检查 API 地址与网络。`;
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
  async function vn(t, e = {}) {
    const n = e.timeoutMs ?? jt, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new E("network", "当前环境不支持 fetch。", { url: t });
    const i = typeof AbortController < "u" ? new AbortController() : void 0;
    let a = !1;
    const o = i ? setTimeout(() => {
      a = !0, i.abort();
    }, n) : void 0;
    try {
      const l = await r(t, {
        method: "GET",
        headers: { Accept: "text/markdown, text/plain, */*" },
        signal: i == null ? void 0 : i.signal
      });
      if (!l.ok) {
        let c = "";
        try {
          c = (await l.text()).trim().slice(0, 200);
        } catch {
          c = "";
        }
        throw new E(
          "http",
          `HTTP ${l.status}${c ? `: ${c}` : ""}`,
          { status: l.status, url: t }
        );
      }
      return await l.text();
    } catch (l) {
      throw l instanceof E ? l : Ne(l) ? a ? new E("timeout", `Request timed out after ${n}ms`, { url: t, cause: l }) : new E("aborted", "Request was aborted", { url: t, cause: l }) : new E(
        "network",
        `Network request failed: ${l instanceof Error ? l.message : String(l)}`,
        { url: t, cause: l }
      );
    } finally {
      o !== void 0 && clearTimeout(o);
    }
  }
  async function xn(t, e = {}) {
    const n = e.timeoutMs ?? jt, r = e.fetchImpl ?? (typeof fetch < "u" ? fetch.bind(globalThis) : void 0);
    if (!r)
      throw new E("network", "当前环境不支持 fetch。", { url: t });
    const i = typeof AbortController < "u" ? new AbortController() : void 0;
    let a = !1;
    const o = i ? setTimeout(() => {
      a = !0, i.abort();
    }, n) : void 0;
    try {
      const l = await r(t, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: i == null ? void 0 : i.signal
      });
      if (!l.ok) {
        let d = "";
        try {
          d = (await l.text()).trim().slice(0, 200);
        } catch {
          d = "";
        }
        throw new E(
          "http",
          `HTTP ${l.status}${d ? `: ${d}` : ""}`,
          { status: l.status, url: t }
        );
      }
      let c;
      try {
        c = await l.json();
      } catch (d) {
        throw new E("invalid", "每日留痕服务返回的不是有效 JSON。", {
          url: t,
          cause: d
        });
      }
      if (c && typeof c == "object" && c.ok === !1) {
        const d = c.error;
        throw new E(
          "server",
          typeof d == "string" && d.trim() ? d.trim() : "服务处理失败",
          { url: t }
        );
      }
      return c;
    } catch (l) {
      throw l instanceof E ? l : Ne(l) ? a ? new E("timeout", `Request timed out after ${n}ms`, { url: t, cause: l }) : new E("aborted", "Request was aborted", { url: t, cause: l }) : new E(
        "network",
        `Network request failed: ${l instanceof Error ? l.message : String(l)}`,
        { url: t, cause: l }
      );
    } finally {
      o !== void 0 && clearTimeout(o);
    }
  }
  async function wn(t, e = {}, n = {}) {
    const r = yn(t, e);
    return xn(r, n);
  }
  async function kn(t, e, n = {}) {
    const r = bn(t, e);
    return vn(r, n);
  }
  const $n = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function O(t) {
    return (t == null ? "" : String(t)).replace(/[&<>"']/g, (n) => $n[n] ?? n);
  }
  function it(t) {
    return t.split("`").map((n, r) => r % 2 === 1 ? `<code class="dt-inline-code">${n}</code>` : n.replace(/\*\*([^*]+)\*\*/g, '<strong class="dt-strong">$1</strong>')).join("");
  }
  function Tn(t) {
    const n = (t == null ? "" : String(t)).replace(/\r\n?/g, `
`).split(`
`), r = [];
    let i = [], a = [], o = null, l = !1, c = [];
    const d = () => {
      i.length !== 0 && (r.push(`<p class="dt-p">${i.map(it).join("<br/>")}</p>`), i = []);
    }, p = () => {
      o && (r.push(`</${o}>`), o = null);
    }, f = () => {
      if (a.length === 0)
        return;
      const _ = a.map((b) => `<p class="dt-p">${it(b)}</p>`).join("");
      r.push(`<blockquote class="dt-quote">${_}</blockquote>`), a = [];
    }, s = () => {
      d(), p(), f();
    };
    for (const _ of n) {
      const b = _.trim();
      if (b.startsWith("```")) {
        s(), l ? (r.push(`<pre class="dt-pre"><code class="dt-code">${O(c.join(`
`))}</code></pre>`), l = !1, c = []) : (l = !0, c = []);
        continue;
      }
      if (l) {
        c.push(_);
        continue;
      }
      const x = O(_), v = x.trim();
      if (!v) {
        s();
        continue;
      }
      if (/^([-*_])(?:\s*\1){2,}$/.test(b)) {
        s(), r.push('<hr class="dt-hr"/>');
        continue;
      }
      const m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(v);
      if (m) {
        s();
        const C = m[1].length;
        r.push(`<h${C} class="dt-heading dt-h${C}">${it(m[2])}</h${C}>`);
        continue;
      }
      const g = /^&gt;\s?(.*)$/.exec(v);
      if (g) {
        d(), p(), a.push(g[1]);
        continue;
      }
      const T = /^\s*[-*+]\s+(.*)$/.exec(x);
      if (T) {
        d(), f(), o !== "ul" && (p(), o = "ul", r.push('<ul class="dt-list">')), r.push(`<li class="dt-li">${it(T[1])}</li>`);
        continue;
      }
      const A = /^\s*\d+[.)]\s+(.*)$/.exec(x);
      if (A) {
        d(), f(), o !== "ol" && (p(), o = "ol", r.push('<ol class="dt-list">')), r.push(`<li class="dt-li">${it(A[1])}</li>`);
        continue;
      }
      o && p(), f(), i.push(v);
    }
    return l && r.push(`<pre class="dt-pre"><code class="dt-code">${O(c.join(`
`))}</code></pre>`), s(), r.join("");
  }
  const De = {
    title: "标题",
    summary: "摘要",
    raw_note: "正文",
    attachment_ocr: "附件文字",
    attachment_caption: "附件描述"
  }, En = {
    who: "人物",
    org: "机构",
    project: "项目",
    place: "地点",
    amount: "金额",
    date: "日期",
    status: "状态",
    keyword: "关键词",
    type: "类型"
  }, An = {
    pdf: "PDF",
    photo: "图片",
    voice: "语音",
    memo: "备忘",
    todo: "待办",
    other: "其他"
  }, Le = {
    needs_review: "待确认",
    done: ""
  };
  function $(t) {
    return typeof t == "string" ? t : t == null ? "" : String(t);
  }
  function X(t) {
    return t && typeof t == "object" && !Array.isArray(t) ? t : null;
  }
  function wt(t, e) {
    const n = typeof t == "number" ? t : Number(t);
    return !Number.isFinite(n) || n < 0 ? e : Math.floor(n);
  }
  function Cn(t) {
    const e = X(t);
    if (!e)
      return null;
    const n = $(e.text), i = $(e.excerpt) || n;
    if (!i.trim())
      return null;
    const a = $(e.field), o = $(e.label) || De[a] || a || "片段", l = $(e.filename);
    return {
      field: a,
      label: o,
      text: n,
      excerpt: i,
      ...l ? { filename: l } : {}
    };
  }
  function Sn(t) {
    const e = X(t);
    if (!e)
      return null;
    const n = $(e.field), r = $(e.value).trim();
    return r ? { field: n, value: r } : null;
  }
  function Nn(t) {
    const e = X(t);
    if (!e)
      return null;
    const n = $(e.filename).trim();
    if (!n)
      return null;
    const r = $(e.path), i = typeof e.matched == "boolean" ? e.matched : void 0;
    return {
      filename: n,
      path: r,
      ...i !== void 0 ? { matched: i } : {}
    };
  }
  function In(t) {
    const e = X(t);
    if (!e)
      return null;
    const n = Array.isArray(e.highlights) ? e.highlights.map(Cn).filter((a) => a !== null).slice(0, 4) : [], r = Array.isArray(e.entities) ? e.entities.map(Sn).filter((a) => a !== null) : [], i = Array.isArray(e.attachments) ? e.attachments.map(Nn).filter((a) => a !== null) : [];
    return {
      id: $(e.id),
      day: $(e.day),
      createdAt: $(e.created_at) || $(e.createdAt),
      kind: $(e.kind),
      status: $(e.status),
      title: $(e.title),
      highlights: n,
      entities: r,
      attachments: i,
      entityTotal: wt(e.entity_total, r.length),
      attachmentTotal: wt(e.attachment_total, i.length)
    };
  }
  function Dn(t) {
    const e = X(t) ?? {}, n = Array.isArray(e.records) ? e.records.map(In).filter((a) => a !== null) : [], r = X(e.query) ?? {}, i = {
      q: typeof r.q == "string" ? r.q : null,
      semantic: typeof r.semantic == "string" ? r.semantic : null,
      day: typeof r.day == "string" ? r.day : null,
      limit: typeof r.limit == "number" && Number.isFinite(r.limit) ? r.limit : null
    };
    return {
      ok: e.ok !== !1,
      query: i,
      querySummary: $(e.query_summary),
      total: wt(e.total, n.length),
      returned: wt(e.returned, n.length),
      records: n
    };
  }
  function Ln(t) {
    const e = $(t), n = /* @__PURE__ */ new Set(), r = [];
    for (const i of e.split(/\s+/)) {
      const a = i.trim();
      if (!a)
        continue;
      const o = a.toLowerCase();
      n.has(o) || (n.add(o), r.push(a));
    }
    return r;
  }
  function Pn(t) {
    return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function Mn(t, e) {
    const n = $(t), r = Ln(e);
    if (!n)
      return "";
    if (r.length === 0)
      return O(n);
    const a = [...r].sort((p, f) => f.length - p.length).map(Pn).join("|");
    let o;
    try {
      o = new RegExp(a, "gi");
    } catch {
      return O(n);
    }
    let l = "", c = 0, d;
    for (; (d = o.exec(n)) !== null; ) {
      if (d[0].length === 0) {
        o.lastIndex += 1;
        continue;
      }
      d.index > c && (l += O(n.slice(c, d.index))), l += `<mark class="dt-mark">${O(d[0])}</mark>`, c = d.index + d[0].length;
    }
    return c < n.length && (l += O(n.slice(c))), l;
  }
  function zn(t, e) {
    return De[t] || e || t || "片段";
  }
  function Rn(t) {
    return En[t] || t || "标签";
  }
  function Bn(t) {
    return An[t.toLowerCase()] || "其他";
  }
  function jn(t) {
    const e = t.toLowerCase();
    return e in Le ? Le[e] || null : t || null;
  }
  function Hn(t, e = 0) {
    const n = t.day || (t.createdAt ? t.createdAt.slice(0, 10) : ""), r = t.status.toLowerCase();
    return {
      id: t.id || `record-${e}`,
      title: t.title.trim() || "未命名记录",
      day: n,
      kind: t.kind,
      kindLabel: Bn(t.kind),
      status: t.status,
      statusLabel: jn(t.status),
      statusTone: r === "needs_review" ? "warning" : "normal",
      highlights: t.highlights.slice(0, 4).map((i, a) => ({
        key: `${i.field || i.label}-${a}`,
        field: i.field,
        label: zn(i.field, i.label),
        excerpt: i.excerpt || i.text,
        ...i.filename ? { filename: i.filename } : {}
      })),
      entities: t.entities.map((i, a) => ({
        key: `${i.field}-${i.value}-${a}`,
        field: i.field,
        label: Rn(i.field),
        value: i.value
      })),
      hiddenEntityCount: Math.max(0, t.entityTotal - t.entities.length),
      attachments: t.attachments.map((i, a) => ({
        key: `${i.filename}-${a}`,
        filename: i.filename,
        path: i.path
      })),
      hiddenAttachmentCount: Math.max(0, t.attachmentTotal - t.attachments.length)
    };
  }
  function Un(t, e = {}) {
    const n = (e.q ?? t.query.q ?? "").trim(), r = (e.day ?? t.query.day ?? "").trim(), i = t.total, a = t.returned, o = `找到 ${i} 条相关记录`, l = a < i ? `${o}（显示前 ${a} 条）` : o, c = [];
    return n && c.push({ key: "q", label: "关键词", value: n, text: `关键词：${n}` }), r && c.push({ key: "day", label: "日期", value: r, text: `日期：${r}` }), {
      text: l,
      total: i,
      returned: a,
      filters: c,
      matchHint: n ? "仅显示与关键词关联的内容" : null
    };
  }
  function Fn(t = {}) {
    const e = (t.q ?? "").trim(), n = (t.day ?? "").trim(), r = e ? `没有找到与「${e}」相关的记录` : n ? `没有找到 ${n} 的记录` : "没有找到相关记录", i = [];
    return e && i.push("换个更短或更常见的关键词"), n && i.push("去掉日期过滤试试"), i.length === 0 && i.push("换个关键词再搜索"), { title: r, hint: `建议：${i.join("，或")}。` };
  }
  const Pe = `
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
.dt-file-icon { display: inline-flex; align-items: center; opacity: .7; flex: 0 0 auto; }
.dt-note { font-size: 11px; opacity: .6; padding-left: 44px; }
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
}
`, On = 20, qn = ["发票", "合同", "项目名"], Yn = "<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/></svg>";
  function Wn({ model: t, keywords: e }) {
    const n = t.entities.length + t.hiddenEntityCount;
    return /* @__PURE__ */ u("article", { class: "dt-card", children: [
      /* @__PURE__ */ u("header", { class: "dt-card-head", children: [
        /* @__PURE__ */ u("h4", { class: "dt-card-title", children: t.title }),
        /* @__PURE__ */ u("div", { class: "dt-badges", children: [
          t.day && /* @__PURE__ */ u("span", { class: "dt-badge dt-badge-date", children: t.day }),
          /* @__PURE__ */ u("span", { class: "dt-badge dt-badge-kind", children: t.kindLabel }),
          t.statusLabel && /* @__PURE__ */ u(
            "span",
            {
              class: `dt-badge dt-badge-status ${t.statusTone === "warning" ? "dt-badge-warning" : ""}`,
              children: t.statusLabel
            }
          )
        ] })
      ] }),
      t.highlights.length > 0 && /* @__PURE__ */ u("section", { class: "dt-section dt-highlights", children: t.highlights.map((r) => /* @__PURE__ */ u("div", { class: "dt-highlight", children: [
        /* @__PURE__ */ u("div", { class: "dt-highlight-meta", children: [
          /* @__PURE__ */ u("span", { class: "dt-tag dt-tag-field", children: r.label }),
          r.filename && /* @__PURE__ */ u("span", { class: "dt-filename", children: r.filename })
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            class: "dt-highlight-text",
            dangerouslySetInnerHTML: {
              __html: Mn(r.excerpt, e)
            }
          }
        )
      ] }, r.key)) }),
      (t.entities.length > 0 || t.hiddenEntityCount > 0) && /* @__PURE__ */ u("section", { class: "dt-section dt-entities", children: [
        /* @__PURE__ */ u("div", { class: "dt-section-row", children: [
          /* @__PURE__ */ u("span", { class: "dt-section-label", children: "匹配标签" }),
          /* @__PURE__ */ u("div", { class: "dt-chips", children: t.entities.map((r) => /* @__PURE__ */ u("span", { class: "dt-chip", children: [
            /* @__PURE__ */ u("span", { class: "dt-chip-label", children: r.label }),
            /* @__PURE__ */ u("span", { class: "dt-chip-value", children: r.value })
          ] }, r.key)) })
        ] }),
        t.hiddenEntityCount > 0 && /* @__PURE__ */ u("div", { class: "dt-note", children: [
          "共 ",
          n,
          " 个标签，已隐藏 ",
          t.hiddenEntityCount,
          " 个无关标签"
        ] })
      ] }),
      (t.attachments.length > 0 || t.hiddenAttachmentCount > 0) && /* @__PURE__ */ u("section", { class: "dt-section dt-attachments", children: [
        /* @__PURE__ */ u("div", { class: "dt-section-row", children: [
          /* @__PURE__ */ u("span", { class: "dt-section-label", children: "匹配附件" }),
          /* @__PURE__ */ u("div", { class: "dt-chips", children: t.attachments.map((r) => /* @__PURE__ */ u("span", { class: "dt-chip dt-chip-file", children: [
            /* @__PURE__ */ u("span", { class: "dt-file-icon", dangerouslySetInnerHTML: { __html: Yn } }),
            /* @__PURE__ */ u("span", { class: "dt-chip-value", children: r.filename })
          ] }, r.key)) })
        ] }),
        t.hiddenAttachmentCount > 0 && /* @__PURE__ */ u("div", { class: "dt-note", children: [
          "另有 ",
          t.hiddenAttachmentCount,
          " 个附件未匹配"
        ] })
      ] })
    ] });
  }
  function Vn() {
    return /* @__PURE__ */ u("div", { class: "dt-skeleton-list", "aria-hidden": "true", children: [0, 1].map((t) => /* @__PURE__ */ u("div", { class: "dt-card dt-skeleton-card", children: [
      /* @__PURE__ */ u("div", { class: "dt-skeleton-line dt-skeleton-title" }),
      /* @__PURE__ */ u("div", { class: "dt-skeleton-line" }),
      /* @__PURE__ */ u("div", { class: "dt-skeleton-line dt-skeleton-short" })
    ] }, t)) });
  }
  function Me(t) {
    const [e, n] = I(t.initialQuery ?? ""), [r, i] = I(t.initialDay ?? ""), [a, o] = I("idle"), [l, c] = I(null), [d, p] = I({ q: "", day: "" }), [f, s] = I(null), [_, b] = I(!1), [x, v] = I(null), m = pe(0), g = pe(null), T = () => {
      const y = ++m.current;
      return b(!0), v(null), y;
    }, A = async (y, M, D) => {
      const N = y.trim(), z = M.trim();
      if (g.current = () => void A(N, z, D), !N && !z) {
        v("请输入关键词，或选择日期进行浏览。"), o("idle"), c(null);
        return;
      }
      if (z && !rt(z)) {
        v("日期格式应为 YYYY-MM-DD。");
        return;
      }
      const Z = T();
      o("search"), p({ q: N, day: z }), c(null);
      try {
        const Ft = D ?? await vt();
        if (Z !== m.current)
          return;
        const nr = await wn(Ft, {
          q: N || void 0,
          day: z || void 0,
          limit: On
        });
        if (Z !== m.current)
          return;
        c(Dn(nr));
      } catch (Ft) {
        if (Z !== m.current)
          return;
        c(null), v(Ie(Ft));
      } finally {
        Z === m.current && b(!1);
      }
    }, C = async (y, M) => {
      const D = rt(y) ? y : W();
      g.current = () => void C(D, M);
      const N = T();
      o("daily"), s(null);
      try {
        const z = M ?? await vt();
        if (N !== m.current)
          return;
        const Z = await kn(z, D);
        if (N !== m.current)
          return;
        s({ date: D, markdown: Z });
      } catch (z) {
        if (N !== m.current)
          return;
        s(null), v(Ie(z));
      } finally {
        N === m.current && b(!1);
      }
    };
    ue(() => {
      let y = !1;
      return (async () => {
        const M = await vt();
        if (!y && t.autoSearch)
          if (t.initialMode === "daily") {
            const D = rt(t.initialDay) ? t.initialDay : W();
            await C(D, M);
          } else {
            const D = (t.initialQuery ?? "").trim(), N = (t.initialDay ?? "").trim();
            (D || N) && await A(D, N, M);
          }
      })(), () => {
        y = !0, m.current++;
      };
    }, []);
    const V = (y) => {
      y.preventDefault(), A(e, r);
    }, $t = () => {
      C(W());
    }, j = () => {
      m.current++, n(""), i(""), c(null), s(null), v(null), b(!1), o("idle"), p({ q: "", day: "" }), g.current = null;
    }, st = () => {
      n(""), r.trim() ? A("", r) : j();
    }, S = () => {
      i(""), e.trim() ? A(e, "") : j();
    }, q = (y) => {
      n(y), A(y, r);
    }, G = a === "search" && l && !_ && !x ? Un(l, d) : null, Ue = a === "search" && l !== null && !_ && !x && l.records.length === 0, Ut = Ue ? Fn(d) : null;
    return /* @__PURE__ */ u("div", { class: "dt-root", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ u("style", { children: Pe }),
      /* @__PURE__ */ u("div", { class: "dt-header", children: [
        /* @__PURE__ */ u("div", { class: "dt-header-main", children: [
          /* @__PURE__ */ u("h3", { class: "dt-title", children: "每日留痕" }),
          a === "daily" && f && /* @__PURE__ */ u("span", { class: "dt-sub", children: [
            "日报 · ",
            f.date
          ] })
        ] }),
        t.onClose && /* @__PURE__ */ u("button", { type: "button", class: "dt-btn dt-btn-close", onClick: t.onClose, children: "关闭" })
      ] }),
      /* @__PURE__ */ u("form", { class: "dt-toolbar", onSubmit: V, children: [
        /* @__PURE__ */ u("div", { class: "dt-search-box", children: /* @__PURE__ */ u(
          "input",
          {
            class: "dt-input dt-input-keyword",
            type: "text",
            value: e,
            placeholder: "输入关键词搜索，例如：发票、合同、项目名",
            onInput: (y) => n(y.currentTarget.value),
            "aria-label": "搜索关键词"
          }
        ) }),
        /* @__PURE__ */ u("label", { class: "dt-date-field", children: [
          /* @__PURE__ */ u("span", { class: "dt-date-label", children: "日期" }),
          /* @__PURE__ */ u(
            "input",
            {
              class: "dt-input dt-input-date",
              type: "date",
              value: r,
              onInput: (y) => i(y.currentTarget.value),
              "aria-label": "日期过滤（可选）"
            }
          )
        ] }),
        /* @__PURE__ */ u("div", { class: "dt-actions", children: [
          /* @__PURE__ */ u("button", { type: "submit", class: "dt-btn dt-btn-primary", disabled: _, children: _ && a === "search" ? "搜索中…" : "搜索" }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              class: "dt-btn dt-btn-secondary",
              disabled: _,
              onClick: $t,
              children: "今日日报"
            }
          )
        ] })
      ] }),
      _ && /* @__PURE__ */ u("div", { class: "dt-status", role: "status", "aria-live": "polite", children: [
        /* @__PURE__ */ u("span", { class: "dt-spinner", "aria-hidden": "true" }),
        a === "daily" ? "正在加载日报…" : "正在搜索…"
      ] }),
      x && /* @__PURE__ */ u("div", { class: "dt-error", role: "alert", children: [
        /* @__PURE__ */ u("div", { class: "dt-error-text", children: x }),
        g.current && /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            class: "dt-btn dt-btn-retry",
            onClick: () => {
              var y;
              return (y = g.current) == null ? void 0 : y.call(g);
            },
            children: "重试"
          }
        )
      ] }),
      a === "idle" && !x && !_ && /* @__PURE__ */ u("div", { class: "dt-guide", children: [
        /* @__PURE__ */ u("div", { class: "dt-guide-title", children: "搜索每日留痕记录" }),
        /* @__PURE__ */ u("div", { class: "dt-guide-hint", children: [
          "试试搜索：",
          qn.map((y) => /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              class: "dt-example",
              onClick: () => q(y),
              children: y
            },
            y
          ))
        ] })
      ] }),
      _ && a === "search" && /* @__PURE__ */ u(Vn, {}),
      G && l && /* @__PURE__ */ u("div", { class: "dt-results", children: [
        /* @__PURE__ */ u("div", { class: "dt-summary", children: [
          /* @__PURE__ */ u("div", { class: "dt-summary-line", children: [
            /* @__PURE__ */ u("span", { class: "dt-summary-text", children: G.text }),
            G.filters.length > 0 && /* @__PURE__ */ u("button", { type: "button", class: "dt-link-btn", onClick: j, children: "重置" })
          ] }),
          G.filters.length > 0 && /* @__PURE__ */ u("div", { class: "dt-filter-chips", children: G.filters.map((y) => /* @__PURE__ */ u("span", { class: "dt-filter-chip", children: [
            /* @__PURE__ */ u("span", { children: y.text }),
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                class: "dt-chip-x",
                "aria-label": `清除${y.label}筛选`,
                onClick: y.key === "q" ? st : S,
                children: "×"
              }
            )
          ] }, y.key)) }),
          G.matchHint && /* @__PURE__ */ u("div", { class: "dt-match-hint", children: G.matchHint })
        ] }),
        Ue && Ut && /* @__PURE__ */ u("div", { class: "dt-empty", children: [
          /* @__PURE__ */ u("div", { class: "dt-empty-title", children: Ut.title }),
          /* @__PURE__ */ u("div", { class: "dt-empty-hint", children: Ut.hint })
        ] }),
        l.records.length > 0 && /* @__PURE__ */ u("div", { class: "dt-card-list", children: l.records.map((y, M) => /* @__PURE__ */ u(
          Wn,
          {
            model: Hn(y, M),
            keywords: d.q
          },
          y.id || `record-${M}`
        )) })
      ] }),
      a === "daily" && !_ && !x && f && /* @__PURE__ */ u("div", { class: "dt-daily-card", children: [
        /* @__PURE__ */ u("div", { class: "dt-daily-head", children: [
          /* @__PURE__ */ u("span", { class: "dt-daily-title", children: [
            "每日日报 · ",
            f.date
          ] }),
          /* @__PURE__ */ u("button", { type: "button", class: "dt-btn dt-btn-secondary", onClick: j, children: "返回搜索" })
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            class: "dt-markdown",
            dangerouslySetInnerHTML: { __html: Tn(f.markdown) }
          }
        )
      ] })
    ] });
  }
  function kt(t, e) {
    var n, r;
    try {
      const i = window.Blinko;
      (r = (n = i == null ? void 0 : i.toast) == null ? void 0 : n[t]) == null || r.call(n, e);
    } catch {
    }
  }
  function Gn() {
    const [t, e] = I(hn()), [n, r] = I(!1), [i, a] = I(null);
    ue(() => {
      let c = !0;
      return vt().then((d) => {
        c && e(d);
      }), () => {
        c = !1;
      };
    }, []);
    const o = async () => {
      var d, p;
      const c = t.trim() === "" ? F : t;
      if (!fn(c)) {
        const f = "请输入合法的 API 地址（以 http:// 或 https:// 开头）。";
        a({ type: "err", text: f }), kt("error", f);
        return;
      }
      r(!0), a(null);
      try {
        const f = await gn(c);
        if (e(f.value), !f.persistedToBlinko && !f.persistedToLocal) {
          const s = "保存失败：Blinko 设置与 localStorage 均不可用。";
          a({ type: "err", text: s }), kt("error", s);
        } else {
          const s = f.persistedToBlinko || f.persistedToLocal ? "" : "（未持久化）", _ = `已保存 API 地址：${f.value}${s}`;
          a({ type: "ok", text: _ }), kt("success", _);
          try {
            (p = (d = window.Blinko) == null ? void 0 : d.closeDialog) == null || p.call(d);
          } catch {
          }
        }
      } catch (f) {
        const s = `保存失败：${f instanceof Error ? f.message : String(f)}`;
        a({ type: "err", text: s }), kt("error", s);
      } finally {
        r(!1);
      }
    }, l = () => {
      e(F), a(null);
    };
    return /* @__PURE__ */ u("div", { class: "dt-root dt-setting", "data-plugin": "daily-trace-entry", children: [
      /* @__PURE__ */ u("style", { children: Pe }),
      /* @__PURE__ */ u("div", { class: "dt-setting-row", children: [
        /* @__PURE__ */ u("label", { class: "dt-setting-label", for: "dt-api-base", children: "每日留痕 API 地址" }),
        /* @__PURE__ */ u(
          "input",
          {
            id: "dt-api-base",
            class: "dt-input",
            type: "text",
            value: t,
            placeholder: F,
            onInput: (c) => e(c.currentTarget.value)
          }
        ),
        /* @__PURE__ */ u("div", { class: "dt-setting-help", children: [
          "默认值：",
          F,
          "。末尾斜杠会自动去除。保存时会优先写入 Blinko 插件配置，同时镜像到浏览器 localStorage 作为回退。"
        ] }),
        /* @__PURE__ */ u("div", { class: "dt-setting-help", children: [
          "当前填写值：",
          /* @__PURE__ */ u("code", { children: J(t) })
        ] })
      ] }),
      i && /* @__PURE__ */ u(
        "div",
        {
          class: `dt-setting-msg ${i.type === "ok" ? "dt-setting-msg-ok" : "dt-setting-msg-err"}`,
          role: i.type === "err" ? "alert" : "status",
          children: i.text
        }
      ),
      /* @__PURE__ */ u("div", { class: "dt-setting-actions", children: [
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            class: "dt-btn dt-btn-primary",
            disabled: n,
            onClick: o,
            children: n ? "保存中…" : "保存设置"
          }
        ),
        /* @__PURE__ */ u("button", { type: "button", class: "dt-btn", disabled: n, onClick: l, children: "恢复默认" })
      ] })
    ] });
  }
  function ze(t) {
    return t.replace(/\s+/g, " ").trim();
  }
  function Qn(t, e = 30) {
    if (!t || typeof t != "object")
      return "";
    if (typeof t.title == "string") {
      const n = ze(t.title);
      if (n)
        return n;
    }
    if (typeof t.content == "string") {
      const n = ze(t.content);
      if (n)
        return Array.from(n).slice(0, e).join("");
    }
    return "";
  }
  function Kn(t, e = /* @__PURE__ */ new Date()) {
    if (!t || typeof t != "object")
      return xt(void 0, e);
    if (t.createdAt !== void 0 && t.createdAt !== null) {
      const n = xt(t.createdAt, e);
      if (Re(t.createdAt))
        return n;
    }
    return t.updatedAt !== void 0 && t.updatedAt !== null && Re(t.updatedAt) ? xt(t.updatedAt, e) : xt(void 0, e);
  }
  function Re(t) {
    return t instanceof Date ? !Number.isNaN(t.getTime()) : typeof t == "number" ? Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) : typeof t == "string" && t.trim() ? !Number.isNaN(new Date(t).getTime()) : !1;
  }
  const P = "dt-floating-entry", Ht = "dt-floating-entry-style", Jn = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>", Xn = `
#${P} {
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
#${P}:hover { background: rgba(24, 24, 27, .98); }
#${P}:active { transform: scale(.97); }
#${P}:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
#${P} svg { flex: 0 0 auto; width: 16px; height: 16px; }
@media (max-width: 640px) {
  #${P} {
    right: 12px;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    padding: 0 12px;
  }
}
`, at = /* @__PURE__ */ new WeakMap();
  function Be(t) {
    try {
      return t.defaultView ?? (typeof window < "u" ? window : void 0);
    } catch {
      return;
    }
  }
  function je(t) {
    if (t.getElementById(Ht))
      return;
    const e = t.createElement("style");
    e.id = Ht, e.textContent = Xn;
    const n = t.head ?? t.body;
    n == null || n.appendChild(e);
  }
  function Zn(t) {
    const e = t.createElement("button");
    return e.id = P, e.setAttribute("type", "button"), e.setAttribute("title", "每日留痕：搜索记录 / 查看日报"), e.setAttribute("aria-label", "每日留痕"), e.innerHTML = `${Jn}<span>每日留痕</span>`, e;
  }
  function tr(t, e) {
    var d, p;
    je(t);
    const n = at.get(t);
    if (n)
      return n.onClick = e, t.getElementById(P) || (d = t.body) == null || d.appendChild(n.button), () => He(t);
    const r = Zn(t), i = {
      button: r,
      onClick: e,
      listener: () => {
        try {
          i.onClick();
        } catch (f) {
          console.warn("[daily-trace-entry] floating entry click failed", f);
        }
      }
    };
    r.addEventListener("click", i.listener), i.listener, (p = t.body) == null || p.appendChild(r), at.set(t, i);
    const a = () => {
      var s;
      if (!at.has(t))
        return;
      je(t), t.getElementById(P) || (s = t.body) == null || s.appendChild(i.button);
    }, o = Be(t), l = (o == null ? void 0 : o.MutationObserver) ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
    if (typeof l == "function")
      try {
        const f = new l(() => a()), s = t.body ?? t.documentElement;
        s && f.observe(s, { childList: !0, subtree: !0 }), i.observer = f;
      } catch (f) {
        console.warn("[daily-trace-entry] failed to observe floating entry", f);
      }
    const c = (o == null ? void 0 : o.setInterval) ?? (typeof setInterval < "u" ? setInterval : void 0);
    if (typeof c == "function")
      try {
        i.intervalId = c(a, 1500);
      } catch {
      }
    return () => He(t);
  }
  function He(t) {
    var n, r, i, a, o;
    const e = at.get(t);
    if (e) {
      if (e.button.removeEventListener("click", e.listener), (n = e.observer) == null || n.disconnect(), e.intervalId !== void 0) {
        const l = Be(t), c = (l == null ? void 0 : l.clearInterval) ?? (typeof clearInterval < "u" ? clearInterval : void 0);
        try {
          typeof c == "function" && c(e.intervalId);
        } catch {
        }
      }
      (i = (r = e.button).remove) == null || i.call(r), at.delete(t);
    }
    (a = t.getElementById(P)) == null || a.remove(), (o = t.getElementById(Ht)) == null || o.remove();
  }
  const ot = "daily-trace-entry", er = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";
  function lt() {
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
            Q(this, "withSettingPanel", !0);
            Q(this, "removeFloatingEntry");
            Q(this, "renderSettingPanel", () => {
              const n = document.createElement("div");
              return bt(/* @__PURE__ */ u(Gn, {}), n), n;
            });
            Object.assign(this, cn);
          }
          async init() {
            var n, r, i, a;
            this.initI18n();
            try {
              const o = lt();
              (n = o == null ? void 0 : o.addToolBarIcon) == null || n.call(o, {
                name: `${ot}-search`,
                icon: er,
                placement: "top",
                tooltip: "每日留痕：搜索记录 / 查看日报",
                maxWidth: 480,
                onClick: () => this.openPanel()
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register toolbar icon", o);
            }
            try {
              const o = lt();
              (r = o == null ? void 0 : o.addRightClickMenu) == null || r.call(o, {
                name: `${ot}-search-note`,
                label: "在每日留痕中搜索",
                icon: "tabler:search",
                onClick: (l) => {
                  const c = Qn(l);
                  this.openPanel({
                    initialQuery: c,
                    autoSearch: !!c.trim()
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register search menu", o);
            }
            try {
              const o = lt();
              (i = o == null ? void 0 : o.addRightClickMenu) == null || i.call(o, {
                name: `${ot}-daily-note`,
                label: "查看当日日报",
                icon: "tabler:calendar",
                onClick: (l) => {
                  const c = Kn(l);
                  this.openPanel({
                    initialMode: "daily",
                    initialDay: c,
                    autoSearch: !0
                  });
                }
              });
            } catch (o) {
              console.warn("[daily-trace-entry] failed to register daily menu", o);
            }
            try {
              (a = this.removeFloatingEntry) == null || a.call(this), this.removeFloatingEntry = tr(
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
              const o = lt();
              (r = (n = o == null ? void 0 : o.i18n) == null ? void 0 : n.addResourceBundle) == null || r.call(n, "en", "translation", un), (a = (i = o == null ? void 0 : o.i18n) == null ? void 0 : i.addResourceBundle) == null || a.call(i, "zh", "translation", pn);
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
              const a = lt();
              if (typeof (a == null ? void 0 : a.showDialog) == "function") {
                a.showDialog({
                  title: i,
                  size: "lg",
                  content: () => {
                    const o = document.createElement("div");
                    return o.setAttribute("data-plugin", ot), bt(/* @__PURE__ */ u(Me, { ...r }), o), o;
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
            i.className = "dt-overlay", i.setAttribute("data-plugin", ot);
            const a = document.createElement("div");
            a.className = "dt-overlay-card", i.appendChild(a);
            const o = () => {
              bt(null, a), i.remove(), document.removeEventListener("keydown", l);
            }, l = (c) => {
              c.key === "Escape" && o();
            };
            i.addEventListener("click", (c) => {
              c.target === i && o();
            }), document.addEventListener("keydown", l), a.setAttribute("aria-label", n), bt(/* @__PURE__ */ u(Me, { ...r, onClose: o }), a), document.body.appendChild(i);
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

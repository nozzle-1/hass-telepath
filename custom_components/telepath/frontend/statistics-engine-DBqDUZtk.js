import { t as $u } from "./localize-i54ca2kH.js";
const tx = {
  time: {
    month: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
    monthAbbr: ["Jan", "Fév", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
    dayOfWeek: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    dayOfWeekAbbr: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]
  },
  legend: {
    selector: {
      all: "Tout",
      inverse: "Inverse"
    }
  },
  toolbox: {
    brush: {
      title: {
        rect: "Sélection rectangulaire",
        polygon: "Sélection au lasso",
        lineX: "Sélectionner horizontalement",
        lineY: "Sélectionner verticalement",
        keep: "Garder la sélection",
        clear: "Effacer la sélection"
      }
    },
    dataView: {
      title: "Visualisation des données",
      lang: ["Visualisation des données", "Fermer", "Rafraîchir"]
    },
    dataZoom: {
      title: {
        zoom: "Zoom",
        back: "Zoom Remise à zéro"
      }
    },
    magicType: {
      title: {
        line: "Changer pour Ligne",
        bar: "Changer pour Histogramme",
        stack: "Superposition",
        tiled: "Tuile"
      }
    },
    restore: {
      title: "Restaurer"
    },
    saveAsImage: {
      title: "Sauvegarder l'image",
      lang: ["Clic droit pour sauvegarder l'image"]
    }
  },
  series: {
    typeNames: {
      pie: "Camembert",
      bar: "Histogramme",
      line: "Ligne",
      scatter: "Nuage de points",
      effectScatter: "Nuage de points stylisé",
      radar: "Radar",
      tree: "Arbre",
      treemap: "Treemap",
      boxplot: "Boîte à moustaches",
      candlestick: "Chandelier",
      k: "Linéaire K",
      heatmap: "Carte de fréquentation",
      map: "Carte",
      parallel: "Données parallèles",
      lines: "Lignes",
      graph: "Graphe",
      sankey: "Sankey",
      funnel: "Entonnoir",
      gauge: "Jauge",
      pictorialBar: "Barres à images",
      themeRiver: "Stream Graph",
      sunburst: "Sunburst",
      custom: "Graphique personnalisé",
      chart: "Graphique"
    }
  },
  aria: {
    general: {
      withTitle: 'Cette carte est intitulée "{title}"',
      withoutTitle: "C'est une carte"
    },
    series: {
      single: {
        prefix: "",
        withName: " Avec le type de {seriesType} qui s'appelle {seriesName}.",
        withoutName: " Avec le type de {seriesType}."
      },
      multiple: {
        prefix: " Elle comprend {seriesCount} séries.",
        withName: " La série {seriesId} représente {seriesName} de {seriesType}.",
        withoutName: " La série {seriesId} est un/une {seriesType}.",
        separator: {
          middle: "",
          end: ""
        }
      }
    },
    data: {
      allData: "Les données sont: ",
      partialData: "Les premiers {displayCnt} éléments sont : ",
      withName: "Les données pour {name} sont {value}",
      withoutName: "{value}",
      separator: {
        middle: ", ",
        end: ". "
      }
    }
  }
};
var Af = function(r, t) {
  return Af = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, i) {
    e.__proto__ = i;
  } || function(e, i) {
    for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n]);
  }, Af(r, t);
};
function V(r, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Af(r, t);
  function e() {
    this.constructor = r;
  }
  r.prototype = t === null ? Object.create(t) : (e.prototype = t.prototype, new e());
}
var ex = /* @__PURE__ */ (function() {
  function r() {
    this.firefox = !1, this.ie = !1, this.edge = !1, this.newEdge = !1, this.weChat = !1;
  }
  return r;
})(), rx = /* @__PURE__ */ (function() {
  function r() {
    this.browser = new ex(), this.node = !1, this.wxa = !1, this.worker = !1, this.svgSupported = !1, this.touchEventsSupported = !1, this.pointerEventsSupported = !1, this.domSupported = !1, this.transformSupported = !1, this.transform3dSupported = !1, this.hasGlobalWindow = typeof window < "u";
  }
  return r;
})(), rt = new rx();
typeof wx == "object" && typeof wx.getSystemInfoSync == "function" ? (rt.wxa = !0, rt.touchEventsSupported = !0) : typeof document > "u" && typeof self < "u" ? rt.worker = !0 : !rt.hasGlobalWindow || "Deno" in window || typeof navigator < "u" && typeof navigator.userAgent == "string" && navigator.userAgent.indexOf("Node.js") > -1 ? (rt.node = !0, rt.svgSupported = !0) : ix(navigator.userAgent, rt);
function ix(r, t) {
  var e = t.browser, i = r.match(/Firefox\/([\d.]+)/), n = r.match(/MSIE\s([\d.]+)/) || r.match(/Trident\/.+?rv:(([\d.]+))/), a = r.match(/Edge?\/([\d.]+)/), o = /micromessenger/i.test(r);
  i && (e.firefox = !0, e.version = i[1]), n && (e.ie = !0, e.version = n[1]), a && (e.edge = !0, e.version = a[1], e.newEdge = +a[1].split(".")[0] > 18), o && (e.weChat = !0), t.svgSupported = typeof SVGRect < "u", t.touchEventsSupported = "ontouchstart" in window && !e.ie && !e.edge, t.pointerEventsSupported = "onpointerdown" in window && (e.edge || e.ie && +e.version >= 11);
  var s = t.domSupported = typeof document < "u";
  if (s) {
    var u = document.documentElement.style;
    t.transform3dSupported = (e.ie && "transition" in u || e.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in u) && !("OTransition" in u), t.transformSupported = t.transform3dSupported || e.ie && +e.version >= 9;
  }
}
var Zh = 12, ny = "sans-serif", pr = Zh + "px " + ny, nx = 20, ax = 100, ox = "007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N";
function sx(r) {
  var t = {};
  if (typeof JSON > "u")
    return t;
  for (var e = 0; e < r.length; e++) {
    var i = String.fromCharCode(e + 32), n = (r.charCodeAt(e) - nx) / ax;
    t[i] = n;
  }
  return t;
}
var ux = sx(ox), we = {
  createCanvas: function() {
    return typeof document < "u" && document.createElement("canvas");
  },
  measureText: /* @__PURE__ */ (function() {
    var r, t;
    return function(e, i) {
      if (!r) {
        var n = we.createCanvas();
        r = n && n.getContext("2d");
      }
      if (r)
        return t !== i && (t = r.font = i || pr), r.measureText(e);
      e = e || "", i = i || pr;
      var a = /((?:\d+)?\.?\d*)px/.exec(i), o = a && +a[1] || Zh, s = 0;
      if (i.indexOf("mono") >= 0)
        s = o * e.length;
      else
        for (var u = 0; u < e.length; u++) {
          var l = ux[e[u]];
          s += l == null ? o : l * o;
        }
      return { width: s };
    };
  })(),
  loadImage: function(r, t, e) {
    var i = new Image();
    return i.onload = t, i.onerror = e, i.src = r, i;
  },
  getTime: function() {
    return Date.now ? Date.now() : +/* @__PURE__ */ new Date();
  }
}, ay = Dn([
  "Function",
  "RegExp",
  "Date",
  "Error",
  "CanvasGradient",
  "CanvasPattern",
  "Image",
  "Canvas"
], function(r, t) {
  return r["[object " + t + "]"] = !0, r;
}, {}), oy = Dn([
  "Int8",
  "Uint8",
  "Uint8Clamped",
  "Int16",
  "Uint16",
  "Int32",
  "Uint32",
  "Float32",
  "Float64"
], function(r, t) {
  return r["[object " + t + "Array]"] = !0, r;
}, {}), ro = Object.prototype.toString, mu = Array.prototype, lx = mu.forEach, fx = mu.filter, $h = mu.slice, hx = mu.map, Dc = function() {
}.constructor, mo = Dc ? Dc.prototype : null, qh = "__proto__", qu = 2311, vx = Math.pow(2, 53) - 1;
function sy() {
  return qu >= vx && (qu = 0), qu++;
}
function uy() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  typeof console < "u" && console.error.apply(console, r);
}
function J(r) {
  if (r == null || typeof r != "object")
    return r;
  var t = r, e = ro.call(r);
  if (e === "[object Array]") {
    if (!ya(r)) {
      t = [];
      for (var i = 0, n = r.length; i < n; i++)
        t[i] = J(r[i]);
    }
  } else if (oy[e]) {
    if (!ya(r)) {
      var a = r.constructor;
      if (a.from)
        t = a.from(r);
      else {
        t = new a(r.length);
        for (var i = 0, n = r.length; i < n; i++)
          t[i] = r[i];
      }
    }
  } else if (!ay[e] && !ya(r) && !Pa(r)) {
    t = {};
    for (var o in r)
      r.hasOwnProperty(o) && o !== qh && (t[o] = J(r[o]));
  }
  return t;
}
function vt(r, t, e) {
  if (!$(t) || !$(r))
    return e ? J(t) : r;
  for (var i in t)
    if (t.hasOwnProperty(i) && i !== qh) {
      var n = r[i], a = t[i];
      $(a) && $(n) && !N(a) && !N(n) && !Pa(a) && !Pa(n) && !Ic(a) && !Ic(n) && !ya(a) && !ya(n) ? vt(n, a, e) : (e || !(i in r)) && (r[i] = J(t[i]));
    }
  return r;
}
function O(r, t) {
  if (Object.assign)
    Object.assign(r, t);
  else
    for (var e in t)
      t.hasOwnProperty(e) && e !== qh && (r[e] = t[e]);
  return r;
}
function cx(r, t, e) {
  r = r || {};
  for (var i = 0; i < e.length; i++) {
    var n = e[i];
    r[n] = t[n];
  }
  return r;
}
function pt(r, t, e) {
  for (var i = ot(t), n = 0, a = i.length; n < a; n++) {
    var o = i[n];
    r[o] == null && (r[o] = t[o]);
  }
  return r;
}
function st(r, t) {
  if (r) {
    if (r.indexOf)
      return r.indexOf(t);
    for (var e = 0, i = r.length; e < i; e++)
      if (r[e] === t)
        return e;
  }
  return -1;
}
function dx(r, t) {
  var e = r.prototype;
  function i() {
  }
  i.prototype = t.prototype, r.prototype = new i();
  for (var n in e)
    e.hasOwnProperty(n) && (r.prototype[n] = e[n]);
  r.prototype.constructor = r, r.superClass = t;
}
function nr(r, t, e) {
  if (r = "prototype" in r ? r.prototype : r, t = "prototype" in t ? t.prototype : t, Object.getOwnPropertyNames)
    for (var i = Object.getOwnPropertyNames(t), n = 0; n < i.length; n++) {
      var a = i[n];
      a !== "constructor" && r[a] == null && (r[a] = t[a]);
    }
  else
    pt(r, t);
}
function ne(r) {
  return !r || typeof r == "string" ? !1 : typeof r.length == "number";
}
function b(r, t, e) {
  if (r && t)
    if (r.forEach && r.forEach === lx)
      r.forEach(t, e);
    else if (r.length === +r.length)
      for (var i = 0, n = r.length; i < n; i++)
        t.call(e, r[i], i, r);
    else
      for (var a in r)
        r.hasOwnProperty(a) && t.call(e, r[a], a, r);
}
function Y(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return Qh(r);
  if (r.map && r.map === hx)
    return r.map(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    i.push(t.call(e, r[n], n, r));
  return i;
}
function Dn(r, t, e, i) {
  if (r && t) {
    for (var n = 0, a = r.length; n < a; n++)
      e = t.call(i, e, r[n], n, r);
    return e;
  }
}
function Bt(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return Qh(r);
  if (r.filter && r.filter === fx)
    return r.filter(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    t.call(e, r[n], n, r) && i.push(r[n]);
  return i;
}
function ly(r, t, e) {
  if (r && t) {
    for (var i = 0, n = r.length; i < n; i++)
      if (t.call(e, r[i], i, r))
        return r[i];
  }
}
function ot(r) {
  if (!r)
    return [];
  if (Object.keys)
    return Object.keys(r);
  var t = [];
  for (var e in r)
    r.hasOwnProperty(e) && t.push(e);
  return t;
}
function px(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return function() {
    return r.apply(t, e.concat($h.call(arguments)));
  };
}
var q = mo && et(mo.bind) ? mo.call.bind(mo.bind) : px;
function Jt(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return function() {
    return r.apply(this, t.concat($h.call(arguments)));
  };
}
function N(r) {
  return Array.isArray ? Array.isArray(r) : ro.call(r) === "[object Array]";
}
function et(r) {
  return typeof r == "function";
}
function F(r) {
  return typeof r == "string";
}
function Df(r) {
  return ro.call(r) === "[object String]";
}
function wt(r) {
  return typeof r == "number";
}
function $(r) {
  var t = typeof r;
  return t === "function" || !!r && t === "object";
}
function Ic(r) {
  return !!ay[ro.call(r)];
}
function ae(r) {
  return !!oy[ro.call(r)];
}
function Pa(r) {
  return typeof r == "object" && typeof r.nodeType == "number" && typeof r.ownerDocument == "object";
}
function Kh(r) {
  return r.colorStops != null;
}
function Er(r) {
  return r !== r;
}
function Ra() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  for (var e = 0, i = r.length; e < i; e++)
    if (r[e] != null)
      return r[e];
}
function W(r, t) {
  return r ?? t;
}
function vn(r, t, e) {
  return r ?? t ?? e;
}
function Qh(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return $h.apply(r, t);
}
function Jh(r) {
  if (typeof r == "number")
    return [r, r, r, r];
  var t = r.length;
  return t === 2 ? [r[0], r[1], r[0], r[1]] : t === 3 ? [r[0], r[1], r[2], r[1]] : r;
}
function Te(r, t) {
  if (!r)
    throw new Error(t);
}
function qe(r) {
  return r == null ? null : typeof r.trim == "function" ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
}
var fy = "__ec_primitive__";
function If(r) {
  r[fy] = !0;
}
function ya(r) {
  return r[fy];
}
var gx = (function() {
  function r() {
    this.data = {};
  }
  return r.prototype.delete = function(t) {
    var e = this.has(t);
    return e && delete this.data[t], e;
  }, r.prototype.has = function(t) {
    return this.data.hasOwnProperty(t);
  }, r.prototype.get = function(t) {
    return this.data[t];
  }, r.prototype.set = function(t, e) {
    return this.data[t] = e, this;
  }, r.prototype.keys = function() {
    return ot(this.data);
  }, r.prototype.forEach = function(t) {
    var e = this.data;
    for (var i in e)
      e.hasOwnProperty(i) && t(e[i], i);
  }, r;
})(), hy = typeof Map == "function";
function mx() {
  return hy ? /* @__PURE__ */ new Map() : new gx();
}
var yx = (function() {
  function r(t) {
    var e = N(t);
    this.data = mx();
    var i = this;
    t instanceof r ? t.each(n) : t && b(t, n);
    function n(a, o) {
      e ? i.set(a, o) : i.set(o, a);
    }
  }
  return r.prototype.hasKey = function(t) {
    return this.data.has(t);
  }, r.prototype.get = function(t) {
    return this.data.get(t);
  }, r.prototype.set = function(t, e) {
    return this.data.set(t, e), e;
  }, r.prototype.each = function(t, e) {
    this.data.forEach(function(i, n) {
      t.call(e, i, n);
    });
  }, r.prototype.keys = function() {
    var t = this.data.keys();
    return hy ? Array.from(t) : t;
  }, r.prototype.removeKey = function(t) {
    this.data.delete(t);
  }, r;
})();
function Q(r) {
  return new yx(r);
}
function _x(r, t) {
  for (var e = new r.constructor(r.length + t.length), i = 0; i < r.length; i++)
    e[i] = r[i];
  for (var n = r.length, i = 0; i < t.length; i++)
    e[i + n] = t[i];
  return e;
}
function yu(r, t) {
  var e;
  if (Object.create)
    e = Object.create(r);
  else {
    var i = function() {
    };
    i.prototype = r, e = new i();
  }
  return t && O(e, t), e;
}
function ie(r, t) {
  return r.hasOwnProperty(t);
}
function Pt() {
}
var us = 180 / Math.PI;
function In(r, t) {
  return r == null && (r = 0), t == null && (t = 0), [r, t];
}
function Sx(r) {
  return [r[0], r[1]];
}
function Ku(r, t, e) {
  return r[0] = t, r[1] = e, r;
}
function Lc(r, t, e) {
  return r[0] = t[0] + e[0], r[1] = t[1] + e[1], r;
}
function xx(r, t, e) {
  return r[0] = t[0] - e[0], r[1] = t[1] - e[1], r;
}
function bx(r) {
  return Math.sqrt(Tx(r));
}
function Tx(r) {
  return r[0] * r[0] + r[1] * r[1];
}
function Qu(r, t, e) {
  return r[0] = t[0] * e, r[1] = t[1] * e, r;
}
function Mx(r, t) {
  var e = bx(t);
  return e === 0 ? (r[0] = 0, r[1] = 0) : (r[0] = t[0] / e, r[1] = t[1] / e), r;
}
function Lf(r, t) {
  return Math.sqrt((r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]));
}
var Cx = Lf;
function Ax(r, t) {
  return (r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]);
}
var cn = Ax;
function be(r, t, e) {
  var i = t[0], n = t[1];
  return r[0] = e[0] * i + e[2] * n + e[4], r[1] = e[1] * i + e[3] * n + e[5], r;
}
function an(r, t, e) {
  return r[0] = Math.min(t[0], e[0]), r[1] = Math.min(t[1], e[1]), r;
}
function on(r, t, e) {
  return r[0] = Math.max(t[0], e[0]), r[1] = Math.max(t[1], e[1]), r;
}
var Vi = /* @__PURE__ */ (function() {
  function r(t, e) {
    this.target = t, this.topTarget = e && e.topTarget;
  }
  return r;
})(), Dx = (function() {
  function r(t) {
    this.handler = t, t.on("mousedown", this._dragStart, this), t.on("mousemove", this._drag, this), t.on("mouseup", this._dragEnd, this);
  }
  return r.prototype._dragStart = function(t) {
    for (var e = t.target; e && !e.draggable; )
      e = e.parent || e.__hostTarget;
    e && (this._draggingTarget = e, e.dragging = !0, this._x = t.offsetX, this._y = t.offsetY, this.handler.dispatchToElement(new Vi(e, t), "dragstart", t.event));
  }, r.prototype._drag = function(t) {
    var e = this._draggingTarget;
    if (e) {
      var i = t.offsetX, n = t.offsetY, a = i - this._x, o = n - this._y;
      this._x = i, this._y = n, e.drift(a, o, t), this.handler.dispatchToElement(new Vi(e, t), "drag", t.event);
      var s = this.handler.findHover(i, n, e).target, u = this._dropTarget;
      this._dropTarget = s, e !== s && (u && s !== u && this.handler.dispatchToElement(new Vi(u, t), "dragleave", t.event), s && s !== u && this.handler.dispatchToElement(new Vi(s, t), "dragenter", t.event));
    }
  }, r.prototype._dragEnd = function(t) {
    var e = this._draggingTarget;
    e && (e.dragging = !1), this.handler.dispatchToElement(new Vi(e, t), "dragend", t.event), this._dropTarget && this.handler.dispatchToElement(new Vi(this._dropTarget, t), "drop", t.event), this._draggingTarget = null, this._dropTarget = null;
  }, r;
})(), ar = (function() {
  function r(t) {
    t && (this._$eventProcessor = t);
  }
  return r.prototype.on = function(t, e, i, n) {
    this._$handlers || (this._$handlers = {});
    var a = this._$handlers;
    if (typeof e == "function" && (n = i, i = e, e = null), !i || !t)
      return this;
    var o = this._$eventProcessor;
    e != null && o && o.normalizeQuery && (e = o.normalizeQuery(e)), a[t] || (a[t] = []);
    for (var s = 0; s < a[t].length; s++)
      if (a[t][s].h === i)
        return this;
    var u = {
      h: i,
      query: e,
      ctx: n || this,
      callAtLast: i.zrEventfulCallAtLast
    }, l = a[t].length - 1, f = a[t][l];
    return f && f.callAtLast ? a[t].splice(l, 0, u) : a[t].push(u), this;
  }, r.prototype.isSilent = function(t) {
    var e = this._$handlers;
    return !e || !e[t] || !e[t].length;
  }, r.prototype.off = function(t, e) {
    var i = this._$handlers;
    if (!i)
      return this;
    if (!t)
      return this._$handlers = {}, this;
    if (e) {
      if (i[t]) {
        for (var n = [], a = 0, o = i[t].length; a < o; a++)
          i[t][a].h !== e && n.push(i[t][a]);
        i[t] = n;
      }
      i[t] && i[t].length === 0 && delete i[t];
    } else
      delete i[t];
    return this;
  }, r.prototype.trigger = function(t) {
    for (var e = [], i = 1; i < arguments.length; i++)
      e[i - 1] = arguments[i];
    if (!this._$handlers)
      return this;
    var n = this._$handlers[t], a = this._$eventProcessor;
    if (n)
      for (var o = e.length, s = n.length, u = 0; u < s; u++) {
        var l = n[u];
        if (!(a && a.filter && l.query != null && !a.filter(t, l.query)))
          switch (o) {
            case 0:
              l.h.call(l.ctx);
              break;
            case 1:
              l.h.call(l.ctx, e[0]);
              break;
            case 2:
              l.h.call(l.ctx, e[0], e[1]);
              break;
            default:
              l.h.apply(l.ctx, e);
              break;
          }
      }
    return a && a.afterTrigger && a.afterTrigger(t), this;
  }, r.prototype.triggerWithContext = function(t) {
    for (var e = [], i = 1; i < arguments.length; i++)
      e[i - 1] = arguments[i];
    if (!this._$handlers)
      return this;
    var n = this._$handlers[t], a = this._$eventProcessor;
    if (n)
      for (var o = e.length, s = e[o - 1], u = n.length, l = 0; l < u; l++) {
        var f = n[l];
        if (!(a && a.filter && f.query != null && !a.filter(t, f.query)))
          switch (o) {
            case 0:
              f.h.call(s);
              break;
            case 1:
              f.h.call(s, e[0]);
              break;
            case 2:
              f.h.call(s, e[0], e[1]);
              break;
            default:
              f.h.apply(s, e.slice(1, o - 1));
              break;
          }
      }
    return a && a.afterTrigger && a.afterTrigger(t), this;
  }, r;
})(), Ix = Math.log(2);
function Pf(r, t, e, i, n, a) {
  var o = i + "-" + n, s = r.length;
  if (a.hasOwnProperty(o))
    return a[o];
  if (t === 1) {
    var u = Math.round(Math.log((1 << s) - 1 & ~n) / Ix);
    return r[e][u];
  }
  for (var l = i | 1 << e, f = e + 1; i & 1 << f; )
    f++;
  for (var h = 0, v = 0, c = 0; v < s; v++) {
    var d = 1 << v;
    d & n || (h += (c % 2 ? -1 : 1) * r[e][v] * Pf(r, t - 1, f, l, n | d, a), c++);
  }
  return a[o] = h, h;
}
function Pc(r, t) {
  var e = [
    [r[0], r[1], 1, 0, 0, 0, -t[0] * r[0], -t[0] * r[1]],
    [0, 0, 0, r[0], r[1], 1, -t[1] * r[0], -t[1] * r[1]],
    [r[2], r[3], 1, 0, 0, 0, -t[2] * r[2], -t[2] * r[3]],
    [0, 0, 0, r[2], r[3], 1, -t[3] * r[2], -t[3] * r[3]],
    [r[4], r[5], 1, 0, 0, 0, -t[4] * r[4], -t[4] * r[5]],
    [0, 0, 0, r[4], r[5], 1, -t[5] * r[4], -t[5] * r[5]],
    [r[6], r[7], 1, 0, 0, 0, -t[6] * r[6], -t[6] * r[7]],
    [0, 0, 0, r[6], r[7], 1, -t[7] * r[6], -t[7] * r[7]]
  ], i = {}, n = Pf(e, 8, 0, 0, 0, i);
  if (n !== 0) {
    for (var a = [], o = 0; o < 8; o++)
      for (var s = 0; s < 8; s++)
        a[s] == null && (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * Pf(e, 7, o === 0 ? 1 : 0, 1 << o, 1 << s, i) / n * t[o];
    return function(u, l, f) {
      var h = l * a[6] + f * a[7] + 1;
      u[0] = (l * a[0] + f * a[1] + a[2]) / h, u[1] = (l * a[3] + f * a[4] + a[5]) / h;
    };
  }
}
var Ls = "___zrEVENTSAVED", Ju = [];
function Lx(r, t, e, i, n) {
  return Rf(Ju, t, i, n, !0) && Rf(r, e, Ju[0], Ju[1]);
}
function Px(r, t) {
  r && e(r), t && e(t);
  function e(i) {
    var n = i[Ls];
    n && (n.clearMarkers && n.clearMarkers(), delete i[Ls]);
  }
}
function Rf(r, t, e, i, n) {
  if (t.getBoundingClientRect && rt.domSupported && !vy(t)) {
    var a = t[Ls] || (t[Ls] = {}), o = Rx(t, a), s = Ex(o, a, n);
    if (s)
      return s(r, e, i), !0;
  }
  return !1;
}
function Rx(r, t) {
  var e = t.markers;
  if (e)
    return e;
  e = t.markers = [];
  for (var i = ["left", "right"], n = ["top", "bottom"], a = 0; a < 4; a++) {
    var o = document.createElement("div"), s = o.style, u = a % 2, l = (a >> 1) % 2;
    s.cssText = [
      "position: absolute",
      "visibility: hidden",
      "padding: 0",
      "margin: 0",
      "border-width: 0",
      "user-select: none",
      "width:0",
      "height:0",
      i[u] + ":0",
      n[l] + ":0",
      i[1 - u] + ":auto",
      n[1 - l] + ":auto",
      ""
    ].join("!important;"), r.appendChild(o), e.push(o);
  }
  return t.clearMarkers = function() {
    b(e, function(f) {
      f.parentNode && f.parentNode.removeChild(f);
    });
  }, e;
}
function Ex(r, t, e) {
  for (var i = e ? "invTrans" : "trans", n = t[i], a = t.srcCoords, o = [], s = [], u = !0, l = 0; l < 4; l++) {
    var f = r[l].getBoundingClientRect(), h = 2 * l, v = f.left, c = f.top;
    o.push(v, c), u = u && a && v === a[h] && c === a[h + 1], s.push(r[l].offsetLeft, r[l].offsetTop);
  }
  return u && n ? n : (t.srcCoords = o, t[i] = e ? Pc(s, o) : Pc(o, s));
}
function vy(r) {
  return r.nodeName.toUpperCase() === "CANVAS";
}
var Ox = /([&<>"'])/g, kx = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function Zt(r) {
  return r == null ? "" : (r + "").replace(Ox, function(t, e) {
    return kx[e];
  });
}
var Bx = /^(?:mouse|pointer|contextmenu|drag|drop)|click/, ju = [], Nx = rt.browser.firefox && +rt.browser.version.split(".")[0] < 39;
function Ef(r, t, e, i) {
  return e = e || {}, i ? Rc(r, t, e) : Nx && t.layerX != null && t.layerX !== t.offsetX ? (e.zrX = t.layerX, e.zrY = t.layerY) : t.offsetX != null ? (e.zrX = t.offsetX, e.zrY = t.offsetY) : Rc(r, t, e), e;
}
function Rc(r, t, e) {
  if (rt.domSupported && r.getBoundingClientRect) {
    var i = t.clientX, n = t.clientY;
    if (vy(r)) {
      var a = r.getBoundingClientRect();
      e.zrX = i - a.left, e.zrY = n - a.top;
      return;
    } else if (Rf(ju, r, i, n)) {
      e.zrX = ju[0], e.zrY = ju[1];
      return;
    }
  }
  e.zrX = e.zrY = 0;
}
function jh(r) {
  return r || window.event;
}
function de(r, t, e) {
  if (t = jh(t), t.zrX != null)
    return t;
  var i = t.type, n = i && i.indexOf("touch") >= 0;
  if (n) {
    var o = i !== "touchend" ? t.targetTouches[0] : t.changedTouches[0];
    o && Ef(r, o, t, e);
  } else {
    Ef(r, t, t, e);
    var a = Vx(t);
    t.zrDelta = a ? a / 120 : -(t.detail || 0) / 3;
  }
  var s = t.button;
  return t.which == null && s !== void 0 && Bx.test(t.type) && (t.which = s & 1 ? 1 : s & 2 ? 3 : s & 4 ? 2 : 0), t;
}
function Vx(r) {
  var t = r.wheelDelta;
  if (t)
    return t;
  var e = r.deltaX, i = r.deltaY;
  if (e == null || i == null)
    return t;
  var n = Math.abs(i !== 0 ? i : e), a = i > 0 ? -1 : i < 0 ? 1 : e > 0 ? -1 : 1;
  return 3 * n * a;
}
function zx(r, t, e, i) {
  r.addEventListener(t, e, i);
}
function Fx(r, t, e, i) {
  r.removeEventListener(t, e, i);
}
var gr = function(r) {
  r.preventDefault(), r.stopPropagation(), r.cancelBubble = !0;
};
function Ec(r) {
  return r.which === 2 || r.which === 3;
}
var Hx = (function() {
  function r() {
    this._track = [];
  }
  return r.prototype.recognize = function(t, e, i) {
    return this._doTrack(t, e, i), this._recognize(t);
  }, r.prototype.clear = function() {
    return this._track.length = 0, this;
  }, r.prototype._doTrack = function(t, e, i) {
    var n = t.touches;
    if (n) {
      for (var a = {
        points: [],
        touches: [],
        target: e,
        event: t
      }, o = 0, s = n.length; o < s; o++) {
        var u = n[o], l = Ef(i, u, {});
        a.points.push([l.zrX, l.zrY]), a.touches.push(u);
      }
      this._track.push(a);
    }
  }, r.prototype._recognize = function(t) {
    for (var e in tl)
      if (tl.hasOwnProperty(e)) {
        var i = tl[e](this._track, t);
        if (i)
          return i;
      }
  }, r;
})();
function Oc(r) {
  var t = r[1][0] - r[0][0], e = r[1][1] - r[0][1];
  return Math.sqrt(t * t + e * e);
}
function Gx(r) {
  return [
    (r[0][0] + r[1][0]) / 2,
    (r[0][1] + r[1][1]) / 2
  ];
}
var tl = {
  pinch: function(r, t) {
    var e = r.length;
    if (e) {
      var i = (r[e - 1] || {}).points, n = (r[e - 2] || {}).points || i;
      if (n && n.length > 1 && i && i.length > 1) {
        var a = Oc(i) / Oc(n);
        !isFinite(a) && (a = 1), t.pinchScale = a;
        var o = Gx(i);
        return t.pinchX = o[0], t.pinchY = o[1], {
          type: "pinch",
          target: r[0].target,
          event: t
        };
      }
    }
  }
};
function Qe() {
  return [1, 0, 0, 1, 0, 0];
}
function io(r) {
  return r[0] = 1, r[1] = 0, r[2] = 0, r[3] = 1, r[4] = 0, r[5] = 0, r;
}
function tv(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4], r[5] = t[5], r;
}
function _a(r, t, e) {
  var i = t[0] * e[0] + t[2] * e[1], n = t[1] * e[0] + t[3] * e[1], a = t[0] * e[2] + t[2] * e[3], o = t[1] * e[2] + t[3] * e[3], s = t[0] * e[4] + t[2] * e[5] + t[4], u = t[1] * e[4] + t[3] * e[5] + t[5];
  return r[0] = i, r[1] = n, r[2] = a, r[3] = o, r[4] = s, r[5] = u, r;
}
function Of(r, t, e) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4] + e[0], r[5] = t[5] + e[1], r;
}
function ev(r, t, e, i) {
  i === void 0 && (i = [0, 0]);
  var n = t[0], a = t[2], o = t[4], s = t[1], u = t[3], l = t[5], f = Math.sin(e), h = Math.cos(e);
  return r[0] = n * h + s * f, r[1] = -n * f + s * h, r[2] = a * h + u * f, r[3] = -a * f + h * u, r[4] = h * (o - i[0]) + f * (l - i[1]) + i[0], r[5] = h * (l - i[1]) - f * (o - i[0]) + i[1], r;
}
function Ux(r, t, e) {
  var i = e[0], n = e[1];
  return r[0] = t[0] * i, r[1] = t[1] * n, r[2] = t[2] * i, r[3] = t[3] * n, r[4] = t[4] * i, r[5] = t[5] * n, r;
}
function no(r, t) {
  var e = t[0], i = t[2], n = t[4], a = t[1], o = t[3], s = t[5], u = e * o - a * i;
  return u ? (u = 1 / u, r[0] = o * u, r[1] = -a * u, r[2] = -i * u, r[3] = e * u, r[4] = (i * s - o * n) * u, r[5] = (a * n - e * s) * u, r) : null;
}
var gt = (function() {
  function r(t, e) {
    this.x = t || 0, this.y = e || 0;
  }
  return r.prototype.copy = function(t) {
    return this.x = t.x, this.y = t.y, this;
  }, r.prototype.clone = function() {
    return new r(this.x, this.y);
  }, r.prototype.set = function(t, e) {
    return this.x = t, this.y = e, this;
  }, r.prototype.equal = function(t) {
    return t.x === this.x && t.y === this.y;
  }, r.prototype.add = function(t) {
    return this.x += t.x, this.y += t.y, this;
  }, r.prototype.scale = function(t) {
    this.x *= t, this.y *= t;
  }, r.prototype.scaleAndAdd = function(t, e) {
    this.x += t.x * e, this.y += t.y * e;
  }, r.prototype.sub = function(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }, r.prototype.dot = function(t) {
    return this.x * t.x + this.y * t.y;
  }, r.prototype.len = function() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }, r.prototype.lenSquare = function() {
    return this.x * this.x + this.y * this.y;
  }, r.prototype.normalize = function() {
    var t = this.len();
    return this.x /= t, this.y /= t, this;
  }, r.prototype.distance = function(t) {
    var e = this.x - t.x, i = this.y - t.y;
    return Math.sqrt(e * e + i * i);
  }, r.prototype.distanceSquare = function(t) {
    var e = this.x - t.x, i = this.y - t.y;
    return e * e + i * i;
  }, r.prototype.negate = function() {
    return this.x = -this.x, this.y = -this.y, this;
  }, r.prototype.transform = function(t) {
    if (t) {
      var e = this.x, i = this.y;
      return this.x = t[0] * e + t[2] * i + t[4], this.y = t[1] * e + t[3] * i + t[5], this;
    }
  }, r.prototype.toArray = function(t) {
    return t[0] = this.x, t[1] = this.y, t;
  }, r.prototype.fromArray = function(t) {
    this.x = t[0], this.y = t[1];
  }, r.set = function(t, e, i) {
    t.x = e, t.y = i;
  }, r.copy = function(t, e) {
    t.x = e.x, t.y = e.y;
  }, r.len = function(t) {
    return Math.sqrt(t.x * t.x + t.y * t.y);
  }, r.lenSquare = function(t) {
    return t.x * t.x + t.y * t.y;
  }, r.dot = function(t, e) {
    return t.x * e.x + t.y * e.y;
  }, r.add = function(t, e, i) {
    t.x = e.x + i.x, t.y = e.y + i.y;
  }, r.sub = function(t, e, i) {
    t.x = e.x - i.x, t.y = e.y - i.y;
  }, r.scale = function(t, e, i) {
    t.x = e.x * i, t.y = e.y * i;
  }, r.scaleAndAdd = function(t, e, i, n) {
    t.x = e.x + i.x * n, t.y = e.y + i.y * n;
  }, r.lerp = function(t, e, i, n) {
    var a = 1 - n;
    t.x = a * e.x + n * i.x, t.y = a * e.y + n * i.y;
  }, r;
})(), xi = Math.min, sn = Math.max, kf = Math.abs, kc = ["x", "y"], Wx = ["width", "height"], Wr = new gt(), Yr = new gt(), Xr = new gt(), Zr = new gt(), ue = cy(), fa = ue.minTv, Bf = ue.maxTv, Sa = [0, 0], it = (function() {
  function r(t, e, i, n) {
    el(this, t, e, i, n);
  }
  return r.set = function(t, e, i, n, a) {
    return n < 0 && (e = e + n, n = -n), a < 0 && (i = i + a, a = -a), t.x = e, t.y = i, t.width = n, t.height = a, t;
  }, r.prototype.union = function(t) {
    var e = xi(t.x, this.x), i = xi(t.y, this.y);
    isFinite(this.x) && isFinite(this.width) ? this.width = sn(t.x + t.width, this.x + this.width) - e : this.width = t.width, isFinite(this.y) && isFinite(this.height) ? this.height = sn(t.y + t.height, this.y + this.height) - i : this.height = t.height, this.x = e, this.y = i;
  }, r.prototype.applyTransform = function(t) {
    r.applyTransform(this, this, t);
  }, r.prototype.calculateTransform = function(t) {
    return Yx(Qe(), this, t);
  }, r.prototype.intersect = function(t, e, i) {
    return r.intersect(this, t, e, i);
  }, r.intersect = function(t, e, i, n) {
    i && gt.set(i, 0, 0);
    var a = n && n.outIntersectRect || null, o = n && n.clamp;
    if (a && (a.x = a.y = a.width = a.height = NaN), !t || !e)
      return !1;
    t instanceof r || (t = el(Xx, t.x, t.y, t.width, t.height)), e instanceof r || (e = el(Zx, e.x, e.y, e.width, e.height));
    var s = !!i;
    ue.reset(n, s);
    var u = ue.touchThreshold, l = t.x + u, f = t.x + t.width - u, h = t.y + u, v = t.y + t.height - u, c = e.x + u, d = e.x + e.width - u, p = e.y + u, g = e.y + e.height - u;
    if (l > f || h > v || c > d || p > g)
      return !1;
    var m = !(f < c || d < l || v < p || g < h);
    return (s || a) && (Sa[0] = 1 / 0, Sa[1] = 0, Nc(l, f, c, d, 0, s, a, o), Nc(h, v, p, g, 1, s, a, o), s && gt.copy(i, m ? ue.useDir ? ue.dirMinTv : fa : Bf)), m;
  }, r.contain = function(t, e, i) {
    return e >= t.x && e <= t.x + t.width && i >= t.y && i <= t.y + t.height;
  }, r.prototype.contain = function(t, e) {
    return r.contain(this, t, e);
  }, r.prototype.clone = function() {
    return new r(this.x, this.y, this.width, this.height);
  }, r.prototype.copy = function(t) {
    Bc(this, t);
  }, r.prototype.plain = function() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }, r.prototype.isFinite = function() {
    return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
  }, r.prototype.isZero = function() {
    return this.width === 0 || this.height === 0;
  }, r.create = function(t) {
    return new r(t ? t.x : 0, t ? t.y : 0, t ? t.width : 0, t ? t.height : 0);
  }, r.copy = function(t, e) {
    return t.x = e.x, t.y = e.y, t.width = e.width, t.height = e.height, t;
  }, r.applyTransform = function(t, e, i) {
    if (!i) {
      t !== e && Bc(t, e);
      return;
    }
    if (i[1] < 1e-5 && i[1] > -1e-5 && i[2] < 1e-5 && i[2] > -1e-5) {
      var n = i[0], a = i[3], o = i[4], s = i[5];
      t.x = e.x * n + o, t.y = e.y * a + s, t.width = e.width * n, t.height = e.height * a, t.width < 0 && (t.x += t.width, t.width = -t.width), t.height < 0 && (t.y += t.height, t.height = -t.height);
      return;
    }
    Wr.x = Xr.x = e.x, Wr.y = Zr.y = e.y, Yr.x = Zr.x = e.x + e.width, Yr.y = Xr.y = e.y + e.height, Wr.transform(i), Zr.transform(i), Yr.transform(i), Xr.transform(i), t.x = xi(Wr.x, Yr.x, Xr.x, Zr.x), t.y = xi(Wr.y, Yr.y, Xr.y, Zr.y);
    var u = sn(Wr.x, Yr.x, Xr.x, Zr.x), l = sn(Wr.y, Yr.y, Xr.y, Zr.y);
    t.width = u - t.x, t.height = l - t.y;
  }, r.calculateTransform = function(t, e, i) {
    var n = i.width / e.width, a = i.height / e.height;
    return t = io(t || []), Of(t, t, Ku(rl, -e.x, -e.y)), Ux(t, t, Ku(rl, n, a)), Of(t, t, Ku(rl, i.x, i.y)), t;
  }, r;
})();
it.create;
var el = it.set, Bc = it.copy, Yx = it.calculateTransform;
it.applyTransform;
it.contain;
var Xx = new it(0, 0, 0, 0), Zx = new it(0, 0, 0, 0), rl = [];
function Nc(r, t, e, i, n, a, o, s) {
  var u = kf(t - e), l = kf(i - r), f = xi(u, l), h = kc[n], v = kc[1 - n], c = Wx[n];
  t < e || i < r ? u < l ? (a && (Bf[h] = -u), s && (o[h] = t, o[c] = 0)) : (a && (Bf[h] = l), s && (o[h] = r, o[c] = 0)) : (o && (o[h] = sn(r, e), o[c] = xi(t, i) - o[h]), a && (f < Sa[0] || ue.useDir) && (Sa[0] = xi(f, Sa[0]), (u < l || !ue.bidirectional) && (fa[h] = u, fa[v] = 0, ue.useDir && ue.calcDirMTV()), (u >= l || !ue.bidirectional) && (fa[h] = -l, fa[v] = 0, ue.useDir && ue.calcDirMTV())));
}
function cy() {
  var r = 0, t = new gt(), e = new gt(), i = {
    minTv: new gt(),
    maxTv: new gt(),
    useDir: !1,
    dirMinTv: new gt(),
    touchThreshold: 0,
    bidirectional: !0,
    negativeSize: !1,
    reset: function(a, o) {
      i.touchThreshold = 0, a && a.touchThreshold != null && (i.touchThreshold = sn(0, a.touchThreshold)), i.negativeSize = !1, o && (i.minTv.set(1 / 0, 1 / 0), i.maxTv.set(0, 0), i.useDir = !1, a && a.direction != null && (i.useDir = !0, i.dirMinTv.copy(i.minTv), e.copy(i.minTv), r = a.direction, i.bidirectional = a.bidirectional == null || !!a.bidirectional, i.bidirectional || t.set(Math.cos(r), Math.sin(r))));
    },
    calcDirMTV: function() {
      var a = i.minTv, o = i.dirMinTv, s = a.y * a.y + a.x * a.x, u = Math.sin(r), l = Math.cos(r), f = u * a.y + l * a.x;
      if (n(f)) {
        n(a.x) && n(a.y) && o.set(0, 0);
        return;
      }
      if (e.x = s * l / f, e.y = s * u / f, n(e.x) && n(e.y)) {
        o.set(0, 0);
        return;
      }
      (i.bidirectional || t.dot(e) > 0) && e.len() < o.len() && o.copy(e);
    }
  };
  function n(a) {
    return kf(a) < 1e-10;
  }
  return i;
}
var dy = "silent";
function $x(r, t, e) {
  return {
    type: r,
    event: e,
    target: t.target,
    topTarget: t.topTarget,
    cancelBubble: !1,
    offsetX: e.zrX,
    offsetY: e.zrY,
    gestureEvent: e.gestureEvent,
    pinchX: e.pinchX,
    pinchY: e.pinchY,
    pinchScale: e.pinchScale,
    wheelDelta: e.zrDelta,
    zrByTouch: e.zrByTouch,
    which: e.which,
    stop: qx
  };
}
function qx() {
  gr(this.event);
}
var Kx = (function(r) {
  V(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.handler = null, e;
  }
  return t.prototype.dispose = function() {
  }, t.prototype.setCursor = function() {
  }, t;
})(ar), Fn = /* @__PURE__ */ (function() {
  function r(t, e) {
    this.x = t, this.y = e;
  }
  return r;
})(), Qx = [
  "click",
  "dblclick",
  "mousewheel",
  "mouseout",
  "mouseup",
  "mousedown",
  "mousemove",
  "contextmenu"
], il = new it(0, 0, 0, 0), py = (function(r) {
  V(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this) || this;
    return s._hovered = new Fn(0, 0), s.storage = e, s.painter = i, s.painterRoot = a, s._pointerSize = o, n = n || new Kx(), s.proxy = null, s.setHandlerProxy(n), s._draggingMgr = new Dx(s), s;
  }
  return t.prototype.setHandlerProxy = function(e) {
    this.proxy && this.proxy.dispose(), e && (b(Qx, function(i) {
      e.on && e.on(i, this[i], this);
    }, this), e.handler = this), this.proxy = e;
  }, t.prototype.mousemove = function(e) {
    var i = e.zrX, n = e.zrY, a = gy(this, i, n), o = this._hovered, s = o.target;
    s && !s.__zr && (o = this.findHover(o.x, o.y), s = o.target);
    var u = this._hovered = a ? new Fn(i, n) : this.findHover(i, n), l = u.target, f = this.proxy;
    f.setCursor && f.setCursor(l ? l.cursor : "default"), s && l !== s && this.dispatchToElement(o, "mouseout", e), this.dispatchToElement(u, "mousemove", e), l && l !== s && this.dispatchToElement(u, "mouseover", e);
  }, t.prototype.mouseout = function(e) {
    var i = e.zrEventControl;
    i !== "only_globalout" && this.dispatchToElement(this._hovered, "mouseout", e), i !== "no_globalout" && this.trigger("globalout", { type: "globalout", event: e });
  }, t.prototype.resize = function() {
    this._hovered = new Fn(0, 0);
  }, t.prototype.dispatch = function(e, i) {
    var n = this[e];
    n && n.call(this, i);
  }, t.prototype.dispose = function() {
    this.proxy.dispose(), this.storage = null, this.proxy = null, this.painter = null;
  }, t.prototype.setCursorStyle = function(e) {
    var i = this.proxy;
    i.setCursor && i.setCursor(e);
  }, t.prototype.dispatchToElement = function(e, i, n) {
    e = e || {};
    var a = e.target;
    if (!(a && a.silent)) {
      for (var o = "on" + i, s = $x(i, e, n); a && (a[o] && (s.cancelBubble = !!a[o].call(a, s)), a.trigger(i, s), a = a.__hostTarget ? a.__hostTarget : a.parent, !s.cancelBubble); )
        ;
      s.cancelBubble || (this.trigger(i, s), this.painter && this.painter.eachOtherLayer && this.painter.eachOtherLayer(function(u) {
        typeof u[o] == "function" && u[o].call(u, s), u.trigger && u.trigger(i, s);
      }));
    }
  }, t.prototype.findHover = function(e, i, n) {
    var a = this.storage.getDisplayList(), o = new Fn(e, i);
    if (Vc(a, o, e, i, n), this._pointerSize && !o.target) {
      for (var s = [], u = this._pointerSize, l = u / 2, f = new it(e - l, i - l, u, u), h = a.length - 1; h >= 0; h--) {
        var v = a[h];
        v !== n && !v.ignore && !v.ignoreCoarsePointer && (!v.parent || !v.parent.ignoreCoarsePointer) && (il.copy(v.getBoundingRect()), v.transform && il.applyTransform(v.transform), il.intersect(f) && s.push(v));
      }
      if (s.length)
        for (var c = 4, d = Math.PI / 12, p = Math.PI * 2, g = 0; g < l; g += c)
          for (var m = 0; m < p; m += d) {
            var y = e + g * Math.cos(m), _ = i + g * Math.sin(m);
            if (Vc(s, o, y, _, n), o.target)
              return o;
          }
    }
    return o;
  }, t.prototype.processGesture = function(e, i) {
    this._gestureMgr || (this._gestureMgr = new Hx());
    var n = this._gestureMgr;
    i === "start" && n.clear();
    var a = n.recognize(e, this.findHover(e.zrX, e.zrY, null).target, this.proxy.dom);
    if (i === "end" && n.clear(), a) {
      var o = a.type;
      e.gestureEvent = o;
      var s = new Fn();
      s.target = a.target, this.dispatchToElement(s, o, a.event);
    }
  }, t;
})(ar);
b(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function(r) {
  py.prototype[r] = function(t) {
    var e = t.zrX, i = t.zrY, n = gy(this, e, i), a, o;
    if ((r !== "mouseup" || !n) && (a = this.findHover(e, i), o = a.target), r === "mousedown")
      this._downEl = o, this._downPoint = [t.zrX, t.zrY], this._upEl = o;
    else if (r === "mouseup")
      this._upEl = o;
    else if (r === "click") {
      if (this._downEl !== this._upEl || !this._downPoint || Cx(this._downPoint, [t.zrX, t.zrY]) > 4)
        return;
      this._downPoint = null;
    }
    this.dispatchToElement(a, r, t);
  };
});
function Jx(r, t, e) {
  if (r[r.rectHover ? "rectContain" : "contain"](t, e)) {
    for (var i = r, n = void 0, a = !1; i; ) {
      if (i.ignoreClip && (a = !0), !a) {
        var o = i.getClipPath();
        if (o && !o.contain(t, e))
          return !1;
      }
      i.silent && (n = !0);
      var s = i.__hostTarget;
      i = s ? i.ignoreHostSilent ? null : s : i.parent;
    }
    return n ? dy : !0;
  }
  return !1;
}
function Vc(r, t, e, i, n) {
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a], s = void 0;
    if (o !== n && !o.ignore && (s = Jx(o, e, i)) && (!t.topTarget && (t.topTarget = o), s !== dy)) {
      t.target = o;
      break;
    }
  }
}
function gy(r, t, e) {
  var i = r.painter;
  return t < 0 || t > i.getWidth() || e < 0 || e > i.getHeight();
}
var my = 32, Hn = 7;
function jx(r) {
  for (var t = 0; r >= my; )
    t |= r & 1, r >>= 1;
  return r + t;
}
function zc(r, t, e, i) {
  var n = t + 1;
  if (n === e)
    return 1;
  if (i(r[n++], r[t]) < 0) {
    for (; n < e && i(r[n], r[n - 1]) < 0; )
      n++;
    tw(r, t, n);
  } else
    for (; n < e && i(r[n], r[n - 1]) >= 0; )
      n++;
  return n - t;
}
function tw(r, t, e) {
  for (e--; t < e; ) {
    var i = r[t];
    r[t++] = r[e], r[e--] = i;
  }
}
function Fc(r, t, e, i, n) {
  for (i === t && i++; i < e; i++) {
    for (var a = r[i], o = t, s = i, u; o < s; )
      u = o + s >>> 1, n(a, r[u]) < 0 ? s = u : o = u + 1;
    var l = i - o;
    switch (l) {
      case 3:
        r[o + 3] = r[o + 2];
      case 2:
        r[o + 2] = r[o + 1];
      case 1:
        r[o + 1] = r[o];
        break;
      default:
        for (; l > 0; )
          r[o + l] = r[o + l - 1], l--;
    }
    r[o] = a;
  }
}
function nl(r, t, e, i, n, a) {
  var o = 0, s = 0, u = 1;
  if (a(r, t[e + n]) > 0) {
    for (s = i - n; u < s && a(r, t[e + n + u]) > 0; )
      o = u, u = (u << 1) + 1, u <= 0 && (u = s);
    u > s && (u = s), o += n, u += n;
  } else {
    for (s = n + 1; u < s && a(r, t[e + n - u]) <= 0; )
      o = u, u = (u << 1) + 1, u <= 0 && (u = s);
    u > s && (u = s);
    var l = o;
    o = n - u, u = n - l;
  }
  for (o++; o < u; ) {
    var f = o + (u - o >>> 1);
    a(r, t[e + f]) > 0 ? o = f + 1 : u = f;
  }
  return u;
}
function al(r, t, e, i, n, a) {
  var o = 0, s = 0, u = 1;
  if (a(r, t[e + n]) < 0) {
    for (s = n + 1; u < s && a(r, t[e + n - u]) < 0; )
      o = u, u = (u << 1) + 1, u <= 0 && (u = s);
    u > s && (u = s);
    var l = o;
    o = n - u, u = n - l;
  } else {
    for (s = i - n; u < s && a(r, t[e + n + u]) >= 0; )
      o = u, u = (u << 1) + 1, u <= 0 && (u = s);
    u > s && (u = s), o += n, u += n;
  }
  for (o++; o < u; ) {
    var f = o + (u - o >>> 1);
    a(r, t[e + f]) < 0 ? u = f : o = f + 1;
  }
  return u;
}
function ew(r, t) {
  var e = Hn, i, n, a = 0, o = [];
  i = [], n = [];
  function s(c, d) {
    i[a] = c, n[a] = d, a += 1;
  }
  function u() {
    for (; a > 1; ) {
      var c = a - 2;
      if (c >= 1 && n[c - 1] <= n[c] + n[c + 1] || c >= 2 && n[c - 2] <= n[c] + n[c - 1])
        n[c - 1] < n[c + 1] && c--;
      else if (n[c] > n[c + 1])
        break;
      f(c);
    }
  }
  function l() {
    for (; a > 1; ) {
      var c = a - 2;
      c > 0 && n[c - 1] < n[c + 1] && c--, f(c);
    }
  }
  function f(c) {
    var d = i[c], p = n[c], g = i[c + 1], m = n[c + 1];
    n[c] = p + m, c === a - 3 && (i[c + 1] = i[c + 2], n[c + 1] = n[c + 2]), a--;
    var y = al(r[g], r, d, p, 0, t);
    d += y, p -= y, p !== 0 && (m = nl(r[d + p - 1], r, g, m, m - 1, t), m !== 0 && (p <= m ? h(d, p, g, m) : v(d, p, g, m)));
  }
  function h(c, d, p, g) {
    var m = 0;
    for (m = 0; m < d; m++)
      o[m] = r[c + m];
    var y = 0, _ = p, S = c;
    if (r[S++] = r[_++], --g === 0) {
      for (m = 0; m < d; m++)
        r[S + m] = o[y + m];
      return;
    }
    if (d === 1) {
      for (m = 0; m < g; m++)
        r[S + m] = r[_ + m];
      r[S + g] = o[y];
      return;
    }
    for (var x = e, w, T, C; ; ) {
      w = 0, T = 0, C = !1;
      do
        if (t(r[_], o[y]) < 0) {
          if (r[S++] = r[_++], T++, w = 0, --g === 0) {
            C = !0;
            break;
          }
        } else if (r[S++] = o[y++], w++, T = 0, --d === 1) {
          C = !0;
          break;
        }
      while ((w | T) < x);
      if (C)
        break;
      do {
        if (w = al(r[_], o, y, d, 0, t), w !== 0) {
          for (m = 0; m < w; m++)
            r[S + m] = o[y + m];
          if (S += w, y += w, d -= w, d <= 1) {
            C = !0;
            break;
          }
        }
        if (r[S++] = r[_++], --g === 0) {
          C = !0;
          break;
        }
        if (T = nl(o[y], r, _, g, 0, t), T !== 0) {
          for (m = 0; m < T; m++)
            r[S + m] = r[_ + m];
          if (S += T, _ += T, g -= T, g === 0) {
            C = !0;
            break;
          }
        }
        if (r[S++] = o[y++], --d === 1) {
          C = !0;
          break;
        }
        x--;
      } while (w >= Hn || T >= Hn);
      if (C)
        break;
      x < 0 && (x = 0), x += 2;
    }
    if (e = x, e < 1 && (e = 1), d === 1) {
      for (m = 0; m < g; m++)
        r[S + m] = r[_ + m];
      r[S + g] = o[y];
    } else {
      if (d === 0)
        throw new Error();
      for (m = 0; m < d; m++)
        r[S + m] = o[y + m];
    }
  }
  function v(c, d, p, g) {
    var m = 0;
    for (m = 0; m < g; m++)
      o[m] = r[p + m];
    var y = c + d - 1, _ = g - 1, S = p + g - 1, x = 0, w = 0;
    if (r[S--] = r[y--], --d === 0) {
      for (x = S - (g - 1), m = 0; m < g; m++)
        r[x + m] = o[m];
      return;
    }
    if (g === 1) {
      for (S -= d, y -= d, w = S + 1, x = y + 1, m = d - 1; m >= 0; m--)
        r[w + m] = r[x + m];
      r[S] = o[_];
      return;
    }
    for (var T = e; ; ) {
      var C = 0, A = 0, D = !1;
      do
        if (t(o[_], r[y]) < 0) {
          if (r[S--] = r[y--], C++, A = 0, --d === 0) {
            D = !0;
            break;
          }
        } else if (r[S--] = o[_--], A++, C = 0, --g === 1) {
          D = !0;
          break;
        }
      while ((C | A) < T);
      if (D)
        break;
      do {
        if (C = d - al(o[_], r, c, d, d - 1, t), C !== 0) {
          for (S -= C, y -= C, d -= C, w = S + 1, x = y + 1, m = C - 1; m >= 0; m--)
            r[w + m] = r[x + m];
          if (d === 0) {
            D = !0;
            break;
          }
        }
        if (r[S--] = o[_--], --g === 1) {
          D = !0;
          break;
        }
        if (A = g - nl(r[y], o, 0, g, g - 1, t), A !== 0) {
          for (S -= A, _ -= A, g -= A, w = S + 1, x = _ + 1, m = 0; m < A; m++)
            r[w + m] = o[x + m];
          if (g <= 1) {
            D = !0;
            break;
          }
        }
        if (r[S--] = r[y--], --d === 0) {
          D = !0;
          break;
        }
        T--;
      } while (C >= Hn || A >= Hn);
      if (D)
        break;
      T < 0 && (T = 0), T += 2;
    }
    if (e = T, e < 1 && (e = 1), g === 1) {
      for (S -= d, y -= d, w = S + 1, x = y + 1, m = d - 1; m >= 0; m--)
        r[w + m] = r[x + m];
      r[S] = o[_];
    } else {
      if (g === 0)
        throw new Error();
      for (x = S - (g - 1), m = 0; m < g; m++)
        r[x + m] = o[m];
    }
  }
  return {
    mergeRuns: u,
    forceMergeRuns: l,
    pushRun: s
  };
}
function ls(r, t, e, i) {
  e || (e = 0), i || (i = r.length);
  var n = i - e;
  if (!(n < 2)) {
    var a = 0;
    if (n < my) {
      a = zc(r, e, i, t), Fc(r, e, i, e + a, t);
      return;
    }
    var o = ew(r, t), s = jx(n);
    do {
      if (a = zc(r, e, i, t), a < s) {
        var u = n;
        u > s && (u = s), Fc(r, e, e + u, e + a, t), a = u;
      }
      o.pushRun(e, a), o.mergeRuns(), n -= a, e += a;
    } while (n !== 0);
    o.forceMergeRuns();
  }
}
var Le = 1, ha = 2, en = 4, Hc = !1;
function ol() {
  Hc || (Hc = !0, console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors"));
}
function Gc(r, t) {
  return r.zlevel === t.zlevel ? r.z === t.z ? r.z2 - t.z2 : r.z - t.z : r.zlevel - t.zlevel;
}
var rw = (function() {
  function r() {
    this._roots = [], this._displayList = [], this._displayListLen = 0, this.displayableSortFunc = Gc;
  }
  return r.prototype.traverse = function(t, e) {
    for (var i = 0; i < this._roots.length; i++)
      this._roots[i].traverse(t, e);
  }, r.prototype.getDisplayList = function(t, e) {
    e = e || !1;
    var i = this._displayList;
    return (t || !i.length) && this.updateDisplayList(e), i;
  }, r.prototype.updateDisplayList = function(t) {
    this._displayListLen = 0;
    for (var e = this._roots, i = this._displayList, n = 0, a = e.length; n < a; n++)
      this._updateAndAddDisplayable(e[n], null, t);
    i.length = this._displayListLen, ls(i, Gc);
  }, r.prototype._updateAndAddDisplayable = function(t, e, i) {
    if (!(t.ignore && !i)) {
      t.beforeUpdate(), t.update(), t.afterUpdate();
      var n = t.getClipPath(), a = e && e.length, o = 0, s = t.__clipPaths;
      if (!t.ignoreClip && (a || n)) {
        if (s || (s = t.__clipPaths = []), a)
          for (var u = 0; u < e.length; u++)
            s[o++] = e[u];
        for (var l = n, f = t; l; )
          l.parent = f, l.updateTransform(), s[o++] = l, f = l, l = l.getClipPath();
      }
      if (s && (s.length = o), t.childrenRef) {
        for (var h = t.childrenRef(), v = 0; v < h.length; v++) {
          var c = h[v];
          t.__dirty && (c.__dirty |= Le), this._updateAndAddDisplayable(c, s, i);
        }
        t.__dirty = 0;
      } else {
        var d = t;
        isNaN(d.z) && (ol(), d.z = 0), isNaN(d.z2) && (ol(), d.z2 = 0), isNaN(d.zlevel) && (ol(), d.zlevel = 0), this._displayList[this._displayListLen++] = d;
      }
      var p = t.getDecalElement && t.getDecalElement();
      p && this._updateAndAddDisplayable(p, s, i);
      var g = t.getTextGuideLine();
      g && this._updateAndAddDisplayable(g, s, i);
      var m = t.getTextContent();
      m && this._updateAndAddDisplayable(m, s, i);
    }
  }, r.prototype.addRoot = function(t) {
    t.__zr && t.__zr.storage === this || this._roots.push(t);
  }, r.prototype.delRoot = function(t) {
    if (t instanceof Array) {
      for (var e = 0, i = t.length; e < i; e++)
        this.delRoot(t[e]);
      return;
    }
    var n = st(this._roots, t);
    n >= 0 && this._roots.splice(n, 1);
  }, r.prototype.delAllRoots = function() {
    this._roots = [], this._displayList = [], this._displayListLen = 0;
  }, r.prototype.getRoots = function() {
    return this._roots;
  }, r.prototype.dispose = function() {
    this._displayList = null, this._roots = null;
  }, r;
})(), Nf;
Nf = rt.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function(r) {
  return setTimeout(r, 16);
};
var xa = {
  linear: function(r) {
    return r;
  },
  quadraticIn: function(r) {
    return r * r;
  },
  quadraticOut: function(r) {
    return r * (2 - r);
  },
  quadraticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r : -0.5 * (--r * (r - 2) - 1);
  },
  cubicIn: function(r) {
    return r * r * r;
  },
  cubicOut: function(r) {
    return --r * r * r + 1;
  },
  cubicInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r : 0.5 * ((r -= 2) * r * r + 2);
  },
  quarticIn: function(r) {
    return r * r * r * r;
  },
  quarticOut: function(r) {
    return 1 - --r * r * r * r;
  },
  quarticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r * r : -0.5 * ((r -= 2) * r * r * r - 2);
  },
  quinticIn: function(r) {
    return r * r * r * r * r;
  },
  quinticOut: function(r) {
    return --r * r * r * r * r + 1;
  },
  quinticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r * r * r : 0.5 * ((r -= 2) * r * r * r * r + 2);
  },
  sinusoidalIn: function(r) {
    return 1 - Math.cos(r * Math.PI / 2);
  },
  sinusoidalOut: function(r) {
    return Math.sin(r * Math.PI / 2);
  },
  sinusoidalInOut: function(r) {
    return 0.5 * (1 - Math.cos(Math.PI * r));
  },
  exponentialIn: function(r) {
    return r === 0 ? 0 : Math.pow(1024, r - 1);
  },
  exponentialOut: function(r) {
    return r === 1 ? 1 : 1 - Math.pow(2, -10 * r);
  },
  exponentialInOut: function(r) {
    return r === 0 ? 0 : r === 1 ? 1 : (r *= 2) < 1 ? 0.5 * Math.pow(1024, r - 1) : 0.5 * (-Math.pow(2, -10 * (r - 1)) + 2);
  },
  circularIn: function(r) {
    return 1 - Math.sqrt(1 - r * r);
  },
  circularOut: function(r) {
    return Math.sqrt(1 - --r * r);
  },
  circularInOut: function(r) {
    return (r *= 2) < 1 ? -0.5 * (Math.sqrt(1 - r * r) - 1) : 0.5 * (Math.sqrt(1 - (r -= 2) * r) + 1);
  },
  elasticIn: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), -(e * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i)));
  },
  elasticOut: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), e * Math.pow(2, -10 * r) * Math.sin((r - t) * (2 * Math.PI) / i) + 1);
  },
  elasticInOut: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), (r *= 2) < 1 ? -0.5 * (e * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i)) : e * Math.pow(2, -10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i) * 0.5 + 1);
  },
  backIn: function(r) {
    var t = 1.70158;
    return r * r * ((t + 1) * r - t);
  },
  backOut: function(r) {
    var t = 1.70158;
    return --r * r * ((t + 1) * r + t) + 1;
  },
  backInOut: function(r) {
    var t = 2.5949095;
    return (r *= 2) < 1 ? 0.5 * (r * r * ((t + 1) * r - t)) : 0.5 * ((r -= 2) * r * ((t + 1) * r + t) + 2);
  },
  bounceIn: function(r) {
    return 1 - xa.bounceOut(1 - r);
  },
  bounceOut: function(r) {
    return r < 1 / 2.75 ? 7.5625 * r * r : r < 2 / 2.75 ? 7.5625 * (r -= 1.5 / 2.75) * r + 0.75 : r < 2.5 / 2.75 ? 7.5625 * (r -= 2.25 / 2.75) * r + 0.9375 : 7.5625 * (r -= 2.625 / 2.75) * r + 0.984375;
  },
  bounceInOut: function(r) {
    return r < 0.5 ? xa.bounceIn(r * 2) * 0.5 : xa.bounceOut(r * 2 - 1) * 0.5 + 0.5;
  }
}, yo = Math.pow, Or = Math.sqrt, Ps = 1e-8, yy = 1e-4, Uc = Or(3), _o = 1 / 3, $e = In(), me = In(), dn = In();
function Ir(r) {
  return r > -Ps && r < Ps;
}
function _y(r) {
  return r > Ps || r < -Ps;
}
function $t(r, t, e, i, n) {
  var a = 1 - n;
  return a * a * (a * r + 3 * n * t) + n * n * (n * i + 3 * a * e);
}
function Wc(r, t, e, i, n) {
  var a = 1 - n;
  return 3 * (((t - r) * a + 2 * (e - t) * n) * a + (i - e) * n * n);
}
function Sy(r, t, e, i, n, a) {
  var o = i + 3 * (t - e) - r, s = 3 * (e - t * 2 + r), u = 3 * (t - r), l = r - n, f = s * s - 3 * o * u, h = s * u - 9 * o * l, v = u * u - 3 * s * l, c = 0;
  if (Ir(f) && Ir(h))
    if (Ir(s))
      a[0] = 0;
    else {
      var d = -u / s;
      d >= 0 && d <= 1 && (a[c++] = d);
    }
  else {
    var p = h * h - 4 * f * v;
    if (Ir(p)) {
      var g = h / f, d = -s / o + g, m = -g / 2;
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m);
    } else if (p > 0) {
      var y = Or(p), _ = f * s + 1.5 * o * (-h + y), S = f * s + 1.5 * o * (-h - y);
      _ < 0 ? _ = -yo(-_, _o) : _ = yo(_, _o), S < 0 ? S = -yo(-S, _o) : S = yo(S, _o);
      var d = (-s - (_ + S)) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d);
    } else {
      var x = (2 * f * s - 3 * o * h) / (2 * Or(f * f * f)), w = Math.acos(x) / 3, T = Or(f), C = Math.cos(w), d = (-s - 2 * T * C) / (3 * o), m = (-s + T * (C + Uc * Math.sin(w))) / (3 * o), A = (-s + T * (C - Uc * Math.sin(w))) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m), A >= 0 && A <= 1 && (a[c++] = A);
    }
  }
  return c;
}
function xy(r, t, e, i, n) {
  var a = 6 * e - 12 * t + 6 * r, o = 9 * t + 3 * i - 3 * r - 9 * e, s = 3 * t - 3 * r, u = 0;
  if (Ir(o)) {
    if (_y(a)) {
      var l = -s / a;
      l >= 0 && l <= 1 && (n[u++] = l);
    }
  } else {
    var f = a * a - 4 * o * s;
    if (Ir(f))
      n[0] = -a / (2 * o);
    else if (f > 0) {
      var h = Or(f), l = (-a + h) / (2 * o), v = (-a - h) / (2 * o);
      l >= 0 && l <= 1 && (n[u++] = l), v >= 0 && v <= 1 && (n[u++] = v);
    }
  }
  return u;
}
function Rs(r, t, e, i, n, a) {
  var o = (t - r) * n + r, s = (e - t) * n + t, u = (i - e) * n + e, l = (s - o) * n + o, f = (u - s) * n + s, h = (f - l) * n + l;
  a[0] = r, a[1] = o, a[2] = l, a[3] = h, a[4] = h, a[5] = f, a[6] = u, a[7] = i;
}
function iw(r, t, e, i, n, a, o, s, u, l, f) {
  var h, v = 5e-3, c = 1 / 0, d, p, g, m;
  $e[0] = u, $e[1] = l;
  for (var y = 0; y < 1; y += 0.05)
    me[0] = $t(r, e, n, o, y), me[1] = $t(t, i, a, s, y), g = cn($e, me), g < c && (h = y, c = g);
  c = 1 / 0;
  for (var _ = 0; _ < 32 && !(v < yy); _++)
    d = h - v, p = h + v, me[0] = $t(r, e, n, o, d), me[1] = $t(t, i, a, s, d), g = cn(me, $e), d >= 0 && g < c ? (h = d, c = g) : (dn[0] = $t(r, e, n, o, p), dn[1] = $t(t, i, a, s, p), m = cn(dn, $e), p <= 1 && m < c ? (h = p, c = m) : v *= 0.5);
  return Or(c);
}
function nw(r, t, e, i, n, a, o, s, u) {
  for (var l = r, f = t, h = 0, v = 1 / u, c = 1; c <= u; c++) {
    var d = c * v, p = $t(r, e, n, o, d), g = $t(t, i, a, s, d), m = p - l, y = g - f;
    h += Math.sqrt(m * m + y * y), l = p, f = g;
  }
  return h;
}
function ee(r, t, e, i) {
  var n = 1 - i;
  return n * (n * r + 2 * i * t) + i * i * e;
}
function Yc(r, t, e, i) {
  return 2 * ((1 - i) * (t - r) + i * (e - t));
}
function aw(r, t, e, i, n) {
  var a = r - 2 * t + e, o = 2 * (t - r), s = r - i, u = 0;
  if (Ir(a)) {
    if (_y(o)) {
      var l = -s / o;
      l >= 0 && l <= 1 && (n[u++] = l);
    }
  } else {
    var f = o * o - 4 * a * s;
    if (Ir(f)) {
      var l = -o / (2 * a);
      l >= 0 && l <= 1 && (n[u++] = l);
    } else if (f > 0) {
      var h = Or(f), l = (-o + h) / (2 * a), v = (-o - h) / (2 * a);
      l >= 0 && l <= 1 && (n[u++] = l), v >= 0 && v <= 1 && (n[u++] = v);
    }
  }
  return u;
}
function wy(r, t, e) {
  var i = r + e - 2 * t;
  return i === 0 ? 0.5 : (r - t) / i;
}
function Es(r, t, e, i, n) {
  var a = (t - r) * i + r, o = (e - t) * i + t, s = (o - a) * i + a;
  n[0] = r, n[1] = a, n[2] = s, n[3] = s, n[4] = o, n[5] = e;
}
function ow(r, t, e, i, n, a, o, s, u) {
  var l, f = 5e-3, h = 1 / 0;
  $e[0] = o, $e[1] = s;
  for (var v = 0; v < 1; v += 0.05) {
    me[0] = ee(r, e, n, v), me[1] = ee(t, i, a, v);
    var c = cn($e, me);
    c < h && (l = v, h = c);
  }
  h = 1 / 0;
  for (var d = 0; d < 32 && !(f < yy); d++) {
    var p = l - f, g = l + f;
    me[0] = ee(r, e, n, p), me[1] = ee(t, i, a, p);
    var c = cn(me, $e);
    if (p >= 0 && c < h)
      l = p, h = c;
    else {
      dn[0] = ee(r, e, n, g), dn[1] = ee(t, i, a, g);
      var m = cn(dn, $e);
      g <= 1 && m < h ? (l = g, h = m) : f *= 0.5;
    }
  }
  return Or(h);
}
function sw(r, t, e, i, n, a, o) {
  for (var s = r, u = t, l = 0, f = 1 / o, h = 1; h <= o; h++) {
    var v = h * f, c = ee(r, e, n, v), d = ee(t, i, a, v), p = c - s, g = d - u;
    l += Math.sqrt(p * p + g * g), s = c, u = d;
  }
  return l;
}
var uw = /cubic-bezier\(([0-9,\.e ]+)\)/;
function rv(r) {
  var t = r && uw.exec(r);
  if (t) {
    var e = t[1].split(","), i = +qe(e[0]), n = +qe(e[1]), a = +qe(e[2]), o = +qe(e[3]);
    if (isNaN(i + n + a + o))
      return;
    var s = [];
    return function(u) {
      return u <= 0 ? 0 : u >= 1 ? 1 : Sy(0, i, a, 1, u, s) && $t(0, n, o, 1, s[0]);
    };
  }
}
var lw = (function() {
  function r(t) {
    this._inited = !1, this._startTime = 0, this._pausedTime = 0, this._paused = !1, this._life = t.life || 1e3, this._delay = t.delay || 0, this.loop = t.loop || !1, this.onframe = t.onframe || Pt, this.ondestroy = t.ondestroy || Pt, this.onrestart = t.onrestart || Pt, t.easing && this.setEasing(t.easing);
  }
  return r.prototype.step = function(t, e) {
    if (this._inited || (this._startTime = t + this._delay, this._inited = !0), this._paused) {
      this._pausedTime += e;
      return;
    }
    var i = this._life, n = t - this._startTime - this._pausedTime, a = n / i;
    a < 0 && (a = 0), a = Math.min(a, 1);
    var o = this.easingFunc, s = o ? o(a) : a;
    if (this.onframe(s), a === 1)
      if (this.loop) {
        var u = n % i;
        this._startTime = t - u, this._pausedTime = 0, this.onrestart();
      } else
        return !0;
    return !1;
  }, r.prototype.pause = function() {
    this._paused = !0;
  }, r.prototype.resume = function() {
    this._paused = !1;
  }, r.prototype.setEasing = function(t) {
    this.easing = t, this.easingFunc = et(t) ? t : xa[t] || rv(t);
  }, r;
})(), by = /* @__PURE__ */ (function() {
  function r(t) {
    this.value = t;
  }
  return r;
})(), fw = (function() {
  function r() {
    this._len = 0;
  }
  return r.prototype.insert = function(t) {
    var e = new by(t);
    return this.insertEntry(e), e;
  }, r.prototype.insertEntry = function(t) {
    this.head ? (this.tail.next = t, t.prev = this.tail, t.next = null, this.tail = t) : this.head = this.tail = t, this._len++;
  }, r.prototype.remove = function(t) {
    var e = t.prev, i = t.next;
    e ? e.next = i : this.head = i, i ? i.prev = e : this.tail = e, t.next = t.prev = null, this._len--;
  }, r.prototype.len = function() {
    return this._len;
  }, r.prototype.clear = function() {
    this.head = this.tail = null, this._len = 0;
  }, r;
})(), xn = (function() {
  function r(t) {
    this._list = new fw(), this._maxSize = 10, this._map = {}, this._maxSize = t;
  }
  return r.prototype.put = function(t, e) {
    var i = this._list, n = this._map, a = null;
    if (n[t] == null) {
      var o = i.len(), s = this._lastRemovedEntry;
      if (o >= this._maxSize && o > 0) {
        var u = i.head;
        i.remove(u), delete n[u.key], a = u.value, this._lastRemovedEntry = u;
      }
      s ? s.value = e : s = new by(e), s.key = t, i.insertEntry(s), n[t] = s;
    }
    return a;
  }, r.prototype.get = function(t) {
    var e = this._map[t], i = this._list;
    if (e != null)
      return e !== i.tail && (i.remove(e), i.insertEntry(e)), e.value;
  }, r.prototype.clear = function() {
    this._list.clear(), this._map = {};
  }, r.prototype.len = function() {
    return this._list.len();
  }, r;
})(), Xc = {
  transparent: [0, 0, 0, 0],
  aliceblue: [240, 248, 255, 1],
  antiquewhite: [250, 235, 215, 1],
  aqua: [0, 255, 255, 1],
  aquamarine: [127, 255, 212, 1],
  azure: [240, 255, 255, 1],
  beige: [245, 245, 220, 1],
  bisque: [255, 228, 196, 1],
  black: [0, 0, 0, 1],
  blanchedalmond: [255, 235, 205, 1],
  blue: [0, 0, 255, 1],
  blueviolet: [138, 43, 226, 1],
  brown: [165, 42, 42, 1],
  burlywood: [222, 184, 135, 1],
  cadetblue: [95, 158, 160, 1],
  chartreuse: [127, 255, 0, 1],
  chocolate: [210, 105, 30, 1],
  coral: [255, 127, 80, 1],
  cornflowerblue: [100, 149, 237, 1],
  cornsilk: [255, 248, 220, 1],
  crimson: [220, 20, 60, 1],
  cyan: [0, 255, 255, 1],
  darkblue: [0, 0, 139, 1],
  darkcyan: [0, 139, 139, 1],
  darkgoldenrod: [184, 134, 11, 1],
  darkgray: [169, 169, 169, 1],
  darkgreen: [0, 100, 0, 1],
  darkgrey: [169, 169, 169, 1],
  darkkhaki: [189, 183, 107, 1],
  darkmagenta: [139, 0, 139, 1],
  darkolivegreen: [85, 107, 47, 1],
  darkorange: [255, 140, 0, 1],
  darkorchid: [153, 50, 204, 1],
  darkred: [139, 0, 0, 1],
  darksalmon: [233, 150, 122, 1],
  darkseagreen: [143, 188, 143, 1],
  darkslateblue: [72, 61, 139, 1],
  darkslategray: [47, 79, 79, 1],
  darkslategrey: [47, 79, 79, 1],
  darkturquoise: [0, 206, 209, 1],
  darkviolet: [148, 0, 211, 1],
  deeppink: [255, 20, 147, 1],
  deepskyblue: [0, 191, 255, 1],
  dimgray: [105, 105, 105, 1],
  dimgrey: [105, 105, 105, 1],
  dodgerblue: [30, 144, 255, 1],
  firebrick: [178, 34, 34, 1],
  floralwhite: [255, 250, 240, 1],
  forestgreen: [34, 139, 34, 1],
  fuchsia: [255, 0, 255, 1],
  gainsboro: [220, 220, 220, 1],
  ghostwhite: [248, 248, 255, 1],
  gold: [255, 215, 0, 1],
  goldenrod: [218, 165, 32, 1],
  gray: [128, 128, 128, 1],
  green: [0, 128, 0, 1],
  greenyellow: [173, 255, 47, 1],
  grey: [128, 128, 128, 1],
  honeydew: [240, 255, 240, 1],
  hotpink: [255, 105, 180, 1],
  indianred: [205, 92, 92, 1],
  indigo: [75, 0, 130, 1],
  ivory: [255, 255, 240, 1],
  khaki: [240, 230, 140, 1],
  lavender: [230, 230, 250, 1],
  lavenderblush: [255, 240, 245, 1],
  lawngreen: [124, 252, 0, 1],
  lemonchiffon: [255, 250, 205, 1],
  lightblue: [173, 216, 230, 1],
  lightcoral: [240, 128, 128, 1],
  lightcyan: [224, 255, 255, 1],
  lightgoldenrodyellow: [250, 250, 210, 1],
  lightgray: [211, 211, 211, 1],
  lightgreen: [144, 238, 144, 1],
  lightgrey: [211, 211, 211, 1],
  lightpink: [255, 182, 193, 1],
  lightsalmon: [255, 160, 122, 1],
  lightseagreen: [32, 178, 170, 1],
  lightskyblue: [135, 206, 250, 1],
  lightslategray: [119, 136, 153, 1],
  lightslategrey: [119, 136, 153, 1],
  lightsteelblue: [176, 196, 222, 1],
  lightyellow: [255, 255, 224, 1],
  lime: [0, 255, 0, 1],
  limegreen: [50, 205, 50, 1],
  linen: [250, 240, 230, 1],
  magenta: [255, 0, 255, 1],
  maroon: [128, 0, 0, 1],
  mediumaquamarine: [102, 205, 170, 1],
  mediumblue: [0, 0, 205, 1],
  mediumorchid: [186, 85, 211, 1],
  mediumpurple: [147, 112, 219, 1],
  mediumseagreen: [60, 179, 113, 1],
  mediumslateblue: [123, 104, 238, 1],
  mediumspringgreen: [0, 250, 154, 1],
  mediumturquoise: [72, 209, 204, 1],
  mediumvioletred: [199, 21, 133, 1],
  midnightblue: [25, 25, 112, 1],
  mintcream: [245, 255, 250, 1],
  mistyrose: [255, 228, 225, 1],
  moccasin: [255, 228, 181, 1],
  navajowhite: [255, 222, 173, 1],
  navy: [0, 0, 128, 1],
  oldlace: [253, 245, 230, 1],
  olive: [128, 128, 0, 1],
  olivedrab: [107, 142, 35, 1],
  orange: [255, 165, 0, 1],
  orangered: [255, 69, 0, 1],
  orchid: [218, 112, 214, 1],
  palegoldenrod: [238, 232, 170, 1],
  palegreen: [152, 251, 152, 1],
  paleturquoise: [175, 238, 238, 1],
  palevioletred: [219, 112, 147, 1],
  papayawhip: [255, 239, 213, 1],
  peachpuff: [255, 218, 185, 1],
  peru: [205, 133, 63, 1],
  pink: [255, 192, 203, 1],
  plum: [221, 160, 221, 1],
  powderblue: [176, 224, 230, 1],
  purple: [128, 0, 128, 1],
  red: [255, 0, 0, 1],
  rosybrown: [188, 143, 143, 1],
  royalblue: [65, 105, 225, 1],
  saddlebrown: [139, 69, 19, 1],
  salmon: [250, 128, 114, 1],
  sandybrown: [244, 164, 96, 1],
  seagreen: [46, 139, 87, 1],
  seashell: [255, 245, 238, 1],
  sienna: [160, 82, 45, 1],
  silver: [192, 192, 192, 1],
  skyblue: [135, 206, 235, 1],
  slateblue: [106, 90, 205, 1],
  slategray: [112, 128, 144, 1],
  slategrey: [112, 128, 144, 1],
  snow: [255, 250, 250, 1],
  springgreen: [0, 255, 127, 1],
  steelblue: [70, 130, 180, 1],
  tan: [210, 180, 140, 1],
  teal: [0, 128, 128, 1],
  thistle: [216, 191, 216, 1],
  tomato: [255, 99, 71, 1],
  turquoise: [64, 224, 208, 1],
  violet: [238, 130, 238, 1],
  wheat: [245, 222, 179, 1],
  white: [255, 255, 255, 1],
  whitesmoke: [245, 245, 245, 1],
  yellow: [255, 255, 0, 1],
  yellowgreen: [154, 205, 50, 1]
};
function kr(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 255 ? 255 : r;
}
function hw(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 360 ? 360 : r;
}
function Os(r) {
  return r < 0 ? 0 : r > 1 ? 1 : r;
}
function sl(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? kr(parseFloat(t) / 100 * 255) : kr(parseInt(t, 10));
}
function Ti(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? Os(parseFloat(t) / 100) : Os(parseFloat(t));
}
function ul(r, t, e) {
  return e < 0 ? e += 1 : e > 1 && (e -= 1), e * 6 < 1 ? r + (t - r) * e * 6 : e * 2 < 1 ? t : e * 3 < 2 ? r + (t - r) * (2 / 3 - e) * 6 : r;
}
function So(r, t, e) {
  return r + (t - r) * e;
}
function ve(r, t, e, i, n) {
  return r[0] = t, r[1] = e, r[2] = i, r[3] = n, r;
}
function Vf(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r;
}
var Ty = new xn(20), xo = null;
function zi(r, t) {
  xo && Vf(xo, t), xo = Ty.put(r, xo || t.slice());
}
function Je(r, t) {
  if (r) {
    t = t || [];
    var e = Ty.get(r);
    if (e)
      return Vf(t, e);
    r = r + "";
    var i = r.replace(/ /g, "").toLowerCase();
    if (i in Xc)
      return Vf(t, Xc[i]), zi(r, t), t;
    var n = i.length;
    if (i.charAt(0) === "#") {
      if (n === 4 || n === 5) {
        var a = parseInt(i.slice(1, 4), 16);
        if (!(a >= 0 && a <= 4095)) {
          ve(t, 0, 0, 0, 1);
          return;
        }
        return ve(t, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, n === 5 ? parseInt(i.slice(4), 16) / 15 : 1), zi(r, t), t;
      } else if (n === 7 || n === 9) {
        var a = parseInt(i.slice(1, 7), 16);
        if (!(a >= 0 && a <= 16777215)) {
          ve(t, 0, 0, 0, 1);
          return;
        }
        return ve(t, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, n === 9 ? parseInt(i.slice(7), 16) / 255 : 1), zi(r, t), t;
      }
      return;
    }
    var o = i.indexOf("("), s = i.indexOf(")");
    if (o !== -1 && s + 1 === n) {
      var u = i.substr(0, o), l = i.substr(o + 1, s - (o + 1)).split(","), f = 1;
      switch (u) {
        case "rgba":
          if (l.length !== 4)
            return l.length === 3 ? ve(t, +l[0], +l[1], +l[2], 1) : ve(t, 0, 0, 0, 1);
          f = Ti(l.pop());
        case "rgb":
          if (l.length >= 3)
            return ve(t, sl(l[0]), sl(l[1]), sl(l[2]), l.length === 3 ? f : Ti(l[3])), zi(r, t), t;
          ve(t, 0, 0, 0, 1);
          return;
        case "hsla":
          if (l.length !== 4) {
            ve(t, 0, 0, 0, 1);
            return;
          }
          return l[3] = Ti(l[3]), zf(l, t), zi(r, t), t;
        case "hsl":
          if (l.length !== 3) {
            ve(t, 0, 0, 0, 1);
            return;
          }
          return zf(l, t), zi(r, t), t;
        default:
          return;
      }
    }
    ve(t, 0, 0, 0, 1);
  }
}
function zf(r, t) {
  var e = (parseFloat(r[0]) % 360 + 360) % 360 / 360, i = Ti(r[1]), n = Ti(r[2]), a = n <= 0.5 ? n * (i + 1) : n + i - n * i, o = n * 2 - a;
  return t = t || [], ve(t, kr(ul(o, a, e + 1 / 3) * 255), kr(ul(o, a, e) * 255), kr(ul(o, a, e - 1 / 3) * 255), 1), r.length === 4 && (t[3] = r[3]), t;
}
function vw(r) {
  if (r) {
    var t = r[0] / 255, e = r[1] / 255, i = r[2] / 255, n = Math.min(t, e, i), a = Math.max(t, e, i), o = a - n, s = (a + n) / 2, u, l;
    if (o === 0)
      u = 0, l = 0;
    else {
      s < 0.5 ? l = o / (a + n) : l = o / (2 - a - n);
      var f = ((a - t) / 6 + o / 2) / o, h = ((a - e) / 6 + o / 2) / o, v = ((a - i) / 6 + o / 2) / o;
      t === a ? u = v - h : e === a ? u = 1 / 3 + f - v : i === a && (u = 2 / 3 + h - f), u < 0 && (u += 1), u > 1 && (u -= 1);
    }
    var c = [u * 360, l, s];
    return r[3] != null && c.push(r[3]), c;
  }
}
function Zc(r, t) {
  var e = Je(r);
  if (e) {
    for (var i = 0; i < 3; i++)
      e[i] = e[i] * (1 - t) | 0, e[i] > 255 ? e[i] = 255 : e[i] < 0 && (e[i] = 0);
    return Mi(e, e.length === 4 ? "rgba" : "rgb");
  }
}
function ll(r, t, e) {
  if (!(!(t && t.length) || !(r >= 0 && r <= 1))) {
    e = e || [];
    var i = r * (t.length - 1), n = Math.floor(i), a = Math.ceil(i), o = t[n], s = t[a], u = i - n;
    return e[0] = kr(So(o[0], s[0], u)), e[1] = kr(So(o[1], s[1], u)), e[2] = kr(So(o[2], s[2], u)), e[3] = Os(So(o[3], s[3], u)), e;
  }
}
function pn(r, t, e, i) {
  var n = Je(r);
  if (r)
    return n = vw(n), t != null && (n[0] = hw(et(t) ? t(n[0]) : t)), e != null && (n[1] = Ti(et(e) ? e(n[1]) : e)), i != null && (n[2] = Ti(et(i) ? i(n[2]) : i)), Mi(zf(n), "rgba");
}
function cw(r, t) {
  var e = Je(r);
  if (e && t != null)
    return e[3] = Os(t), Mi(e, "rgba");
}
function Mi(r, t) {
  if (!(!r || !r.length)) {
    var e = r[0] + "," + r[1] + "," + r[2];
    return (t === "rgba" || t === "hsva" || t === "hsla") && (e += "," + r[3]), t + "(" + e + ")";
  }
}
function ks(r, t) {
  var e = Je(r);
  return e ? (0.299 * e[0] + 0.587 * e[1] + 0.114 * e[2]) * e[3] / 255 + (1 - e[3]) * t : 0;
}
var $c = new xn(100);
function Ff(r) {
  if (F(r)) {
    var t = $c.get(r);
    return t || (t = Zc(r, -0.1), $c.put(r, t)), t;
  } else if (Kh(r)) {
    var e = O({}, r);
    return e.colorStops = Y(r.colorStops, function(i) {
      return {
        offset: i.offset,
        color: Zc(i.color, -0.1)
      };
    }), e;
  }
  return r;
}
var Bs = Math.round;
function Ea(r) {
  var t;
  if (!r || r === "transparent")
    r = "none";
  else if (typeof r == "string" && r.indexOf("rgba") > -1) {
    var e = Je(r);
    e && (r = "rgb(" + e[0] + "," + e[1] + "," + e[2] + ")", t = e[3]);
  }
  return {
    color: r,
    opacity: t ?? 1
  };
}
var qc = 1e-4;
function Lr(r) {
  return r < qc && r > -qc;
}
function wo(r) {
  return Bs(r * 1e3) / 1e3;
}
function Hf(r) {
  return Bs(r * 1e4) / 1e4;
}
function dw(r) {
  return "matrix(" + wo(r[0]) + "," + wo(r[1]) + "," + wo(r[2]) + "," + wo(r[3]) + "," + Hf(r[4]) + "," + Hf(r[5]) + ")";
}
var pw = {
  left: "start",
  right: "end",
  center: "middle",
  middle: "middle"
};
function gw(r, t, e) {
  return e === "top" ? r += t / 2 : e === "bottom" && (r -= t / 2), r;
}
function mw(r) {
  return r && (r.shadowBlur || r.shadowOffsetX || r.shadowOffsetY);
}
function yw(r) {
  var t = r.style, e = r.getGlobalScale();
  return [
    t.shadowColor,
    (t.shadowBlur || 0).toFixed(2),
    (t.shadowOffsetX || 0).toFixed(2),
    (t.shadowOffsetY || 0).toFixed(2),
    e[0],
    e[1]
  ].join(",");
}
function My(r) {
  return r && !!r.image;
}
function _w(r) {
  return r && !!r.svgElement;
}
function iv(r) {
  return My(r) || _w(r);
}
function Cy(r) {
  return r.type === "linear";
}
function Ay(r) {
  return r.type === "radial";
}
function Dy(r) {
  return r && (r.type === "linear" || r.type === "radial");
}
function _u(r) {
  return "url(#" + r + ")";
}
function Iy(r) {
  var t = r.getGlobalScale(), e = Math.max(t[0], t[1]);
  return Math.max(Math.ceil(Math.log(e) / Math.log(10)), 1);
}
function Ly(r) {
  var t = r.x || 0, e = r.y || 0, i = (r.rotation || 0) * us, n = W(r.scaleX, 1), a = W(r.scaleY, 1), o = r.skewX || 0, s = r.skewY || 0, u = [];
  return (t || e) && u.push("translate(" + t + "px," + e + "px)"), i && u.push("rotate(" + i + ")"), (n !== 1 || a !== 1) && u.push("scale(" + n + "," + a + ")"), (o || s) && u.push("skew(" + Bs(o * us) + "deg, " + Bs(s * us) + "deg)"), u.join(" ");
}
var Sw = (function() {
  return typeof Buffer < "u" && typeof Buffer.from == "function" ? function(r) {
    return Buffer.from(r).toString("base64");
  } : typeof btoa == "function" && typeof unescape == "function" && typeof encodeURIComponent == "function" ? function(r) {
    return btoa(unescape(encodeURIComponent(r)));
  } : function(r) {
    return null;
  };
})(), Gf = Array.prototype.slice;
function hr(r, t, e) {
  return (t - r) * e + r;
}
function fl(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = hr(t[a], e[a], i);
  return r;
}
function xw(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = hr(t[o][s], e[o][s], i);
  }
  return r;
}
function bo(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = t[a] + e[a] * i;
  return r;
}
function Kc(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = t[o][s] + e[o][s] * i;
  }
  return r;
}
function ww(r, t) {
  for (var e = r.length, i = t.length, n = e > i ? t : r, a = Math.min(e, i), o = n[a - 1] || { color: [0, 0, 0, 0], offset: 0 }, s = a; s < Math.max(e, i); s++)
    n.push({
      offset: o.offset,
      color: o.color.slice()
    });
}
function bw(r, t, e) {
  var i = r, n = t;
  if (!(!i.push || !n.push)) {
    var a = i.length, o = n.length;
    if (a !== o) {
      var s = a > o;
      if (s)
        i.length = o;
      else
        for (var u = a; u < o; u++)
          i.push(e === 1 ? n[u] : Gf.call(n[u]));
    }
    for (var l = i[0] && i[0].length, u = 0; u < i.length; u++)
      if (e === 1)
        isNaN(i[u]) && (i[u] = n[u]);
      else
        for (var f = 0; f < l; f++)
          isNaN(i[u][f]) && (i[u][f] = n[u][f]);
  }
}
function fs(r) {
  if (ne(r)) {
    var t = r.length;
    if (ne(r[0])) {
      for (var e = [], i = 0; i < t; i++)
        e.push(Gf.call(r[i]));
      return e;
    }
    return Gf.call(r);
  }
  return r;
}
function hs(r) {
  return r[0] = Math.floor(r[0]) || 0, r[1] = Math.floor(r[1]) || 0, r[2] = Math.floor(r[2]) || 0, r[3] = r[3] == null ? 1 : r[3], "rgba(" + r.join(",") + ")";
}
function Tw(r) {
  return ne(r && r[0]) ? 2 : 1;
}
var To = 0, vs = 1, Py = 2, va = 3, Uf = 4, Wf = 5, Qc = 6;
function Jc(r) {
  return r === Uf || r === Wf;
}
function Mo(r) {
  return r === vs || r === Py;
}
var Gn = [0, 0, 0, 0], Mw = (function() {
  function r(t) {
    this.keyframes = [], this.discrete = !1, this._invalid = !1, this._needsSort = !1, this._lastFr = 0, this._lastFrP = 0, this.propName = t;
  }
  return r.prototype.isFinished = function() {
    return this._finished;
  }, r.prototype.setFinished = function() {
    this._finished = !0, this._additiveTrack && this._additiveTrack.setFinished();
  }, r.prototype.needsAnimate = function() {
    return this.keyframes.length >= 1;
  }, r.prototype.getAdditiveTrack = function() {
    return this._additiveTrack;
  }, r.prototype.addKeyframe = function(t, e, i) {
    this._needsSort = !0;
    var n = this.keyframes, a = n.length, o = !1, s = Qc, u = e;
    if (ne(e)) {
      var l = Tw(e);
      s = l, (l === 1 && !wt(e[0]) || l === 2 && !wt(e[0][0])) && (o = !0);
    } else if (wt(e) && !Er(e))
      s = To;
    else if (F(e))
      if (!isNaN(+e))
        s = To;
      else {
        var f = Je(e);
        f && (u = f, s = va);
      }
    else if (Kh(e)) {
      var h = O({}, u);
      h.colorStops = Y(e.colorStops, function(c) {
        return {
          offset: c.offset,
          color: Je(c.color)
        };
      }), Cy(e) ? s = Uf : Ay(e) && (s = Wf), u = h;
    }
    a === 0 ? this.valType = s : (s !== this.valType || s === Qc) && (o = !0), this.discrete = this.discrete || o;
    var v = {
      time: t,
      value: u,
      rawValue: e,
      percent: 0
    };
    return i && (v.easing = i, v.easingFunc = et(i) ? i : xa[i] || rv(i)), n.push(v), v;
  }, r.prototype.prepare = function(t, e) {
    var i = this.keyframes;
    this._needsSort && i.sort(function(p, g) {
      return p.time - g.time;
    });
    for (var n = this.valType, a = i.length, o = i[a - 1], s = this.discrete, u = Mo(n), l = Jc(n), f = 0; f < a; f++) {
      var h = i[f], v = h.value, c = o.value;
      h.percent = h.time / t, s || (u && f !== a - 1 ? bw(v, c, n) : l && ww(v.colorStops, c.colorStops));
    }
    if (!s && n !== Wf && e && this.needsAnimate() && e.needsAnimate() && n === e.valType && !e._finished) {
      this._additiveTrack = e;
      for (var d = i[0].value, f = 0; f < a; f++)
        n === To ? i[f].additiveValue = i[f].value - d : n === va ? i[f].additiveValue = bo([], i[f].value, d, -1) : Mo(n) && (i[f].additiveValue = n === vs ? bo([], i[f].value, d, -1) : Kc([], i[f].value, d, -1));
    }
  }, r.prototype.step = function(t, e) {
    if (!this._finished) {
      this._additiveTrack && this._additiveTrack._finished && (this._additiveTrack = null);
      var i = this._additiveTrack != null, n = i ? "additiveValue" : "value", a = this.valType, o = this.keyframes, s = o.length, u = this.propName, l = a === va, f, h = this._lastFr, v = Math.min, c, d;
      if (s === 1)
        c = d = o[0];
      else {
        if (e < 0)
          f = 0;
        else if (e < this._lastFrP) {
          var p = v(h + 1, s - 1);
          for (f = p; f >= 0 && !(o[f].percent <= e); f--)
            ;
          f = v(f, s - 2);
        } else {
          for (f = h; f < s && !(o[f].percent > e); f++)
            ;
          f = v(f - 1, s - 2);
        }
        d = o[f + 1], c = o[f];
      }
      if (c && d) {
        this._lastFr = f, this._lastFrP = e;
        var g = d.percent - c.percent, m = g === 0 ? 1 : v((e - c.percent) / g, 1);
        d.easingFunc && (m = d.easingFunc(m));
        var y = i ? this._additiveValue : l ? Gn : t[u];
        if ((Mo(a) || l) && !y && (y = this._additiveValue = []), this.discrete)
          t[u] = m < 1 ? c.rawValue : d.rawValue;
        else if (Mo(a))
          a === vs ? fl(y, c[n], d[n], m) : xw(y, c[n], d[n], m);
        else if (Jc(a)) {
          var _ = c[n], S = d[n], x = a === Uf;
          t[u] = {
            type: x ? "linear" : "radial",
            x: hr(_.x, S.x, m),
            y: hr(_.y, S.y, m),
            colorStops: Y(_.colorStops, function(T, C) {
              var A = S.colorStops[C];
              return {
                offset: hr(T.offset, A.offset, m),
                color: hs(fl([], T.color, A.color, m))
              };
            }),
            global: S.global
          }, x ? (t[u].x2 = hr(_.x2, S.x2, m), t[u].y2 = hr(_.y2, S.y2, m)) : t[u].r = hr(_.r, S.r, m);
        } else if (l)
          fl(y, c[n], d[n], m), i || (t[u] = hs(y));
        else {
          var w = hr(c[n], d[n], m);
          i ? this._additiveValue = w : t[u] = w;
        }
        i && this._addToTarget(t);
      }
    }
  }, r.prototype._addToTarget = function(t) {
    var e = this.valType, i = this.propName, n = this._additiveValue;
    e === To ? t[i] = t[i] + n : e === va ? (Je(t[i], Gn), bo(Gn, Gn, n, 1), t[i] = hs(Gn)) : e === vs ? bo(t[i], t[i], n, 1) : e === Py && Kc(t[i], t[i], n, 1);
  }, r;
})(), nv = (function() {
  function r(t, e, i, n) {
    if (this._tracks = {}, this._trackKeys = [], this._maxTime = 0, this._started = 0, this._clip = null, this._target = t, this._loop = e, e && n) {
      uy("Can' use additive animation on looped animation.");
      return;
    }
    this._additiveAnimators = n, this._allowDiscrete = i;
  }
  return r.prototype.getMaxTime = function() {
    return this._maxTime;
  }, r.prototype.getDelay = function() {
    return this._delay;
  }, r.prototype.getLoop = function() {
    return this._loop;
  }, r.prototype.getTarget = function() {
    return this._target;
  }, r.prototype.changeTarget = function(t) {
    this._target = t;
  }, r.prototype.when = function(t, e, i) {
    return this.whenWithKeys(t, e, ot(e), i);
  }, r.prototype.whenWithKeys = function(t, e, i, n) {
    for (var a = this._tracks, o = 0; o < i.length; o++) {
      var s = i[o], u = a[s];
      if (!u) {
        u = a[s] = new Mw(s);
        var l = void 0, f = this._getAdditiveTrack(s);
        if (f) {
          var h = f.keyframes, v = h[h.length - 1];
          l = v && v.value, f.valType === va && l && (l = hs(l));
        } else
          l = this._target[s];
        if (l == null)
          continue;
        t > 0 && u.addKeyframe(0, fs(l), n), this._trackKeys.push(s);
      }
      u.addKeyframe(t, fs(e[s]), n);
    }
    return this._maxTime = Math.max(this._maxTime, t), this;
  }, r.prototype.pause = function() {
    this._clip.pause(), this._paused = !0;
  }, r.prototype.resume = function() {
    this._clip.resume(), this._paused = !1;
  }, r.prototype.isPaused = function() {
    return !!this._paused;
  }, r.prototype.duration = function(t) {
    return this._maxTime = t, this._force = !0, this;
  }, r.prototype._doneCallback = function() {
    this._setTracksFinished(), this._clip = null;
    var t = this._doneCbs;
    if (t)
      for (var e = t.length, i = 0; i < e; i++)
        t[i].call(this);
  }, r.prototype._abortedCallback = function() {
    this._setTracksFinished();
    var t = this.animation, e = this._abortedCbs;
    if (t && t.removeClip(this._clip), this._clip = null, e)
      for (var i = 0; i < e.length; i++)
        e[i].call(this);
  }, r.prototype._setTracksFinished = function() {
    for (var t = this._tracks, e = this._trackKeys, i = 0; i < e.length; i++)
      t[e[i]].setFinished();
  }, r.prototype._getAdditiveTrack = function(t) {
    var e, i = this._additiveAnimators;
    if (i)
      for (var n = 0; n < i.length; n++) {
        var a = i[n].getTrack(t);
        a && (e = a);
      }
    return e;
  }, r.prototype.start = function(t) {
    if (!(this._started > 0)) {
      this._started = 1;
      for (var e = this, i = [], n = this._maxTime || 0, a = 0; a < this._trackKeys.length; a++) {
        var o = this._trackKeys[a], s = this._tracks[o], u = this._getAdditiveTrack(o), l = s.keyframes, f = l.length;
        if (s.prepare(n, u), s.needsAnimate())
          if (!this._allowDiscrete && s.discrete) {
            var h = l[f - 1];
            h && (e._target[s.propName] = h.rawValue), s.setFinished();
          } else
            i.push(s);
      }
      if (i.length || this._force) {
        var v = new lw({
          life: n,
          loop: this._loop,
          delay: this._delay || 0,
          onframe: function(c) {
            e._started = 2;
            var d = e._additiveAnimators;
            if (d) {
              for (var p = !1, g = 0; g < d.length; g++)
                if (d[g]._clip) {
                  p = !0;
                  break;
                }
              p || (e._additiveAnimators = null);
            }
            for (var g = 0; g < i.length; g++)
              i[g].step(e._target, c);
            var m = e._onframeCbs;
            if (m)
              for (var g = 0; g < m.length; g++)
                m[g](e._target, c);
          },
          ondestroy: function() {
            e._doneCallback();
          }
        });
        this._clip = v, this.animation && this.animation.addClip(v), t && v.setEasing(t);
      } else
        this._doneCallback();
      return this;
    }
  }, r.prototype.stop = function(t) {
    if (this._clip) {
      var e = this._clip;
      t && e.onframe(1), this._abortedCallback();
    }
  }, r.prototype.delay = function(t) {
    return this._delay = t, this;
  }, r.prototype.during = function(t) {
    return t && (this._onframeCbs || (this._onframeCbs = []), this._onframeCbs.push(t)), this;
  }, r.prototype.done = function(t) {
    return t && (this._doneCbs || (this._doneCbs = []), this._doneCbs.push(t)), this;
  }, r.prototype.aborted = function(t) {
    return t && (this._abortedCbs || (this._abortedCbs = []), this._abortedCbs.push(t)), this;
  }, r.prototype.getClip = function() {
    return this._clip;
  }, r.prototype.getTrack = function(t) {
    return this._tracks[t];
  }, r.prototype.getTracks = function() {
    var t = this;
    return Y(this._trackKeys, function(e) {
      return t._tracks[e];
    });
  }, r.prototype.stopTracks = function(t, e) {
    if (!t.length || !this._clip)
      return !0;
    for (var i = this._tracks, n = this._trackKeys, a = 0; a < t.length; a++) {
      var o = i[t[a]];
      o && !o.isFinished() && (e ? o.step(this._target, 1) : this._started === 1 && o.step(this._target, 0), o.setFinished());
    }
    for (var s = !0, a = 0; a < n.length; a++)
      if (!i[n[a]].isFinished()) {
        s = !1;
        break;
      }
    return s && this._abortedCallback(), s;
  }, r.prototype.saveTo = function(t, e, i) {
    if (t) {
      e = e || this._trackKeys;
      for (var n = 0; n < e.length; n++) {
        var a = e[n], o = this._tracks[a];
        if (!(!o || o.isFinished())) {
          var s = o.keyframes, u = s[i ? 0 : s.length - 1];
          u && (t[a] = fs(u.rawValue));
        }
      }
    }
  }, r.prototype.__changeFinalValue = function(t, e) {
    e = e || ot(t);
    for (var i = 0; i < e.length; i++) {
      var n = e[i], a = this._tracks[n];
      if (a) {
        var o = a.keyframes;
        if (o.length > 1) {
          var s = o.pop();
          a.addKeyframe(s.time, t[n]), a.prepare(this._maxTime, a.getAdditiveTrack());
        }
      }
    }
  }, r;
})();
function un() {
  return (/* @__PURE__ */ new Date()).getTime();
}
var Cw = (function(r) {
  V(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i._running = !1, i._time = 0, i._pausedTime = 0, i._pauseStart = 0, i._paused = !1, e = e || {}, i.stage = e.stage || {}, i;
  }
  return t.prototype.addClip = function(e) {
    e.animation && this.removeClip(e), this._head ? (this._tail.next = e, e.prev = this._tail, e.next = null, this._tail = e) : this._head = this._tail = e, e.animation = this;
  }, t.prototype.addAnimator = function(e) {
    e.animation = this;
    var i = e.getClip();
    i && this.addClip(i);
  }, t.prototype.removeClip = function(e) {
    if (e.animation) {
      var i = e.prev, n = e.next;
      i ? i.next = n : this._head = n, n ? n.prev = i : this._tail = i, e.next = e.prev = e.animation = null;
    }
  }, t.prototype.removeAnimator = function(e) {
    var i = e.getClip();
    i && this.removeClip(i), e.animation = null;
  }, t.prototype.update = function(e) {
    for (var i = un() - this._pausedTime, n = i - this._time, a = this._head; a; ) {
      var o = a.next, s = a.step(i, n);
      s && (a.ondestroy(), this.removeClip(a)), a = o;
    }
    this._time = i, e || (this.trigger("frame", n), this.stage.update && this.stage.update());
  }, t.prototype._startLoop = function() {
    var e = this;
    this._running = !0;
    function i() {
      e._running && (Nf(i), !e._paused && e.update());
    }
    Nf(i);
  }, t.prototype.start = function() {
    this._running || (this._time = un(), this._pausedTime = 0, this._startLoop());
  }, t.prototype.stop = function() {
    this._running = !1;
  }, t.prototype.pause = function() {
    this._paused || (this._pauseStart = un(), this._paused = !0);
  }, t.prototype.resume = function() {
    this._paused && (this._pausedTime += un() - this._pauseStart, this._paused = !1);
  }, t.prototype.clear = function() {
    for (var e = this._head; e; ) {
      var i = e.next;
      e.prev = e.next = e.animation = null, e = i;
    }
    this._head = this._tail = null;
  }, t.prototype.isFinished = function() {
    return this._head == null;
  }, t.prototype.animate = function(e, i) {
    i = i || {}, this.start();
    var n = new nv(e, i.loop);
    return this.addAnimator(n), n;
  }, t;
})(ar), Aw = 300, hl = rt.domSupported, vl = (function() {
  var r = [
    "click",
    "dblclick",
    "mousewheel",
    "wheel",
    "mouseout",
    "mouseup",
    "mousedown",
    "mousemove",
    "contextmenu"
  ], t = [
    "touchstart",
    "touchend",
    "touchmove"
  ], e = {
    pointerdown: 1,
    pointerup: 1,
    pointermove: 1,
    pointerout: 1
  }, i = Y(r, function(n) {
    var a = n.replace("mouse", "pointer");
    return e.hasOwnProperty(a) ? a : n;
  });
  return {
    mouse: r,
    touch: t,
    pointer: i
  };
})(), jc = {
  mouse: ["mousemove", "mouseup"],
  pointer: ["pointermove", "pointerup"]
}, td = !1;
function Yf(r) {
  var t = r.pointerType;
  return t === "pen" || t === "touch";
}
function Dw(r) {
  r.touching = !0, r.touchTimer != null && (clearTimeout(r.touchTimer), r.touchTimer = null), r.touchTimer = setTimeout(function() {
    r.touching = !1, r.touchTimer = null;
  }, 700);
}
function cl(r) {
  r && (r.zrByTouch = !0);
}
function Iw(r, t) {
  return de(r.dom, new Lw(r, t), !0);
}
function Ry(r, t) {
  for (var e = t, i = !1; e && e.nodeType !== 9 && !(i = e.domBelongToZr || e !== t && e === r.painterRoot); )
    e = e.parentNode;
  return i;
}
var Lw = /* @__PURE__ */ (function() {
  function r(t, e) {
    this.stopPropagation = Pt, this.stopImmediatePropagation = Pt, this.preventDefault = Pt, this.type = e.type, this.target = this.currentTarget = t.dom, this.pointerType = e.pointerType, this.clientX = e.clientX, this.clientY = e.clientY;
  }
  return r;
})(), Ie = {
  mousedown: function(r) {
    r = de(this.dom, r), this.__mayPointerCapture = [r.zrX, r.zrY], this.trigger("mousedown", r);
  },
  mousemove: function(r) {
    r = de(this.dom, r);
    var t = this.__mayPointerCapture;
    t && (r.zrX !== t[0] || r.zrY !== t[1]) && this.__togglePointerCapture(!0), this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    r = de(this.dom, r), this.__togglePointerCapture(!1), this.trigger("mouseup", r);
  },
  mouseout: function(r) {
    r = de(this.dom, r);
    var t = r.toElement || r.relatedTarget;
    Ry(this, t) || (this.__pointerCapturing && (r.zrEventControl = "no_globalout"), this.trigger("mouseout", r));
  },
  wheel: function(r) {
    td = !0, r = de(this.dom, r), this.trigger("mousewheel", r);
  },
  mousewheel: function(r) {
    td || (r = de(this.dom, r), this.trigger("mousewheel", r));
  },
  touchstart: function(r) {
    r = de(this.dom, r), cl(r), this.__lastTouchMoment = /* @__PURE__ */ new Date(), this.handler.processGesture(r, "start"), Ie.mousemove.call(this, r), Ie.mousedown.call(this, r);
  },
  touchmove: function(r) {
    r = de(this.dom, r), cl(r), this.handler.processGesture(r, "change"), Ie.mousemove.call(this, r);
  },
  touchend: function(r) {
    r = de(this.dom, r), cl(r), this.handler.processGesture(r, "end"), Ie.mouseup.call(this, r), +/* @__PURE__ */ new Date() - +this.__lastTouchMoment < Aw && Ie.click.call(this, r);
  },
  pointerdown: function(r) {
    Ie.mousedown.call(this, r);
  },
  pointermove: function(r) {
    Yf(r) || Ie.mousemove.call(this, r);
  },
  pointerup: function(r) {
    Ie.mouseup.call(this, r);
  },
  pointerout: function(r) {
    Yf(r) || Ie.mouseout.call(this, r);
  }
};
b(["click", "dblclick", "contextmenu"], function(r) {
  Ie[r] = function(t) {
    t = de(this.dom, t), this.trigger(r, t);
  };
});
var Xf = {
  pointermove: function(r) {
    Yf(r) || Xf.mousemove.call(this, r);
  },
  pointerup: function(r) {
    Xf.mouseup.call(this, r);
  },
  mousemove: function(r) {
    this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    var t = this.__pointerCapturing;
    this.__togglePointerCapture(!1), this.trigger("mouseup", r), t && (r.zrEventControl = "only_globalout", this.trigger("mouseout", r));
  }
};
function Pw(r, t) {
  var e = t.domHandlers;
  rt.pointerEventsSupported ? b(vl.pointer, function(i) {
    cs(t, i, function(n) {
      e[i].call(r, n);
    });
  }) : (rt.touchEventsSupported && b(vl.touch, function(i) {
    cs(t, i, function(n) {
      e[i].call(r, n), Dw(t);
    });
  }), b(vl.mouse, function(i) {
    cs(t, i, function(n) {
      n = jh(n), t.touching || e[i].call(r, n);
    });
  }));
}
function Rw(r, t) {
  rt.pointerEventsSupported ? b(jc.pointer, e) : rt.touchEventsSupported || b(jc.mouse, e);
  function e(i) {
    function n(a) {
      a = jh(a), Ry(r, a.target) || (a = Iw(r, a), t.domHandlers[i].call(r, a));
    }
    cs(t, i, n, { capture: !0 });
  }
}
function cs(r, t, e, i) {
  r.mounted[t] = e, r.listenerOpts[t] = i, zx(r.domTarget, t, e, i);
}
function dl(r) {
  var t = r.mounted;
  for (var e in t)
    t.hasOwnProperty(e) && Fx(r.domTarget, e, t[e], r.listenerOpts[e]);
  r.mounted = {};
}
var ed = /* @__PURE__ */ (function() {
  function r(t, e) {
    this.mounted = {}, this.listenerOpts = {}, this.touching = !1, this.domTarget = t, this.domHandlers = e;
  }
  return r;
})(), Ew = (function(r) {
  V(t, r);
  function t(e, i) {
    var n = r.call(this) || this;
    return n.__pointerCapturing = !1, n.dom = e, n.painterRoot = i, n._localHandlerScope = new ed(e, Ie), hl && (n._globalHandlerScope = new ed(document, Xf)), Pw(n, n._localHandlerScope), n;
  }
  return t.prototype.dispose = function() {
    dl(this._localHandlerScope), hl && dl(this._globalHandlerScope);
  }, t.prototype.setCursor = function(e) {
    this.dom.style && (this.dom.style.cursor = e || "default");
  }, t.prototype.__togglePointerCapture = function(e) {
    if (this.__mayPointerCapture = null, hl && +this.__pointerCapturing ^ +e) {
      this.__pointerCapturing = e;
      var i = this._globalHandlerScope;
      e ? Rw(this, i) : dl(i);
    }
  }, t;
})(ar), Ey = 1;
rt.hasGlobalWindow && (Ey = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1));
var rd = Ey, Zf = 0.4, $f = "#333", qf = "#ccc", Ow = "#eee", id = io, nd = 5e-5;
function $r(r) {
  return r > nd || r < -nd;
}
var qr = [], Fi = [], pl = Qe(), gl = Math.abs, ao = (function() {
  function r() {
  }
  return r.prototype.getLocalTransform = function(t) {
    return kw(this, t);
  }, r.prototype.setPosition = function(t) {
    this.x = t[0], this.y = t[1];
  }, r.prototype.setScale = function(t) {
    this.scaleX = t[0], this.scaleY = t[1];
  }, r.prototype.setSkew = function(t) {
    this.skewX = t[0], this.skewY = t[1];
  }, r.prototype.setOrigin = function(t) {
    this.originX = t[0], this.originY = t[1];
  }, r.prototype.needLocalTransform = function() {
    return $r(this.rotation) || $r(this.x) || $r(this.y) || $r(this.scaleX - 1) || $r(this.scaleY - 1) || $r(this.skewX) || $r(this.skewY);
  }, r.prototype.updateTransform = function() {
    var t = this.parent && this.parent.transform, e = this.needLocalTransform(), i = this.transform;
    if (!(e || t)) {
      i && (id(i), this.invTransform = null);
      return;
    }
    i = i || Qe(), e ? this.getLocalTransform(i) : id(i), t && (e ? _a(i, t, i) : tv(i, t)), this.transform = i, this._resolveGlobalScaleRatio(i), this.invTransform = this.invTransform || Qe(), no(this.invTransform, i);
  }, r.prototype._resolveGlobalScaleRatio = function(t) {
    var e = this.globalScaleRatio;
    if (e != null && e !== 1) {
      this.getGlobalScale(qr);
      var i = qr[0] < 0 ? -1 : 1, n = qr[1] < 0 ? -1 : 1, a = ((qr[0] - i) * e + i) / qr[0] || 0, o = ((qr[1] - n) * e + n) / qr[1] || 0;
      t[0] *= a, t[1] *= a, t[2] *= o, t[3] *= o;
    }
  }, r.prototype.getComputedTransform = function() {
    for (var t = this, e = []; t; )
      e.push(t), t = t.parent;
    for (; t = e.pop(); )
      t.updateTransform();
    return this.transform;
  }, r.prototype.setLocalTransform = function(t) {
    if (t) {
      var e = t[0] * t[0] + t[1] * t[1], i = t[2] * t[2] + t[3] * t[3], n = Math.atan2(t[1], t[0]), a = Math.PI / 2 + n - Math.atan2(t[3], t[2]);
      i = Math.sqrt(i) * Math.cos(a), e = Math.sqrt(e), this.skewX = a, this.skewY = 0, this.rotation = -n, this.x = +t[4], this.y = +t[5], this.scaleX = e, this.scaleY = i, this.originX = 0, this.originY = 0;
    }
  }, r.prototype.decomposeTransform = function() {
    if (this.transform) {
      var t = this.parent, e = this.transform;
      t && t.transform && (t.invTransform = t.invTransform || Qe(), _a(Fi, t.invTransform, e), e = Fi);
      var i = this.originX, n = this.originY;
      (i || n) && (pl[4] = i, pl[5] = n, _a(Fi, e, pl), Fi[4] -= i, Fi[5] -= n, e = Fi), this.setLocalTransform(e);
    }
  }, r.prototype.getGlobalScale = function(t) {
    var e = this.transform;
    return t = t || [], e ? (t[0] = Math.sqrt(e[0] * e[0] + e[1] * e[1]), t[1] = Math.sqrt(e[2] * e[2] + e[3] * e[3]), e[0] < 0 && (t[0] = -t[0]), e[3] < 0 && (t[1] = -t[1]), t) : (t[0] = 1, t[1] = 1, t);
  }, r.prototype.transformCoordToLocal = function(t, e) {
    var i = [t, e], n = this.invTransform;
    return n && be(i, i, n), i;
  }, r.prototype.transformCoordToGlobal = function(t, e) {
    var i = [t, e], n = this.transform;
    return n && be(i, i, n), i;
  }, r.prototype.getLineScale = function() {
    var t = this.transform;
    return t && gl(t[0] - 1) > 1e-10 && gl(t[3] - 1) > 1e-10 ? Math.sqrt(gl(t[0] * t[3] - t[2] * t[1])) : 1;
  }, r.prototype.copyTransform = function(t) {
    Oa(this, t);
  }, r.getLocalTransform = function(t, e) {
    e = e || [];
    var i = t.originX || 0, n = t.originY || 0, a = t.scaleX, o = t.scaleY, s = t.anchorX, u = t.anchorY, l = t.rotation || 0, f = t.x, h = t.y, v = t.skewX ? Math.tan(t.skewX) : 0, c = t.skewY ? Math.tan(-t.skewY) : 0;
    if (i || n || s || u) {
      var d = i + s, p = n + u;
      e[4] = -d * a - v * p * o, e[5] = -p * o - c * d * a;
    } else
      e[4] = e[5] = 0;
    return e[0] = a, e[3] = o, e[1] = c * a, e[2] = v * o, l && ev(e, e, l), e[4] += i + f, e[5] += n + h, e;
  }, r.initDefaultProps = (function() {
    var t = r.prototype;
    t.scaleX = t.scaleY = t.globalScaleRatio = 1, t.x = t.y = t.originX = t.originY = t.skewX = t.skewY = t.rotation = t.anchorX = t.anchorY = 0;
  })(), r;
})(), kw = ao.getLocalTransform, Su = [
  "x",
  "y",
  "originX",
  "originY",
  "anchorX",
  "anchorY",
  "rotation",
  "scaleX",
  "scaleY",
  "skewX",
  "skewY"
];
function Oa(r, t) {
  return cx(r, t, Su);
}
function je(r) {
  Co || (Co = new xn(100)), r = r || pr;
  var t = Co.get(r);
  return t || (t = {
    font: r,
    strWidthCache: new xn(500),
    asciiWidthMap: null,
    asciiWidthMapTried: !1,
    stWideCharWidth: we.measureText("国", r).width,
    asciiCharWidth: we.measureText("a", r).width
  }, Co.put(r, t)), t;
}
var Co;
function Bw(r) {
  if (!(ml >= ad)) {
    r = r || pr;
    for (var t = [], e = +/* @__PURE__ */ new Date(), i = 0; i <= 127; i++)
      t[i] = we.measureText(String.fromCharCode(i), r).width;
    var n = +/* @__PURE__ */ new Date() - e;
    return n > 16 ? ml = ad : n > 2 && ml++, t;
  }
}
var ml = 0, ad = 5;
function Oy(r, t) {
  return r.asciiWidthMapTried || (r.asciiWidthMap = Bw(r.font), r.asciiWidthMapTried = !0), 0 <= t && t <= 127 ? r.asciiWidthMap != null ? r.asciiWidthMap[t] : r.asciiCharWidth : r.stWideCharWidth;
}
function tr(r, t) {
  var e = r.strWidthCache, i = e.get(t);
  return i == null && (i = we.measureText(t, r.font).width, e.put(t, i)), i;
}
function od(r, t, e, i) {
  var n = tr(je(t), r), a = oo(t), o = wn(0, n, e), s = Ci(0, a, i), u = new it(o, s, n, a);
  return u;
}
function ky(r, t, e, i) {
  var n = ((r || "") + "").split(`
`), a = n.length;
  if (a === 1)
    return od(n[0], t, e, i);
  for (var o = new it(0, 0, 0, 0), s = 0; s < n.length; s++) {
    var u = od(n[s], t, e, i);
    s === 0 ? o.copy(u) : o.union(u);
  }
  return o;
}
function wn(r, t, e, i) {
  return e === "right" ? i ? r += t : r -= t : e === "center" && (i ? r += t / 2 : r -= t / 2), r;
}
function Ci(r, t, e, i) {
  return e === "middle" ? i ? r += t / 2 : r -= t / 2 : e === "bottom" && (i ? r += t : r -= t), r;
}
function oo(r) {
  return je(r).stWideCharWidth;
}
function mr(r, t) {
  return typeof r == "string" ? r.lastIndexOf("%") >= 0 ? parseFloat(r) / 100 * t : parseFloat(r) : r;
}
function Ns(r, t, e) {
  var i = t.position || "inside", n = t.distance != null ? t.distance : 5, a = e.height, o = e.width, s = a / 2, u = e.x, l = e.y, f = "left", h = "top";
  if (i instanceof Array)
    u += mr(i[0], e.width), l += mr(i[1], e.height), f = null, h = null;
  else
    switch (i) {
      case "left":
        u -= n, l += s, f = "right", h = "middle";
        break;
      case "right":
        u += n + o, l += s, h = "middle";
        break;
      case "top":
        u += o / 2, l -= n, f = "center", h = "bottom";
        break;
      case "bottom":
        u += o / 2, l += a + n, f = "center";
        break;
      case "inside":
        u += o / 2, l += s, f = "center", h = "middle";
        break;
      case "insideLeft":
        u += n, l += s, h = "middle";
        break;
      case "insideRight":
        u += o - n, l += s, f = "right", h = "middle";
        break;
      case "insideTop":
        u += o / 2, l += n, f = "center";
        break;
      case "insideBottom":
        u += o / 2, l += a - n, f = "center", h = "bottom";
        break;
      case "insideTopLeft":
        u += n, l += n;
        break;
      case "insideTopRight":
        u += o - n, l += n, f = "right";
        break;
      case "insideBottomLeft":
        u += n, l += a - n, h = "bottom";
        break;
      case "insideBottomRight":
        u += o - n, l += a - n, f = "right", h = "bottom";
        break;
    }
  return r = r || {}, r.x = u, r.y = l, r.align = f, r.verticalAlign = h, r;
}
var yl = "__zr_normal__", _l = Su.concat(["ignore"]), Nw = Dn(Su, function(r, t) {
  return r[t] = !0, r;
}, { ignore: !1 }), Hi = {}, Vw = new it(0, 0, 0, 0), Ao = [], ds = 0, xu = 1, wu = (function() {
  function r(t) {
    this.id = sy(), this.animators = [], this.currentStates = [], this.states = {}, this._init(t);
  }
  return r.prototype._init = function(t) {
    this.attr(t);
  }, r.prototype.drift = function(t, e, i) {
    switch (this.draggable) {
      case "horizontal":
        e = 0;
        break;
      case "vertical":
        t = 0;
        break;
    }
    var n = this.transform;
    n || (n = this.transform = [1, 0, 0, 1, 0, 0]), n[4] += t, n[5] += e, this.decomposeTransform(), this.markRedraw();
  }, r.prototype.beforeUpdate = function() {
  }, r.prototype.afterUpdate = function() {
  }, r.prototype.update = function() {
    this.updateTransform(), this.__dirty && this.updateInnerText();
  }, r.prototype.updateInnerText = function(t) {
    var e = this._textContent;
    if (e && (!e.ignore || t)) {
      this.textConfig || (this.textConfig = {});
      var i = this.textConfig, n = i.local, a = e.innerTransformable, o = void 0, s = void 0, u = !1;
      a.parent = n ? this : null;
      var l = !1;
      a.copyTransform(e);
      var f = i.position != null, h = i.autoOverflowArea, v = void 0;
      if ((h || f) && (v = Vw, i.layoutRect ? v.copy(i.layoutRect) : v.copy(this.getBoundingRect()), n || v.applyTransform(this.transform)), f) {
        this.calculateTextPosition ? this.calculateTextPosition(Hi, i, v) : Ns(Hi, i, v), a.x = Hi.x, a.y = Hi.y, o = Hi.align, s = Hi.verticalAlign;
        var c = i.origin;
        if (c && i.rotation != null) {
          var d = void 0, p = void 0;
          c === "center" ? (d = v.width * 0.5, p = v.height * 0.5) : (d = mr(c[0], v.width), p = mr(c[1], v.height)), l = !0, a.originX = -a.x + d + (n ? 0 : v.x), a.originY = -a.y + p + (n ? 0 : v.y);
        }
      }
      i.rotation != null && (a.rotation = i.rotation);
      var g = i.offset;
      g && (a.x += g[0], a.y += g[1], l || (a.originX = -g[0], a.originY = -g[1]));
      var m = this._innerTextDefaultStyle || (this._innerTextDefaultStyle = {});
      if (h) {
        var y = m.overflowRect = m.overflowRect || new it(0, 0, 0, 0);
        a.getLocalTransform(Ao), no(Ao, Ao), it.copy(y, v), y.applyTransform(Ao);
      } else
        m.overflowRect = null;
      var _ = i.inside == null ? typeof i.position == "string" && i.position.indexOf("inside") >= 0 : i.inside, S = void 0, x = void 0, w = void 0;
      _ && this.canBeInsideText() ? (S = i.insideFill, x = i.insideStroke, (S == null || S === "auto") && (S = this.getInsideTextFill()), (x == null || x === "auto") && (x = this.getInsideTextStroke(S), w = !0)) : (S = i.outsideFill, x = i.outsideStroke, (S == null || S === "auto") && (S = this.getOutsideFill()), (x == null || x === "auto") && (x = this.getOutsideStroke(S), w = !0)), S = S || "#000", (S !== m.fill || x !== m.stroke || w !== m.autoStroke || o !== m.align || s !== m.verticalAlign) && (u = !0, m.fill = S, m.stroke = x, m.autoStroke = w, m.align = o, m.verticalAlign = s, e.setDefaultTextStyle(m)), e.__dirty |= Le, u && e.dirtyStyle(!0);
    }
  }, r.prototype.canBeInsideText = function() {
    return !0;
  }, r.prototype.getInsideTextFill = function() {
    return "#fff";
  }, r.prototype.getInsideTextStroke = function(t) {
    return "#000";
  }, r.prototype.getOutsideFill = function() {
    return this.__zr && this.__zr.isDarkMode() ? qf : $f;
  }, r.prototype.getOutsideStroke = function(t) {
    var e = this.__zr && this.__zr.getBackgroundColor(), i = typeof e == "string" && Je(e);
    i || (i = [255, 255, 255, 1]);
    for (var n = i[3], a = this.__zr.isDarkMode(), o = 0; o < 3; o++)
      i[o] = i[o] * n + (a ? 0 : 255) * (1 - n);
    return i[3] = 1, Mi(i, "rgba");
  }, r.prototype.traverse = function(t, e) {
  }, r.prototype.attrKV = function(t, e) {
    t === "textConfig" ? this.setTextConfig(e) : t === "textContent" ? this.setTextContent(e) : t === "clipPath" ? this.setClipPath(e) : t === "extra" ? (this.extra = this.extra || {}, O(this.extra, e)) : this[t] = e;
  }, r.prototype.hide = function() {
    this.ignore = !0, this.markRedraw();
  }, r.prototype.show = function() {
    this.ignore = !1, this.markRedraw();
  }, r.prototype.attr = function(t, e) {
    if (typeof t == "string")
      this.attrKV(t, e);
    else if ($(t))
      for (var i = t, n = ot(i), a = 0; a < n.length; a++) {
        var o = n[a];
        this.attrKV(o, t[o]);
      }
    return this.markRedraw(), this;
  }, r.prototype.saveCurrentToNormalState = function(t) {
    this._innerSaveToNormal(t);
    for (var e = this._normalState, i = 0; i < this.animators.length; i++) {
      var n = this.animators[i], a = n.__fromStateTransition;
      if (!(n.getLoop() || a && a !== yl)) {
        var o = n.targetName, s = o ? e[o] : e;
        n.saveTo(s);
      }
    }
  }, r.prototype._innerSaveToNormal = function(t) {
    var e = this._normalState;
    e || (e = this._normalState = {}), t.textConfig && !e.textConfig && (e.textConfig = this.textConfig), this._savePrimaryToNormal(t, e, _l);
  }, r.prototype._savePrimaryToNormal = function(t, e, i) {
    for (var n = 0; n < i.length; n++) {
      var a = i[n];
      t[a] != null && !(a in e) && (e[a] = this[a]);
    }
  }, r.prototype.hasState = function() {
    return this.currentStates.length > 0;
  }, r.prototype.getState = function(t) {
    return this.states[t];
  }, r.prototype.ensureState = function(t) {
    var e = this.states;
    return e[t] || (e[t] = {}), e[t];
  }, r.prototype.clearStates = function(t) {
    this.useState(yl, !1, t);
  }, r.prototype.useState = function(t, e, i, n) {
    var a = t === yl, o = this.hasState();
    if (!(!o && a)) {
      var s = this.currentStates, u = this.stateTransition;
      if (!(st(s, t) >= 0 && (e || s.length === 1))) {
        var l;
        if (this.stateProxy && !a && (l = this.stateProxy(t)), l || (l = this.states && this.states[t]), !l && !a) {
          uy("State " + t + " not exists.");
          return;
        }
        a || this.saveCurrentToNormalState(l);
        var f = this._textContent, h = sd(this, f, l, n);
        h && !this.__inHover && (this.__inHover = h), this._applyStateObj(t, l, this._normalState, e, ld(this, i, u), u);
        var v = this._textGuide;
        return f && f.useState(t, e, i, !!h), v && v.useState(t, e, i, !!h), a ? (this.currentStates = [], this._normalState = {}) : e ? this.currentStates.push(t) : this.currentStates = [t], this._updateAnimationTargets(), this.markRedraw(), !h && this.__inHover && (this.__inHover = ds, this.__dirty &= ~Le), l;
      }
    }
  }, r.prototype.useStates = function(t, e, i) {
    if (!t.length)
      this.clearStates();
    else {
      var n = [], a = this.currentStates, o = t.length, s = o === a.length;
      if (s) {
        for (var u = 0; u < o; u++)
          if (t[u] !== a[u]) {
            s = !1;
            break;
          }
      }
      if (s)
        return;
      for (var u = 0; u < o; u++) {
        var l = t[u], f = void 0;
        this.stateProxy && (f = this.stateProxy(l, t)), f || (f = this.states[l]), f && n.push(f);
      }
      var h = n[o - 1], v = this._textContent, c = sd(this, v, h, i);
      c && !this.__inHover && (this.__inHover = c);
      var d = this._mergeStates(n), p = this.stateTransition;
      this.saveCurrentToNormalState(d), this._applyStateObj(t.join(","), d, this._normalState, !1, ld(this, e, p), p);
      var g = this._textGuide;
      v && v.useStates(t, e, !!c), g && g.useStates(t, e, !!c), this._updateAnimationTargets(), this.currentStates = t.slice(), this.markRedraw(), !c && this.__inHover && (this.__inHover = ds, this.__dirty &= ~Le);
    }
  }, r.prototype.isSilent = function() {
    for (var t = this; t; ) {
      if (t.silent)
        return !0;
      var e = t.__hostTarget;
      t = e ? t.ignoreHostSilent ? null : e : t.parent;
    }
    return !1;
  }, r.prototype._updateAnimationTargets = function() {
    for (var t = 0; t < this.animators.length; t++) {
      var e = this.animators[t];
      e.targetName && e.changeTarget(this[e.targetName]);
    }
  }, r.prototype.removeState = function(t) {
    var e = st(this.currentStates, t);
    if (e >= 0) {
      var i = this.currentStates.slice();
      i.splice(e, 1), this.useStates(i);
    }
  }, r.prototype.replaceState = function(t, e, i) {
    var n = this.currentStates.slice(), a = st(n, t), o = st(n, e) >= 0;
    a >= 0 ? o ? n.splice(a, 1) : n[a] = e : i && !o && n.push(e), this.useStates(n);
  }, r.prototype.toggleState = function(t, e) {
    e ? this.useState(t, !0) : this.removeState(t);
  }, r.prototype._mergeStates = function(t) {
    for (var e = {}, i, n = 0; n < t.length; n++) {
      var a = t[n];
      O(e, a), a.textConfig && (i = i || {}, O(i, a.textConfig));
    }
    return i && (e.textConfig = i), e;
  }, r.prototype._applyStateObj = function(t, e, i, n, a, o) {
    if (this.__inHover !== xu) {
      var s = !(e && n);
      e && e.textConfig ? (this.textConfig = O({}, n ? this.textConfig : i.textConfig), O(this.textConfig, e.textConfig)) : s && i.textConfig && (this.textConfig = i.textConfig);
      for (var u = {}, l = !1, f = 0; f < _l.length; f++) {
        var h = _l[f], v = a && Nw[h];
        e && e[h] != null ? v ? (l = !0, u[h] = e[h]) : this[h] = e[h] : s && i[h] != null && (v ? (l = !0, u[h] = i[h]) : this[h] = i[h]);
      }
      if (!a)
        for (var f = 0; f < this.animators.length; f++) {
          var c = this.animators[f], d = c.targetName;
          c.getLoop() || c.__changeFinalValue(d ? (e || i)[d] : e || i);
        }
      l && this._transitionState(t, u, o);
    }
  }, r.prototype._attachComponent = function(t) {
    if (!(t.__zr && !t.__hostTarget) && t !== this) {
      var e = this.__zr;
      e && t.addSelfToZr(e), t.__zr = e, t.__hostTarget = this;
    }
  }, r.prototype._detachComponent = function(t) {
    t.__zr && t.removeSelfFromZr(t.__zr), t.__zr = null, t.__hostTarget = null;
  }, r.prototype.getClipPath = function() {
    return this._clipPath;
  }, r.prototype.setClipPath = function(t) {
    this._clipPath && this._clipPath !== t && this.removeClipPath(), this._attachComponent(t), this._clipPath = t, this.markRedraw();
  }, r.prototype.removeClipPath = function() {
    var t = this._clipPath;
    t && (this._detachComponent(t), this._clipPath = null, this.markRedraw());
  }, r.prototype.getTextContent = function() {
    return this._textContent;
  }, r.prototype.setTextContent = function(t) {
    var e = this._textContent;
    e !== t && (e && e !== t && this.removeTextContent(), t.innerTransformable = new ao(), this._attachComponent(t), this._textContent = t, this.markRedraw());
  }, r.prototype.setTextConfig = function(t) {
    this.textConfig || (this.textConfig = {}), O(this.textConfig, t), this.markRedraw();
  }, r.prototype.removeTextConfig = function() {
    this.textConfig = null, this.markRedraw();
  }, r.prototype.removeTextContent = function() {
    var t = this._textContent;
    t && (t.innerTransformable = null, this._detachComponent(t), this._textContent = null, this._innerTextDefaultStyle = null, this.markRedraw());
  }, r.prototype.getTextGuideLine = function() {
    return this._textGuide;
  }, r.prototype.setTextGuideLine = function(t) {
    this._textGuide && this._textGuide !== t && this.removeTextGuideLine(), this._attachComponent(t), this._textGuide = t, this.markRedraw();
  }, r.prototype.removeTextGuideLine = function() {
    var t = this._textGuide;
    t && (this._detachComponent(t), this._textGuide = null, this.markRedraw());
  }, r.prototype.markRedraw = function() {
    this.__dirty |= Le;
    var t = this.__zr;
    t && (this.__inHover ? t.refreshHover() : t.refresh()), this.__hostTarget && this.__hostTarget.markRedraw();
  }, r.prototype.dirty = function() {
    this.markRedraw();
  }, r.prototype.addSelfToZr = function(t) {
    if (this.__zr !== t) {
      this.__zr = t;
      var e = this.animators;
      if (e)
        for (var i = 0; i < e.length; i++)
          t.animation.addAnimator(e[i]);
      this._clipPath && this._clipPath.addSelfToZr(t), this._textContent && this._textContent.addSelfToZr(t), this._textGuide && this._textGuide.addSelfToZr(t);
    }
  }, r.prototype.removeSelfFromZr = function(t) {
    if (this.__zr) {
      this.__zr = null;
      var e = this.animators;
      if (e)
        for (var i = 0; i < e.length; i++)
          t.animation.removeAnimator(e[i]);
      this._clipPath && this._clipPath.removeSelfFromZr(t), this._textContent && this._textContent.removeSelfFromZr(t), this._textGuide && this._textGuide.removeSelfFromZr(t);
    }
  }, r.prototype.animate = function(t, e, i) {
    var n = t ? this[t] : this, a = new nv(n, e, i);
    return t && (a.targetName = t), this.addAnimator(a, t), a;
  }, r.prototype.addAnimator = function(t, e) {
    var i = this.__zr, n = this;
    t.during(function() {
      n.updateDuringAnimation(e);
    }).done(function() {
      var a = n.animators, o = st(a, t);
      o >= 0 && a.splice(o, 1);
    }), this.animators.push(t), i && i.animation.addAnimator(t), i && i.wakeUp();
  }, r.prototype.updateDuringAnimation = function(t) {
    this.markRedraw();
  }, r.prototype.stopAnimation = function(t, e) {
    for (var i = this.animators, n = i.length, a = [], o = 0; o < n; o++) {
      var s = i[o];
      !t || t === s.scope ? s.stop(e) : a.push(s);
    }
    return this.animators = a, this;
  }, r.prototype.animateTo = function(t, e, i) {
    Sl(this, t, e, i);
  }, r.prototype.animateFrom = function(t, e, i) {
    Sl(this, t, e, i, !0);
  }, r.prototype._transitionState = function(t, e, i, n) {
    for (var a = Sl(this, e, i, n), o = 0; o < a.length; o++)
      a[o].__fromStateTransition = t;
  }, r.prototype.getBoundingRect = function() {
    return null;
  }, r.prototype.getPaintRect = function() {
    return null;
  }, r.initDefaultProps = (function() {
    var t = r.prototype;
    t.type = "element", t.name = "", t.ignore = t.silent = t.ignoreHostSilent = t.isGroup = t.draggable = t.dragging = t.ignoreClip = !1, t.__inHover = ds, t.__dirty = Le;
    function e(i, n, a, o) {
      Object.defineProperty(t, i, {
        get: function() {
          if (!this[n]) {
            var u = this[n] = [];
            s(this, u);
          }
          return this[n];
        },
        set: function(u) {
          this[a] = u[0], this[o] = u[1], this[n] = u, s(this, u);
        }
      });
      function s(u, l) {
        Object.defineProperty(l, 0, {
          get: function() {
            return u[a];
          },
          set: function(f) {
            u[a] = f;
          }
        }), Object.defineProperty(l, 1, {
          get: function() {
            return u[o];
          },
          set: function(f) {
            u[o] = f;
          }
        });
      }
    }
    Object.defineProperty && (e("position", "_legacyPos", "x", "y"), e("scale", "_legacyScale", "scaleX", "scaleY"), e("origin", "_legacyOrigin", "originX", "originY"));
  })(), r;
})();
nr(wu, ar);
nr(wu, ao);
function Sl(r, t, e, i, n) {
  e = e || {};
  var a = [];
  By(r, "", r, t, e, i, a, n);
  var o = a.length, s = !1, u = e.done, l = e.aborted, f = function() {
    s = !0, o--, o <= 0 && (s ? u && u() : l && l());
  }, h = function() {
    o--, o <= 0 && (s ? u && u() : l && l());
  };
  o || u && u(), a.length > 0 && e.during && a[0].during(function(d, p) {
    e.during(p);
  });
  for (var v = 0; v < a.length; v++) {
    var c = a[v];
    f && c.done(f), h && c.aborted(h), e.force && c.duration(e.duration), c.start(e.easing);
  }
  return a;
}
function xl(r, t, e) {
  for (var i = 0; i < e; i++)
    r[i] = t[i];
}
function zw(r) {
  return ne(r[0]);
}
function Fw(r, t, e) {
  if (ne(t[e]))
    if (ne(r[e]) || (r[e] = []), ae(t[e])) {
      var i = t[e].length;
      r[e].length !== i && (r[e] = new t[e].constructor(i), xl(r[e], t[e], i));
    } else {
      var n = t[e], a = r[e], o = n.length;
      if (zw(n))
        for (var s = n[0].length, u = 0; u < o; u++)
          a[u] ? xl(a[u], n[u], s) : a[u] = Array.prototype.slice.call(n[u]);
      else
        xl(a, n, o);
      a.length = n.length;
    }
  else
    r[e] = t[e];
}
function Hw(r, t) {
  return r === t || ne(r) && ne(t) && Gw(r, t);
}
function Gw(r, t) {
  var e = r.length;
  if (e !== t.length)
    return !1;
  for (var i = 0; i < e; i++)
    if (r[i] !== t[i])
      return !1;
  return !0;
}
function By(r, t, e, i, n, a, o, s) {
  for (var u = ot(i), l = n.duration, f = n.delay, h = n.additive, v = n.setToFinal, c = !$(a), d = r.animators, p = [], g = 0; g < u.length; g++) {
    var m = u[g], y = i[m];
    if (y != null && e[m] != null && (c || a[m]))
      if ($(y) && !ne(y) && !Kh(y)) {
        if (t) {
          s || (e[m] = y, r.updateDuringAnimation(t));
          continue;
        }
        By(r, m, e[m], y, n, a && a[m], o, s);
      } else
        p.push(m);
    else s || (e[m] = y, r.updateDuringAnimation(t), p.push(m));
  }
  var _ = p.length;
  if (!h && _)
    for (var S = 0; S < d.length; S++) {
      var x = d[S];
      if (x.targetName === t) {
        var w = x.stopTracks(p);
        if (w) {
          var T = st(d, x);
          d.splice(T, 1);
        }
      }
    }
  if (n.force || (p = Bt(p, function(M) {
    return !Hw(i[M], e[M]);
  }), _ = p.length), _ > 0 || n.force && !o.length) {
    var C = void 0, A = void 0, D = void 0;
    if (s) {
      A = {}, v && (C = {});
      for (var S = 0; S < _; S++) {
        var m = p[S];
        A[m] = e[m], v ? C[m] = i[m] : e[m] = i[m];
      }
    } else if (v) {
      D = {};
      for (var S = 0; S < _; S++) {
        var m = p[S];
        D[m] = fs(e[m]), Fw(e, i, m);
      }
    }
    var x = new nv(e, !1, !1, h ? Bt(d, function(L) {
      return L.targetName === t;
    }) : null);
    x.targetName = t, n.scope && (x.scope = n.scope), v && C && x.whenWithKeys(0, C, p), D && x.whenWithKeys(0, D, p), x.whenWithKeys(l ?? 500, s ? A : i, p).delay(f || 0), r.addAnimator(x, t), o.push(x);
  }
}
function sd(r, t, e, i) {
  return !(e && e.hoverLayer || i) || ud(r) || t && ud(t) ? ds : xu;
}
function ud(r) {
  return r.type === "text" || r.type === "tspan";
}
function ld(r, t, e) {
  return !t && !r.__inHover && e && e.duration > 0;
}
var kt = (function(r) {
  V(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i.isGroup = !0, i._children = [], i.attr(e), i;
  }
  return t.prototype.childrenRef = function() {
    return this._children;
  }, t.prototype.children = function() {
    return this._children.slice();
  }, t.prototype.childAt = function(e) {
    return this._children[e];
  }, t.prototype.childOfName = function(e) {
    for (var i = this._children, n = 0; n < i.length; n++)
      if (i[n].name === e)
        return i[n];
  }, t.prototype.childCount = function() {
    return this._children.length;
  }, t.prototype.add = function(e) {
    return e && e !== this && e.parent !== this && (this._children.push(e), this._doAdd(e)), this;
  }, t.prototype.addBefore = function(e, i) {
    if (e && e !== this && e.parent !== this && i && i.parent === this) {
      var n = this._children, a = n.indexOf(i);
      a >= 0 && (n.splice(a, 0, e), this._doAdd(e));
    }
    return this;
  }, t.prototype.replace = function(e, i) {
    var n = st(this._children, e);
    return n >= 0 && this.replaceAt(i, n), this;
  }, t.prototype.replaceAt = function(e, i) {
    var n = this._children, a = n[i];
    if (e && e !== this && e.parent !== this && e !== a) {
      n[i] = e, a.parent = null;
      var o = this.__zr;
      o && a.removeSelfFromZr(o), this._doAdd(e);
    }
    return this;
  }, t.prototype._doAdd = function(e) {
    e.parent && e.parent.remove(e), e.parent = this;
    var i = this.__zr;
    i && i !== e.__zr && e.addSelfToZr(i), i && i.refresh();
  }, t.prototype.remove = function(e) {
    var i = this.__zr, n = this._children, a = st(n, e);
    return a < 0 ? this : (n.splice(a, 1), e.parent = null, i && e.removeSelfFromZr(i), i && i.refresh(), this);
  }, t.prototype.removeAll = function() {
    for (var e = this._children, i = this.__zr, n = 0; n < e.length; n++) {
      var a = e[n];
      i && a.removeSelfFromZr(i), a.parent = null;
    }
    return e.length = 0, this;
  }, t.prototype.eachChild = function(e, i) {
    for (var n = this._children, a = 0; a < n.length; a++) {
      var o = n[a];
      e.call(i, o, a);
    }
    return this;
  }, t.prototype.traverse = function(e, i) {
    for (var n = 0; n < this._children.length; n++) {
      var a = this._children[n], o = e.call(i, a);
      a.isGroup && !o && a.traverse(e, i);
    }
    return this;
  }, t.prototype.addSelfToZr = function(e) {
    r.prototype.addSelfToZr.call(this, e);
    for (var i = 0; i < this._children.length; i++) {
      var n = this._children[i];
      n.addSelfToZr(e);
    }
  }, t.prototype.removeSelfFromZr = function(e) {
    r.prototype.removeSelfFromZr.call(this, e);
    for (var i = 0; i < this._children.length; i++) {
      var n = this._children[i];
      n.removeSelfFromZr(e);
    }
  }, t.prototype.getBoundingRect = function(e) {
    for (var i = new it(0, 0, 0, 0), n = e || this._children, a = [], o = null, s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u.ignore || u.invisible)) {
        var l = u.getBoundingRect(), f = u.getLocalTransform(a);
        f ? (it.applyTransform(i, l, f), o = o || i.clone(), o.union(i)) : (o = o || l.clone(), o.union(l));
      }
    }
    return o || i;
  }, t;
})(wu);
kt.prototype.type = "group";
var ps = {}, Ny = {};
function Uw(r) {
  delete Ny[r];
}
function Ww(r) {
  if (!r)
    return !1;
  if (typeof r == "string")
    return ks(r, 1) < Zf;
  if (r.colorStops) {
    for (var t = r.colorStops, e = 0, i = t.length, n = 0; n < i; n++)
      e += ks(t[n].color, 1);
    return e /= i, e < Zf;
  }
  return !1;
}
var Yw = (function() {
  function r(t, e, i) {
    var n = this;
    this._sleepAfterStill = 10, this._stillFrameAccum = 0, this._needsRefresh = !0, this._needsRefreshHover = !1, this._darkMode = !1, i = i || {}, this.dom = e, this.id = t;
    var a = new rw(), o = i.renderer || "canvas";
    ps[o] || (o = ot(ps)[0]), i.useDirtyRect = i.useDirtyRect == null ? !1 : i.useDirtyRect;
    var s = new ps[o](e, a, i, t), u = i.ssr || s.ssrOnly;
    this.storage = a, this.painter = s;
    var l = !rt.node && !rt.worker && !u ? new Ew(s.getViewportRoot(), s.root) : null, f = i.useCoarsePointer, h = f == null || f === "auto" ? rt.touchEventsSupported : !!f, v = 44, c;
    h && (c = W(i.pointerSize, v)), this.handler = new py(a, s, l, s.root, c), this.animation = new Cw({
      stage: {
        update: u ? null : function() {
          return n._flush(!1);
        }
      }
    }), u || this.animation.start();
  }
  return r.prototype.add = function(t) {
    this._disposed || !t || (this.storage.addRoot(t), t.addSelfToZr(this), this.refresh());
  }, r.prototype.remove = function(t) {
    this._disposed || !t || (this.storage.delRoot(t), t.removeSelfFromZr(this), this.refresh());
  }, r.prototype.configLayer = function(t, e) {
    this._disposed || (this.painter.configLayer && this.painter.configLayer(t, e), this.refresh());
  }, r.prototype.setBackgroundColor = function(t) {
    this._disposed || (this.painter.setBackgroundColor && this.painter.setBackgroundColor(t), this.refresh(), this._backgroundColor = t, this._darkMode = Ww(t));
  }, r.prototype.getBackgroundColor = function() {
    return this._backgroundColor;
  }, r.prototype.setDarkMode = function(t) {
    this._darkMode = t;
  }, r.prototype.isDarkMode = function() {
    return this._darkMode;
  }, r.prototype.refreshImmediately = function(t) {
    this._disposed || this._refresh({
      animUpdate: !t,
      refresh: !0,
      refreshHover: !1
    });
  }, r.prototype._refresh = function(t) {
    t.animUpdate && this.animation.update(!0), this._needsRefresh = this._needsRefreshHover = !1, this.painter.refresh({
      refresh: t.refresh,
      refreshHover: t.refreshHover
    }), this._needsRefresh = this._needsRefreshHover = !1;
  }, r.prototype.refresh = function() {
    this._disposed || (this._needsRefresh = !0, this.animation.start());
  }, r.prototype.flush = function() {
    this._disposed || this._flush(!0);
  }, r.prototype._flush = function(t) {
    var e, i = un(), n = this._needsRefresh, a = this._needsRefreshHover;
    (n || a) && (e = !0, this._refresh({
      animUpdate: t,
      refresh: n,
      refreshHover: a
    }));
    var o = un();
    e ? (this._stillFrameAccum = 0, this.trigger("rendered", {
      elapsedTime: o - i
    })) : this._sleepAfterStill > 0 && (this._stillFrameAccum++, this._stillFrameAccum > this._sleepAfterStill && this.animation.stop());
  }, r.prototype.setSleepAfterStill = function(t) {
    this._sleepAfterStill = t;
  }, r.prototype.wakeUp = function() {
    this._disposed || (this.animation.start(), this._stillFrameAccum = 0);
  }, r.prototype.refreshHover = function() {
    this._needsRefreshHover = !0;
  }, r.prototype.refreshHoverImmediately = function() {
    this._disposed || this._refresh({
      animUpdate: !1,
      refresh: !1,
      refreshHover: !0
    });
  }, r.prototype.resize = function(t) {
    this._disposed || (t = t || {}, this.painter.resize(t.width, t.height), this.handler.resize());
  }, r.prototype.clearAnimation = function() {
    this._disposed || this.animation.clear();
  }, r.prototype.getWidth = function() {
    if (!this._disposed)
      return this.painter.getWidth();
  }, r.prototype.getHeight = function() {
    if (!this._disposed)
      return this.painter.getHeight();
  }, r.prototype.setCursorStyle = function(t) {
    this._disposed || this.handler.setCursorStyle(t);
  }, r.prototype.findHover = function(t, e) {
    if (!this._disposed)
      return this.handler.findHover(t, e);
  }, r.prototype.on = function(t, e, i) {
    return this._disposed || this.handler.on(t, e, i), this;
  }, r.prototype.off = function(t, e) {
    this._disposed || this.handler.off(t, e);
  }, r.prototype.trigger = function(t, e) {
    this._disposed || this.handler.trigger(t, e);
  }, r.prototype.clear = function() {
    if (!this._disposed) {
      for (var t = this.storage.getRoots(), e = 0; e < t.length; e++)
        t[e] instanceof kt && t[e].removeSelfFromZr(this);
      this.storage.delAllRoots(), this.painter.clear();
    }
  }, r.prototype.dispose = function() {
    this._disposed || (this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, this._disposed = !0, Uw(this.id));
  }, r;
})();
function fd(r, t) {
  var e = new Yw(sy(), r, t);
  return Ny[e.id] = e, e;
}
function Xw(r, t) {
  ps[r] = t;
}
var Kf;
function Zw(r) {
  if (typeof Kf == "function")
    return Kf(r);
}
function $w(r) {
  Kf = r;
}
var hd = 1e-4, Vy = 20;
function qw(r) {
  return r.replace(/^\s+|\s+$/g, "");
}
var Vt = Math.min, ut = Math.max, Ct = Math.abs, yr = Math.round, Ii = Math.floor, Ln = Math.ceil, Pn = Math.pow, ka = Math.log, Qf = Math.LN10, Kw = Math.PI, Qw = Math.random;
function yt(r, t, e, i) {
  var n = t[0], a = t[1], o = e[0], s = e[1], u = a - n, l = s - o;
  if (u === 0)
    return l === 0 ? o : (o + s) / 2;
  if (i)
    if (u > 0) {
      if (r <= n)
        return o;
      if (r >= a)
        return s;
    } else {
      if (r >= n)
        return o;
      if (r <= a)
        return s;
    }
  else {
    if (r === n)
      return o;
    if (r === a)
      return s;
  }
  return (r - n) / u * l + o;
}
var Nt = Jw;
function Jw(r, t, e) {
  switch (r) {
    case "center":
    case "middle":
      r = "50%";
      break;
    case "left":
    case "top":
      r = "0%";
      break;
    case "right":
    case "bottom":
      r = "100%";
      break;
  }
  return Jf(r, t, e);
}
function Jf(r, t, e) {
  return F(r) ? jw(r) ? parseFloat(r) / 100 * t + (e || 0) : parseFloat(r) : r == null ? NaN : +r;
}
function jw(r) {
  return !!qw(r).match(/%$/);
}
function ft(r, t, e) {
  return isNaN(t) ? e ? "" + r : +r : (t = Vt(ut(0, t), Vy), r = (+r).toFixed(t), e ? r : +r);
}
function Pe(r) {
  return r.sort(function(t, e) {
    return t - e;
  }), r;
}
function Vs(r) {
  if (r = +r, isNaN(r))
    return 0;
  if (r > 1e-14) {
    for (var t = 1, e = 0; e < 15; e++, t *= 10)
      if (yr(r * t) / t === r)
        return e;
  }
  return tb(r);
}
function tb(r) {
  var t = r.toString().toLowerCase(), e = t.indexOf("e"), i = e > 0 ? +t.slice(e + 1) : 0, n = e > 0 ? e : t.length, a = t.indexOf("."), o = a < 0 ? 0 : n - 1 - a;
  return ut(0, o - i);
}
function zy(r, t, e) {
  var i = Ct(r[1] - r[0]);
  if (!isFinite(i) || i === 0)
    return NaN;
  var n = ka(2 * Ct(e || 1) * Ct(i)) / Qf, a = ka(Ct(t)) / Qf, o = ut(0, Ln(-n + a));
  return isFinite(o) || (o = NaN), o;
}
function pi(r, t) {
  var e = ut(Vs(r), Vs(t)), i = r + t;
  return e > Vy ? i : ft(i, e);
}
var vd = Pn(2, 53) - 1;
function Fy(r) {
  var t = Kw * 2;
  return (r % t + t) % t;
}
function zs(r) {
  return r > -hd && r < hd;
}
var eb = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
function Rn(r) {
  if (r instanceof Date)
    return r;
  if (F(r)) {
    var t = eb.exec(r);
    if (!t)
      return /* @__PURE__ */ new Date(NaN);
    if (t[8]) {
      var e = +t[4] || 0;
      return t[8].toUpperCase() !== "Z" && (e -= +t[8].slice(0, 3)), new Date(Date.UTC(+t[1], +(t[2] || 1) - 1, +t[3] || 1, e, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0));
    } else
      return new Date(+t[1], +(t[2] || 1) - 1, +t[3] || 1, +t[4] || 0, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0);
  } else if (r == null)
    return /* @__PURE__ */ new Date(NaN);
  return new Date(yr(r));
}
function Hy(r) {
  return Pn(10, av(r));
}
function av(r) {
  if (r === 0)
    return 0;
  var t = Ii(ka(r) / Qf);
  return r / Pn(10, t) >= 10 && t++, t;
}
var Gy = 2;
function ov(r, t) {
  var e = av(r), i = Pn(10, e), n = r / i, a;
  return t === Gy ? a = 1 : t ? n < 1.5 ? a = 1 : n < 2.5 ? a = 2 : n < 4 ? a = 3 : n < 7 ? a = 5 : a = 10 : n < 1 ? a = 1 : n < 2 ? a = 2 : n < 3 ? a = 3 : n < 5 ? a = 5 : a = 10, r = a * i, ft(r, -e);
}
function cd(r) {
  r.sort(function(u, l) {
    return s(u, l, 0) ? -1 : 1;
  });
  for (var t = -1 / 0, e = 1, i = 0; i < r.length; ) {
    for (var n = r[i].interval, a = r[i].close, o = 0; o < 2; o++)
      n[o] <= t && (n[o] = t, a[o] = o ? 1 : 1 - e), t = n[o], e = a[o];
    n[0] === n[1] && a[0] * a[1] !== 1 ? r.splice(i, 1) : i++;
  }
  return r;
  function s(u, l, f) {
    return u.interval[f] < l.interval[f] || u.interval[f] === l.interval[f] && (u.close[f] - l.close[f] === (f ? -1 : 1) || !f && s(u, l, 1));
  }
}
function Fs(r) {
  var t = parseFloat(r);
  return t == r && (t !== 0 || !F(r) || r.indexOf("x") <= 0) ? t : NaN;
}
function rb(r) {
  return !isNaN(Fs(r));
}
function sv() {
  return yr(Qw() * 9);
}
function Uy(r, t) {
  return t === 0 ? r : Uy(t, r % t);
}
function dd(r, t) {
  return r == null ? t : t == null ? r : r * t / Uy(r, t);
}
function Me(r) {
  return r != null && isFinite(r);
}
var ib = "[ECharts] ", nb = typeof console < "u" && console.warn && console.log;
function ab(r, t, e) {
  nb && console[r](ib + t);
}
function Wy(r, t) {
  ab("error", r);
}
function re(r) {
  throw new Error(r);
}
var Yy = "series\0", ob = "\0_ec_\0";
function zt(r) {
  return r instanceof Array ? r : r == null ? [] : [r];
}
function pd(r, t, e) {
  if (r) {
    r[t] = r[t] || {}, r.emphasis = r.emphasis || {}, r.emphasis[t] = r.emphasis[t] || {};
    for (var i = 0, n = e.length; i < n; i++) {
      var a = e[i];
      !r.emphasis[t].hasOwnProperty(a) && r[t].hasOwnProperty(a) && (r.emphasis[t][a] = r[t][a]);
    }
  }
}
var gd = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "rich", "tag", "color", "textBorderColor", "textBorderWidth", "width", "height", "lineHeight", "align", "verticalAlign", "baseline", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY", "backgroundColor", "borderColor", "borderWidth", "borderRadius", "padding"];
function so(r) {
  return $(r) && !N(r) && !(r instanceof Date) ? r.value : r;
}
function sb(r) {
  return $(r) && !(r instanceof Array);
}
function ub(r, t, e) {
  var i = e === "normalMerge", n = e === "replaceMerge", a = e === "replaceAll";
  r = r || [], t = (t || []).slice();
  var o = Q();
  b(t, function(u, l) {
    if (!$(u)) {
      t[l] = null;
      return;
    }
  });
  var s = lb(r, o, e);
  return (i || n) && fb(s, r, o, t), i && hb(s, t), i || n ? vb(s, t, n) : a && cb(s, t), db(s), s;
}
function lb(r, t, e) {
  var i = [];
  if (e === "replaceAll")
    return i;
  for (var n = 0; n < r.length; n++) {
    var a = r[n];
    a && a.id != null && t.set(a.id, n), i.push({
      existing: e === "replaceMerge" || Ba(a) ? null : a,
      newOption: null,
      keyInfo: null,
      brandNew: null
    });
  }
  return i;
}
function fb(r, t, e, i) {
  b(i, function(n, a) {
    if (!(!n || n.id == null)) {
      var o = wa(n.id), s = e.get(o);
      if (s != null) {
        var u = r[s];
        Te(!u.newOption, 'Duplicated option on id "' + o + '".'), u.newOption = n, u.existing = t[s], i[a] = null;
      }
    }
  });
}
function hb(r, t) {
  b(t, function(e, i) {
    if (!(!e || e.name == null))
      for (var n = 0; n < r.length; n++) {
        var a = r[n].existing;
        if (!r[n].newOption && a && (a.id == null || e.id == null) && !Ba(e) && !Ba(a) && Xy("name", a, e)) {
          r[n].newOption = e, t[i] = null;
          return;
        }
      }
  });
}
function vb(r, t, e) {
  b(t, function(i) {
    if (i) {
      for (
        var n, a = 0;
        // Be `!resultItem` only when `nextIdx >= result.length`.
        (n = r[a]) && (n.newOption || Ba(n.existing) || // In mode "replaceMerge", here no not-mapped-non-internal-existing.
        n.existing && i.id != null && !Xy("id", i, n.existing));
      )
        a++;
      n ? (n.newOption = i, n.brandNew = e) : r.push({
        newOption: i,
        brandNew: e,
        existing: null,
        keyInfo: null
      }), a++;
    }
  });
}
function cb(r, t) {
  b(t, function(e) {
    r.push({
      newOption: e,
      brandNew: !0,
      existing: null,
      keyInfo: null
    });
  });
}
function db(r) {
  var t = Q();
  b(r, function(e) {
    var i = e.existing;
    i && t.set(i.id, e);
  }), b(r, function(e) {
    var i = e.newOption;
    Te(!i || i.id == null || !t.get(i.id) || t.get(i.id) === e, "id duplicates: " + (i && i.id)), i && i.id != null && t.set(i.id, e), !e.keyInfo && (e.keyInfo = {});
  }), b(r, function(e, i) {
    var n = e.existing, a = e.newOption, o = e.keyInfo;
    if ($(a)) {
      if (o.name = a.name != null ? wa(a.name) : n ? n.name : Yy + i, n)
        o.id = wa(n.id);
      else if (a.id != null)
        o.id = wa(a.id);
      else {
        var s = 0;
        do
          o.id = "\0" + o.name + "\0" + s++;
        while (t.get(o.id));
      }
      t.set(o.id, e);
    }
  });
}
function Xy(r, t, e) {
  var i = Re(t[r], null), n = Re(e[r], null);
  return i != null && n != null && i === n;
}
function wa(r) {
  return Re(r, "");
}
function Re(r, t) {
  return r == null ? t : F(r) ? r : wt(r) || Df(r) ? r + "" : t;
}
function Zy(r) {
  var t = r.name;
  return !!(t && t.indexOf(Yy));
}
function Ba(r) {
  return r && r.id != null && wa(r.id).indexOf(ob) === 0;
}
function pb(r, t, e) {
  b(r, function(i) {
    var n = i.newOption;
    $(n) && (i.keyInfo.mainType = t, i.keyInfo.subType = gb(t, n, i.existing, e));
  });
}
function gb(r, t, e, i) {
  var n = t.type ? t.type : e ? e.subType : i.determineSubType(r, t);
  return n;
}
function mb(r, t) {
  var e = {}, i = {};
  return n(r || [], e), n(t || [], i, e), [a(e), a(i)];
  function n(o, s, u) {
    for (var l = 0, f = o.length; l < f; l++) {
      var h = Re(o[l].seriesId, null);
      if (h == null)
        return;
      for (var v = zt(o[l].dataIndex), c = u && u[h], d = 0, p = v.length; d < p; d++) {
        var g = v[d];
        c && c[g] ? c[g] = null : (s[h] || (s[h] = {}))[g] = 1;
      }
    }
  }
  function a(o, s) {
    var u = [];
    for (var l in o)
      if (o.hasOwnProperty(l) && o[l] != null)
        if (s)
          u.push(+l);
        else {
          var f = a(o[l], !0);
          f.length && u.push({
            seriesId: l,
            dataIndex: f
          });
        }
    return u;
  }
}
function uo(r, t) {
  if (t.dataIndexInside != null)
    return t.dataIndexInside;
  if (t.dataIndex != null)
    return N(t.dataIndex) ? Y(t.dataIndex, function(e) {
      return r.indexOfRawIndex(e);
    }) : r.indexOfRawIndex(t.dataIndex);
  if (t.name != null)
    return N(t.name) ? Y(t.name, function(e) {
      return r.indexOfName(e);
    }) : r.indexOfName(t.name);
}
function lt() {
  var r = "__ec_inner_" + yb++;
  return function(t) {
    return t[r] || (t[r] = {});
  };
}
var yb = sv();
function wl(r, t, e) {
  var i = uv(t, e), n = i.mainTypeSpecified, a = i.queryOptionMap, o = i.others, s = o, u = e ? e.defaultMainType : null;
  return !n && u && a.set(u, {}), a.each(function(l, f) {
    var h = En(r, f, l, {
      useDefault: u === f,
      enableAll: e && e.enableAll != null ? e.enableAll : !0,
      enableNone: e && e.enableNone != null ? e.enableNone : !0
    });
    s[f + "Models"] = h.models, s[f + "Model"] = h.models[0];
  }), s;
}
function uv(r, t) {
  var e;
  if (F(r)) {
    var i = {};
    i[r + "Index"] = 0, e = i;
  } else
    e = r;
  var n = Q(), a = {}, o = !1;
  return b(e, function(s, u) {
    if (u === "dataIndex" || u === "dataIndexInside") {
      a[u] = s;
      return;
    }
    var l = u.match(/^(\w+)(Index|Id|Name)$/) || [], f = l[1], h = (l[2] || "").toLowerCase();
    if (!(!f || !h || t && t.includeMainTypes && st(t.includeMainTypes, f) < 0)) {
      o = o || !!f;
      var v = n.get(f) || n.set(f, {});
      v[h] = s;
    }
  }), {
    mainTypeSpecified: o,
    queryOptionMap: n,
    others: a
  };
}
var qt = {
  useDefault: !0,
  enableAll: !1,
  enableNone: !1
}, _b = {
  useDefault: !1,
  enableAll: !0,
  enableNone: !0
};
function En(r, t, e, i) {
  i = i || qt;
  var n = e.index, a = e.id, o = e.name, s = {
    models: null,
    specified: n != null || a != null || o != null
  };
  if (!s.specified) {
    var u = void 0;
    return s.models = i.useDefault && (u = r.getComponent(t)) ? [u] : [], s;
  }
  if (n === "none" || n === !1) {
    if (i.enableNone)
      return s.models = [], s;
    n = -1;
  }
  return n === "all" && (i.enableAll ? n = a = o = null : n = -1), s.models = r.queryComponents({
    mainType: t,
    index: n,
    id: a,
    name: o
  }), s;
}
function Sb(r, t, e) {
  var i = {};
  i[t + "Id"] = r[t + "Id"], i[t + "Index"] = r[t + "Index"], i[t + "Name"] = r[t + "Name"];
  var n = {
    mainType: t,
    query: i
  };
  return e && (n.subType = e), n;
}
function $y(r, t, e) {
  r.setAttribute ? r.setAttribute(t, e) : r[t] = e;
}
function xb(r, t) {
  return r.getAttribute ? r.getAttribute(t) : r[t];
}
function wb(r) {
  return r === "auto" ? rt.domSupported ? "html" : "richText" : r || "html";
}
function Ze() {
  return [1 / 0, -1 / 0];
}
function bb(r, t) {
  _r(t) && (t < r[0] && (r[0] = t), t > r[1] && (r[1] = t));
}
function qy(r, t) {
  _r(t) && t < r[0] && (r[0] = t);
}
function Ky(r, t) {
  _r(t) && t > r[1] && (r[1] = t);
}
function Tb(r, t) {
  bn(t[0], t[1]) && (t[0] < r[0] && (r[0] = t[0]), t[1] > r[1] && (r[1] = t[1]));
}
function _r(r) {
  return r != null && isFinite(r);
}
function bn(r, t) {
  return _r(r) && _r(t) && r <= t;
}
function Mb(r) {
  var t = r[1] - r[0];
  return isFinite(t) && t >= 0;
}
function gs(r) {
  bn(r[0], r[1]) && r[0] > r[1] && (r[0] = r[1]);
}
function lv() {
  var r = "__ec_once_" + Cb++;
  return function(t, e) {
    ie(t, r) || (t[r] = 1, e());
  };
}
var Cb = sv();
function fv(r, t, e) {
  var i = Q(), n = 0;
  b(r, function(a) {
    var o = t(a), s = i.get(o) || 0;
    e && e(a, s), !s && !e && (r[n++] = a), i.set(o, s + 1);
  }), e || (r.length = n);
}
function Ab(r) {
  return r.value + "";
}
function Db(r) {
  return r + "";
}
function Qy(r, t) {
  return W(t, !0) ? r.seriesIndex + 2 : 0;
}
function Jy(r, t, e) {
  var i = r.getData().count();
  return {
    progressiveRender: e.progressiveEnabled && t.incrementalPrepareRender && i >= e.threshold,
    large: r.get("large") && i >= r.get("largeThreshold"),
    // TODO: modDataCount should not updated if `appendData`, otherwise cause whole repaint.
    // see `test/candlestick-large3.html`
    modDataCount: r.get("progressiveChunkMode") === "mod" ? r.getData().count() : null
  };
}
function hv(r) {
  return {
    overallReset: r
  };
}
var Ib = ".", Kr = "___EC__COMPONENT__CONTAINER___", jy = "___EC__EXTENDED_CLASS___";
function Ke(r) {
  var t = {
    main: "",
    sub: ""
  };
  if (r) {
    var e = r.split(Ib);
    t.main = e[0] || "", t.sub = e[1] || "";
  }
  return t;
}
function Lb(r) {
  Te(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(r), 'componentType "' + r + '" illegal');
}
function Pb(r) {
  return !!(r && r[jy]);
}
function vv(r, t) {
  r.$constructor = r, r.extend = function(e) {
    var i = this, n;
    return Rb(i) ? n = /** @class */
    (function(a) {
      V(o, a);
      function o() {
        return a.apply(this, arguments) || this;
      }
      return o;
    })(i) : (n = function() {
      (e.$constructor || i).apply(this, arguments);
    }, dx(n, this)), O(n.prototype, e), n[jy] = !0, n.extend = this.extend, n.superCall = kb, n.superApply = Bb, n.superClass = i, n;
  };
}
function Rb(r) {
  return et(r) && /^class\s/.test(Function.prototype.toString.call(r));
}
function t0(r, t) {
  r.extend = t.extend;
}
var Eb = Math.round(Math.random() * 10);
function Ob(r) {
  var t = ["__\0is_clz", Eb++].join("_");
  r.prototype[t] = !0, r.isInstance = function(e) {
    return !!(e && e[t]);
  };
}
function kb(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return this.superClass.prototype[t].apply(r, e);
}
function Bb(r, t, e) {
  return this.superClass.prototype[t].apply(r, e);
}
function bu(r) {
  var t = {};
  r.registerClass = function(i) {
    var n = i.type || i.prototype.type;
    if (n) {
      Lb(n), i.prototype.type = n;
      var a = Ke(n);
      if (!a.sub)
        t[a.main] = i;
      else if (a.sub !== Kr) {
        var o = e(a);
        o[a.sub] = i;
      }
    }
    return i;
  }, r.getClass = function(i, n, a) {
    var o = t[i];
    if (o && o[Kr] && (o = n ? o[n] : null), a && !o)
      throw new Error(n ? "Component " + i + "." + (n || "") + " is used but not imported." : i + ".type should be specified.");
    return o;
  }, r.getClassesByMainType = function(i) {
    var n = Ke(i), a = [], o = t[n.main];
    return o && o[Kr] ? b(o, function(s, u) {
      u !== Kr && a.push(s);
    }) : a.push(o), a;
  }, r.hasClass = function(i) {
    var n = Ke(i);
    return !!t[n.main];
  }, r.getAllClassMainTypes = function() {
    var i = [];
    return b(t, function(n, a) {
      i.push(a);
    }), i;
  }, r.hasSubTypes = function(i) {
    var n = Ke(i), a = t[n.main];
    return a && a[Kr];
  };
  function e(i) {
    var n = t[i.main];
    return (!n || !n[Kr]) && (n = t[i.main] = {}, n[Kr] = !0), n;
  }
}
function Na(r, t) {
  for (var e = 0; e < r.length; e++)
    r[e][1] || (r[e][1] = r[e][0]);
  return t = t || !1, function(i, n, a) {
    for (var o = {}, s = 0; s < r.length; s++) {
      var u = r[s][1];
      if (!(n && st(n, u) >= 0 || a && st(a, u) < 0)) {
        var l = i.getShallow(u, t);
        l != null && (o[r[s][0]] = l);
      }
    }
    return o;
  };
}
var Nb = [
  ["fill", "color"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["opacity"],
  ["shadowColor"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], Vb = Na(Nb), zb = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getAreaStyle = function(t, e) {
      return Vb(this, t, e);
    }, r;
  })()
), jf = new xn(50);
function Fb(r) {
  if (typeof r == "string") {
    var t = jf.get(r);
    return t && t.image;
  } else
    return r;
}
function cv(r, t, e, i, n) {
  if (r)
    if (typeof r == "string") {
      if (t && t.__zrImageSrc === r || !e)
        return t;
      var a = jf.get(r), o = { hostEl: e, cb: i, cbPayload: n };
      return a ? (t = a.image, !Tu(t) && a.pending.push(o)) : (t = we.loadImage(r, md, md), t.__zrImageSrc = r, jf.put(r, t.__cachedImgObj = {
        image: t,
        pending: [o]
      })), t;
    } else
      return r;
  else return t;
}
function md() {
  var r = this.__cachedImgObj;
  this.onload = this.onerror = this.__cachedImgObj = null;
  for (var t = 0; t < r.pending.length; t++) {
    var e = r.pending[t], i = e.cb;
    i && i(this, e.cbPayload), e.hostEl.dirty();
  }
  r.pending.length = 0;
}
function Tu(r) {
  return r && r.width && r.height;
}
var bl = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
function Hb(r, t, e, i, n, a) {
  if (!e) {
    r.text = "", r.isTruncated = !1;
    return;
  }
  var o = (t + "").split(`
`);
  a = e0(e, i, n, a);
  for (var s = !1, u = {}, l = 0, f = o.length; l < f; l++)
    r0(u, o[l], a), o[l] = u.textLine, s = s || u.isTruncated;
  r.text = o.join(`
`), r.isTruncated = s;
}
function e0(r, t, e, i) {
  i = i || {};
  var n = O({}, i);
  e = W(e, "..."), n.maxIterations = W(i.maxIterations, 2);
  var a = n.minChar = W(i.minChar, 0), o = n.fontMeasureInfo = je(t), s = o.asciiCharWidth;
  n.placeholder = W(i.placeholder, "");
  for (var u = r = Math.max(0, r - 1), l = 0; l < a && u >= s; l++)
    u -= s;
  var f = tr(o, e);
  return f > u && (e = "", f = 0), u = r - f, n.ellipsis = e, n.ellipsisWidth = f, n.contentWidth = u, n.containerWidth = r, n;
}
function r0(r, t, e) {
  var i = e.containerWidth, n = e.contentWidth, a = e.fontMeasureInfo;
  if (!i) {
    r.textLine = "", r.isTruncated = !1;
    return;
  }
  var o = tr(a, t);
  if (o <= i) {
    r.textLine = t, r.isTruncated = !1;
    return;
  }
  for (var s = 0; ; s++) {
    if (o <= n || s >= e.maxIterations) {
      t += e.ellipsis;
      break;
    }
    var u = s === 0 ? Gb(t, n, a) : o > 0 ? Math.floor(t.length * n / o) : 0;
    t = t.substr(0, u), o = tr(a, t);
  }
  t === "" && (t = e.placeholder), r.textLine = t, r.isTruncated = !0;
}
function Gb(r, t, e) {
  for (var i = 0, n = 0, a = r.length; n < a && i < t; n++)
    i += Oy(e, r.charCodeAt(n));
  return n;
}
function Ub(r, t, e, i) {
  var n = dv(r), a = t.overflow, o = t.padding, s = o ? o[1] + o[3] : 0, u = o ? o[0] + o[2] : 0, l = t.font, f = a === "truncate", h = oo(l), v = W(t.lineHeight, h), c = t.lineOverflow === "truncate", d = !1, p = t.width;
  p == null && e != null && (p = e - s);
  var g = t.height;
  g == null && i != null && (g = i - u);
  var m;
  p != null && (a === "break" || a === "breakAll") ? m = n ? i0(n, t.font, p, a === "breakAll", 0).lines : [] : m = n ? n.split(`
`) : [];
  var y = m.length * v;
  if (g == null && (g = y), y > g && c) {
    var _ = Math.floor(g / v);
    d = d || m.length > _, m = m.slice(0, _), y = m.length * v;
  }
  if (n && f && p != null)
    for (var S = e0(p, l, t.ellipsis, {
      minChar: t.truncateMinChar,
      placeholder: t.placeholder
    }), x = {}, w = 0; w < m.length; w++)
      r0(x, m[w], S), m[w] = x.textLine, d = d || x.isTruncated;
  for (var T = g, C = 0, A = je(l), w = 0; w < m.length; w++)
    C = Math.max(tr(A, m[w]), C);
  p == null && (p = C);
  var D = p;
  return T += u, D += s, {
    lines: m,
    height: g,
    outerWidth: D,
    outerHeight: T,
    lineHeight: v,
    calculatedLineHeight: h,
    contentWidth: C,
    contentHeight: y,
    width: p,
    isTruncated: d
  };
}
var Wb = /* @__PURE__ */ (function() {
  function r() {
  }
  return r;
})(), yd = /* @__PURE__ */ (function() {
  function r(t) {
    this.tokens = [], t && (this.tokens = t);
  }
  return r;
})(), Yb = /* @__PURE__ */ (function() {
  function r() {
    this.width = 0, this.height = 0, this.contentWidth = 0, this.contentHeight = 0, this.outerWidth = 0, this.outerHeight = 0, this.lines = [], this.isTruncated = !1;
  }
  return r;
})();
function Xb(r, t, e, i, n) {
  var a = new Yb(), o = dv(r);
  if (!o)
    return a;
  var s = t.padding, u = s ? s[1] + s[3] : 0, l = s ? s[0] + s[2] : 0, f = t.width;
  f == null && e != null && (f = e - u);
  var h = t.height;
  h == null && i != null && (h = i - l);
  for (var v = t.overflow, c = (v === "break" || v === "breakAll") && f != null ? { width: f, accumWidth: 0, breakAll: v === "breakAll" } : null, d = bl.lastIndex = 0, p; (p = bl.exec(o)) != null; ) {
    var g = p.index;
    g > d && Tl(a, o.substring(d, g), t, c), Tl(a, p[2], t, c, p[1]), d = bl.lastIndex;
  }
  d < o.length && Tl(a, o.substring(d, o.length), t, c);
  var m = [], y = 0, _ = 0, S = v === "truncate", x = t.lineOverflow === "truncate", w = {};
  function T(ht, Yt, jt) {
    ht.width = Yt, ht.lineHeight = jt, y += jt, _ = Math.max(_, Yt);
  }
  t: for (var C = 0; C < a.lines.length; C++) {
    for (var A = a.lines[C], D = 0, M = 0, L = 0; L < A.tokens.length; L++) {
      var I = A.tokens[L], P = I.styleName && t.rich[I.styleName] || {}, R = I.textPadding = P.padding, E = R ? R[1] + R[3] : 0, z = I.font = P.font || t.font;
      I.contentHeight = oo(z);
      var k = W(P.height, I.contentHeight);
      if (I.innerHeight = k, R && (k += R[0] + R[2]), I.height = k, I.lineHeight = vn(P.lineHeight, t.lineHeight, k), I.align = P && P.align || n, I.verticalAlign = P && P.verticalAlign || "middle", x && h != null && y + I.lineHeight > h) {
        var X = a.lines.length;
        L > 0 ? (A.tokens = A.tokens.slice(0, L), T(A, M, D), a.lines = a.lines.slice(0, C + 1)) : a.lines = a.lines.slice(0, C), a.isTruncated = a.isTruncated || a.lines.length < X;
        break t;
      }
      var H = P.width, G = H == null || H === "auto";
      if (typeof H == "string" && H.charAt(H.length - 1) === "%")
        I.percentWidth = H, m.push(I), I.contentWidth = tr(je(z), I.text);
      else {
        if (G) {
          var Z = P.backgroundColor, j = Z && Z.image;
          j && (j = Fb(j), Tu(j) && (I.width = Math.max(I.width, j.width * k / j.height)));
        }
        var K = S && f != null ? f - M : null;
        K != null && K < I.width ? !G || K < E ? (I.text = "", I.width = I.contentWidth = 0) : (Hb(w, I.text, K - E, z, t.ellipsis, { minChar: t.truncateMinChar }), I.text = w.text, a.isTruncated = a.isTruncated || w.isTruncated, I.width = I.contentWidth = tr(je(z), I.text)) : I.contentWidth = tr(je(z), I.text);
      }
      I.width += E, M += I.width, P && (D = Math.max(D, I.lineHeight));
    }
    T(A, M, D);
  }
  a.outerWidth = a.width = W(f, _), a.outerHeight = a.height = W(h, y), a.contentHeight = y, a.contentWidth = _, a.outerWidth += u, a.outerHeight += l;
  for (var C = 0; C < m.length; C++) {
    var I = m[C], nt = I.percentWidth;
    I.width = parseInt(nt, 10) / 100 * a.width;
  }
  return a;
}
function Tl(r, t, e, i, n) {
  var a = t === "", o = n && e.rich[n] || {}, s = r.lines, u = o.font || e.font, l = !1, f, h;
  if (i) {
    var v = o.padding, c = v ? v[1] + v[3] : 0;
    if (o.width != null && o.width !== "auto") {
      var d = mr(o.width, i.width) + c;
      s.length > 0 && d + i.accumWidth > i.width && (f = t.split(`
`), l = !0), i.accumWidth = d;
    } else {
      var p = i0(t, u, i.width, i.breakAll, i.accumWidth);
      i.accumWidth = p.accumWidth + c, h = p.linesWidths, f = p.lines;
    }
  }
  f || (f = t.split(`
`));
  for (var g = je(u), m = 0; m < f.length; m++) {
    var y = f[m], _ = new Wb();
    if (_.styleName = n, _.text = y, _.isLineHolder = !y && !a, typeof o.width == "number" ? _.width = o.width : _.width = h ? h[m] : tr(g, y), !m && !l) {
      var S = (s[s.length - 1] || (s[0] = new yd())).tokens, x = S.length;
      x === 1 && S[0].isLineHolder ? S[0] = _ : (y || !x || a) && S.push(_);
    } else
      s.push(new yd([_]));
  }
}
function Zb(r) {
  var t = r.charCodeAt(0);
  return t >= 32 && t <= 591 || t >= 880 && t <= 4351 || t >= 4608 && t <= 5119 || t >= 7680 && t <= 8303;
}
var $b = Dn(",&?/;] ".split(""), function(r, t) {
  return r[t] = !0, r;
}, {});
function qb(r) {
  return Zb(r) ? !!$b[r] : !0;
}
function i0(r, t, e, i, n) {
  for (var a = [], o = [], s = "", u = "", l = 0, f = 0, h = je(t), v = 0; v < r.length; v++) {
    var c = r.charAt(v);
    if (c === `
`) {
      u && (s += u, f += l), a.push(s), o.push(f), s = "", u = "", l = 0, f = 0;
      continue;
    }
    var d = Oy(h, c.charCodeAt(0)), p = i ? !1 : !qb(c);
    if (a.length ? f + d > e : n + f + d > e) {
      f ? (s || u) && (p ? (s || (s = u, u = "", l = 0, f = l), a.push(s), o.push(f - l), u += c, l += d, s = "", f = l) : (u && (s += u, u = "", l = 0), a.push(s), o.push(f), s = c, f = d)) : p ? (a.push(u), o.push(l), u = c, l = d) : (a.push(c), o.push(d));
      continue;
    }
    f += d, p ? (u += c, l += d) : (u && (s += u, u = "", l = 0), s += c);
  }
  return u && (s += u), s && (a.push(s), o.push(f)), a.length === 1 && (f += n), {
    accumWidth: f,
    lines: a,
    linesWidths: o
  };
}
function _d(r, t, e, i, n, a) {
  if (r.baseX = e, r.baseY = i, r.outerWidth = r.outerHeight = null, !!t) {
    var o = t.width * 2, s = t.height * 2;
    it.set(Sd, wn(e, o, n), Ci(i, s, a), o, s), it.intersect(t, Sd, null, xd);
    var u = xd.outIntersectRect;
    r.outerWidth = u.width, r.outerHeight = u.height, r.baseX = wn(u.x, u.width, n, !0), r.baseY = Ci(u.y, u.height, a, !0);
  }
}
var Sd = new it(0, 0, 0, 0), xd = { outIntersectRect: {}, clamp: !0 };
function dv(r) {
  return r != null ? r += "" : r = "";
}
function Kb(r) {
  var t = dv(r.text), e = r.font, i = tr(je(e), t), n = oo(e);
  return th(r, i, n, null);
}
function th(r, t, e, i) {
  var n = new it(wn(r.x || 0, t, r.textAlign), Ci(r.y || 0, e, r.textBaseline), t, e), a = i ?? (n0(r) ? r.lineWidth : 0);
  return a > 0 && (n.x -= a / 2, n.y -= a / 2, n.width += a, n.height += a), n;
}
function n0(r) {
  var t = r.stroke;
  return t != null && t !== "none" && r.lineWidth > 0;
}
var eh = "__zr_style_" + Math.round(Math.random() * 10), Ai = {
  shadowBlur: 0,
  shadowOffsetX: 0,
  shadowOffsetY: 0,
  shadowColor: "#000",
  opacity: 1,
  blend: "source-over"
}, Mu = {
  style: {
    shadowBlur: !0,
    shadowOffsetX: !0,
    shadowOffsetY: !0,
    shadowColor: !0,
    opacity: !0
  }
};
Ai[eh] = !0;
var wd = ["z", "z2", "invisible"], Qb = ["invisible"], lo = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype._init = function(e) {
    for (var i = ot(e), n = 0; n < i.length; n++) {
      var a = i[n];
      a === "style" ? this.useStyle(e[a]) : r.prototype.attrKV.call(this, a, e[a]);
    }
    this.style || this.useStyle({});
  }, t.prototype.beforeBrush = function(e) {
  }, t.prototype.afterBrush = function() {
  }, t.prototype.innerBeforeBrush = function() {
  }, t.prototype.innerAfterBrush = function() {
  }, t.prototype.shouldBePainted = function(e, i, n, a) {
    var o = this.transform;
    if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && Jb(this, e, i) || o && !o[0] && !o[3])
      return !1;
    if (n && this.__clipPaths && this.__clipPaths.length) {
      for (var s = 0; s < this.__clipPaths.length; ++s)
        if (this.__clipPaths[s].isZeroArea())
          return !1;
    }
    if (a && this.parent)
      for (var u = this.parent; u; ) {
        if (u.ignore)
          return !1;
        u = u.parent;
      }
    return !0;
  }, t.prototype.contain = function(e, i) {
    return this.rectContain(e, i);
  }, t.prototype.traverse = function(e, i) {
    e.call(i, this);
  }, t.prototype.rectContain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect();
    return a.contain(n[0], n[1]);
  }, t.prototype.getPaintRect = function() {
    var e = this._paintRect;
    if (!this._paintRect || this.__dirty) {
      var i = this.transform, n = this.getBoundingRect(), a = this.style, o = a.shadowBlur || 0, s = a.shadowOffsetX || 0, u = a.shadowOffsetY || 0;
      e = this._paintRect || (this._paintRect = new it(0, 0, 0, 0)), i ? it.applyTransform(e, n, i) : e.copy(n), (o || s || u) && (e.width += o * 2 + Math.abs(s), e.height += o * 2 + Math.abs(u), e.x = Math.min(e.x, e.x + s - o), e.y = Math.min(e.y, e.y + u - o));
      var l = this.dirtyRectTolerance;
      e.isZero() || (e.x = Math.floor(e.x - l), e.y = Math.floor(e.y - l), e.width = Math.ceil(e.width + 1 + l * 2), e.height = Math.ceil(e.height + 1 + l * 2));
    }
    return e;
  }, t.prototype.setPrevPaintRect = function(e) {
    e ? (this._prevPaintRect = this._prevPaintRect || new it(0, 0, 0, 0), this._prevPaintRect.copy(e)) : this._prevPaintRect = null;
  }, t.prototype.getPrevPaintRect = function() {
    return this._prevPaintRect;
  }, t.prototype.animateStyle = function(e) {
    return this.animate("style", e);
  }, t.prototype.updateDuringAnimation = function(e) {
    e === "style" ? this.dirtyStyle() : this.markRedraw();
  }, t.prototype.attrKV = function(e, i) {
    e !== "style" ? r.prototype.attrKV.call(this, e, i) : this.style ? this.setStyle(i) : this.useStyle(i);
  }, t.prototype.setStyle = function(e, i) {
    return typeof e == "string" ? this.style[e] = i : O(this.style, e), this.dirtyStyle(), this;
  }, t.prototype.dirtyStyle = function(e) {
    e || this.markRedraw(), this.__dirty |= ha, this._rect && (this._rect = null);
  }, t.prototype.dirty = function() {
    this.dirtyStyle();
  }, t.prototype.styleChanged = function() {
    return !!(this.__dirty & ha);
  }, t.prototype.styleUpdated = function() {
    this.__dirty &= ~ha;
  }, t.prototype.createStyle = function(e) {
    return yu(Ai, e);
  }, t.prototype.useStyle = function(e) {
    e[eh] || (e = this.createStyle(e)), this.style = e, this.dirtyStyle();
  }, t.prototype._useHoverStyle = function(e) {
    this.__hoverStyle = e;
  }, t.prototype.isStyleObject = function(e) {
    return e[eh];
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.style && !i.style && (i.style = this._mergeStyle(this.createStyle(), this.style)), this._savePrimaryToNormal(e, i, wd);
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    r.prototype._applyStateObj.call(this, e, i, n, a, o, s);
    var u = !(i && a), l = this.__inHover === xu, f;
    if (i && i.style ? o ? a ? f = i.style : (f = this._mergeStyle(this.createStyle(), n.style), this._mergeStyle(f, i.style)) : (f = this._mergeStyle(this.createStyle(), a ? this.style : n.style), this._mergeStyle(f, i.style)) : u && (f = n.style), f)
      if (o) {
        var h = this.style;
        if (this.style = this.createStyle(u ? {} : h), u)
          for (var v = ot(h), c = 0; c < v.length; c++) {
            var d = v[c];
            d in f && (f[d] = f[d], this.style[d] = h[d]);
          }
        for (var p = ot(f), c = 0; c < p.length; c++) {
          var d = p[c];
          this.style[d] = this.style[d];
        }
        this._transitionState(e, {
          style: f
        }, s, this.getAnimationStyleProps());
      } else
        l ? this._useHoverStyle(f) : this.useStyle(f);
    if (!l)
      for (var g = this.__inHover ? Qb : wd, c = 0; c < g.length; c++) {
        var d = g[c];
        i && i[d] != null ? this[d] = i[d] : u && n[d] != null && (this[d] = n[d]);
      }
  }, t.prototype._mergeStates = function(e) {
    for (var i = r.prototype._mergeStates.call(this, e), n, a = 0; a < e.length; a++) {
      var o = e[a];
      o.style && (n = n || {}, this._mergeStyle(n, o.style));
    }
    return n && (i.style = n), i;
  }, t.prototype._mergeStyle = function(e, i) {
    return O(e, i), e;
  }, t.prototype.getAnimationStyleProps = function() {
    return Mu;
  }, t.initDefaultProps = (function() {
    var e = t.prototype;
    e.type = "displayable", e.invisible = !1, e.z = 0, e.z2 = 0, e.zlevel = 0, e.culling = !1, e.cursor = "pointer", e.rectHover = !1, e.incremental = 0, e._rect = null, e.dirtyRectTolerance = 0, e.__dirty = Le | ha;
  })(), t;
})(wu), Ml = new it(0, 0, 0, 0), Cl = new it(0, 0, 0, 0);
function Jb(r, t, e) {
  return Ml.copy(r.getBoundingRect()), r.transform && Ml.applyTransform(r.transform), Cl.width = t, Cl.height = e, !Ml.intersect(Cl);
}
var ye = Math.min, _e = Math.max, Al = Math.sin, Dl = Math.cos, Qr = Math.PI * 2, Do = In(), Io = In(), Lo = In();
function bd(r, t, e, i, n, a) {
  n[0] = ye(r, e), n[1] = ye(t, i), a[0] = _e(r, e), a[1] = _e(t, i);
}
var Td = [], Md = [];
function jb(r, t, e, i, n, a, o, s, u, l) {
  var f = xy, h = $t, v = f(r, e, n, o, Td);
  u[0] = 1 / 0, u[1] = 1 / 0, l[0] = -1 / 0, l[1] = -1 / 0;
  for (var c = 0; c < v; c++) {
    var d = h(r, e, n, o, Td[c]);
    u[0] = ye(d, u[0]), l[0] = _e(d, l[0]);
  }
  v = f(t, i, a, s, Md);
  for (var c = 0; c < v; c++) {
    var p = h(t, i, a, s, Md[c]);
    u[1] = ye(p, u[1]), l[1] = _e(p, l[1]);
  }
  u[0] = ye(r, u[0]), l[0] = _e(r, l[0]), u[0] = ye(o, u[0]), l[0] = _e(o, l[0]), u[1] = ye(t, u[1]), l[1] = _e(t, l[1]), u[1] = ye(s, u[1]), l[1] = _e(s, l[1]);
}
function tT(r, t, e, i, n, a, o, s) {
  var u = wy, l = ee, f = _e(ye(u(r, e, n), 1), 0), h = _e(ye(u(t, i, a), 1), 0), v = l(r, e, n, f), c = l(t, i, a, h);
  o[0] = ye(r, n, v), o[1] = ye(t, a, c), s[0] = _e(r, n, v), s[1] = _e(t, a, c);
}
function eT(r, t, e, i, n, a, o, s, u) {
  var l = an, f = on, h = Math.abs(n - a);
  if (h % Qr < 1e-4 && h > 1e-4) {
    s[0] = r - e, s[1] = t - i, u[0] = r + e, u[1] = t + i;
    return;
  }
  if (Do[0] = Dl(n) * e + r, Do[1] = Al(n) * i + t, Io[0] = Dl(a) * e + r, Io[1] = Al(a) * i + t, l(s, Do, Io), f(u, Do, Io), n = n % Qr, n < 0 && (n = n + Qr), a = a % Qr, a < 0 && (a = a + Qr), n > a && !o ? a += Qr : n < a && o && (n += Qr), o) {
    var v = a;
    a = n, n = v;
  }
  for (var c = 0; c < a; c += Math.PI / 2)
    c > n && (Lo[0] = Dl(c) * e + r, Lo[1] = Al(c) * i + t, l(s, Lo, s), f(u, Lo, u));
}
var ct = {
  M: 1,
  L: 2,
  C: 3,
  Q: 4,
  A: 5,
  Z: 6,
  R: 7
}, Jr = [], jr = [], Fe = [], wr = [], He = [], Ge = [], Il = Math.min, Ll = Math.max, ti = Math.cos, ei = Math.sin, sr = Math.abs, rh = Math.PI, Ar = rh * 2, Pl = typeof Float32Array < "u", Un = [];
function Rl(r) {
  var t = Math.round(r / rh * 1e8) / 1e8;
  return t % 2 * rh;
}
function rT(r, t) {
  var e = Rl(r[0]);
  e < 0 && (e += Ar);
  var i = e - r[0], n = r[1];
  n += i, !t && n - e >= Ar ? n = e + Ar : t && e - n >= Ar ? n = e - Ar : !t && e > n ? n = e + (Ar - Rl(e - n)) : t && e < n && (n = e - (Ar - Rl(n - e))), r[0] = e, r[1] = n;
}
var Li = (function() {
  function r(t) {
    this.dpr = 1, this._xi = 0, this._yi = 0, this._x0 = 0, this._y0 = 0, this._len = 0, t && (this._saveData = !1), this._saveData && (this.data = []);
  }
  return r.prototype.increaseVersion = function() {
    this._version++;
  }, r.prototype.getVersion = function() {
    return this._version;
  }, r.prototype.setScale = function(t, e, i) {
    i = i || 0, i > 0 && (this._ux = sr(i / rd / t) || 0, this._uy = sr(i / rd / e) || 0);
  }, r.prototype.setDPR = function(t) {
    this.dpr = t;
  }, r.prototype.setContext = function(t) {
    this._ctx = t;
  }, r.prototype.getContext = function() {
    return this._ctx;
  }, r.prototype.beginPath = function() {
    return this._ctx && this._ctx.beginPath(), this.reset(), this;
  }, r.prototype.reset = function() {
    this._saveData && (this._len = 0), this._pathSegLen && (this._pathSegLen = null, this._pathLen = 0), this._version++;
  }, r.prototype.moveTo = function(t, e) {
    return this._drawPendingPt(), this.addData(ct.M, t, e), this._ctx && this._ctx.moveTo(t, e), this._x0 = t, this._y0 = e, this._xi = t, this._yi = e, this;
  }, r.prototype.lineTo = function(t, e) {
    var i = sr(t - this._xi), n = sr(e - this._yi), a = i > this._ux || n > this._uy;
    if (this.addData(ct.L, t, e), this._ctx && a && this._ctx.lineTo(t, e), a)
      this._xi = t, this._yi = e, this._pendingPtDist = 0;
    else {
      var o = i * i + n * n;
      o > this._pendingPtDist && (this._pendingPtX = t, this._pendingPtY = e, this._pendingPtDist = o);
    }
    return this;
  }, r.prototype.bezierCurveTo = function(t, e, i, n, a, o) {
    return this._drawPendingPt(), this.addData(ct.C, t, e, i, n, a, o), this._ctx && this._ctx.bezierCurveTo(t, e, i, n, a, o), this._xi = a, this._yi = o, this;
  }, r.prototype.quadraticCurveTo = function(t, e, i, n) {
    return this._drawPendingPt(), this.addData(ct.Q, t, e, i, n), this._ctx && this._ctx.quadraticCurveTo(t, e, i, n), this._xi = i, this._yi = n, this;
  }, r.prototype.arc = function(t, e, i, n, a, o) {
    this._drawPendingPt(), Un[0] = n, Un[1] = a, rT(Un, o), n = Un[0], a = Un[1];
    var s = a - n;
    return this.addData(ct.A, t, e, i, i, n, s, 0, o ? 0 : 1), this._ctx && this._ctx.arc(t, e, i, n, a, o), this._xi = ti(a) * i + t, this._yi = ei(a) * i + e, this;
  }, r.prototype.arcTo = function(t, e, i, n, a) {
    return this._drawPendingPt(), this._ctx && this._ctx.arcTo(t, e, i, n, a), this;
  }, r.prototype.rect = function(t, e, i, n) {
    return this._drawPendingPt(), this._ctx && this._ctx.rect(t, e, i, n), this.addData(ct.R, t, e, i, n), this;
  }, r.prototype.closePath = function() {
    this._drawPendingPt(), this.addData(ct.Z);
    var t = this._ctx, e = this._x0, i = this._y0;
    return t && t.closePath(), this._xi = e, this._yi = i, this;
  }, r.prototype.fill = function(t) {
    t && t.fill(), this.toStatic();
  }, r.prototype.stroke = function(t) {
    t && t.stroke(), this.toStatic();
  }, r.prototype.len = function() {
    return this._len;
  }, r.prototype.setData = function(t) {
    if (this._saveData) {
      var e = t.length;
      !(this.data && this.data.length === e) && Pl && (this.data = new Float32Array(e));
      for (var i = 0; i < e; i++)
        this.data[i] = t[i];
      this._len = e;
    }
  }, r.prototype.appendPath = function(t) {
    if (this._saveData) {
      t instanceof Array || (t = [t]);
      for (var e = t.length, i = 0, n = this._len, a = 0; a < e; a++)
        i += t[a].len();
      var o = this.data;
      if (Pl && (o instanceof Float32Array || !o) && (this.data = new Float32Array(n + i), n > 0 && o))
        for (var s = 0; s < n; s++)
          this.data[s] = o[s];
      for (var a = 0; a < e; a++)
        for (var u = t[a].data, s = 0; s < u.length; s++)
          this.data[n++] = u[s];
      this._len = n;
    }
  }, r.prototype.addData = function(t, e, i, n, a, o, s, u, l) {
    if (this._saveData) {
      var f = this.data;
      this._len + arguments.length > f.length && (this._expandData(), f = this.data);
      for (var h = 0; h < arguments.length; h++)
        f[this._len++] = arguments[h];
    }
  }, r.prototype._drawPendingPt = function() {
    this._pendingPtDist > 0 && (this._ctx && this._ctx.lineTo(this._pendingPtX, this._pendingPtY), this._pendingPtDist = 0);
  }, r.prototype._expandData = function() {
    if (!(this.data instanceof Array)) {
      for (var t = [], e = 0; e < this._len; e++)
        t[e] = this.data[e];
      this.data = t;
    }
  }, r.prototype.toStatic = function() {
    if (this._saveData) {
      this._drawPendingPt();
      var t = this.data;
      t instanceof Array && (t.length = this._len, Pl && this._len > 11 && (this.data = new Float32Array(t)));
    }
  }, r.prototype.getBoundingRect = function() {
    Fe[0] = Fe[1] = He[0] = He[1] = Number.MAX_VALUE, wr[0] = wr[1] = Ge[0] = Ge[1] = -Number.MAX_VALUE;
    var t = this.data, e = 0, i = 0, n = 0, a = 0, o;
    for (o = 0; o < this._len; ) {
      var s = t[o++], u = o === 1;
      switch (u && (e = t[o], i = t[o + 1], n = e, a = i), s) {
        case ct.M:
          e = n = t[o++], i = a = t[o++], He[0] = n, He[1] = a, Ge[0] = n, Ge[1] = a;
          break;
        case ct.L:
          bd(e, i, t[o], t[o + 1], He, Ge), e = t[o++], i = t[o++];
          break;
        case ct.C:
          jb(e, i, t[o++], t[o++], t[o++], t[o++], t[o], t[o + 1], He, Ge), e = t[o++], i = t[o++];
          break;
        case ct.Q:
          tT(e, i, t[o++], t[o++], t[o], t[o + 1], He, Ge), e = t[o++], i = t[o++];
          break;
        case ct.A:
          var l = t[o++], f = t[o++], h = t[o++], v = t[o++], c = t[o++], d = t[o++] + c;
          o += 1;
          var p = !t[o++];
          u && (n = ti(c) * h + l, a = ei(c) * v + f), eT(l, f, h, v, c, d, p, He, Ge), e = ti(d) * h + l, i = ei(d) * v + f;
          break;
        case ct.R:
          n = e = t[o++], a = i = t[o++];
          var g = t[o++], m = t[o++];
          bd(n, a, n + g, a + m, He, Ge);
          break;
        case ct.Z:
          e = n, i = a;
          break;
      }
      an(Fe, Fe, He), on(wr, wr, Ge);
    }
    return o === 0 && (Fe[0] = Fe[1] = wr[0] = wr[1] = 0), new it(Fe[0], Fe[1], wr[0] - Fe[0], wr[1] - Fe[1]);
  }, r.prototype._calculateLength = function() {
    var t = this.data, e = this._len, i = this._ux, n = this._uy, a = 0, o = 0, s = 0, u = 0;
    this._pathSegLen || (this._pathSegLen = []);
    for (var l = this._pathSegLen, f = 0, h = 0, v = 0; v < e; ) {
      var c = t[v++], d = v === 1;
      d && (a = t[v], o = t[v + 1], s = a, u = o);
      var p = -1;
      switch (c) {
        case ct.M:
          a = s = t[v++], o = u = t[v++];
          break;
        case ct.L: {
          var g = t[v++], m = t[v++], y = g - a, _ = m - o;
          (sr(y) > i || sr(_) > n || v === e - 1) && (p = Math.sqrt(y * y + _ * _), a = g, o = m);
          break;
        }
        case ct.C: {
          var S = t[v++], x = t[v++], g = t[v++], m = t[v++], w = t[v++], T = t[v++];
          p = nw(a, o, S, x, g, m, w, T, 10), a = w, o = T;
          break;
        }
        case ct.Q: {
          var S = t[v++], x = t[v++], g = t[v++], m = t[v++];
          p = sw(a, o, S, x, g, m, 10), a = g, o = m;
          break;
        }
        case ct.A:
          var C = t[v++], A = t[v++], D = t[v++], M = t[v++], L = t[v++], I = t[v++], P = I + L;
          v += 1, d && (s = ti(L) * D + C, u = ei(L) * M + A), p = Ll(D, M) * Il(Ar, Math.abs(I)), a = ti(P) * D + C, o = ei(P) * M + A;
          break;
        case ct.R: {
          s = a = t[v++], u = o = t[v++];
          var R = t[v++], E = t[v++];
          p = R * 2 + E * 2;
          break;
        }
        case ct.Z: {
          var y = s - a, _ = u - o;
          p = Math.sqrt(y * y + _ * _), a = s, o = u;
          break;
        }
      }
      p >= 0 && (l[h++] = p, f += p);
    }
    return this._pathLen = f, f;
  }, r.prototype.rebuildPath = function(t, e) {
    var i = this.data, n = this._ux, a = this._uy, o = this._len, s, u, l, f, h, v, c = e < 1, d, p, g = 0, m = 0, y, _ = 0, S, x;
    if (!(c && (this._pathSegLen || this._calculateLength(), d = this._pathSegLen, p = this._pathLen, y = e * p, !y)))
      t: for (var w = 0; w < o; ) {
        var T = i[w++], C = w === 1;
        switch (C && (l = i[w], f = i[w + 1], s = l, u = f), T !== ct.L && _ > 0 && (t.lineTo(S, x), _ = 0), T) {
          case ct.M:
            s = l = i[w++], u = f = i[w++], t.moveTo(l, f);
            break;
          case ct.L: {
            h = i[w++], v = i[w++];
            var A = sr(h - l), D = sr(v - f);
            if (A > n || D > a) {
              if (c) {
                var M = d[m++];
                if (g + M > y) {
                  var L = (y - g) / M;
                  t.lineTo(l * (1 - L) + h * L, f * (1 - L) + v * L);
                  break t;
                }
                g += M;
              }
              t.lineTo(h, v), l = h, f = v, _ = 0;
            } else {
              var I = A * A + D * D;
              I > _ && (S = h, x = v, _ = I);
            }
            break;
          }
          case ct.C: {
            var P = i[w++], R = i[w++], E = i[w++], z = i[w++], k = i[w++], X = i[w++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var L = (y - g) / M;
                Rs(l, P, E, k, L, Jr), Rs(f, R, z, X, L, jr), t.bezierCurveTo(Jr[1], jr[1], Jr[2], jr[2], Jr[3], jr[3]);
                break t;
              }
              g += M;
            }
            t.bezierCurveTo(P, R, E, z, k, X), l = k, f = X;
            break;
          }
          case ct.Q: {
            var P = i[w++], R = i[w++], E = i[w++], z = i[w++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var L = (y - g) / M;
                Es(l, P, E, L, Jr), Es(f, R, z, L, jr), t.quadraticCurveTo(Jr[1], jr[1], Jr[2], jr[2]);
                break t;
              }
              g += M;
            }
            t.quadraticCurveTo(P, R, E, z), l = E, f = z;
            break;
          }
          case ct.A:
            var H = i[w++], G = i[w++], Z = i[w++], j = i[w++], K = i[w++], nt = i[w++], ht = i[w++], Yt = !i[w++], jt = Z > j ? Z : j, Rt = sr(Z - j) > 1e-3, At = K + nt, tt = !1;
            if (c) {
              var M = d[m++];
              g + M > y && (At = K + nt * (y - g) / M, tt = !0), g += M;
            }
            if (Rt && t.ellipse ? t.ellipse(H, G, Z, j, ht, K, At, Yt) : t.arc(H, G, jt, K, At, Yt), tt)
              break t;
            C && (s = ti(K) * Z + H, u = ei(K) * j + G), l = ti(At) * Z + H, f = ei(At) * j + G;
            break;
          case ct.R:
            s = l = i[w], u = f = i[w + 1], h = i[w++], v = i[w++];
            var at = i[w++], Ce = i[w++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var It = y - g;
                t.moveTo(h, v), t.lineTo(h + Il(It, at), v), It -= at, It > 0 && t.lineTo(h + at, v + Il(It, Ce)), It -= Ce, It > 0 && t.lineTo(h + Ll(at - It, 0), v + Ce), It -= at, It > 0 && t.lineTo(h, v + Ll(Ce - It, 0));
                break t;
              }
              g += M;
            }
            t.rect(h, v, at, Ce);
            break;
          case ct.Z:
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var L = (y - g) / M;
                t.lineTo(l * (1 - L) + s * L, f * (1 - L) + u * L);
                break t;
              }
              g += M;
            }
            t.closePath(), l = s, f = u;
        }
      }
  }, r.prototype.clone = function() {
    var t = new r(), e = this.data;
    return t.data = e.slice ? e.slice() : Array.prototype.slice.call(e), t._len = this._len, t;
  }, r.prototype.canSave = function() {
    return !!this._saveData;
  }, r.CMD = ct, r.initDefaultProps = (function() {
    var t = r.prototype;
    t._saveData = !0, t._ux = 0, t._uy = 0, t._pendingPtDist = 0, t._version = 0;
  })(), r;
})();
function Gi(r, t, e, i, n, a, o) {
  if (n === 0)
    return !1;
  var s = n, u = 0, l = r;
  if (o > t + s && o > i + s || o < t - s && o < i - s || a > r + s && a > e + s || a < r - s && a < e - s)
    return !1;
  if (r !== e)
    u = (t - i) / (r - e), l = (r * i - e * t) / (r - e);
  else
    return Math.abs(a - r) <= s / 2;
  var f = u * a - o + l, h = f * f / (u * u + 1);
  return h <= s / 2 * s / 2;
}
function iT(r, t, e, i, n, a, o, s, u, l, f) {
  if (u === 0)
    return !1;
  var h = u;
  if (f > t + h && f > i + h && f > a + h && f > s + h || f < t - h && f < i - h && f < a - h && f < s - h || l > r + h && l > e + h && l > n + h && l > o + h || l < r - h && l < e - h && l < n - h && l < o - h)
    return !1;
  var v = iw(r, t, e, i, n, a, o, s, l, f);
  return v <= h / 2;
}
function nT(r, t, e, i, n, a, o, s, u) {
  if (o === 0)
    return !1;
  var l = o;
  if (u > t + l && u > i + l && u > a + l || u < t - l && u < i - l && u < a - l || s > r + l && s > e + l && s > n + l || s < r - l && s < e - l && s < n - l)
    return !1;
  var f = ow(r, t, e, i, n, a, s, u);
  return f <= l / 2;
}
var Cd = Math.PI * 2;
function Po(r) {
  return r %= Cd, r < 0 && (r += Cd), r;
}
var Wn = Math.PI * 2;
function aT(r, t, e, i, n, a, o, s, u) {
  if (o === 0)
    return !1;
  var l = o;
  s -= r, u -= t;
  var f = Math.sqrt(s * s + u * u);
  if (f - l > e || f + l < e)
    return !1;
  if (Math.abs(i - n) % Wn < 1e-4)
    return !0;
  if (a) {
    var h = i;
    i = Po(n), n = Po(h);
  } else
    i = Po(i), n = Po(n);
  i > n && (n += Wn);
  var v = Math.atan2(u, s);
  return v < 0 && (v += Wn), v >= i && v <= n || v + Wn >= i && v + Wn <= n;
}
function ri(r, t, e, i, n, a) {
  if (a > t && a > i || a < t && a < i || i === t)
    return 0;
  var o = (a - t) / (i - t), s = i < t ? 1 : -1;
  (o === 1 || o === 0) && (s = i < t ? 0.5 : -0.5);
  var u = o * (e - r) + r;
  return u === n ? 1 / 0 : u > n ? s : 0;
}
var br = Li.CMD, ii = Math.PI * 2, oT = 1e-4;
function sT(r, t) {
  return Math.abs(r - t) < oT;
}
var Xt = [-1, -1, -1], ge = [-1, -1];
function uT() {
  var r = ge[0];
  ge[0] = ge[1], ge[1] = r;
}
function lT(r, t, e, i, n, a, o, s, u, l) {
  if (l > t && l > i && l > a && l > s || l < t && l < i && l < a && l < s)
    return 0;
  var f = Sy(t, i, a, s, l, Xt);
  if (f === 0)
    return 0;
  for (var h = 0, v = -1, c = void 0, d = void 0, p = 0; p < f; p++) {
    var g = Xt[p], m = g === 0 || g === 1 ? 0.5 : 1, y = $t(r, e, n, o, g);
    y < u || (v < 0 && (v = xy(t, i, a, s, ge), ge[1] < ge[0] && v > 1 && uT(), c = $t(t, i, a, s, ge[0]), v > 1 && (d = $t(t, i, a, s, ge[1]))), v === 2 ? g < ge[0] ? h += c < t ? m : -m : g < ge[1] ? h += d < c ? m : -m : h += s < d ? m : -m : g < ge[0] ? h += c < t ? m : -m : h += s < c ? m : -m);
  }
  return h;
}
function fT(r, t, e, i, n, a, o, s) {
  if (s > t && s > i && s > a || s < t && s < i && s < a)
    return 0;
  var u = aw(t, i, a, s, Xt);
  if (u === 0)
    return 0;
  var l = wy(t, i, a);
  if (l >= 0 && l <= 1) {
    for (var f = 0, h = ee(t, i, a, l), v = 0; v < u; v++) {
      var c = Xt[v] === 0 || Xt[v] === 1 ? 0.5 : 1, d = ee(r, e, n, Xt[v]);
      d < o || (Xt[v] < l ? f += h < t ? c : -c : f += a < h ? c : -c);
    }
    return f;
  } else {
    var c = Xt[0] === 0 || Xt[0] === 1 ? 0.5 : 1, d = ee(r, e, n, Xt[0]);
    return d < o ? 0 : a < t ? c : -c;
  }
}
function hT(r, t, e, i, n, a, o, s) {
  if (s -= t, s > e || s < -e)
    return 0;
  var u = Math.sqrt(e * e - s * s);
  Xt[0] = -u, Xt[1] = u;
  var l = Math.abs(i - n);
  if (l < 1e-4)
    return 0;
  if (l >= ii - 1e-4) {
    i = 0, n = ii;
    var f = a ? 1 : -1;
    return o >= Xt[0] + r && o <= Xt[1] + r ? f : 0;
  }
  if (i > n) {
    var h = i;
    i = n, n = h;
  }
  i < 0 && (i += ii, n += ii);
  for (var v = 0, c = 0; c < 2; c++) {
    var d = Xt[c];
    if (d + r > o) {
      var p = Math.atan2(s, d), f = a ? 1 : -1;
      p < 0 && (p = ii + p), (p >= i && p <= n || p + ii >= i && p + ii <= n) && (p > Math.PI / 2 && p < Math.PI * 1.5 && (f = -f), v += f);
    }
  }
  return v;
}
function a0(r, t, e, i, n) {
  for (var a = r.data, o = r.len(), s = 0, u = 0, l = 0, f = 0, h = 0, v, c, d = 0; d < o; ) {
    var p = a[d++], g = d === 1;
    switch (p === br.M && d > 1 && (e || (s += ri(u, l, f, h, i, n))), g && (u = a[d], l = a[d + 1], f = u, h = l), p) {
      case br.M:
        f = a[d++], h = a[d++], u = f, l = h;
        break;
      case br.L:
        if (e) {
          if (Gi(u, l, a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += ri(u, l, a[d], a[d + 1], i, n) || 0;
        u = a[d++], l = a[d++];
        break;
      case br.C:
        if (e) {
          if (iT(u, l, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += lT(u, l, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        u = a[d++], l = a[d++];
        break;
      case br.Q:
        if (e) {
          if (nT(u, l, a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += fT(u, l, a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        u = a[d++], l = a[d++];
        break;
      case br.A:
        var m = a[d++], y = a[d++], _ = a[d++], S = a[d++], x = a[d++], w = a[d++];
        d += 1;
        var T = !!(1 - a[d++]);
        v = Math.cos(x) * _ + m, c = Math.sin(x) * S + y, g ? (f = v, h = c) : s += ri(u, l, v, c, i, n);
        var C = (i - m) * S / _ + m;
        if (e) {
          if (aT(m, y, S, x, x + w, T, t, C, n))
            return !0;
        } else
          s += hT(m, y, S, x, x + w, T, C, n);
        u = Math.cos(x + w) * _ + m, l = Math.sin(x + w) * S + y;
        break;
      case br.R:
        f = u = a[d++], h = l = a[d++];
        var A = a[d++], D = a[d++];
        if (v = f + A, c = h + D, e) {
          if (Gi(f, h, v, h, t, i, n) || Gi(v, h, v, c, t, i, n) || Gi(v, c, f, c, t, i, n) || Gi(f, c, f, h, t, i, n))
            return !0;
        } else
          s += ri(v, h, v, c, i, n), s += ri(f, c, f, h, i, n);
        break;
      case br.Z:
        if (e) {
          if (Gi(u, l, f, h, t, i, n))
            return !0;
        } else
          s += ri(u, l, f, h, i, n);
        u = f, l = h;
        break;
    }
  }
  return !e && !sT(l, h) && (s += ri(u, l, f, h, i, n) || 0), s !== 0;
}
function vT(r, t, e) {
  return a0(r, 0, !1, t, e);
}
function cT(r, t, e, i) {
  return a0(r, t, !0, e, i);
}
var Hs = pt({
  fill: "#000",
  stroke: null,
  strokePercent: 1,
  fillOpacity: 1,
  strokeOpacity: 1,
  lineDashOffset: 0,
  lineWidth: 1,
  lineCap: "butt",
  miterLimit: 10,
  strokeNoScale: !1,
  strokeFirst: !1
}, Ai), dT = {
  style: pt({
    fill: !0,
    stroke: !0,
    strokePercent: !0,
    fillOpacity: !0,
    strokeOpacity: !0,
    lineDashOffset: !0,
    lineWidth: !0,
    miterLimit: !0
  }, Mu.style)
}, El = Su.concat([
  "invisible",
  "culling",
  "z",
  "z2",
  "zlevel",
  "parent"
]), mt = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.update = function() {
    var e = this;
    r.prototype.update.call(this);
    var i = this.style;
    if (i.decal) {
      var n = this._decalEl = this._decalEl || new t();
      n.buildPath === t.prototype.buildPath && (n.buildPath = function(u) {
        e.buildPath(u, e.shape);
      }), n.silent = !0;
      var a = n.style;
      for (var o in i)
        a[o] !== i[o] && (a[o] = i[o]);
      a.fill = i.fill ? i.decal : null, a.decal = null, a.shadowColor = null, i.strokeFirst && (a.stroke = null);
      for (var s = 0; s < El.length; ++s)
        n[El[s]] = this[El[s]];
      n.__dirty |= Le;
    } else this._decalEl && (this._decalEl = null);
  }, t.prototype.getDecalElement = function() {
    return this._decalEl;
  }, t.prototype._init = function(e) {
    var i = ot(e);
    this.shape = this.getDefaultShape();
    var n = this.getDefaultStyle();
    n && this.useStyle(n);
    for (var a = 0; a < i.length; a++) {
      var o = i[a], s = e[o];
      o === "style" ? this.style ? O(this.style, s) : this.useStyle(s) : o === "shape" ? O(this.shape, s) : r.prototype.attrKV.call(this, o, s);
    }
    this.style || this.useStyle({});
  }, t.prototype.getDefaultStyle = function() {
    return null;
  }, t.prototype.getDefaultShape = function() {
    return {};
  }, t.prototype.canBeInsideText = function() {
    return this.hasFill();
  }, t.prototype.getInsideTextFill = function() {
    var e = this.style.fill;
    if (e !== "none") {
      if (F(e)) {
        var i = ks(e, 0);
        return i > 0.5 ? $f : i > 0.2 ? Ow : qf;
      } else if (e)
        return qf;
    }
    return $f;
  }, t.prototype.getInsideTextStroke = function(e) {
    var i = this.style.fill;
    if (F(i)) {
      var n = this.__zr, a = !!(n && n.isDarkMode()), o = ks(e, 0) < Zf;
      if (a === o)
        return i;
    }
  }, t.prototype.buildPath = function(e, i, n) {
  }, t.prototype.pathUpdated = function() {
    this.__dirty &= ~en;
  }, t.prototype.getUpdatedPathProxy = function(e) {
    return !this.path && this.createPathProxy(), this.path.beginPath(), this.buildPath(this.path, this.shape, e), this.path;
  }, t.prototype.createPathProxy = function() {
    this.path = new Li(!1);
  }, t.prototype.hasStroke = function() {
    var e = this.style, i = e.stroke;
    return !(i == null || i === "none" || !(e.lineWidth > 0));
  }, t.prototype.hasFill = function() {
    var e = this.style, i = e.fill;
    return i != null && i !== "none";
  }, t.prototype.getBoundingRect = function() {
    var e = this._rect, i = this.style, n = !e;
    if (n) {
      var a = !1;
      this.path || (a = !0, this.createPathProxy());
      var o = this.path;
      (a || this.__dirty & en) && (o.beginPath(), this.buildPath(o, this.shape, !1), this.pathUpdated()), e = o.getBoundingRect();
    }
    if (this._rect = e, this.hasStroke() && this.path && this.path.len() > 0) {
      var s = this._rectStroke || (this._rectStroke = e.clone());
      if (this.__dirty || n) {
        s.copy(e);
        var u = i.strokeNoScale ? this.getLineScale() : 1, l = i.lineWidth;
        if (!this.hasFill()) {
          var f = this.strokeContainThreshold;
          l = Math.max(l, f ?? 4);
        }
        u > 1e-10 && (s.width += l / u, s.height += l / u, s.x -= l / u / 2, s.y -= l / u / 2);
      }
      return s;
    }
    return e;
  }, t.prototype.contain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect(), o = this.style;
    if (e = n[0], i = n[1], a.contain(e, i)) {
      var s = this.path;
      if (this.hasStroke()) {
        var u = o.lineWidth, l = o.strokeNoScale ? this.getLineScale() : 1;
        if (l > 1e-10 && (this.hasFill() || (u = Math.max(u, this.strokeContainThreshold)), cT(s, u / l, e, i)))
          return !0;
      }
      if (this.hasFill())
        return vT(s, e, i);
    }
    return !1;
  }, t.prototype.dirtyShape = function() {
    this.__dirty |= en, this._rect && (this._rect = null), this._decalEl && this._decalEl.dirtyShape(), this.markRedraw();
  }, t.prototype.dirty = function() {
    this.dirtyStyle(), this.dirtyShape();
  }, t.prototype.animateShape = function(e) {
    return this.animate("shape", e);
  }, t.prototype.updateDuringAnimation = function(e) {
    e === "style" ? this.dirtyStyle() : e === "shape" ? this.dirtyShape() : this.markRedraw();
  }, t.prototype.attrKV = function(e, i) {
    e === "shape" ? this.setShape(i) : r.prototype.attrKV.call(this, e, i);
  }, t.prototype.setShape = function(e, i) {
    var n = this.shape;
    return n || (n = this.shape = {}), typeof e == "string" ? n[e] = i : O(n, e), this.dirtyShape(), this;
  }, t.prototype.shapeChanged = function() {
    return !!(this.__dirty & en);
  }, t.prototype.createStyle = function(e) {
    return yu(Hs, e);
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.shape && !i.shape && (i.shape = O({}, this.shape));
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    if (r.prototype._applyStateObj.call(this, e, i, n, a, o, s), this.__inHover !== xu) {
      var u = !(i && a), l;
      if (i && i.shape ? o ? a ? l = i.shape : (l = O({}, n.shape), O(l, i.shape)) : (l = O({}, a ? this.shape : n.shape), O(l, i.shape)) : u && (l = n.shape), l)
        if (o) {
          this.shape = O({}, this.shape);
          for (var f = {}, h = ot(l), v = 0; v < h.length; v++) {
            var c = h[v];
            typeof l[c] == "object" ? this.shape[c] = l[c] : f[c] = l[c];
          }
          this._transitionState(e, {
            shape: f
          }, s);
        } else
          this.shape = l, this.dirtyShape();
    }
  }, t.prototype._mergeStates = function(e) {
    for (var i = r.prototype._mergeStates.call(this, e), n, a = 0; a < e.length; a++) {
      var o = e[a];
      o.shape && (n = n || {}, this._mergeStyle(n, o.shape));
    }
    return n && (i.shape = n), i;
  }, t.prototype.getAnimationStyleProps = function() {
    return dT;
  }, t.prototype.isZeroArea = function() {
    return !1;
  }, t.extend = function(e) {
    var i = (function(a) {
      V(o, a);
      function o(s) {
        var u = a.call(this, s) || this;
        return e.init && e.init.call(u, s), u;
      }
      return o.prototype.getDefaultStyle = function() {
        return J(e.style);
      }, o.prototype.getDefaultShape = function() {
        return J(e.shape);
      }, o;
    })(t);
    for (var n in e)
      typeof e[n] == "function" && (i.prototype[n] = e[n]);
    return i;
  }, t.initDefaultProps = (function() {
    var e = t.prototype;
    e.type = "path", e.strokeContainThreshold = 5, e.segmentIgnoreThreshold = 0, e.subPixelOptimize = !1, e.autoBatch = !1, e.__dirty = Le | ha | en;
  })(), t;
})(lo), pT = pt({
  strokeFirst: !0,
  font: pr,
  x: 0,
  y: 0,
  textAlign: "left",
  textBaseline: "top",
  miterLimit: 2
}, Hs), Va = (function(r) {
  V(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.hasStroke = function() {
    return n0(this.style);
  }, t.prototype.hasFill = function() {
    var e = this.style, i = e.fill;
    return i != null && i !== "none";
  }, t.prototype.createStyle = function(e) {
    return yu(pT, e);
  }, t.prototype.setBoundingRect = function(e) {
    this._rect = e;
  }, t.prototype.getBoundingRect = function() {
    return this._rect || (this._rect = Kb(this.style)), this._rect;
  }, t.initDefaultProps = (function() {
    var e = t.prototype;
    e.dirtyRectTolerance = 10;
  })(), t;
})(lo);
Va.prototype.type = "tspan";
var gT = pt({
  x: 0,
  y: 0
}, Ai), mT = {
  style: pt({
    x: !0,
    y: !0,
    width: !0,
    height: !0,
    sx: !0,
    sy: !0,
    sWidth: !0,
    sHeight: !0
  }, Mu.style)
};
function yT(r) {
  return !!(r && typeof r != "string" && r.width && r.height);
}
var Be = (function(r) {
  V(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.createStyle = function(e) {
    return yu(gT, e);
  }, t.prototype._getSize = function(e) {
    var i = this.style, n = i[e];
    if (n != null)
      return n;
    var a = yT(i.image) ? i.image : this.__image;
    if (!a)
      return 0;
    var o = e === "width" ? "height" : "width", s = i[o];
    return s == null ? a[e] : a[e] / a[o] * s;
  }, t.prototype.getWidth = function() {
    return this._getSize("width");
  }, t.prototype.getHeight = function() {
    return this._getSize("height");
  }, t.prototype.getAnimationStyleProps = function() {
    return mT;
  }, t.prototype.getBoundingRect = function() {
    var e = this.style;
    return this._rect || (this._rect = new it(e.x || 0, e.y || 0, this.getWidth(), this.getHeight())), this._rect;
  }, t;
})(lo);
Be.prototype.type = "image";
function _T(r, t) {
  var e = t.x, i = t.y, n = t.width, a = t.height, o = t.r, s, u, l, f;
  n < 0 && (e = e + n, n = -n), a < 0 && (i = i + a, a = -a), typeof o == "number" ? s = u = l = f = o : o instanceof Array ? o.length === 1 ? s = u = l = f = o[0] : o.length === 2 ? (s = l = o[0], u = f = o[1]) : o.length === 3 ? (s = o[0], u = f = o[1], l = o[2]) : (s = o[0], u = o[1], l = o[2], f = o[3]) : s = u = l = f = 0;
  var h;
  s + u > n && (h = s + u, s *= n / h, u *= n / h), l + f > n && (h = l + f, l *= n / h, f *= n / h), u + l > a && (h = u + l, u *= a / h, l *= a / h), s + f > a && (h = s + f, s *= a / h, f *= a / h), r.moveTo(e + s, i), r.lineTo(e + n - u, i), u !== 0 && r.arc(e + n - u, i + u, u, -Math.PI / 2, 0), r.lineTo(e + n, i + a - l), l !== 0 && r.arc(e + n - l, i + a - l, l, 0, Math.PI / 2), r.lineTo(e + f, i + a), f !== 0 && r.arc(e + f, i + a - f, f, Math.PI / 2, Math.PI), r.lineTo(e, i + s), s !== 0 && r.arc(e + s, i + s, s, Math.PI, Math.PI * 1.5), r.closePath();
}
var ln = Math.round;
function o0(r, t, e) {
  if (t) {
    var i = t.x1, n = t.x2, a = t.y1, o = t.y2;
    r.x1 = i, r.x2 = n, r.y1 = a, r.y2 = o;
    var s = e && e.lineWidth;
    return s && (ln(i * 2) === ln(n * 2) && (r.x1 = r.x2 = wi(i, s, !0)), ln(a * 2) === ln(o * 2) && (r.y1 = r.y2 = wi(a, s, !0))), r;
  }
}
function s0(r, t, e) {
  if (t) {
    var i = t.x, n = t.y, a = t.width, o = t.height;
    r.x = i, r.y = n, r.width = a, r.height = o;
    var s = e && e.lineWidth;
    return s && (r.x = wi(i, s, !0), r.y = wi(n, s, !0), r.width = Math.max(wi(i + a, s, !1) - r.x, a === 0 ? 0 : 1), r.height = Math.max(wi(n + o, s, !1) - r.y, o === 0 ? 0 : 1)), r;
  }
}
function wi(r, t, e) {
  if (!t)
    return r;
  var i = ln(r * 2);
  return (i + ln(t)) % 2 === 0 ? i / 2 : (i + (e ? 1 : -1)) / 2;
}
var ST = /* @__PURE__ */ (function() {
  function r() {
    this.x = 0, this.y = 0, this.width = 0, this.height = 0;
  }
  return r;
})(), xT = {}, _t = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new ST();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var u = s0(xT, i, this.style);
      n = u.x, a = u.y, o = u.width, s = u.height, u.r = i.r, i = u;
    } else
      n = i.x, a = i.y, o = i.width, s = i.height;
    i.r ? _T(e, i) : e.rect(n, a, o, s);
  }, t.prototype.isZeroArea = function() {
    return !this.shape.width || !this.shape.height;
  }, t;
})(mt);
_t.prototype.type = "rect";
var Ad = {
  fill: "#000"
}, Dd = 2, Ue = {}, wT = {
  style: pt({
    fill: !0,
    stroke: !0,
    fillOpacity: !0,
    strokeOpacity: !0,
    lineWidth: !0,
    fontSize: !0,
    lineHeight: !0,
    width: !0,
    height: !0,
    textShadowColor: !0,
    textShadowBlur: !0,
    textShadowOffsetX: !0,
    textShadowOffsetY: !0,
    backgroundColor: !0,
    padding: !0,
    borderColor: !0,
    borderWidth: !0,
    borderRadius: !0
  }, Mu.style)
}, Gt = (function(r) {
  V(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i.type = "text", i._children = [], i._defaultStyle = Ad, i.attr(e), i;
  }
  return t.prototype.childrenRef = function() {
    return this._children;
  }, t.prototype.update = function() {
    r.prototype.update.call(this), this.styleChanged() && this._updateSubTexts();
    for (var e = 0; e < this._children.length; e++) {
      var i = this._children[e];
      i.zlevel = this.zlevel, i.z = this.z, i.z2 = this.z2, i.culling = this.culling, i.cursor = this.cursor, i.invisible = this.invisible;
    }
  }, t.prototype.updateTransform = function() {
    var e = this.innerTransformable;
    e ? (e.updateTransform(), e.transform && (this.transform = e.transform)) : r.prototype.updateTransform.call(this);
  }, t.prototype.getLocalTransform = function(e) {
    var i = this.innerTransformable;
    return i ? i.getLocalTransform(e) : r.prototype.getLocalTransform.call(this, e);
  }, t.prototype.getComputedTransform = function() {
    return this.__hostTarget && (this.__hostTarget.getComputedTransform(), this.__hostTarget.updateInnerText(!0)), r.prototype.getComputedTransform.call(this);
  }, t.prototype._updateSubTexts = function() {
    this._childCursor = 0, MT(this.style), this.style.rich ? this._updateRichTexts() : this._updatePlainTexts(), this._children.length = this._childCursor, this.styleUpdated();
  }, t.prototype.addSelfToZr = function(e) {
    r.prototype.addSelfToZr.call(this, e);
    for (var i = 0; i < this._children.length; i++)
      this._children[i].__zr = e;
  }, t.prototype.removeSelfFromZr = function(e) {
    r.prototype.removeSelfFromZr.call(this, e);
    for (var i = 0; i < this._children.length; i++)
      this._children[i].__zr = null;
  }, t.prototype.getBoundingRect = function() {
    if (this.styleChanged() && this._updateSubTexts(), !this._rect) {
      for (var e = new it(0, 0, 0, 0), i = this._children, n = [], a = null, o = 0; o < i.length; o++) {
        var s = i[o], u = s.getBoundingRect(), l = s.getLocalTransform(n);
        l ? (e.copy(u), e.applyTransform(l), a = a || e.clone(), a.union(e)) : (a = a || u.clone(), a.union(u));
      }
      this._rect = a || e;
    }
    return this._rect;
  }, t.prototype.setDefaultTextStyle = function(e) {
    this._defaultStyle = e || Ad;
  }, t.prototype.setTextContent = function(e) {
  }, t.prototype._mergeStyle = function(e, i) {
    if (!i)
      return e;
    var n = i.rich, a = e.rich || n && {};
    return O(e, i), n && a ? (this._mergeRich(a, n), e.rich = a) : a && (e.rich = a), e;
  }, t.prototype._mergeRich = function(e, i) {
    for (var n = ot(i), a = 0; a < n.length; a++) {
      var o = n[a];
      e[o] = e[o] || {}, O(e[o], i[o]);
    }
  }, t.prototype.getAnimationStyleProps = function() {
    return wT;
  }, t.prototype._getOrCreateChild = function(e) {
    var i = this._children[this._childCursor];
    return (!i || !(i instanceof e)) && (i = new e()), this._children[this._childCursor++] = i, i.__zr = this.__zr, i.parent = this, i;
  }, t.prototype._updatePlainTexts = function() {
    var e = this.style, i = e.font || pr, n = e.padding, a = this._defaultStyle, o = e.x || 0, s = e.y || 0, u = e.align || a.align || "left", l = e.verticalAlign || a.verticalAlign || "top";
    _d(Ue, a.overflowRect, o, s, u, l), o = Ue.baseX, s = Ue.baseY;
    var f = kd(e), h = Ub(f, e, Ue.outerWidth, Ue.outerHeight), v = Ol(e), c = !!e.backgroundColor, d = h.outerHeight, p = h.outerWidth, g = h.lines, m = h.lineHeight;
    this.isTruncated = !!h.isTruncated;
    var y = o, _ = Ci(s, h.contentHeight, l);
    if (v || n) {
      var S = wn(o, p, u), x = Ci(s, d, l);
      v && this._renderBackground(e, e, S, x, p, d);
    }
    _ += m / 2, n && (y = Od(o, u, n), l === "top" ? _ += n[0] : l === "bottom" && (_ -= n[2]));
    for (var w = 0, T = !1, C = !1, A = Ed("fill" in e ? e.fill : (C = !0, a.fill)), D = Rd("stroke" in e ? e.stroke : !c && (!a.autoStroke || C) ? (w = Dd, T = !0, a.stroke) : null), M = e.textShadowBlur > 0, L = 0; L < g.length; L++) {
      var I = this._getOrCreateChild(Va), P = I.createStyle();
      I.useStyle(P), P.text = g[L], P.x = y, P.y = _, P.textAlign = u, P.textBaseline = "middle", P.opacity = e.opacity, P.strokeFirst = !0, M && (P.shadowBlur = e.textShadowBlur || 0, P.shadowColor = e.textShadowColor || "transparent", P.shadowOffsetX = e.textShadowOffsetX || 0, P.shadowOffsetY = e.textShadowOffsetY || 0), P.stroke = D, P.fill = A, D && (P.lineWidth = e.lineWidth || w, P.lineDash = e.lineDash, P.lineDashOffset = e.lineDashOffset || 0), P.font = i, Ld(P, e), _ += m, I.setBoundingRect(th(P, h.contentWidth, h.calculatedLineHeight, T ? 0 : null));
    }
  }, t.prototype._updateRichTexts = function() {
    var e = this.style, i = this._defaultStyle, n = e.align || i.align, a = e.verticalAlign || i.verticalAlign, o = e.x || 0, s = e.y || 0;
    _d(Ue, i.overflowRect, o, s, n, a), o = Ue.baseX, s = Ue.baseY;
    var u = kd(e), l = Xb(u, e, Ue.outerWidth, Ue.outerHeight, n), f = l.width, h = l.outerWidth, v = l.outerHeight, c = e.padding;
    this.isTruncated = !!l.isTruncated;
    var d = wn(o, h, n), p = Ci(s, v, a), g = d, m = p;
    c && (g += c[3], m += c[0]);
    var y = g + f;
    Ol(e) && this._renderBackground(e, e, d, p, h, v);
    for (var _ = !!e.backgroundColor, S = 0; S < l.lines.length; S++) {
      for (var x = l.lines[S], w = x.tokens, T = w.length, C = x.lineHeight, A = x.width, D = 0, M = g, L = y, I = T - 1, P = void 0; D < T && (P = w[D], !P.align || P.align === "left"); )
        this._placeToken(P, e, C, m, M, "left", _), A -= P.width, M += P.width, D++;
      for (; I >= 0 && (P = w[I], P.align === "right"); )
        this._placeToken(P, e, C, m, L, "right", _), A -= P.width, L -= P.width, I--;
      for (M += (f - (M - g) - (y - L) - A) / 2; D <= I; )
        P = w[D], this._placeToken(P, e, C, m, M + P.width / 2, "center", _), M += P.width, D++;
      m += C;
    }
  }, t.prototype._placeToken = function(e, i, n, a, o, s, u) {
    var l = i.rich[e.styleName] || {};
    l.text = e.text;
    var f = e.verticalAlign, h = a + n / 2;
    f === "top" ? h = a + e.height / 2 : f === "bottom" && (h = a + n - e.height / 2);
    var v = !e.isLineHolder && Ol(l);
    v && this._renderBackground(l, i, s === "right" ? o - e.width : s === "center" ? o - e.width / 2 : o, h - e.height / 2, e.width, e.height);
    var c = !!l.backgroundColor, d = e.textPadding;
    d && (o = Od(o, s, d), h -= e.height / 2 - d[0] - e.innerHeight / 2);
    var p = this._getOrCreateChild(Va), g = p.createStyle();
    p.useStyle(g);
    var m = this._defaultStyle, y = !1, _ = 0, S = !1, x = Ed("fill" in l ? l.fill : "fill" in i ? i.fill : (y = !0, m.fill)), w = Rd("stroke" in l ? l.stroke : "stroke" in i ? i.stroke : !c && !u && (!m.autoStroke || y) ? (_ = Dd, S = !0, m.stroke) : null), T = l.textShadowBlur > 0 || i.textShadowBlur > 0;
    g.text = e.text, g.x = o, g.y = h, T && (g.shadowBlur = l.textShadowBlur || i.textShadowBlur || 0, g.shadowColor = l.textShadowColor || i.textShadowColor || "transparent", g.shadowOffsetX = l.textShadowOffsetX || i.textShadowOffsetX || 0, g.shadowOffsetY = l.textShadowOffsetY || i.textShadowOffsetY || 0), g.textAlign = s, g.textBaseline = "middle", g.font = e.font || pr, g.opacity = vn(l.opacity, i.opacity, 1), Ld(g, l), w && (g.lineWidth = vn(l.lineWidth, i.lineWidth, _), g.lineDash = W(l.lineDash, i.lineDash), g.lineDashOffset = i.lineDashOffset || 0, g.stroke = w), x && (g.fill = x), p.setBoundingRect(th(g, e.contentWidth, e.contentHeight, S ? 0 : null));
  }, t.prototype._renderBackground = function(e, i, n, a, o, s) {
    var u = e.backgroundColor, l = e.borderWidth, f = e.borderColor, h = u && u.image, v = u && !h, c = e.borderRadius, d = this, p, g;
    if (v || e.lineHeight || l && f) {
      p = this._getOrCreateChild(_t), p.useStyle(p.createStyle()), p.style.fill = null;
      var m = p.shape;
      m.x = n, m.y = a, m.width = o, m.height = s, m.r = c, p.dirtyShape();
    }
    if (v) {
      var y = p.style;
      y.fill = u || null, y.fillOpacity = W(e.fillOpacity, 1);
    } else if (h) {
      g = this._getOrCreateChild(Be), g.onload = function() {
        d.dirtyStyle();
      };
      var _ = g.style;
      _.image = u.image, _.x = n, _.y = a, _.width = o, _.height = s;
    }
    if (l && f) {
      var y = p.style;
      y.lineWidth = l, y.stroke = f, y.strokeOpacity = W(e.strokeOpacity, 1), y.lineDash = e.borderDash, y.lineDashOffset = e.borderDashOffset || 0, p.strokeContainThreshold = 0, p.hasFill() && p.hasStroke() && (y.strokeFirst = !0, y.lineWidth *= 2);
    }
    var S = (p || g).style;
    S.shadowBlur = e.shadowBlur || 0, S.shadowColor = e.shadowColor || "transparent", S.shadowOffsetX = e.shadowOffsetX || 0, S.shadowOffsetY = e.shadowOffsetY || 0, S.opacity = vn(e.opacity, i.opacity, 1);
  }, t.makeFont = function(e) {
    var i = "";
    return l0(e) && (i = [
      e.fontStyle,
      e.fontWeight,
      u0(e.fontSize),
      e.fontFamily || "sans-serif"
    ].join(" ")), i && qe(i) || e.textFont || e.font;
  }, t;
})(lo), bT = { left: !0, right: 1, center: 1 }, TT = { top: 1, bottom: 1, middle: 1 }, Id = ["fontStyle", "fontWeight", "fontSize", "fontFamily"];
function u0(r) {
  return typeof r == "string" && (r.indexOf("px") !== -1 || r.indexOf("rem") !== -1 || r.indexOf("em") !== -1) ? r : isNaN(+r) ? Zh + "px" : r + "px";
}
function Ld(r, t) {
  for (var e = 0; e < Id.length; e++) {
    var i = Id[e], n = t[i];
    n != null && (r[i] = n);
  }
}
function l0(r) {
  return r.fontSize != null || r.fontFamily || r.fontWeight;
}
function MT(r) {
  return Pd(r), b(r.rich, Pd), r;
}
function Pd(r) {
  if (r) {
    r.font = Gt.makeFont(r);
    var t = r.align;
    t === "middle" && (t = "center"), r.align = t == null || bT[t] ? t : "left";
    var e = r.verticalAlign;
    e === "center" && (e = "middle"), r.verticalAlign = e == null || TT[e] ? e : "top";
    var i = r.padding;
    i && (r.padding = Jh(r.padding));
  }
}
function Rd(r, t) {
  return r == null || t <= 0 || r === "transparent" || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function Ed(r) {
  return r == null || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function Od(r, t, e) {
  return t === "right" ? r - e[1] : t === "center" ? r + e[3] / 2 - e[1] / 2 : r + e[3];
}
function kd(r) {
  var t = r.text;
  return t != null && (t += ""), t;
}
function Ol(r) {
  return !!(r.backgroundColor || r.lineHeight || r.borderWidth && r.borderColor);
}
var xt = lt(), CT = function(r, t, e, i) {
  if (i) {
    var n = xt(i);
    n.dataIndex = e, n.dataType = t, n.seriesIndex = r, n.ssrType = "chart", i.type === "group" && i.traverse(function(a) {
      var o = xt(a);
      o.seriesIndex = r, o.dataIndex = e, o.dataType = t, o.ssrType = "chart";
    });
  }
}, On = "undefined", f0 = "series", h0 = Q(["tooltip", "label", "itemName", "itemId", "itemGroupId", "itemChildGroupId", "seriesName"]), le = "original", Wt = "arrayRows", Ne = "objectRows", or = "keyedColumns", Br = "typedArray", v0 = "unknown", er = "column", ki = "row", AT = [
  "getDom",
  "getZr",
  "getWidth",
  "getHeight",
  "getDevicePixelRatio",
  "dispatchAction",
  "isSSR",
  "isDisposed",
  "on",
  "off",
  "getDataURL",
  "getConnectedDataURL",
  // 'getModel',
  "getOption",
  // 'getViewOfComponentModel',
  // 'getViewOfSeriesModel',
  "getId",
  "updateLabelLayout"
], c0 = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r(t) {
      b(AT, function(e) {
        this[e] = q(t[e], t);
      }, this);
    }
    return r;
  })()
);
function DT(r, t) {
  return t.mainType === f0 ? r.getViewOfSeriesModel(t) : r.getViewOfComponentModel(t);
}
var Bd = 1, Nd = {}, d0 = lt(), pv = lt(), p0 = 0, gv = 1, mv = 2, zr = ["emphasis", "blur", "select"], Vd = ["normal", "emphasis", "blur", "select"], IT = 10, LT = 9, Di = "highlight", ms = "downplay", Gs = "select", ih = "unselect", Us = "toggleSelect", yv = "selectchanged";
function Ui(r) {
  return r != null && r !== "none";
}
function Cu(r, t, e) {
  r.onHoverStateChange && (r.hoverState || 0) !== e && r.onHoverStateChange(t), r.hoverState = e;
}
function g0(r) {
  Cu(r, "emphasis", mv);
}
function m0(r) {
  r.hoverState === mv && Cu(r, "normal", p0);
}
function _v(r) {
  Cu(r, "blur", gv);
}
function y0(r) {
  r.hoverState === gv && Cu(r, "normal", p0);
}
function PT(r) {
  r.selected = !0;
}
function RT(r) {
  r.selected = !1;
}
function zd(r, t, e) {
  t(r, e);
}
function xr(r, t, e) {
  zd(r, t, e), r.isGroup && r.traverse(function(i) {
    zd(i, t, e);
  });
}
function ET(r, t, e, i) {
  for (var n = r.style, a = {}, o = 0; o < t.length; o++) {
    var s = t[o], u = n[s];
    a[s] = u ?? (i && i[s]);
  }
  for (var o = 0; o < r.animators.length; o++) {
    var l = r.animators[o];
    l.__fromStateTransition && l.__fromStateTransition.indexOf(e) < 0 && l.targetName === "style" && l.saveTo(a, t);
  }
  return a;
}
function OT(r, t, e, i) {
  var n = e && st(e, "select") >= 0, a = !1;
  if (r instanceof mt) {
    var o = d0(r), s = n && o.selectFill || o.normalFill, u = n && o.selectStroke || o.normalStroke;
    if (Ui(s) || Ui(u)) {
      i = i || {};
      var l = i.style || {};
      l.fill === "inherit" ? (a = !0, i = O({}, i), l = O({}, l), l.fill = s) : !Ui(l.fill) && Ui(s) ? (a = !0, i = O({}, i), l = O({}, l), l.fill = Ff(s)) : !Ui(l.stroke) && Ui(u) && (a || (i = O({}, i), l = O({}, l)), l.stroke = Ff(u)), i.style = l;
    }
  }
  if (i && i.z2 == null) {
    a || (i = O({}, i));
    var f = r.z2EmphasisLift;
    i.z2 = r.z2 + (f ?? IT);
  }
  return i;
}
function kT(r, t, e) {
  if (e && e.z2 == null) {
    e = O({}, e);
    var i = r.z2SelectLift;
    e.z2 = r.z2 + (i ?? LT);
  }
  return e;
}
function BT(r, t, e) {
  var i = st(r.currentStates, t) >= 0, n = r.style.opacity, a = i ? null : ET(r, ["opacity"], t, {
    opacity: 1
  });
  e = e || {};
  var o = e.style || {};
  return o.opacity == null && (e = O({}, e), o = O({
    // Already being applied 'emphasis'. DON'T mul opacity multiple times.
    opacity: i ? n : a.opacity * 0.1
  }, o), e.style = o), e;
}
function kl(r, t) {
  var e = this.states[r];
  if (this.style) {
    if (r === "emphasis")
      return OT(this, r, t, e);
    if (r === "blur")
      return BT(this, r, e);
    if (r === "select")
      return kT(this, r, e);
  }
  return e;
}
function NT(r) {
  r.stateProxy = kl;
  var t = r.getTextContent(), e = r.getTextGuideLine();
  t && (t.stateProxy = kl), e && (e.stateProxy = kl);
}
function Fd(r, t) {
  !w0(r, t) && !r.__highByOuter && xr(r, g0);
}
function Hd(r, t) {
  !w0(r, t) && !r.__highByOuter && xr(r, m0);
}
function nh(r, t) {
  r.__highByOuter |= 1 << (t || 0), xr(r, g0);
}
function ah(r, t) {
  !(r.__highByOuter &= ~(1 << (t || 0))) && xr(r, m0);
}
function VT(r) {
  xr(r, _v);
}
function _0(r) {
  xr(r, y0);
}
function S0(r) {
  xr(r, PT);
}
function x0(r) {
  xr(r, RT);
}
function w0(r, t) {
  return r.__highDownSilentOnTouch && t.zrByTouch;
}
function b0(r) {
  var t = r.getModel(), e = [], i = [];
  t.eachComponent(function(n, a) {
    var o = pv(a), s = DT(r, a), u = n === "series";
    !u && i.push(s), o.isBlured && (s.group.traverse(function(l) {
      y0(l);
    }), u && e.push(a)), o.isBlured = !1;
  }), b(i, function(n) {
    n && n.toggleBlurSeries && n.toggleBlurSeries(e, !1, t);
  });
}
function oh(r, t, e, i) {
  var n = i.getModel();
  e = e || "coordinateSystem";
  function a(l, f) {
    for (var h = 0; h < f.length; h++) {
      var v = l.getItemGraphicEl(f[h]);
      v && _0(v);
    }
  }
  if (r != null && !(!t || t === "none")) {
    var o = n.getSeriesByIndex(r), s = o.coordinateSystem;
    s && s.master && (s = s.master);
    var u = [];
    n.eachSeries(function(l) {
      var f = o === l, h = l.coordinateSystem;
      h && h.master && (h = h.master);
      var v = h && s ? h === s : f;
      if (!// Not blur other series if blurScope series
      (e === "series" && !f || e === "coordinateSystem" && !v || t === "series" && f)) {
        var c = i.getViewOfSeriesModel(l);
        if (c.group.traverse(function(g) {
          g.__highByOuter && f && t === "self" || _v(g);
        }), ne(t))
          a(l.getData(), t);
        else if ($(t))
          for (var d = ot(t), p = 0; p < d.length; p++)
            a(l.getData(d[p]), t[d[p]]);
        u.push(l), pv(l).isBlured = !0;
      }
    }), n.eachComponent(function(l, f) {
      if (l !== "series") {
        var h = i.getViewOfComponentModel(f);
        h && h.toggleBlurSeries && h.toggleBlurSeries(u, !0, n);
      }
    });
  }
}
function sh(r, t, e) {
  if (!(r == null || t == null)) {
    var i = e.getModel().getComponent(r, t);
    if (i) {
      pv(i).isBlured = !0;
      var n = e.getViewOfComponentModel(i);
      !n || !n.focusBlurEnabled || n.group.traverse(function(a) {
        _v(a);
      });
    }
  }
}
function zT(r, t, e) {
  var i = r.seriesIndex, n = r.getData(t.dataType);
  if (n) {
    var a = uo(n, t);
    a = (N(a) ? a[0] : a) || 0;
    var o = n.getItemGraphicEl(a);
    if (!o)
      for (var s = n.count(), u = 0; !o && u < s; )
        o = n.getItemGraphicEl(u++);
    if (o) {
      var l = xt(o);
      oh(i, l.focus, l.blurScope, e);
    } else {
      var f = r.get(["emphasis", "focus"]), h = r.get(["emphasis", "blurScope"]);
      f != null && oh(i, f, h, e);
    }
  }
}
function Sv(r, t, e, i) {
  var n = {
    focusSelf: !1,
    dispatchers: null
  };
  if (r == null || r === "series" || t == null || e == null)
    return n;
  var a = i.getModel().getComponent(r, t);
  if (!a)
    return n;
  var o = i.getViewOfComponentModel(a);
  if (!o || !o.findHighDownDispatchers)
    return n;
  for (var s = o.findHighDownDispatchers(e), u, l = 0; l < s.length; l++)
    if (xt(s[l]).focus === "self") {
      u = !0;
      break;
    }
  return {
    focusSelf: u,
    dispatchers: s
  };
}
function FT(r, t, e) {
  var i = xt(r), n = Sv(i.componentMainType, i.componentIndex, i.componentHighDownName, e), a = n.dispatchers, o = n.focusSelf;
  a ? (o && sh(i.componentMainType, i.componentIndex, e), b(a, function(s) {
    return Fd(s, t);
  })) : (oh(i.seriesIndex, i.focus, i.blurScope, e), i.focus === "self" && sh(i.componentMainType, i.componentIndex, e), Fd(r, t));
}
function HT(r, t, e) {
  b0(e);
  var i = xt(r), n = Sv(i.componentMainType, i.componentIndex, i.componentHighDownName, e).dispatchers;
  n ? b(n, function(a) {
    return Hd(a, t);
  }) : Hd(r, t);
}
function GT(r, t, e) {
  if (lh(t)) {
    var i = t.dataType, n = r.getData(i), a = uo(n, t);
    N(a) || (a = [a]), r[t.type === Us ? "toggleSelect" : t.type === Gs ? "select" : "unselect"](a, i);
  }
}
function Gd(r) {
  var t = r.getAllData();
  b(t, function(e) {
    var i = e.data, n = e.type;
    i.eachItemGraphicEl(function(a, o) {
      r.isSelected(o, n) ? S0(a) : x0(a);
    });
  });
}
function UT(r) {
  var t = [];
  return r.eachSeries(function(e) {
    var i = e.getAllData();
    b(i, function(n) {
      n.data;
      var a = n.type, o = e.getSelectedDataIndices();
      if (o.length > 0) {
        var s = {
          dataIndex: o,
          seriesIndex: e.seriesIndex
        };
        a != null && (s.dataType = a), t.push(s);
      }
    });
  }), t;
}
function T0(r, t, e) {
  xv(r, !0), xr(r, NT), YT(r, t, e);
}
function WT(r) {
  xv(r, !1);
}
function M0(r, t, e, i) {
  i ? WT(r) : T0(r, t, e);
}
function YT(r, t, e) {
  var i = xt(r);
  t != null ? (i.focus = t, i.blurScope = e) : i.focus && (i.focus = null);
}
var Ud = ["emphasis", "blur", "select"], XT = {
  itemStyle: "getItemStyle",
  lineStyle: "getLineStyle",
  areaStyle: "getAreaStyle"
};
function ZT(r, t, e, i) {
  e = e || "itemStyle";
  for (var n = 0; n < Ud.length; n++) {
    var a = Ud[n], o = t.getModel([a, e]), s = r.ensureState(a);
    s.style = o[XT[e]]();
  }
}
function xv(r, t) {
  var e = t === !1, i = r;
  r.highDownSilentOnTouch && (i.__highDownSilentOnTouch = r.highDownSilentOnTouch), (!e || i.__highDownDispatcher) && (i.__highByOuter = i.__highByOuter || 0, i.__highDownDispatcher = !e);
}
function uh(r) {
  return !!(r && r.__highDownDispatcher);
}
function $T(r) {
  var t = Nd[r];
  return t == null && Bd <= 32 && (t = Nd[r] = Bd++), t;
}
function lh(r) {
  var t = r.type;
  return t === Gs || t === ih || t === Us;
}
function Wd(r) {
  var t = r.type;
  return t === Di || t === ms;
}
function qT(r) {
  var t = d0(r);
  t.normalFill = r.style.fill, t.normalStroke = r.style.stroke;
  var e = r.states.select || {};
  t.selectFill = e.style && e.style.fill || null, t.selectStroke = e.style && e.style.stroke || null;
}
var Wi = Li.CMD, KT = [[], [], []], Yd = Math.sqrt, QT = Math.atan2;
function JT(r, t) {
  if (t) {
    var e = r.data, i = r.len(), n, a, o, s, u, l, f = Wi.M, h = Wi.C, v = Wi.L, c = Wi.R, d = Wi.A, p = Wi.Q;
    for (o = 0, s = 0; o < i; ) {
      switch (n = e[o++], s = o, a = 0, n) {
        case f:
          a = 1;
          break;
        case v:
          a = 1;
          break;
        case h:
          a = 3;
          break;
        case p:
          a = 2;
          break;
        case d:
          var g = t[4], m = t[5], y = Yd(t[0] * t[0] + t[1] * t[1]), _ = Yd(t[2] * t[2] + t[3] * t[3]), S = QT(-t[1] / _, t[0] / y);
          e[o] *= y, e[o++] += g, e[o] *= _, e[o++] += m, e[o++] *= y, e[o++] *= _, e[o++] += S, e[o++] += S, o += 2, s = o;
          break;
        case c:
          l[0] = e[o++], l[1] = e[o++], be(l, l, t), e[s++] = l[0], e[s++] = l[1], l[0] += e[o++], l[1] += e[o++], be(l, l, t), e[s++] = l[0], e[s++] = l[1];
      }
      for (u = 0; u < a; u++) {
        var x = KT[u];
        x[0] = e[o++], x[1] = e[o++], be(x, x, t), e[s++] = x[0], e[s++] = x[1];
      }
    }
    r.increaseVersion();
  }
}
var Bl = Math.sqrt, Ro = Math.sin, Eo = Math.cos, Yn = Math.PI;
function Xd(r) {
  return Math.sqrt(r[0] * r[0] + r[1] * r[1]);
}
function fh(r, t) {
  return (r[0] * t[0] + r[1] * t[1]) / (Xd(r) * Xd(t));
}
function Zd(r, t) {
  return (r[0] * t[1] < r[1] * t[0] ? -1 : 1) * Math.acos(fh(r, t));
}
function $d(r, t, e, i, n, a, o, s, u, l, f) {
  var h = u * (Yn / 180), v = Eo(h) * (r - e) / 2 + Ro(h) * (t - i) / 2, c = -1 * Ro(h) * (r - e) / 2 + Eo(h) * (t - i) / 2, d = v * v / (o * o) + c * c / (s * s);
  d > 1 && (o *= Bl(d), s *= Bl(d));
  var p = (n === a ? -1 : 1) * Bl((o * o * (s * s) - o * o * (c * c) - s * s * (v * v)) / (o * o * (c * c) + s * s * (v * v))) || 0, g = p * o * c / s, m = p * -s * v / o, y = (r + e) / 2 + Eo(h) * g - Ro(h) * m, _ = (t + i) / 2 + Ro(h) * g + Eo(h) * m, S = Zd([1, 0], [(v - g) / o, (c - m) / s]), x = [(v - g) / o, (c - m) / s], w = [(-1 * v - g) / o, (-1 * c - m) / s], T = Zd(x, w);
  if (fh(x, w) <= -1 && (T = Yn), fh(x, w) >= 1 && (T = 0), T < 0) {
    var C = Math.round(T / Yn * 1e6) / 1e6;
    T = Yn * 2 + C % 2 * Yn;
  }
  f.addData(l, y, _, o, s, S, T, h, a);
}
var jT = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/ig, tM = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
function eM(r) {
  var t = new Li();
  if (!r)
    return t;
  var e = 0, i = 0, n = e, a = i, o, s = Li.CMD, u = r.match(jT);
  if (!u)
    return t;
  for (var l = 0; l < u.length; l++) {
    for (var f = u[l], h = f.charAt(0), v = void 0, c = f.match(tM) || [], d = c.length, p = 0; p < d; p++)
      c[p] = parseFloat(c[p]);
    for (var g = 0; g < d; ) {
      var m = void 0, y = void 0, _ = void 0, S = void 0, x = void 0, w = void 0, T = void 0, C = e, A = i, D = void 0, M = void 0;
      switch (h) {
        case "l":
          e += c[g++], i += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "L":
          e = c[g++], i = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "m":
          e += c[g++], i += c[g++], v = s.M, t.addData(v, e, i), n = e, a = i, h = "l";
          break;
        case "M":
          e = c[g++], i = c[g++], v = s.M, t.addData(v, e, i), n = e, a = i, h = "L";
          break;
        case "h":
          e += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "H":
          e = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "v":
          i += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "V":
          i = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "C":
          v = s.C, t.addData(v, c[g++], c[g++], c[g++], c[g++], c[g++], c[g++]), e = c[g - 2], i = c[g - 1];
          break;
        case "c":
          v = s.C, t.addData(v, c[g++] + e, c[g++] + i, c[g++] + e, c[g++] + i, c[g++] + e, c[g++] + i), e += c[g - 2], i += c[g - 1];
          break;
        case "S":
          m = e, y = i, D = t.len(), M = t.data, o === s.C && (m += e - M[D - 4], y += i - M[D - 3]), v = s.C, C = c[g++], A = c[g++], e = c[g++], i = c[g++], t.addData(v, m, y, C, A, e, i);
          break;
        case "s":
          m = e, y = i, D = t.len(), M = t.data, o === s.C && (m += e - M[D - 4], y += i - M[D - 3]), v = s.C, C = e + c[g++], A = i + c[g++], e += c[g++], i += c[g++], t.addData(v, m, y, C, A, e, i);
          break;
        case "Q":
          C = c[g++], A = c[g++], e = c[g++], i = c[g++], v = s.Q, t.addData(v, C, A, e, i);
          break;
        case "q":
          C = c[g++] + e, A = c[g++] + i, e += c[g++], i += c[g++], v = s.Q, t.addData(v, C, A, e, i);
          break;
        case "T":
          m = e, y = i, D = t.len(), M = t.data, o === s.Q && (m += e - M[D - 4], y += i - M[D - 3]), e = c[g++], i = c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "t":
          m = e, y = i, D = t.len(), M = t.data, o === s.Q && (m += e - M[D - 4], y += i - M[D - 3]), e += c[g++], i += c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "A":
          _ = c[g++], S = c[g++], x = c[g++], w = c[g++], T = c[g++], C = e, A = i, e = c[g++], i = c[g++], v = s.A, $d(C, A, e, i, w, T, _, S, x, v, t);
          break;
        case "a":
          _ = c[g++], S = c[g++], x = c[g++], w = c[g++], T = c[g++], C = e, A = i, e += c[g++], i += c[g++], v = s.A, $d(C, A, e, i, w, T, _, S, x, v, t);
          break;
      }
    }
    (h === "z" || h === "Z") && (v = s.Z, t.addData(v), e = n, i = a), o = v;
  }
  return t.toStatic(), t;
}
var C0 = (function(r) {
  V(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.applyTransform = function(e) {
  }, t;
})(mt);
function A0(r) {
  return r.setData != null;
}
function D0(r, t) {
  var e = eM(r), i = O({}, t);
  return i.buildPath = function(n) {
    var a = A0(n);
    if (a && n.canSave()) {
      n.appendPath(e);
      var o = n.getContext();
      o && n.rebuildPath(o, 1);
    } else {
      var o = a ? n.getContext() : n;
      o && e.rebuildPath(o, 1);
    }
  }, i.applyTransform = function(n) {
    JT(e, n), this.dirtyShape();
  }, i;
}
function rM(r, t) {
  return new C0(D0(r, t));
}
function iM(r, t) {
  var e = D0(r, t), i = (function(n) {
    V(a, n);
    function a(o) {
      var s = n.call(this, o) || this;
      return s.applyTransform = e.applyTransform, s.buildPath = e.buildPath, s;
    }
    return a;
  })(C0);
  return i;
}
function nM(r, t) {
  for (var e = [], i = r.length, n = 0; n < i; n++) {
    var a = r[n];
    e.push(a.getUpdatedPathProxy(!0));
  }
  var o = new mt(t);
  return o.createPathProxy(), o.buildPath = function(s) {
    if (A0(s)) {
      s.appendPath(e);
      var u = s.getContext();
      u && s.rebuildPath(u, 1);
    }
  }, o;
}
var aM = /* @__PURE__ */ (function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0;
  }
  return r;
})(), Au = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new aM();
  }, t.prototype.buildPath = function(e, i) {
    e.moveTo(i.cx + i.r, i.cy), e.arc(i.cx, i.cy, i.r, 0, Math.PI * 2);
  }, t;
})(mt);
Au.prototype.type = "circle";
var oM = /* @__PURE__ */ (function() {
  function r() {
    this.cx = 0, this.cy = 0, this.rx = 0, this.ry = 0;
  }
  return r;
})(), wv = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new oM();
  }, t.prototype.buildPath = function(e, i) {
    var n = 0.5522848, a = i.cx, o = i.cy, s = i.rx, u = i.ry, l = s * n, f = u * n;
    e.moveTo(a - s, o), e.bezierCurveTo(a - s, o - f, a - l, o - u, a, o - u), e.bezierCurveTo(a + l, o - u, a + s, o - f, a + s, o), e.bezierCurveTo(a + s, o + f, a + l, o + u, a, o + u), e.bezierCurveTo(a - l, o + u, a - s, o + f, a - s, o), e.closePath();
  }, t;
})(mt);
wv.prototype.type = "ellipse";
var I0 = Math.PI, Nl = I0 * 2, ni = Math.sin, Yi = Math.cos, sM = Math.acos, Ft = Math.atan2, qd = Math.abs, ba = Math.sqrt, ca = Math.max, We = Math.min, De = 1e-4;
function uM(r, t, e, i, n, a, o, s) {
  var u = e - r, l = i - t, f = o - n, h = s - a, v = h * u - f * l;
  if (!(v * v < De))
    return v = (f * (t - a) - h * (r - n)) / v, [r + v * u, t + v * l];
}
function Oo(r, t, e, i, n, a, o) {
  var s = r - e, u = t - i, l = (o ? a : -a) / ba(s * s + u * u), f = l * u, h = -l * s, v = r + f, c = t + h, d = e + f, p = i + h, g = (v + d) / 2, m = (c + p) / 2, y = d - v, _ = p - c, S = y * y + _ * _, x = n - a, w = v * p - d * c, T = (_ < 0 ? -1 : 1) * ba(ca(0, x * x * S - w * w)), C = (w * _ - y * T) / S, A = (-w * y - _ * T) / S, D = (w * _ + y * T) / S, M = (-w * y + _ * T) / S, L = C - g, I = A - m, P = D - g, R = M - m;
  return L * L + I * I > P * P + R * R && (C = D, A = M), {
    cx: C,
    cy: A,
    x0: -f,
    y0: -h,
    x1: C * (n / x - 1),
    y1: A * (n / x - 1)
  };
}
function lM(r) {
  var t;
  if (N(r)) {
    var e = r.length;
    if (!e)
      return r;
    e === 1 ? t = [r[0], r[0], 0, 0] : e === 2 ? t = [r[0], r[0], r[1], r[1]] : e === 3 ? t = r.concat(r[2]) : t = r;
  } else
    t = [r, r, r, r];
  return t;
}
function fM(r, t) {
  var e, i = ca(t.r, 0), n = ca(t.r0 || 0, 0), a = i > 0, o = n > 0;
  if (!(!a && !o)) {
    if (a || (i = n, n = 0), n > i) {
      var s = i;
      i = n, n = s;
    }
    var u = t.startAngle, l = t.endAngle;
    if (!(isNaN(u) || isNaN(l))) {
      var f = t.cx, h = t.cy, v = !!t.clockwise, c = qd(l - u), d = c > Nl && c % Nl;
      if (d > De && (c = d), !(i > De))
        r.moveTo(f, h);
      else if (c > Nl - De)
        r.moveTo(f + i * Yi(u), h + i * ni(u)), r.arc(f, h, i, u, l, !v), n > De && (r.moveTo(f + n * Yi(l), h + n * ni(l)), r.arc(f, h, n, l, u, v));
      else {
        var p = void 0, g = void 0, m = void 0, y = void 0, _ = void 0, S = void 0, x = void 0, w = void 0, T = void 0, C = void 0, A = void 0, D = void 0, M = void 0, L = void 0, I = void 0, P = void 0, R = i * Yi(u), E = i * ni(u), z = n * Yi(l), k = n * ni(l), X = c > De;
        if (X) {
          var H = t.cornerRadius;
          H && (e = lM(H), p = e[0], g = e[1], m = e[2], y = e[3]);
          var G = qd(i - n) / 2;
          if (_ = We(G, m), S = We(G, y), x = We(G, p), w = We(G, g), A = T = ca(_, S), D = C = ca(x, w), (T > De || C > De) && (M = i * Yi(l), L = i * ni(l), I = n * Yi(u), P = n * ni(u), c < I0)) {
            var Z = uM(R, E, I, P, M, L, z, k);
            if (Z) {
              var j = R - Z[0], K = E - Z[1], nt = M - Z[0], ht = L - Z[1], Yt = 1 / ni(sM((j * nt + K * ht) / (ba(j * j + K * K) * ba(nt * nt + ht * ht))) / 2), jt = ba(Z[0] * Z[0] + Z[1] * Z[1]);
              A = We(T, (i - jt) / (Yt + 1)), D = We(C, (n - jt) / (Yt - 1));
            }
          }
        }
        if (!X)
          r.moveTo(f + R, h + E);
        else if (A > De) {
          var Rt = We(m, A), At = We(y, A), tt = Oo(I, P, R, E, i, Rt, v), at = Oo(M, L, z, k, i, At, v);
          r.moveTo(f + tt.cx + tt.x0, h + tt.cy + tt.y0), A < T && Rt === At ? r.arc(f + tt.cx, h + tt.cy, A, Ft(tt.y0, tt.x0), Ft(at.y0, at.x0), !v) : (Rt > 0 && r.arc(f + tt.cx, h + tt.cy, Rt, Ft(tt.y0, tt.x0), Ft(tt.y1, tt.x1), !v), r.arc(f, h, i, Ft(tt.cy + tt.y1, tt.cx + tt.x1), Ft(at.cy + at.y1, at.cx + at.x1), !v), At > 0 && r.arc(f + at.cx, h + at.cy, At, Ft(at.y1, at.x1), Ft(at.y0, at.x0), !v));
        } else
          r.moveTo(f + R, h + E), r.arc(f, h, i, u, l, !v);
        if (!(n > De) || !X)
          r.lineTo(f + z, h + k);
        else if (D > De) {
          var Rt = We(p, D), At = We(g, D), tt = Oo(z, k, M, L, n, -At, v), at = Oo(R, E, I, P, n, -Rt, v);
          r.lineTo(f + tt.cx + tt.x0, h + tt.cy + tt.y0), D < C && Rt === At ? r.arc(f + tt.cx, h + tt.cy, D, Ft(tt.y0, tt.x0), Ft(at.y0, at.x0), !v) : (At > 0 && r.arc(f + tt.cx, h + tt.cy, At, Ft(tt.y0, tt.x0), Ft(tt.y1, tt.x1), !v), r.arc(f, h, n, Ft(tt.cy + tt.y1, tt.cx + tt.x1), Ft(at.cy + at.y1, at.cx + at.x1), v), Rt > 0 && r.arc(f + at.cx, h + at.cy, Rt, Ft(at.y1, at.x1), Ft(at.y0, at.x0), !v));
        } else
          r.lineTo(f + z, h + k), r.arc(f, h, n, l, u, v);
      }
      r.closePath();
    }
  }
}
var hM = /* @__PURE__ */ (function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0, this.cornerRadius = 0;
  }
  return r;
})(), kn = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new hM();
  }, t.prototype.buildPath = function(e, i) {
    fM(e, i);
  }, t.prototype.isZeroArea = function() {
    return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
  }, t;
})(mt);
kn.prototype.type = "sector";
var vM = /* @__PURE__ */ (function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.r0 = 0;
  }
  return r;
})(), bv = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new vM();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.PI * 2;
    e.moveTo(n + i.r, a), e.arc(n, a, i.r, 0, o, !1), e.moveTo(n + i.r0, a), e.arc(n, a, i.r0, 0, o, !0);
  }, t;
})(mt);
bv.prototype.type = "ring";
function cM(r, t, e, i) {
  var n = [], a = [], o = [], s = [], u, l, f, h;
  if (i) {
    f = [1 / 0, 1 / 0], h = [-1 / 0, -1 / 0];
    for (var v = 0, c = r.length; v < c; v++)
      an(f, f, r[v]), on(h, h, r[v]);
    an(f, f, i[0]), on(h, h, i[1]);
  }
  for (var v = 0, c = r.length; v < c; v++) {
    var d = r[v];
    if (e)
      u = r[v ? v - 1 : c - 1], l = r[(v + 1) % c];
    else if (v === 0 || v === c - 1) {
      n.push(Sx(r[v]));
      continue;
    } else
      u = r[v - 1], l = r[v + 1];
    xx(a, l, u), Qu(a, a, t);
    var p = Lf(d, u), g = Lf(d, l), m = p + g;
    m !== 0 && (p /= m, g /= m), Qu(o, a, -p), Qu(s, a, g);
    var y = Lc([], d, o), _ = Lc([], d, s);
    i && (on(y, y, f), an(y, y, h), on(_, _, f), an(_, _, h)), n.push(y), n.push(_);
  }
  return e && n.push(n.shift()), n;
}
function L0(r, t, e) {
  var i = t.smooth, n = t.points;
  if (n && n.length >= 2) {
    if (i) {
      var a = cM(n, i, e, t.smoothConstraint);
      r.moveTo(n[0][0], n[0][1]);
      for (var o = n.length, s = 0; s < (e ? o : o - 1); s++) {
        var u = a[s * 2], l = a[s * 2 + 1], f = n[(s + 1) % o];
        r.bezierCurveTo(u[0], u[1], l[0], l[1], f[0], f[1]);
      }
    } else {
      r.moveTo(n[0][0], n[0][1]);
      for (var s = 1, h = n.length; s < h; s++)
        r.lineTo(n[s][0], n[s][1]);
    }
    e && r.closePath();
  }
}
var dM = /* @__PURE__ */ (function() {
  function r() {
    this.points = null, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
})(), fo = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new dM();
  }, t.prototype.buildPath = function(e, i) {
    L0(e, i, !0);
  }, t;
})(mt);
fo.prototype.type = "polygon";
var pM = /* @__PURE__ */ (function() {
  function r() {
    this.points = null, this.percent = 1, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
})(), Du = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new pM();
  }, t.prototype.buildPath = function(e, i) {
    L0(e, i, !1);
  }, t;
})(mt);
Du.prototype.type = "polyline";
var gM = {}, mM = /* @__PURE__ */ (function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
  }
  return r;
})(), Fr = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new mM();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var u = o0(gM, i, this.style);
      n = u.x1, a = u.y1, o = u.x2, s = u.y2;
    } else
      n = i.x1, a = i.y1, o = i.x2, s = i.y2;
    var l = i.percent;
    l !== 0 && (e.moveTo(n, a), l < 1 && (o = n * (1 - l) + o * l, s = a * (1 - l) + s * l), e.lineTo(o, s));
  }, t.prototype.pointAt = function(e) {
    var i = this.shape;
    return [
      i.x1 * (1 - e) + i.x2 * e,
      i.y1 * (1 - e) + i.y2 * e
    ];
  }, t;
})(mt);
Fr.prototype.type = "line";
var te = [], yM = /* @__PURE__ */ (function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.cpx1 = 0, this.cpy1 = 0, this.percent = 1;
  }
  return r;
})();
function Kd(r, t, e) {
  var i = r.cpx2, n = r.cpy2;
  return i != null || n != null ? [
    (e ? Wc : $t)(r.x1, r.cpx1, r.cpx2, r.x2, t),
    (e ? Wc : $t)(r.y1, r.cpy1, r.cpy2, r.y2, t)
  ] : [
    (e ? Yc : ee)(r.x1, r.cpx1, r.x2, t),
    (e ? Yc : ee)(r.y1, r.cpy1, r.y2, t)
  ];
}
var Tv = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new yM();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.x1, a = i.y1, o = i.x2, s = i.y2, u = i.cpx1, l = i.cpy1, f = i.cpx2, h = i.cpy2, v = i.percent;
    v !== 0 && (e.moveTo(n, a), f == null || h == null ? (v < 1 && (Es(n, u, o, v, te), u = te[1], o = te[2], Es(a, l, s, v, te), l = te[1], s = te[2]), e.quadraticCurveTo(u, l, o, s)) : (v < 1 && (Rs(n, u, f, o, v, te), u = te[1], f = te[2], o = te[3], Rs(a, l, h, s, v, te), l = te[1], h = te[2], s = te[3]), e.bezierCurveTo(u, l, f, h, o, s)));
  }, t.prototype.pointAt = function(e) {
    return Kd(this.shape, e, !1);
  }, t.prototype.tangentAt = function(e) {
    var i = Kd(this.shape, e, !0);
    return Mx(i, i);
  }, t;
})(mt);
Tv.prototype.type = "bezier-curve";
var _M = /* @__PURE__ */ (function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
  }
  return r;
})(), Iu = (function(r) {
  V(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new _M();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.max(i.r, 0), s = i.startAngle, u = i.endAngle, l = i.clockwise, f = Math.cos(s), h = Math.sin(s);
    e.moveTo(f * o + n, h * o + a), e.arc(n, a, o, s, u, !l);
  }, t;
})(mt);
Iu.prototype.type = "arc";
var P0 = (function(r) {
  V(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.type = "compound", e;
  }
  return t.prototype._updatePathDirty = function() {
    for (var e = this.shape.paths, i = this.shapeChanged(), n = 0; n < e.length; n++)
      i = i || e[n].shapeChanged();
    i && this.dirtyShape();
  }, t.prototype.beforeBrush = function() {
    this._updatePathDirty();
    for (var e = this.shape.paths || [], i = this.getGlobalScale(), n = 0; n < e.length; n++)
      e[n].path || e[n].createPathProxy(), e[n].path.setScale(i[0], i[1], e[n].segmentIgnoreThreshold);
  }, t.prototype.buildPath = function(e, i) {
    for (var n = i.paths || [], a = 0; a < n.length; a++)
      n[a].buildPath(e, n[a].shape, !0);
  }, t.prototype.afterBrush = function() {
    for (var e = this.shape.paths || [], i = 0; i < e.length; i++)
      e[i].pathUpdated();
  }, t.prototype.getBoundingRect = function() {
    return this._updatePathDirty.call(this), mt.prototype.getBoundingRect.call(this);
  }, t;
})(mt), R0 = (function() {
  function r(t) {
    this.colorStops = t || [];
  }
  return r.prototype.addColorStop = function(t, e) {
    this.colorStops.push({
      offset: t,
      color: e
    });
  }, r;
})(), E0 = (function(r) {
  V(t, r);
  function t(e, i, n, a, o, s) {
    var u = r.call(this, o) || this;
    return u.x = e ?? 0, u.y = i ?? 0, u.x2 = n ?? 1, u.y2 = a ?? 0, u.type = "linear", u.global = s || !1, u;
  }
  return t;
})(R0), SM = (function(r) {
  V(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this, a) || this;
    return s.x = e ?? 0.5, s.y = i ?? 0.5, s.r = n ?? 0.5, s.type = "radial", s.global = o || !1, s;
  }
  return t;
})(R0), Vl = Math.min, xM = Math.max, ko = Math.abs, ai = [0, 0], oi = [0, 0], Ot = cy(), Bo = Ot.minTv, No = Ot.maxTv, O0 = (function() {
  function r(t, e) {
    this._corners = [], this._axes = [], this._origin = [0, 0];
    for (var i = 0; i < 4; i++)
      this._corners[i] = new gt();
    for (var i = 0; i < 2; i++)
      this._axes[i] = new gt();
    t && this.fromBoundingRect(t, e);
  }
  return r.prototype.fromBoundingRect = function(t, e) {
    var i = this._corners, n = this._axes, a = t.x, o = t.y, s = a + t.width, u = o + t.height;
    if (i[0].set(a, o), i[1].set(s, o), i[2].set(s, u), i[3].set(a, u), e)
      for (var l = 0; l < 4; l++)
        i[l].transform(e);
    gt.sub(n[0], i[1], i[0]), gt.sub(n[1], i[3], i[0]), n[0].normalize(), n[1].normalize();
    for (var l = 0; l < 2; l++)
      this._origin[l] = n[l].dot(i[0]);
  }, r.prototype.intersect = function(t, e, i) {
    var n = !0, a = !e;
    return e && gt.set(e, 0, 0), Ot.reset(i, !a), !this._intersectCheckOneSide(this, t, a, 1) && (n = !1, a) || !this._intersectCheckOneSide(t, this, a, -1) && (n = !1, a) || !a && !Ot.negativeSize && gt.copy(e, n ? Ot.useDir ? Ot.dirMinTv : Bo : No), n;
  }, r.prototype._intersectCheckOneSide = function(t, e, i, n) {
    for (var a = !0, o = 0; o < 2; o++) {
      var s = t._axes[o];
      if (t._getProjMinMaxOnAxis(o, t._corners, ai), t._getProjMinMaxOnAxis(o, e._corners, oi), Ot.negativeSize || ai[1] < oi[0] || ai[0] > oi[1]) {
        if (a = !1, Ot.negativeSize || i)
          return a;
        var u = ko(oi[0] - ai[1]), l = ko(ai[0] - oi[1]);
        Vl(u, l) > No.len() && (u < l ? gt.scale(No, s, -u * n) : gt.scale(No, s, l * n));
      } else if (!i) {
        var u = ko(oi[0] - ai[1]), l = ko(ai[0] - oi[1]);
        (Ot.useDir || Vl(u, l) < Bo.len()) && ((u < l || !Ot.bidirectional) && (gt.scale(Bo, s, u * n), Ot.useDir && Ot.calcDirMTV()), (u >= l || !Ot.bidirectional) && (gt.scale(Bo, s, -l * n), Ot.useDir && Ot.calcDirMTV()));
      }
    }
    return a;
  }, r.prototype._getProjMinMaxOnAxis = function(t, e, i) {
    for (var n = this._axes[t], a = this._origin, o = e[0].dot(n) + a[t], s = o, u = o, l = 1; l < e.length; l++) {
      var f = e[l].dot(n) + a[t];
      s = Vl(f, s), u = xM(f, u);
    }
    i[0] = s + Ot.touchThreshold, i[1] = u - Ot.touchThreshold, Ot.negativeSize = i[1] < i[0];
  }, r;
})(), wM = 1, bM = [], TM = (function(r) {
  V(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.notClear = !0, e.incremental = wM, e._displayables = [], e._temporaryDisplayables = [], e._cursor = 0, e;
  }
  return t.prototype.traverse = function(e, i) {
    e.call(i, this);
  }, t.prototype.useStyle = function() {
    this.style = {};
  }, t.prototype._useHoverStyle = function() {
    this.__hoverStyle = null;
  }, t.prototype.getCursor = function() {
    return this._cursor;
  }, t.prototype.innerAfterBrush = function() {
    this._cursor = this._displayables.length;
  }, t.prototype.clearDisplaybles = function() {
    this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.markRedraw(), this.notClear = !1;
  }, t.prototype.clearTemporalDisplayables = function() {
    this._temporaryDisplayables = [];
  }, t.prototype.addDisplayable = function(e, i) {
    i ? this._temporaryDisplayables.push(e) : this._displayables.push(e), this.markRedraw();
  }, t.prototype.addDisplayables = function(e, i) {
    i = i || !1;
    for (var n = 0; n < e.length; n++)
      this.addDisplayable(e[n], i);
  }, t.prototype.getDisplayables = function() {
    return this._displayables;
  }, t.prototype.getTemporalDisplayables = function() {
    return this._temporaryDisplayables;
  }, t.prototype.eachPendingDisplayable = function(e) {
    for (var i = this._cursor; i < this._displayables.length; i++)
      e && e(this._displayables[i]);
    for (var i = 0; i < this._temporaryDisplayables.length; i++)
      e && e(this._temporaryDisplayables[i]);
  }, t.prototype.update = function() {
    this.updateTransform();
    for (var e = this._cursor; e < this._displayables.length; e++) {
      var i = this._displayables[e];
      i.parent = this, i.update(), i.parent = null;
    }
    for (var e = 0; e < this._temporaryDisplayables.length; e++) {
      var i = this._temporaryDisplayables[e];
      i.parent = this, i.update(), i.parent = null;
    }
  }, t.prototype.getBoundingRect = function() {
    if (!this._rect) {
      for (var e = new it(1 / 0, 1 / 0, -1 / 0, -1 / 0), i = 0; i < this._displayables.length; i++) {
        var n = this._displayables[i], a = n.getBoundingRect().clone();
        n.needLocalTransform() && a.applyTransform(n.getLocalTransform(bM)), e.union(a);
      }
      this._rect = e;
    }
    return this._rect;
  }, t.prototype.contain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect();
    if (a.contain(n[0], n[1]))
      for (var o = 0; o < this._displayables.length; o++) {
        var s = this._displayables[o];
        if (s.contain(e, i))
          return !0;
      }
    return !1;
  }, t;
})(lo), MM = lt();
function CM(r, t, e, i, n) {
  var a;
  if (t && t.ecModel) {
    var o = t.ecModel.getUpdatePayload();
    a = o && o.animation;
  }
  var s = t && t.isAnimationEnabled(), u = r === "update";
  if (s) {
    var l = void 0, f = void 0, h = void 0;
    i ? (l = W(i.duration, 200), f = W(i.easing, "cubicOut"), h = 0) : (l = t.getShallow(u ? "animationDurationUpdate" : "animationDuration"), f = t.getShallow(u ? "animationEasingUpdate" : "animationEasing"), h = t.getShallow(u ? "animationDelayUpdate" : "animationDelay")), a && (a.duration != null && (l = a.duration), a.easing != null && (f = a.easing), a.delay != null && (h = a.delay)), et(h) && (h = h(e, n)), et(l) && (l = l(e));
    var v = {
      duration: l || 0,
      delay: h,
      easing: f
    };
    return v;
  } else
    return null;
}
function Mv(r, t, e, i, n, a, o) {
  var s = !1, u;
  et(n) ? (o = a, a = n, n = null) : $(n) && (a = n.cb, o = n.during, s = n.isFrom, u = n.removeOpt, n = n.dataIndex);
  var l = r === "leave";
  l || t.stopAnimation("leave");
  var f = CM(r, i, n, l ? u || {} : null, i && i.getAnimationDelayParams ? i.getAnimationDelayParams(t, n) : null);
  if (f && f.duration > 0) {
    var h = f.duration, v = f.delay, c = f.easing, d = {
      duration: h,
      delay: v || 0,
      easing: c,
      done: a,
      force: !!a || !!o,
      // Set to final state in update/init animation.
      // So the post processing based on the path shape can be done correctly.
      setToFinal: !l,
      scope: r,
      during: o
    };
    s ? t.animateFrom(e, d) : t.animateTo(e, d);
  } else
    t.stopAnimation(), !s && t.attr(e), o && o(1), a && a();
}
function Hr(r, t, e, i, n, a) {
  Mv("update", r, t, e, i, n, a);
}
function za(r, t, e, i, n, a) {
  Mv("enter", r, t, e, i, n, a);
}
function Ta(r) {
  if (!r.__zr)
    return !0;
  for (var t = 0; t < r.animators.length; t++) {
    var e = r.animators[t];
    if (e.scope === "leave")
      return !0;
  }
  return !1;
}
function k0(r, t, e, i, n, a) {
  Ta(r) || Mv("leave", r, t, e, i, n, a);
}
function Qd(r, t, e, i) {
  r.removeTextContent(), r.removeTextGuideLine(), k0(r, {
    style: {
      opacity: 0
    }
  }, t, e, i);
}
function ys(r, t, e) {
  function i() {
    r.parent && r.parent.remove(r);
  }
  r.isGroup ? r.traverse(function(n) {
    n.isGroup || Qd(n, t, e, i);
  }) : Qd(r, t, e, i);
}
function AM(r) {
  MM(r).oldStyle = r.style;
}
var hh = {}, yi = ["x", "y"], Fa = ["width", "height"], B0 = 0, N0 = 1, Cv = 2;
function DM(r) {
  return mt.extend(r);
}
var IM = iM;
function LM(r, t) {
  return IM(r, t);
}
function Ve(r, t) {
  hh[r] = t;
}
function PM(r) {
  if (hh.hasOwnProperty(r))
    return hh[r];
}
function Av(r, t, e, i) {
  var n = rM(r, t);
  return e && (i === "center" && (e = z0(e, n.getBoundingRect())), F0(n, e)), n;
}
function V0(r, t, e) {
  var i = new Be({
    style: {
      image: r,
      x: t.x,
      y: t.y,
      width: t.width,
      height: t.height
    },
    onload: function(n) {
      if (e === "center") {
        var a = {
          width: n.width,
          height: n.height
        };
        i.setStyle(z0(t, a));
      }
    }
  });
  return i;
}
function z0(r, t) {
  var e = t.width / t.height, i = r.height * e, n;
  i <= r.width ? n = r.height : (i = r.width, n = i / e);
  var a = r.x + r.width / 2, o = r.y + r.height / 2;
  return {
    x: a - i / 2,
    y: o - n / 2,
    width: i,
    height: n
  };
}
var RM = nM;
function F0(r, t) {
  if (r.applyTransform) {
    var e = r.getBoundingRect(), i = e.calculateTransform(t);
    r.applyTransform(i);
  }
}
function Ha(r, t) {
  return o0(r, r, {
    lineWidth: t
  }), r;
}
function EM(r, t) {
  return s0(r, r, t), r;
}
var OM = wi;
function Ma(r, t) {
  for (var e = io([]); r && r !== t; )
    _a(e, r.getLocalTransform(), e), r = r.parent;
  return e;
}
function Nr(r, t, e) {
  return t && !ne(t) && (t = ao.getLocalTransform(t)), e && (t = no([], t)), be([], r, t);
}
function Dv(r, t, e) {
  var i = t[4] === 0 || t[5] === 0 || t[0] === 0 ? 1 : Ct(2 * t[4] / t[0]), n = t[4] === 0 || t[5] === 0 || t[2] === 0 ? 1 : Ct(2 * t[4] / t[2]), a = [r === "left" ? -i : r === "right" ? i : 0, r === "top" ? -n : r === "bottom" ? n : 0];
  return a = Nr(a, t, e), Ct(a[0]) > Ct(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
}
function Jd(r) {
  return !r.isGroup;
}
function kM(r) {
  return r.shape != null;
}
function H0(r, t, e) {
  if (!r || !t)
    return;
  function i(o) {
    var s = {};
    return o.traverse(function(u) {
      Jd(u) && u.anid && (s[u.anid] = u);
    }), s;
  }
  function n(o) {
    var s = {
      x: o.x,
      y: o.y,
      rotation: o.rotation
    };
    return kM(o) && (s.shape = J(o.shape)), s;
  }
  var a = i(r);
  t.traverse(function(o) {
    if (Jd(o) && o.anid) {
      var s = a[o.anid];
      if (s) {
        var u = n(o);
        o.attr(n(s)), Hr(o, u, e, xt(o).dataIndex);
      }
    }
  });
}
function BM(r, t) {
  return Y(r, function(e) {
    var i = e[0];
    i = ut(i, t.x), i = Vt(i, t.x + t.width);
    var n = e[1];
    return n = ut(n, t.y), n = Vt(n, t.y + t.height), [i, n];
  });
}
function NM(r, t) {
  var e = ut(r.x, t.x), i = Vt(r.x + r.width, t.x + t.width), n = ut(r.y, t.y), a = Vt(r.y + r.height, t.y + t.height);
  if (i >= e && a >= n)
    return {
      x: e,
      y: n,
      width: i - e,
      height: a - n
    };
}
function G0(r, t, e) {
  var i = O({
    rectHover: !0
  }, t), n = i.style = {
    strokeNoScale: !0
  };
  if (e = e || {
    x: -1,
    y: -1,
    width: 2,
    height: 2
  }, r)
    return r.indexOf("image://") === 0 ? (n.image = r.slice(8), pt(n, e), new Be(i)) : Av(r.replace("path://", ""), i, e, "center");
}
function VM(r, t, e, i, n) {
  for (var a = 0, o = n[n.length - 1]; a < n.length; a++) {
    var s = n[a];
    if (U0(r, t, e, i, s[0], s[1], o[0], o[1]))
      return !0;
    o = s;
  }
}
function U0(r, t, e, i, n, a, o, s) {
  var u = e - r, l = i - t, f = o - n, h = s - a, v = zl(f, h, u, l);
  if (zM(v))
    return !1;
  var c = r - n, d = t - a, p = zl(c, d, u, l) / v;
  if (p < 0 || p > 1)
    return !1;
  var g = zl(c, d, f, h) / v;
  return !(g < 0 || g > 1);
}
function zl(r, t, e, i) {
  return r * i - e * t;
}
function zM(r) {
  return r <= 1e-6 && r >= -1e-6;
}
function Ws(r, t, e, i, n) {
  return t == null || (wt(t) ? St[0] = St[1] = St[2] = St[3] = t : (St[0] = t[0], St[1] = t[1], St[2] = t[2], St[3] = t[3]), i && (St[0] = ut(0, St[0]), St[1] = ut(0, St[1]), St[2] = ut(0, St[2]), St[3] = ut(0, St[3])), e && (St[0] = -St[0], St[1] = -St[1], St[2] = -St[2], St[3] = -St[3]), jd(r, St, "x", "width", 3, 1, n && n[0] || 0), jd(r, St, "y", "height", 0, 2, n && n[1] || 0)), r;
}
var St = [0, 0, 0, 0];
function jd(r, t, e, i, n, a, o) {
  var s = t[a] + t[n], u = r[i];
  r[i] += s, o = ut(0, Vt(o, u)), r[i] < o ? (r[i] = o, r[e] += t[n] >= 0 ? -t[n] : t[a] >= 0 ? u + t[a] : Ct(s) > 1e-8 ? (u - o) * t[n] / s : 0) : r[e] -= t[n];
}
function Iv(r) {
  var t = r.itemTooltipOption, e = r.componentModel, i = r.itemName, n = F(t) ? {
    formatter: t
  } : t, a = e.mainType, o = e.componentIndex, s = {
    componentType: a,
    name: i,
    $vars: ["name"]
  };
  s[a + "Index"] = o;
  var u = r.formatterParamsExtra;
  u && b(ot(u), function(f) {
    ie(s, f) || (s[f] = u[f], s.$vars.push(f));
  });
  var l = xt(r.el);
  l.componentMainType = a, l.componentIndex = o, l.tooltipConfig = {
    name: i,
    option: pt({
      content: i,
      encodeHTMLContent: !0,
      formatterParams: s
    }, n)
  };
}
function vh(r, t) {
  var e;
  r.isGroup && (e = t(r)), e || r.traverse(t);
}
function Lu(r, t) {
  if (r)
    if (N(r))
      for (var e = 0; e < r.length; e++)
        vh(r[e], t);
    else
      vh(r, t);
}
function Lv(r) {
  return !r || Ct(r[1]) < Vo && Ct(r[2]) < Vo || Ct(r[0]) < Vo && Ct(r[3]) < Vo;
}
var Vo = 1e-5;
function Ga(r, t) {
  return r ? it.copy(r, t) : t.clone();
}
function Pv(r, t) {
  return t ? tv(r || Qe(), t) : void 0;
}
function Ua(r) {
  return {
    z: r.get("z") || 0,
    zlevel: r.get("zlevel") || 0
  };
}
function FM(r) {
  var t = -1 / 0, e = 1 / 0;
  vh(r, function(a) {
    i(a), i(a.getTextContent()), i(a.getTextGuideLine());
  });
  function i(a) {
    if (!(!a || a.isGroup)) {
      var o = a.currentStates;
      if (o.length)
        for (var s = 0; s < o.length; s++)
          n(a.states[o[s]]);
      n(a);
    }
  }
  function n(a) {
    if (a) {
      var o = a.z2;
      o > t && (t = o), o < e && (e = o);
    }
  }
  return e > t && (e = t = 0), {
    min: e,
    max: t
  };
}
function W0(r, t, e) {
  Y0(r, t, e, -1 / 0);
}
function Y0(r, t, e, i) {
  if (r.ignoreModelZ)
    return i;
  var n = r.getTextContent(), a = r.getTextGuideLine(), o = r.isGroup;
  if (o)
    for (var s = r.childrenRef(), u = 0; u < s.length; u++)
      i = ut(Y0(s[u], t, e, i), i);
  else
    r.z = t, r.zlevel = e, i = ut(r.z2 || 0, i);
  if (n && (n.z = t, n.zlevel = e, isFinite(i) && (n.z2 = i + 2)), a) {
    var l = r.textGuideLineConfig;
    a.z = t, a.zlevel = e, isFinite(i) && (a.z2 = i + (l && l.showAbove ? 1 : -1));
  }
  return i;
}
function HM(r) {
  return r.animation = {
    duration: 0
  }, r;
}
function GM(r, t) {
  return t ? tv(da.transform, t) : io(da.transform), da.decomposeTransform(), Oa(r, da), r;
}
var da = new ao();
da.transform = Qe();
function UM(r) {
  var t = r.getZr().painter;
  return t.getType() === "canvas" ? t : null;
}
Ve("circle", Au);
Ve("ellipse", wv);
Ve("sector", kn);
Ve("ring", bv);
Ve("polygon", fo);
Ve("polyline", Du);
Ve("rect", _t);
Ve("line", Fr);
Ve("bezierCurve", Tv);
Ve("arc", Iu);
const WM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Arc: Iu,
  BezierCurve: Tv,
  BoundingRect: it,
  Circle: Au,
  CompoundPath: P0,
  Ellipse: wv,
  Group: kt,
  HOVER_LAYER_FOR_INCREMENTAL: Cv,
  HOVER_LAYER_FROM_THRESHOLD: N0,
  HOVER_LAYER_NO: B0,
  Image: Be,
  IncrementalDisplayable: TM,
  Line: Fr,
  LinearGradient: E0,
  OrientedBoundingRect: O0,
  Path: mt,
  Point: gt,
  Polygon: fo,
  Polyline: Du,
  RadialGradient: SM,
  Rect: _t,
  Ring: bv,
  Sector: kn,
  Text: Gt,
  WH: Fa,
  XY: yi,
  applyTransform: Nr,
  calcZ2Range: FM,
  clipPointsByRect: BM,
  clipRectByRect: NM,
  createIcon: G0,
  decomposeTransform: GM,
  ensureCopyRect: Ga,
  ensureCopyTransform: Pv,
  expandOrShrinkRect: Ws,
  extendPath: LM,
  extendShape: DM,
  getCurrentCanvasPainter: UM,
  getShapeClass: PM,
  getTransform: Ma,
  groupTransition: H0,
  initProps: za,
  isBoundingRectAxisAligned: Lv,
  isElementRemoved: Ta,
  lineLineIntersect: U0,
  linePolygonIntersect: VM,
  makeImage: V0,
  makePath: Av,
  mergePath: RM,
  payloadDisableAnimation: HM,
  registerShape: Ve,
  removeElement: k0,
  removeElementWithFadeOut: ys,
  resizePath: F0,
  retrieveZInfo: Ua,
  setTooltipConfig: Iv,
  subPixelOptimize: OM,
  subPixelOptimizeLine: Ha,
  subPixelOptimizeRect: EM,
  transformDirection: Dv,
  traverseElements: Lu,
  traverseUpdateZ: W0,
  updateProps: Hr
}, Symbol.toStringTag, { value: "Module" }));
var Pu = {};
function YM(r, t) {
  for (var e = 0; e < zr.length; e++) {
    var i = zr[e], n = t[i], a = r.ensureState(i);
    a.style = a.style || {}, a.style.text = n;
  }
  var o = r.currentStates.slice();
  r.clearStates(!0), r.setStyle({
    text: t.normal
  }), r.useStates(o, !0);
}
function tp(r, t, e) {
  var i = r.labelFetcher, n = r.labelDataIndex, a = r.labelDimIndex, o = t.normal, s;
  i && (s = i.getFormattedLabel(n, "normal", null, a, o && o.get("formatter"), e != null ? {
    interpolatedValue: e
  } : null)), s == null && (s = et(r.defaultText) ? r.defaultText(n, r, e) : r.defaultText);
  for (var u = {
    normal: s
  }, l = 0; l < zr.length; l++) {
    var f = zr[l], h = t[f];
    u[f] = W(i ? i.getFormattedLabel(n, f, null, a, h && h.get("formatter")) : null, s);
  }
  return u;
}
function X0(r, t, e, i) {
  e = e || Pu;
  for (var n = r instanceof Gt, a = !1, o = 0; o < Vd.length; o++) {
    var s = t[Vd[o]];
    if (s && s.getShallow("show")) {
      a = !0;
      break;
    }
  }
  var u = n ? r : r.getTextContent();
  if (a) {
    n || (u || (u = new Gt(), r.setTextContent(u)), r.stateProxy && (u.stateProxy = r.stateProxy));
    var l = tp(e, t), f = t.normal, h = !!f.getShallow("show"), v = Ee(f, i, e, !1, !n);
    v.text = l.normal, n || r.setTextConfig(ep(f, e, !1));
    for (var o = 0; o < zr.length; o++) {
      var c = zr[o], s = t[c];
      if (s) {
        var d = u.ensureState(c), p = !!W(s.getShallow("show"), h);
        if (p !== h && (d.ignore = !p), d.style = Ee(s, i, e, !0, !n), d.style.text = l[c], !n) {
          var g = r.ensureState(c);
          g.textConfig = ep(s, e, !0);
        }
      }
    }
    u.silent = !!f.getShallow("silent"), u.style.x != null && (v.x = u.style.x), u.style.y != null && (v.y = u.style.y), u.ignore = !h, u.useStyle(v), u.dirty(), e.enableTextSetter && (Rv(u).setLabelText = function(m) {
      var y = tp(e, t, m);
      YM(u, y);
    });
  } else u && (u.ignore = !0);
  r.dirty();
}
function ch(r, t) {
  t = t || "label";
  for (var e = {
    normal: r.getModel(t)
  }, i = 0; i < zr.length; i++) {
    var n = zr[i];
    e[n] = r.getModel([n, t]);
  }
  return e;
}
function Ee(r, t, e, i, n) {
  var a = {};
  return XM(a, r, e, i, n), t && O(a, t), a;
}
function ep(r, t, e) {
  t = t || {};
  var i = {}, n, a = r.getShallow("rotate"), o = W(r.getShallow("distance"), e ? null : 5), s = r.getShallow("offset");
  return n = r.getShallow("position") || (e ? null : "inside"), n === "outside" && (n = t.defaultOutsidePosition || "top"), n != null && (i.position = n), s != null && (i.offset = s), a != null && (a *= Math.PI / 180, i.rotation = a), o != null && (i.distance = o), i.outsideFill = r.get("color") === "inherit" ? t.inheritColor || null : "auto", t.autoOverflowArea != null && (i.autoOverflowArea = t.autoOverflowArea), t.layoutRect != null && (i.layoutRect = t.layoutRect), i;
}
function XM(r, t, e, i, n) {
  e = e || Pu;
  var a = t.ecModel, o = a && a.option.textStyle, s = ZM(t), u;
  if (s) {
    u = {};
    var l = "richInheritPlainLabel", f = W(t.get(l), a ? a.get(l) : void 0);
    for (var h in s)
      if (s.hasOwnProperty(h)) {
        var v = t.getModel(["rich", h]);
        ap(u[h] = {}, v, o, t, f, e, i, n, !1, !0);
      }
  }
  u && (r.rich = u);
  var c = t.get("overflow");
  c && (r.overflow = c);
  var d = t.get("lineOverflow");
  d && (r.lineOverflow = d);
  var p = r, g = t.get("minMargin");
  if (g != null)
    g = wt(g) ? g / 2 : 0, p.margin = [g, g, g, g], p.__marginType = fn.minMargin;
  else {
    var m = t.get("textMargin");
    m != null && (p.margin = Jh(m), p.__marginType = fn.textMargin);
  }
  ap(r, t, o, null, null, e, i, n, !0, !1);
}
function ZM(r) {
  for (var t; r && r !== r.ecModel; ) {
    var e = (r.option || Pu).rich;
    if (e) {
      t = t || {};
      for (var i = ot(e), n = 0; n < i.length; n++) {
        var a = i[n];
        t[a] = 1;
      }
    }
    r = r.parentModel;
  }
  return t;
}
var rp = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], ip = ["align", "lineHeight", "width", "height", "tag", "verticalAlign", "ellipsis"], np = ["padding", "borderWidth", "borderRadius", "borderDashOffset", "backgroundColor", "borderColor", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"];
function ap(r, t, e, i, n, a, o, s, u, l) {
  e = !o && e || Pu;
  var f = a && a.inheritColor, h = t.getShallow("color"), v = t.getShallow("textBorderColor"), c = W(t.getShallow("opacity"), e.opacity);
  (h === "inherit" || h === "auto") && (f ? h = f : h = null), (v === "inherit" || v === "auto") && (f ? v = f : v = null), s || (h = h || e.color, v = v || e.textBorderColor), h != null && (r.fill = h), v != null && (r.stroke = v);
  var d = W(t.getShallow("textBorderWidth"), e.textBorderWidth);
  d != null && (r.lineWidth = d);
  var p = W(t.getShallow("textBorderType"), e.textBorderType);
  p != null && (r.lineDash = p);
  var g = W(t.getShallow("textBorderDashOffset"), e.textBorderDashOffset);
  g != null && (r.lineDashOffset = g), !o && c == null && !l && (c = a && a.defaultOpacity), c != null && (r.opacity = c), !o && !s && r.fill == null && a.inheritColor && (r.fill = a.inheritColor);
  for (var m = 0; m < rp.length; m++) {
    var y = rp[m], _ = n !== !1 && i ? vn(t.getShallow(y), i.getShallow(y), e[y]) : W(t.getShallow(y), e[y]);
    _ != null && (r[y] = _);
  }
  for (var m = 0; m < ip.length; m++) {
    var y = ip[m], _ = t.getShallow(y);
    _ != null && (r[y] = _);
  }
  if (r.verticalAlign == null) {
    var S = t.getShallow("baseline");
    S != null && (r.verticalAlign = S);
  }
  if (!u || !a.disableBox) {
    for (var m = 0; m < np.length; m++) {
      var y = np[m], _ = t.getShallow(y);
      _ != null && (r[y] = _);
    }
    var x = t.getShallow("borderType");
    x != null && (r.borderDash = x), (r.backgroundColor === "auto" || r.backgroundColor === "inherit") && f && (r.backgroundColor = f), (r.borderColor === "auto" || r.borderColor === "inherit") && f && (r.borderColor = f);
  }
}
function $M(r, t) {
  var e = t && t.getModel("textStyle");
  return qe([
    // FIXME in node-canvas fontWeight is before fontStyle
    r.fontStyle || e && e.getShallow("fontStyle") || "",
    r.fontWeight || e && e.getShallow("fontWeight") || "",
    (r.fontSize || e && e.getShallow("fontSize") || 12) + "px",
    r.fontFamily || e && e.getShallow("fontFamily") || "sans-serif"
  ].join(" "));
}
var Rv = lt();
function qM(r, t, e, i) {
  if (r) {
    var n = Rv(r);
    n.prevValue = n.value, n.value = e;
    var a = t.normal;
    n.valueAnimation = a.get("valueAnimation"), n.valueAnimation && (n.precision = a.get("precision"), n.defaultInterpolatedText = i, n.statesModels = t);
  }
}
var fn = {
  minMargin: 1,
  textMargin: 2
}, KM = ["textStyle", "color"], Fl = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "padding", "lineHeight", "rich", "width", "height", "overflow"], Hl = new Gt(), QM = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getTextColor = function(t) {
      var e = this.ecModel;
      return this.getShallow("color") || (!t && e ? e.get(KM) : null);
    }, r.prototype.getFont = function() {
      return $M({
        fontStyle: this.getShallow("fontStyle"),
        fontWeight: this.getShallow("fontWeight"),
        fontSize: this.getShallow("fontSize"),
        fontFamily: this.getShallow("fontFamily")
      }, this.ecModel);
    }, r.prototype.getTextRect = function(t) {
      for (var e = {
        text: t,
        verticalAlign: this.getShallow("verticalAlign") || this.getShallow("baseline")
      }, i = 0; i < Fl.length; i++)
        e[Fl[i]] = this.getShallow(Fl[i]);
      return Hl.useStyle(e), Hl.update(), Hl.getBoundingRect();
    }, r;
  })()
), Z0 = [
  ["lineWidth", "width"],
  ["stroke", "color"],
  ["opacity"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["shadowColor"],
  ["lineDash", "type"],
  ["lineDashOffset", "dashOffset"],
  ["lineCap", "cap"],
  ["lineJoin", "join"],
  ["miterLimit"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], JM = Na(Z0), jM = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getLineStyle = function(t) {
      return JM(this, t);
    }, r;
  })()
), $0 = [
  ["fill", "color"],
  ["stroke", "borderColor"],
  ["lineWidth", "borderWidth"],
  ["opacity"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["shadowColor"],
  ["lineDash", "borderType"],
  ["lineDashOffset", "borderDashOffset"],
  ["lineCap", "borderCap"],
  ["lineJoin", "borderJoin"],
  ["miterLimit", "borderMiterLimit"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], tC = Na($0), eC = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getItemStyle = function(t, e) {
      return tC(this, t, e);
    }, r;
  })()
), Tt = (
  /** @class */
  (function() {
    function r(t, e, i) {
      this.parentModel = e, this.ecModel = i, this.option = t;
    }
    return r.prototype.init = function(t, e, i) {
    }, r.prototype.mergeOption = function(t, e) {
      vt(this.option, t, !0);
    }, r.prototype.get = function(t, e) {
      return t == null ? this.option : this._doGet(this.parsePath(t), !e && this.parentModel);
    }, r.prototype.getShallow = function(t, e) {
      var i = this.option, n = i == null ? i : i[t];
      if (n == null && !e) {
        var a = this.parentModel;
        a && (n = a.getShallow(t));
      }
      return n;
    }, r.prototype.getModel = function(t, e) {
      var i = t != null, n = i ? this.parsePath(t) : null, a = i ? this._doGet(n) : this.option;
      return e = e || this.parentModel && this.parentModel.getModel(this.resolveParentPath(n)), new r(a, e, this.ecModel);
    }, r.prototype.isEmpty = function() {
      return this.option == null;
    }, r.prototype.restoreData = function() {
    }, r.prototype.clone = function() {
      var t = this.constructor;
      return new t(J(this.option));
    }, r.prototype.parsePath = function(t) {
      return typeof t == "string" ? t.split(".") : t;
    }, r.prototype.resolveParentPath = function(t) {
      return t;
    }, r.prototype.isAnimationEnabled = function() {
      if (!rt.node && this.option) {
        if (this.option.animation != null)
          return !!this.option.animation;
        if (this.parentModel)
          return this.parentModel.isAnimationEnabled();
      }
    }, r.prototype._doGet = function(t, e) {
      var i = this.option;
      if (!t)
        return i;
      for (var n = 0; n < t.length && !(t[n] && (i = i && typeof i == "object" ? i[t[n]] : null, i == null)); n++)
        ;
      return i == null && e && (i = e._doGet(this.resolveParentPath(t), e.parentModel)), i;
    }, r;
  })()
);
vv(Tt);
Ob(Tt);
nr(Tt, jM);
nr(Tt, eC);
nr(Tt, zb);
nr(Tt, QM);
var rC = Math.round(Math.random() * 10);
function Ru(r) {
  return [r || "", rC++].join("_");
}
function iC(r) {
  var t = {};
  r.registerSubTypeDefaulter = function(e, i) {
    var n = Ke(e);
    t[n.main] = i;
  }, r.determineSubType = function(e, i) {
    var n = i.type;
    if (!n) {
      var a = Ke(e).main;
      r.hasSubTypes(e) && t[a] && (n = t[a](i));
    }
    return n;
  };
}
function nC(r, t) {
  r.topologicalTravel = function(a, o, s, u) {
    if (!a.length)
      return;
    var l = e(o), f = l.graph, h = l.noEntryList, v = {};
    for (b(a, function(y) {
      v[y] = !0;
    }); h.length; ) {
      var c = h.pop(), d = f[c], p = !!v[c];
      p && (s.call(u, c, d.originalDeps.slice()), delete v[c]), b(d.successor, p ? m : g);
    }
    b(v, function() {
      var y = "";
      throw new Error(y);
    });
    function g(y) {
      f[y].entryCount--, f[y].entryCount === 0 && h.push(y);
    }
    function m(y) {
      v[y] = !0, g(y);
    }
  };
  function e(a) {
    var o = {}, s = [];
    return b(a, function(u) {
      var l = i(o, u), f = l.originalDeps = t(u), h = n(f, a);
      l.entryCount = h.length, l.entryCount === 0 && s.push(u), b(h, function(v) {
        st(l.predecessor, v) < 0 && l.predecessor.push(v);
        var c = i(o, v);
        st(c.successor, v) < 0 && c.successor.push(u);
      });
    }), {
      graph: o,
      noEntryList: s
    };
  }
  function i(a, o) {
    return a[o] || (a[o] = {
      predecessor: [],
      successor: []
    }), a[o];
  }
  function n(a, o) {
    var s = [];
    return b(a, function(u) {
      st(o, u) >= 0 && s.push(u);
    }), s;
  }
}
function ho(r, t) {
  return vt(vt({}, r, !0), t, !0);
}
const aC = {
  time: {
    month: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthAbbr: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    dayOfWeekAbbr: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  },
  legend: {
    selector: {
      all: "All",
      inverse: "Inv"
    }
  },
  toolbox: {
    brush: {
      title: {
        rect: "Box Select",
        polygon: "Lasso Select",
        lineX: "Horizontally Select",
        lineY: "Vertically Select",
        keep: "Keep Selections",
        clear: "Clear Selections"
      }
    },
    dataView: {
      title: "Data View",
      lang: ["Data View", "Close", "Refresh"]
    },
    dataZoom: {
      title: {
        zoom: "Zoom",
        back: "Zoom Reset"
      }
    },
    magicType: {
      title: {
        line: "Switch to Line Chart",
        bar: "Switch to Bar Chart",
        stack: "Stack",
        tiled: "Tile"
      }
    },
    restore: {
      title: "Restore"
    },
    saveAsImage: {
      title: "Save as Image",
      lang: ["Right Click to Save Image"]
    }
  },
  series: {
    typeNames: {
      pie: "Pie chart",
      bar: "Bar chart",
      line: "Line chart",
      scatter: "Scatter plot",
      effectScatter: "Ripple scatter plot",
      radar: "Radar chart",
      tree: "Tree",
      treemap: "Treemap",
      boxplot: "Boxplot",
      candlestick: "Candlestick",
      k: "K line chart",
      heatmap: "Heat map",
      map: "Map",
      parallel: "Parallel coordinate map",
      lines: "Line graph",
      graph: "Relationship graph",
      sankey: "Sankey diagram",
      funnel: "Funnel chart",
      gauge: "Gauge",
      pictorialBar: "Pictorial bar",
      themeRiver: "Theme River Map",
      sunburst: "Sunburst",
      custom: "Custom chart",
      chart: "Chart"
    }
  },
  aria: {
    general: {
      withTitle: 'This is a chart about "{title}"',
      withoutTitle: "This is a chart"
    },
    series: {
      single: {
        prefix: "",
        withName: " with type {seriesType} named {seriesName}.",
        withoutName: " with type {seriesType}."
      },
      multiple: {
        prefix: ". It consists of {seriesCount} series count.",
        withName: " The {seriesId} series is a {seriesType} representing {seriesName}.",
        withoutName: " The {seriesId} series is a {seriesType}.",
        separator: {
          middle: "",
          end: ""
        }
      }
    },
    data: {
      allData: "The data is as follows: ",
      partialData: "The first {displayCnt} items are: ",
      withName: "the data for {name} is {value}",
      withoutName: "{value}",
      separator: {
        middle: ", ",
        end: ". "
      }
    }
  }
}, oC = {
  time: {
    month: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
    monthAbbr: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    dayOfWeek: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    dayOfWeekAbbr: ["日", "一", "二", "三", "四", "五", "六"]
  },
  legend: {
    selector: {
      all: "全选",
      inverse: "反选"
    }
  },
  toolbox: {
    brush: {
      title: {
        rect: "矩形选择",
        polygon: "圈选",
        lineX: "横向选择",
        lineY: "纵向选择",
        keep: "保持选择",
        clear: "清除选择"
      }
    },
    dataView: {
      title: "数据视图",
      lang: ["数据视图", "关闭", "刷新"]
    },
    dataZoom: {
      title: {
        zoom: "区域缩放",
        back: "区域缩放还原"
      }
    },
    magicType: {
      title: {
        line: "切换为折线图",
        bar: "切换为柱状图",
        stack: "切换为堆叠",
        tiled: "切换为平铺"
      }
    },
    restore: {
      title: "还原"
    },
    saveAsImage: {
      title: "保存为图片",
      lang: ["右键另存为图片"]
    }
  },
  series: {
    typeNames: {
      pie: "饼图",
      bar: "柱状图",
      line: "折线图",
      scatter: "散点图",
      effectScatter: "涟漪散点图",
      radar: "雷达图",
      tree: "树图",
      treemap: "矩形树图",
      boxplot: "箱型图",
      candlestick: "K线图",
      k: "K线图",
      heatmap: "热力图",
      map: "地图",
      parallel: "平行坐标图",
      lines: "线图",
      graph: "关系图",
      sankey: "桑基图",
      funnel: "漏斗图",
      gauge: "仪表盘图",
      pictorialBar: "象形柱图",
      themeRiver: "主题河流图",
      sunburst: "旭日图",
      custom: "自定义图表",
      chart: "图表"
    }
  },
  aria: {
    general: {
      withTitle: "这是一个关于“{title}”的图表。",
      withoutTitle: "这是一个图表，"
    },
    series: {
      single: {
        prefix: "",
        withName: "图表类型是{seriesType}，表示{seriesName}。",
        withoutName: "图表类型是{seriesType}。"
      },
      multiple: {
        prefix: "它由{seriesCount}个图表系列组成。",
        withName: "第{seriesId}个系列是一个表示{seriesName}的{seriesType}，",
        withoutName: "第{seriesId}个系列是一个{seriesType}，",
        separator: {
          middle: "；",
          end: "。"
        }
      }
    },
    data: {
      allData: "其数据是——",
      partialData: "其中，前{displayCnt}项是——",
      withName: "{name}的数据是{value}",
      withoutName: "{value}",
      separator: {
        middle: "，",
        end: ""
      }
    }
  }
};
var Ys = "ZH", Ev = "EN", gn = Ev, _s = {}, Ov = {}, q0 = rt.domSupported ? (function() {
  var r = (document.documentElement.lang || navigator.language || navigator.browserLanguage || gn).toUpperCase();
  return r.indexOf(Ys) > -1 ? Ys : gn;
})() : gn;
function kv(r, t) {
  r = r.toUpperCase(), Ov[r] = new Tt(t), _s[r] = t;
}
function sC(r) {
  if (F(r)) {
    var t = _s[r.toUpperCase()] || {};
    return r === Ys || r === Ev ? J(t) : vt(J(t), J(_s[gn]), !1);
  } else
    return vt(J(r), J(_s[gn]), !1);
}
function uC(r) {
  return Ov[r];
}
function lC() {
  return Ov[gn];
}
kv(Ev, aC);
kv(Ys, oC);
var fC = null;
function Qt() {
  return fC;
}
function K0(r, t) {
  var e = Qt(), i = t.breakOption, n = t.breakParsed;
  return !n && e && (n = e.parseAxisBreakOption(i, r)), n;
}
function Xs(r) {
  var t = r.brk;
  return t ? t.breaks : [];
}
function Zs(r) {
  var t = r.brk;
  return t ? t.hasBreaks() : !1;
}
var Bv = 1e3, Nv = Bv * 60, Ca = Nv * 60, Se = Ca * 24, op = Se * 365, hC = {
  year: /({yyyy}|{yy})/,
  month: /({MMMM}|{MMM}|{MM}|{M})/,
  day: /({dd}|{d})/,
  hour: /({HH}|{H}|{hh}|{h})/,
  minute: /({mm}|{m})/,
  second: /({ss}|{s})/,
  millisecond: /({SSS}|{S})/
}, Ss = {
  year: "{yyyy}",
  month: "{MMM}",
  day: "{d}",
  hour: "{HH}:{mm}",
  minute: "{HH}:{mm}",
  second: "{HH}:{mm}:{ss}",
  millisecond: "{HH}:{mm}:{ss} {SSS}"
}, vC = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss} {SSS}", zo = "{yyyy}-{MM}-{dd}", sp = {
  year: "{yyyy}",
  month: "{yyyy}-{MM}",
  day: zo,
  hour: zo + " " + Ss.hour,
  minute: zo + " " + Ss.minute,
  second: zo + " " + Ss.second,
  millisecond: vC
}, se = ["year", "month", "day", "hour", "minute", "second", "millisecond"], cC = ["year", "half-year", "quarter", "month", "week", "half-week", "day", "half-day", "quarter-day", "hour", "minute", "second", "millisecond"];
function dC(r) {
  return !F(r) && !et(r) ? pC(r) : r;
}
function pC(r) {
  r = r || {};
  var t = {}, e = !0;
  return b(se, function(i) {
    e && (e = r[i] == null);
  }), b(se, function(i, n) {
    var a = r[i];
    t[i] = {};
    for (var o = null, s = n; s >= 0; s--) {
      var u = se[s], l = $(a) && !N(a) ? a[u] : a, f = void 0;
      N(l) ? (f = l.slice(), o = f[0] || "") : F(l) ? (o = l, f = [o]) : (o == null ? o = Ss[i] : hC[u].test(o) || (o = t[u][u][0] + " " + o), f = [o], e && (f[1] = "{primary|" + o + "}")), t[i][u] = f;
    }
  }), t;
}
function Tr(r, t) {
  return r += "", "0000".substr(0, t - r.length) + r;
}
function Aa(r) {
  switch (r) {
    case "half-year":
    case "quarter":
      return "month";
    case "week":
    case "half-week":
      return "day";
    case "half-day":
    case "quarter-day":
      return "hour";
    default:
      return r;
  }
}
function gC(r) {
  return r === Aa(r);
}
function mC(r) {
  switch (r) {
    case "year":
    case "month":
      return "day";
    case "millisecond":
      return "millisecond";
    default:
      return "second";
  }
}
function Eu(r, t, e, i) {
  var n = Rn(r), a = n[Q0(e)](), o = n[Vv(e)]() + 1, s = Math.floor((o - 1) / 3) + 1, u = n[zv(e)](), l = n["get" + (e ? "UTC" : "") + "Day"](), f = n[Fv(e)](), h = (f - 1) % 12 + 1, v = n[Hv(e)](), c = n[Gv(e)](), d = n[Uv(e)](), p = f >= 12 ? "pm" : "am", g = p.toUpperCase(), m = i instanceof Tt ? i : uC(i || q0) || lC(), y = m.getModel("time"), _ = y.get("month"), S = y.get("monthAbbr"), x = y.get("dayOfWeek"), w = y.get("dayOfWeekAbbr");
  return (t || "").replace(/{a}/g, p + "").replace(/{A}/g, g + "").replace(/{yyyy}/g, a + "").replace(/{yy}/g, Tr(a % 100 + "", 2)).replace(/{Q}/g, s + "").replace(/{MMMM}/g, _[o - 1]).replace(/{MMM}/g, S[o - 1]).replace(/{MM}/g, Tr(o, 2)).replace(/{M}/g, o + "").replace(/{dd}/g, Tr(u, 2)).replace(/{d}/g, u + "").replace(/{eeee}/g, x[l]).replace(/{ee}/g, w[l]).replace(/{e}/g, l + "").replace(/{HH}/g, Tr(f, 2)).replace(/{H}/g, f + "").replace(/{hh}/g, Tr(h + "", 2)).replace(/{h}/g, h + "").replace(/{mm}/g, Tr(v, 2)).replace(/{m}/g, v + "").replace(/{ss}/g, Tr(c, 2)).replace(/{s}/g, c + "").replace(/{SSS}/g, Tr(d, 3)).replace(/{S}/g, d + "");
}
function yC(r, t, e, i, n) {
  var a = null;
  if (F(e))
    a = e;
  else if (et(e)) {
    var o = {
      time: r.time,
      level: r.time ? r.time.level : 0
    }, s = Qt();
    s && s.makeAxisLabelFormatterParamBreak(o, r.break), a = e(r.value, t, o);
  } else {
    var u = r.time;
    if (u) {
      var l = e[u.lowerTimeUnit][u.upperTimeUnit];
      a = l[Math.min(u.level, l.length - 1)] || "";
    } else {
      var f = mn(r.value, n);
      a = e[f][f][0];
    }
  }
  return Eu(new Date(r.value), a, n, i);
}
function mn(r, t) {
  var e = Rn(r), i = e[Vv(t)]() + 1, n = e[zv(t)](), a = e[Fv(t)](), o = e[Hv(t)](), s = e[Gv(t)](), u = e[Uv(t)](), l = u === 0, f = l && s === 0, h = f && o === 0, v = h && a === 0, c = v && n === 1, d = c && i === 1;
  return d ? "year" : c ? "month" : v ? "day" : h ? "hour" : f ? "minute" : l ? "second" : "millisecond";
}
function dh(r, t, e) {
  switch (t) {
    case "year":
      r[J0(e)](0);
    case "month":
      r[j0(e)](1);
    case "day":
      r[t_(e)](0);
    case "hour":
      r[e_(e)](0);
    case "minute":
      r[r_(e)](0);
    case "second":
      r[i_(e)](0);
  }
  return r;
}
function Q0(r) {
  return r ? "getUTCFullYear" : "getFullYear";
}
function Vv(r) {
  return r ? "getUTCMonth" : "getMonth";
}
function zv(r) {
  return r ? "getUTCDate" : "getDate";
}
function Fv(r) {
  return r ? "getUTCHours" : "getHours";
}
function Hv(r) {
  return r ? "getUTCMinutes" : "getMinutes";
}
function Gv(r) {
  return r ? "getUTCSeconds" : "getSeconds";
}
function Uv(r) {
  return r ? "getUTCMilliseconds" : "getMilliseconds";
}
function _C(r) {
  return r ? "setUTCFullYear" : "setFullYear";
}
function J0(r) {
  return r ? "setUTCMonth" : "setMonth";
}
function j0(r) {
  return r ? "setUTCDate" : "setDate";
}
function t_(r) {
  return r ? "setUTCHours" : "setHours";
}
function e_(r) {
  return r ? "setUTCMinutes" : "setMinutes";
}
function r_(r) {
  return r ? "setUTCSeconds" : "setSeconds";
}
function i_(r) {
  return r ? "setUTCMilliseconds" : "setMilliseconds";
}
function n_(r) {
  if (!rb(r))
    return F(r) ? r : "-";
  var t = (r + "").split(".");
  return t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (t.length > 1 ? "." + t[1] : "");
}
function a_(r, t) {
  return r = (r || "").toLowerCase().replace(/-(.)/g, function(e, i) {
    return i.toUpperCase();
  }), t && r && (r = r.charAt(0).toUpperCase() + r.slice(1)), r;
}
var Ou = Jh;
function ph(r, t, e) {
  var i = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
  function n(f) {
    return f && qe(f) ? f : "-";
  }
  function a(f) {
    return Me(f);
  }
  var o = t === "time", s = r instanceof Date;
  if (o || s) {
    var u = o ? Rn(r) : r;
    if (isNaN(+u)) {
      if (s)
        return "-";
    } else return Eu(u, i, e);
  }
  if (t === "ordinal")
    return Df(r) ? n(r) : wt(r) && a(r) ? r + "" : "-";
  var l = Fs(r);
  return a(l) ? n_(l) : Df(r) ? n(r) : typeof r == "boolean" ? r + "" : "-";
}
var up = ["a", "b", "c", "d", "e", "f", "g"], Gl = function(r, t) {
  return "{" + r + (t ?? "") + "}";
};
function o_(r, t, e) {
  N(t) || (t = [t]);
  var i = t.length;
  if (!i)
    return "";
  for (var n = t[0].$vars || [], a = 0; a < n.length; a++) {
    var o = up[a];
    r = r.replace(Gl(o), Gl(o, 0));
  }
  for (var s = 0; s < i; s++)
    for (var u = 0; u < n.length; u++) {
      var l = t[s][n[u]];
      r = r.replace(Gl(up[u], s), e ? Zt(l) : l);
    }
  return r;
}
function SC(r, t) {
  var e = F(r) ? {
    color: r,
    extraCssText: t
  } : r || {}, i = e.color, n = e.type;
  t = e.extraCssText;
  var a = e.renderMode || "html";
  if (!i)
    return "";
  if (a === "html")
    return n === "subItem" ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + Zt(i) + ";" + (t || "") + '"></span>' : '<span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:' + Zt(i) + ";" + (t || "") + '"></span>';
  var o = e.markerId || "markerX";
  return {
    renderMode: a,
    content: "{" + o + "|}  ",
    style: n === "subItem" ? {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: i
    } : {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: i
    }
  };
}
function Wa(r, t) {
  return t = t || "transparent", F(r) ? r : $(r) && r.colorStops && (r.colorStops[0] || {}).color || t;
}
var xs = {}, Ul = {}, ku = (
  /** @class */
  (function() {
    function r() {
      this._normalMasterList = [], this._nonSeriesBoxMasterList = [];
    }
    return r.prototype.create = function(t, e) {
      this._nonSeriesBoxMasterList = i(xs), this._normalMasterList = i(Ul);
      function i(n, a) {
        var o = [];
        return b(n, function(s, u) {
          var l = s.create(t, e);
          o = o.concat(l || []);
        }), o;
      }
    }, r.prototype.update = function(t, e) {
      b(this._normalMasterList, function(i) {
        i.update && i.update(t, e);
      });
    }, r.prototype.getCoordinateSystems = function() {
      return this._normalMasterList.concat(this._nonSeriesBoxMasterList);
    }, r.register = function(t, e) {
      if (t === "matrix" || t === "calendar") {
        xs[t] = e;
        return;
      }
      Ul[t] = e;
    }, r.get = function(t) {
      return Ul[t] || xs[t];
    }, r;
  })()
);
function xC(r) {
  return !!xs[r];
}
var wC = 1, bC = 2, TC = Q();
function s_(r) {
  var t = r.getShallow("coord", !0), e = wC;
  if (t == null) {
    var i = TC.get(r.type);
    i && i.getCoord2 && (e = bC, t = i.getCoord2(r));
  }
  return {
    coord: t,
    from: e
  };
}
var yn = 0, ws = 1, MC = 2;
function CC(r, t) {
  var e = r.getShallow("coordinateSystem"), i = r.getShallow("coordinateSystemUsage", !0), n = yn;
  if (e) {
    var a = r.mainType === "series";
    i == null && (i = a ? "data" : "box"), i === "data" ? (n = ws, a || (n = yn)) : i === "box" && (n = MC, !a && !xC(e) && (n = yn));
  }
  return {
    coordSysType: e,
    kind: n
  };
}
function AC(r) {
  var t = r.targetModel, e = r.coordSysType, i = r.coordSysProvider, n = r.isDefaultDataCoordSys, a = CC(t), o = a.kind, s = a.coordSysType;
  if (n && o !== ws && (o = ws, s = e), o === yn || s !== e)
    return yn;
  var u = i(e, t);
  return u ? (o === ws ? t.coordinateSystem = u : t.boxCoordinateSystem = u, o) : yn;
}
var bs = b, DC = ["left", "right", "top", "bottom", "width", "height"], Fo = [["width", "left", "right"], ["height", "top", "bottom"]];
function Wv(r, t, e, i, n) {
  var a = 0, o = 0;
  i == null && (i = 1 / 0), n == null && (n = 1 / 0);
  var s = 0;
  t.eachChild(function(u, l) {
    var f = u.getBoundingRect(), h = t.childAt(l + 1), v = h && h.getBoundingRect(), c, d;
    if (r === "horizontal") {
      var p = f.width + (v ? -v.x + f.x : 0);
      c = a + p, c > i || u.newline ? (a = 0, c = p, o += s + e, s = f.height) : s = Math.max(s, f.height);
    } else {
      var g = f.height + (v ? -v.y + f.y : 0);
      d = o + g, d > n || u.newline ? (a += s + e, o = 0, d = g, s = f.width) : s = Math.max(s, f.width);
    }
    u.newline || (u.x = a, u.y = o, u.markRedraw(), r === "horizontal" ? a = c + e : o = d + e);
  });
}
var IC = Wv;
Jt(Wv, "vertical");
Jt(Wv, "horizontal");
function LC(r, t) {
  return {
    left: r.getShallow("left", t),
    top: r.getShallow("top", t),
    right: r.getShallow("right", t),
    bottom: r.getShallow("bottom", t),
    width: r.getShallow("width", t),
    height: r.getShallow("height", t)
  };
}
function Bn(r, t, e) {
  e = Ou(e || 0);
  var i = t.width, n = t.height, a = Nt(r.left, i), o = Nt(r.top, n), s = Nt(r.right, i), u = Nt(r.bottom, n), l = Nt(r.width, i), f = Nt(r.height, n), h = e[2] + e[0], v = e[1] + e[3], c = r.aspect;
  switch (isNaN(l) && (l = i - s - v - a), isNaN(f) && (f = n - u - h - o), c != null && (isNaN(l) && isNaN(f) && (c > i / n ? l = i * 0.8 : f = n * 0.8), isNaN(l) && (l = c * f), isNaN(f) && (f = l / c)), isNaN(a) && (a = i - s - l - v), isNaN(o) && (o = n - u - f - h), r.left || r.right) {
    case "center":
      a = i / 2 - l / 2 - e[3];
      break;
    case "right":
      a = i - l - v;
      break;
  }
  switch (r.top || r.bottom) {
    case "middle":
    case "center":
      o = n / 2 - f / 2 - e[0];
      break;
    case "bottom":
      o = n - f - h;
      break;
  }
  a = a || 0, o = o || 0, isNaN(l) && (l = i - v - a - (s || 0)), isNaN(f) && (f = n - h - o - (u || 0));
  var d = new it((t.x || 0) + a + e[3], (t.y || 0) + o + e[0], l, f);
  return d.margin = e, d;
}
var Wl = {
  rect: 1
};
function Yv(r, t, e) {
  var i, n, a, o = r.boxCoordinateSystem, s;
  if (o) {
    var u = s_(r), l = u.coord, f = u.from;
    if (o.dataToLayout) {
      a = Wl.rect, s = f;
      var h = o.dataToLayout(l);
      i = h.contentRect || h.rect;
    }
  }
  return a == null && (a = Wl.rect), a === Wl.rect && (i || (i = {
    x: 0,
    y: 0,
    width: t.getWidth(),
    height: t.getHeight()
  }), n = [i.x + i.width / 2, i.y + i.height / 2]), {
    type: a,
    refContainer: i,
    refPoint: n,
    boxCoordFrom: s
  };
}
function PC(r, t, e, i, n, a) {
  a = a || r, a.x = r.x, a.y = r.y;
  var o;
  if (o = r.getBoundingRect(), r.needLocalTransform()) {
    var s = r.getLocalTransform();
    o = o.clone(), o.applyTransform(s);
  }
  var u = Bn(pt({
    width: o.width,
    height: o.height
  }, t), e, i), l = u.x - o.x, f = u.y - o.y;
  return a.x += l, a.y += f, a === r && r.markRedraw(), !0;
}
function Ya(r) {
  var t = r.layoutMode || r.constructor.layoutMode;
  return $(t) ? t : t ? {
    type: t
  } : null;
}
function Pi(r, t, e) {
  var i = e && e.ignoreSize;
  !N(i) && (i = [i, i]);
  var n = o(Fo[0], 0), a = o(Fo[1], 1);
  u(Fo[0], r, n), u(Fo[1], r, a);
  function o(l, f) {
    var h = {}, v = 0, c = {}, d = 0, p = 2;
    if (bs(l, function(y) {
      c[y] = r[y];
    }), bs(l, function(y) {
      ie(t, y) && (h[y] = c[y] = t[y]), s(h, y) && v++, s(c, y) && d++;
    }), i[f])
      return s(t, l[1]) ? c[l[2]] = null : s(t, l[2]) && (c[l[1]] = null), c;
    if (d === p || !v)
      return c;
    if (v >= p)
      return h;
    for (var g = 0; g < l.length; g++) {
      var m = l[g];
      if (!ie(h, m) && ie(r, m)) {
        h[m] = r[m];
        break;
      }
    }
    return h;
  }
  function s(l, f) {
    return l[f] != null && l[f] !== "auto";
  }
  function u(l, f, h) {
    bs(l, function(v) {
      f[v] = h[v];
    });
  }
}
function vo(r) {
  return RC({}, r);
}
function RC(r, t) {
  return t && r && bs(DC, function(e) {
    ie(t, e) && (r[e] = t[e]);
  }), r;
}
var EC = lt(), dt = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e, i, n) {
      var a = r.call(this, e, i, n) || this;
      return a.uid = Ru("ec_cpt_model"), a;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = Ya(this), a = n ? vo(e) : {}, o = i.getTheme();
      vt(e, o.get(this.mainType)), vt(e, this.getDefaultOption()), n && Pi(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      vt(this.option, e, !0);
      var n = Ya(this);
      n && Pi(this.option, e, n);
    }, t.prototype.optionUpdated = function(e, i) {
    }, t.prototype.getDefaultOption = function() {
      var e = this.constructor;
      if (!Pb(e))
        return e.defaultOption;
      var i = EC(this);
      if (!i.defaultOption) {
        for (var n = [], a = e; a; ) {
          var o = a.prototype.defaultOption;
          o && n.push(o), a = a.superClass;
        }
        for (var s = {}, u = n.length - 1; u >= 0; u--)
          s = vt(s, n[u], !0);
        i.defaultOption = s;
      }
      return i.defaultOption;
    }, t.prototype.getReferringComponents = function(e, i) {
      var n = e + "Index", a = e + "Id";
      return En(this.ecModel, e, {
        index: this.get(n, !0),
        id: this.get(a, !0)
      }, i);
    }, t.prototype.getBoxLayoutParams = function() {
      return LC(this, !1);
    }, t.prototype.getZLevelKey = function() {
      return "";
    }, t.prototype.setZLevel = function(e) {
      this.option.zlevel = e;
    }, t.protoInitialize = (function() {
      var e = t.prototype;
      e.type = "component", e.id = "", e.name = "", e.mainType = "", e.subType = "", e.componentIndex = 0;
    })(), t;
  })(Tt)
);
t0(dt, Tt);
bu(dt);
iC(dt);
nC(dt, OC);
function OC(r) {
  var t = [];
  return b(dt.getClassesByMainType(r), function(e) {
    t = t.concat(e.dependencies || e.prototype.dependencies || []);
  }), t = Y(t, function(e) {
    return Ke(e).main;
  }), r !== "dataset" && st(t, "dataset") <= 0 && t.unshift("dataset"), t;
}
var U = {
  color: {},
  darkColor: {},
  size: {}
}, bt = U.color = {
  theme: ["#5070dd", "#b6d634", "#505372", "#ff994d", "#0ca8df", "#ffd10a", "#fb628b", "#785db0", "#3fbe95"],
  neutral00: "#fff",
  neutral05: "#f4f7fd",
  neutral10: "#e8ebf0",
  neutral15: "#dbdee4",
  neutral20: "#cfd2d7",
  neutral25: "#c3c5cb",
  neutral30: "#b7b9be",
  neutral35: "#aaacb2",
  neutral40: "#9ea0a5",
  neutral45: "#929399",
  neutral50: "#86878c",
  neutral55: "#797b7f",
  neutral60: "#6d6e73",
  neutral65: "#616266",
  neutral70: "#54555a",
  neutral75: "#48494d",
  neutral80: "#3c3c41",
  neutral85: "#303034",
  neutral90: "#232328",
  neutral95: "#17171b",
  neutral99: "#000",
  accent05: "#eff1f9",
  accent10: "#e0e4f2",
  accent15: "#d0d6ec",
  accent20: "#c0c9e6",
  accent25: "#b1bbdf",
  accent30: "#a1aed9",
  accent35: "#91a0d3",
  accent40: "#8292cc",
  accent45: "#7285c6",
  accent50: "#6578ba",
  accent55: "#5c6da9",
  accent60: "#536298",
  accent65: "#4a5787",
  accent70: "#404c76",
  accent75: "#374165",
  accent80: "#2e3654",
  accent85: "#252b43",
  accent90: "#1b2032",
  accent95: "#121521",
  transparent: "rgba(0,0,0,0)",
  highlight: "rgba(255,231,130,0.8)"
};
O(bt, {
  primary: bt.neutral80,
  secondary: bt.neutral70,
  tertiary: bt.neutral60,
  quaternary: bt.neutral50,
  disabled: bt.neutral20,
  border: bt.neutral30,
  borderTint: bt.neutral20,
  borderShade: bt.neutral40,
  background: bt.neutral05,
  backgroundTint: "rgba(234,237,245,0.5)",
  backgroundTransparent: "rgba(255,255,255,0)",
  backgroundShade: bt.neutral10,
  shadow: "rgba(0,0,0,0.2)",
  shadowTint: "rgba(129,130,136,0.2)",
  axisLine: bt.neutral70,
  axisLineTint: bt.neutral40,
  axisTick: bt.neutral70,
  axisTickMinor: bt.neutral60,
  axisLabel: bt.neutral70,
  axisSplitLine: bt.neutral15,
  axisMinorSplitLine: bt.neutral05
});
for (var si in bt)
  if (bt.hasOwnProperty(si)) {
    var lp = bt[si];
    si === "theme" ? U.darkColor.theme = bt.theme.slice() : si === "highlight" ? U.darkColor.highlight = "rgba(255,231,130,0.4)" : si.indexOf("accent") === 0 ? U.darkColor[si] = pn(lp, null, function(r) {
      return r * 0.5;
    }, function(r) {
      return Math.min(1, 1.3 - r);
    }) : U.darkColor[si] = pn(lp, null, function(r) {
      return r * 0.9;
    }, function(r) {
      return 1 - Math.pow(r, 1.5);
    });
  }
U.size = {
  xxs: 2,
  xs: 5,
  s: 10,
  m: 15,
  l: 20,
  xl: 30,
  xxl: 40,
  xxxl: 50
};
var u_ = "";
typeof navigator < "u" && (u_ = navigator.platform || "");
var Xi = "rgba(0, 0, 0, 0.2)", l_ = U.color.theme[0], kC = pn(l_, null, null, 0.9);
const f_ = {
  darkMode: "auto",
  // backgroundColor: 'rgba(0,0,0,0)',
  colorBy: "series",
  color: U.color.theme,
  gradientColor: [kC, l_],
  aria: {
    decal: {
      decals: [{
        color: Xi,
        dashArrayX: [1, 0],
        dashArrayY: [2, 5],
        symbolSize: 1,
        rotation: Math.PI / 6
      }, {
        color: Xi,
        symbol: "circle",
        dashArrayX: [[8, 8], [0, 8, 8, 0]],
        dashArrayY: [6, 0],
        symbolSize: 0.8
      }, {
        color: Xi,
        dashArrayX: [1, 0],
        dashArrayY: [4, 3],
        rotation: -Math.PI / 4
      }, {
        color: Xi,
        dashArrayX: [[6, 6], [0, 6, 6, 0]],
        dashArrayY: [6, 0]
      }, {
        color: Xi,
        dashArrayX: [[1, 0], [1, 6]],
        dashArrayY: [1, 0, 6, 0],
        rotation: Math.PI / 4
      }, {
        color: Xi,
        symbol: "triangle",
        dashArrayX: [[9, 9], [0, 9, 9, 0]],
        dashArrayY: [7, 2],
        symbolSize: 0.75
      }]
    }
  },
  // If xAxis and yAxis declared, grid is created by default.
  // grid: {},
  textStyle: {
    // color: '#000',
    // decoration: 'none',
    // PENDING
    fontFamily: u_.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
    // fontFamily: 'Arial, Verdana, sans-serif',
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "normal"
  },
  // http://blogs.adobe.com/webplatform/2014/02/24/using-blend-modes-in-html-canvas/
  // https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation
  // Default is source-over
  blendMode: null,
  stateAnimation: {
    duration: 300,
    easing: "cubicOut"
  },
  animation: "auto",
  animationDuration: 1e3,
  animationDurationUpdate: 500,
  animationEasing: "cubicInOut",
  animationEasingUpdate: "cubicInOut",
  animationThreshold: 2e3,
  // Configuration for progressive/incremental rendering
  progressiveThreshold: 3e3,
  progressive: 400,
  // Threshold of if use single hover layer to optimize.
  // It is recommended that `hoverLayerThreshold` is equivalent to or less than
  // `progressiveThreshold`, otherwise hover will cause restart of progressive,
  // which is unexpected.
  // see example <echarts/test/heatmap-large.html>.
  hoverLayerThreshold: 3e3,
  // See: module:echarts/scale/Time
  useUTC: !1
};
var oe = {
  Must: 1,
  Might: 2,
  Not: 3
  // Other cases
}, h_ = lt();
function BC(r) {
  h_(r).datasetMap = Q();
}
function NC(r, t, e) {
  var i = {}, n = v_(t);
  if (!n || !r)
    return i;
  var a = [], o = [], s = t.ecModel, u = h_(s).datasetMap, l = n.uid + "_" + e.seriesLayoutBy, f, h;
  r = r.slice(), b(r, function(p, g) {
    var m = $(p) ? p : r[g] = {
      name: p
    };
    m.type === "ordinal" && f == null && (f = g, h = d(m)), i[m.name] = [];
  });
  var v = u.get(l) || u.set(l, {
    categoryWayDim: h,
    valueWayDim: 0
  });
  b(r, function(p, g) {
    var m = p.name, y = d(p);
    if (f == null) {
      var _ = v.valueWayDim;
      c(i[m], _, y), c(o, _, y), v.valueWayDim += y;
    } else if (f === g)
      c(i[m], 0, y), c(a, 0, y);
    else {
      var _ = v.categoryWayDim;
      c(i[m], _, y), c(o, _, y), v.categoryWayDim += y;
    }
  });
  function c(p, g, m) {
    for (var y = 0; y < m; y++)
      p.push(g + y);
  }
  function d(p) {
    var g = p.dimsDef;
    return g ? g.length : 1;
  }
  return a.length && (i.itemName = a), o.length && (i.seriesName = o), i;
}
function v_(r) {
  var t = r.get("data", !0);
  if (!t)
    return En(r.ecModel, "dataset", {
      index: r.get("datasetIndex", !0),
      id: r.get("datasetId", !0)
    }, qt).models[0];
}
function VC(r) {
  return !r.get("transform", !0) && !r.get("fromTransformResult", !0) ? [] : En(r.ecModel, "dataset", {
    index: r.get("fromDatasetIndex", !0),
    id: r.get("fromDatasetId", !0)
  }, qt).models;
}
function c_(r, t) {
  return zC(r.data, r.sourceFormat, r.seriesLayoutBy, r.dimensionsDefine, r.startIndex, t);
}
function zC(r, t, e, i, n, a) {
  var o, s = 5;
  if (ae(r))
    return oe.Not;
  var u, l;
  if (i) {
    var f = i[a];
    $(f) ? (u = f.name, l = f.type) : F(f) && (u = f);
  }
  if (l != null)
    return l === "ordinal" ? oe.Must : oe.Not;
  if (t === Wt) {
    var h = r;
    if (e === ki) {
      for (var v = h[a], c = 0; c < (v || []).length && c < s; c++)
        if ((o = S(v[n + c])) != null)
          return o;
    } else
      for (var c = 0; c < h.length && c < s; c++) {
        var d = h[n + c];
        if (d && (o = S(d[a])) != null)
          return o;
      }
  } else if (t === Ne) {
    var p = r;
    if (!u)
      return oe.Not;
    for (var c = 0; c < p.length && c < s; c++) {
      var g = p[c];
      if (g && (o = S(g[u])) != null)
        return o;
    }
  } else if (t === or) {
    var m = r;
    if (!u)
      return oe.Not;
    var v = m[u];
    if (!v || ae(v))
      return oe.Not;
    for (var c = 0; c < v.length && c < s; c++)
      if ((o = S(v[c])) != null)
        return o;
  } else if (t === le)
    for (var y = r, c = 0; c < y.length && c < s; c++) {
      var g = y[c], _ = so(g);
      if (!N(_))
        return oe.Not;
      if ((o = S(_[a])) != null)
        return o;
    }
  function S(x) {
    var w = F(x);
    if (x != null && isFinite(Number(x)) && x !== "")
      return w ? oe.Might : oe.Not;
    if (w && x !== "-")
      return oe.Must;
  }
  return oe.Not;
}
var FC = Q();
function HC(r, t, e) {
  var i = FC.get(t);
  if (!i)
    return e;
  var n = i(r);
  return n ? e.concat(n) : e;
}
var fp = lt(), GC = lt(), Xv = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getColorFromPalette = function(t, e, i) {
      var n = zt(this.get("color", !0)), a = this.get("colorLayer", !0);
      return d_(this, fp, n, a, t, e, i);
    }, r.prototype.clearColorPalette = function() {
      WC(this, fp);
    }, r;
  })()
);
function hp(r, t, e, i) {
  var n = zt(r.get(["aria", "decal", "decals"]));
  return d_(r, GC, n, null, t, e, i);
}
function UC(r, t) {
  for (var e = r.length, i = 0; i < e; i++)
    if (r[i].length > t)
      return r[i];
  return r[e - 1];
}
function d_(r, t, e, i, n, a, o) {
  a = a || r;
  var s = t(a), u = s.paletteIdx || 0, l = s.paletteNameMap = s.paletteNameMap || {};
  if (l.hasOwnProperty(n))
    return l[n];
  var f = o == null || !i ? e : UC(i, o);
  if (f = f || e, !(!f || !f.length)) {
    var h = f[u];
    return n && (l[n] = h), s.paletteIdx = (u + 1) % f.length, h;
  }
}
function WC(r, t) {
  t(r).paletteIdx = 0, t(r).paletteNameMap = {};
}
var Ho, Xn, vp, cp = "\0_ec_inner", YC = 1, Zv = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.init = function(e, i, n, a, o, s) {
      a = a || {}, this.option = null, this._theme = new Tt(a), this._locale = new Tt(o), this._optionManager = s;
    }, t.prototype.setOption = function(e, i, n) {
      var a = gp(i);
      this._optionManager.setOption(e, n, a), this._resetOption(null, a);
    }, t.prototype.resetOption = function(e, i) {
      return this._resetOption(e, gp(i));
    }, t.prototype._resetOption = function(e, i) {
      var n = !1, a = this._optionManager;
      if (!e || e === "recreate") {
        var o = a.mountOption(e === "recreate");
        !this.option || e === "recreate" ? vp(this, o) : (this.restoreData(), this._mergeOption(o, i)), n = !0;
      }
      if ((e === "timeline" || e === "media") && this.restoreData(), !e || e === "recreate" || e === "timeline") {
        var s = a.getTimelineOption(this);
        s && (n = !0, this._mergeOption(s, i));
      }
      if (!e || e === "recreate" || e === "media") {
        var u = a.getMediaOption(this);
        u.length && b(u, function(l) {
          n = !0, this._mergeOption(l, i);
        }, this);
      }
      return n;
    }, t.prototype.mergeOption = function(e) {
      this._mergeOption(e, null);
    }, t.prototype._mergeOption = function(e, i) {
      var n = this.option, a = this._componentsMap, o = this._componentsCount, s = [], u = Q(), l = i && i.replaceMergeMainTypeMap;
      BC(this), b(e, function(h, v) {
        h != null && (dt.hasClass(v) ? v && (s.push(v), u.set(v, !0)) : n[v] = n[v] == null ? J(h) : vt(n[v], h, !0));
      }), l && l.each(function(h, v) {
        dt.hasClass(v) && !u.get(v) && (s.push(v), u.set(v, !0));
      }), dt.topologicalTravel(s, dt.getAllClassMainTypes(), f, this);
      function f(h) {
        var v = HC(this, h, zt(e[h])), c = a.get(h), d = (
          // `!oldCmptList` means init. See the comment in `mappingToExists`
          c ? l && l.get(h) ? "replaceMerge" : "normalMerge" : "replaceAll"
        ), p = ub(c, v, d);
        pb(p, h, dt), n[h] = null, a.set(h, null), o.set(h, 0);
        var g = [], m = [], y = 0, _;
        b(p, function(S, x) {
          var w = S.existing, T = S.newOption;
          if (!T)
            w && (w.mergeOption({}, this), w.optionUpdated({}, !1));
          else {
            var C = h === "series", A = dt.getClass(
              h,
              S.keyInfo.subType,
              !C
              // Give a more detailed warn later if series don't exists
            );
            if (!A)
              return;
            if (h === "tooltip") {
              if (_)
                return;
              _ = !0;
            }
            if (w && w.constructor === A)
              w.name = S.keyInfo.name, w.mergeOption(T, this), w.optionUpdated(T, !1);
            else {
              var D = O({
                componentIndex: x
              }, S.keyInfo);
              w = new A(T, this, this, D), O(w, D), S.brandNew && (w.__requireNewView = !0), w.init(T, this, this), w.optionUpdated(null, !0);
            }
          }
          w ? (g.push(w.option), m.push(w), y++) : (g.push(void 0), m.push(void 0));
        }, this), n[h] = g, a.set(h, m), o.set(h, y), h === "series" && Ho(this);
      }
      this._seriesIndices || Ho(this);
    }, t.prototype.getOption = function() {
      var e = J(this.option);
      return b(e, function(i, n) {
        if (dt.hasClass(n)) {
          for (var a = zt(i), o = a.length, s = !1, u = o - 1; u >= 0; u--)
            a[u] && !Ba(a[u]) ? s = !0 : (a[u] = null, !s && o--);
          a.length = o, e[n] = a;
        }
      }), delete e[cp], e;
    }, t.prototype.setTheme = function(e) {
      this._theme = new Tt(e), this._resetOption("recreate", null);
    }, t.prototype.getTheme = function() {
      return this._theme;
    }, t.prototype.getLocaleModel = function() {
      return this._locale;
    }, t.prototype.setUpdatePayload = function(e) {
      this._payload = e;
    }, t.prototype.getUpdatePayload = function() {
      return this._payload;
    }, t.prototype.getComponent = function(e, i) {
      var n = this._componentsMap.get(e);
      if (n) {
        var a = n[i || 0];
        if (a)
          return a;
        if (i == null) {
          for (var o = 0; o < n.length; o++)
            if (n[o])
              return n[o];
        }
      }
    }, t.prototype.queryComponents = function(e) {
      var i = e.mainType;
      if (!i)
        return [];
      var n = e.index, a = e.id, o = e.name, s = this._componentsMap.get(i);
      if (!s || !s.length)
        return [];
      var u;
      return n != null ? (u = [], b(zt(n), function(l) {
        s[l] && u.push(s[l]);
      })) : a != null ? u = dp("id", a, s) : o != null ? u = dp("name", o, s) : u = Bt(s, function(l) {
        return !!l;
      }), pp(u, e);
    }, t.prototype.findComponents = function(e) {
      var i = e.query, n = e.mainType, a = s(i), o = a ? this.queryComponents(a) : Bt(this._componentsMap.get(n), function(l) {
        return !!l;
      });
      return u(pp(o, e));
      function s(l) {
        var f = n + "Index", h = n + "Id", v = n + "Name";
        return l && (l[f] != null || l[h] != null || l[v] != null) ? {
          mainType: n,
          // subType will be filtered finally.
          index: l[f],
          id: l[h],
          name: l[v]
        } : null;
      }
      function u(l) {
        return e.filter ? Bt(l, e.filter) : l;
      }
    }, t.prototype.eachComponent = function(e, i, n) {
      var a = this._componentsMap;
      if (et(e)) {
        var o = i, s = e;
        a.each(function(h, v) {
          for (var c = 0; h && c < h.length; c++) {
            var d = h[c];
            d && s.call(o, v, d, d.componentIndex);
          }
        });
      } else
        for (var u = F(e) ? a.get(e) : $(e) ? this.findComponents(e) : null, l = 0; u && l < u.length; l++) {
          var f = u[l];
          f && i.call(n, f, f.componentIndex);
        }
    }, t.prototype.getSeriesByName = function(e) {
      var i = Re(e, null);
      return Bt(this._componentsMap.get("series"), function(n) {
        return !!n && i != null && n.name === i;
      });
    }, t.prototype.getSeriesByIndex = function(e) {
      return this._componentsMap.get("series")[e];
    }, t.prototype.getSeriesByType = function(e) {
      return Bt(this._componentsMap.get("series"), function(i) {
        return !!i && i.subType === e;
      });
    }, t.prototype.getSeries = function() {
      return Bt(this._componentsMap.get("series"), function(e) {
        return !!e;
      });
    }, t.prototype.getSeriesCount = function() {
      return this._componentsCount.get("series");
    }, t.prototype.eachSeries = function(e, i) {
      Xn(this), b(this._seriesIndices, function(n) {
        var a = this._componentsMap.get("series")[n];
        e.call(i, a, n);
      }, this);
    }, t.prototype.eachRawSeries = function(e, i) {
      b(this._componentsMap.get("series"), function(n) {
        n && e.call(i, n, n.componentIndex);
      });
    }, t.prototype.eachSeriesByType = function(e, i, n) {
      Xn(this), b(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        o.subType === e && i.call(n, o, a);
      }, this);
    }, t.prototype.eachRawSeriesByType = function(e, i, n) {
      return b(this.getSeriesByType(e), i, n);
    }, t.prototype.isSeriesFiltered = function(e) {
      return Xn(this), this._seriesIndicesMap.get(e.componentIndex) == null;
    }, t.prototype.getCurrentSeriesIndices = function() {
      return (this._seriesIndices || []).slice();
    }, t.prototype.filterSeries = function(e, i) {
      Xn(this);
      var n = [];
      b(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        e.call(i, o, a) && n.push(a);
      }, this), this._seriesIndices = n, this._seriesIndicesMap = Q(n);
    }, t.prototype.restoreData = function(e) {
      Ho(this);
      var i = this._componentsMap, n = [];
      i.each(function(a, o) {
        dt.hasClass(o) && n.push(o);
      }), dt.topologicalTravel(n, dt.getAllClassMainTypes(), function(a) {
        b(i.get(a), function(o) {
          o && (a !== "series" || !XC(o, e)) && o.restoreData();
        });
      });
    }, t.internalField = (function() {
      Ho = function(e) {
        var i = e._seriesIndices = [];
        b(e._componentsMap.get("series"), function(n) {
          n && i.push(n.componentIndex);
        }), e._seriesIndicesMap = Q(i);
      }, Xn = function(e) {
      }, vp = function(e, i) {
        e.option = {}, e.option[cp] = YC, e._componentsMap = Q({
          series: []
        }), e._componentsCount = Q();
        var n = i.aria;
        $(n) && n.enabled == null && (n.enabled = !0), ZC(i, e._theme.option), vt(i, f_, !1), e._mergeOption(i, null);
      };
    })(), t;
  })(Tt)
);
function XC(r, t) {
  if (t) {
    var e = t.seriesIndex, i = t.seriesId, n = t.seriesName;
    return e != null && r.componentIndex !== e || i != null && r.id !== i || n != null && r.name !== n;
  }
}
function ZC(r, t) {
  var e = r.color && !r.colorLayer;
  b(t, function(i, n) {
    n === "colorLayer" && e || n === "color" && r.color || dt.hasClass(n) || (typeof i == "object" ? r[n] = r[n] ? vt(r[n], i, !1) : J(i) : r[n] == null && (r[n] = i));
  });
}
function dp(r, t, e) {
  if (N(t)) {
    var i = Q();
    return b(t, function(a) {
      if (a != null) {
        var o = Re(a, null);
        o != null && i.set(a, !0);
      }
    }), Bt(e, function(a) {
      return a && i.get(a[r]);
    });
  } else {
    var n = Re(t, null);
    return Bt(e, function(a) {
      return a && n != null && a[r] === n;
    });
  }
}
function pp(r, t) {
  return t.hasOwnProperty("subType") ? Bt(r, function(e) {
    return e && e.subType === t.subType;
  }) : r;
}
function gp(r) {
  var t = Q();
  return r && b(zt(r.replaceMerge), function(e) {
    t.set(e, !0);
  }), {
    replaceMergeMainTypeMap: t
  };
}
nr(Zv, Xv);
var $C = /^(min|max)?(.+)$/, qC = (
  /** @class */
  (function() {
    function r(t) {
      this._timelineOptions = [], this._mediaList = [], this._currentMediaIndices = [], this._api = t;
    }
    return r.prototype.setOption = function(t, e, i) {
      t && (b(zt(t.series), function(o) {
        o && o.data && ae(o.data) && If(o.data);
      }), b(zt(t.dataset), function(o) {
        o && o.source && ae(o.source) && If(o.source);
      })), t = J(t);
      var n = this._optionBackup, a = KC(t, e, !n);
      this._newBaseOption = a.baseOption, n ? (a.timelineOptions.length && (n.timelineOptions = a.timelineOptions), a.mediaList.length && (n.mediaList = a.mediaList), a.mediaDefault && (n.mediaDefault = a.mediaDefault)) : this._optionBackup = a;
    }, r.prototype.mountOption = function(t) {
      var e = this._optionBackup;
      return this._timelineOptions = e.timelineOptions, this._mediaList = e.mediaList, this._mediaDefault = e.mediaDefault, this._currentMediaIndices = [], J(t ? e.baseOption : this._newBaseOption);
    }, r.prototype.getTimelineOption = function(t) {
      var e, i = this._timelineOptions;
      if (i.length) {
        var n = t.getComponent("timeline");
        n && (e = J(
          // FIXME:TS as TimelineModel or quivlant interface
          i[n.getCurrentIndex()]
        ));
      }
      return e;
    }, r.prototype.getMediaOption = function(t) {
      var e = this._api.getWidth(), i = this._api.getHeight(), n = this._mediaList, a = this._mediaDefault, o = [], s = [];
      if (!n.length && !a)
        return s;
      for (var u = 0, l = n.length; u < l; u++)
        QC(n[u].query, e, i) && o.push(u);
      return !o.length && a && (o = [-1]), o.length && !jC(o, this._currentMediaIndices) && (s = Y(o, function(f) {
        return J(f === -1 ? a.option : n[f].option);
      })), this._currentMediaIndices = o, s;
    }, r;
  })()
);
function KC(r, t, e) {
  var i = [], n, a, o = r.baseOption, s = r.timeline, u = r.options, l = r.media, f = !!r.media, h = !!(u || s || o && o.timeline);
  o ? (a = o, a.timeline || (a.timeline = s)) : ((h || f) && (r.options = r.media = null), a = r), f && N(l) && b(l, function(c) {
    c && c.option && (c.query ? i.push(c) : n || (n = c));
  }), v(a), b(u, function(c) {
    return v(c);
  }), b(i, function(c) {
    return v(c.option);
  });
  function v(c) {
    b(t, function(d) {
      d(c, e);
    });
  }
  return {
    baseOption: a,
    timelineOptions: u || [],
    mediaDefault: n,
    mediaList: i
  };
}
function QC(r, t, e) {
  var i = {
    width: t,
    height: e,
    aspectratio: t / e
    // lower case for convenience.
  }, n = !0;
  return b(r, function(a, o) {
    var s = o.match($C);
    if (!(!s || !s[1] || !s[2])) {
      var u = s[1], l = s[2].toLowerCase();
      JC(i[l], a, u) || (n = !1);
    }
  }), n;
}
function JC(r, t, e) {
  return e === "min" ? r >= t : e === "max" ? r <= t : r === t;
}
function jC(r, t) {
  return r.join(",") === t.join(",");
}
var Ae = b, Xa = $, mp = ["areaStyle", "lineStyle", "nodeStyle", "linkStyle", "chordStyle", "label", "labelLine"];
function Yl(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0, i = mp.length; e < i; e++) {
      var n = mp[e], a = t.normal, o = t.emphasis;
      a && a[n] && (r[n] = r[n] || {}, r[n].normal ? vt(r[n].normal, a[n]) : r[n].normal = a[n], a[n] = null), o && o[n] && (r[n] = r[n] || {}, r[n].emphasis ? vt(r[n].emphasis, o[n]) : r[n].emphasis = o[n], o[n] = null);
    }
}
function Ht(r, t, e) {
  if (r && r[t] && (r[t].normal || r[t].emphasis)) {
    var i = r[t].normal, n = r[t].emphasis;
    i && (e ? (r[t].normal = r[t].emphasis = null, pt(r[t], i)) : r[t] = i), n && (r.emphasis = r.emphasis || {}, r.emphasis[t] = n, n.focus && (r.emphasis.focus = n.focus), n.blurScope && (r.emphasis.blurScope = n.blurScope));
  }
}
function pa(r) {
  Ht(r, "itemStyle"), Ht(r, "lineStyle"), Ht(r, "areaStyle"), Ht(r, "label"), Ht(r, "labelLine"), Ht(r, "upperLabel"), Ht(r, "edgeLabel");
}
function Mt(r, t) {
  var e = Xa(r) && r[t], i = Xa(e) && e.textStyle;
  if (i)
    for (var n = 0, a = gd.length; n < a; n++) {
      var o = gd[n];
      i.hasOwnProperty(o) && (e[o] = i[o]);
    }
}
function pe(r) {
  r && (pa(r), Mt(r, "label"), r.emphasis && Mt(r.emphasis, "label"));
}
function tA(r) {
  if (Xa(r)) {
    Yl(r), pa(r), Mt(r, "label"), Mt(r, "upperLabel"), Mt(r, "edgeLabel"), r.emphasis && (Mt(r.emphasis, "label"), Mt(r.emphasis, "upperLabel"), Mt(r.emphasis, "edgeLabel"));
    var t = r.markPoint;
    t && (Yl(t), pe(t));
    var e = r.markLine;
    e && (Yl(e), pe(e));
    var i = r.markArea;
    i && pe(i);
    var n = r.data;
    if (r.type === "graph") {
      n = n || r.nodes;
      var a = r.links || r.edges;
      if (a && !ae(a))
        for (var o = 0; o < a.length; o++)
          pe(a[o]);
      b(r.categories, function(l) {
        pa(l);
      });
    }
    if (n && !ae(n))
      for (var o = 0; o < n.length; o++)
        pe(n[o]);
    if (t = r.markPoint, t && t.data)
      for (var s = t.data, o = 0; o < s.length; o++)
        pe(s[o]);
    if (e = r.markLine, e && e.data)
      for (var u = e.data, o = 0; o < u.length; o++)
        N(u[o]) ? (pe(u[o][0]), pe(u[o][1])) : pe(u[o]);
    r.type === "gauge" ? (Mt(r, "axisLabel"), Mt(r, "title"), Mt(r, "detail")) : r.type === "treemap" ? (Ht(r.breadcrumb, "itemStyle"), b(r.levels, function(l) {
      pa(l);
    })) : r.type === "tree" && pa(r.leaves);
  }
}
function ur(r) {
  return N(r) ? r : r ? [r] : [];
}
function yp(r) {
  return (N(r) ? r[0] : r) || {};
}
function eA(r, t) {
  Ae(ur(r.series), function(i) {
    Xa(i) && tA(i);
  });
  var e = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "parallelAxis", "radar"];
  t && e.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), Ae(e, function(i) {
    Ae(ur(r[i]), function(n) {
      n && (Mt(n, "axisLabel"), Mt(n.axisPointer, "label"));
    });
  }), Ae(ur(r.parallel), function(i) {
    var n = i && i.parallelAxisDefault;
    Mt(n, "axisLabel"), Mt(n && n.axisPointer, "label");
  }), Ae(ur(r.calendar), function(i) {
    Ht(i, "itemStyle"), Mt(i, "dayLabel"), Mt(i, "monthLabel"), Mt(i, "yearLabel");
  }), Ae(ur(r.radar), function(i) {
    Mt(i, "name"), i.name && i.axisName == null && (i.axisName = i.name, delete i.name), i.nameGap != null && i.axisNameGap == null && (i.axisNameGap = i.nameGap, delete i.nameGap);
  }), Ae(ur(r.geo), function(i) {
    Xa(i) && (pe(i), Ae(ur(i.regions), function(n) {
      pe(n);
    }));
  }), Ae(ur(r.timeline), function(i) {
    pe(i), Ht(i, "label"), Ht(i, "itemStyle"), Ht(i, "controlStyle", !0);
    var n = i.data;
    N(n) && b(n, function(a) {
      $(a) && (Ht(a, "label"), Ht(a, "itemStyle"));
    });
  }), Ae(ur(r.toolbox), function(i) {
    Ht(i, "iconStyle"), Ae(i.feature, function(n) {
      Ht(n, "iconStyle");
    });
  }), Mt(yp(r.axisPointer), "label"), Mt(yp(r.tooltip).axisPointer, "label");
}
function rA(r, t) {
  for (var e = t.split(","), i = r, n = 0; n < e.length && (i = i && i[e[n]], i != null); n++)
    ;
  return i;
}
function iA(r, t, e, i) {
  for (var n = t.split(","), a = r, o, s = 0; s < n.length - 1; s++)
    o = n[s], a[o] == null && (a[o] = {}), a = a[o];
  a[n[s]] == null && (a[n[s]] = e);
}
function _p(r) {
  r && b(nA, function(t) {
    t[0] in r && !(t[1] in r) && (r[t[1]] = r[t[0]]);
  });
}
var nA = [["x", "left"], ["y", "top"], ["x2", "right"], ["y2", "bottom"]], aA = ["grid", "geo", "parallel", "legend", "toolbox", "title", "visualMap", "dataZoom", "timeline"], Xl = [["borderRadius", "barBorderRadius"], ["borderColor", "barBorderColor"], ["borderWidth", "barBorderWidth"]];
function Zn(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0; e < Xl.length; e++) {
      var i = Xl[e][1], n = Xl[e][0];
      t[i] != null && (t[n] = t[i]);
    }
}
function Sp(r) {
  r && r.alignTo === "edge" && r.margin != null && r.edgeDistance == null && (r.edgeDistance = r.margin);
}
function xp(r) {
  r && r.downplay && !r.blur && (r.blur = r.downplay);
}
function oA(r) {
  r && r.focusNodeAdjacency != null && (r.emphasis = r.emphasis || {}, r.emphasis.focus == null && (r.emphasis.focus = "adjacency"));
}
function p_(r, t) {
  if (r)
    for (var e = 0; e < r.length; e++)
      t(r[e]), r[e] && p_(r[e].children, t);
}
function g_(r, t) {
  eA(r, t), r.series = zt(r.series), b(r.series, function(e) {
    if ($(e)) {
      var i = e.type;
      if (i === "line")
        e.clipOverflow != null && (e.clip = e.clipOverflow);
      else if (i === "pie" || i === "gauge") {
        e.clockWise != null && (e.clockwise = e.clockWise), Sp(e.label);
        var n = e.data;
        if (n && !ae(n))
          for (var a = 0; a < n.length; a++)
            Sp(n[a]);
        e.hoverOffset != null && (e.emphasis = e.emphasis || {}, (e.emphasis.scaleSize = null) && (e.emphasis.scaleSize = e.hoverOffset));
      } else if (i === "gauge") {
        var o = rA(e, "pointer.color");
        o != null && iA(e, "itemStyle.color", o);
      } else if (i === "bar") {
        Zn(e), Zn(e.backgroundStyle), Zn(e.emphasis);
        var n = e.data;
        if (n && !ae(n))
          for (var a = 0; a < n.length; a++)
            typeof n[a] == "object" && (Zn(n[a]), Zn(n[a] && n[a].emphasis));
      } else if (i === "sunburst") {
        var s = e.highlightPolicy;
        s && (e.emphasis = e.emphasis || {}, e.emphasis.focus || (e.emphasis.focus = s)), xp(e), p_(e.data, xp);
      } else i === "graph" || i === "sankey" ? oA(e) : i === "map" && (e.mapType && !e.map && (e.map = e.mapType), e.mapLocation && pt(e, e.mapLocation));
      e.hoverAnimation != null && (e.emphasis = e.emphasis || {}, e.emphasis && e.emphasis.scale == null && (e.emphasis.scale = e.hoverAnimation)), _p(e);
    }
  }), r.dataRange && (r.visualMap = r.dataRange), b(aA, function(e) {
    var i = r[e];
    i && (N(i) || (i = [i]), b(i, function(n) {
      _p(n);
    }));
  });
}
var sA = hv(uA);
function uA(r) {
  var t = Q();
  r.eachSeries(function(e) {
    var i = e.get("stack");
    if (i) {
      var n = t.get(i) || t.set(i, []), a = e.getData(), o = {
        // Used for calculate axis extent automatically.
        // TODO: Type getCalculationInfo return more specific type?
        stackResultDimension: a.getCalculationInfo("stackResultDimension"),
        stackedOverDimension: a.getCalculationInfo("stackedOverDimension"),
        stackedDimension: a.getCalculationInfo("stackedDimension"),
        stackedByDimension: a.getCalculationInfo("stackedByDimension"),
        isStackedByIndex: a.getCalculationInfo("isStackedByIndex"),
        data: a,
        seriesModel: e
      };
      if (!o.stackedDimension || !(o.isStackedByIndex || o.stackedByDimension))
        return;
      n.push(o);
    }
  }), t.each(function(e) {
    if (e.length !== 0) {
      var i = e[0].seriesModel, n = i.get("stackOrder") || "seriesAsc";
      n === "seriesDesc" && e.reverse(), b(e, function(a, o) {
        a.data.setCalculationInfo("stackedOnSeries", o > 0 ? e[o - 1].seriesModel : null);
      }), lA(e);
    }
  });
}
function lA(r) {
  b(r, function(t, e) {
    var i = [], n = [NaN, NaN], a = [t.stackResultDimension, t.stackedOverDimension], o = t.data, s = t.isStackedByIndex, u = t.seriesModel.get("stackStrategy") || "samesign";
    o.modify(a, function(l, f, h) {
      var v = o.get(t.stackedDimension, h);
      if (isNaN(v))
        return n;
      var c, d;
      s ? d = o.getRawIndex(h) : c = o.get(t.stackedByDimension, h);
      for (var p = NaN, g = e - 1; g >= 0; g--) {
        var m = r[g];
        if (s || (d = m.data.rawIndexOf(m.stackedByDimension, c)), d >= 0) {
          var y = m.data.getByRawIndex(m.stackResultDimension, d);
          if (u === "all" || u === "positive" && y > 0 || u === "negative" && y < 0 || u === "samesign" && v >= 0 && y > 0 || u === "samesign" && v <= 0 && y < 0) {
            v = pi(v, y), p = y;
            break;
          }
        }
      }
      return i[0] = v, i[1] = p, i;
    });
  });
}
var Bu = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r(t) {
      this.data = t.data || (t.sourceFormat === or ? {} : []), this.sourceFormat = t.sourceFormat || v0, this.seriesLayoutBy = t.seriesLayoutBy || er, this.startIndex = t.startIndex || 0, this.dimensionsDetectedCount = t.dimensionsDetectedCount, this.metaRawOption = t.metaRawOption;
      var e = this.dimensionsDefine = t.dimensionsDefine;
      if (e)
        for (var i = 0; i < e.length; i++) {
          var n = e[i];
          n.type == null && c_(this, i) === oe.Must && (n.type = "ordinal");
        }
    }
    return r;
  })()
);
function $v(r) {
  return r instanceof Bu;
}
function gh(r, t, e) {
  e = e || y_(r);
  var i = t.seriesLayoutBy, n = hA(r, e, i, t.sourceHeader, t.dimensions), a = new Bu({
    data: r,
    sourceFormat: e,
    seriesLayoutBy: i,
    dimensionsDefine: n.dimensionsDefine,
    startIndex: n.startIndex,
    dimensionsDetectedCount: n.dimensionsDetectedCount,
    metaRawOption: J(t)
  });
  return a;
}
function m_(r) {
  return new Bu({
    data: r,
    sourceFormat: ae(r) ? Br : le
  });
}
function fA(r) {
  return new Bu({
    data: r.data,
    sourceFormat: r.sourceFormat,
    seriesLayoutBy: r.seriesLayoutBy,
    dimensionsDefine: J(r.dimensionsDefine),
    startIndex: r.startIndex,
    dimensionsDetectedCount: r.dimensionsDetectedCount
  });
}
function y_(r) {
  var t = v0;
  if (ae(r))
    t = Br;
  else if (N(r)) {
    r.length === 0 && (t = Wt);
    for (var e = 0, i = r.length; e < i; e++) {
      var n = r[e];
      if (n != null) {
        if (N(n) || ae(n)) {
          t = Wt;
          break;
        } else if ($(n)) {
          t = Ne;
          break;
        }
      }
    }
  } else if ($(r)) {
    for (var a in r)
      if (ie(r, a) && ne(r[a])) {
        t = or;
        break;
      }
  }
  return t;
}
function hA(r, t, e, i, n) {
  var a, o;
  if (!r)
    return {
      dimensionsDefine: wp(n),
      startIndex: o,
      dimensionsDetectedCount: a
    };
  if (t === Wt) {
    var s = r;
    i === "auto" || i == null ? bp(function(l) {
      l != null && l !== "-" && (F(l) ? o == null && (o = 1) : o = 0);
    }, e, s, 10) : o = wt(i) ? i : i ? 1 : 0, !n && o === 1 && (n = [], bp(function(l, f) {
      n[f] = l != null ? l + "" : "";
    }, e, s, 1 / 0)), a = n ? n.length : e === ki ? s.length : s[0] ? s[0].length : null;
  } else if (t === Ne)
    n || (n = vA(r));
  else if (t === or)
    n || (n = [], b(r, function(l, f) {
      n.push(f);
    }));
  else if (t === le) {
    var u = so(r[0]);
    a = N(u) && u.length || 1;
  }
  return {
    startIndex: o,
    dimensionsDefine: wp(n),
    dimensionsDetectedCount: a
  };
}
function vA(r) {
  for (var t = 0, e; t < r.length && !(e = r[t++]); )
    ;
  if (e)
    return ot(e);
}
function wp(r) {
  if (r) {
    var t = Q();
    return Y(r, function(e, i) {
      e = $(e) ? e : {
        name: e
      };
      var n = {
        name: e.name,
        displayName: e.displayName,
        type: e.type
      };
      if (n.name == null)
        return n;
      n.name += "", n.displayName == null && (n.displayName = n.name);
      var a = t.get(n.name);
      return a ? n.name += "-" + a.count++ : t.set(n.name, {
        count: 1
      }), n;
    });
  }
}
function bp(r, t, e, i) {
  if (t === ki)
    for (var n = 0; n < e.length && n < i; n++)
      r(e[n] ? e[n][0] : null, n);
  else
    for (var a = e[0] || [], n = 0; n < a.length && n < i; n++)
      r(a[n], n);
}
function __(r) {
  var t = r.sourceFormat;
  return t === Ne || t === or;
}
var ui, li, fi, hi, Tp, Mp, S_ = (
  /** @class */
  (function() {
    function r(t, e) {
      var i = $v(t) ? t : m_(t);
      this._source = i;
      var n = this._data = i.data, a = i.sourceFormat;
      i.seriesLayoutBy, a === Br && (this._offset = 0, this._dimSize = e, this._data = n), Mp(this, n, i);
    }
    return r.prototype.getSource = function() {
      return this._source;
    }, r.prototype.count = function() {
      return 0;
    }, r.prototype.getItem = function(t, e) {
    }, r.prototype.appendData = function(t) {
    }, r.prototype.clean = function() {
    }, r.protoInitialize = (function() {
      var t = r.prototype;
      t.pure = !1, t.persistent = !0;
    })(), r.internalField = (function() {
      var t;
      Mp = function(o, s, u) {
        var l = u.sourceFormat, f = u.seriesLayoutBy, h = u.startIndex, v = u.dimensionsDefine, c = Tp[qv(l, f)];
        if (O(o, c), l === Br)
          o.getItem = e, o.count = n, o.fillStorage = i;
        else {
          var d = x_(l, f);
          o.getItem = q(d, null, s, h, v);
          var p = w_(l, f);
          o.count = q(p, null, s, h, v);
        }
      };
      var e = function(o, s) {
        o = o - this._offset, s = s || [];
        for (var u = this._data, l = this._dimSize, f = l * o, h = 0; h < l; h++)
          s[h] = u[f + h];
        return s;
      }, i = function(o, s, u, l) {
        for (var f = this._data, h = this._dimSize, v = 0; v < h; v++) {
          for (var c = l[v], d = c[0] == null ? 1 / 0 : c[0], p = c[1] == null ? -1 / 0 : c[1], g = s - o, m = u[v], y = 0; y < g; y++) {
            var _ = f[y * h + v];
            m[o + y] = _, _ < d && (d = _), _ > p && (p = _);
          }
          c[0] = d, c[1] = p;
        }
      }, n = function() {
        return this._data ? this._data.length / this._dimSize : 0;
      };
      Tp = (t = {}, t[Wt + "_" + er] = {
        pure: !0,
        appendData: a
      }, t[Wt + "_" + ki] = {
        pure: !0,
        appendData: function() {
          throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
        }
      }, t[Ne] = {
        pure: !0,
        appendData: a
      }, t[or] = {
        pure: !0,
        appendData: function(o) {
          var s = this._data;
          b(o, function(u, l) {
            for (var f = s[l] || (s[l] = []), h = 0; h < (u || []).length; h++)
              f.push(u[h]);
          });
        }
      }, t[le] = {
        appendData: a
      }, t[Br] = {
        persistent: !1,
        pure: !0,
        appendData: function(o) {
          this._data = o;
        },
        // Clean self if data is already used.
        clean: function() {
          this._offset += this.count(), this._data = null;
        }
      }, t);
      function a(o) {
        for (var s = 0; s < o.length; s++)
          this._data.push(o[s]);
      }
    })(), r;
  })()
), Go = function(r) {
  N(r) || Wy("series.data or dataset.source must be an array.");
};
ui = {}, ui[Wt + "_" + er] = Go, ui[Wt + "_" + ki] = Go, ui[Ne] = Go, ui[or] = function(r, t) {
  for (var e = 0; e < t.length; e++) {
    var i = t[e].name;
    i == null && Wy("dimension name must not be null/undefined.");
  }
}, ui[le] = Go;
var Cp = function(r, t, e, i) {
  return r[i];
}, cA = (li = {}, li[Wt + "_" + er] = function(r, t, e, i) {
  return r[i + t];
}, li[Wt + "_" + ki] = function(r, t, e, i, n) {
  i += t;
  for (var a = n || [], o = r, s = 0; s < o.length; s++) {
    var u = o[s];
    a[s] = u ? u[i] : null;
  }
  return a;
}, li[Ne] = Cp, li[or] = function(r, t, e, i, n) {
  for (var a = n || [], o = 0; o < e.length; o++) {
    var s = e[o].name, u = s != null ? r[s] : null;
    a[o] = u ? u[i] : null;
  }
  return a;
}, li[le] = Cp, li);
function x_(r, t) {
  var e = cA[qv(r, t)];
  return e;
}
var Ap = function(r, t, e) {
  return r.length;
}, dA = (fi = {}, fi[Wt + "_" + er] = function(r, t, e) {
  return Math.max(0, r.length - t);
}, fi[Wt + "_" + ki] = function(r, t, e) {
  var i = r[0];
  return i ? Math.max(0, i.length - t) : 0;
}, fi[Ne] = Ap, fi[or] = function(r, t, e) {
  var i = e[0].name, n = i != null ? r[i] : null;
  return n ? n.length : 0;
}, fi[le] = Ap, fi);
function w_(r, t) {
  var e = dA[qv(r, t)];
  return e;
}
var Zl = function(r, t, e) {
  return r[t];
}, pA = (hi = {}, hi[Wt] = Zl, hi[Ne] = function(r, t, e) {
  return r[e];
}, hi[or] = Zl, hi[le] = function(r, t, e) {
  var i = so(r);
  return i instanceof Array ? i[t] : i;
}, hi[Br] = Zl, hi);
function b_(r) {
  var t = pA[r];
  return t;
}
function qv(r, t) {
  return r === Wt ? r + "_" + t : r;
}
function Tn(r, t, e) {
  if (r) {
    var i = r.getRawDataItem(t);
    if (i != null) {
      var n = r.getStore(), a = n.getSource().sourceFormat;
      if (e != null) {
        var o = r.getDimensionIndex(e), s = n.getDimensionProperty(o);
        return b_(a)(i, o, s);
      } else {
        var u = i;
        return a === le && (u = so(i)), u;
      }
    }
  }
}
var gA = /\{@(.+?)\}/g, mA = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getDataParams = function(t, e) {
      var i = this.getData(e), n = this.getRawValue(t, e), a = i.getRawIndex(t), o = i.getName(t), s = i.getRawDataItem(t), u = i.getItemVisual(t, "style"), l = u && u[i.getItemVisual(t, "drawType") || "fill"], f = u && u.stroke, h = this.mainType, v = h === "series", c = i.userOutput && i.userOutput.get();
      return {
        componentType: h,
        componentSubType: this.subType,
        componentIndex: this.componentIndex,
        seriesType: v ? this.subType : null,
        seriesIndex: this.seriesIndex,
        seriesId: v ? this.id : null,
        seriesName: v ? this.name : null,
        name: o,
        dataIndex: a,
        data: s,
        dataType: e,
        value: n,
        color: l,
        borderColor: f,
        dimensionNames: c ? c.fullDimensions : null,
        encode: c ? c.encode : null,
        // Param name list for mapping `a`, `b`, `c`, `d`, `e`
        $vars: ["seriesName", "name", "value"]
      };
    }, r.prototype.getFormattedLabel = function(t, e, i, n, a, o) {
      e = e || "normal";
      var s = this.getData(i), u = this.getDataParams(t, i);
      if (o && (u.value = o.interpolatedValue), n != null && N(u.value) && (u.value = u.value[n]), !a) {
        var l = s.getItemModel(t);
        a = l.get(e === "normal" ? ["label", "formatter"] : [e, "label", "formatter"]);
      }
      if (et(a))
        return u.status = e, u.dimensionIndex = n, a(u);
      if (F(a)) {
        var f = o_(a, u);
        return f.replace(gA, function(h, v) {
          var c = v.length, d = v;
          d.charAt(0) === "[" && d.charAt(c - 1) === "]" && (d = +d.slice(1, c - 1));
          var p = Tn(s, t, d);
          if (o && N(o.interpolatedValue)) {
            var g = s.getDimensionIndex(d);
            g >= 0 && (p = o.interpolatedValue[g]);
          }
          return p != null ? p + "" : "";
        });
      }
    }, r.prototype.getRawValue = function(t, e) {
      return Tn(this.getData(e), t);
    }, r.prototype.formatTooltip = function(t, e, i) {
    }, r;
  })()
);
function Dp(r) {
  var t, e;
  return $(r) ? r.type && (e = r) : t = r, {
    text: t,
    // markers: markers || markersExisting,
    frag: e
  };
}
function Da(r) {
  return new yA(r);
}
var yA = (
  /** @class */
  (function() {
    function r(t) {
      t = t || {}, this._reset = t.reset, this._plan = t.plan, this._count = t.count, this._onDirty = t.onDirty, this._dirty = !0;
    }
    return r.prototype.perform = function(t) {
      var e = this._upstream, i = t && t.skip;
      if (this._dirty && e) {
        var n = this.context;
        n.data = n.outputData = e.context.outputData;
      }
      this.__pipeline && (this.__pipeline.currentTask = this);
      var a;
      this._plan && !i && (a = this._plan(this.context));
      var o = f(this._modBy), s = this._modDataCount || 0, u = f(t && t.modBy), l = t && t.modDataCount || 0;
      (o !== u || s !== l) && (a = "reset");
      function f(y) {
        return !(y >= 1) && (y = 1), y;
      }
      var h;
      (this._dirty || a === "reset") && (this._dirty = !1, h = this._doReset(i)), this._modBy = u, this._modDataCount = l;
      var v = t && t.step;
      if (e ? this._dueEnd = e._outputDueEnd : this._dueEnd = this._count ? this._count(this.context) : 1 / 0, this._progress) {
        var c = this._dueIndex, d = Math.min(v != null ? this._dueIndex + v : 1 / 0, this._dueEnd);
        if (!i && (h || c < d)) {
          var p = this._progress;
          if (N(p))
            for (var g = 0; g < p.length; g++)
              this._doProgress(p[g], c, d, u, l);
          else
            this._doProgress(p, c, d, u, l);
        }
        this._dueIndex = d;
        var m = this._settedOutputEnd != null ? this._settedOutputEnd : d;
        this._outputDueEnd = m;
      } else
        this._dueIndex = this._outputDueEnd = this._settedOutputEnd != null ? this._settedOutputEnd : this._dueEnd;
      return this.unfinished();
    }, r.prototype.dirty = function() {
      this._dirty = !0, this._onDirty && this._onDirty(this.context);
    }, r.prototype._doProgress = function(t, e, i, n, a) {
      Ip.reset(e, i, n, a), this._callingProgress = t, this._callingProgress({
        start: e,
        end: i,
        count: i - e,
        next: Ip.next
      }, this.context);
    }, r.prototype._doReset = function(t) {
      this._dueIndex = this._outputDueEnd = this._dueEnd = 0, this._settedOutputEnd = null;
      var e, i;
      !t && this._reset && (e = this._reset(this.context), e && e.progress && (i = e.forceFirstProgress, e = e.progress), N(e) && !e.length && (e = null)), this._progress = e, this._modBy = this._modDataCount = null;
      var n = this._downstream;
      return n && n.dirty(), i;
    }, r.prototype.unfinished = function() {
      return this._progress && this._dueIndex < this._dueEnd;
    }, r.prototype.pipe = function(t) {
      (this._downstream !== t || this._dirty) && (this._downstream = t, t._upstream = this, t.dirty());
    }, r.prototype.dispose = function() {
      this._disposed || (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, this._disposed = !0);
    }, r.prototype.getUpstream = function() {
      return this._upstream;
    }, r.prototype.getDownstream = function() {
      return this._downstream;
    }, r.prototype.setOutputEnd = function(t) {
      this._outputDueEnd = this._settedOutputEnd = t;
    }, r;
  })()
), Ip = /* @__PURE__ */ (function() {
  var r, t, e, i, n, a = {
    reset: function(u, l, f, h) {
      t = u, r = l, e = f, i = h, n = Math.ceil(i / e), a.next = e > 1 && i > 0 ? s : o;
    }
  };
  return a;
  function o() {
    return t < r ? t++ : null;
  }
  function s() {
    var u = t % n * e + Math.ceil(t / n), l = t >= r ? null : u < i ? u : t;
    return t++, l;
  }
})();
function Ts(r, t) {
  var e = t && t.type;
  return e === "ordinal" ? r : (e === "time" && !wt(r) && r != null && r !== "-" && (r = +Rn(r)), r == null || r === "" ? NaN : Number(r));
}
Q({
  number: function(r) {
    return parseFloat(r);
  },
  time: function(r) {
    return +Rn(r);
  },
  trim: function(r) {
    return F(r) ? qe(r) : r;
  }
});
var _A = (
  /** @class */
  (function() {
    function r(t, e) {
      var i = t === "desc";
      this._resultLT = i ? 1 : -1, e == null && (e = i ? "min" : "max"), this._incomparable = e === "min" ? -1 / 0 : 1 / 0;
    }
    return r.prototype.evaluate = function(t, e) {
      var i = wt(t) ? t : Fs(t), n = wt(e) ? e : Fs(e), a = isNaN(i), o = isNaN(n);
      if (a && (i = this._incomparable), o && (n = this._incomparable), a && o) {
        var s = F(t), u = F(e);
        s && (i = u ? t : 0), u && (n = s ? e : 0);
      }
      return i < n ? this._resultLT : i > n ? -this._resultLT : 0;
    }, r;
  })()
);
function T_(r) {
  var t = "", e = -1 / 0, i = -1 / 0, n = 1 / 0, a = 1 / 0;
  return r && (r.g != null && (t += "G" + r.g, e = r.g), r.ge != null && (t += "GE" + r.ge, i = r.ge), r.l != null && (t += "L" + r.l, n = r.l), r.le != null && (t += "LE" + r.le, a = r.le)), {
    key: t,
    g: e,
    ge: i,
    l: n,
    le: a
  };
}
function M_(r, t) {
  return t > r.g && t >= r.ge && t < r.l && t <= r.le;
}
var SA = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.getRawData = function() {
      throw new Error("not supported");
    }, r.prototype.getRawDataItem = function(t) {
      throw new Error("not supported");
    }, r.prototype.cloneRawData = function() {
    }, r.prototype.getDimensionInfo = function(t) {
    }, r.prototype.cloneAllDimensionInfo = function() {
    }, r.prototype.count = function() {
    }, r.prototype.retrieveValue = function(t, e) {
    }, r.prototype.retrieveValueFromItem = function(t, e) {
    }, r.prototype.convertValue = function(t, e) {
      return Ts(t, e);
    }, r;
  })()
);
function xA(r, t) {
  var e = new SA(), i = r.data, n = e.sourceFormat = r.sourceFormat, a = r.startIndex, o = "";
  r.seriesLayoutBy !== er && re(o);
  var s = [], u = {}, l = r.dimensionsDefine;
  if (l)
    b(l, function(p, g) {
      var m = p.name, y = {
        index: g,
        name: m,
        displayName: p.displayName
      };
      if (s.push(y), m != null) {
        var _ = "";
        ie(u, m) && re(_), u[m] = y;
      }
    });
  else
    for (var f = 0; f < r.dimensionsDetectedCount; f++)
      s.push({
        index: f
      });
  var h = x_(n, er);
  t.__isBuiltIn && (e.getRawDataItem = function(p) {
    return h(i, a, s, p);
  }, e.getRawData = q(wA, null, r)), e.cloneRawData = q(bA, null, r);
  var v = w_(n, er);
  e.count = q(v, null, i, a, s);
  var c = b_(n);
  e.retrieveValue = function(p, g) {
    var m = h(i, a, s, p);
    return d(m, g);
  };
  var d = e.retrieveValueFromItem = function(p, g) {
    if (p != null) {
      var m = s[g];
      if (m)
        return c(p, g, m.name);
    }
  };
  return e.getDimensionInfo = q(TA, null, s, u), e.cloneAllDimensionInfo = q(MA, null, s), e;
}
function wA(r) {
  var t = r.sourceFormat;
  if (!Kv(t)) {
    var e = "";
    re(e);
  }
  return r.data;
}
function bA(r) {
  var t = r.sourceFormat, e = r.data;
  if (!Kv(t)) {
    var i = "";
    re(i);
  }
  if (t === Wt) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(e[a].slice());
    return n;
  } else if (t === Ne) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(O({}, e[a]));
    return n;
  }
}
function TA(r, t, e) {
  if (e != null) {
    if (wt(e) || !isNaN(e) && !ie(t, e))
      return r[e];
    if (ie(t, e))
      return t[e];
  }
}
function MA(r) {
  return J(r);
}
var C_ = Q();
function CA(r) {
  r = J(r);
  var t = r.type, e = "";
  t || re(e);
  var i = t.split(":");
  i.length !== 2 && re(e);
  var n = !1;
  i[0] === "echarts" && (t = i[1], n = !0), r.__isBuiltIn = n, C_.set(t, r);
}
function AA(r, t, e) {
  var i = zt(r), n = i.length, a = "";
  n || re(a);
  for (var o = 0, s = n; o < s; o++) {
    var u = i[o];
    t = DA(u, t), o !== s - 1 && (t.length = Math.max(t.length, 1));
  }
  return t;
}
function DA(r, t, e, i) {
  var n = "";
  t.length || re(n), $(r) || re(n);
  var a = r.type, o = C_.get(a);
  o || re(n);
  var s = Y(t, function(l) {
    return xA(l, o);
  }), u = zt(o.transform({
    upstream: s[0],
    upstreamList: s,
    config: J(r.config)
  }));
  return Y(u, function(l, f) {
    var h = "";
    $(l) || re(h), l.data || re(h);
    var v = y_(l.data);
    Kv(v) || re(h);
    var c, d = t[0];
    if (d && f === 0 && !l.dimensions) {
      var p = d.startIndex;
      p && (l.data = d.data.slice(0, p).concat(l.data)), c = {
        seriesLayoutBy: er,
        sourceHeader: p,
        dimensions: d.metaRawOption.dimensions
      };
    } else
      c = {
        seriesLayoutBy: er,
        sourceHeader: 0,
        dimensions: l.dimensions
      };
    return gh(l.data, c, null);
  });
}
function Kv(r) {
  return r === Wt || r === Ne;
}
var IA = typeof Uint32Array === On ? Array : Uint32Array, LA = typeof Uint16Array === On ? Array : Uint16Array, A_ = typeof Int32Array === On ? Array : Int32Array, Lp = typeof Float64Array === On ? Array : Float64Array, D_ = {
  float: Lp,
  int: A_,
  // Ordinal data type can be string or int
  ordinal: Array,
  number: Array,
  time: Lp
}, $l;
function Zi(r) {
  return r > 65535 ? IA : LA;
}
function PA(r) {
  var t = r.constructor;
  return t === Array ? r.slice() : new t(r);
}
function Pp(r, t, e, i, n) {
  var a = D_[e || "float"];
  if (n) {
    var o = r[t], s = o && o.length;
    if (s !== i) {
      for (var u = new a(i), l = 0; l < s; l++)
        u[l] = o[l];
      r[t] = u;
    }
  } else
    r[t] = new a(i);
}
var mh = (
  /** @class */
  (function() {
    function r() {
      this._chunks = [], this._rawExtent = [], this._extent = [], this._count = 0, this._rawCount = 0, this._calcDimNameToIdx = Q();
    }
    return r.prototype.initData = function(t, e, i) {
      this._provider = t, this._chunks = [], this._indices = null, this.getRawIndex = this._getRawIdxIdentity;
      var n = t.getSource(), a = this.defaultDimValueGetter = $l[n.sourceFormat];
      this._dimValueGetter = i || a, this._rawExtent = [], __(n), this._dimensions = Y(e, function(o) {
        return {
          // Only pick these two props. Not leak other properties like orderMeta.
          type: o.type,
          property: o.property
        };
      }), this._initDataFromProvider(0, t.count());
    }, r.prototype.getProvider = function() {
      return this._provider;
    }, r.prototype.getSource = function() {
      return this._provider.getSource();
    }, r.prototype.ensureCalculationDimension = function(t, e) {
      var i = this._calcDimNameToIdx, n = this._dimensions, a = i.get(t);
      if (a != null) {
        if (n[a].type === e)
          return a;
      } else
        a = n.length;
      return n[a] = {
        type: e
      }, i.set(t, a), this._chunks[a] = new D_[e || "float"](this._rawCount), this._rawExtent[a] = Ze(), a;
    }, r.prototype.collectOrdinalMeta = function(t, e) {
      var i = this._chunks[t], n = this._dimensions[t], a = this._rawExtent, o = n.ordinalOffset || 0, s = i.length;
      o === 0 && (a[t] = Ze());
      for (var u = a[t], l = o; l < s; l++) {
        var f = i[l] = e.parseAndCollect(i[l]);
        isNaN(f) || (u[0] = Math.min(f, u[0]), u[1] = Math.max(f, u[1]));
      }
      n.ordinalMeta = e, n.ordinalOffset = s, n.type = "ordinal";
    }, r.prototype.getOrdinalMeta = function(t) {
      var e = this._dimensions[t], i = e.ordinalMeta;
      return i;
    }, r.prototype.getDimensionProperty = function(t) {
      var e = this._dimensions[t];
      return e && e.property;
    }, r.prototype.appendData = function(t) {
      var e = this._provider, i = this.count();
      e.appendData(t);
      var n = e.count();
      return e.persistent || (n += i), i < n && this._initDataFromProvider(i, n, !0), [i, n];
    }, r.prototype.appendValues = function(t, e) {
      for (var i = this._chunks, n = this._dimensions, a = n.length, o = this._rawExtent, s = this.count(), u = s + Math.max(t.length, e || 0), l = 0; l < a; l++) {
        var f = n[l];
        Pp(i, l, f.type, u, !0);
      }
      for (var h = [], v = s; v < u; v++)
        for (var c = v - s, d = 0; d < a; d++) {
          var f = n[d], p = $l.arrayRows.call(this, t[c] || h, f.property, c, d);
          i[d][v] = p;
          var g = o[d];
          p < g[0] && (g[0] = p), p > g[1] && (g[1] = p);
        }
      return this._rawCount = this._count = u, {
        start: s,
        end: u
      };
    }, r.prototype._initDataFromProvider = function(t, e, i) {
      for (var n = this._provider, a = this._chunks, o = this._dimensions, s = o.length, u = this._rawExtent, l = Y(o, function(y) {
        return y.property;
      }), f = 0; f < s; f++) {
        var h = o[f];
        u[f] || (u[f] = Ze()), Pp(a, f, h.type, e, i);
      }
      if (n.fillStorage)
        n.fillStorage(t, e, a, u);
      else
        for (var v = [], c = t; c < e; c++) {
          v = n.getItem(c, v);
          for (var d = 0; d < s; d++) {
            var p = a[d], g = this._dimValueGetter(v, l[d], c, d);
            p[c] = g;
            var m = u[d];
            g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
          }
        }
      !n.persistent && n.clean && n.clean(), this._rawCount = this._count = e, this._extent = [];
    }, r.prototype.count = function() {
      return this._count;
    }, r.prototype.get = function(t, e) {
      if (!(e >= 0 && e < this._count))
        return NaN;
      var i = this._chunks[t];
      return i ? i[this.getRawIndex(e)] : NaN;
    }, r.prototype.getValues = function(t, e) {
      var i = [], n = [];
      if (e == null) {
        e = t, t = [];
        for (var a = 0; a < this._dimensions.length; a++)
          n.push(a);
      } else
        n = t;
      for (var a = 0, o = n.length; a < o; a++)
        i.push(this.get(n[a], e));
      return i;
    }, r.prototype.getByRawIndex = function(t, e) {
      if (!(e >= 0 && e < this._rawCount))
        return NaN;
      var i = this._chunks[t];
      return i ? i[e] : NaN;
    }, r.prototype.getSum = function(t) {
      var e = this._chunks[t], i = 0;
      if (e)
        for (var n = 0, a = this.count(); n < a; n++) {
          var o = this.get(t, n);
          isNaN(o) || (i += o);
        }
      return i;
    }, r.prototype.getMedian = function(t) {
      var e = [];
      this.each([t], function(n) {
        isNaN(n) || e.push(n);
      }), Pe(e);
      var i = this.count();
      return i === 0 ? 0 : i % 2 === 1 ? e[(i - 1) / 2] : (e[i / 2] + e[i / 2 - 1]) / 2;
    }, r.prototype.indexOfRawIndex = function(t) {
      if (t >= this._rawCount || t < 0)
        return -1;
      if (!this._indices)
        return t;
      var e = this._indices, i = e[t];
      if (i != null && i < this._count && i === t)
        return t;
      for (var n = 0, a = this._count - 1; n <= a; ) {
        var o = (n + a) / 2 | 0;
        if (e[o] < t)
          n = o + 1;
        else if (e[o] > t)
          a = o - 1;
        else
          return o;
      }
      return -1;
    }, r.prototype.getIndices = function() {
      var t, e = this._indices;
      if (e) {
        var i = e.constructor, n = this._count;
        if (i === Array) {
          t = new i(n);
          for (var a = 0; a < n; a++)
            t[a] = e[a];
        } else
          t = new i(e.buffer, 0, n);
      } else {
        var i = Zi(this._rawCount);
        t = new i(this.count());
        for (var a = 0; a < t.length; a++)
          t[a] = a;
      }
      return t;
    }, r.prototype.filter = function(t, e) {
      if (!this._count)
        return this;
      for (var i = this.clone(), n = i.count(), a = Zi(i._rawCount), o = new a(n), s = [], u = t.length, l = 0, f = t[0], h = i._chunks, v = 0; v < n; v++) {
        var c = void 0, d = i.getRawIndex(v);
        if (u === 0)
          c = e(v);
        else if (u === 1) {
          var p = h[f][d];
          c = e(p, v);
        } else {
          for (var g = 0; g < u; g++)
            s[g] = h[t[g]][d];
          s[g] = v, c = e.apply(null, s);
        }
        c && (o[l++] = d);
      }
      return l < n && (i._indices = o), i._count = l, i._extent = [], i._updateGetRawIdx(), i;
    }, r.prototype.selectRange = function(t) {
      var e = this.clone(), i = e._count;
      if (!i)
        return this;
      var n = ot(t), a = n.length;
      if (!a)
        return this;
      var o = e.count(), s = Zi(e._rawCount), u = new s(o), l = 0, f = n[0], h = t[f][0], v = t[f][1], c = e._chunks, d = !1;
      if (!e._indices) {
        var p = 0;
        if (a === 1) {
          for (var g = c[n[0]], m = 0; m < i; m++) {
            var y = g[m];
            (y >= h && y <= v || isNaN(y)) && (u[l++] = p), p++;
          }
          d = !0;
        } else if (a === 2) {
          for (var g = c[n[0]], _ = c[n[1]], S = t[n[1]][0], x = t[n[1]][1], m = 0; m < i; m++) {
            var y = g[m], w = _[m];
            (y >= h && y <= v || isNaN(y)) && (w >= S && w <= x || isNaN(w)) && (u[l++] = p), p++;
          }
          d = !0;
        }
      }
      if (!d)
        if (a === 1)
          for (var m = 0; m < o; m++) {
            var T = e.getRawIndex(m), y = c[n[0]][T];
            (y >= h && y <= v || isNaN(y)) && (u[l++] = T);
          }
        else
          for (var m = 0; m < o; m++) {
            for (var C = !0, T = e.getRawIndex(m), A = 0; A < a; A++) {
              var D = n[A], y = c[D][T];
              (y < t[D][0] || y > t[D][1]) && (C = !1);
            }
            C && (u[l++] = e.getRawIndex(m));
          }
      return l < o && (e._indices = u), e._count = l, e._extent = [], e._updateGetRawIdx(), e;
    }, r.prototype.map = function(t, e) {
      var i = this.clone(t);
      return this._updateDims(i, t, e), i;
    }, r.prototype.modify = function(t, e) {
      this._updateDims(this, t, e);
    }, r.prototype._updateDims = function(t, e, i) {
      for (var n = t._chunks, a = [], o = e.length, s = t.count(), u = [], l = t._rawExtent, f = 0; f < e.length; f++)
        l[e[f]] = Ze();
      for (var h = 0; h < s; h++) {
        for (var v = t.getRawIndex(h), c = 0; c < o; c++)
          u[c] = n[e[c]][v];
        u[o] = h;
        var d = i && i.apply(null, u);
        if (d != null) {
          typeof d != "object" && (a[0] = d, d = a);
          for (var f = 0; f < d.length; f++) {
            var p = e[f], g = d[f], m = l[p], y = n[p];
            y && (y[v] = g), g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
          }
        }
      }
    }, r.prototype.lttbDownSample = function(t, e) {
      var i = this.clone([t], !0), n = i._chunks, a = n[t], o = this.count(), s = 0, u = Math.floor(1 / e), l = this.getRawIndex(0), f, h, v, c = new (Zi(this._rawCount))(Math.min((Math.ceil(o / u) + 2) * 2, o));
      c[s++] = l;
      for (var d = 1; d < o - 1; d += u) {
        for (var p = Math.min(d + u, o - 1), g = Math.min(d + u * 2, o), m = (g + p) / 2, y = 0, _ = p; _ < g; _++) {
          var S = this.getRawIndex(_), x = a[S];
          isNaN(x) || (y += x);
        }
        y /= g - p;
        var w = d, T = Math.min(d + u, o), C = d - 1, A = a[l];
        f = -1, v = w;
        for (var D = -1, M = 0, _ = w; _ < T; _++) {
          var S = this.getRawIndex(_), x = a[S];
          if (isNaN(x)) {
            M++, D < 0 && (D = S);
            continue;
          }
          h = Math.abs((C - m) * (x - A) - (C - _) * (y - A)), h > f && (f = h, v = S);
        }
        M > 0 && M < T - w && (c[s++] = Math.min(D, v), v = Math.max(D, v)), c[s++] = v, l = v;
      }
      return c[s++] = this.getRawIndex(o - 1), i._count = s, i._indices = c, i.getRawIndex = this._getRawIdx, i;
    }, r.prototype.minmaxDownSample = function(t, e) {
      for (var i = this.clone([t], !0), n = i._chunks, a = Math.floor(1 / e), o = n[t], s = this.count(), u = new (Zi(this._rawCount))(Math.ceil(s / a) * 2), l = 0, f = 0; f < s; f += a) {
        var h = f, v = o[this.getRawIndex(h)], c = f, d = o[this.getRawIndex(c)], p = a;
        f + a > s && (p = s - f);
        for (var g = 0; g < p; g++) {
          var m = this.getRawIndex(f + g), y = o[m];
          y < v && (v = y, h = f + g), y > d && (d = y, c = f + g);
        }
        var _ = this.getRawIndex(h), S = this.getRawIndex(c);
        h < c ? (u[l++] = _, u[l++] = S) : (u[l++] = S, u[l++] = _);
      }
      return i._count = l, i._indices = u, i._updateGetRawIdx(), i;
    }, r.prototype.downSample = function(t, e, i, n) {
      for (var a = this.clone([t], !0), o = a._chunks, s = [], u = Math.floor(1 / e), l = o[t], f = this.count(), h = a._rawExtent[t] = Ze(), v = new (Zi(this._rawCount))(Math.ceil(f / u)), c = 0, d = 0; d < f; d += u) {
        u > f - d && (u = f - d, s.length = u);
        for (var p = 0; p < u; p++) {
          var g = this.getRawIndex(d + p);
          s[p] = l[g];
        }
        var m = i(s), y = this.getRawIndex(Math.min(d + n(s, m) || 0, f - 1));
        l[y] = m, m < h[0] && (h[0] = m), m > h[1] && (h[1] = m), v[c++] = y;
      }
      return a._count = c, a._indices = v, a._updateGetRawIdx(), a;
    }, r.prototype.each = function(t, e) {
      if (this._count)
        for (var i = t.length, n = this._chunks, a = 0, o = this.count(); a < o; a++) {
          var s = this.getRawIndex(a);
          switch (i) {
            case 0:
              e(a);
              break;
            case 1:
              e(n[t[0]][s], a);
              break;
            case 2:
              e(n[t[0]][s], n[t[1]][s], a);
              break;
            default:
              for (var u = 0, l = []; u < i; u++)
                l[u] = n[t[u]][s];
              l[u] = a, e.apply(null, l);
          }
        }
    }, r.prototype.getDataExtent = function(t, e) {
      var i = this._chunks[t], n = Ze();
      if (!i)
        return n;
      var a = this.count(), o = !this._indices && !e;
      if (o)
        return this._rawExtent[t].slice();
      var s = this._extent, u = s[t] || (s[t] = {}), l = T_(e), f = l.key, h = u[f];
      if (h)
        return h.slice();
      for (var v = n[0], c = n[1], d = 0; d < a; d++) {
        var p = this.getRawIndex(d), g = i[p];
        (!e || M_(l, g)) && (g < v && (v = g), g > c && (c = g));
      }
      return u[f] = [v, c];
    }, r.prototype.getRawDataItem = function(t) {
      var e = this.getRawIndex(t);
      if (this._provider.persistent)
        return this._provider.getItem(e);
      for (var i = [], n = this._chunks, a = 0; a < n.length; a++)
        i.push(n[a][e]);
      return i;
    }, r.prototype.clone = function(t, e) {
      var i = new r(), n = this._chunks, a = t && Dn(t, function(s, u) {
        return s[u] = !0, s;
      }, {});
      if (a)
        for (var o = 0; o < n.length; o++)
          i._chunks[o] = a[o] ? PA(n[o]) : n[o];
      else
        i._chunks = n;
      return this._copyCommonProps(i), e || (i._indices = this._cloneIndices()), i._updateGetRawIdx(), i;
    }, r.prototype._copyCommonProps = function(t) {
      t._count = this._count, t._rawCount = this._rawCount, t._provider = this._provider, t._dimensions = this._dimensions, t._extent = J(this._extent), t._rawExtent = J(this._rawExtent);
    }, r.prototype._cloneIndices = function() {
      if (this._indices) {
        var t = this._indices.constructor, e = void 0;
        if (t === Array) {
          var i = this._indices.length;
          e = new t(i);
          for (var n = 0; n < i; n++)
            e[n] = this._indices[n];
        } else
          e = new t(this._indices);
        return e;
      }
      return null;
    }, r.prototype._getRawIdxIdentity = function(t) {
      return t;
    }, r.prototype._getRawIdx = function(t) {
      return t < this._count && t >= 0 ? this._indices[t] : -1;
    }, r.prototype._updateGetRawIdx = function() {
      this.getRawIndex = this._indices ? this._getRawIdx : this._getRawIdxIdentity;
    }, r.internalField = (function() {
      function t(e, i, n, a) {
        return Ts(e[a], this._dimensions[a]);
      }
      $l = {
        arrayRows: t,
        objectRows: function(e, i, n, a) {
          return Ts(e[i], this._dimensions[a]);
        },
        keyedColumns: t,
        original: function(e, i, n, a) {
          var o = e && (e.value == null ? e : e.value);
          return Ts(o instanceof Array ? o[a] : o, this._dimensions[a]);
        },
        typedArray: function(e, i, n, a) {
          return e[a];
        }
      };
    })(), r;
  })()
), RA = (
  /** @class */
  (function() {
    function r(t) {
      this._sourceList = [], this._storeList = [], this._upstreamSignList = [], this._versionSignBase = 0, this._dirty = !0, this._sourceHost = t;
    }
    return r.prototype.dirty = function() {
      this._setLocalSource([], []), this._storeList = [], this._dirty = !0;
    }, r.prototype._setLocalSource = function(t, e) {
      this._sourceList = t, this._upstreamSignList = e, this._versionSignBase++, this._versionSignBase > 9e10 && (this._versionSignBase = 0);
    }, r.prototype._getVersionSign = function() {
      return this._sourceHost.uid + "_" + this._versionSignBase;
    }, r.prototype.prepareSource = function() {
      this._isDirty() && (this._createSource(), this._dirty = !1);
    }, r.prototype._createSource = function() {
      this._setLocalSource([], []);
      var t = this._sourceHost, e = this._getUpstreamSourceManagers(), i = !!e.length, n, a;
      if (Uo(t)) {
        var o = t, s = void 0, u = void 0, l = void 0;
        if (i) {
          var f = e[0];
          f.prepareSource(), l = f.getSource(), s = l.data, u = l.sourceFormat, a = [f._getVersionSign()];
        } else
          s = o.get("data", !0), u = ae(s) ? Br : le, a = [];
        var h = this._getSourceMetaRawOption() || {}, v = l && l.metaRawOption || {}, c = W(h.seriesLayoutBy, v.seriesLayoutBy) || null, d = W(h.sourceHeader, v.sourceHeader), p = W(h.dimensions, v.dimensions), g = c !== v.seriesLayoutBy || !!d != !!v.sourceHeader || p;
        n = g ? [gh(s, {
          seriesLayoutBy: c,
          sourceHeader: d,
          dimensions: p
        }, u)] : [];
      } else {
        var m = t;
        if (i) {
          var y = this._applyTransform(e);
          n = y.sourceList, a = y.upstreamSignList;
        } else {
          var _ = m.get("source", !0);
          n = [gh(_, this._getSourceMetaRawOption(), null)], a = [];
        }
      }
      this._setLocalSource(n, a);
    }, r.prototype._applyTransform = function(t) {
      var e = this._sourceHost, i = e.get("transform", !0), n = e.get("fromTransformResult", !0);
      if (n != null) {
        var a = "";
        t.length !== 1 && Rp(a);
      }
      var o, s = [], u = [];
      return b(t, function(l) {
        l.prepareSource();
        var f = l.getSource(n || 0), h = "";
        n != null && !f && Rp(h), s.push(f), u.push(l._getVersionSign());
      }), i ? o = AA(i, s, {
        datasetIndex: e.componentIndex
      }) : n != null && (o = [fA(s[0])]), {
        sourceList: o,
        upstreamSignList: u
      };
    }, r.prototype._isDirty = function() {
      if (this._dirty)
        return !0;
      for (var t = this._getUpstreamSourceManagers(), e = 0; e < t.length; e++) {
        var i = t[e];
        if (
          // Consider the case that there is ancestor diry, call it recursively.
          // The performance is probably not an issue because usually the chain is not long.
          i._isDirty() || this._upstreamSignList[e] !== i._getVersionSign()
        )
          return !0;
      }
    }, r.prototype.getSource = function(t) {
      t = t || 0;
      var e = this._sourceList[t];
      if (!e) {
        var i = this._getUpstreamSourceManagers();
        return i[0] && i[0].getSource(t);
      }
      return e;
    }, r.prototype.getSharedDataStore = function(t) {
      var e = t.makeStoreSchema();
      return this._innerGetDataStore(e.dimensions, t.source, e.hash);
    }, r.prototype._innerGetDataStore = function(t, e, i) {
      var n = 0, a = this._storeList, o = a[n];
      o || (o = a[n] = {});
      var s = o[i];
      if (!s) {
        var u = this._getUpstreamSourceManagers()[0];
        Uo(this._sourceHost) && u ? s = u._innerGetDataStore(t, e, i) : (s = new mh(), s.initData(new S_(e, t.length), t)), o[i] = s;
      }
      return s;
    }, r.prototype._getUpstreamSourceManagers = function() {
      var t = this._sourceHost;
      if (Uo(t)) {
        var e = v_(t);
        return e ? [e.getSourceManager()] : [];
      } else
        return Y(VC(t), function(i) {
          return i.getSourceManager();
        });
    }, r.prototype._getSourceMetaRawOption = function() {
      var t = this._sourceHost, e, i, n;
      if (Uo(t))
        e = t.get("seriesLayoutBy", !0), i = t.get("sourceHeader", !0), n = t.get("dimensions", !0);
      else if (!this._getUpstreamSourceManagers().length) {
        var a = t;
        e = a.get("seriesLayoutBy", !0), i = a.get("sourceHeader", !0), n = a.get("dimensions", !0);
      }
      return {
        seriesLayoutBy: e,
        sourceHeader: i,
        dimensions: n
      };
    }, r;
  })()
);
function Uo(r) {
  return r.mainType === "series";
}
function Rp(r) {
  throw new Error(r);
}
var EA = "line-height:1";
function I_(r) {
  var t = r.lineHeight;
  return t == null ? EA : "line-height:" + Zt(t + "") + "px";
}
function L_(r, t) {
  var e = r.color || U.color.tertiary, i = r.fontSize || 12, n = r.fontWeight || "400", a = r.color || U.color.secondary, o = r.fontSize || 14, s = r.fontWeight || "900";
  return t === "html" ? {
    // eslint-disable-next-line max-len
    nameStyle: "font-size:" + Zt(i + "") + "px;color:" + Zt(e) + ";font-weight:" + Zt(n + ""),
    // eslint-disable-next-line max-len
    valueStyle: "font-size:" + Zt(o + "") + "px;color:" + Zt(a) + ";font-weight:" + Zt(s + "")
  } : {
    nameStyle: {
      fontSize: i,
      fill: e,
      fontWeight: n
    },
    valueStyle: {
      fontSize: o,
      fill: a,
      fontWeight: s
    }
  };
}
var OA = [0, 10, 20, 30], kA = ["", `
`, `

`, `


`];
function Za(r, t) {
  return t.type = r, t;
}
function yh(r) {
  return r.type === "section";
}
function P_(r) {
  return yh(r) ? BA : NA;
}
function R_(r) {
  if (yh(r)) {
    var t = 0, e = r.blocks.length, i = e > 1 || e > 0 && !r.noHeader;
    return b(r.blocks, function(n) {
      var a = R_(n);
      a >= t && (t = a + +(i && // 0 always can not be readable gap level.
      (!a || yh(n) && !n.noHeader)));
    }), t;
  }
  return 0;
}
function BA(r, t, e, i) {
  var n = t.noHeader, a = VA(R_(t)), o = [], s = t.blocks || [];
  Te(!s || N(s)), s = s || [];
  var u = r.orderMode;
  if (t.sortBlocks && u) {
    s = s.slice();
    var l = {
      valueAsc: "asc",
      valueDesc: "desc"
    };
    if (ie(l, u)) {
      var f = new _A(l[u], null);
      s.sort(function(p, g) {
        return f.evaluate(p.sortParam, g.sortParam);
      });
    } else u === "seriesDesc" && s.reverse();
  }
  b(s, function(p, g) {
    var m = t.valueFormatter, y = P_(p)(
      // Inherit valueFormatter
      m ? O(O({}, r), {
        valueFormatter: m
      }) : r,
      p,
      g > 0 ? a.html : 0,
      i
    );
    y != null && o.push(y);
  });
  var h = r.renderMode === "richText" ? o.join(a.richText) : _h(i, o.join(""), n ? e : a.html);
  if (n)
    return h;
  var v = ph(t.header, "ordinal", r.useUTC), c = L_(i, r.renderMode).nameStyle, d = I_(i);
  return r.renderMode === "richText" ? E_(r, v, c) + a.richText + h : _h(i, '<div style="' + c + ";" + d + ';">' + Zt(v) + "</div>" + h, e);
}
function NA(r, t, e, i) {
  var n = r.renderMode, a = t.noName, o = t.noValue, s = !t.markerType, u = t.name, l = r.useUTC, f = t.valueFormatter || r.valueFormatter || function(S) {
    return S = N(S) ? S : [S], Y(S, function(x, w) {
      return ph(x, N(c) ? c[w] : c, l);
    });
  };
  if (!(a && o)) {
    var h = s ? "" : r.markupStyleCreator.makeTooltipMarker(t.markerType, t.markerColor || U.color.secondary, n), v = a ? "" : ph(u, "ordinal", l), c = t.valueType, d = o ? [] : f(t.value, t.rawDataIndex), p = !s || !a, g = !s && a, m = L_(i, n), y = m.nameStyle, _ = m.valueStyle;
    return n === "richText" ? (s ? "" : h) + (a ? "" : E_(r, v, y)) + (o ? "" : HA(r, d, p, g, _)) : _h(i, (s ? "" : h) + (a ? "" : zA(v, !s, y)) + (o ? "" : FA(d, p, g, _)), e);
  }
}
function Ep(r, t, e, i, n, a) {
  if (r) {
    var o = P_(r), s = {
      useUTC: n,
      renderMode: e,
      orderMode: i,
      markupStyleCreator: t,
      valueFormatter: r.valueFormatter
    };
    return o(s, r, 0, a);
  }
}
function VA(r) {
  return {
    html: OA[r],
    richText: kA[r]
  };
}
function _h(r, t, e) {
  var i = '<div style="clear:both"></div>', n = "margin: " + e + "px 0 0", a = I_(r);
  return '<div style="' + n + ";" + a + ';">' + t + i + "</div>";
}
function zA(r, t, e) {
  var i = t ? "margin-left:2px" : "";
  return '<span style="' + e + ";" + i + '">' + Zt(r) + "</span>";
}
function FA(r, t, e, i) {
  var n = e ? "10px" : "20px", a = t ? "float:right;margin-left:" + n : "";
  return r = N(r) ? r : [r], '<span style="' + a + ";" + i + '">' + Y(r, function(o) {
    return Zt(o);
  }).join("&nbsp;&nbsp;") + "</span>";
}
function E_(r, t, e) {
  return r.markupStyleCreator.wrapRichTextStyle(t, e);
}
function HA(r, t, e, i, n) {
  var a = [n], o = i ? 10 : 20;
  return e && a.push({
    padding: [0, 0, 0, o],
    align: "right"
  }), r.markupStyleCreator.wrapRichTextStyle(N(t) ? t.join("  ") : t, a);
}
function GA(r, t) {
  var e = r.getData().getItemVisual(t, "style"), i = e[r.visualDrawType];
  return Wa(i);
}
function O_(r, t) {
  var e = r.get("padding");
  return e ?? (t === "richText" ? [8, 10] : 10);
}
var ql = (
  /** @class */
  (function() {
    function r() {
      this.richTextStyles = {}, this._nextStyleNameId = sv();
    }
    return r.prototype._generateStyleName = function() {
      return "__EC_aUTo_" + this._nextStyleNameId++;
    }, r.prototype.makeTooltipMarker = function(t, e, i) {
      var n = i === "richText" ? this._generateStyleName() : null, a = SC({
        color: e,
        type: t,
        renderMode: i,
        markerId: n
      });
      return F(a) ? a : (this.richTextStyles[n] = a.style, a.content);
    }, r.prototype.wrapRichTextStyle = function(t, e) {
      var i = {};
      N(e) ? b(e, function(a) {
        return O(i, a);
      }) : O(i, e);
      var n = this._generateStyleName();
      return this.richTextStyles[n] = i, "{" + n + "|" + t + "}";
    }, r;
  })()
);
function UA(r) {
  var t = r.series, e = r.dataIndex, i = r.multipleSeries, n = t.getData(), a = n.mapDimensionsAll("defaultedTooltip"), o = a.length, s = t.getRawValue(e), u = N(s), l = GA(t, e), f, h, v, c;
  if (o > 1 || u && !o) {
    var d = WA(s, t, e, a, l);
    f = d.inlineValues, h = d.inlineValueTypes, v = d.blocks, c = d.inlineValues[0];
  } else if (o) {
    var p = n.getDimensionInfo(a[0]);
    c = f = Tn(n, e, a[0]), h = p.type;
  } else
    c = f = u ? s[0] : s;
  var g = Zy(t), m = g && t.name || "", y = n.getName(e), _ = i ? m : y;
  return Za("section", {
    header: m,
    // When series name is not specified, do not show a header line with only '-'.
    // This case always happens in tooltip.trigger: 'item'.
    noHeader: i || !g,
    sortParam: c,
    blocks: [Za("nameValue", {
      markerType: "item",
      markerColor: l,
      // Do not mix display seriesName and itemName in one tooltip,
      // which might confuses users.
      name: _,
      // name dimension might be auto assigned, where the name might
      // be not readable. So we check trim here.
      noName: !qe(_),
      value: f,
      valueType: h,
      rawDataIndex: n.getRawIndex(e)
    })].concat(v || [])
  });
}
function WA(r, t, e, i, n) {
  var a = t.getData(), o = Dn(r, function(h, v, c) {
    var d = a.getDimensionInfo(c);
    return h = h || d && d.tooltip !== !1 && d.displayName != null;
  }, !1), s = [], u = [], l = [];
  i.length ? b(i, function(h) {
    f(Tn(a, e, h), h);
  }) : b(r, f);
  function f(h, v) {
    var c = a.getDimensionInfo(v);
    !c || c.otherDims.tooltip === !1 || (o ? l.push(Za("nameValue", {
      markerType: "subItem",
      markerColor: n,
      name: c.displayName,
      value: h,
      valueType: c.type
    })) : (s.push(h), u.push(c.type)));
  }
  return {
    inlineValues: s,
    inlineValueTypes: u,
    blocks: l
  };
}
var Mr = lt();
function Wo(r, t) {
  return r.getName(t) || r.getId(t);
}
var YA = "__universalTransitionEnabled", rr = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e._selectedDataIndicesMap = {}, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.seriesIndex = this.componentIndex, this.dataTask = Da({
        count: ZA,
        reset: $A
      }), this.dataTask.context = {
        model: this
      }, this.mergeDefaultAndTheme(e, n);
      var a = Mr(this).sourceManager = new RA(this);
      a.prepareSource();
      var o = this.getInitialData(e, n);
      kp(o, this), this.dataTask.context.data = o, Mr(this).dataBeforeProcessed = o, Op(this), this._initSelectedMapFromData(o);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = Ya(this), a = n ? vo(e) : {}, o = this.subType;
      dt.hasClass(o) && (o += "Series"), vt(e, i.getTheme().get(this.subType)), vt(e, this.getDefaultOption()), pd(e, "label", ["show"]), this.fillDataTextStyle(e.data), n && Pi(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      e = vt(this.option, e, !0), this.fillDataTextStyle(e.data);
      var n = Ya(this);
      n && Pi(this.option, e, n);
      var a = Mr(this).sourceManager;
      a.dirty(), a.prepareSource();
      var o = this.getInitialData(e, i);
      kp(o, this), this.dataTask.dirty(), this.dataTask.context.data = o, Mr(this).dataBeforeProcessed = o, Op(this), this._initSelectedMapFromData(o);
    }, t.prototype.fillDataTextStyle = function(e) {
      if (e && !ae(e))
        for (var i = ["show"], n = 0; n < e.length; n++)
          e[n] && e[n].label && pd(e[n], "label", i);
    }, t.prototype.getInitialData = function(e, i) {
    }, t.prototype.appendData = function(e) {
      var i = this.getRawData();
      i.appendData(e.data);
    }, t.prototype.getData = function(e) {
      var i = Sh(this);
      if (i) {
        var n = i.context.data;
        return e == null || !n.getLinkedData ? n : n.getLinkedData(e);
      } else
        return Mr(this).data;
    }, t.prototype.getAllData = function() {
      var e = this.getData();
      return e && e.getLinkedDataAll ? e.getLinkedDataAll() : [{
        data: e
      }];
    }, t.prototype.setData = function(e) {
      var i = Sh(this);
      if (i) {
        var n = i.context;
        n.outputData = e, i !== this.dataTask && (n.data = e);
      }
      Mr(this).data = e;
    }, t.prototype.getEncode = function() {
      var e = this.get("encode", !0);
      if (e)
        return Q(e);
    }, t.prototype.getSourceManager = function() {
      return Mr(this).sourceManager;
    }, t.prototype.getSource = function() {
      return this.getSourceManager().getSource();
    }, t.prototype.getRawData = function() {
      return Mr(this).dataBeforeProcessed;
    }, t.prototype.getColorBy = function() {
      var e = this.get("colorBy");
      return e || "series";
    }, t.prototype.isColorBySeries = function() {
      return this.getColorBy() === "series";
    }, t.prototype.getBaseAxis = function() {
      var e = this.coordinateSystem;
      return e && e.getBaseAxis && e.getBaseAxis();
    }, t.prototype.indicesOfNearest = function(e, i, n, a) {
      var o = this.getData(), s = this.coordinateSystem, u = s && s.getAxis(e);
      if (!s || !u)
        return [];
      var l = u.dataToCoord(n);
      a == null && (a = 1 / 0);
      for (var f = [], h = 1 / 0, v = -1, c = 0, d = o.getDimensionIndex(i), p = o.getStore(), g = 0, m = p.count(); g < m; g++) {
        var y = p.get(d, g), _ = u.dataToCoord(y), S = l - _, x = Math.abs(S);
        x <= a && ((x < h || x === h && S >= 0 && v < 0) && (h = x, v = S, c = 0), S === v && (f[c++] = g));
      }
      return f.length = c, f;
    }, t.prototype.formatTooltip = function(e, i, n) {
      return UA({
        series: this,
        dataIndex: e,
        multipleSeries: i
      });
    }, t.prototype.isAnimationEnabled = function() {
      var e = this.ecModel;
      if (rt.node && !(e && e.ssr))
        return !1;
      var i = this.getShallow("animation");
      return i && this.getData().count() > this.getShallow("animationThreshold") && (i = !1), !!i;
    }, t.prototype.restoreData = function() {
      this.dataTask.dirty();
    }, t.prototype.getColorFromPalette = function(e, i, n) {
      var a = this.ecModel, o = Xv.prototype.getColorFromPalette.call(this, e, i, n);
      return o || (o = a.getColorFromPalette(e, i, n)), o;
    }, t.prototype.coordDimToDataDim = function(e) {
      return this.getRawData().mapDimensionsAll(e);
    }, t.prototype.getProgressive = function() {
      return this.get("progressive");
    }, t.prototype.getProgressiveThreshold = function() {
      return this.get("progressiveThreshold");
    }, t.prototype.select = function(e, i) {
      this._innerSelect(this.getData(i), e);
    }, t.prototype.unselect = function(e, i) {
      var n = this.option.selectedMap;
      if (n) {
        var a = this.option.selectedMode, o = this.getData(i);
        if (a === "series" || n === "all") {
          this.option.selectedMap = {}, this._selectedDataIndicesMap = {};
          return;
        }
        for (var s = 0; s < e.length; s++) {
          var u = e[s], l = Wo(o, u);
          n[l] = !1, this._selectedDataIndicesMap[l] = -1;
        }
      }
    }, t.prototype.toggleSelect = function(e, i) {
      for (var n = [], a = 0; a < e.length; a++)
        n[0] = e[a], this.isSelected(e[a], i) ? this.unselect(n, i) : this.select(n, i);
    }, t.prototype.getSelectedDataIndices = function() {
      if (this.option.selectedMap === "all")
        return [].slice.call(this.getData().getIndices());
      for (var e = this._selectedDataIndicesMap, i = ot(e), n = [], a = 0; a < i.length; a++) {
        var o = e[i[a]];
        o >= 0 && n.push(o);
      }
      return n;
    }, t.prototype.isSelected = function(e, i) {
      var n = this.option.selectedMap;
      if (!n)
        return !1;
      var a = this.getData(i);
      return (n === "all" || n[Wo(a, e)]) && !a.getItemModel(e).get(["select", "disabled"]);
    }, t.prototype.isUniversalTransitionEnabled = function() {
      if (this[YA])
        return !0;
      var e = this.option.universalTransition;
      return e ? e === !0 ? !0 : e && e.enabled : !1;
    }, t.prototype._innerSelect = function(e, i) {
      var n, a, o = this.option, s = o.selectedMode, u = i.length;
      if (!(!s || !u)) {
        if (s === "series")
          o.selectedMap = "all";
        else if (s === "multiple") {
          $(o.selectedMap) || (o.selectedMap = {});
          for (var l = o.selectedMap, f = 0; f < u; f++) {
            var h = i[f], v = Wo(e, h);
            l[v] = !0, this._selectedDataIndicesMap[v] = e.getRawIndex(h);
          }
        } else if (s === "single" || s === !0) {
          var c = i[u - 1], v = Wo(e, c);
          o.selectedMap = (n = {}, n[v] = !0, n), this._selectedDataIndicesMap = (a = {}, a[v] = e.getRawIndex(c), a);
        }
      }
    }, t.prototype._initSelectedMapFromData = function(e) {
      if (!this.option.selectedMap) {
        var i = [];
        e.hasItemOption && e.each(function(n) {
          var a = e.getRawDataItem(n);
          a && a.selected && i.push(n);
        }), i.length > 0 && this._innerSelect(e, i);
      }
    }, t.registerClass = function(e) {
      return dt.registerClass(e);
    }, t.protoInitialize = (function() {
      var e = t.prototype;
      e.type = "series.__base__", e.seriesIndex = 0, e.ignoreStyleOnData = !1, e.hasSymbolVisual = !1, e.defaultSymbol = "circle", e.visualStyleAccessPath = "itemStyle", e.visualDrawType = "fill";
    })(), t;
  })(dt)
);
nr(rr, mA);
nr(rr, Xv);
t0(rr, dt);
function Op(r) {
  var t = r.name;
  Zy(r) || (r.name = XA(r) || t);
}
function XA(r) {
  var t = r.getRawData(), e = t.mapDimensionsAll("seriesName"), i = [];
  return b(e, function(n) {
    var a = t.getDimensionInfo(n);
    a.displayName && i.push(a.displayName);
  }), i.join(" ");
}
function ZA(r) {
  return r.model.getRawData().count();
}
function $A(r) {
  var t = r.model;
  return t.setData(t.getRawData().cloneShallow()), qA;
}
function qA(r, t) {
  t.outputData && r.end > t.outputData.count() && t.model.getRawData().cloneShallow(t.outputData);
}
function kp(r, t) {
  b(_x(r.CHANGABLE_METHODS, r.DOWNSAMPLE_METHODS), function(e) {
    r.wrapMethod(e, Jt(KA, t));
  });
}
function KA(r, t) {
  var e = Sh(r);
  return e && e.setOutputEnd((t || this).count()), t;
}
function Sh(r) {
  var t = (r.ecModel || {}).scheduler, e = t && t.getPipeline(r.uid);
  if (e) {
    var i = e.currentTask;
    if (i) {
      var n = i.agentStubMap;
      n && (i = n.get(r.uid));
    }
    return i;
  }
}
var Oe = (
  /** @class */
  (function() {
    function r() {
      this.group = new kt(), this.uid = Ru("viewComponent");
    }
    return r.prototype.init = function(t, e) {
    }, r.prototype.render = function(t, e, i, n) {
    }, r.prototype.dispose = function(t, e) {
    }, r.prototype.updateView = function(t, e, i, n) {
    }, r.prototype.updateLayout = function(t, e, i, n) {
    }, r.prototype.updateVisual = function(t, e, i, n) {
    }, r.prototype.toggleBlurSeries = function(t, e, i) {
    }, r.prototype.eachRendered = function(t) {
      var e = this.group;
      e && e.traverse(t);
    }, r;
  })()
);
vv(Oe);
bu(Oe);
function k_() {
  var r = lt();
  return function(t) {
    var e = r(t), i = t.pipelineContext, n = !!e.large, a = !!e.progressiveRender, o = e.large = !!(i && i.large), s = e.progressiveRender = !!(i && i.progressiveRender);
    return (n !== o || a !== s) && "reset";
  };
}
var B_ = lt(), QA = k_(), cr = (
  /** @class */
  (function() {
    function r() {
      this.group = new kt(), this.uid = Ru("viewChart"), this.renderTask = Da({
        plan: JA,
        reset: jA
      }), this.renderTask.context = {
        view: this
      };
    }
    return r.prototype.init = function(t, e) {
    }, r.prototype.render = function(t, e, i, n) {
    }, r.prototype.highlight = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && Np(a, n, "emphasis");
    }, r.prototype.downplay = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && Np(a, n, "normal");
    }, r.prototype.remove = function(t, e) {
      this.group.removeAll();
    }, r.prototype.dispose = function(t, e) {
    }, r.prototype.updateView = function(t, e, i, n) {
      this.render(t, e, i, n);
    }, r.prototype.updateVisual = function(t, e, i, n) {
      this.render(t, e, i, n);
    }, r.prototype.eachRendered = function(t) {
      Lu(this.group, t);
    }, r.markUpdateMethod = function(t, e) {
      B_(t).updateMethod = e;
    }, r.protoInitialize = (function() {
      var t = r.prototype;
      t.type = "chart";
    })(), r;
  })()
);
function Bp(r, t, e) {
  r && uh(r) && (t === "emphasis" ? nh : ah)(r, e);
}
function Np(r, t, e) {
  var i = uo(r, t), n = t && t.highlightKey != null ? $T(t.highlightKey) : null;
  i != null ? b(zt(i), function(a) {
    Bp(r.getItemGraphicEl(a), e, n);
  }) : r.eachItemGraphicEl(function(a) {
    Bp(a, e, n);
  });
}
vv(cr);
bu(cr);
function JA(r) {
  return QA(r.model);
}
function jA(r) {
  var t = r.model, e = r.ecModel, i = r.api, n = r.payload, a = t.pipelineContext.progressiveRender, o = r.view, s = n && B_(n).updateMethod, u = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
  return u !== "render" && o[u](t, e, i, n), tD[u];
}
var tD = {
  incrementalPrepareRender: {
    progress: function(r, t) {
      t.view.incrementalRender(r, t.model, t.ecModel, t.api, t.payload);
    }
  },
  render: {
    // Put view.render in `progress` to support appendData. But in this case
    // view.render should not be called in reset, otherwise it will be called
    // twise. Use `forceFirstProgress` to make sure that view.render is called
    // in any cases.
    forceFirstProgress: !0,
    progress: function(r, t) {
      t.view.render(t.model, t.ecModel, t.api, t.payload);
    }
  }
}, $s = "\0__throttleOriginMethod", Vp = "\0__throttleRate", zp = "\0__throttleType";
function Qv(r, t, e) {
  var i, n = 0, a = 0, o = null, s, u, l, f;
  t = t || 0;
  function h() {
    a = (/* @__PURE__ */ new Date()).getTime(), o = null, r.apply(u, l || []);
  }
  var v = function() {
    for (var c = [], d = 0; d < arguments.length; d++)
      c[d] = arguments[d];
    i = (/* @__PURE__ */ new Date()).getTime(), u = this, l = c;
    var p = f || t, g = f || e;
    f = null, s = i - (g ? n : a) - p, clearTimeout(o), g ? o = setTimeout(h, p) : s >= 0 ? h() : o = setTimeout(h, -s), n = i;
  };
  return v.clear = function() {
    o && (clearTimeout(o), o = null);
  }, v.debounceNextCall = function(c) {
    f = c;
  }, v;
}
function Nu(r, t, e, i) {
  var n = r[t];
  if (n) {
    var a = n[$s] || n, o = n[zp], s = n[Vp];
    if (s !== e || o !== i) {
      if (e == null || !i)
        return r[t] = a;
      n = r[t] = Qv(a, e, i === "debounce"), n[$s] = a, n[zp] = i, n[Vp] = e;
    }
    return n;
  }
}
function qs(r, t) {
  var e = r[t];
  e && e[$s] && (e.clear && e.clear(), r[t] = e[$s]);
}
var Fp = lt(), Hp = {
  itemStyle: Na($0, !0),
  lineStyle: Na(Z0, !0)
}, eD = {
  lineStyle: "stroke",
  itemStyle: "fill"
};
function N_(r, t) {
  var e = r.visualStyleMapper || Hp[t];
  return e || (console.warn("Unknown style type '" + t + "'."), Hp.itemStyle);
}
function V_(r, t) {
  var e = r.visualDrawType || eD[t];
  return e || (console.warn("Unknown style type '" + t + "'."), "fill");
}
var rD = {
  createOnAllSeries: !0,
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = r.getModel(i), a = N_(r, i), o = a(n), s = n.getShallow("decal");
    s && (e.setVisual("decal", s), s.dirty = !0);
    var u = V_(r, i), l = o[u], f = et(l) ? l : null, h = o.fill === "auto" || o.stroke === "auto";
    if (!o[u] || f || h) {
      var v = r.getColorFromPalette(
        // TODO series count changed.
        r.name,
        null,
        t.getSeriesCount()
      );
      o[u] || (o[u] = v, e.setVisual("colorFromPalette", !0)), o.fill = o.fill === "auto" || et(o.fill) ? v : o.fill, o.stroke = o.stroke === "auto" || et(o.stroke) ? v : o.stroke;
    }
    if (e.setVisual("style", o), e.setVisual("drawType", u), !t.isSeriesFiltered(r) && f)
      return e.setVisual("colorFromPalette", !1), {
        dataEach: function(c, d) {
          var p = r.getDataParams(d), g = O({}, o);
          g[u] = f(p), c.setItemVisual(d, "style", g);
        }
      };
  }
}, $n = new Tt(), iD = {
  createOnAllSeries: !0,
  reset: function(r, t) {
    if (!r.ignoreStyleOnData) {
      var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = N_(r, i), a = e.getVisual("drawType");
      return {
        dataEach: e.hasItemOption ? function(o, s) {
          var u = o.getRawDataItem(s);
          if (u && u[i]) {
            $n.option = u[i];
            var l = n($n), f = o.ensureUniqueItemVisual(s, "style");
            O(f, l), $n.option.decal && (o.setItemVisual(s, "decal", $n.option.decal), $n.option.decal.dirty = !0), a in l && o.setItemVisual(s, "colorFromPalette", !1);
          }
        } : null
      };
    }
  }
}, nD = {
  performRawSeries: !0,
  overallReset: function(r) {
    var t = Q();
    r.eachSeries(function(e) {
      if (!e.isColorBySeries()) {
        var i = e.type + "-" + e.getColorBy();
        Fp(e).scope = t.get(i) || t.set(i, {});
      }
    }), r.eachSeries(function(e) {
      if (!e.isColorBySeries()) {
        var i = e.getRawData(), n = {}, a = e.getData(), o = Fp(e).scope, s = e.visualStyleAccessPath || "itemStyle", u = V_(e, s);
        a.each(function(l) {
          var f = a.getRawIndex(l);
          n[f] = l;
        }), i.each(function(l) {
          var f = n[l], h = a.getItemVisual(f, "colorFromPalette");
          if (h) {
            var v = a.ensureUniqueItemVisual(f, "style"), c = i.getName(l) || l + "", d = i.count();
            v[u] = e.getColorFromPalette(c, o, d);
          }
        });
      }
    });
  }
}, Yo = Math.PI;
function aD(r, t) {
  t = t || {}, pt(t, {
    text: "loading",
    textColor: U.color.primary,
    fontSize: 12,
    fontWeight: "normal",
    fontStyle: "normal",
    fontFamily: "sans-serif",
    maskColor: "rgba(255,255,255,0.8)",
    showSpinner: !0,
    color: U.color.theme[0],
    spinnerRadius: 10,
    lineWidth: 5,
    zlevel: 0
  });
  var e = new kt(), i = new _t({
    style: {
      fill: t.maskColor
    },
    zlevel: t.zlevel,
    z: 1e4
  });
  e.add(i);
  var n = new Gt({
    style: {
      text: t.text,
      fill: t.textColor,
      fontSize: t.fontSize,
      fontWeight: t.fontWeight,
      fontStyle: t.fontStyle,
      fontFamily: t.fontFamily
    },
    zlevel: t.zlevel,
    z: 10001
  }), a = new _t({
    style: {
      fill: "none"
    },
    textContent: n,
    textConfig: {
      position: "right",
      distance: 10
    },
    zlevel: t.zlevel,
    z: 10001
  });
  e.add(a);
  var o;
  return t.showSpinner && (o = new Iu({
    shape: {
      startAngle: -Yo / 2,
      endAngle: -Yo / 2 + 0.1,
      r: t.spinnerRadius
    },
    style: {
      stroke: t.color,
      lineCap: "round",
      lineWidth: t.lineWidth
    },
    zlevel: t.zlevel,
    z: 10001
  }), o.animateShape(!0).when(1e3, {
    endAngle: Yo * 3 / 2
  }).start("circularInOut"), o.animateShape(!0).when(1e3, {
    startAngle: Yo * 3 / 2
  }).delay(300).start("circularInOut"), e.add(o)), e.resize = function() {
    var s = n.getBoundingRect().width, u = t.showSpinner ? t.spinnerRadius : 0, l = (r.getWidth() - u * 2 - (t.showSpinner && s ? 10 : 0) - s) / 2 - (t.showSpinner && s ? 0 : 5 + s / 2) + (t.showSpinner ? 0 : s / 2) + (s ? 0 : u), f = r.getHeight() / 2;
    t.showSpinner && o.setShape({
      cx: l,
      cy: f
    }), a.setShape({
      x: l - u,
      y: f - u,
      width: u * 2,
      height: u * 2
    }), i.setShape({
      x: 0,
      y: 0,
      width: r.getWidth(),
      height: r.getHeight()
    });
  }, e.resize(), e;
}
var z_ = (
  /** @class */
  (function() {
    function r(t, e, i, n) {
      this._stageTaskMap = Q(), this.ecInstance = t, this.api = e, i = this._dataProcessorHandlers = i.slice(), n = this._visualHandlers = n.slice(), this._allHandlers = i.concat(n);
    }
    return r.prototype.restoreData = function(t, e) {
      t.restoreData(e), this._stageTaskMap.each(function(i) {
        var n = i.overallTask;
        n && n.dirty();
      });
    }, r.prototype.getPerformArgs = function(t, e) {
      if (t.__pipeline) {
        var i = this._pipelineMap.get(t.__pipeline.id), n = i.context, a = !e && i.progressiveEnabled && (!n || n.progressiveRender) && t.__idxInPipeline > i.blockIndex, o = a ? i.step : null, s = n && n.modDataCount, u = s != null ? Math.ceil(s / o) : null;
        return {
          step: o,
          modBy: u,
          modDataCount: s
        };
      }
    }, r.prototype.getPipeline = function(t) {
      return this._pipelineMap.get(t);
    }, r.prototype.updateStreamModes = function(t, e) {
      var i = this._pipelineMap.get(t.uid), n = t.__preparePipelineContext ? t.__preparePipelineContext(e, i) : Jy(t, e, i);
      t.pipelineContext = i.context = n;
    }, r.prototype.restorePipelines = function(t, e) {
      var i = this, n = i._pipelineMap = Q();
      e.eachSeries(function(a) {
        var o = t.painter.type === "canvas" && a.getProgressive(), s = a.uid;
        n.set(s, {
          id: s,
          head: null,
          tail: null,
          threshold: a.getProgressiveThreshold(),
          progressiveEnabled: o && !(a.preventIncremental && a.preventIncremental()),
          blockIndex: -1,
          step: Math.round(o || 700),
          count: 0
        }), i._pipe(a, a.dataTask);
      });
    }, r.prototype.prepareStageTasks = function() {
      var t = this._stageTaskMap, e = this.api.getModel(), i = this.api;
      b(this._allHandlers, function(n) {
        var a = t.get(n.uid) || t.set(n.uid, {}), o = "";
        Te(!(n.reset && n.overallReset), o), n.reset && this._createSeriesStageTask(n, a, e, i), n.overallReset && this._createOverallStageTask(n, a, e, i);
      }, this);
    }, r.prototype.prepareView = function(t, e, i, n) {
      var a = t.renderTask, o = a.context;
      o.model = e, o.ecModel = i, o.api = n, a.__block = !t.incrementalPrepareRender, this._pipe(e, a);
    }, r.prototype.performDataProcessorTasks = function(t, e) {
      this._performStageTasks(this._dataProcessorHandlers, t, e, {
        block: !0
      });
    }, r.prototype.performVisualTasks = function(t, e, i) {
      this._performStageTasks(this._visualHandlers, t, e, i);
    }, r.prototype._performStageTasks = function(t, e, i, n) {
      n = n || {};
      var a = !1, o = this;
      b(t, function(u, l) {
        if (!(n.visualType && n.visualType !== u.visualType)) {
          var f = o._stageTaskMap.get(u.uid), h = f.seriesTaskMap, v = f.overallTask;
          if (v) {
            var c, d = v.agentStubMap;
            d.each(function(g) {
              s(n, g) && (g.dirty(), c = !0);
            }), c && v.dirty(), o.updatePayload(v, i);
            var p = o.getPerformArgs(v, n.block);
            d.each(function(g) {
              g.perform(p);
            }), v.perform(p) && (a = !0);
          } else h && h.each(function(g, m) {
            s(n, g) && g.dirty();
            var y = o.getPerformArgs(g, n.block);
            y.skip = !u.performRawSeries && e.isSeriesFiltered(g.context.model), o.updatePayload(g, i), g.perform(y) && (a = !0);
          });
        }
      });
      function s(u, l) {
        return u.setDirty && (!u.dirtyMap || u.dirtyMap.get(l.__pipeline.id));
      }
      this.unfinished = a || this.unfinished;
    }, r.prototype.performSeriesTasks = function(t) {
      var e;
      t.eachSeries(function(i) {
        e = i.dataTask.perform() || e;
      }), this.unfinished = e || this.unfinished;
    }, r.prototype.plan = function() {
      this._pipelineMap.each(function(t) {
        var e = t.tail;
        do {
          if (e.__block) {
            t.blockIndex = e.__idxInPipeline;
            break;
          }
          e = e.getUpstream();
        } while (e);
      });
    }, r.prototype.updatePayload = function(t, e) {
      e !== "remain" && (t.context.payload = e);
    }, r.prototype._createSeriesStageTask = function(t, e, i, n) {
      var a = this, o = e.seriesTaskMap, s = e.seriesTaskMap = Q(), u = t.seriesType, l = t.getTargetSeries;
      t.createOnAllSeries ? i.eachRawSeries(f) : u ? i.eachRawSeriesByType(u, f) : l && l(i, n).each(f);
      function f(h) {
        var v = h.uid, c = s.set(v, o && o.get(v) || Da({
          plan: fD,
          reset: hD,
          count: cD
        }));
        c.context = {
          model: h,
          ecModel: i,
          api: n,
          // PENDING: `useClearVisual` not used?
          useClearVisual: t.isVisual && !t.isLayout,
          plan: t.plan,
          reset: t.reset,
          scheduler: a
        }, a._pipe(h, c);
      }
    }, r.prototype._createOverallStageTask = function(t, e, i, n) {
      var a = this, o = e.overallTask = e.overallTask || Da({
        reset: oD
      });
      o.context = {
        ecModel: i,
        api: n,
        overallReset: t.overallReset,
        scheduler: a
      };
      var s = o.agentStubMap, u = o.agentStubMap = Q(), l = t.seriesType, f = t.getTargetSeries, h = t.dirtyOnOverallProgress, v = !1, c = "";
      Te(!t.createOnAllSeries, c), l ? i.eachRawSeriesByType(l, d) : f ? f(i, n).each(d) : b(i.getSeries(), d);
      function d(p) {
        var g = p.uid, m = u.set(g, s && s.get(g) || // When the result of `getTargetSeries` changed, the overallTask
        // should be set as dirty and re-performed.
        (v = !0, Da({
          reset: sD,
          onDirty: lD
        })));
        m.context = {
          model: p,
          dirtyOnOverallProgress: h
          // FIXME:TS never used, so comment it
          // modifyOutputEnd: modifyOutputEnd
        }, m.agent = o, m.__block = h, a._pipe(p, m);
      }
      v && o.dirty();
    }, r.prototype._pipe = function(t, e) {
      var i = t.uid, n = this._pipelineMap.get(i);
      !n.head && (n.head = e), n.tail && n.tail.pipe(e), n.tail = e, e.__idxInPipeline = n.count++, e.__pipeline = n;
    }, r.wrapStageHandler = function(t, e) {
      return et(t) && (t = {
        overallReset: t,
        seriesType: dD(t)
      }), t.uid = Ru("stageHandler"), e && (t.visualType = e), t;
    }, r;
  })()
);
function oD(r) {
  r.overallReset(r.ecModel, r.api, r.payload);
}
function sD(r) {
  return r.dirtyOnOverallProgress && uD;
}
function uD() {
  this.agent.dirty(), this.getDownstream().dirty();
}
function lD() {
  this.agent && this.agent.dirty();
}
function fD(r) {
  return r.plan ? r.plan(r.model, r.ecModel, r.api, r.payload) : null;
}
function hD(r) {
  r.useClearVisual && r.data.clearAllVisual();
  var t = r.resetDefines = zt(r.reset(r.model, r.ecModel, r.api, r.payload));
  return t.length > 1 ? Y(t, function(e, i) {
    return F_(i);
  }) : vD;
}
var vD = F_(0);
function F_(r) {
  return function(t, e) {
    var i = e.data, n = e.resetDefines[r];
    if (n && n.dataEach)
      for (var a = t.start; a < t.end; a++)
        n.dataEach(i, a);
    else n && n.progress && n.progress(t, i);
  };
}
function cD(r) {
  return r.data.count();
}
function dD(r) {
  Ks = null;
  try {
    r($a, H_);
  } catch {
  }
  return Ks;
}
var $a = {}, H_ = {}, Ks;
G_($a, Zv);
G_(H_, c0);
$a.eachSeriesByType = $a.eachRawSeriesByType = function(r) {
  Ks = r;
};
$a.eachComponent = function(r) {
  r.mainType === "series" && r.subType && (Ks = r.subType);
};
function G_(r, t) {
  for (var e in t.prototype)
    r[e] = Pt;
}
var B = U.darkColor, Gp = B.background, qn = function() {
  return {
    axisLine: {
      lineStyle: {
        color: B.axisLine
      }
    },
    splitLine: {
      lineStyle: {
        color: B.axisSplitLine
      }
    },
    splitArea: {
      areaStyle: {
        color: [B.backgroundTint, B.backgroundTransparent]
      }
    },
    minorSplitLine: {
      lineStyle: {
        color: B.axisMinorSplitLine
      }
    },
    axisLabel: {
      color: B.axisLabel
    },
    axisName: {}
  };
}, Up = {
  label: {
    color: B.secondary
  },
  itemStyle: {
    borderColor: B.borderTint
  },
  dividerLineStyle: {
    color: B.border
  }
}, U_ = {
  darkMode: !0,
  color: B.theme,
  backgroundColor: Gp,
  axisPointer: {
    lineStyle: {
      color: B.border
    },
    crossStyle: {
      color: B.borderShade
    },
    label: {
      color: B.tertiary
    }
  },
  legend: {
    textStyle: {
      color: B.secondary
    },
    pageTextStyle: {
      color: B.tertiary
    }
  },
  textStyle: {
    color: B.secondary
  },
  title: {
    textStyle: {
      color: B.primary
    },
    subtextStyle: {
      color: B.quaternary
    }
  },
  toolbox: {
    iconStyle: {
      borderColor: B.accent50
    },
    feature: {
      dataView: {
        backgroundColor: Gp,
        textColor: B.primary,
        textareaColor: B.background,
        textareaBorderColor: B.border,
        buttonColor: B.accent50,
        buttonTextColor: B.neutral00
      }
    }
  },
  tooltip: {
    backgroundColor: B.neutral20,
    defaultBorderColor: B.border,
    textStyle: {
      color: B.tertiary
    }
  },
  dataZoom: {
    borderColor: B.accent10,
    textStyle: {
      color: B.tertiary
    },
    brushStyle: {
      color: B.backgroundTint
    },
    handleStyle: {
      color: B.neutral00,
      borderColor: B.accent20
    },
    moveHandleStyle: {
      color: B.accent40
    },
    emphasis: {
      handleStyle: {
        borderColor: B.accent50
      }
    },
    dataBackground: {
      lineStyle: {
        color: B.accent30
      },
      areaStyle: {
        color: B.accent20
      }
    },
    selectedDataBackground: {
      lineStyle: {
        color: B.accent50
      },
      areaStyle: {
        color: B.accent30
      }
    }
  },
  visualMap: {
    textStyle: {
      color: B.secondary
    },
    handleStyle: {
      borderColor: B.neutral30
    }
  },
  timeline: {
    lineStyle: {
      color: B.accent10
    },
    label: {
      color: B.tertiary
    },
    controlStyle: {
      color: B.accent30,
      borderColor: B.accent30
    }
  },
  calendar: {
    itemStyle: {
      color: B.neutral00,
      borderColor: B.neutral20
    },
    dayLabel: {
      color: B.tertiary
    },
    monthLabel: {
      color: B.secondary
    },
    yearLabel: {
      color: B.secondary
    }
  },
  matrix: {
    x: Up,
    y: Up,
    backgroundColor: {
      borderColor: B.axisLine
    },
    body: {
      itemStyle: {
        borderColor: B.borderTint
      }
    }
  },
  timeAxis: qn(),
  logAxis: qn(),
  valueAxis: qn(),
  categoryAxis: qn(),
  line: {
    symbol: "circle"
  },
  graph: {
    color: B.theme
  },
  gauge: {
    title: {
      color: B.secondary
    },
    axisLine: {
      lineStyle: {
        color: [[1, B.neutral05]]
      }
    },
    axisLabel: {
      color: B.axisLabel
    },
    detail: {
      color: B.primary
    }
  },
  candlestick: {
    itemStyle: {
      color: "#f64e56",
      color0: "#54ea92",
      borderColor: "#f64e56",
      borderColor0: "#54ea92"
      // borderColor: '#ca2824',
      // borderColor0: '#09a443'
    }
  },
  funnel: {
    itemStyle: {
      borderColor: B.background
    }
  },
  radar: (function() {
    var r = qn();
    return r.axisName = {
      color: B.axisLabel
    }, r.axisLine.lineStyle.color = B.neutral20, r;
  })(),
  treemap: {
    breadcrumb: {
      itemStyle: {
        color: B.neutral20,
        textStyle: {
          color: B.secondary
        }
      },
      emphasis: {
        itemStyle: {
          color: B.neutral30
        }
      }
    }
  },
  sunburst: {
    itemStyle: {
      borderColor: B.background
    }
  },
  map: {
    itemStyle: {
      borderColor: B.border,
      areaColor: B.neutral10
    },
    label: {
      color: B.tertiary
    },
    emphasis: {
      label: {
        color: B.primary
      },
      itemStyle: {
        areaColor: B.highlight
      }
    },
    select: {
      label: {
        color: B.primary
      },
      itemStyle: {
        areaColor: B.highlight
      }
    }
  },
  geo: {
    itemStyle: {
      borderColor: B.border,
      areaColor: B.neutral10
    },
    emphasis: {
      label: {
        color: B.primary
      },
      itemStyle: {
        areaColor: B.highlight
      }
    },
    select: {
      label: {
        color: B.primary
      },
      itemStyle: {
        color: B.highlight
      }
    }
  }
};
U_.categoryAxis.splitLine.show = !1;
var pD = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.normalizeQuery = function(t) {
      var e = {}, i = {}, n = {};
      if (F(t)) {
        var a = Ke(t);
        e.mainType = a.main || null, e.subType = a.sub || null;
      } else {
        var o = ["Index", "Name", "Id"], s = {
          name: 1,
          dataIndex: 1,
          dataType: 1
        };
        b(t, function(u, l) {
          for (var f = !1, h = 0; h < o.length; h++) {
            var v = o[h], c = l.lastIndexOf(v);
            if (c > 0 && c === l.length - v.length) {
              var d = l.slice(0, c);
              d !== "data" && (e.mainType = d, e[v.toLowerCase()] = u, f = !0);
            }
          }
          s.hasOwnProperty(l) && (i[l] = u, f = !0), f || (n[l] = u);
        });
      }
      return {
        cptQuery: e,
        dataQuery: i,
        otherQuery: n
      };
    }, r.prototype.filter = function(t, e) {
      var i = this.eventInfo;
      if (!i)
        return !0;
      var n = i.targetEl, a = i.packedEvent, o = i.model, s = i.view;
      if (!o || !s)
        return !0;
      var u = e.cptQuery, l = e.dataQuery;
      return f(u, o, "mainType") && f(u, o, "subType") && f(u, o, "index", "componentIndex") && f(u, o, "name") && f(u, o, "id") && f(l, a, "name") && f(l, a, "dataIndex") && f(l, a, "dataType") && (!s.filterForExposedEvent || s.filterForExposedEvent(t, e.otherQuery, n, a));
      function f(h, v, c, d) {
        return h[c] == null || v[d || c] === h[c];
      }
    }, r.prototype.afterTrigger = function() {
      this.eventInfo = null;
    }, r;
  })()
), xh = ["symbol", "symbolSize", "symbolRotate", "symbolOffset"], Wp = xh.concat(["symbolKeepAspect"]), gD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData();
    if (r.legendIcon && e.setVisual("legendIcon", r.legendIcon), !r.hasSymbolVisual)
      return;
    for (var i = {}, n = {}, a = !1, o = 0; o < xh.length; o++) {
      var s = xh[o], u = r.get(s);
      et(u) ? (a = !0, n[s] = u) : i[s] = u;
    }
    if (i.symbol = i.symbol || r.defaultSymbol, e.setVisual(O({
      legendIcon: r.legendIcon || i.symbol,
      symbolKeepAspect: r.get("symbolKeepAspect")
    }, i)), t.isSeriesFiltered(r))
      return;
    var l = ot(n);
    function f(h, v) {
      for (var c = r.getRawValue(v), d = r.getDataParams(v), p = 0; p < l.length; p++) {
        var g = l[p];
        h.setItemVisual(v, g, n[g](c, d));
      }
    }
    return {
      dataEach: a ? f : null
    };
  }
}, mD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    if (!r.hasSymbolVisual || t.isSeriesFiltered(r))
      return;
    var e = r.getData();
    function i(n, a) {
      for (var o = n.getItemModel(a), s = 0; s < Wp.length; s++) {
        var u = Wp[s], l = o.getShallow(u, !0);
        l != null && n.setItemVisual(a, u, l);
      }
    }
    return {
      dataEach: e.hasItemOption ? i : null
    };
  }
};
function W_(r, t, e) {
  switch (e) {
    case "color":
      var i = r.getItemVisual(t, "style");
      return i[r.getVisual("drawType")];
    case "opacity":
      return r.getItemVisual(t, "style").opacity;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      return r.getItemVisual(t, e);
  }
}
function Y_(r, t) {
  switch (t) {
    case "color":
      var e = r.getVisual("style");
      return e[r.getVisual("drawType")];
    case "opacity":
      return r.getVisual("style").opacity;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      return r.getVisual(t);
  }
}
function yD(r, t, e, i) {
  switch (e) {
    case "color":
      var n = r.ensureUniqueItemVisual(t, "style");
      n[r.getVisual("drawType")] = i, r.setItemVisual(t, "colorFromPalette", !1);
      break;
    case "opacity":
      r.ensureUniqueItemVisual(t, "style").opacity = i;
      break;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      r.setItemVisual(t, e, i);
      break;
  }
}
function $i(r, t, e, i, n) {
  var a = r + t;
  e.isSilent(a) || i.eachComponent({
    mainType: "series",
    subType: "pie"
  }, function(o) {
    for (var s = o.seriesIndex, u = o.option.selectedMap, l = n.selected, f = 0; f < l.length; f++)
      if (l[f].seriesIndex === s) {
        var h = o.getData(), v = uo(h, n.fromActionPayload);
        e.trigger(a, {
          type: a,
          seriesId: o.id,
          name: N(v) ? h.getName(v[0]) : h.getName(v),
          selected: F(u) ? u : O({}, u)
        });
      }
  });
}
function _D(r, t, e) {
  r.on("selectchanged", function(i) {
    var n = e.getModel();
    i.isFromClick ? ($i("map", "selectchanged", t, n, i), $i("pie", "selectchanged", t, n, i)) : i.fromAction === "select" ? ($i("map", "selected", t, n, i), $i("pie", "selected", t, n, i)) : i.fromAction === "unselect" && ($i("map", "unselected", t, n, i), $i("pie", "unselected", t, n, i));
  });
}
function hn(r, t, e) {
  for (var i; r && !(t(r) && (i = r, e)); )
    r = r.__hostTarget || r.parent;
  return i;
}
var ce = new ar(), X_ = {};
function SD(r, t) {
  X_[r] = t;
}
function xD(r) {
  return X_[r];
}
var Vu = lt();
function wD(r) {
  Vu(r).prepare = {};
}
function bD(r) {
  Vu(r).fullUpdate = {};
}
function Z_(r) {
  return Vu(r).prepare;
}
function Nn(r) {
  return Vu(r).fullUpdate;
}
var TD = Math.round(Math.random() * 9), MD = typeof Object.defineProperty == "function", CD = (function() {
  function r() {
    this._id = "__ec_inner_" + TD++;
  }
  return r.prototype.get = function(t) {
    return this._guard(t)[this._id];
  }, r.prototype.set = function(t, e) {
    var i = this._guard(t);
    return MD ? Object.defineProperty(i, this._id, {
      value: e,
      enumerable: !1,
      configurable: !0
    }) : i[this._id] = e, this;
  }, r.prototype.delete = function(t) {
    return this.has(t) ? (delete this._guard(t)[this._id], !0) : !1;
  }, r.prototype.has = function(t) {
    return !!this._guard(t)[this._id];
  }, r.prototype._guard = function(t) {
    if (t !== Object(t))
      throw TypeError("Value of WeakMap is not a non-null object.");
    return t;
  }, r;
})(), AD = mt.extend({
  type: "triangle",
  shape: {
    cx: 0,
    cy: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.cx, i = t.cy, n = t.width / 2, a = t.height / 2;
    r.moveTo(e, i - a), r.lineTo(e + n, i + a), r.lineTo(e - n, i + a), r.closePath();
  }
}), DD = mt.extend({
  type: "diamond",
  shape: {
    cx: 0,
    cy: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.cx, i = t.cy, n = t.width / 2, a = t.height / 2;
    r.moveTo(e, i - a), r.lineTo(e + n, i), r.lineTo(e, i + a), r.lineTo(e - n, i), r.closePath();
  }
}), ID = mt.extend({
  type: "pin",
  shape: {
    // x, y on the cusp
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.x, i = t.y, n = t.width / 5 * 3, a = Math.max(n, t.height), o = n / 2, s = o * o / (a - o), u = i - a + o + s, l = Math.asin(s / o), f = Math.cos(l) * o, h = Math.sin(l), v = Math.cos(l), c = o * 0.6, d = o * 0.7;
    r.moveTo(e - f, u + s), r.arc(e, u, o, Math.PI - l, Math.PI * 2 + l), r.bezierCurveTo(e + f - h * c, u + s + v * c, e, i - d, e, i), r.bezierCurveTo(e, i - d, e - f + h * c, u + s + v * c, e - f, u + s), r.closePath();
  }
}), LD = mt.extend({
  type: "arrow",
  shape: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.height, i = t.width, n = t.x, a = t.y, o = i / 3 * 2;
    r.moveTo(n, a), r.lineTo(n + o, a + e), r.lineTo(n, a + e / 4 * 3), r.lineTo(n - o, a + e), r.lineTo(n, a), r.closePath();
  }
}), PD = {
  line: Fr,
  rect: _t,
  roundRect: _t,
  square: _t,
  circle: Au,
  diamond: DD,
  pin: ID,
  arrow: LD,
  triangle: AD
}, RD = {
  line: function(r, t, e, i, n) {
    n.x1 = r, n.y1 = t + i / 2, n.x2 = r + e, n.y2 = t + i / 2;
  },
  rect: function(r, t, e, i, n) {
    n.x = r, n.y = t, n.width = e, n.height = i;
  },
  roundRect: function(r, t, e, i, n) {
    n.x = r, n.y = t, n.width = e, n.height = i, n.r = Math.min(e, i) / 4;
  },
  square: function(r, t, e, i, n) {
    var a = Math.min(e, i);
    n.x = r, n.y = t, n.width = a, n.height = a;
  },
  circle: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.r = Math.min(e, i) / 2;
  },
  diamond: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.width = e, n.height = i;
  },
  pin: function(r, t, e, i, n) {
    n.x = r + e / 2, n.y = t + i / 2, n.width = e, n.height = i;
  },
  arrow: function(r, t, e, i, n) {
    n.x = r + e / 2, n.y = t + i / 2, n.width = e, n.height = i;
  },
  triangle: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.width = e, n.height = i;
  }
}, Qs = {};
b(PD, function(r, t) {
  Qs[t] = new r();
});
var ED = mt.extend({
  type: "symbol",
  shape: {
    symbolType: "",
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  calculateTextPosition: function(r, t, e) {
    var i = Ns(r, t, e), n = this.shape;
    return n && n.symbolType === "pin" && t.position === "inside" && (i.y = e.y + e.height * 0.4), i;
  },
  buildPath: function(r, t, e) {
    var i = t.symbolType;
    if (i !== "none") {
      var n = Qs[i];
      n || (i = "rect", n = Qs[i]), RD[i](t.x, t.y, t.width, t.height, n.shape), n.buildPath(r, n.shape, e);
    }
  }
});
function OD(r, t) {
  if (this.type !== "image") {
    var e = this.style;
    this.__isEmptyBrush ? (e.stroke = r, e.fill = t || U.color.neutral00, e.lineWidth = 2) : this.shape.symbolType === "line" ? e.stroke = r : e.fill = r, this.markRedraw();
  }
}
function Ri(r, t, e, i, n, a, o) {
  var s = r.indexOf("empty") === 0;
  s && (r = r.substr(5, 1).toLowerCase() + r.substr(6));
  var u;
  return r.indexOf("image://") === 0 ? u = V0(r.slice(8), new it(t, e, i, n), o ? "center" : "cover") : r.indexOf("path://") === 0 ? u = Av(r.slice(7), {}, new it(t, e, i, n), o ? "center" : "cover") : u = new ED({
    shape: {
      symbolType: r,
      x: t,
      y: e,
      width: i,
      height: n
    }
  }), u.__isEmptyBrush = s, u.setColor = OD, a && u.setColor(a), u;
}
function kD(r, t) {
  if (r != null)
    return N(r) || (r = [r, r]), [Nt(r[0], t[0]) || 0, Nt(W(r[1], r[0]), t[1]) || 0];
}
function bi(r) {
  return isFinite(r);
}
function BD(r, t, e) {
  var i = t.x == null ? 0 : t.x, n = t.x2 == null ? 1 : t.x2, a = t.y == null ? 0 : t.y, o = t.y2 == null ? 0 : t.y2;
  t.global || (i = i * e.width + e.x, n = n * e.width + e.x, a = a * e.height + e.y, o = o * e.height + e.y), i = bi(i) ? i : 0, n = bi(n) ? n : 1, a = bi(a) ? a : 0, o = bi(o) ? o : 0;
  var s = r.createLinearGradient(i, a, n, o);
  return s;
}
function ND(r, t, e) {
  var i = e.width, n = e.height, a = Math.min(i, n), o = t.x == null ? 0.5 : t.x, s = t.y == null ? 0.5 : t.y, u = t.r == null ? 0.5 : t.r;
  t.global || (o = o * i + e.x, s = s * n + e.y, u = u * a), o = bi(o) ? o : 0.5, s = bi(s) ? s : 0.5, u = u >= 0 && bi(u) ? u : 0.5;
  var l = r.createRadialGradient(o, s, 0, o, s, u);
  return l;
}
function Yp(r, t, e) {
  for (var i = t.type === "radial" ? ND(r, t, e) : BD(r, t, e), n = t.colorStops, a = 0; a < n.length; a++)
    i.addColorStop(n[a].offset, n[a].color);
  return i;
}
function VD(r, t) {
  if (r === t || !r && !t)
    return !1;
  if (!r || !t || r.length !== t.length)
    return !0;
  for (var e = 0; e < r.length; e++)
    if (r[e] !== t[e])
      return !0;
  return !1;
}
function Xo(r) {
  return parseInt(r, 10);
}
function Xp(r, t, e) {
  var i = ["width", "height"][t], n = ["clientWidth", "clientHeight"][t], a = ["paddingLeft", "paddingTop"][t], o = ["paddingRight", "paddingBottom"][t];
  if (e[i] != null && e[i] !== "auto")
    return parseFloat(e[i]);
  var s = document.defaultView.getComputedStyle(r);
  return (r[n] || Xo(s[i]) || Xo(r.style[i])) - (Xo(s[a]) || 0) - (Xo(s[o]) || 0) || 0;
}
function zD(r, t) {
  return !r || r === "solid" || !(t > 0) ? null : r === "dashed" ? [4 * t, 2 * t] : r === "dotted" ? [t] : wt(r) ? [r] : N(r) ? r : null;
}
function Jv(r) {
  var t = r.style, e = t.lineDash && t.lineWidth > 0 && zD(t.lineDash, t.lineWidth), i = t.lineDashOffset;
  if (e) {
    var n = t.strokeNoScale && r.getLineScale ? r.getLineScale() : 1;
    n && n !== 1 && (e = Y(e, function(a) {
      return a / n;
    }), i /= n);
  }
  return [e, i];
}
var FD = new Li(!0);
function Js(r) {
  var t = r.stroke;
  return !(t == null || t === "none" || !(r.lineWidth > 0));
}
function Zp(r) {
  return typeof r == "string" && r !== "none";
}
function js(r) {
  var t = r.fill;
  return t != null && t !== "none";
}
function $p(r, t) {
  if (t.fillOpacity != null && t.fillOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.fillOpacity * t.opacity, r.fill(), r.globalAlpha = e;
  } else
    r.fill();
}
function qp(r, t) {
  if (t.strokeOpacity != null && t.strokeOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.strokeOpacity * t.opacity, r.stroke(), r.globalAlpha = e;
  } else
    r.stroke();
}
function Kp(r, t, e) {
  var i = cv(t.image, t.__image, e);
  if (Tu(i)) {
    var n = r.createPattern(i, t.repeat || "repeat");
    if (typeof DOMMatrix == "function" && n && n.setTransform) {
      var a = new DOMMatrix();
      a.translateSelf(t.x || 0, t.y || 0), a.rotateSelf(0, 0, (t.rotation || 0) * us), a.scaleSelf(t.scaleX || 1, t.scaleY || 1), n.setTransform(a);
    }
    return n;
  }
}
function HD(r, t, e, i, n) {
  var a, o = Js(e), s = js(e), u = e.strokePercent, l = u < 1, f = !t.path;
  (!t.silent || l) && f && t.createPathProxy();
  var h = t.path || FD, v = t.__dirty;
  if (!i) {
    var c = e.fill, d = e.stroke, p = s && !!c.colorStops, g = o && !!d.colorStops, m = s && !!c.image, y = o && !!d.image, _ = void 0, S = void 0, x = void 0, w = void 0, T = void 0;
    (p || g) && (T = t.getBoundingRect()), p && (_ = v ? Yp(r, c, T) : t.__canvasFillGradient, t.__canvasFillGradient = _), g && (S = v ? Yp(r, d, T) : t.__canvasStrokeGradient, t.__canvasStrokeGradient = S), m && (x = v || !t.__canvasFillPattern ? Kp(r, c, t) : t.__canvasFillPattern, t.__canvasFillPattern = x), y && (w = v || !t.__canvasStrokePattern ? Kp(r, d, t) : t.__canvasStrokePattern, t.__canvasStrokePattern = w), p ? r.fillStyle = _ : m && (x ? r.fillStyle = x : s = !1), g ? r.strokeStyle = S : y && (w ? r.strokeStyle = w : o = !1);
  }
  var C = t.getGlobalScale();
  h.setScale(C[0], C[1], t.segmentIgnoreThreshold);
  var A, D;
  r.setLineDash && e.lineDash && (a = Jv(t), A = a[0], D = a[1]);
  var M = !0;
  (f || v & en) && (h.setDPR(r.dpr), l ? h.setContext(null) : (h.setContext(r), M = !1), h.reset(), t.buildPath(h, t.shape, i), h.toStatic(), t.pathUpdated()), M && h.rebuildPath(r, l ? u : 1), A && (r.setLineDash(A), r.lineDashOffset = D), i ? (n.batchFill = s, n.batchStroke = o) : e.strokeFirst ? (o && qp(r, e), s && $p(r, e)) : (s && $p(r, e), o && qp(r, e)), A && r.setLineDash([]);
}
function GD(r, t, e) {
  var i = t.__image = cv(e.image, t.__image, t, t.onload);
  if (!(!i || !Tu(i))) {
    var n = e.x || 0, a = e.y || 0, o = t.getWidth(), s = t.getHeight(), u = i.width / i.height;
    if (o == null && s != null ? o = s * u : s == null && o != null ? s = o / u : o == null && s == null && (o = i.width, s = i.height), e.sWidth && e.sHeight) {
      var l = e.sx || 0, f = e.sy || 0;
      r.drawImage(i, l, f, e.sWidth, e.sHeight, n, a, o, s);
    } else if (e.sx && e.sy) {
      var l = e.sx, f = e.sy, h = o - l, v = s - f;
      r.drawImage(i, l, f, h, v, n, a, o, s);
    } else
      r.drawImage(i, n, a, o, s);
  }
}
function UD(r, t, e) {
  var i, n = e.text;
  if (n != null && (n += ""), n) {
    r.font = e.font || pr, r.textAlign = e.textAlign, r.textBaseline = e.textBaseline;
    var a = void 0, o = void 0;
    r.setLineDash && e.lineDash && (i = Jv(t), a = i[0], o = i[1]), a && (r.setLineDash(a), r.lineDashOffset = o), e.strokeFirst ? (Js(e) && r.strokeText(n, e.x, e.y), js(e) && r.fillText(n, e.x, e.y)) : (js(e) && r.fillText(n, e.x, e.y), Js(e) && r.strokeText(n, e.x, e.y)), a && r.setLineDash([]);
  }
}
var Qp = ["shadowBlur", "shadowOffsetX", "shadowOffsetY"], Jp = [
  ["lineCap", "butt"],
  ["lineJoin", "miter"],
  ["miterLimit", 10]
];
function $_(r, t, e, i, n) {
  var a = !1;
  if (!i && (e = e || {}, t === e))
    return !1;
  if (i || t.opacity !== e.opacity) {
    Kt(r, n), a = !0;
    var o = Math.max(Math.min(t.opacity, 1), 0);
    r.globalAlpha = isNaN(o) ? Ai.opacity : o;
  }
  (i || t.blend !== e.blend) && (a || (Kt(r, n), a = !0), r.globalCompositeOperation = t.blend || Ai.blend);
  for (var s = 0; s < Qp.length; s++) {
    var u = Qp[s];
    (i || t[u] !== e[u]) && (a || (Kt(r, n), a = !0), r[u] = r.dpr * (t[u] || 0));
  }
  return (i || t.shadowColor !== e.shadowColor) && (a || (Kt(r, n), a = !0), r.shadowColor = t.shadowColor || Ai.shadowColor), a;
}
function jp(r, t, e, i, n) {
  var a = t.style, o = i ? null : e && e.style || {};
  if (a === o)
    return !1;
  var s = $_(r, a, o, i, n);
  if ((i || a.fill !== o.fill) && (s || (Kt(r, n), s = !0), Zp(a.fill) && (r.fillStyle = a.fill)), (i || a.stroke !== o.stroke) && (s || (Kt(r, n), s = !0), Zp(a.stroke) && (r.strokeStyle = a.stroke)), (i || a.opacity !== o.opacity) && (s || (Kt(r, n), s = !0), r.globalAlpha = a.opacity == null ? 1 : a.opacity), t.hasStroke()) {
    var u = a.lineWidth, l = u / (a.strokeNoScale && t.getLineScale ? t.getLineScale() : 1);
    r.lineWidth !== l && (s || (Kt(r, n), s = !0), r.lineWidth = l);
  }
  for (var f = 0; f < Jp.length; f++) {
    var h = Jp[f], v = h[0];
    (i || a[v] !== o[v]) && (s || (Kt(r, n), s = !0), r[v] = a[v] || h[1]);
  }
  return s;
}
function WD(r, t, e, i, n) {
  return $_(r, t.style, e && e.style, i, n);
}
function q_(r, t) {
  var e = t.transform, i = r.dpr || 1;
  e ? r.setTransform(i * e[0], i * e[1], i * e[2], i * e[3], i * e[4], i * e[5]) : r.setTransform(i, 0, 0, i, 0, 0);
}
function YD(r, t, e) {
  for (var i = !1, n = 0; n < r.length; n++) {
    var a = r[n];
    i = i || a.isZeroArea(), q_(t, a), t.beginPath(), a.buildPath(t, a.shape), t.clip();
  }
  e.allClipped = i;
}
function XD(r, t) {
  return r && t ? r[0] !== t[0] || r[1] !== t[1] || r[2] !== t[2] || r[3] !== t[3] || r[4] !== t[4] || r[5] !== t[5] : !(!r && !t);
}
var tg = 1, eg = 2, rg = 3, ig = 4;
function ZD(r) {
  var t = js(r), e = Js(r);
  return !(r.lineDash || !(+t ^ +e) || t && typeof r.fill != "string" || e && typeof r.stroke != "string" || r.strokePercent < 1 || r.strokeOpacity < 1 || r.fillOpacity < 1);
}
function Kt(r, t) {
  t.batchFill && (t.batchFill = !1, r.fill()), t.batchStroke && (t.batchStroke = !1, r.stroke());
}
function $D(r, t) {
  var e = { inHover: !1, viewWidth: 0, viewHeight: 0, beforeBrushParam: {} };
  wh(r, t, e), bh(r, e);
}
function wh(r, t, e) {
  var i = t.transform;
  if (!t.shouldBePainted(e.viewWidth, e.viewHeight, !1, !1)) {
    t.__dirty &= ~Le, t.__isRendered = !1;
    return;
  }
  var n = t.__clipPaths, a = e.prevElClipPaths, o = t.style, s = !1, u = !1;
  if ((!a || VD(n, a)) && (a && (Kt(r, e), r.restore(), u = s = !0, e.prevElClipPaths = null, e.allClipped = !1, e.prevEl = null), n && n.length && (Kt(r, e), r.save(), YD(n, r, e), s = !0, e.prevElClipPaths = n)), e.allClipped) {
    t.__dirty &= ~Le, t.__isRendered = !1;
    return;
  }
  t.beforeBrush && t.beforeBrush(e.beforeBrushParam), t.innerBeforeBrush();
  var l = e.prevEl;
  l || (u = s = !0);
  var f = t instanceof mt && t.autoBatch && ZD(o);
  s || XD(i, l.transform) ? (Kt(r, e), q_(r, t)) : f || Kt(r, e), t instanceof mt ? (e.lastDrawType !== tg && (u = !0, e.lastDrawType = tg), jp(r, t, l, u, e), (!f || !e.batchFill && !e.batchStroke) && r.beginPath(), HD(r, t, o, f, e)) : t instanceof Va ? (e.lastDrawType !== rg && (u = !0, e.lastDrawType = rg), jp(r, t, l, u, e), UD(r, t, o)) : t instanceof Be ? (e.lastDrawType !== eg && (u = !0, e.lastDrawType = eg), WD(r, t, l, u, e), GD(r, t, o)) : t.getTemporalDisplayables && (e.lastDrawType !== ig && (u = !0, e.lastDrawType = ig), qD(r, t, e)), t.innerAfterBrush(), t.afterBrush && (f && Kt(r, e), t.afterBrush()), e.prevEl = t, t.__dirty = 0, t.__isRendered = !0;
}
function bh(r, t) {
  Kt(r, t), t.prevElClipPaths && r.restore();
}
function qD(r, t, e) {
  var i = t.getDisplayables(), n = t.getTemporalDisplayables();
  r.save();
  var a = {
    prevElClipPaths: null,
    prevEl: null,
    allClipped: !1,
    viewWidth: e.viewWidth,
    viewHeight: e.viewHeight,
    inHover: e.inHover,
    beforeBrushParam: {}
  }, o, s;
  for (o = t.getCursor(), s = i.length; o < s; o++) {
    var u = i[o];
    u.beforeBrush && u.beforeBrush(e.beforeBrushParam), u.innerBeforeBrush(), wh(r, u, a), u.innerAfterBrush(), u.afterBrush && u.afterBrush(), a.prevEl = u;
  }
  bh(r, a);
  for (var l = 0, f = n.length; l < f; l++) {
    var u = n[l];
    u.beforeBrush && u.beforeBrush(e.beforeBrushParam), u.innerBeforeBrush(), wh(r, u, a), u.innerAfterBrush(), u.afterBrush && u.afterBrush(), a.prevEl = u;
  }
  bh(r, a), t.clearTemporalDisplayables(), t.notClear = !0, r.restore();
}
var Kl = new CD(), ng = new xn(100), ag = ["symbol", "symbolSize", "symbolKeepAspect", "color", "backgroundColor", "dashArrayX", "dashArrayY", "maxTileWidth", "maxTileHeight"];
function og(r, t) {
  if (r === "none")
    return null;
  var e = t.getDevicePixelRatio(), i = t.getZr(), n = i.painter.type === "svg";
  r.dirty && Kl.delete(r);
  var a = Kl.get(r);
  if (a)
    return a;
  var o = pt(r, {
    symbol: "rect",
    symbolSize: 1,
    symbolKeepAspect: !0,
    color: "rgba(0, 0, 0, 0.2)",
    backgroundColor: null,
    dashArrayX: 5,
    dashArrayY: 5,
    rotation: 0,
    maxTileWidth: 512,
    maxTileHeight: 512
  });
  o.backgroundColor === "none" && (o.backgroundColor = null);
  var s = {
    repeat: "repeat"
  };
  return u(s), s.rotation = o.rotation, s.scaleX = s.scaleY = n ? 1 : 1 / e, Kl.set(r, s), r.dirty = !1, s;
  function u(l) {
    for (var f = [e], h = !0, v = 0; v < ag.length; ++v) {
      var c = o[ag[v]];
      if (c != null && !N(c) && !F(c) && !wt(c) && typeof c != "boolean") {
        h = !1;
        break;
      }
      f.push(c);
    }
    var d;
    if (h) {
      d = f.join(",") + (n ? "-svg" : "");
      var p = ng.get(d);
      p && (n ? l.svgElement = p : l.image = p);
    }
    var g = Q_(o.dashArrayX), m = KD(o.dashArrayY), y = K_(o.symbol), _ = QD(g), S = J_(m), x = !n && we.createCanvas(), w = n && {
      tag: "g",
      attrs: {},
      key: "dcl",
      children: []
    }, T = A(), C;
    x && (x.width = T.width * e, x.height = T.height * e, C = x.getContext("2d")), D(), h && ng.put(d, x || w), l.image = x, l.svgElement = w, l.svgWidth = T.width, l.svgHeight = T.height;
    function A() {
      for (var M = 1, L = 0, I = _.length; L < I; ++L)
        M = dd(M, _[L]);
      for (var P = 1, L = 0, I = y.length; L < I; ++L)
        P = dd(P, y[L].length);
      M *= P;
      var R = S * _.length * y.length;
      return {
        width: Math.max(1, Math.min(M, o.maxTileWidth)),
        height: Math.max(1, Math.min(R, o.maxTileHeight))
      };
    }
    function D() {
      C && (C.clearRect(0, 0, x.width, x.height), o.backgroundColor && (C.fillStyle = o.backgroundColor, C.fillRect(0, 0, x.width, x.height)));
      for (var M = 0, L = 0; L < m.length; ++L)
        M += m[L];
      if (M <= 0)
        return;
      for (var I = -S, P = 0, R = 0, E = 0; I < T.height; ) {
        if (P % 2 === 0) {
          for (var z = R / 2 % y.length, k = 0, X = 0, H = 0; k < T.width * 2; ) {
            for (var G = 0, L = 0; L < g[E].length; ++L)
              G += g[E][L];
            if (G <= 0)
              break;
            if (X % 2 === 0) {
              var Z = (1 - o.symbolSize) * 0.5, j = k + g[E][X] * Z, K = I + m[P] * Z, nt = g[E][X] * o.symbolSize, ht = m[P] * o.symbolSize, Yt = H / 2 % y[z].length;
              jt(j, K, nt, ht, y[z][Yt]);
            }
            k += g[E][X], ++H, ++X, X === g[E].length && (X = 0);
          }
          ++E, E === g.length && (E = 0);
        }
        I += m[P], ++R, ++P, P === m.length && (P = 0);
      }
      function jt(Rt, At, tt, at, Ce) {
        var It = n ? 1 : e, zn = Ri(Ce, Rt * It, At * It, tt * It, at * It, o.color, o.symbolKeepAspect);
        if (n) {
          var Ur = i.painter.renderOneToVNode(zn);
          Ur && w.children.push(Ur);
        } else
          $D(C, zn);
      }
    }
  }
}
function K_(r) {
  if (!r || r.length === 0)
    return [["rect"]];
  if (F(r))
    return [[r]];
  for (var t = !0, e = 0; e < r.length; ++e)
    if (!F(r[e])) {
      t = !1;
      break;
    }
  if (t)
    return K_([r]);
  for (var i = [], e = 0; e < r.length; ++e)
    F(r[e]) ? i.push([r[e]]) : i.push(r[e]);
  return i;
}
function Q_(r) {
  if (!r || r.length === 0)
    return [[0, 0]];
  if (wt(r)) {
    var t = Math.ceil(r);
    return [[t, t]];
  }
  for (var e = !0, i = 0; i < r.length; ++i)
    if (!wt(r[i])) {
      e = !1;
      break;
    }
  if (e)
    return Q_([r]);
  for (var n = [], i = 0; i < r.length; ++i)
    if (wt(r[i])) {
      var t = Math.ceil(r[i]);
      n.push([t, t]);
    } else {
      var t = Y(r[i], function(s) {
        return Math.ceil(s);
      });
      t.length % 2 === 1 ? n.push(t.concat(t)) : n.push(t);
    }
  return n;
}
function KD(r) {
  if (!r || typeof r == "object" && r.length === 0)
    return [0, 0];
  if (wt(r)) {
    var t = Math.ceil(r);
    return [t, t];
  }
  var e = Y(r, function(i) {
    return Math.ceil(i);
  });
  return r.length % 2 ? e.concat(e) : e;
}
function QD(r) {
  return Y(r, function(t) {
    return J_(t);
  });
}
function J_(r) {
  for (var t = 0, e = 0; e < r.length; ++e)
    t += r[e];
  return r.length % 2 === 1 ? t * 2 : t;
}
var JD = hv(jD);
function jD(r, t) {
  r.eachRawSeries(function(e) {
    if (!r.isSeriesFiltered(e)) {
      var i = e.getData();
      i.hasItemVisual() && i.each(function(o) {
        var s = i.getItemVisual(o, "decal");
        if (s) {
          var u = i.ensureUniqueItemVisual(o, "style");
          u.decal = og(s, t);
        }
      });
      var n = i.getVisual("decal");
      if (n) {
        var a = i.getVisual("style");
        a.decal = og(n, t);
      }
    }
  });
}
var tI = 1, eI = 800, rI = 900, iI = 920, nI = 1e3, aI = 2e3, sg = 5e3, j_ = 1e3, oI = 1100, jv = 2e3, t1 = 3e3, sI = 4e3, zu = 4500, uI = 4600, lI = 5e3, fI = 6e3, e1 = 7e3, hI = {
  PROCESSOR: {
    SERIES_FILTER: eI,
    AXIS_STATISTICS: iI,
    FILTER: nI,
    STATISTIC: sg,
    STATISTICS: sg
  },
  VISUAL: {
    LAYOUT: j_,
    PROGRESSIVE_LAYOUT: oI,
    GLOBAL: jv,
    CHART: t1,
    POST_CHART_LAYOUT: uI,
    COMPONENT: sI,
    BRUSH: lI,
    CHART_ITEM: zu,
    ARIA: fI,
    DECAL: e1
  }
}, Dt = "__flagInMainProcess", Zo = "__mainProcessVersion", Et = "__pendingUpdate", Ql = "__needsUpdateStatus", ug = /^[a-zA-Z0-9_]+$/, Jl = "__connectUpdateStatus", lg = 0, vI = 1, cI = 2;
function r1(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    if (this.isDisposed()) {
      this.id;
      return;
    }
    return n1(this, r, t);
  };
}
function i1(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    return n1(this, r, t);
  };
}
function n1(r, t, e) {
  return e[0] = e[0] && e[0].toLowerCase(), ar.prototype[t].apply(r, e);
}
var a1 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(ar)
), o1 = a1.prototype;
o1.on = i1("on");
o1.off = i1("off");
var vi, jl, $o, lr, qo, tf, ef, qi, Ki, fg, hg, rf, vg, Ko, cg, s1, he, dg, Qi, u1 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e, i, n) {
      var a = r.call(this, new pD()) || this;
      a._chartsViews = [], a._chartsMap = {}, a._componentsViews = [], a._componentsMap = {}, a._pendingActions = [], n = n || {}, a.__v_skip = !0, a._dom = e;
      var o = "canvas", s = "auto", u = !1;
      a[Zo] = 1, n.ssr && $w(function(v) {
        var c = xt(v), d = c.dataIndex;
        if (d != null) {
          var p = Q();
          return p.set("series_index", c.seriesIndex), p.set("data_index", d), c.ssrType && p.set("ssr_type", c.ssrType), p;
        }
      });
      var l = a._zr = fd(e, {
        renderer: n.renderer || o,
        devicePixelRatio: n.devicePixelRatio,
        width: n.width,
        height: n.height,
        ssr: n.ssr,
        useDirtyRect: W(n.useDirtyRect, u),
        useCoarsePointer: W(n.useCoarsePointer, s),
        pointerSize: n.pointerSize
      });
      a._ssr = n.ssr, a._throttledZrFlush = Qv(q(l.flush, l), 17), a._updateTheme(i), a._locale = sC(n.locale || q0), a._coordSysMgr = new ku();
      var f = a._api = cg(a);
      function h(v, c) {
        return v.__prio - c.__prio;
      }
      return ls(eu, h), ls(Ch, h), a._scheduler = new z_(a, f, Ch, eu), a._messageCenter = new a1(), a._initEvents(), a.resize = q(a.resize, a), l.animation.on("frame", a._onframe, a), fg(l, a), hg(l, a), If(a), a;
    }
    return t.prototype._onframe = function() {
      if (!this._disposed) {
        var e = this._scheduler, i = this._model, n = this._api;
        if (dg(this), this[Et]) {
          var a = this[Et].silent;
          this[Dt] = !0, Qi(this);
          try {
            vi(this), lr.update.call(this, null, this[Et].updateParams);
          } catch (u) {
            throw this[Dt] = !1, this[Et] = null, u;
          }
          this._zr.flush(), this[Dt] = !1, this[Et] = null, qi.call(this, a), Ki.call(this, a);
        } else if (e.unfinished) {
          var o = tI;
          do {
            e.unfinished = !1;
            var s = we.getTime();
            e.performSeriesTasks(i), e.performDataProcessorTasks(i), tf(this, i), e.performVisualTasks(i), Ko(this, this._model, n, "remain", {}), o -= we.getTime() - s;
          } while (o > 0 && e.unfinished);
          e.unfinished || this._zr.flush();
        }
      }
    }, t.prototype.getDom = function() {
      return this._dom;
    }, t.prototype.getId = function() {
      return this.id;
    }, t.prototype.getZr = function() {
      return this._zr;
    }, t.prototype.isSSR = function() {
      return this._ssr;
    }, t.prototype.setOption = function(e, i, n) {
      if (!this[Dt]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var a, o, s;
        if ($(i) && (n = i.lazyUpdate, a = i.silent, o = i.replaceMerge, s = i.transition, i = i.notMerge), this[Dt] = !0, Qi(this), !this._model || i) {
          var u = new qC(this._api), l = this._theme, f = this._model = new Zv();
          f.scheduler = this._scheduler, f.ssr = this._ssr, f.init(null, null, null, l, this._locale, u);
        }
        this._model.setOption(e, {
          replaceMerge: o
        }, Ah);
        var h = {
          seriesTransition: s,
          optionChanged: !0
        };
        if (n)
          this[Et] = {
            silent: a,
            updateParams: h
          }, this[Dt] = !1, this.getZr().wakeUp();
        else {
          try {
            vi(this), lr.update.call(this, null, h);
          } catch (v) {
            throw this[Et] = null, this[Dt] = !1, v;
          }
          this._ssr || this._zr.flush(), this[Et] = null, this[Dt] = !1, qi.call(this, a), Ki.call(this, a);
        }
      }
    }, t.prototype.setTheme = function(e, i) {
      if (!this[Dt]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var n = this._model;
        if (n) {
          var a = i && i.silent, o = null;
          this[Et] && (a == null && (a = this[Et].silent), o = this[Et].updateParams, this[Et] = null), this[Dt] = !0, Qi(this);
          try {
            this._updateTheme(e), n.setTheme(this._theme), vi(this), lr.update.call(this, {
              type: "setTheme"
            }, o);
          } catch (s) {
            throw this[Dt] = !1, s;
          }
          this[Dt] = !1, qi.call(this, a), Ki.call(this, a);
        }
      }
    }, t.prototype._updateTheme = function(e) {
      F(e) && (e = l1[e]), e && (e = J(e), e && g_(e, !0), this._theme = e);
    }, t.prototype.getModel = function() {
      return this._model;
    }, t.prototype.getOption = function() {
      return this._model && this._model.getOption();
    }, t.prototype.getWidth = function() {
      return this._zr.getWidth();
    }, t.prototype.getHeight = function() {
      return this._zr.getHeight();
    }, t.prototype.getDevicePixelRatio = function() {
      return this._zr.painter.dpr || rt.hasGlobalWindow && window.devicePixelRatio || 1;
    }, t.prototype.getRenderedCanvas = function(e) {
      return this.renderToCanvas(e);
    }, t.prototype.renderToCanvas = function(e) {
      e = e || {};
      var i = this._zr.painter;
      return i.getRenderedCanvas({
        backgroundColor: e.backgroundColor || this._model.get("backgroundColor"),
        pixelRatio: e.pixelRatio || this.getDevicePixelRatio()
      });
    }, t.prototype.renderToSVGString = function(e) {
      e = e || {};
      var i = this._zr.painter;
      return i.renderToString({
        useViewBox: e.useViewBox
      });
    }, t.prototype.getSvgDataURL = function() {
      var e = this._zr, i = e.storage.getDisplayList();
      return b(i, function(n) {
        n.stopAnimation(null, !0);
      }), e.painter.toDataURL();
    }, t.prototype.getDataURL = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      e = e || {};
      var i = e.excludeComponents, n = this._model, a = [], o = this;
      b(i, function(u) {
        n.eachComponent({
          mainType: u
        }, function(l) {
          var f = o._componentsMap[l.__viewId];
          f.group.ignore || (a.push(f), f.group.ignore = !0);
        });
      });
      var s = this._zr.painter.getType() === "svg" ? this.getSvgDataURL() : this.renderToCanvas(e).toDataURL("image/" + (e && e.type || "png"));
      return b(a, function(u) {
        u.group.ignore = !1;
      }), s;
    }, t.prototype.getConnectedDataURL = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var i = e.type === "svg", n = this.group, a = Math.min, o = Math.max, s = 1 / 0;
      if (pg[n]) {
        var u = s, l = s, f = -s, h = -s, v = [], c = e && e.pixelRatio || this.getDevicePixelRatio();
        b(Ia, function(_, S) {
          if (_.group === n) {
            var x = i ? _.getZr().painter.getSvgDom().innerHTML : _.renderToCanvas(J(e)), w = _.getDom().getBoundingClientRect();
            u = a(w.left, u), l = a(w.top, l), f = o(w.right, f), h = o(w.bottom, h), v.push({
              dom: x,
              left: w.left,
              top: w.top
            });
          }
        }), u *= c, l *= c, f *= c, h *= c;
        var d = f - u, p = h - l, g = we.createCanvas(), m = fd(g, {
          renderer: i ? "svg" : "canvas"
        });
        if (m.resize({
          width: d,
          height: p
        }), i) {
          var y = "";
          return b(v, function(_) {
            var S = _.left - u, x = _.top - l;
            y += '<g transform="translate(' + S + "," + x + ')">' + _.dom + "</g>";
          }), m.painter.getSvgRoot().innerHTML = y, e.connectedBackgroundColor && m.painter.setBackgroundColor(e.connectedBackgroundColor), m.refreshImmediately(), m.painter.toDataURL();
        } else
          return e.connectedBackgroundColor && m.add(new _t({
            shape: {
              x: 0,
              y: 0,
              width: d,
              height: p
            },
            style: {
              fill: e.connectedBackgroundColor
            }
          })), b(v, function(_) {
            var S = new Be({
              style: {
                x: _.left * c - u,
                y: _.top * c - l,
                image: _.dom
              }
            });
            m.add(S);
          }), m.refreshImmediately(), g.toDataURL("image/" + (e && e.type || "png"));
      } else
        return this.getDataURL(e);
    }, t.prototype.convertToPixel = function(e, i, n) {
      return qo(this, "convertToPixel", e, i, n);
    }, t.prototype.convertToLayout = function(e, i, n) {
      return qo(this, "convertToLayout", e, i, n);
    }, t.prototype.convertFromPixel = function(e, i, n) {
      return qo(this, "convertFromPixel", e, i, n);
    }, t.prototype.containPixel = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      var n = this._model, a, o = wl(n, e);
      return b(o, function(s, u) {
        u.indexOf("Models") >= 0 && b(s, function(l) {
          var f = l.coordinateSystem;
          if (f && f.containPoint)
            a = a || !!f.containPoint(i);
          else if (u === "seriesModels") {
            var h = this._chartsMap[l.__viewId];
            h && h.containPoint && (a = a || h.containPoint(i, l));
          }
        }, this);
      }, this), !!a;
    }, t.prototype.getVisual = function(e, i) {
      var n = this._model, a = wl(n, e, {
        defaultMainType: "series"
      }), o = a.seriesModel, s = o.getData(), u = a.hasOwnProperty("dataIndexInside") ? a.dataIndexInside : a.hasOwnProperty("dataIndex") ? s.indexOfRawIndex(a.dataIndex) : null;
      return u != null ? W_(s, u, i) : Y_(s, i);
    }, t.prototype.getViewOfComponentModel = function(e) {
      return this._componentsMap[e.__viewId];
    }, t.prototype.getViewOfSeriesModel = function(e) {
      return this._chartsMap[e.__viewId];
    }, t.prototype._initEvents = function() {
      var e = this;
      b(dI, function(n) {
        var a = function(o) {
          var s = e.getModel(), u = o.target, l, f = n === "globalout";
          if (f ? l = {} : u && hn(u, function(p) {
            var g = xt(p);
            if (g && g.dataIndex != null) {
              var m = g.dataModel || s.getSeriesByIndex(g.seriesIndex);
              return l = m && m.getDataParams(g.dataIndex, g.dataType, u) || {}, !0;
            } else if (g.eventData)
              return l = O({}, g.eventData), !0;
          }, !0), l) {
            var h = l.componentType, v = l.componentIndex;
            (h === "markLine" || h === "markPoint" || h === "markArea") && (h = "series", v = l.seriesIndex);
            var c = h && v != null && s.getComponent(h, v), d = c && e[c.mainType === "series" ? "_chartsMap" : "_componentsMap"][c.__viewId];
            l.event = o, l.type = n, e._$eventProcessor.eventInfo = {
              targetEl: u,
              packedEvent: l,
              model: c,
              view: d
            }, e.trigger(n, l);
          }
        };
        a.zrEventfulCallAtLast = !0, e._zr.on(n, a, e);
      });
      var i = this._messageCenter;
      b(Mh, function(n, a) {
        i.on(a, function(o) {
          e.trigger(a, o);
        });
      }), _D(i, this, this._api);
    }, t.prototype.isDisposed = function() {
      return this._disposed;
    }, t.prototype.clear = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this.setOption({
        series: []
      }, !0);
    }, t.prototype.dispose = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this._disposed = !0;
      var e = this.getDom();
      e && $y(this.getDom(), ec, "");
      var i = this, n = i._api, a = i._model;
      b(i._componentsViews, function(o) {
        o.dispose(a, n);
      }), b(i._chartsViews, function(o) {
        o.dispose(a, n);
      }), i._zr.dispose(), i._dom = i._model = i._chartsMap = i._componentsMap = i._chartsViews = i._componentsViews = i._scheduler = i._api = i._zr = i._throttledZrFlush = i._theme = i._coordSysMgr = i._messageCenter = null, delete Ia[i.id];
    }, t.prototype.resize = function(e) {
      if (!this[Dt]) {
        if (this._disposed) {
          this.id;
          return;
        }
        this._zr.resize(e);
        var i = this._model;
        if (this._loadingFX && this._loadingFX.resize(), !!i) {
          var n = i.resetOption("media"), a = e && e.silent;
          this[Et] && (a == null && (a = this[Et].silent), n = !0, this[Et] = null), this[Dt] = !0, Qi(this);
          try {
            n && vi(this), lr.update.call(this, {
              type: "resize",
              animation: O({
                // Disable animation
                duration: 0
              }, e && e.animation)
            });
          } catch (o) {
            throw this[Dt] = !1, o;
          }
          this[Dt] = !1, qi.call(this, a), Ki.call(this, a);
        }
      }
    }, t.prototype.showLoading = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if ($(e) && (i = e, e = ""), e = e || "default", this.hideLoading(), !!Dh[e]) {
        var n = Dh[e](this._api, i), a = this._zr;
        this._loadingFX = n, a.add(n);
      }
    }, t.prototype.hideLoading = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null;
    }, t.prototype.makeActionFromEvent = function(e) {
      var i = O({}, e);
      return i.type = Th[e.type], i;
    }, t.prototype.dispatchAction = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if ($(i) || (i = {
        silent: !!i
      }), !!tu[e.type] && this._model) {
        if (this[Dt]) {
          this._pendingActions.push(e);
          return;
        }
        var n = i.silent;
        ef.call(this, e, n);
        var a = i.flush;
        a ? this._zr.flush() : a !== !1 && rt.browser.weChat && this._throttledZrFlush(), qi.call(this, n), Ki.call(this, n);
      }
    }, t.prototype.updateLabelLayout = function() {
      ce.trigger("series:layoutlabels", this._model, this._api, {
        // Not adding series labels.
        // TODO
        updatedSeries: []
      });
    }, t.prototype.appendData = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var i = e.seriesIndex, n = this.getModel(), a = n.getSeriesByIndex(i);
      a.appendData(e), this._scheduler.unfinished = !0, this.getZr().wakeUp();
    }, t.internalField = (function() {
      vi = function(h) {
        wD(h._model);
        var v = h._scheduler;
        v.restorePipelines(h._zr, h._model), v.prepareStageTasks(), jl(h, !0), jl(h, !1), v.plan();
      }, jl = function(h, v) {
        for (var c = h._model, d = h._scheduler, p = v ? h._componentsViews : h._chartsViews, g = v ? h._componentsMap : h._chartsMap, m = h._zr, y = h._api, _ = 0; _ < p.length; _++)
          p[_].__alive = !1;
        v ? c.eachComponent(function(w, T) {
          w !== "series" && S(T);
        }) : c.eachSeries(S);
        function S(w) {
          var T = w.__requireNewView;
          w.__requireNewView = !1;
          var C = "_ec_" + w.id + "_" + w.type, A = !T && g[C];
          if (!A) {
            var D = Ke(w.type), M = v ? Oe.getClass(D.main, D.sub) : (
              // FIXME:TS
              // (ChartView as ChartViewConstructor).getClass('series', classType.sub)
              // For backward compat, still support a chart type declared as only subType
              // like "liquidfill", but recommend "series.liquidfill"
              // But need a base class to make a type series.
              cr.getClass(D.sub)
            );
            A = new M(), A.init(c, y), g[C] = A, p.push(A), m.add(A.group);
          }
          w.__viewId = A.__id = C, A.__alive = !0, A.__model = w, A.group.__ecComponentInfo = {
            mainType: w.mainType,
            index: w.componentIndex
          }, !v && d.prepareView(A, w, c, y);
        }
        for (var _ = 0; _ < p.length; ) {
          var x = p[_];
          x.__alive ? _++ : (!v && x.renderTask.dispose(), m.remove(x.group), x.dispose(c, y), p.splice(_, 1), g[x.__id] === x && delete g[x.__id], x.__id = x.group.__ecComponentInfo = null);
        }
      }, $o = function(h, v, c, d, p) {
        var g = h._model;
        if (g.setUpdatePayload(c), !d) {
          b([].concat(h._componentsViews).concat(h._chartsViews), S);
          return;
        }
        var m = Sb(c, d, p), y = c.excludeSeriesId, _;
        y != null && (_ = Q(), b(zt(y), function(x) {
          var w = Re(x, null);
          w != null && _.set(w, !0);
        })), g && g.eachComponent(m, function(x) {
          var w = _ && _.get(x.id) != null;
          if (!w)
            if (Wd(c))
              if (x instanceof rr)
                c.type === Di && !c.notBlur && !x.get(["emphasis", "disabled"]) && zT(x, c, h._api);
              else {
                var T = Sv(x.mainType, x.componentIndex, c.name, h._api), C = T.focusSelf, A = T.dispatchers;
                c.type === Di && C && !c.notBlur && sh(x.mainType, x.componentIndex, h._api), A && b(A, function(D) {
                  c.type === Di ? nh(D) : ah(D);
                });
              }
            else lh(c) && x instanceof rr && (GT(x, c, h._api), Gd(x), he(h));
        }, h), g && g.eachComponent(m, function(x) {
          var w = _ && _.get(x.id) != null;
          w || S(h[d === "series" ? "_chartsMap" : "_componentsMap"][x.__viewId]);
        }, h);
        function S(x) {
          x && x.__alive && x[v] && x[v](x.__model, g, h._api, c);
        }
      }, lr = {
        prepareAndUpdate: function(h) {
          vi(this), lr.update.call(this, h, h && {
            // Needs to mark option changed if newOption is given.
            // It's from MagicType.
            // TODO If use a separate flag optionChanged in payload?
            optionChanged: h.newOption != null
          });
        },
        update: function(h, v) {
          var c = this._model, d = this._api, p = this._zr, g = this._coordSysMgr, m = this._scheduler;
          if (c) {
            bD(c), c.setUpdatePayload(h), m.restoreData(c, h), m.performSeriesTasks(c), g.create(c, d), ce.trigger("coordsys:aftercreate", c, d), m.performDataProcessorTasks(c, h), tf(this, c), g.update(c, d), i(c), m.performVisualTasks(c, h);
            var y = c.get("backgroundColor") || "transparent";
            p.setBackgroundColor(y);
            var _ = c.get("darkMode");
            _ != null && _ !== "auto" && p.setDarkMode(_), rf(this, c, d, h, v), ce.trigger("afterupdate", c, d);
          }
        },
        /**
         * PENDING: See INCONSISTENCY_OF_BRUSH_SELECTED_EVENT_IN_UPDATE_TRANSFORM
         */
        updateTransform: function(h) {
          var v = this, c = v._model, d = v._api;
          if (c) {
            c.setUpdatePayload(h);
            var p = [];
            c.eachComponent(function(m, y) {
              if (m !== f0) {
                var _ = v.getViewOfComponentModel(y);
                if (_ && _.__alive)
                  if (_.updateTransform) {
                    var S = _.updateTransform(y, c, d, h);
                    S && S.update && p.push(_);
                  } else
                    p.push(_);
              }
            });
            var g = Q();
            c.eachSeries(function(m) {
              var y = v._chartsMap[m.__viewId], _ = m.pipelineContext;
              if (y.updateTransform && !_.progressiveRender) {
                var S = y.updateTransform(m, c, d, h);
                S && S.update && g.set(m.uid, 1);
              } else
                g.set(m.uid, 1);
            }), v._scheduler.performVisualTasks(c, h, {
              setDirty: !0,
              dirtyMap: g
            }), Ko(v, c, d, h, {}, g), ce.trigger("afterupdate", c, d);
          }
        },
        updateView: function(h) {
          var v = this._model;
          v && (v.setUpdatePayload(h), cr.markUpdateMethod(h, "updateView"), i(v), this._scheduler.performVisualTasks(v, h, {
            setDirty: !0
          }), rf(this, v, this._api, h, {}), ce.trigger("afterupdate", v, this._api));
        },
        updateVisual: function(h) {
          var v = this, c = this._model;
          c && (c.setUpdatePayload(h), c.eachSeries(function(d) {
            d.getData().clearAllVisual();
          }), cr.markUpdateMethod(h, "updateVisual"), i(c), this._scheduler.performVisualTasks(c, h, {
            visualType: "visual",
            setDirty: !0
          }), c.eachComponent(function(d, p) {
            if (d !== "series") {
              var g = v.getViewOfComponentModel(p);
              g && g.__alive && g.updateVisual(p, c, v._api, h);
            }
          }), c.eachSeries(function(d) {
            var p = v._chartsMap[d.__viewId];
            p.updateVisual(d, c, v._api, h);
          }), ce.trigger("afterupdate", c, this._api));
        },
        /**
         * @deprecated
         */
        updateLayout: function(h) {
          lr.update.call(this, h);
        }
      };
      function e(h, v, c, d, p) {
        if (h._disposed) {
          h.id;
          return;
        }
        for (var g = h._model, m = h._coordSysMgr.getCoordinateSystems(), y, _ = wl(g, c), S = 0; S < m.length; S++) {
          var x = m[S];
          if (x[v] && (y = x[v](g, _, d, p)) != null)
            return y;
        }
      }
      qo = e, tf = function(h, v) {
        var c = h._chartsMap, d = h._scheduler;
        v.eachSeries(function(p) {
          d.updateStreamModes(p, c[p.__viewId]);
        });
      }, ef = function(h, v) {
        var c = this, d = this.getModel(), p = h.type, g = h.escapeConnect, m = tu[p], y = (m.update || "update").split(":"), _ = y.pop(), S = y[0] != null && Ke(y[0]);
        this[Dt] = !0, Qi(this);
        var x = [h], w = !1;
        h.batch && (w = !0, x = Y(h.batch, function(E) {
          return E = pt(O({}, E), h), E.batch = null, E;
        }));
        var T = [], C, A = [], D = m.nonRefinedEventType, M = lh(h), L = Wd(h);
        if (L && b0(this._api), b(x, function(E) {
          var z = m.action(E, d, c._api);
          if (m.refineEvent ? A.push(z) : C = z, C = C || O({}, E), C.type = D, T.push(C), L) {
            var k = uv(h), X = k.queryOptionMap, H = k.mainTypeSpecified, G = H ? X.keys()[0] : "series";
            $o(c, _, E, G), he(c);
          } else M ? ($o(c, _, E, "series"), he(c)) : S && $o(c, _, E, S.main, S.sub);
        }), _ !== "none" && !L && !M && !S)
          try {
            this[Et] ? (vi(this), lr.update.call(this, h), this[Et] = null) : lr[_].call(this, h);
          } catch (E) {
            throw this[Dt] = !1, E;
          }
        if (w ? C = {
          type: D,
          escapeConnect: g,
          batch: T
        } : C = T[0], this[Dt] = !1, !v) {
          var I = void 0;
          if (m.refineEvent) {
            var P = m.refineEvent(A, h, d, this._api).eventContent;
            Te($(P)), I = pt({
              type: m.refinedEventType
            }, P), I.fromAction = h.type, I.fromActionPayload = h, I.escapeConnect = !0;
          }
          var R = this._messageCenter;
          R.trigger(C.type, C), I && R.trigger(I.type, I);
        }
      }, qi = function(h) {
        for (var v = this._pendingActions; v.length; ) {
          var c = v.shift();
          ef.call(this, c, h);
        }
      }, Ki = function(h) {
        !h && this.trigger("updated");
      }, fg = function(h, v) {
        h.on("rendered", function(c) {
          v.trigger("rendered", c), // Although zr is dirty if initial animation is not finished
          // and this checking is called on frame, we also check
          // animation finished for robustness.
          h.animation.isFinished() && !v[Et] && !v._scheduler.unfinished && !v._pendingActions.length ? v.trigger("finished") : h.refresh();
        });
      }, hg = function(h, v) {
        h.on("mouseover", function(c) {
          var d = c.target, p = hn(d, uh);
          p && (FT(p, c, v._api), he(v));
        }).on("mouseout", function(c) {
          var d = c.target, p = hn(d, uh);
          p && (HT(p, c, v._api), he(v));
        }).on("click", function(c) {
          var d = c.target, p = hn(d, function(y) {
            return xt(y).dataIndex != null;
          }, !0);
          if (p) {
            var g = p.selected ? "unselect" : "select", m = xt(p);
            v._api.dispatchAction({
              type: g,
              dataType: m.dataType,
              dataIndexInside: m.dataIndex,
              seriesIndex: m.seriesIndex,
              isFromClick: !0
            });
          }
        });
      };
      function i(h) {
        h.clearColorPalette(), h.eachSeries(function(v) {
          v.clearColorPalette();
        });
      }
      function n(h) {
        var v = [], c = [], d = !1;
        if (h.eachComponent(function(y, _) {
          var S = _.get("zlevel") || 0, x = _.get("z") || 0, w = _.getZLevelKey();
          d = d || !!w, (y === "series" ? c : v).push({
            zlevel: S,
            z: x,
            idx: _.componentIndex,
            type: y,
            key: w
          });
        }), d) {
          var p = v.concat(c), g, m;
          ls(p, function(y, _) {
            return y.zlevel === _.zlevel ? y.z - _.z : y.zlevel - _.zlevel;
          }), b(p, function(y) {
            var _ = h.getComponent(y.type, y.idx), S = y.zlevel, x = y.key;
            g != null && (S = Math.max(g, S)), x ? (S === g && x !== m && S++, m = x) : m && (S === g && S++, m = ""), g = S, _.setZLevel(S);
          });
        }
      }
      rf = function(h, v, c, d, p) {
        n(v), vg(h, v, c, d, p), b(h._chartsViews, function(g) {
          g.__alive = !1;
        }), Ko(h, v, c, d, p), b(h._chartsViews, function(g) {
          g.__alive || g.remove(v, c);
        });
      }, vg = function(h, v, c, d, p, g) {
        b(g || h._componentsViews, function(m) {
          var y = m.__model;
          l(y, m), m.render(y, v, c, d), u(y, m), f(y, m);
        });
      }, Ko = function(h, v, c, d, p, g) {
        var m = h._scheduler;
        p = O(p || {}, {
          updatedSeries: v.getSeries()
        }), ce.trigger("series:beforeupdate", v, c, p);
        var y = !1;
        v.eachSeries(function(_) {
          var S = h._chartsMap[_.__viewId];
          S.__alive = !0;
          var x = S.renderTask;
          m.updatePayload(x, d), l(_, S), g && g.get(_.uid) && x.dirty(), x.perform(m.getPerformArgs(x)) && (y = !0), S.group.silent = !!_.get("silent"), s(_, S), Gd(_);
        }), m.unfinished = y || m.unfinished, ce.trigger("series:layoutlabels", v, c, p), ce.trigger("series:transition", v, c, p), v.eachSeries(function(_) {
          var S = h._chartsMap[_.__viewId];
          u(_, S), f(_, S);
        }), o(h, v), ce.trigger("series:afterupdate", v, c, p);
      }, he = function(h) {
        h[Ql] = !0, h.getZr().wakeUp();
      }, Qi = function(h) {
        h[Zo] = (h[Zo] + 1) % 1e6;
      }, dg = function(h) {
        h[Ql] && (h.getZr().storage.traverse(function(v) {
          Ta(v) || a(v);
        }), h[Ql] = !1);
      };
      function a(h) {
        for (var v = [], c = h.currentStates, d = 0; d < c.length; d++) {
          var p = c[d];
          p === "emphasis" || p === "blur" || p === "select" || v.push(p);
        }
        h.selected && h.states.select && v.push("select"), h.hoverState === mv && h.states.emphasis ? v.push("emphasis") : h.hoverState === gv && h.states.blur && v.push("blur"), h.useStates(v);
      }
      function o(h, v) {
        var c = h._zr;
        if (c.painter.type === "canvas") {
          var d = c.storage, p = 0;
          d.traverse(function(m) {
            m.isGroup || p++;
          });
          var g = p > W(v.get("hoverLayerThreshold"), f_.hoverLayerThreshold) && !rt.node && !rt.worker;
          (h._usingTHL || g) && (v.eachSeries(function(m) {
            if (!m.preventUsingHoverLayer) {
              var y = h._chartsMap[m.__viewId];
              y.__alive && y.eachRendered(function(_) {
                var S = _.states.emphasis;
                S && S.hoverLayer !== Cv && (S.hoverLayer = g ? N0 : B0);
              });
            }
          }), h._usingTHL = g);
        }
      }
      function s(h, v) {
        var c = h.get("blendMode") || null;
        v.eachRendered(function(d) {
          d.isGroup || (d.style.blend = c);
        });
      }
      function u(h, v) {
        if (!h.preventAutoZ) {
          var c = Ua(h);
          v.eachRendered(function(d) {
            return W0(d, c.z, c.zlevel), !0;
          });
        }
      }
      function l(h, v) {
        v.eachRendered(function(c) {
          if (!Ta(c)) {
            var d = c.getTextContent(), p = c.getTextGuideLine();
            c.stateTransition && (c.stateTransition = null), d && d.stateTransition && (d.stateTransition = null), p && p.stateTransition && (p.stateTransition = null), c.hasState() ? (c.prevStates = c.currentStates, c.clearStates()) : c.prevStates && (c.prevStates = null);
          }
        });
      }
      function f(h, v) {
        var c = h.getModel("stateAnimation"), d = h.isAnimationEnabled(), p = c.get("duration"), g = p > 0 ? {
          duration: p,
          delay: c.get("delay"),
          easing: c.get("easing")
          // additive: stateAnimationModel.get('additive')
        } : null;
        v.eachRendered(function(m) {
          if (m.states && m.states.emphasis) {
            if (Ta(m))
              return;
            if (m instanceof mt && qT(m), m.__dirty) {
              var y = m.prevStates;
              y && m.useStates(y);
            }
            if (d) {
              m.stateTransition = g;
              var _ = m.getTextContent(), S = m.getTextGuideLine();
              _ && (_.stateTransition = g), S && (S.stateTransition = g);
            }
            m.__dirty && a(m);
          }
        });
      }
      cg = function(h) {
        return new /** @class */
        ((function(v) {
          V(c, v);
          function c() {
            return v !== null && v.apply(this, arguments) || this;
          }
          return c.prototype.getCoordinateSystems = function() {
            return h._coordSysMgr.getCoordinateSystems();
          }, c.prototype.getComponentByElement = function(d) {
            for (; d; ) {
              var p = d.__ecComponentInfo;
              if (p != null)
                return h._model.getComponent(p.mainType, p.index);
              d = d.parent;
            }
          }, c.prototype.enterEmphasis = function(d, p) {
            nh(d, p), he(h);
          }, c.prototype.leaveEmphasis = function(d, p) {
            ah(d, p), he(h);
          }, c.prototype.enterBlur = function(d) {
            VT(d), he(h);
          }, c.prototype.leaveBlur = function(d) {
            _0(d), he(h);
          }, c.prototype.enterSelect = function(d) {
            S0(d), he(h);
          }, c.prototype.leaveSelect = function(d) {
            x0(d), he(h);
          }, c.prototype.getModel = function() {
            return h.getModel();
          }, c.prototype.getViewOfComponentModel = function(d) {
            return h.getViewOfComponentModel(d);
          }, c.prototype.getViewOfSeriesModel = function(d) {
            return h.getViewOfSeriesModel(d);
          }, c.prototype.getECUpdateCycleVersion = function() {
            return h[Zo];
          }, c.prototype.usingTHL = function() {
            return h._usingTHL;
          }, c;
        })(c0))(h);
      }, s1 = function(h) {
        function v(c, d) {
          for (var p = 0; p < c.length; p++) {
            var g = c[p];
            g[Jl] = d;
          }
        }
        b(Th, function(c, d) {
          h._messageCenter.on(d, function(p) {
            if (pg[h.group] && h[Jl] !== lg) {
              if (p && p.escapeConnect)
                return;
              var g = h.makeActionFromEvent(p), m = [];
              b(Ia, function(y) {
                y !== h && y.group === h.group && m.push(y);
              }), v(m, lg), b(m, function(y) {
                y[Jl] !== vI && y.dispatchAction(g);
              }), v(m, cI);
            }
          });
        });
      };
    })(), t;
  })(ar)
), tc = u1.prototype;
tc.on = r1("on");
tc.off = r1("off");
tc.one = function(r, t, e) {
  var i = this;
  function n() {
    for (var a = [], o = 0; o < arguments.length; o++)
      a[o] = arguments[o];
    t && t.apply && t.apply(this, a), i.off(r, n);
  }
  this.on.call(this, r, n, e);
};
var dI = ["click", "dblclick", "mouseover", "mouseout", "mousemove", "mousedown", "mouseup", "globalout", "contextmenu"];
var tu = {}, Th = {}, Mh = {}, Ch = [], Ah = [], eu = [], l1 = {}, Dh = {}, Ia = {}, pg = {}, pI = +/* @__PURE__ */ new Date() - 0, ec = "_echarts_instance_";
function gI(r, t, e) {
  var i = !(e && e.ssr);
  if (i) {
    var n = mI(r);
    if (n)
      return n;
  }
  var a = new u1(r, t, e);
  return a.id = "ec_" + pI++, Ia[a.id] = a, i && $y(r, ec, a.id), s1(a), ce.trigger("afterinit", a), a;
}
function mI(r) {
  return Ia[xb(r, ec)];
}
function f1(r, t) {
  l1[r] = t;
}
function h1(r) {
  st(Ah, r) < 0 && Ah.push(r);
}
function v1(r, t) {
  ic(Ch, r, t, aI);
}
function yI(r) {
  rc("afterinit", r);
}
function _I(r) {
  rc("afterupdate", r);
}
function rc(r, t) {
  ce.on(r, t);
}
function Bi(r, t, e) {
  var i, n, a, o, s;
  et(t) && (e = t, t = ""), $(r) ? (i = r.type, n = r.event, o = r.update, s = r.publishNonRefinedEvent, e || (e = r.action), a = r.refineEvent) : (i = r, n = t);
  function u(f) {
    return f.toLowerCase();
  }
  n = u(n || i);
  var l = a ? u(i) : n;
  tu[i] || (Te(ug.test(i) && ug.test(n)), a && Te(n !== i), tu[i] = {
    actionType: i,
    refinedEventType: n,
    nonRefinedEventType: l,
    update: o,
    action: e,
    refineEvent: a
  }, Mh[n] = 1, a && s && (Mh[l] = 1), Th[l] = i);
}
function SI(r, t) {
  ku.register(r, t);
}
function xI(r, t) {
  ic(eu, r, t, j_, "layout");
}
function Ni(r, t) {
  ic(eu, r, t, t1, "visual");
}
var gg = [];
function ic(r, t, e, i, n, a) {
  if ((et(t) || $(t)) && (e = t, t = i), !(st(gg, e) >= 0)) {
    gg.push(e);
    var o = z_.wrapStageHandler(e, n);
    o.__prio = t, o.__raw = e, r.push(o);
  }
}
function c1(r, t) {
  Dh[r] = t;
}
function wI(r, t, e) {
  var i = xD("registerMap");
  i && i(r, t, e);
}
var bI = CA;
Ni(jv, rD);
Ni(zu, iD);
Ni(zu, nD);
Ni(jv, gD);
Ni(zu, mD);
Ni(e1, JD);
h1(g_);
v1(rI, sA);
c1("default", aD);
Bi({
  type: Di,
  event: Di,
  update: Di
}, Pt);
Bi({
  type: ms,
  event: ms,
  update: ms
}, Pt);
Bi({
  type: Gs,
  event: yv,
  update: Gs,
  action: Pt,
  refineEvent: nc,
  publishNonRefinedEvent: !0
});
Bi({
  type: ih,
  event: yv,
  update: ih,
  action: Pt,
  refineEvent: nc,
  publishNonRefinedEvent: !0
});
Bi({
  type: Us,
  event: yv,
  update: Us,
  action: Pt,
  refineEvent: nc,
  publishNonRefinedEvent: !0
});
function nc(r, t, e, i) {
  return {
    eventContent: {
      selected: UT(e),
      isFromClick: t.isFromClick || !1
    }
  };
}
f1("default", {});
f1("dark", U_);
function Kn(r) {
  return r == null ? 0 : r.length || 1;
}
function mg(r) {
  return r;
}
var TI = (
  /** @class */
  (function() {
    function r(t, e, i, n, a, o) {
      this._old = t, this._new = e, this._oldKeyGetter = i || mg, this._newKeyGetter = n || mg, this.context = a, this._diffModeMultiple = o === "multiple";
    }
    return r.prototype.add = function(t) {
      return this._add = t, this;
    }, r.prototype.update = function(t) {
      return this._update = t, this;
    }, r.prototype.updateManyToOne = function(t) {
      return this._updateManyToOne = t, this;
    }, r.prototype.updateOneToMany = function(t) {
      return this._updateOneToMany = t, this;
    }, r.prototype.updateManyToMany = function(t) {
      return this._updateManyToMany = t, this;
    }, r.prototype.remove = function(t) {
      return this._remove = t, this;
    }, r.prototype.execute = function() {
      this[this._diffModeMultiple ? "_executeMultiple" : "_executeOneToOne"]();
    }, r.prototype._executeOneToOne = function() {
      var t = this._old, e = this._new, i = {}, n = new Array(t.length), a = new Array(e.length);
      this._initIndexMap(t, null, n, "_oldKeyGetter"), this._initIndexMap(e, i, a, "_newKeyGetter");
      for (var o = 0; o < t.length; o++) {
        var s = n[o], u = i[s], l = Kn(u);
        if (l > 1) {
          var f = u.shift();
          u.length === 1 && (i[s] = u[0]), this._update && this._update(f, o);
        } else l === 1 ? (i[s] = null, this._update && this._update(u, o)) : this._remove && this._remove(o);
      }
      this._performRestAdd(a, i);
    }, r.prototype._executeMultiple = function() {
      var t = this._old, e = this._new, i = {}, n = {}, a = [], o = [];
      this._initIndexMap(t, i, a, "_oldKeyGetter"), this._initIndexMap(e, n, o, "_newKeyGetter");
      for (var s = 0; s < a.length; s++) {
        var u = a[s], l = i[u], f = n[u], h = Kn(l), v = Kn(f);
        if (h > 1 && v === 1)
          this._updateManyToOne && this._updateManyToOne(f, l), n[u] = null;
        else if (h === 1 && v > 1)
          this._updateOneToMany && this._updateOneToMany(f, l), n[u] = null;
        else if (h === 1 && v === 1)
          this._update && this._update(f, l), n[u] = null;
        else if (h > 1 && v > 1)
          this._updateManyToMany && this._updateManyToMany(f, l), n[u] = null;
        else if (h > 1)
          for (var c = 0; c < h; c++)
            this._remove && this._remove(l[c]);
        else
          this._remove && this._remove(l);
      }
      this._performRestAdd(o, n);
    }, r.prototype._performRestAdd = function(t, e) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i], a = e[n], o = Kn(a);
        if (o > 1)
          for (var s = 0; s < o; s++)
            this._add && this._add(a[s]);
        else o === 1 && this._add && this._add(a);
        e[n] = null;
      }
    }, r.prototype._initIndexMap = function(t, e, i, n) {
      for (var a = this._diffModeMultiple, o = 0; o < t.length; o++) {
        var s = "_ec_" + this[n](t[o], o);
        if (a || (i[o] = s), !!e) {
          var u = e[s], l = Kn(u);
          l === 0 ? (e[s] = o, a && i.push(s)) : l === 1 ? e[s] = [u, o] : u.push(o);
        }
      }
    }, r;
  })()
), MI = (
  /** @class */
  (function() {
    function r(t, e) {
      this._encode = t, this._schema = e;
    }
    return r.prototype.get = function() {
      return {
        // Do not generate full dimension name until fist used.
        fullDimensions: this._getFullDimensionNames(),
        encode: this._encode
      };
    }, r.prototype._getFullDimensionNames = function() {
      return this._cachedDimNames || (this._cachedDimNames = this._schema ? this._schema.makeOutputDimensionNames() : []), this._cachedDimNames;
    }, r;
  })()
);
function CI(r, t) {
  var e = {}, i = e.encode = {}, n = Q(), a = [], o = [], s = {};
  b(r.dimensions, function(v) {
    var c = r.getDimensionInfo(v), d = c.coordDim;
    if (d) {
      var p = c.coordDimIndex;
      nf(i, d)[p] = v, c.isExtraCoord || (n.set(d, 1), DI(c.type) && (a[0] = v), nf(s, d)[p] = r.getDimensionIndex(c.name)), c.defaultTooltip && o.push(v);
    }
    h0.each(function(g, m) {
      var y = nf(i, m), _ = c.otherDims[m];
      _ != null && _ !== !1 && (y[_] = c.name);
    });
  });
  var u = [], l = {};
  n.each(function(v, c) {
    var d = i[c];
    l[c] = d[0], u = u.concat(d);
  }), e.dataDimsOnCoord = u, e.dataDimIndicesOnCoord = Y(u, function(v) {
    return r.getDimensionInfo(v).storeDimIndex;
  }), e.encodeFirstDimNotExtra = l;
  var f = i.label;
  f && f.length && (a = f.slice());
  var h = i.tooltip;
  return h && h.length ? o = h.slice() : o.length || (o = a.slice()), i.defaultedLabel = a, i.defaultedTooltip = o, e.userOutput = new MI(s, t), e;
}
function nf(r, t) {
  return r.hasOwnProperty(t) || (r[t] = []), r[t];
}
function AI(r) {
  return r === "category" ? "ordinal" : r === "time" ? "time" : "float";
}
function DI(r) {
  return !(r === "ordinal" || r === "time");
}
var Ms = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r(t) {
      this.otherDims = {}, t != null && O(this, t);
    }
    return r;
  })()
), II = lt(), LI = {
  float: "f",
  int: "i",
  ordinal: "o",
  number: "n",
  time: "t"
}, d1 = (
  /** @class */
  (function() {
    function r(t) {
      this.dimensions = t.dimensions, this._dimOmitted = t.dimensionOmitted, this.source = t.source, this._fullDimCount = t.fullDimensionCount, this._updateDimOmitted(t.dimensionOmitted);
    }
    return r.prototype.isDimensionOmitted = function() {
      return this._dimOmitted;
    }, r.prototype._updateDimOmitted = function(t) {
      this._dimOmitted = t, t && (this._dimNameMap || (this._dimNameMap = g1(this.source)));
    }, r.prototype.getSourceDimensionIndex = function(t) {
      return W(this._dimNameMap.get(t), -1);
    }, r.prototype.getSourceDimension = function(t) {
      var e = this.source.dimensionsDefine;
      if (e)
        return e[t];
    }, r.prototype.makeStoreSchema = function() {
      for (var t = this._fullDimCount, e = __(this.source), i = !m1(t), n = "", a = [], o = 0, s = 0; o < t; o++) {
        var u = void 0, l = void 0, f = void 0, h = this.dimensions[s];
        if (h && h.storeDimIndex === o)
          u = e ? h.name : null, l = h.type, f = h.ordinalMeta, s++;
        else {
          var v = this.getSourceDimension(o);
          v && (u = e ? v.name : null, l = v.type);
        }
        a.push({
          property: u,
          type: l,
          ordinalMeta: f
        }), e && u != null && (!h || !h.isCalculationCoord) && (n += i ? u.replace(/\`/g, "`1").replace(/\$/g, "`2") : u), n += "$", n += LI[l] || "f", f && (n += f.uid), n += "$";
      }
      var c = this.source, d = [c.seriesLayoutBy, c.startIndex, n].join("$$");
      return {
        dimensions: a,
        hash: d
      };
    }, r.prototype.makeOutputDimensionNames = function() {
      for (var t = [], e = 0, i = 0; e < this._fullDimCount; e++) {
        var n = void 0, a = this.dimensions[i];
        if (a && a.storeDimIndex === e)
          a.isCalculationCoord || (n = a.name), i++;
        else {
          var o = this.getSourceDimension(e);
          o && (n = o.name);
        }
        t.push(n);
      }
      return t;
    }, r.prototype.appendCalculationDimension = function(t) {
      this.dimensions.push(t), t.isCalculationCoord = !0, this._fullDimCount++, this._updateDimOmitted(!0);
    }, r;
  })()
);
function p1(r) {
  return r instanceof d1;
}
function ac(r) {
  for (var t = Q(), e = 0; e < (r || []).length; e++) {
    var i = r[e], n = $(i) ? i.name : i;
    n != null && t.get(n) == null && t.set(n, e);
  }
  return t;
}
function g1(r) {
  var t = II(r);
  return t.dimNameMap || (t.dimNameMap = ac(r.dimensionsDefine));
}
function m1(r) {
  return r > 30;
}
var Qn = $, Cr = Y, PI = typeof Int32Array > "u" ? Array : Int32Array, RI = "e\0\0", yg = -1, EI = ["hasItemOption", "_nameList", "_idList", "_invertedIndicesMap", "_dimSummary", "userOutput", "_rawData", "_dimValueGetter", "_nameDimIdx", "_idDimIdx", "_nameRepeatCount"], OI = ["_approximateExtent"], _g, Qo, Jn, jn, af, ta, of, kI = (
  /** @class */
  (function() {
    function r(t, e) {
      this.type = "list", this._dimOmitted = !1, this._nameList = [], this._idList = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this._itemLayouts = [], this._graphicEls = [], this._approximateExtent = {}, this._calculationInfo = {}, this.hasItemOption = !1, this.TRANSFERABLE_METHODS = ["cloneShallow", "downSample", "minmaxDownSample", "lttbDownSample", "map"], this.CHANGABLE_METHODS = ["filterSelf", "selectRange"], this.DOWNSAMPLE_METHODS = ["downSample", "minmaxDownSample", "lttbDownSample"];
      var i, n = !1;
      p1(t) ? (i = t.dimensions, this._dimOmitted = t.isDimensionOmitted(), this._schema = t) : (n = !0, i = t), i = i || ["x", "y"];
      for (var a = {}, o = [], s = {}, u = !1, l = {}, f = 0; f < i.length; f++) {
        var h = i[f], v = F(h) ? new Ms({
          name: h
        }) : h instanceof Ms ? h : new Ms(h), c = v.name;
        v.type = v.type || "float", v.coordDim || (v.coordDim = c, v.coordDimIndex = 0);
        var d = v.otherDims = v.otherDims || {};
        o.push(c), a[c] = v, l[c] != null && (u = !0), v.createInvertedIndices && (s[c] = []), n && (v.storeDimIndex = f), d.itemName === 0 && (this._nameDimIdx = v.storeDimIndex), d.itemId === 0 && (this._idDimIdx = v.storeDimIndex);
      }
      if (this.dimensions = o, this._dimInfos = a, this._initGetDimensionInfo(u), this.hostModel = e, this._invertedIndicesMap = s, this._dimOmitted) {
        var p = this._dimIdxToName = Q();
        b(o, function(g) {
          p.set(a[g].storeDimIndex, g);
        });
      }
    }
    return r.prototype.getDimension = function(t) {
      var e = this._recognizeDimIndex(t);
      if (e == null)
        return t;
      if (e = t, !this._dimOmitted)
        return this.dimensions[e];
      var i = this._dimIdxToName.get(e);
      if (i != null)
        return i;
      var n = this._schema.getSourceDimension(e);
      if (n)
        return n.name;
    }, r.prototype.getDimensionIndex = function(t) {
      var e = this._recognizeDimIndex(t);
      if (e != null)
        return e;
      if (t == null)
        return -1;
      var i = this._getDimInfo(t);
      return i ? i.storeDimIndex : this._dimOmitted ? this._schema.getSourceDimensionIndex(t) : -1;
    }, r.prototype._recognizeDimIndex = function(t) {
      if (wt(t) || t != null && !isNaN(t) && !this._getDimInfo(t) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(t) < 0))
        return +t;
    }, r.prototype._getStoreDimIndex = function(t) {
      var e = this.getDimensionIndex(t);
      return e;
    }, r.prototype.getDimensionInfo = function(t) {
      return this._getDimInfo(this.getDimension(t));
    }, r.prototype._initGetDimensionInfo = function(t) {
      var e = this._dimInfos;
      this._getDimInfo = t ? function(i) {
        return e.hasOwnProperty(i) ? e[i] : void 0;
      } : function(i) {
        return e[i];
      };
    }, r.prototype.getDimensionsOnCoord = function() {
      return this._dimSummary.dataDimsOnCoord.slice();
    }, r.prototype.mapDimension = function(t, e) {
      var i = this._dimSummary;
      if (e == null)
        return i.encodeFirstDimNotExtra[t];
      var n = i.encode[t];
      return n ? n[e] : null;
    }, r.prototype.mapDimensionsAll = function(t) {
      var e = this._dimSummary, i = e.encode[t];
      return (i || []).slice();
    }, r.prototype.getStore = function() {
      return this._store;
    }, r.prototype.initData = function(t, e, i) {
      var n = this, a;
      if (t instanceof mh && (a = t), !a) {
        var o = this.dimensions, s = $v(t) || ne(t) ? new S_(t, o.length) : t;
        a = new mh();
        var u = Cr(o, function(l) {
          return {
            type: n._dimInfos[l].type,
            property: l
          };
        });
        a.initData(s, u, i);
      }
      this._store = a, this._nameList = (e || []).slice(), this._idList = [], this._nameRepeatCount = {}, this._doInit(0, a.count()), this._dimSummary = CI(this, this._schema), this.userOutput = this._dimSummary.userOutput;
    }, r.prototype.appendData = function(t) {
      var e = this._store.appendData(t);
      this._doInit(e[0], e[1]);
    }, r.prototype.appendValues = function(t, e) {
      var i = this._store.appendValues(t, e && e.length), n = i.start, a = i.end, o = this._shouldMakeIdFromName();
      if (this._updateOrdinalMeta(), e)
        for (var s = n; s < a; s++) {
          var u = s - n;
          this._nameList[s] = e[u], o && of(this, s);
        }
    }, r.prototype._updateOrdinalMeta = function() {
      for (var t = this._store, e = this.dimensions, i = 0; i < e.length; i++) {
        var n = this._dimInfos[e[i]];
        n.ordinalMeta && t.collectOrdinalMeta(n.storeDimIndex, n.ordinalMeta);
      }
    }, r.prototype._shouldMakeIdFromName = function() {
      var t = this._store.getProvider();
      return this._idDimIdx == null && t.getSource().sourceFormat !== Br && !t.fillStorage;
    }, r.prototype._doInit = function(t, e) {
      if (!(t >= e)) {
        var i = this._store, n = i.getProvider();
        this._updateOrdinalMeta();
        var a = this._nameList, o = this._idList, s = n.getSource().sourceFormat, u = s === le;
        if (u && !n.pure)
          for (var l = [], f = t; f < e; f++) {
            var h = n.getItem(f, l);
            if (!this.hasItemOption && sb(h) && (this.hasItemOption = !0), h) {
              var v = h.name;
              a[f] == null && v != null && (a[f] = Re(v, null));
              var c = h.id;
              o[f] == null && c != null && (o[f] = Re(c, null));
            }
          }
        if (this._shouldMakeIdFromName())
          for (var f = t; f < e; f++)
            of(this, f);
        _g(this);
      }
    }, r.prototype.getApproximateExtent = function(t, e) {
      return this._approximateExtent[t] || this._store.getDataExtent(this._getStoreDimIndex(t), e);
    }, r.prototype.setApproximateExtent = function(t, e) {
      e = this.getDimension(e), this._approximateExtent[e] = t.slice();
    }, r.prototype.getCalculationInfo = function(t) {
      return this._calculationInfo[t];
    }, r.prototype.setCalculationInfo = function(t, e) {
      Qn(t) ? O(this._calculationInfo, t) : this._calculationInfo[t] = e;
    }, r.prototype.getName = function(t) {
      var e = this.getRawIndex(t), i = this._nameList[e];
      return i == null && this._nameDimIdx != null && (i = Jn(this, this._nameDimIdx, e)), i == null && (i = ""), i;
    }, r.prototype._getCategory = function(t, e) {
      var i = this._store.get(t, e), n = this._store.getOrdinalMeta(t);
      return n ? n.categories[i] : i;
    }, r.prototype.getId = function(t) {
      return Qo(this, this.getRawIndex(t));
    }, r.prototype.count = function() {
      return this._store.count();
    }, r.prototype.get = function(t, e) {
      var i = this._store, n = this._dimInfos[t];
      if (n)
        return i.get(n.storeDimIndex, e);
    }, r.prototype.getByRawIndex = function(t, e) {
      var i = this._store, n = this._dimInfos[t];
      if (n)
        return i.getByRawIndex(n.storeDimIndex, e);
    }, r.prototype.getIndices = function() {
      return this._store.getIndices();
    }, r.prototype.getDataExtent = function(t) {
      return this._store.getDataExtent(this._getStoreDimIndex(t), null);
    }, r.prototype.getSum = function(t) {
      return this._store.getSum(this._getStoreDimIndex(t));
    }, r.prototype.getMedian = function(t) {
      return this._store.getMedian(this._getStoreDimIndex(t));
    }, r.prototype.getValues = function(t, e) {
      var i = this, n = this._store;
      return N(t) ? n.getValues(Cr(t, function(a) {
        return i._getStoreDimIndex(a);
      }), e) : n.getValues(t);
    }, r.prototype.hasValue = function(t) {
      for (var e = this._dimSummary.dataDimIndicesOnCoord, i = 0, n = e.length; i < n; i++)
        if (isNaN(this._store.get(e[i], t)))
          return !1;
      return !0;
    }, r.prototype.indexOfName = function(t) {
      for (var e = 0, i = this._store.count(); e < i; e++)
        if (this.getName(e) === t)
          return e;
      return -1;
    }, r.prototype.getRawIndex = function(t) {
      return this._store.getRawIndex(t);
    }, r.prototype.indexOfRawIndex = function(t) {
      return this._store.indexOfRawIndex(t);
    }, r.prototype.rawIndexOf = function(t, e) {
      var i = t && this._invertedIndicesMap[t], n = i && i[e];
      return n == null || isNaN(n) ? yg : n;
    }, r.prototype.each = function(t, e, i) {
      et(t) && (i = e, e = t, t = []);
      var n = i || this, a = Cr(jn(t), this._getStoreDimIndex, this);
      this._store.each(a, n ? q(e, n) : e);
    }, r.prototype.filterSelf = function(t, e, i) {
      et(t) && (i = e, e = t, t = []);
      var n = i || this, a = Cr(jn(t), this._getStoreDimIndex, this);
      return this._store = this._store.filter(a, n ? q(e, n) : e), this;
    }, r.prototype.selectRange = function(t) {
      var e = this, i = {}, n = ot(t);
      return b(n, function(a) {
        var o = e._getStoreDimIndex(a);
        i[o] = t[a];
      }), this._store = this._store.selectRange(i), this;
    }, r.prototype.mapArray = function(t, e, i) {
      et(t) && (i = e, e = t, t = []), i = i || this;
      var n = [];
      return this.each(t, function() {
        n.push(e && e.apply(this, arguments));
      }, i), n;
    }, r.prototype.map = function(t, e, i, n) {
      var a = i || n || this, o = Cr(jn(t), this._getStoreDimIndex, this), s = ta(this);
      return s._store = this._store.map(o, a ? q(e, a) : e), s;
    }, r.prototype.modify = function(t, e, i, n) {
      var a = i || n || this, o = Cr(jn(t), this._getStoreDimIndex, this);
      this._store.modify(o, a ? q(e, a) : e);
    }, r.prototype.downSample = function(t, e, i, n) {
      var a = ta(this);
      return a._store = this._store.downSample(this._getStoreDimIndex(t), e, i, n), a;
    }, r.prototype.minmaxDownSample = function(t, e) {
      var i = ta(this);
      return i._store = this._store.minmaxDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.lttbDownSample = function(t, e) {
      var i = ta(this);
      return i._store = this._store.lttbDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.getRawDataItem = function(t) {
      return this._store.getRawDataItem(t);
    }, r.prototype.getItemModel = function(t) {
      var e = this.hostModel, i = this.getRawDataItem(t);
      return new Tt(i, e, e && e.ecModel);
    }, r.prototype.diff = function(t) {
      var e = this;
      return new TI(t ? t.getStore().getIndices() : [], this.getStore().getIndices(), function(i) {
        return Qo(t, i);
      }, function(i) {
        return Qo(e, i);
      });
    }, r.prototype.getVisual = function(t) {
      var e = this._visual;
      return e && e[t];
    }, r.prototype.setVisual = function(t, e) {
      this._visual = this._visual || {}, Qn(t) ? O(this._visual, t) : this._visual[t] = e;
    }, r.prototype.getItemVisual = function(t, e) {
      var i = this._itemVisuals[t], n = i && i[e];
      return n ?? this.getVisual(e);
    }, r.prototype.hasItemVisual = function() {
      return this._itemVisuals.length > 0;
    }, r.prototype.ensureUniqueItemVisual = function(t, e) {
      var i = this._itemVisuals, n = i[t];
      n || (n = i[t] = {});
      var a = n[e];
      return a == null && (a = this.getVisual(e), N(a) ? a = a.slice() : Qn(a) && (a = O({}, a)), n[e] = a), a;
    }, r.prototype.setItemVisual = function(t, e, i) {
      var n = this._itemVisuals[t] || {};
      this._itemVisuals[t] = n, Qn(e) ? O(n, e) : n[e] = i;
    }, r.prototype.clearAllVisual = function() {
      this._visual = {}, this._itemVisuals = [];
    }, r.prototype.setLayout = function(t, e) {
      Qn(t) ? O(this._layout, t) : this._layout[t] = e;
    }, r.prototype.getLayout = function(t) {
      return this._layout[t];
    }, r.prototype.getItemLayout = function(t) {
      return this._itemLayouts[t];
    }, r.prototype.setItemLayout = function(t, e, i) {
      this._itemLayouts[t] = i ? O(this._itemLayouts[t] || {}, e) : e;
    }, r.prototype.clearItemLayouts = function() {
      this._itemLayouts.length = 0;
    }, r.prototype.setItemGraphicEl = function(t, e) {
      var i = this.hostModel && this.hostModel.seriesIndex;
      CT(i, this.dataType, t, e), this._graphicEls[t] = e;
    }, r.prototype.getItemGraphicEl = function(t) {
      return this._graphicEls[t];
    }, r.prototype.eachItemGraphicEl = function(t, e) {
      b(this._graphicEls, function(i, n) {
        i && t && t.call(e, i, n);
      });
    }, r.prototype.cloneShallow = function(t) {
      return t || (t = new r(this._schema ? this._schema : Cr(this.dimensions, this._getDimInfo, this), this.hostModel)), af(t, this), t._store = this._store, t;
    }, r.prototype.wrapMethod = function(t, e) {
      var i = this[t];
      et(i) && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(t), this[t] = function() {
        var n = i.apply(this, arguments);
        return e.apply(this, [n].concat(Qh(arguments)));
      });
    }, r.internalField = (function() {
      _g = function(t) {
        var e = t._invertedIndicesMap;
        b(e, function(i, n) {
          var a = t._dimInfos[n], o = a.ordinalMeta, s = t._store;
          if (o) {
            i = e[n] = new PI(o.categories.length);
            for (var u = 0; u < i.length; u++)
              i[u] = yg;
            for (var u = 0; u < s.count(); u++)
              i[s.get(a.storeDimIndex, u)] = u;
          }
        });
      }, Jn = function(t, e, i) {
        return Re(t._getCategory(e, i), null);
      }, Qo = function(t, e) {
        var i = t._idList[e];
        return i == null && t._idDimIdx != null && (i = Jn(t, t._idDimIdx, e)), i == null && (i = RI + e), i;
      }, jn = function(t) {
        return N(t) || (t = t != null ? [t] : []), t;
      }, ta = function(t) {
        var e = new r(t._schema ? t._schema : Cr(t.dimensions, t._getDimInfo, t), t.hostModel);
        return af(e, t), e;
      }, af = function(t, e) {
        b(EI.concat(e.__wrappedMethods || []), function(i) {
          e.hasOwnProperty(i) && (t[i] = e[i]);
        }), t.__wrappedMethods = e.__wrappedMethods, b(OI, function(i) {
          t[i] = J(e[i]);
        }), t._calculationInfo = O({}, e._calculationInfo);
      }, of = function(t, e) {
        var i = t._nameList, n = t._idList, a = t._nameDimIdx, o = t._idDimIdx, s = i[e], u = n[e];
        if (s == null && a != null && (i[e] = s = Jn(t, a, e)), u == null && o != null && (n[e] = u = Jn(t, o, e)), u == null && s != null) {
          var l = t._nameRepeatCount, f = l[s] = (l[s] || 0) + 1;
          u = s, f > 1 && (u += "__ec__" + f), n[e] = u;
        }
      };
    })(), r;
  })()
);
function BI(r, t) {
  $v(r) || (r = m_(r)), t = t || {};
  var e = t.coordDimensions || [], i = t.dimensionsDefine || r.dimensionsDefine || [], n = Q(), a = [], o = NI(r, e, i, t.dimensionsCount), s = t.canOmitUnusedDimensions && m1(o), u = i === r.dimensionsDefine, l = u ? g1(r) : ac(i), f = t.encodeDefine;
  !f && t.encodeDefaulter && (f = t.encodeDefaulter(r, o));
  for (var h = Q(f), v = new A_(o), c = 0; c < v.length; c++)
    v[c] = -1;
  function d(A) {
    var D = v[A];
    if (D < 0) {
      var M = i[A], L = $(M) ? M : {
        name: M
      }, I = new Ms(), P = L.name;
      P != null && l.get(P) != null && (I.name = I.displayName = P), L.type != null && (I.type = L.type), L.displayName != null && (I.displayName = L.displayName);
      var R = a.length;
      return v[A] = R, I.storeDimIndex = A, a.push(I), I;
    }
    return a[D];
  }
  if (!s)
    for (var c = 0; c < o; c++)
      d(c);
  h.each(function(A, D) {
    var M = zt(A).slice();
    if (M.length === 1 && !F(M[0]) && M[0] < 0) {
      h.set(D, !1);
      return;
    }
    var L = h.set(D, []);
    b(M, function(I, P) {
      var R = F(I) ? l.get(I) : I;
      R != null && R < o && (L[P] = R, g(d(R), D, P));
    });
  });
  var p = 0;
  b(e, function(A) {
    var D, M, L, I;
    if (F(A))
      D = A, I = {};
    else {
      I = A, D = I.name;
      var P = I.ordinalMeta;
      I.ordinalMeta = null, I = O({}, I), I.ordinalMeta = P, M = I.dimsDef, L = I.otherDims, I.name = I.coordDim = I.coordDimIndex = I.dimsDef = I.otherDims = null;
    }
    var R = h.get(D);
    if (R !== !1) {
      if (R = zt(R), !R.length)
        for (var E = 0; E < (M && M.length || 1); E++) {
          for (; p < o && d(p).coordDim != null; )
            p++;
          p < o && R.push(p++);
        }
      b(R, function(z, k) {
        var X = d(z);
        if (u && I.type != null && (X.type = I.type), g(pt(X, I), D, k), X.name == null && M) {
          var H = M[k];
          !$(H) && (H = {
            name: H
          }), X.name = X.displayName = H.name, X.defaultTooltip = H.defaultTooltip;
        }
        L && pt(X.otherDims, L);
      });
    }
  });
  function g(A, D, M) {
    h0.get(D) != null ? A.otherDims[D] = M : (A.coordDim = D, A.coordDimIndex = M, n.set(D, !0));
  }
  var m = t.generateCoord, y = t.generateCoordCount, _ = y != null;
  y = m ? y || 1 : 0;
  var S = m || "value";
  function x(A) {
    A.name == null && (A.name = A.coordDim);
  }
  if (s)
    b(a, function(A) {
      x(A);
    }), a.sort(function(A, D) {
      return A.storeDimIndex - D.storeDimIndex;
    });
  else
    for (var w = 0; w < o; w++) {
      var T = d(w), C = T.coordDim;
      C == null && (T.coordDim = VI(S, n, _), T.coordDimIndex = 0, (!m || y <= 0) && (T.isExtraCoord = !0), y--), x(T), T.type == null && (c_(r, w) === oe.Must || T.isExtraCoord && (T.otherDims.itemName != null || T.otherDims.seriesName != null)) && (T.type = "ordinal");
    }
  return fv(a, function(A) {
    return A.name;
  }, function(A, D) {
    D > 0 && (A.name = A.name + (D - 1));
  }), new d1({
    source: r,
    dimensions: a,
    fullDimensionCount: o,
    dimensionOmitted: s
  });
}
function NI(r, t, e, i) {
  var n = Math.max(r.dimensionsDetectedCount || 1, t.length, e.length, i || 0);
  return b(t, function(a) {
    var o;
    $(a) && (o = a.dimsDef) && (n = Math.max(n, o.length));
  }), n;
}
function VI(r, t, e) {
  if (e || t.hasKey(r)) {
    for (var i = 0; t.hasKey(r + i); )
      i++;
    r += i;
  }
  return t.set(r, !0), r;
}
var zI = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r(t) {
      this.coordSysDims = [], this.axisMap = Q(), this.categoryAxisMap = Q(), this.coordSysName = t;
    }
    return r;
  })()
);
function FI(r) {
  var t = r.get("coordinateSystem"), e = new zI(t), i = HI[t];
  if (i)
    return i(r, e, e.axisMap, e.categoryAxisMap), e;
}
var HI = {
  cartesian2d: function(r, t, e, i) {
    var n = r.getReferringComponents("xAxis", qt).models[0], a = r.getReferringComponents("yAxis", qt).models[0];
    t.coordSysDims = ["x", "y"], e.set("x", n), e.set("y", a), Ji(n) && (i.set("x", n), t.firstCategoryDimIndex = 0), Ji(a) && (i.set("y", a), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  singleAxis: function(r, t, e, i) {
    var n = r.getReferringComponents("singleAxis", qt).models[0];
    t.coordSysDims = ["single"], e.set("single", n), Ji(n) && (i.set("single", n), t.firstCategoryDimIndex = 0);
  },
  polar: function(r, t, e, i) {
    var n = r.getReferringComponents("polar", qt).models[0], a = n.findAxisModel("radiusAxis"), o = n.findAxisModel("angleAxis");
    t.coordSysDims = ["radius", "angle"], e.set("radius", a), e.set("angle", o), Ji(a) && (i.set("radius", a), t.firstCategoryDimIndex = 0), Ji(o) && (i.set("angle", o), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  geo: function(r, t, e, i) {
    t.coordSysDims = ["lng", "lat"];
  },
  parallel: function(r, t, e, i) {
    var n = r.ecModel, a = n.getComponent("parallel", r.get("parallelIndex")), o = t.coordSysDims = a.dimensions.slice();
    b(a.parallelAxisIndex, function(s, u) {
      var l = n.getComponent("parallelAxis", s), f = o[u];
      e.set(f, l), Ji(l) && (i.set(f, l), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = u));
    });
  },
  matrix: function(r, t, e, i) {
    var n = r.getReferringComponents("matrix", qt).models[0];
    t.coordSysDims = ["x", "y"];
    var a = n.getDimensionModel("x"), o = n.getDimensionModel("y");
    e.set("x", a), e.set("y", o), i.set("x", a), i.set("y", o);
  }
};
function Ji(r) {
  return r.get("type") === "category";
}
function GI(r, t, e) {
  e = e || {};
  var i = e.byIndex, n = e.stackedCoordDimension, a, o, s;
  UI(t) ? a = t : (o = t.schema, a = o.dimensions, s = t.store);
  var u = !!(r && r.get("stack")), l, f, h, v, c = !0;
  function d(S) {
    return S.type !== "ordinal" && S.type !== "time";
  }
  if (b(a, function(S, x) {
    F(S) && (a[x] = S = {
      name: S
    }), d(S) || (c = !1);
  }), b(a, function(S, x) {
    u && !S.isExtraCoord && (!i && !l && S.ordinalMeta && (l = S), !f && d(S) && (!c || S.coordDim !== "x" && S.coordDim !== "angle") && (!n || n === S.coordDim) && (f = S));
  }), f && !i && !l && (i = !0), f) {
    h = "__\0ecstackresult_" + r.id, v = "__\0ecstackedover_" + r.id, l && (l.createInvertedIndices = !0);
    var p = f.coordDim, g = f.type, m = 0;
    b(a, function(S) {
      S.coordDim === p && m++;
    });
    var y = {
      name: h,
      coordDim: p,
      coordDimIndex: m,
      type: g,
      isExtraCoord: !0,
      isCalculationCoord: !0,
      storeDimIndex: a.length
    }, _ = {
      name: v,
      // This dimension contains stack base (generally, 0), so do not set it as
      // `stackedDimCoordDim` to avoid extent calculation, consider log scale.
      coordDim: v,
      coordDimIndex: m + 1,
      type: g,
      isExtraCoord: !0,
      isCalculationCoord: !0,
      storeDimIndex: a.length + 1
    };
    o ? (s && (y.storeDimIndex = s.ensureCalculationDimension(v, g), _.storeDimIndex = s.ensureCalculationDimension(h, g)), o.appendCalculationDimension(y), o.appendCalculationDimension(_)) : (a.push(y), a.push(_));
  }
  return {
    stackedDimension: f && f.name,
    stackedByDimension: l && l.name,
    isStackedByIndex: i,
    stackedOverDimension: v,
    stackResultDimension: h
  };
}
function UI(r) {
  return !p1(r.schema);
}
function y1(r, t) {
  return !!t && t === r.getCalculationInfo("stackedDimension");
}
function WI(r, t) {
  return y1(r, t) ? r.getCalculationInfo("stackResultDimension") : t;
}
function YI(r, t) {
  var e = r.get("coordinateSystem"), i = ku.get(e), n;
  return t && t.coordSysDims && (n = Y(t.coordSysDims, function(a) {
    var o = {
      name: a
    }, s = t.axisMap.get(a);
    if (s) {
      var u = s.get("type");
      o.type = AI(u);
    }
    return o;
  })), n || (n = i && (i.getDimensionsInfo ? i.getDimensionsInfo() : i.dimensions.slice()) || ["x", "y"]), n;
}
function XI(r, t, e) {
  var i, n;
  return e && b(r, function(a, o) {
    var s = a.coordDim, u = e.categoryAxisMap.get(s);
    u && (i == null && (i = o), a.ordinalMeta = u.getOrdinalMeta(), t && (a.createInvertedIndices = !0)), a.otherDims.itemName != null && (n = !0);
  }), !n && i != null && (r[i].otherDims.itemName = 0), i;
}
function oc(r, t, e) {
  e = e || {};
  var i = t.getSourceManager(), n, a = !1;
  n = i.getSource(), a = n.sourceFormat === le;
  var o = FI(t), s = YI(t, o), u = e.useEncodeDefaulter, l = et(u) ? u : u ? Jt(NC, s, t) : null, f = {
    coordDimensions: s,
    generateCoord: e.generateCoord,
    encodeDefine: t.getEncode(),
    encodeDefaulter: l,
    canOmitUnusedDimensions: !a
  }, h = BI(n, f), v = XI(h.dimensions, e.createInvertedIndices, o), c = a ? null : i.getSharedDataStore(h), d = GI(t, {
    schema: h,
    store: c
  }), p = new kI(h, t);
  p.setCalculationInfo(d);
  var g = v != null && ZI(n) ? function(m, y, _, S) {
    return S === v ? _ : this.defaultDimValueGetter(m, y, _, S);
  } : null;
  return p.hasItemOption = !1, p.initData(
    // Try to reuse the data store in sourceManager if using dataset.
    a ? n : c,
    null,
    g
  ), p;
}
function ZI(r) {
  if (r.sourceFormat === le) {
    var t = $I(r.data || []);
    return !N(so(t));
  }
}
function $I(r) {
  for (var t = 0; t < r.length && r[t] == null; )
    t++;
  return r[t];
}
var ze = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.isBlank = function() {
      return this._isBlank;
    }, r.prototype.setBlank = function(t) {
      this._isBlank = t;
    }, r;
  })()
);
bu(ze);
var qI = 0, Ih = (
  /** @class */
  (function() {
    function r(t) {
      this.categories = t.categories || [], this._needCollect = t.needCollect, this._deduplication = t.deduplication, this.uid = ++qI, this._onCollect = t.onCollect;
    }
    return r.createByAxisModel = function(t) {
      var e = t.option, i = e.data, n = i && Y(i, KI);
      return new r({
        categories: n,
        needCollect: !n,
        // deduplication is default in axis.
        deduplication: e.dedplication !== !1
      });
    }, r.prototype.getOrdinal = function(t) {
      return this._getOrCreateMap().get(t);
    }, r.prototype.parseAndCollect = function(t) {
      var e, i = this._needCollect;
      if (!F(t) && !i)
        return t;
      if (i && !this._deduplication)
        return e = this.categories.length, this.categories[e] = t, this._onCollect && this._onCollect(t, e), e;
      var n = this._getOrCreateMap();
      return e = n.get(t), e == null && (i ? (e = this.categories.length, this.categories[e] = t, n.set(t, e), this._onCollect && this._onCollect(t, e)) : e = NaN), e;
    }, r.prototype._getOrCreateMap = function() {
      return this._map || (this._map = Q(this.categories));
    }, r;
  })()
);
function KI(r) {
  return $(r) && r.value != null ? r.value : r + "";
}
var xe = 0, qa = 1, QI = {
  needTransform: 1,
  normalize: 1,
  scale: 1,
  transformIn: 1,
  transformOut: 1,
  contain: 1,
  getExtent: 1,
  getExtentUnsafe: 1,
  setExtent: 1,
  setExtent2: 1,
  getFilter: 1,
  sanitize: 1,
  getDefaultStartValue: 1,
  freeze: 1
}, _1 = ot(QI), ru = 2, S1 = 3;
function sc(r, t, e) {
  var i;
  r = r || {};
  var n = Qt();
  if (n) {
    var a = n.createBreakScaleMapper(t, e);
    a.hasBreaks() && (b(_1, function(o) {
      a[o] && (r[o] = q(a[o], a));
    }), i = a);
  }
  return i == null && jI(r, e), {
    brk: i,
    mapper: r
  };
}
function x1(r, t) {
  b(_1, function(e) {
    r[e] = t[e];
  });
}
function w1(r, t) {
  r.freeze = Pt;
}
function Ka(r) {
  return r.getExtentUnsafe(xe, ru);
}
function iu(r, t) {
  return r.getExtentUnsafe(qa, t) || r.getExtentUnsafe(xe, t);
}
function JI(r) {
  var t = iu(r, S1);
  return t[1] - t[0];
}
function Fu(r) {
  var t = r.getExtentUnsafe(xe, S1);
  return t[1] - t[0];
}
function jI(r, t) {
  var e = r || {}, i = [];
  return e._extents = i, i[xe] = t ? t.slice() : Ze(), O(e, tL), e;
}
var tL = {
  needTransform: function() {
    return !1;
  },
  normalize: function(r) {
    var t = this._extents[qa] || this._extents[xe];
    return t[1] === t[0] ? 0.5 : (r - t[0]) / (t[1] - t[0]);
  },
  scale: function(r) {
    var t = this._extents[qa] || this._extents[xe];
    return r * (t[1] - t[0]) + t[0];
  },
  transformIn: function(r) {
    return r;
  },
  transformOut: function(r) {
    return r;
  },
  contain: function(r) {
    var t = iu(this, null);
    return r >= t[0] && r <= t[1];
  },
  getExtent: function() {
    return this._extents[xe].slice();
  },
  getExtentUnsafe: function(r) {
    return this._extents[r];
  },
  setExtent: function(r, t) {
    Sg(this._extents, xe, r, t);
  },
  setExtent2: function(r, t, e) {
    var i = this._extents;
    i[r] || (i[r] = i[xe].slice()), Sg(i, r, t, e);
  },
  freeze: function() {
  }
};
function Sg(r, t, e, i) {
  bn(e, i) && (r[t][0] = e, r[t][1] = i);
}
function b1(r) {
  return nu(r) || Mn(r);
}
function nu(r) {
  return r.type === "interval";
}
function co(r) {
  return r.type === "time";
}
function Mn(r) {
  return r.type === "log";
}
function fe(r) {
  return r.type === "ordinal";
}
function eL(r) {
  var t = av(r), e = Pn(10, t), i = yr(r / e);
  return i ? i === 2 ? i = 3 : i === 3 ? i = 5 : i *= 2 : i = 1, ft(i * e, -t);
}
function Ei(r) {
  return Vs(r) + 2;
}
function Jo(r, t) {
  return ka(r) / ka(t);
}
function sf(r, t, e) {
  var i = e && e.lookup;
  if (i) {
    for (var n = 0; n < i.from.length; n++)
      if (r === i.from[n])
        return i.to[n];
  }
  return Pn(t, r);
}
function T1(r, t, e) {
  var i = r.slice();
  if (i[0] === i[1]) {
    var n = e && e.ctnShp;
    if (i[0] !== 0) {
      var a = Ct(i[0]);
      t[1] || (i[1] += a / 2), i[0] -= a / 2;
    } else
      n && (i[0] = -1), i[1] = 1;
  }
  return (!_r(i[0]) || !_r(i[1])) && (i[0] = 0, i[1] = 1), i[1] < i[0] && i.reverse(), i;
}
function rL(r, t) {
  return [r[0] !== t[0], r[1] !== t[1]];
}
function uc(r, t) {
  return r = r || t, yr(ut(r, 1));
}
function M1(r, t, e) {
  var i = Ka(r), n = i[0], a = r.count(), o = Math.max((t || 0) + 1, 1);
  n !== 0 && o > 1 && a / o > 2 && (n = Math.round(Math.ceil(n / o) * o)), n !== i[0] && u(i[0], !0, !0);
  for (var s = n; s <= i[1]; s += o)
    u(s, !1, s === i[0] || s === i[1]);
  s - o !== i[1] && u(i[1], !0, !0);
  function u(l, f, h) {
    e({
      value: l,
      offInterval: f
    }, h);
  }
}
var C1 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i.type = "ordinal", i.parse = t.parse, x1(i, t.decoratedMethods);
      var n = e.ordinalMeta;
      n || (n = new Ih({})), N(n) && (n = new Ih({
        categories: Y(n, function(o) {
          return $(o) ? o.value : o;
        })
      })), i._ordinalMeta = n;
      var a = sc(
        null,
        null,
        // Do not support break in OrdinalScale yet.
        e.extent || [0, n.categories.length - 1]
      );
      return i._mapper = a.mapper, w1(i), i;
    }
    return t.parse = function(e) {
      return e == null ? e = NaN : F(e) ? (e = this._ordinalMeta.getOrdinal(e), e == null && (e = NaN)) : e = yr(e), e;
    }, t.prototype.getTicks = function() {
      var e = [];
      return M1(this, 0, function(i) {
        e.push(i);
      }), e;
    }, t.prototype.getMinorTicks = function(e) {
    }, t.prototype.setSortInfo = function(e) {
      if (e == null) {
        this._ordinalNumbersByTick = this._ticksByOrdinalNumber = null;
        return;
      }
      for (var i = e.ordinalNumbers, n = this._ordinalNumbersByTick = [], a = this._ticksByOrdinalNumber = [], o = 0, s = this._ordinalMeta.categories.length, u = Vt(s, i.length); o < u; ++o) {
        var l = n[o] = i[o];
        a[l] = o;
      }
      for (var f = 0; o < s; ++o) {
        for (; a[f] != null; )
          f++;
        n[o] = f, a[f] = o;
      }
    }, t.prototype._getTickNumber = function(e) {
      var i = this._ticksByOrdinalNumber;
      return i && e >= 0 && e < i.length ? i[e] : e;
    }, t.prototype.getRawOrdinalNumber = function(e) {
      var i = this._ordinalNumbersByTick;
      return i && e >= 0 && e < i.length ? i[e] : e;
    }, t.prototype.getLabel = function(e) {
      if (!this.isBlank()) {
        var i = this.getRawOrdinalNumber(e.value), n = this._ordinalMeta.categories[i];
        return n == null ? "" : n + "";
      }
    }, t.prototype.count = function() {
      var e = Ka(this._mapper);
      return e[1] - e[0] + 1;
    }, t.prototype.getOrdinalMeta = function() {
      return this._ordinalMeta;
    }, t.type = "ordinal", t.decoratedMethods = {
      needTransform: function() {
        return this._mapper.needTransform();
      },
      contain: function(e) {
        return this._mapper.contain(this._getTickNumber(e)) && e >= 0 && e < this._ordinalMeta.categories.length;
      },
      normalize: function(e) {
        return this._mapper.normalize(this._getTickNumber(e));
      },
      scale: function(e) {
        return this.getRawOrdinalNumber(yr(this._mapper.scale(e)));
      },
      transformIn: function(e, i) {
        return this._mapper.transformIn(this._getTickNumber(e), i);
      },
      transformOut: function(e, i) {
        return this.getRawOrdinalNumber(this._mapper.transformOut(e, i));
      },
      getExtent: function() {
        return this._mapper.getExtent();
      },
      getExtentUnsafe: function(e, i) {
        return this._mapper.getExtentUnsafe(e, i);
      },
      /**
       * NOTICE: OrdinalScale extent should always originates from
       * `[0, ordinalMeta.categories.length - 1]`, regardless of min/max of `series.data`.
       * But settings like `xxxAxis.min/max` can still modify the extent.
       * It is handled by constructor of `ScaleRawExtentInfo`.
       */
      setExtent: function(e, i) {
        return this._mapper.setExtent(e, i);
      },
      setExtent2: function(e, i, n) {
        return this._mapper.setExtent2(e, i, n);
      }
    }, t;
  })(ze)
);
ze.registerClass(C1);
function lc(r, t, e, i) {
  for (var n = r.getTicks({
    expandToNicedExtent: !0
  }), a = [], o = r.getExtent(), s = 1; s < n.length; s++) {
    var u = n[s], l = n[s - 1];
    if (!(l.break || u.break)) {
      for (var f = 0, h = [], v = u.value - l.value, c = v / t, d = Ei(c); f < t - 1; ) {
        var p = ft(l.value + (f + 1) * c, d);
        p > o[0] && p < o[1] && h.push(p), f++;
      }
      var g = Qt();
      g && g.pruneTicksByBreak("auto", h, e, function(m) {
        return m;
      }, i, o), a.push(h);
    }
  }
  return a;
}
var _n = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i.type = "interval", i.parse = t.parse, e = e || {};
      var n = K0(i, e), a = sc(i, n, null);
      return i.brk = a.brk, i._cfg = {
        interval: 0,
        intervalPrecision: 2,
        intervalCount: void 0,
        niceExtent: void 0
      }, i;
    }
    return t.parse = function(e) {
      return e == null || e === "" ? NaN : Number(e);
    }, t.prototype.getConfig = function() {
      return J(this._cfg);
    }, t.prototype.setConfig = function(e) {
      var i = Ka(this);
      this._cfg = e = J(e), e.niceExtent == null && (e.niceExtent = i.slice()), e.intervalPrecision == null && (e.intervalPrecision = Ei(e.interval));
    }, t.prototype.getTicks = function(e) {
      e = e || {};
      var i = this._cfg, n = i.interval, a = Ka(this), o = i.niceExtent, s = i.intervalPrecision, u = Qt(), l = this.brk, f = u && l, h = [];
      if (!n)
        return h;
      if (e.breakTicks === "only_break" && f)
        return u.addBreaksToTicks(h, l.breaks, a), h;
      var v = 3e3;
      a[0] < o[0] && h.push({
        value: e.expandToNicedExtent ? ft(o[0] - n, s) : a[0]
      });
      for (var c = function(_, S) {
        return yr((S - _) / n);
      }, d = i.intervalCount, p = o[0], g = 0; ; g++) {
        if (d == null) {
          if (p > o[1] || !isFinite(p) || !isFinite(o[1]))
            break;
        } else {
          if (g > d)
            break;
          p = Vt(p, o[1]), g === d && (p = o[1]);
        }
        if (h.push({
          value: p
        }), p = ft(p + n, s), l) {
          var m = l.calcNiceTickMultiple(p, c);
          m >= 0 && (p = ft(p + m * n, s));
        }
        if (h.length > 0 && p === h[h.length - 1].value)
          break;
        if (h.length > v)
          return [];
      }
      var y = h.length ? h[h.length - 1].value : o[1];
      return a[1] > y && h.push({
        value: e.expandToNicedExtent ? ft(y + n, s) : a[1]
      }), f && u.pruneTicksByBreak(e.pruneByBreak, h, l.breaks, function(_) {
        return _.value;
      }, i.interval, a), f && e.breakTicks !== "none" && u.addBreaksToTicks(h, l.breaks, a), h;
    }, t.prototype.getMinorTicks = function(e) {
      return lc(this, e, Xs(this), this._cfg.interval);
    }, t.prototype.getLabel = function(e, i) {
      if (e == null)
        return "";
      var n = i && i.precision;
      n == null ? n = Vs(e.value) || 0 : n === "auto" && (n = this._cfg.intervalPrecision);
      var a = ft(e.value, n, !0);
      return n_(a);
    }, t.type = "interval", t;
  })(ze)
);
ze.registerClass(_n);
var iL = function(r, t, e, i) {
  for (; e < i; ) {
    var n = e + i >>> 1;
    r[n][1] < t ? e = n + 1 : i = n;
  }
  return e;
}, A1 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i.type = "time", i.parse = t.parse, i._locale = e.locale, i._useUTC = e.useUTC, i._interval = 0;
      var n = K0(i, e), a = sc(i, n, null);
      return i.brk = a.brk, i;
    }
    return t.prototype.getLabel = function(e) {
      return Eu(e.value, sp[mC(Aa(this._minLevelUnit))] || sp.second, this._useUTC, this._locale);
    }, t.prototype.getFormattedLabel = function(e, i, n) {
      return yC(e, i, n, this._locale, this._useUTC);
    }, t.prototype.getTicks = function(e) {
      e = e || {};
      var i = this._interval, n = Ka(this), a = Qt(), o = this.brk, s = a && o, u = [];
      if (!i)
        return u;
      var l = this._useUTC;
      if (s && e.breakTicks === "only_break")
        return Qt().addBreaksToTicks(u, o.breaks, n), u;
      u = fL(this._minLevelUnit, this._approxInterval, l, n, Fu(this), o);
      var f = se.length - 1, h = 0;
      return b(u, function(v) {
        v.time && (f = Math.min(f, st(se, v.time.upperTimeUnit)), h = Math.max(h, v.time.level));
      }), s && Qt().pruneTicksByBreak(e.pruneByBreak, u, o.breaks, function(v) {
        return v.value;
      }, this._approxInterval, n), s && e.breakTicks !== "none" && Qt().addBreaksToTicks(u, o.breaks, n, function(v) {
        for (var c = Math.max(st(se, mn(v.vmin, l)), st(se, mn(v.vmax, l))), d = 0, p = 0; p < se.length; p++)
          if (!D1(se[p], v.vmin, v.vmax, l)) {
            d = p;
            break;
          }
        var g = Math.min(d, f), m = Math.max(g, c);
        return {
          level: h,
          lowerTimeUnit: se[m],
          upperTimeUnit: se[g]
        };
      }), u;
    }, t.prototype.getMinorTicks = function(e) {
      return lc(this, e, Xs(this), this._interval);
    }, t.prototype.setTimeInterval = function(e) {
      this._interval = e.interval, this._approxInterval = e.approxInterval, this._minLevelUnit = e.minLevelUnit;
    }, t.parse = function(e) {
      return wt(e) ? Math.round(e) : +Rn(e);
    }, t.type = "time", t;
  })(ze)
), jo = [
  // Format                           interval
  ["second", Bv],
  ["minute", Nv],
  ["hour", Ca],
  ["quarter-day", Ca * 6],
  ["half-day", Ca * 12],
  ["day", Se * 1.2],
  ["half-week", Se * 3.5],
  ["week", Se * 7],
  ["month", Se * 31],
  ["quarter", Se * 95],
  ["half-year", op / 2],
  ["year", op]
  // 1Y
];
function D1(r, t, e, i) {
  return dh(new Date(t), r, i).getTime() === dh(new Date(e), r, i).getTime();
}
function nL(r, t) {
  return r /= Se, r > 16 ? 16 : r > 7.5 ? 7 : r > 3.5 ? 4 : r > 1.5 ? 2 : 1;
}
function aL(r) {
  var t = 30 * Se;
  return r /= t, r > 6 ? 6 : r > 3 ? 3 : r > 2 ? 2 : 1;
}
function oL(r) {
  return r /= Ca, r > 12 ? 12 : r > 6 ? 6 : r > 3.5 ? 4 : r > 2 ? 2 : 1;
}
function xg(r, t) {
  return r /= t ? Nv : Bv, r > 30 ? 30 : r > 20 ? 20 : r > 15 ? 15 : r > 10 ? 10 : r > 5 ? 5 : r > 2 ? 2 : 1;
}
function sL(r) {
  return ut(ov(r, !0), 1);
}
function uL(r, t, e) {
  var i = Math.max(0, st(se, t) - 1);
  return dh(new Date(r), se[i], e).getTime();
}
function lL(r, t) {
  var e = /* @__PURE__ */ new Date(0);
  e[r](1);
  var i = e.getTime();
  e[r](1 + t);
  var n = e.getTime() - i;
  return function(a, o) {
    return Math.max(0, Math.round((o - a) / n));
  };
}
function fL(r, t, e, i, n, a) {
  var o = 3e3, s = cC, u = 0;
  function l(E, z, k, X, H, G, Z) {
    for (var j = lL(H, E), K = z, nt = new Date(K); K < k && K <= i[1] && (Z.push({
      value: K
    }), !(u++ > o)); )
      if (nt[H](nt[X]() + E), K = nt.getTime(), a) {
        var ht = a.calcNiceTickMultiple(K, j);
        ht > 0 && (nt[H](nt[X]() + ht * E), K = nt.getTime());
      }
    Z.push({
      value: K,
      // extent[1] should be added; deduplication will be performed later.
      notAdd: K > i[1]
    });
  }
  function f(E, z, k) {
    var X = [], H = !z.length;
    if (!D1(Aa(E), i[0], i[1], e)) {
      H && (z = [{
        value: uL(i[0], E, e)
      }, {
        value: i[1]
      }]);
      for (var G = 0; G < z.length - 1; G++) {
        var Z = z[G].value, j = z[G + 1].value;
        if (Z !== j) {
          var K = void 0, nt = void 0, ht = void 0, Yt = !1;
          switch (E) {
            case "year":
              K = Math.max(1, Math.round(t / Se / 365)), nt = Q0(e), ht = _C(e);
              break;
            case "half-year":
            case "quarter":
            case "month":
              K = aL(t), nt = Vv(e), ht = J0(e);
              break;
            case "week":
            // PENDING If week is added. Ignore day.
            case "half-week":
            case "day":
              K = nL(t), nt = zv(e), ht = j0(e), Yt = !0;
              break;
            case "half-day":
            case "quarter-day":
            case "hour":
              K = oL(t), nt = Fv(e), ht = t_(e);
              break;
            case "minute":
              K = xg(t, !0), nt = Hv(e), ht = e_(e);
              break;
            case "second":
              K = xg(t, !1), nt = Gv(e), ht = r_(e);
              break;
            case "millisecond":
              K = sL(t), nt = Uv(e), ht = i_(e);
              break;
          }
          j >= i[0] && Z <= i[1] && l(K, Z, j, nt, ht, Yt, X), E === "year" && k.length > 1 && G === 0 && k.unshift({
            value: k[0].value - K
          });
        }
      }
      for (var G = 0; G < X.length; G++)
        k.push(X[G]);
    }
  }
  for (var h = [], v = [], c = 0, d = 0, p = 0; p < s.length; ++p) {
    var g = Aa(s[p]);
    if (gC(s[p])) {
      f(s[p], h[h.length - 1] || [], v);
      var m = s[p + 1] ? Aa(s[p + 1]) : null;
      if (g !== m) {
        if (v.length) {
          d = c, v.sort(function(E, z) {
            return E.value - z.value;
          });
          for (var y = [], _ = 0; _ < v.length; ++_) {
            var S = v[_].value;
            (_ === 0 || v[_ - 1].value !== S) && (y.push(v[_]), S >= i[0] && S <= i[1] && c++);
          }
          var x = n / t;
          if (c > x * 1.5 && d > x / 1.5 || (h.push(y), c > x || r === s[p]))
            break;
        }
        v = [];
      }
    }
  }
  for (var w = Bt(Y(h, function(E) {
    return Bt(E, function(z) {
      return z.value >= i[0] && z.value <= i[1] && !z.notAdd;
    });
  }), function(E) {
    return E.length > 0;
  }), T = w.length - 1, C = [], p = 0; p < w.length; ++p)
    for (var A = w[p], D = 0; D < A.length; ++D) {
      var M = mn(A[D].value, e);
      C.push({
        value: A[D].value,
        time: {
          level: T - p,
          upperTimeUnit: M,
          lowerTimeUnit: M
        }
      });
    }
  fv(C, Ab, null), C.sort(function(E, z) {
    return E.value - z.value;
  });
  var L = C[0], I = C[C.length - 1], P = mn(i[0], e), R = mn(i[1], e);
  return (!L || L.value > i[0]) && C.unshift({
    value: i[0],
    time: {
      level: 0,
      upperTimeUnit: P,
      lowerTimeUnit: P
    },
    notNice: !0
  }), (!I || I.value < i[1]) && C.push({
    value: i[1],
    time: {
      level: 0,
      upperTimeUnit: R,
      lowerTimeUnit: R
    },
    notNice: !0
  }), C;
}
var hL = function(r, t) {
  var e = r.getExtent();
  if (e[0] === e[1] && (e[0] -= Se, e[1] += Se), e[1] === -1 / 0 && e[0] === 1 / 0) {
    var i = /* @__PURE__ */ new Date();
    e[1] = +new Date(i.getFullYear(), i.getMonth(), i.getDate()), e[0] = e[1] - Se;
  }
  r.setExtent(e[0], e[1]);
  var n = uc(t.splitNumber, 10), a = Fu(r) / n, o = t.minInterval, s = t.maxInterval;
  o != null && a < o && (a = o), s != null && a > s && (a = s);
  var u = jo.length, l = Math.min(iL(jo, a, 0, u), u - 1), f = jo[l][1], h = jo[Math.max(l - 1, 0)][0];
  r.setTimeInterval({
    approxInterval: a,
    interval: f,
    minLevelUnit: h
  });
};
ze.registerClass(A1);
var ts = 0, es = 1, vL = 2, I1 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i.type = "log", i.parse = _n.parse, i.base = e.logBase || 10;
      var n = [], a = [], o = i._lookup = {
        from: n,
        to: a
      };
      n[ts] = n[es] = a[ts] = a[es] = NaN, x1(i, t.mapperMethods);
      var s = Qt(), u = e.breakOption, l = {
        lookup: o
      };
      return s && s.parseAxisBreakOptionInwardTransform(u, i, {
        noNegative: !0
      }, vL, l), i.powStub = new _n({
        breakParsed: l.original
      }), i.intervalStub = new _n({
        breakParsed: l.transformed
      }), w1(i, i.intervalStub), i;
    }
    return t.prototype.getTicks = function(e) {
      var i = this.base, n = this.powStub, a = Qt(), o = this.intervalStub, s = o.getExtent(), u = n.getExtent(), l = {
        lookup: {
          from: s,
          to: u
        }
      };
      return Y(o.getTicks(e || {}), function(f) {
        var h = f.value, v = sf(h, i, l), c;
        if (a) {
          var d = a.getTicksBreakOutwardTransform(this, f, Xs(n), this._lookup);
          d && (c = d.vBreak, v = d.tickVal);
        }
        return {
          value: v,
          break: c
        };
      }, this);
    }, t.prototype.getMinorTicks = function(e) {
      return lc(
        this,
        e,
        Xs(this.powStub),
        // NOTE: minor ticks are in the log scale value to visually hint users "logarithm".
        this.intervalStub.getConfig().interval
      );
    }, t.prototype.getLabel = function(e, i) {
      return this.intervalStub.getLabel(e, i);
    }, t.type = "log", t.mapperMethods = {
      needTransform: function() {
        return !0;
      },
      normalize: function(e) {
        return this.intervalStub.normalize(Jo(e, this.base));
      },
      scale: function(e) {
        return sf(this.intervalStub.scale(e), this.base, null);
      },
      transformIn: function(e, i) {
        return e = Jo(e, this.base), i && i.depth === ru ? e : this.intervalStub.transformIn(e, i);
      },
      transformOut: function(e, i) {
        var n = i ? i.depth : null;
        return wg.depth = n, bg.lookup = this._lookup, sf(n === ru ? e : this.intervalStub.transformOut(e, wg), this.base, bg);
      },
      contain: function(e) {
        return this.powStub.contain(e);
      },
      /**
       * NOTICE: The caller should ensure `start` and `end` are both non-negative.
       */
      setExtent: function(e, i) {
        this.setExtent2(xe, e, i);
      },
      setExtent2: function(e, i, n) {
        if (!(!bn(i, n) || i <= 0 || n <= 0)) {
          var a = Tg, o = Tg;
          if (e === xe) {
            var s = this._lookup;
            a = s.to, o = s.from;
          }
          this.powStub.setExtent2(e, a[ts] = i, a[es] = n);
          var u = this.base;
          this.intervalStub.setExtent2(e, o[ts] = Jo(i, u), o[es] = Jo(n, u));
        }
      },
      getFilter: function() {
        return {
          g: 0
        };
      },
      sanitize: function(e, i) {
        return bn(i[0], i[1]) && Me(e) && e <= 0 && (e = i[0]), e;
      },
      getDefaultStartValue: function() {
        return 1;
      },
      getExtent: function() {
        return this.powStub.getExtent();
      },
      getExtentUnsafe: function(e, i) {
        return i === null ? this.powStub.getExtentUnsafe(e, null) : this.intervalStub.getExtentUnsafe(e, i);
      }
    }, t;
  })(ze)
);
ze.registerClass(I1);
var wg = {}, bg = {}, Tg = [], L1 = {
  value: 1,
  category: 1,
  time: 1,
  log: 1
}, P1 = lt();
function cL(r) {
  var t = r.get("type");
  return (
    // In ec option, `xxxAxis.type` may be undefined.
    (t == null || !ie(L1, t) && !ze.getClass(t)) && (t = "value"), t
  );
}
function dL(r, t, e) {
  var i = Qt(), n;
  switch (i && (n = R1(r, t)), t) {
    case "category":
      return new C1({
        ordinalMeta: r.getOrdinalMeta ? r.getOrdinalMeta() : r.getCategories(),
        extent: Ze()
      });
    case "time":
      return new A1({
        locale: r.ecModel.getLocaleModel(),
        useUTC: r.ecModel.get("useUTC"),
        breakOption: n
      });
    case "log":
      return new I1({
        logBase: r.get("logBase"),
        breakOption: n
      });
    case "value":
      return new _n({
        breakOption: n
      });
    default:
      return new (ze.getClass(t) || _n)({});
  }
}
function pL(r, t, e) {
  var i = r.getExtentUnsafe(xe, null), n = i[0], a = i[1];
  return bn(n, a) ? n === t || a === t ? mL : n < t && a > t ? gL : Lh : Lh;
}
var gL = 1, mL = 2, Lh = 3;
function yL(r) {
  P1(r).noOnMyZero = !0;
}
function _L(r) {
  return P1(r).noOnMyZero;
}
function Hu(r) {
  var t = r.getLabelModel().get("formatter");
  if (r.type === "time") {
    var e = dC(t);
    return function(n, a) {
      return r.scale.getFormattedLabel(n, a, e);
    };
  } else {
    if (F(t))
      return function(n) {
        var a = r.scale.getLabel(n), o = t.replace("{value}", a ?? "");
        return o;
      };
    if (et(t)) {
      if (r.type === "category")
        return function(n, a) {
          return t(
            au(r, n),
            n.value - r.scale.getExtent()[0],
            null
            // Using `null` just for backward compat.
          );
        };
      var i = Qt();
      return function(n, a) {
        var o = null;
        return i && (o = i.makeAxisLabelFormatterParamBreak(o, n.break)), t(au(r, n), a, o);
      };
    } else
      return function(n) {
        return r.scale.getLabel(n);
      };
  }
}
function au(r, t) {
  var e = r.scale;
  return fe(e) ? e.getLabel(t) : t.value;
}
function fc(r) {
  var t = r.get("interval");
  return t ?? "auto";
}
function SL(r) {
  return r.type === "category" && fc(r.getLabelModel()) === 0;
}
function xL(r, t) {
  var e = {};
  return b(r.mapDimensionsAll(t), function(i) {
    e[WI(r, i)] = !0;
  }), ot(e);
}
function Cn(r) {
  return r === "middle" || r === "center";
}
function Qa(r) {
  return r.getShallow("show");
}
function R1(r, t, e) {
  var i = r.get("breaks", !0);
  if (i != null)
    return !Qt() || !wL(t) ? void 0 : i;
}
function wL(r) {
  return r !== "category";
}
function E1(r, t, e, i, n, a) {
  var o = Mn(r), s = o ? r.intervalStub : r;
  if (s.setExtent(i[0], i[1]), o) {
    var u = r.powStub, l = {
      depth: ru
    }, f = r.transformOut(i[0], l), h = r.transformOut(i[1], l), v = rL(e, i);
    t[0] && !v[0] && (f = n[0]), t[1] && !v[1] && (h = n[1]), u.setExtent(f, h);
  }
  s.setConfig(a);
}
function Gu(r, t) {
  return fe(r) ? r.getRawOrdinalNumber(t.value) : t.value;
}
function O1(r, t) {
  return fe(r) && !!t.get("boundaryGap");
}
var bL = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.needIncludeZero = function() {
      return !this.option.scale;
    }, r.prototype.getCoordSysModel = function() {
    }, r;
  })()
), TL = lv(), Ph = "|&", Vn = lt(), k1 = -2, ML = -1, CL = lt();
function B1(r, t) {
  var e = r.model, i = Vn(Nn(e.ecModel)).keyed, n = i && i.get(t);
  return n && n.get(e.uid);
}
function AL(r, t) {
  return V1(B1(r, t));
}
function DL(r, t) {
  var e = [];
  return N1(r.model.ecModel, function(i) {
    for (var n = 0; n < t.length; n++)
      t[n] && i.serByIdx[t[n].seriesIndex] && e.push(V1(i));
  }), e;
}
function N1(r, t) {
  var e = Vn(Nn(r)).keyed;
  e && e.each(function(i, n) {
    i.each(function(a, o) {
      t(a, n, o);
    });
  });
}
function V1(r) {
  return {
    liPosMinGap: r ? r.liPosMinGap : void 0
  };
}
function IL(r, t) {
  var e = r.model.ecModel, i = Vn(Nn(e)).axSer;
  i && hc(e, i.get(r.model.uid), t);
}
function z1(r, t, e) {
  var i = B1(r, t);
  i && hc(r.model.ecModel, i.sers, e);
}
function hc(r, t, e) {
  if (t)
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      r.isSeriesFiltered(n) || e(n);
    }
}
function LL(r, t, e) {
  var i = Vn(Nn(r)).keyed, n = i && i.get(t);
  n && n.each(function(a) {
    e(a.axis);
  });
}
function F1(r, t) {
  var e = r.model, i = Vn(Nn(e.ecModel)).keys;
  i && b(i.get(e.uid), function(n) {
    t(n);
  });
}
function PL(r) {
  var t = CL(Z_(r)), e = t.keyed || (t.keyed = Q());
  N1(r, function(i, n, a) {
    var o = e.get(n) || e.set(n, Q()), s = o.get(a) || o.set(a, {});
    i.metrics.liPosMinGap && H1.liPosMinGap(r, i, s);
  });
}
function RL(r, t) {
  H1[r] = t;
}
var H1 = {};
function Mg(r, t, e) {
  if (r) {
    var i = t.ecModel, n = Vn(Nn(i)), a = r.model.uid, o = n.axSer || (n.axSer = Q()), s = o.get(a) || o.set(a, []);
    s.push(t);
    var u = t.subType, l = t.getBaseAxis() === r, f = Eh.get(Rh(u, l, e)) || Eh.get(Rh(u, l, null));
    if (f) {
      var h = n.keyed || (n.keyed = Q()), v = n.keys || (n.keys = Q()), c = f.key, d = h.get(c) || h.set(c, Q()), p = d.get(a);
      p || (p = d.set(a, {
        axis: r,
        sers: [],
        serByIdx: []
      }), p.metrics = f.getMetrics(r), (v.get(a) || v.set(a, [])).push(c)), p.sers.push(t), p.serByIdx[t.seriesIndex] = t;
    }
  }
}
function Rh(r, t, e) {
  return r + Ph + W(t, !0) + Ph + (e || "");
}
function EL(r, t) {
  var e = Rh(t.seriesType, t.baseAxis, t.coordSysType);
  Eh.set(e, t), TL(r, function() {
    r.registerProcessor(r.PRIORITY.PROCESSOR.AXIS_STATISTICS, {
      // NOTE: Theoretically, `appendData` requires `dirtyOnOverallProgress: true` here to re-calculate them.
      // But this OVERALL_STAGE_TASK is applied to all series (no `getTargetSeries` specified),
      // `dirtyOnOverallProgress: true` can cause irrelevant series (e.g., series on geo)
      // to be re-rendered when `appendData` is called, which cause `appendData` meaningless,
      // thereby not setting `dirtyOnOverallProgress: true`.
      overallReset: PL
    });
  });
}
var Eh = Q(), OL = lt(), kL = 1, BL = 2, NL = 3, G1 = (
  /** @class */
  (function() {
    function r(t, e, i, n, a) {
      var o = fe(t), s = o ? e.getCategories().length : null, u;
      if (o) {
        var l = e.getCategories(!0);
        u = l && !l.length;
      }
      var f = i.slice();
      (nu(t) || Mn(t) || co(t)) && (qy(f, ea(t, e.get("dataMin", !0))), Ky(f, ea(t, e.get("dataMax", !0)))), Mb(f) || (f[0] = f[1] = NaN);
      var h = [], v = [!1, !1], c = e.get("min", !0);
      c === "dataMin" ? (h[0] = f[0], v[0] = !0) : (h[0] = ea(t, et(c) ? c({
        min: f[0],
        max: f[1]
      }) : c), v[0] = h[0] != null);
      var d = e.get("max", !0);
      d === "dataMax" ? (h[1] = f[1], v[1] = !0) : (h[1] = ea(t, et(d) ? d({
        min: f[0],
        max: f[1]
      }) : d), v[1] = h[1] != null);
      var p = VL(t, e), g = o ? null : f[1] - f[0] || Math.abs(f[0]);
      h[0] == null && (h[0] = o ? u ? f[0] : s ? 0 : NaN : f[0] - p[0] * g), h[1] == null && (h[1] = o ? u ? f[1] : s ? s - 1 : NaN : f[1] + p[1] * g), !_r(h[0]) && (h[0] = NaN), !_r(h[1]) && (h[1] = NaN);
      var m = u || Er(h[0]) || Er(h[1]) || o && !s, y = nu(t), _ = y && e.needIncludeZero && e.needIncludeZero();
      _ && (h[0] > 0 && h[1] > 0 && !v[0] && (h[0] = 0), h[0] < 0 && h[1] < 0 && !v[1] && (h[1] = 0));
      var S = !1;
      h[0] > h[1] && (h.reverse(), S = !0);
      var x = ea(t, e.get("startValue", !0)), w = x != null;
      !Me(x) && n && (x = t.getDefaultStartValue ? t.getDefaultStartValue() : 0), Me(x) && (w || !y || _) && (x < h[0] && !v[0] ? (h[0] = x, v[0] = !0) : x > h[1] && !v[1] && (h[1] = x, v[1] = !0));
      var T = this._i = {
        scale: t,
        dataMM: f,
        noZoomEffMM: h,
        zoomMM: [],
        fixMM: v,
        zoomFixMM: [!1, !1],
        startValue: x,
        isBlank: m,
        incl0: _,
        tggAxInv: S,
        ctnShp: a
      };
      Cg(T, h);
    }
    return r.prototype.makeNoZoom = function() {
      return this._i.noZoomEffMM.slice();
    }, r.prototype.makeFinal = function() {
      var t = this._i, e = t.zoomMM, i = t.noZoomEffMM, n = t.zoomFixMM, a = t.fixMM, o = {
        fixMM: a,
        zoomFixMM: n,
        isBlank: t.isBlank,
        incl0: t.incl0,
        tggAxInv: t.tggAxInv,
        ctnShp: t.ctnShp,
        effMM: i.slice()
      }, s = o.effMM;
      return e[0] != null && (s[0] = e[0], a[0] = n[0] = !0), e[1] != null && (s[1] = e[1], a[1] = n[1] = !0), Cg(t, s), o;
    }, r.prototype.makeRenderInfo = function() {
      return {
        startValue: this._i.startValue
      };
    }, r.prototype.setZoomMM = function(t, e) {
      this._i.zoomMM[t] = e;
    }, r;
  })()
);
function Cg(r, t) {
  var e = r.scale, i = r.dataMM;
  e.sanitize && (t[0] = e.sanitize(t[0], i), t[1] = e.sanitize(t[1], i), gs(t));
}
function ea(r, t) {
  return t == null ? null : Er(t) ? NaN : r.parse(t);
}
function VL(r, t) {
  var e;
  if (fe(r))
    e = [0, 0];
  else {
    var i = t.get("boundaryGap");
    typeof i == "boolean" && (i = null), e = N(i) ? i : [i, i];
  }
  return [Ag(e[0]), Ag(e[1])];
}
function Ag(r) {
  return mr(typeof r == "boolean" ? 0 : r, 1) || 0;
}
function U1(r) {
  var t = OL(r.scale);
  return t.extent || (t.extent = Ze()), t;
}
function zL(r, t) {
  U1(r).dimIdxInCoord = t.get(r.dim);
}
function W1(r, t) {
  var e = r.scale, i = r.model, n = r.dim;
  e.rawExtentInfo || FL(e, r, n, i, t);
}
function FL(r, t, e, i, n) {
  var a = U1(t), o = a.extent, s = !1;
  IL(t, function(f) {
    if (f.boxCoordinateSystem) {
      var h = s_(f).coord, v = a.dimIdxInCoord;
      if (v >= 0) {
        if (N(h)) {
          var c = h[v];
          c != null && !N(c) && bb(o, r.parse(c));
        }
      }
    } else if (f.coordinateSystem) {
      var d = f.getData();
      if (d) {
        var p = r.getFilter ? r.getFilter() : null;
        b(xL(d, e), function(g) {
          Tb(o, d.getApproximateExtent(g, p));
        });
      }
      f.__requireStartValue && f.__requireStartValue(t) && (s = !0);
    }
  });
  var u = UL(r, t, i), l = new G1(r, i, o, s, u);
  Y1(r, l, n), a.extent = null;
}
function HL(r, t) {
  var e = r.scale;
  Y1(e, new G1(e, r.model, t, !1, !1), NL);
}
function Y1(r, t, e) {
  r.rawExtentInfo = t, t.from = e;
}
function GL(r, t) {
  vc.set(r, t);
}
var vc = Q();
function X1(r, t, e, i, n) {
  r.rawExtentInfo || HL({
    scale: r,
    model: t
  }, Ze());
  var a = r.rawExtentInfo.makeFinal(), o = a.effMM;
  return r.setExtent(o[0], o[1]), r.setBlank(a.isBlank), i && a.tggAxInv && e && !e.get("legacyMinMaxDontInverseAxis") && (i.inverse = !i.inverse), a;
}
function UL(r, t, e) {
  var i = O1(r, e), n = e.get("containShape", !0);
  if (n == null && !i && (n = !0), !n)
    return !1;
  var a = !1;
  return F1(t, function(o) {
    a = !!vc.get(o) || a;
  }), a;
}
function WL(r, t, e, i) {
  if (e.ctnShp) {
    var n;
    if (F1(r, function(s) {
      var u = vc.get(s);
      if (u) {
        var l = u(r, i);
        l && (n = n || [0, 0], qy(n, l[0]), Ky(n, l[1]), yL(r));
      }
    }), !!n) {
      var a = t.getExtent();
      if (fe(t))
        r.onBand || t.setExtent2(qa, Vt(a[0], a[0] + n[0]), ut(a[1], a[1] + n[1]));
      else {
        var o = a.slice();
        e.zoomFixMM[0] || (o[0] = Vt(o[0], t.transformOut(t.transformIn(o[0], null) + n[0], null))), e.zoomFixMM[1] || (o[1] = ut(o[1], t.transformOut(t.transformIn(o[1], null) + n[1], null))), (o[0] < a[0] || o[1] > a[1]) && t.setExtent2(qa, o[0], o[1]);
      }
    }
  }
}
function Dg(r, t) {
  var e = Mn(r), i = e ? r.intervalStub : r, n = t.fixMinMax || [], a = e ? r.getExtent() : null, o = i.getExtent(), s = T1(o, n, t.rawExtentResult);
  i.setExtent(s[0], s[1]), s = i.getExtent();
  var u = e ? XL(i, t) : YL(i, t), l = u.intervalPrecision, f = u.interval, h = t.userInterval;
  h != null && (u.interval = h, u.intervalPrecision = Ei(h)), n[0] || (s[0] = ft(Ii(s[0] / f) * f, l)), n[1] || (s[1] = ft(Ln(s[1] / f) * f, l)), h != null && (u.niceExtent = s.slice()), E1(r, n, o, s, a, u);
}
function YL(r, t) {
  var e = uc(t.splitNumber, 5), i = Fu(r), n = t.minInterval, a = t.maxInterval, o = ov(i / e, !0);
  n != null && o < n && (o = n), a != null && o > a && (o = a);
  var s = Ei(o), u = r.getExtent(), l = [ft(Ln(u[0] / o) * o, s), ft(Ii(u[1] / o) * o, s)];
  return {
    interval: o,
    intervalPrecision: s,
    niceExtent: l
  };
}
function XL(r, t) {
  var e = uc(t.splitNumber, 10), i = r.getExtent(), n = Fu(r), a = ut(Hy(n), 1), o = e / n * a;
  o <= 0.5 && (a *= 10);
  var s = Ei(a), u = [ft(Ln(i[0] / a) * a, s), ft(Ii(i[1] / a) * a, s)];
  return {
    intervalPrecision: s,
    interval: a,
    niceExtent: u
  };
}
function Ig(r) {
  var t = r.scale, e = r.model, i = e.axis, n = e.ecModel;
  ZL(t, e, i, n);
}
function ZL(r, t, e, i, n) {
  var a = X1(r, t, i, e), o = nu(r) || co(r);
  $L(r, {
    splitNumber: t.get("splitNumber"),
    fixMinMax: a.fixMM,
    userInterval: t.get("interval"),
    minInterval: o ? t.get("minInterval") : null,
    maxInterval: o ? t.get("maxInterval") : null,
    rawExtentResult: a
  }), e && i && WL(e, r, a, i);
}
function $L(r, t) {
  qL[r.type](r, t);
}
var qL = {
  interval: Dg,
  log: Dg,
  time: hL,
  ordinal: Pt
}, Lg = [], KL = {
  registerPreprocessor: h1,
  registerProcessor: v1,
  registerPostInit: yI,
  registerPostUpdate: _I,
  registerUpdateLifecycle: rc,
  registerAction: Bi,
  registerCoordinateSystem: SI,
  registerLayout: xI,
  registerVisual: Ni,
  registerTransform: bI,
  registerLoading: c1,
  registerMap: wI,
  registerImpl: SD,
  PRIORITY: hI,
  ComponentModel: dt,
  ComponentView: Oe,
  SeriesModel: rr,
  ChartView: cr,
  // TODO Use ComponentModel and SeriesModel instead of Constructor
  registerComponentModel: function(r) {
    dt.registerClass(r);
  },
  registerComponentView: function(r) {
    Oe.registerClass(r);
  },
  registerSeriesModel: function(r) {
    rr.registerClass(r);
  },
  registerChartView: function(r) {
    cr.registerClass(r);
  },
  registerCustomSeries: function(r, t) {
  },
  registerSubTypeDefaulter: function(r, t) {
    dt.registerSubTypeDefaulter(r, t);
  },
  registerPainter: function(r, t) {
    Xw(r, t);
  }
};
function Sr(r) {
  if (N(r)) {
    b(r, function(t) {
      Sr(t);
    });
    return;
  }
  st(Lg, r) >= 0 || (Lg.push(r), et(r) && (r = {
    install: r
  }), r.install(KL));
}
var QL = lt(), La = lt(), ke = {
  estimate: 1,
  determine: 2
};
function ou(r) {
  return {
    out: {
      noPxChangeTryDetermine: []
    },
    kind: r
  };
}
function JL(r, t) {
  var e = r.getLabelModel().get("customValues");
  if (e) {
    var i = r.scale;
    return {
      labels: Y(Z1(e, i), function(n, a) {
        return {
          formattedLabel: Hu(r)(n, a),
          rawLabel: i.getLabel(n),
          tick: n
        };
      })
    };
  }
  return r.type === "category" ? t2(r, t) : r2(r);
}
function jL(r, t, e) {
  var i = r.scale, n = r.getTickModel().get("customValues");
  return n ? {
    ticks: Z1(n, i)
  } : r.type === "category" ? e2(r, t) : {
    ticks: i.getTicks(e)
  };
}
function Z1(r, t) {
  var e = t.getExtent(), i = [];
  return b(r, function(n) {
    n = t.parse(n), n >= e[0] && n <= e[1] && i.push(n);
  }), fv(i, Db, null), Pe(i), Y(i, function(n) {
    return {
      value: n
    };
  });
}
function t2(r, t) {
  var e = r.getLabelModel(), i = $1(r, e, t);
  return !e.get("show") || r.scale.isBlank() ? {
    labels: []
  } : i;
}
function $1(r, t, e) {
  var i = n2(r), n = fc(t), a = e.kind === ke.estimate;
  if (!a) {
    var o = K1(i, n);
    if (o)
      return o;
  }
  var s, u;
  et(n) ? s = su(r, n, !1) : (u = n === "auto" ? a2(r, e) : n, s = su(r, u, !1));
  var l = {
    labels: s,
    labelCategoryInterval: u
  };
  return a ? e.out.noPxChangeTryDetermine.push(function() {
    return Oh(i, n, l), !0;
  }) : Oh(i, n, l), l;
}
function e2(r, t) {
  var e = i2(r), i = fc(t), n = K1(e, i);
  if (n)
    return n;
  var a, o;
  if ((!t.get("show") || r.scale.isBlank()) && (a = []), et(i))
    a = su(r, i, !0);
  else if (i === "auto") {
    var s = $1(r, r.getLabelModel(), ou(ke.determine));
    o = s.labelCategoryInterval, a = Y(s.labels, function(u) {
      return u.tick;
    });
  } else
    o = i, a = su(r, o, !0);
  return Oh(e, i, {
    ticks: a,
    tickCategoryInterval: o
  });
}
function r2(r) {
  var t = r.scale.getTicks(), e = Hu(r);
  return {
    labels: Y(t, function(i, n) {
      return {
        formattedLabel: e(i, n),
        rawLabel: r.scale.getLabel(i),
        tick: i
      };
    })
  };
}
var i2 = q1("axisTick"), n2 = q1("axisLabel");
function q1(r) {
  return function(e) {
    return La(e)[r] || (La(e)[r] = {
      list: []
    });
  };
}
function K1(r, t) {
  for (var e = 0; e < r.list.length; e++)
    if (r.list[e].key === t)
      return r.list[e].value;
}
function Oh(r, t, e) {
  return r.list.push({
    key: t,
    value: e
  }), e;
}
function a2(r, t) {
  if (t.kind === ke.estimate) {
    var e = r.calculateCategoryInterval(t);
    return t.out.noPxChangeTryDetermine.push(function() {
      return La(r).autoInterval = e, !0;
    }), e;
  }
  var i = La(r).autoInterval;
  return i ?? (La(r).autoInterval = r.calculateCategoryInterval(t));
}
function o2(r, t) {
  var e = t.kind, i = u2(r), n = Hu(r), a = (i.axisRotate - i.labelRotate) / 180 * Math.PI, o = r.scale, s = o.getExtent(), u = o.count();
  if (s[1] - s[0] < 1)
    return 0;
  var l = 1, f = 40;
  u > f && (l = Math.max(1, Math.floor(u / f)));
  for (var h = s[0], v = r.dataToCoord(h + 1) - r.dataToCoord(h), c = Math.abs(v * Math.cos(a)), d = Math.abs(v * Math.sin(a)), p = 0, g = 0; h <= s[1]; h += l) {
    var m = 0, y = 0, _ = ky(n({
      value: h
    }), i.font, "center", "top");
    m = _.width * 1.3, y = _.height * 1.3, p = Math.max(p, m, 7), g = Math.max(g, y, 7);
  }
  var S = p / c, x = g / d;
  isNaN(S) && (S = 1 / 0), isNaN(x) && (x = 1 / 0);
  var w = Math.max(0, Math.floor(Math.min(S, x)));
  if (e === ke.estimate)
    return t.out.noPxChangeTryDetermine.push(q(s2, null, r, w, u)), w;
  var T = Q1(r, w, u);
  return T ?? w;
}
function s2(r, t, e) {
  return Q1(r, t, e) == null;
}
function Q1(r, t, e) {
  var i = QL(r.model), n = r.getExtent(), a = i.lastAutoInterval, o = i.lastTickCount;
  if (a != null && o != null && Math.abs(a - t) <= 1 && Math.abs(o - e) <= 1 && a > t && i.axisExtent0 === n[0] && i.axisExtent1 === n[1])
    return a;
  i.lastTickCount = e, i.lastAutoInterval = t, i.axisExtent0 = n[0], i.axisExtent1 = n[1];
}
function u2(r) {
  var t = r.getLabelModel();
  return {
    axisRotate: r.getRotate ? r.getRotate() : r.isHorizontal && !r.isHorizontal() ? 90 : 0,
    labelRotate: t.get("rotate") || 0,
    font: t.getFont()
  };
}
function su(r, t, e) {
  var i = Hu(r), n = r.scale, a = [], o = et(t);
  return M1(n, o ? 0 : t, function(s, u) {
    var l = n.getLabel(s);
    if (o) {
      var f = !!t(s.value, l);
      if (s.offInterval = !f, !f && !u)
        return;
    }
    a.push(e ? s : {
      formattedLabel: i(s),
      rawLabel: l,
      tick: s
    });
  }), a;
}
var l2 = 0.8;
function Gr(r, t) {
  t = t || {};
  var e = {
    w: NaN,
    w2: NaN
  }, i = r.scale, n = t.fromStat, a = t.min, o = JI(i);
  Me(o) || (o = NaN);
  var s = r.getExtent(), u = Ct(s[1] - s[0]);
  return fe(i) ? f2(e, r, o, u) : n && h2(e, r, o, u, n), a != null && (e.w = Me(e.w) ? ut(a, e.w) : a), e;
}
function f2(r, t, e, i) {
  var n = t.onBand, a = e + (n ? 1 : 0);
  a === 0 && (a = 1), r.w = i / a, !n && e && i && (r.w2 = r.w * e / i);
}
function h2(r, t, e, i, n) {
  var a = !1, o = -1 / 0;
  b(n.key ? [AL(t, n.key)] : DL(t, n.sers || []), function(s) {
    var u = s.liPosMinGap;
    u != null && (u > 0 ? (u > o && (o = u), a = !1) : u === k1 && (a = !0));
  }), Me(e) && e > 0 && Me(o) ? (r.w = i / e * o, r.w2 = o) : a && (r.w = i * l2, r.w2 = r.w * e / i);
}
var Pg = [0, 1], v2 = (
  /** @class */
  (function() {
    function r(t, e, i) {
      this.onBand = !1, this.inverse = !1, this.dim = t, this.scale = e, this._extent = i || [0, 0];
    }
    return r.prototype.contain = function(t) {
      var e = this._extent, i = Math.min(e[0], e[1]), n = Math.max(e[0], e[1]);
      return t >= i && t <= n;
    }, r.prototype.containData = function(t) {
      return this.scale.contain(this.scale.parse(t));
    }, r.prototype.getExtent = function() {
      return this._extent.slice();
    }, r.prototype.setExtent = function(t, e) {
      var i = this._extent;
      i[0] = t, i[1] = e;
    }, r.prototype.dataToCoord = function(t, e) {
      var i = this.scale;
      return t = i.normalize(i.parse(t)), yt(t, Pg, Rg(this), e);
    }, r.prototype.coordToData = function(t, e) {
      var i = yt(t, Rg(this), Pg, e);
      return this.scale.scale(i);
    }, r.prototype.pointToData = function(t, e) {
    }, r.prototype.getTicksCoords = function(t) {
      t = t || {};
      var e = t.tickModel || this.getTickModel(), i = jL(this, e, {
        breakTicks: t.breakTicks,
        pruneByBreak: t.pruneByBreak
      }), n = Y(i.ticks, function(s) {
        return {
          coord: this.dataToCoord(Gu(this.scale, s)),
          tick: s
        };
      }, this), a = e.get("alignWithLabel"), o = c2(this, n, a);
      return Y(n, function(s) {
        return {
          coord: s.coord,
          tickValue: s.tick.value,
          onBand: o
        };
      });
    }, r.prototype.getMinorTicksCoords = function() {
      if (fe(this.scale))
        return [];
      var t = this.model.getModel("minorTick"), e = t.get("splitNumber");
      e > 0 && e < 100 || (e = 5);
      var i = this.scale.getMinorTicks(e), n = Y(i, function(a) {
        return Y(a, function(o) {
          return {
            coord: this.dataToCoord(o),
            tickValue: o
          };
        }, this);
      }, this);
      return n;
    }, r.prototype.getViewLabels = function(t) {
      return t = t || ou(ke.determine), JL(this, t).labels;
    }, r.prototype.getLabelModel = function() {
      return this.model.getModel("axisLabel");
    }, r.prototype.getTickModel = function() {
      return this.model.getModel("axisTick");
    }, r.prototype.getBandWidth = function() {
      return Gr(this, {
        min: 1
      }).w;
    }, r.prototype.calculateCategoryInterval = function(t) {
      return t = t || ou(ke.determine), o2(this, t);
    }, r;
  })()
);
function Rg(r) {
  var t = r.getExtent();
  if (r.onBand) {
    var e = t[1] - t[0], i = e / r.scale.count() / 2;
    t[0] += i, t[1] -= i;
  }
  return t;
}
function c2(r, t, e) {
  var i = t.length;
  if (!r.onBand || e || !i)
    return !1;
  var n = Gr(r).w;
  if (!n)
    return !1;
  b(t, function(s) {
    s.coord -= n / 2;
  });
  var a = r.scale.getExtent(), o = t[i - 1];
  return o.tick.offInterval && t.pop(), t.push({
    coord: o.coord + n,
    tick: {
      value: a[1] + 1
    }
  }), !0;
}
var Eg = ["label", "labelLine", "layoutOption", "priority", "defaultAttr", "marginForce", "minMarginForce", "marginDefault", "suggestIgnore"], d2 = 1, uu = 2, J1 = d2 | uu;
function lu(r, t, e) {
  e = e || J1, t ? r.dirty |= e : r.dirty &= ~e;
}
function j1(r, t) {
  return t = t || J1, r.dirty == null || !!(r.dirty & t);
}
function ir(r) {
  if (r)
    return j1(r) && p2(r, r.label, r), r;
}
function p2(r, t, e) {
  var i = t.getComputedTransform();
  r.transform = Pv(r.transform, i);
  var n = r.localRect = Ga(r.localRect, t.getBoundingRect()), a = t.style, o = a.margin, s = e && e.marginForce, u = e && e.minMarginForce, l = e && e.marginDefault, f = a.__marginType;
  f == null && l && (o = l, f = fn.textMargin);
  for (var h = 0; h < 4; h++)
    uf[h] = f === fn.minMargin && u && u[h] != null ? u[h] : s && s[h] != null ? s[h] : o ? o[h] : 0;
  f === fn.textMargin && Ws(n, uf, !1, !1);
  var v = r.rect = Ga(r.rect, n);
  return i && v.applyTransform(i), f === fn.minMargin && Ws(v, uf, !1, !1), r.axisAligned = Lv(i), (r.label = r.label || {}).ignore = t.ignore, lu(r, !1), lu(r, !0, uu), r;
}
var uf = [0, 0, 0, 0];
function g2(r, t, e) {
  return r.transform = Pv(r.transform, e), r.localRect = Ga(r.localRect, t), r.rect = Ga(r.rect, t), e && r.rect.applyTransform(e), r.axisAligned = Lv(e), r.obb = void 0, (r.label = r.label || {}).ignore = !1, r;
}
function m2(r, t) {
  if (r) {
    r.label.x += t.x, r.label.y += t.y, r.label.markRedraw();
    var e = r.transform;
    e && (e[4] += t.x, e[5] += t.y);
    var i = r.rect;
    i && (i.x += t.x, i.y += t.y);
    var n = r.obb;
    n && n.fromBoundingRect(r.localRect, e);
  }
}
function Og(r, t) {
  for (var e = 0; e < Eg.length; e++) {
    var i = Eg[e];
    r[i] == null && (r[i] = t[i]);
  }
  return ir(r);
}
function kg(r) {
  var t = r.obb;
  return (!t || j1(r, uu)) && (r.obb = t = t || new O0(), t.fromBoundingRect(r.localRect, r.transform), lu(r, !1, uu)), t;
}
function y2(r) {
  var t = [];
  r.sort(function(l, f) {
    return (f.suggestIgnore ? 1 : 0) - (l.suggestIgnore ? 1 : 0) || f.priority - l.priority;
  });
  function e(l) {
    if (!l.ignore) {
      var f = l.ensureState("emphasis");
      f.ignore == null && (f.ignore = !1);
    }
    l.ignore = !0;
  }
  for (var i = 0; i < r.length; i++) {
    var n = ir(r[i]);
    if (!n.label.ignore) {
      for (var a = n.label, o = n.labelLine, s = !1, u = 0; u < t.length; u++)
        if (cc(n, t[u], null, {
          touchThreshold: 0.05
        })) {
          s = !0;
          break;
        }
      s ? (e(a), o && e(o)) : t.push(n);
    }
  }
}
function cc(r, t, e, i) {
  return !r || !t || r.label && r.label.ignore || t.label && t.label.ignore || !r.rect.intersect(t.rect, e, i) ? !1 : r.axisAligned && t.axisAligned ? !0 : kg(r).intersect(kg(t), e, i);
}
function _2(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel"), i = e.length;
  if (i === 1) {
    var n = Tn(r, t, e[0]);
    return n != null ? n + "" : null;
  } else if (i) {
    for (var a = [], o = 0; o < e.length; o++)
      a.push(Tn(r, t, e[o]));
    return a.join(" ");
  }
}
function S2(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel");
  if (!N(t))
    return t + "";
  for (var i = [], n = 0; n < e.length; n++) {
    var a = r.getDimensionIndex(e[n]);
    a >= 0 && i.push(t[a]);
  }
  return i.join(" ");
}
var x2 = typeof Float32Array !== On ? Float32Array : void 0, w2 = typeof Float64Array !== On ? Float64Array : void 0;
function lf(r) {
  return dc({
    ctor: x2
  }, r).arr;
}
function dc(r, t) {
  var e = r.arr, i = r.ctor;
  if (t > vd && (t = vd), !e || r.typed && e.length < t) {
    var n = void 0;
    if (i)
      try {
        n = new i(t), r.typed = !0, e && n.set(e);
      } catch {
      }
    if (!n && (n = [], r.typed = !1, e))
      for (var a = 0, o = e.length; a < o; a++)
        n[a] = e[a];
    r.arr = n;
  }
  return r;
}
function b2(r, t, e, i, n) {
  var a = r.getArea(), o = a.x, s = a.y, u = a.width, l = a.height, f = e.get(["lineStyle", "width"]) || 0;
  o -= f / 2, s -= f / 2, u += f, l += f, u = Math.ceil(u), o !== Math.floor(o) && (o = Math.floor(o), u++);
  var h = new _t({
    shape: {
      x: o,
      y: s,
      width: u,
      height: l
    }
  });
  return h;
}
function T2(r, t, e) {
  var i = r.getArea(), n = ft(i.r0, 1), a = ft(i.r, 1), o = new kn({
    shape: {
      cx: ft(r.cx, 1),
      cy: ft(r.cy, 1),
      r0: n,
      r: a,
      startAngle: i.startAngle,
      endAngle: i.endAngle,
      clockwise: i.clockwise
    }
  });
  return o;
}
function M2(r, t, e, i, n) {
  if (r) {
    if (r.type === "polar")
      return T2(r);
    if (r.type === "cartesian2d")
      return b2(r, t, e);
  } else return null;
  return null;
}
function kh(r, t) {
  return r.type === t;
}
function Bg(r) {
  var t = r.dimensions;
  return t[0] === "lng" && t[1] === "lat" && !!r.getViewRect;
}
var C2 = {
  average: function(r) {
    for (var t = 0, e = 0, i = 0; i < r.length; i++)
      isNaN(r[i]) || (t += r[i], e++);
    return e === 0 ? NaN : t / e;
  },
  sum: function(r) {
    for (var t = 0, e = 0; e < r.length; e++)
      t += r[e] || 0;
    return t;
  },
  max: function(r) {
    for (var t = -1 / 0, e = 0; e < r.length; e++)
      r[e] > t && (t = r[e]);
    return isFinite(t) ? t : NaN;
  },
  min: function(r) {
    for (var t = 1 / 0, e = 0; e < r.length; e++)
      r[e] < t && (t = r[e]);
    return isFinite(t) ? t : NaN;
  },
  // TODO
  // Median
  nearest: function(r) {
    return r[0];
  }
}, A2 = function(r) {
  return Math.round(r.length / 2);
};
function D2(r) {
  return {
    seriesType: r,
    // FIXME:TS never used, so comment it
    // modifyOutputEnd: true,
    reset: function(t, e, i) {
      var n = t.getData(), a = t.get("sampling"), o = t.coordinateSystem, s = n.count();
      if (s > 10 && o.type === "cartesian2d" && a) {
        var u = o.getBaseAxis(), l = o.getOtherAxis(u), f = u.getExtent(), h = i.getDevicePixelRatio(), v = Math.abs(f[1] - f[0]) * (h || 1), c = Math.round(s / v);
        if (isFinite(c) && c > 1) {
          a === "lttb" ? t.setData(n.lttbDownSample(n.mapDimension(l.dim), 1 / c)) : a === "minmax" && t.setData(n.minmaxDownSample(n.mapDimension(l.dim), 1 / c));
          var d = void 0;
          F(a) ? d = C2[a] : et(a) && (d = a), d && t.setData(n.downSample(n.mapDimension(l.dim), 1 / c, d, A2));
        }
      }
    }
  };
}
var I2 = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e, i, n, a, o) {
      var s = r.call(this, e, i, n) || this;
      return s.index = 0, s.type = a || "value", s.position = o || "bottom", s;
    }
    return t.prototype.isHorizontal = function() {
      var e = this.position;
      return e === "top" || e === "bottom";
    }, t.prototype.getGlobalExtent = function(e) {
      var i = this.getExtent();
      return i[0] = this.toGlobalCoord(i[0]), i[1] = this.toGlobalCoord(i[1]), e && i[0] > i[1] && i.reverse(), i;
    }, t.prototype.pointToData = function(e, i) {
      return this.coordToData(this.toLocalCoord(e[this.dim === "x" ? 0 : 1]), i);
    }, t.prototype.setCategorySortInfo = function(e) {
      if (this.type !== "category")
        return !1;
      this.model.option.categorySortInfo = e, this.scale.setSortInfo(e);
    }, t;
  })(v2)
), L2 = null;
function Uu() {
  return L2;
}
var P2 = "expandAxisBreak", Pr = Math.PI, R2 = [[1, 2, 1, 2], [5, 3, 5, 3], [8, 3, 8, 3]], E2 = [[0, 1, 0, 1], [0, 3, 0, 3], [0, 3, 0, 3]], Oi = lt(), tS = lt(), eS = (
  /** @class */
  (function() {
    function r(t) {
      this.recordMap = {}, this.resolveAxisNameOverlap = t;
    }
    return r.prototype.ensureRecord = function(t) {
      var e = t.axis.dim, i = t.componentIndex, n = this.recordMap, a = n[e] || (n[e] = []);
      return a[i] || (a[i] = {
        ready: {}
      });
    }, r;
  })()
);
function O2(r, t, e, i) {
  var n = e.axis, a = t.ensureRecord(e), o = [], s, u = pc(r.axisName) && Cn(r.nameLocation);
  b(i, function(d) {
    var p = ir(d);
    if (!(!p || p.label.ignore)) {
      o.push(p);
      var g = a.transGroup;
      u && (g.transform ? no(ra, g.transform) : io(ra), p.transform && _a(ra, ra, p.transform), it.copy(rs, p.localRect), rs.applyTransform(ra), s ? s.union(rs) : it.copy(s = new it(0, 0, 0, 0), rs));
    }
  });
  var l = Math.abs(a.dirVec.x) > 0.1 ? "x" : "y", f = a.transGroup[l];
  if (o.sort(function(d, p) {
    return Math.abs(d.label[l] - f) - Math.abs(p.label[l] - f);
  }), u && s) {
    var h = n.getExtent(), v = Math.min(h[0], h[1]), c = Math.max(h[0], h[1]) - v;
    s.union(new it(v, 0, c, 1));
  }
  a.stOccupiedRect = s, a.labelInfoList = o;
}
var ra = Qe(), rs = new it(0, 0, 0, 0), rS = function(r, t, e, i, n, a) {
  if (Cn(r.nameLocation)) {
    var o = a.stOccupiedRect;
    o && iS(g2({}, o, a.transGroup.transform), i, n);
  } else
    nS(a.labelInfoList, a.dirVec, i, n);
};
function iS(r, t, e) {
  var i = new gt();
  cc(r, t, i, {
    direction: Math.atan2(e.y, e.x),
    bidirectional: !1,
    touchThreshold: 0.05
  }) && m2(t, i);
}
function nS(r, t, e, i) {
  for (var n = gt.dot(i, t) >= 0, a = 0, o = r.length; a < o; a++) {
    var s = r[n ? a : o - 1 - a];
    s.label.ignore || iS(s, e, i);
  }
}
var Vr = (
  /** @class */
  (function() {
    function r(t, e, i, n) {
      this.group = new kt(), this._axisModel = t, this._api = e, this._local = {}, this._shared = n || new eS(rS), this._resetCfgDetermined(i);
    }
    return r.prototype.updateCfg = function(t) {
      var e = this._cfg.raw;
      e.position = t.position, e.labelOffset = t.labelOffset, this._resetCfgDetermined(e);
    }, r.prototype.__getRawCfg = function() {
      return this._cfg.raw;
    }, r.prototype._resetCfgDetermined = function(t) {
      var e = this._axisModel, i = e.getDefaultOption ? e.getDefaultOption() : {}, n = W(t.axisName, e.get("name")), a = e.get("nameMoveOverlap");
      (a == null || a === "auto") && (a = W(t.defaultNameMoveOverlap, !0));
      var o = {
        raw: t,
        position: t.position,
        rotation: t.rotation,
        nameDirection: W(t.nameDirection, 1),
        tickDirection: W(t.tickDirection, 1),
        labelDirection: W(t.labelDirection, 1),
        labelOffset: W(t.labelOffset, 0),
        silent: W(t.silent, !0),
        axisName: n,
        nameLocation: vn(e.get("nameLocation"), i.nameLocation, "end"),
        shouldNameMoveOverlap: pc(n) && a,
        optionHideOverlap: e.get(["axisLabel", "hideOverlap"]),
        showMinorTicks: e.get(["minorTick", "show"])
      };
      this._cfg = o;
      var s = new kt({
        x: o.position[0],
        y: o.position[1],
        rotation: o.rotation
      });
      s.updateTransform(), this._transformGroup = s;
      var u = this._shared.ensureRecord(e);
      u.transGroup = this._transformGroup, u.dirVec = new gt(Math.cos(-o.rotation), Math.sin(-o.rotation));
    }, r.prototype.build = function(t, e) {
      var i = this;
      return t || (t = {
        axisLine: !0,
        axisTickLabelEstimate: !1,
        axisTickLabelDetermine: !0,
        axisName: !0
      }), b(k2, function(n) {
        t[n] && B2[n](i._cfg, i._local, i._shared, i._axisModel, i.group, i._transformGroup, i._api, e || {});
      }), this;
    }, r.innerTextLayout = function(t, e, i) {
      var n = Fy(e - t), a, o;
      return zs(n) ? (o = i > 0 ? "top" : "bottom", a = "center") : zs(n - Pr) ? (o = i > 0 ? "bottom" : "top", a = "center") : (o = "middle", n > 0 && n < Pr ? a = i > 0 ? "right" : "left" : a = i > 0 ? "left" : "right"), {
        rotation: n,
        textAlign: a,
        textVerticalAlign: o
      };
    }, r.makeAxisEventDataBase = function(t) {
      var e = {
        componentType: t.mainType,
        componentIndex: t.componentIndex
      };
      return e[t.mainType + "Index"] = t.componentIndex, e;
    }, r.isLabelSilent = function(t) {
      var e = t.get("tooltip");
      return t.get("silent") || !(t.get("triggerEvent") || e && e.show);
    }, r;
  })()
), k2 = ["axisLine", "axisTickLabelEstimate", "axisTickLabelDetermine", "axisName"], B2 = {
  axisLine: function(r, t, e, i, n, a, o) {
    var s = i.get(["axisLine", "show"]);
    if (s === "auto" && (s = !0, r.raw.axisLineAutoShow != null && (s = !!r.raw.axisLineAutoShow)), !!s) {
      var u = i.axis.getExtent(), l = a.transform, f = [u[0], 0], h = [u[1], 0], v = f[0] > h[0];
      l && (be(f, f, l), be(h, h, l));
      var c = O({
        lineCap: "round"
      }, i.getModel(["axisLine", "lineStyle"]).getLineStyle()), d = {
        strokeContainThreshold: r.raw.strokeContainThreshold || 5,
        silent: !0,
        z2: 1,
        style: c
      };
      if (i.get(["axisLine", "breakLine"]) && Zs(i.axis.scale))
        Uu().buildAxisBreakLine(i, n, a, d);
      else {
        var p = new Fr(O({
          shape: {
            x1: f[0],
            y1: f[1],
            x2: h[0],
            y2: h[1]
          }
        }, d));
        Ha(p.shape, p.style.lineWidth), p.anid = "line", n.add(p);
      }
      var g = i.get(["axisLine", "symbol"]);
      if (g != null) {
        var m = i.get(["axisLine", "symbolSize"]);
        F(g) && (g = [g, g]), (F(m) || wt(m)) && (m = [m, m]);
        var y = kD(i.get(["axisLine", "symbolOffset"]) || 0, m), _ = m[0], S = m[1];
        b([{
          rotate: r.rotation + Math.PI / 2,
          offset: y[0],
          r: 0
        }, {
          rotate: r.rotation - Math.PI / 2,
          offset: y[1],
          r: Math.sqrt((f[0] - h[0]) * (f[0] - h[0]) + (f[1] - h[1]) * (f[1] - h[1]))
        }], function(x, w) {
          if (g[w] !== "none" && g[w] != null) {
            var T = Ri(g[w], -_ / 2, -S / 2, _, S, c.stroke, !0), C = x.r + x.offset, A = v ? h : f;
            T.attr({
              rotation: x.rotate,
              x: A[0] + C * Math.cos(r.rotation),
              y: A[1] - C * Math.sin(r.rotation),
              silent: !0,
              z2: 11
            }), n.add(T);
          }
        });
      }
    }
  },
  /**
   * [CAUTION] This method can be called multiple times, following the change due to `resetCfg` called
   *  in size measurement. Thus this method should be idempotent, and should be performant.
   */
  axisTickLabelEstimate: function(r, t, e, i, n, a, o, s) {
    var u = Vg(t, n, s);
    u && Ng(r, t, e, i, n, a, o, ke.estimate);
  },
  /**
   * Finish axis tick label build.
   * Can be only called once.
   */
  axisTickLabelDetermine: function(r, t, e, i, n, a, o, s) {
    var u = Vg(t, n, s);
    u && Ng(r, t, e, i, n, a, o, ke.determine);
    var l = F2(r, n, a, i);
    z2(r, t.labelLayoutList, l), H2(r, n, a, i, r.tickDirection);
  },
  /**
   * [CAUTION] This method can be called multiple times, following the change due to `resetCfg` called
   *  in size measurement. Thus this method should be idempotent, and should be performant.
   */
  axisName: function(r, t, e, i, n, a, o, s) {
    var u = e.ensureRecord(i);
    t.nameEl && (n.remove(t.nameEl), t.nameEl = u.nameLayout = u.nameLocation = null);
    var l = r.axisName;
    if (pc(l)) {
      var f = r.nameLocation, h = r.nameDirection, v = i.getModel("nameTextStyle"), c = i.get("nameGap") || 0, d = i.axis.getExtent(), p = i.axis.inverse ? -1 : 1, g = new gt(0, 0), m = new gt(0, 0);
      f === "start" ? (g.x = d[0] - p * c, m.x = -p) : f === "end" ? (g.x = d[1] + p * c, m.x = p) : (g.x = (d[0] + d[1]) / 2, g.y = r.labelOffset + h * c, m.y = h);
      var y = Qe();
      m.transform(ev(y, y, r.rotation));
      var _ = i.get("nameRotate");
      _ != null && (_ = _ * Pr / 180);
      var S, x;
      Cn(f) ? S = Vr.innerTextLayout(
        r.rotation,
        _ ?? r.rotation,
        // Adapt to axis.
        h
      ) : (S = N2(r.rotation, f, _ || 0, d), x = r.raw.axisNameAvailableWidth, x != null && (x = Math.abs(x / Math.sin(S.rotation)), !isFinite(x) && (x = null)));
      var w = v.getFont(), T = i.get("nameTruncate", !0) || {}, C = T.ellipsis, A = Ra(r.raw.nameTruncateMaxWidth, T.maxWidth, x), D = s.nameMarginLevel || 0, M = new Gt({
        x: g.x,
        y: g.y,
        rotation: S.rotation,
        silent: Vr.isLabelSilent(i),
        style: Ee(v, {
          text: l,
          font: w,
          overflow: "truncate",
          width: A,
          ellipsis: C,
          fill: v.getTextColor() || i.get(["axisLine", "lineStyle", "color"]),
          align: v.get("align") || S.textAlign,
          verticalAlign: v.get("verticalAlign") || S.textVerticalAlign
        }),
        z2: 1
      });
      if (Iv({
        el: M,
        componentModel: i,
        itemName: l
      }), M.__fullText = l, M.anid = "name", i.get("triggerEvent")) {
        var L = Vr.makeAxisEventDataBase(i);
        L.targetType = "axisName", L.name = l, xt(M).eventData = L;
      }
      a.add(M), M.updateTransform(), t.nameEl = M;
      var I = u.nameLayout = ir({
        label: M,
        priority: M.z2,
        defaultAttr: {
          ignore: M.ignore
        },
        marginDefault: Cn(f) ? R2[D] : E2[D]
      });
      if (u.nameLocation = f, n.add(M), M.decomposeTransform(), r.shouldNameMoveOverlap && I) {
        var P = e.ensureRecord(i);
        e.resolveAxisNameOverlap(r, e, i, I, m, P);
      }
    }
  }
};
function Ng(r, t, e, i, n, a, o, s) {
  oS(t) || G2(r, t, n, s, i, o);
  var u = t.labelLayoutList;
  U2(r, i, u, a), X2(i, r.rotation, u);
  var l = r.optionHideOverlap;
  V2(i, u, l), l && y2(
    // Filter the already ignored labels by the previous overlap resolving methods.
    Bt(u, function(f) {
      return f && !f.label.ignore;
    })
  ), O2(r, e, i, u);
}
function N2(r, t, e, i) {
  var n = Fy(e - r), a, o, s = i[0] > i[1], u = t === "start" && !s || t !== "start" && s;
  return zs(n - Pr / 2) ? (o = u ? "bottom" : "top", a = "center") : zs(n - Pr * 1.5) ? (o = u ? "top" : "bottom", a = "center") : (o = "middle", n < Pr * 1.5 && n > Pr / 2 ? a = u ? "left" : "right" : a = u ? "right" : "left"), {
    rotation: n,
    textAlign: a,
    textVerticalAlign: o
  };
}
function V2(r, t, e) {
  var i = r.axis, n = r.get(["axisLabel", "customValues"]);
  if (SL(i))
    return;
  function a(l, f, h) {
    var v = ir(t[f]), c = ir(t[h]), d = i.scale;
    if (!(!v || !c)) {
      if (l == null) {
        if (!e && n)
          return;
        var p = Oi(v.label).labelInfo.tick;
        if (
          // TimeScale does not expand extent to "nice", so eliminate labels that are not nice.
          co(d) && p.notNice || fe(d) && p.offInterval
        ) {
          rn(v.label);
          return;
        }
      }
      if (l === !1 || v.suggestIgnore) {
        rn(v.label);
        return;
      }
      if (c.suggestIgnore) {
        rn(c.label);
        return;
      }
      var g = 0.1;
      if (!e) {
        var m = [0, 0, 0, 0];
        v = Og({
          marginForce: m
        }, v), c = Og({
          marginForce: m
        }, c);
      }
      cc(v, c, null, {
        touchThreshold: g
      }) && rn(l ? c.label : v.label);
    }
  }
  var o = r.get(["axisLabel", "showMinLabel"]), s = r.get(["axisLabel", "showMaxLabel"]), u = t.length;
  a(o, 0, 1), a(s, u - 1, u - 2);
}
function z2(r, t, e) {
  r.showMinorTicks || b(t, function(i) {
    if (i && i.label.ignore)
      for (var n = 0; n < e.length; n++) {
        var a = e[n], o = tS(a), s = Oi(i.label);
        if (o.tickValue != null && !o.onBand && o.tickValue === s.labelInfo.tick.value) {
          rn(a);
          return;
        }
      }
  });
}
function rn(r) {
  r && (r.ignore = !0);
}
function aS(r, t, e, i, n) {
  for (var a = [], o = [], s = [], u = 0; u < r.length; u++) {
    var l = r[u].coord;
    o[0] = l, o[1] = 0, s[0] = l, s[1] = e, t && (be(o, o, t), be(s, s, t));
    var f = new Fr({
      shape: {
        x1: o[0],
        y1: o[1],
        x2: s[0],
        y2: s[1]
      },
      style: i,
      z2: 2,
      autoBatch: !0,
      silent: !0
    });
    Ha(f.shape, f.style.lineWidth), f.anid = n + "_" + r[u].tickValue, a.push(f);
    var h = tS(f);
    h.onBand = !!r[u].onBand, h.tickValue = r[u].tickValue;
  }
  return a;
}
function F2(r, t, e, i) {
  var n = i.axis, a = i.getModel("axisTick"), o = a.get("show");
  if (o === "auto" && (o = !0, r.raw.axisTickAutoShow != null && (o = !!r.raw.axisTickAutoShow)), !o || n.scale.isBlank())
    return [];
  for (var s = a.getModel("lineStyle"), u = r.tickDirection * a.get("length"), l = n.getTicksCoords(), f = aS(l, e.transform, u, pt(s.getLineStyle(), {
    stroke: i.get(["axisLine", "lineStyle", "color"])
  }), "ticks"), h = 0; h < f.length; h++)
    t.add(f[h]);
  return f;
}
function H2(r, t, e, i, n) {
  var a = i.axis, o = i.getModel("minorTick");
  if (!(!r.showMinorTicks || a.scale.isBlank())) {
    var s = a.getMinorTicksCoords();
    if (s.length)
      for (var u = o.getModel("lineStyle"), l = n * o.get("length"), f = pt(u.getLineStyle(), pt(i.getModel("axisTick").getLineStyle(), {
        stroke: i.get(["axisLine", "lineStyle", "color"])
      })), h = 0; h < s.length; h++)
        for (var v = aS(s[h], e.transform, l, f, "minorticks_" + h), c = 0; c < v.length; c++)
          t.add(v[c]);
  }
}
function Vg(r, t, e) {
  if (oS(r)) {
    var i = r.axisLabelsCreationContext, n = i.out.noPxChangeTryDetermine;
    if (e.noPxChange) {
      for (var a = !0, o = 0; o < n.length; o++)
        a = a && n[o]();
      if (a)
        return !1;
    }
    n.length && (t.remove(r.labelGroup), Bh(r, null, null, null));
  }
  return !0;
}
function G2(r, t, e, i, n, a) {
  var o = n.axis, s = Ra(r.raw.axisLabelShow, n.get(["axisLabel", "show"])), u = new kt();
  e.add(u);
  var l = ou(i);
  if (!s || o.scale.isBlank()) {
    Bh(t, [], u, l);
    return;
  }
  var f = n.getModel("axisLabel"), h = o.getViewLabels(l), v = (Ra(r.raw.labelRotate, f.get("rotate")) || 0) * Pr / 180, c = Vr.innerTextLayout(r.rotation, v, r.labelDirection), d = n.getCategories && n.getCategories(!0), p = [], g = n.get("triggerEvent"), m = 1 / 0, y = -1 / 0;
  b(h, function(S, x) {
    var w, T = S.tick, C = S.formattedLabel, A = S.rawLabel, D = f, M = Gu(o.scale, T);
    if (d && d[M]) {
      var L = d[M];
      $(L) && L.textStyle && (D = new Tt(L.textStyle, f, n.ecModel));
    }
    var I = D.getTextColor() || n.get(["axisLine", "lineStyle", "color"]), P = D.getShallow("align", !0) || c.textAlign, R = W(D.getShallow("alignMinLabel", !0), P), E = W(D.getShallow("alignMaxLabel", !0), P), z = D.getShallow("verticalAlign", !0) || D.getShallow("baseline", !0) || c.textVerticalAlign, k = W(D.getShallow("verticalAlignMinLabel", !0), z), X = W(D.getShallow("verticalAlignMaxLabel", !0), z), H = 10 + (((w = T.time) === null || w === void 0 ? void 0 : w.level) || 0);
    m = Math.min(m, H), y = Math.max(y, H);
    var G = new Gt({
      // --- transform props start ---
      // All of the transform props MUST not be set here, but should be set in
      // `updateAxisLabelChangableProps`, because they may change in estimation,
      // and need to calculate based on global coord sys by `decomposeTransform`.
      x: 0,
      y: 0,
      rotation: 0,
      // --- transform props end ---
      silent: Vr.isLabelSilent(n),
      z2: H,
      style: Ee(D, {
        text: C,
        align: x === 0 ? R : x === h.length - 1 ? E : P,
        verticalAlign: x === 0 ? k : x === h.length - 1 ? X : z,
        fill: et(I) ? I(
          // (1) In category axis with data zoom, tick is not the original
          // index of axis.data. So tick should not be exposed to user
          // in category axis.
          // (2) Compatible with previous version, which always use formatted label as
          // input. But in interval scale the formatted label is like '223,445', which
          // maked user replace ','. So we modify it to return original val but remain
          // it as 'string' to avoid error in replacing.
          o.type === "category" ? A : o.type === "value" ? M + "" : M,
          x
        ) : I
      })
    });
    G.anid = "label_" + M;
    var Z = Oi(G);
    if (Z.labelInfo = S, Z.layoutRotation = c.rotation, Iv({
      el: G,
      componentModel: n,
      itemName: C,
      formatterParamsExtra: {
        isTruncated: function() {
          return G.isTruncated;
        },
        value: A,
        tickIndex: x
      }
    }), g) {
      var j = Vr.makeAxisEventDataBase(n);
      j.targetType = "axisLabel", j.value = A, j.tickIndex = x;
      var K = S.tick.break;
      if (K) {
        var nt = K.parsedBreak;
        j.break = {
          // type: labelItem.break.type,
          start: nt.vmin,
          end: nt.vmax
        };
      }
      o.type === "category" && (j.dataIndex = M), xt(G).eventData = j, K && Y2(n, a, G, K);
    }
    p.push(G), u.add(G);
  });
  var _ = Y(p, function(S) {
    return {
      label: S,
      priority: Oi(S).labelInfo.tick.break ? S.z2 + (y - m + 1) : S.z2,
      defaultAttr: {
        ignore: S.ignore
      }
    };
  });
  Bh(t, _, u, l);
}
function oS(r) {
  return !!r.labelLayoutList;
}
function Bh(r, t, e, i) {
  r.labelLayoutList = t, r.labelGroup = e, r.axisLabelsCreationContext = i;
}
function U2(r, t, e, i) {
  var n = t.get(["axisLabel", "margin"]);
  b(e, function(a, o) {
    var s = ir(a);
    if (s) {
      var u = s.label, l = Oi(u);
      s.suggestIgnore = u.ignore, u.ignore = !1, Oa(fr, W2);
      var f = t.axis;
      fr.x = f.dataToCoord(Gu(f.scale, l.labelInfo.tick)), fr.y = r.labelOffset + r.labelDirection * n, fr.rotation = l.layoutRotation, i.add(fr), fr.updateTransform(), i.remove(fr), fr.decomposeTransform(), Oa(u, fr), u.markRedraw(), lu(s, !0), ir(s);
    }
  });
}
var fr = new _t(), W2 = new _t();
function pc(r) {
  return !!r;
}
function Y2(r, t, e, i) {
  e.on("click", function(n) {
    var a = {
      type: P2,
      breaks: [{
        start: i.parsedBreak.breakOption.start,
        end: i.parsedBreak.breakOption.end
      }]
    };
    a[r.axis.dim + "AxisIndex"] = r.componentIndex, t.dispatchAction(a);
  });
}
function X2(r, t, e) {
  var i = Qt();
  if (i) {
    var n = i.retrieveAxisBreakPairs(e, function(o) {
      return o && Oi(o.label).labelInfo.tick.break;
    }, !0), a = r.get(["breakLabelLayout", "moveOverlap"], !0);
    (a === !0 || a === "auto") && b(n, function(o) {
      Uu().adjustBreakLabelPair(r.axis.inverse, t, [ir(e[o[0]]), ir(e[o[1]])]);
    });
  }
}
function fu(r, t, e) {
  e = e || {};
  var i = t.axis, n = {}, a = i.getAxesOnZeroOf()[0], o = i.position, s = a ? "onZero" : o, u = i.dim, l = [r.x, r.x + r.width, r.y, r.y + r.height], f = {
    left: 0,
    right: 1,
    top: 0,
    bottom: 1,
    onZero: 2
  }, h = t.get("offset") || 0, v = u === "x" ? [l[2] - h, l[3] + h] : [l[0] - h, l[1] + h];
  if (a) {
    var c = a.toGlobalCoord(a.dataToCoord(0));
    v[f.onZero] = Math.max(Math.min(c, v[1]), v[0]);
  }
  n.position = [u === "y" ? v[f[s]] : l[0], u === "x" ? v[f[s]] : l[3]], n.rotation = Math.PI / 2 * (u === "x" ? 0 : 1);
  var d = {
    top: -1,
    bottom: 1,
    left: -1,
    right: 1
  };
  n.labelDirection = n.tickDirection = n.nameDirection = d[o], n.labelOffset = a ? v[f[o]] - v[f.onZero] : 0, t.get(["axisTick", "inside"]) && (n.tickDirection = -n.tickDirection), Ra(e.labelInside, t.get(["axisLabel", "inside"])) && (n.labelDirection = -n.labelDirection);
  var p = t.get(["axisLabel", "rotate"]);
  return n.labelRotate = s === "top" ? -p : p, n.z2 = 1, n;
}
function Z2(r) {
  return r.coordinateSystem && r.coordinateSystem.type === "cartesian2d";
}
function $2(r) {
  var t = {
    xAxisModel: null,
    yAxisModel: null
  };
  return b(t, function(e, i) {
    var n = i.replace(/Model$/, ""), a = r.getReferringComponents(n, qt).models[0];
    t[i] = a;
  }), t;
}
function q2(r, t, e, i, n, a) {
  for (var o = fu(r, e), s = !1, u = !1, l = 0; l < t.length; l++)
    b1(t[l].getOtherAxis(e.axis).scale) && (s = u = !0, e.axis.type === "category" && e.axis.onBand && (u = !1));
  return o.axisLineAutoShow = s, o.axisTickAutoShow = u, o.defaultNameMoveOverlap = a, new Vr(e, i, o, n);
}
function K2(r, t, e) {
  var i = fu(t, e);
  r.updateCfg(i);
}
function Q2() {
  RL("liPosMinGap", J2);
}
function J2(r, t, e) {
  var i = Q(), n = e.serUids, a = e.liPosMinGap, o, s = t.axis, u = s.scale, l = u.needTransform(), f = u.getFilter ? u.getFilter() : null, h = T_(f);
  function v(_) {
    hc(r, t.sers, function(S) {
      var x = S.getRawData(), w = x.getDimensionIndex(x.mapDimension(s.dim));
      w >= 0 && _(w, S, x.getStore());
    });
  }
  var c = 0;
  if (v(function(_, S, x) {
    i.set(S.uid, 1), (!n || !n.hasKey(S.uid)) && (o = !0), c += x.count();
  }), (!n || n.keys().length !== i.keys().length) && (o = !0), !o && a != null) {
    t.liPosMinGap = a;
    return;
  }
  dc(ci, c);
  var d = 0;
  v(function(_, S, x) {
    for (var w = 0, T = x.count(); w < T; ++w) {
      var C = x.get(_, w);
      isFinite(C) && (!f || M_(h, C)) && (l && (C = u.transformIn(C, null)), ci.arr[d++] = C);
    }
  });
  var p = ci.typed ? ci.arr.subarray(0, d) : (ci.arr.length = d, ci.arr);
  ci.typed ? p.sort() : Pe(p);
  for (var g = 1 / 0, m = 1; m < d; ++m) {
    var y = p[m] - p[m - 1];
    // - Different series normally have the same values (e.g., barA, barB, barC),
    //   which should be ignored.
    // - A single series with multiple same values is often not meaningful to
    //   create `bandWidth`, so it is also ignored.
    y > 0 && y < g && (g = y);
  }
  e.liPosMinGap = t.liPosMinGap = Me(g) ? g : d > 0 ? k1 : ML, e.serUids = i;
}
var ci = dc(
  {
    ctor: w2
  },
  50
  // An arbitrary initial capability.
);
function j2(r) {
  return function(t, e) {
    var i = Gr(t, {
      fromStat: {
        key: r
      }
    });
    if (Me(i.w2))
      return [-i.w2 / 2, i.w2 / 2];
  };
}
function Wu(r, t) {
  return r + Ph + t;
}
function tP(r) {
  return Q2(), {
    // non-category scale do not use `liPosMinGap` to calculate `bandWidth`.
    liPosMinGap: !fe(r.scale)
  };
}
var Sn = "bar";
function eP(r, t, e, i) {
  EL(r, {
    key: t,
    seriesType: e,
    coordSysType: i,
    getMetrics: tP
  });
}
function rP(r) {
  var t = r.scale.rawExtentInfo.makeRenderInfo().startValue;
  return t;
}
var sS = {
  left: 0,
  right: 0,
  top: 0,
  bottom: 0
}, hu = ["25%", "25%"], dr = "cartesian2d", iP = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = vo(e.outerBounds);
      r.prototype.mergeDefaultAndTheme.apply(this, arguments), n && e.outerBounds && Pi(e.outerBounds, n);
    }, t.prototype.mergeOption = function(e, i) {
      r.prototype.mergeOption.apply(this, arguments), this.option.outerBounds && e.outerBounds && Pi(this.option.outerBounds, e.outerBounds);
    }, t.type = "grid", t.dependencies = ["xAxis", "yAxis"], t.layoutMode = "box", t.defaultOption = {
      show: !1,
      // zlevel: 0,
      z: 0,
      left: "15%",
      top: 65,
      right: "10%",
      bottom: 80,
      // If grid size contain label
      containLabel: !1,
      outerBoundsMode: "auto",
      outerBounds: sS,
      outerBoundsContain: "all",
      outerBoundsClampWidth: hu[0],
      outerBoundsClampHeight: hu[1],
      // width: {totalWidth} - left - right,
      // height: {totalHeight} - top - bottom,
      backgroundColor: U.color.transparent,
      borderWidth: 1,
      borderColor: U.color.neutral30
    }, t;
  })(dt)
), nP = lv(), aP = "__ec_stack_";
function uS(r) {
  return r.get("stack") || aP + r.seriesIndex;
}
function oP(r, t) {
  var e = sP(r, t);
  return e.columnMap = uP(e), e;
}
function sP(r, t) {
  var e = Wu(t, dr), i = [], n = Gr(r, {
    fromStat: {
      key: e
    },
    min: 1
  });
  return z1(r, e, function(a) {
    i.push({
      barWidth: Nt(a.get("barWidth"), n.w),
      barMaxWidth: Nt(a.get("barMaxWidth"), n.w),
      barMinWidth: Nt(
        // barMinWidth by default is 0.5 / 1 in cartesian. Because in value axis,
        // the auto-calculated bar width might be less than 0.5 / 1.
        a.get("barMinWidth") || (lS(a) ? 0.5 : 1),
        n.w
      ),
      barGap: a.get("barGap"),
      barCategoryGap: a.get("barCategoryGap"),
      defaultBarGap: a.get("defaultBarGap"),
      stackId: uS(a)
    });
  }), {
    bandWidthResult: n,
    seriesInfo: i
  };
}
function uP(r) {
  var t = r.bandWidthResult.w, e = t, i = 0, n, a, o = [], s = {};
  b(r.seriesInfo, function(p, g) {
    g || (a = p.defaultBarGap || 0);
    var m = p.stackId;
    ie(s, m) || i++;
    var y = s[m];
    y || (y = s[m] = {
      width: 0,
      maxWidth: 0
    }, o.push(m));
    var _ = p.barWidth;
    _ && !y.width && (y.width = _, _ = Vt(e, _), e -= _);
    var S = p.barMaxWidth;
    S && (y.maxWidth = S);
    var x = p.barMinWidth;
    x && (y.minWidth = x);
    var w = p.barGap;
    w != null && (a = w);
    var T = p.barCategoryGap;
    T != null && (n = T);
  }), n == null && (n = ut(35 - o.length * 4, 15) + "%");
  var u = Nt(n, t), l = Nt(a, 1), f = (e - u) / (i + (i - 1) * l);
  f = ut(f, 0), b(o, function(p) {
    var g = s[p], m = g.maxWidth, y = g.minWidth;
    if (g.width) {
      var _ = g.width;
      m && (_ = Vt(_, m)), y && (_ = ut(_, y)), g.width = _, e -= _ + l * _, i--;
    } else {
      var _ = f;
      m && m < _ && (_ = Vt(m, e)), y && y > _ && (_ = y), _ !== f && (g.width = _, e -= _ + l * _, i--);
    }
  }), f = (e - u) / (i + (i - 1) * l), f = ut(f, 0);
  var h = 0, v;
  b(o, function(p) {
    var g = s[p];
    g.width || (g.width = f), v = g, h += g.width * (1 + l);
  }), v && (h -= v.width * l);
  var c = {}, d = -h / 2;
  return b(o, function(p) {
    var g = s[p];
    c[p] = c[p] || {
      bandWidth: t,
      offset: d,
      width: g.width
    }, d += g.width * (1 + l);
  }), c;
}
function lP(r) {
  return {
    seriesType: r,
    overallReset: function(t) {
      var e = Wu(r, dr);
      LL(t, e, function(i) {
        var n = oP(i, r);
        z1(i, e, function(a) {
          var o = n.columnMap[uS(a)];
          a.getData().setLayout({
            bandWidth: o.bandWidth,
            offset: o.offset,
            size: o.width
          });
        });
      });
    }
  };
}
function fP(r) {
  return {
    seriesType: r,
    plan: k_(),
    reset: function(t) {
      if (Z2(t)) {
        var e = t.getData(), i = t.coordinateSystem, n = i.getBaseAxis(), a = i.getOtherAxis(n), o = e.getDimensionIndex(e.mapDimension(a.dim)), s = e.getDimensionIndex(e.mapDimension(n.dim)), u = t.get("showBackground", !0), l = e.mapDimension(a.dim), f = e.getCalculationInfo("stackResultDimension"), h = y1(e, l) && !!e.getCalculationInfo("stackedOnSeries"), v = a.isHorizontal(), c = a.toGlobalCoord(a.dataToCoord(rP(a))), d = lS(t), p = t.get("barMinHeight") || 0, g = f && e.getDimensionIndex(f), m = e.getLayout("size"), y = e.getLayout("offset");
        return {
          progress: function(_, S) {
            for (var x = _.count, w = d && lf(x * 3), T = d && u && lf(x * 3), C = d && lf(x), A = i.master.getRect(), D = v ? A.width : A.height, M, L = S.getStore(), I = 0; (M = _.next()) != null; ) {
              var P = L.get(h ? g : o, M), R = L.get(s, M), E = c, z = void 0;
              h && (z = +P - L.get(o, M));
              var k = void 0, X = void 0, H = void 0, G = void 0;
              if (v) {
                var Z = i.dataToPoint([P, R]);
                h && (E = i.dataToPoint([z, R])[0]), k = E, X = Z[1] + y, H = Z[0] - E, G = m, Ct(H) < p && (H = (H < 0 ? -1 : 1) * p);
              } else {
                var Z = i.dataToPoint([R, P]);
                h && (E = i.dataToPoint([R, z])[1]), k = Z[0] + y, X = E, H = m, G = Z[1] - E, Ct(G) < p && (G = (G <= 0 ? -1 : 1) * p);
              }
              d ? (w[I] = k, w[I + 1] = X, w[I + 2] = v ? H : G, T && (T[I] = v ? A.x : k, T[I + 1] = v ? X : A.y, T[I + 2] = D), C[M] = M) : S.setItemLayout(M, {
                x: k,
                y: X,
                width: H,
                height: G
              }), I += 3;
            }
            d && S.setLayout({
              largePoints: w,
              largeDataIndices: C,
              largeBackgroundPoints: T,
              valueAxisHorizontal: v
            });
          }
        };
      }
    }
  };
}
function lS(r) {
  return r.pipelineContext && r.pipelineContext.large;
}
function hP(r) {
  return j2(Wu(r, dr));
}
function vP(r) {
  nP(r, function() {
    function t(e) {
      var i = Wu(e, dr);
      eP(r, i, e, dr), GL(i, hP(e));
    }
    t("bar"), t("pictorialBar");
  });
}
var Nh = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function(e, i) {
      return oc(null, this, {
        useEncodeDefaulter: !0
      });
    }, t.prototype.getMarkerPosition = function(e, i, n) {
      var a = this.coordinateSystem;
      if (a && a.clampData) {
        var o = a.clampData(e), s = a.dataToPoint(o);
        if (n)
          b(a.getAxes(), function(v, c) {
            if (v.type === "category" && i != null) {
              var d = v.getTicksCoords(), p = v.getTickModel().get("alignWithLabel"), g = o[c], m = i[c] === "x1" || i[c] === "y1";
              if (m && !p && (g += 1), d.length < 2)
                return;
              if (d.length === 2) {
                s[c] = v.toGlobalCoord(v.getExtent()[m ? 1 : 0]);
                return;
              }
              for (var y = void 0, _ = void 0, S = 1, x = 0; x < d.length; x++) {
                var w = d[x].coord, T = x === d.length - 1 ? d[x - 1].tickValue + S : d[x].tickValue;
                if (T === g) {
                  _ = w;
                  break;
                } else if (T < g)
                  y = w;
                else if (y != null && T > g) {
                  _ = (w + y) / 2;
                  break;
                }
                x === 1 && (S = T - d[0].tickValue);
              }
              _ == null && (y ? y && (_ = d[d.length - 1].coord) : _ = d[0].coord), s[c] = v.toGlobalCoord(_);
            }
          });
        else {
          var u = this.getData(), l = u.getLayout("offset"), f = u.getLayout("size"), h = a.getBaseAxis().isHorizontal() ? 0 : 1;
          s[h] += l + f / 2;
        }
        return s;
      }
      return [NaN, NaN];
    }, t.prototype.__requireStartValue = function(e) {
      return this.getBaseAxis() !== e;
    }, t.type = "series.__base_bar__", t.defaultOption = {
      // zlevel: 0,
      z: 2,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      // stack: null
      // Cartesian coordinate system
      // xAxisIndex: 0,
      // yAxisIndex: 0,
      barMinHeight: 0,
      barMinAngle: 0,
      // cursor: null,
      large: !1,
      largeThreshold: 400,
      progressive: 3e3,
      progressiveChunkMode: "mod",
      defaultBarGap: "10%"
    }, t;
  })(rr)
);
rr.registerClass(Nh);
var cP = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function() {
      return oc(null, this, {
        useEncodeDefaulter: !0,
        createInvertedIndices: !!this.get("realtimeSort", !0) || null
      });
    }, t.prototype.getProgressive = function() {
      return this.get("large") ? this.get("progressive") : !1;
    }, t.prototype.__preparePipelineContext = function(e, i) {
      var n = Jy(this, e, i);
      return n.progressiveRender && (n.large = !0), n;
    }, t.prototype.brushSelector = function(e, i, n) {
      return n.rect(i.getItemLayout(e));
    }, t.type = "series." + Sn, t.dependencies = ["grid", "polar"], t.defaultOption = ho(Nh.defaultOption, {
      // If clipped
      // Only available on cartesian2d
      clip: !0,
      roundCap: !1,
      showBackground: !1,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
        borderColor: null,
        borderWidth: 0,
        borderType: "solid",
        borderRadius: 0,
        shadowBlur: 0,
        shadowColor: null,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        opacity: 1
      },
      select: {
        itemStyle: {
          borderColor: U.color.primary,
          borderWidth: 2
        }
      },
      realtimeSort: !1
    }), t;
  })(Nh)
), dP = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r() {
      this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
    }
    return r;
  })()
), zg = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "sausage", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new dP();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.cx, a = i.cy, o = Math.max(i.r0 || 0, 0), s = Math.max(i.r, 0), u = (s - o) * 0.5, l = o + u, f = i.startAngle, h = i.endAngle, v = i.clockwise, c = Math.PI * 2, d = v ? h - f < c : f - h < c;
      d || (f = h - (v ? c : -c));
      var p = Math.cos(f), g = Math.sin(f), m = Math.cos(h), y = Math.sin(h);
      d ? (e.moveTo(p * o + n, g * o + a), e.arc(p * l + n, g * l + a, u, -Math.PI + f, f, !v)) : e.moveTo(p * s + n, g * s + a), e.arc(n, a, s, f, h, !v), e.arc(m * l + n, y * l + a, u, h - Math.PI * 2, h - Math.PI, !v), o !== 0 && e.arc(n, a, o, h, f, v);
    }, t;
  })(mt)
);
function pP(r, t) {
  t = t || {};
  var e = t.isRoundCap;
  return function(i, n, a) {
    var o = n.position;
    if (!o || o instanceof Array)
      return Ns(i, n, a);
    var s = r(o), u = n.distance != null ? n.distance : 5, l = this.shape, f = l.cx, h = l.cy, v = l.r, c = l.r0, d = (v + c) / 2, p = l.startAngle, g = l.endAngle, m = (p + g) / 2, y = e ? Math.abs(v - c) / 2 : 0, _ = Math.cos, S = Math.sin, x = f + v * _(p), w = h + v * S(p), T = "left", C = "top";
    switch (s) {
      case "startArc":
        x = f + (c - u) * _(m), w = h + (c - u) * S(m), T = "center", C = "top";
        break;
      case "insideStartArc":
        x = f + (c + u) * _(m), w = h + (c + u) * S(m), T = "center", C = "bottom";
        break;
      case "startAngle":
        x = f + d * _(p) + is(p, u + y, !1), w = h + d * S(p) + ns(p, u + y, !1), T = "right", C = "middle";
        break;
      case "insideStartAngle":
        x = f + d * _(p) + is(p, -u + y, !1), w = h + d * S(p) + ns(p, -u + y, !1), T = "left", C = "middle";
        break;
      case "middle":
        x = f + d * _(m), w = h + d * S(m), T = "center", C = "middle";
        break;
      case "endArc":
        x = f + (v + u) * _(m), w = h + (v + u) * S(m), T = "center", C = "bottom";
        break;
      case "insideEndArc":
        x = f + (v - u) * _(m), w = h + (v - u) * S(m), T = "center", C = "top";
        break;
      case "endAngle":
        x = f + d * _(g) + is(g, u + y, !0), w = h + d * S(g) + ns(g, u + y, !0), T = "left", C = "middle";
        break;
      case "insideEndAngle":
        x = f + d * _(g) + is(g, -u + y, !0), w = h + d * S(g) + ns(g, -u + y, !0), T = "right", C = "middle";
        break;
      default:
        return Ns(i, n, a);
    }
    return i = i || {}, i.x = x, i.y = w, i.align = T, i.verticalAlign = C, i;
  };
}
function gP(r, t, e, i) {
  if (wt(i)) {
    r.setTextConfig({
      rotation: i
    });
    return;
  } else if (N(t)) {
    r.setTextConfig({
      rotation: 0
    });
    return;
  }
  var n = r.shape, a = n.clockwise ? n.startAngle : n.endAngle, o = n.clockwise ? n.endAngle : n.startAngle, s = (a + o) / 2, u, l = e(t);
  switch (l) {
    case "startArc":
    case "insideStartArc":
    case "middle":
    case "insideEndArc":
    case "endArc":
      u = s;
      break;
    case "startAngle":
    case "insideStartAngle":
      u = a;
      break;
    case "endAngle":
    case "insideEndAngle":
      u = o;
      break;
    default:
      r.setTextConfig({
        rotation: 0
      });
      return;
  }
  var f = Math.PI * 1.5 - u;
  l === "middle" && f > Math.PI / 2 && f < Math.PI * 1.5 && (f -= Math.PI), r.setTextConfig({
    rotation: f
  });
}
function is(r, t, e) {
  return t * Math.sin(r) * (e ? -1 : 1);
}
function ns(r, t, e) {
  return t * Math.cos(r) * (e ? 1 : -1);
}
function mP(r, t, e) {
  var i = r.get("borderRadius");
  if (i == null)
    return {
      cornerRadius: 0
    };
  N(i) || (i = [i, i, i, i]);
  var n = Math.abs(t.r || 0 - t.r0 || 0);
  return {
    cornerRadius: Y(i, function(a) {
      return mr(a, n);
    })
  };
}
var ff = Math.max, hf = Math.min, yP = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r.call(this) || this;
      return e.type = Sn, e._isFirstFrame = !0, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this._model = e, this._removeOnRenderedListener(n), this._updateDrawMode(e);
      var o = e.get("coordinateSystem");
      (o === "cartesian2d" || o === "polar") && (this._progressiveEls = null, this._isLargeDraw ? this._renderLarge(e, i, n) : this._renderNormal(e, i, n, a));
    }, t.prototype.incrementalPrepareRender = function(e) {
      this._clear(), this._updateDrawMode(e), this._updateLargeClip(e);
    }, t.prototype.incrementalRender = function(e, i) {
      this._progressiveEls = [], this._incrementalRenderLarge(e, i);
    }, t.prototype.eachRendered = function(e) {
      Lu(this._progressiveEls || this.group, e);
    }, t.prototype._updateDrawMode = function(e) {
      var i = e.pipelineContext.large;
      (this._isLargeDraw == null || i !== this._isLargeDraw) && (this._isLargeDraw = i, this._clear());
    }, t.prototype._renderNormal = function(e, i, n, a) {
      var o = this.group, s = e.getData(), u = this._data, l = e.coordinateSystem, f = l.getBaseAxis(), h;
      l.type === "cartesian2d" ? h = f.isHorizontal() : l.type === "polar" && (h = f.dim === "angle");
      var v = e.isAnimationEnabled() ? e : null, c = _P(e, l);
      c && this._enableRealtimeSort(c, s, n);
      var d = e.get("clip", !0) || c, p = l.getArea();
      o.removeClipPath();
      var g = e.get("roundCap", !0), m = e.get("showBackground", !0), y = e.getModel("backgroundStyle"), _ = y.get("borderRadius") || 0, S = [], x = this._backgroundEls, w = a && a.isInitSort, T = a && a.type === "changeAxisOrder";
      function C(M) {
        var L = as[l.type](s, M);
        if (!L)
          return null;
        var I = CP(l, h, L);
        return I.useStyle(y.getItemStyle()), l.type === "cartesian2d" ? I.setShape("r", _) : I.setShape("cornerRadius", _), S[M] = I, I;
      }
      s.diff(u).add(function(M) {
        var L = s.getItemModel(M), I = as[l.type](s, M, L);
        if (I && (m && C(M), !(!s.hasValue(M) || !Wg[l.type](I)))) {
          var P = !1;
          d && (P = Fg[l.type](p, I));
          var R = Hg[l.type](e, s, M, I, h, v, f.model, !1, g);
          c && (R.forceLabelAnimation = !0), Yg(R, s, M, L, I, e, h, l.type === "polar"), w ? R.attr({
            shape: I
          }) : c ? Gg(c, v, R, I, M, h, !1, !1) : za(R, {
            shape: I
          }, e, M), s.setItemGraphicEl(M, R), o.add(R), R.ignore = P;
        }
      }).update(function(M, L) {
        var I = s.getItemModel(M), P = as[l.type](s, M, I);
        if (P) {
          if (m) {
            var R = void 0;
            x.length === 0 ? R = C(L) : (R = x[L], R.useStyle(y.getItemStyle()), l.type === "cartesian2d" ? R.setShape("r", _) : R.setShape("cornerRadius", _), S[M] = R);
            var E = as[l.type](s, M), z = hS(h, E, l);
            Hr(R, {
              shape: z
            }, v, M);
          }
          var k = u.getItemGraphicEl(L);
          if (!s.hasValue(M) || !Wg[l.type](P)) {
            o.remove(k);
            return;
          }
          var X = !1;
          d && (X = Fg[l.type](p, P), X && o.remove(k));
          var H = k && (k.type === "sector" && g || k.type === "sausage" && !g);
          if (H && (k && ys(k, e, L), k = null), k ? AM(k) : k = Hg[l.type](e, s, M, P, h, v, f.model, !0, g), c && (k.forceLabelAnimation = !0), T) {
            var G = k.getTextContent();
            if (G) {
              var Z = Rv(G);
              Z.prevValue != null && (Z.prevValue = Z.value);
            }
          } else
            Yg(k, s, M, I, P, e, h, l.type === "polar");
          w ? k.attr({
            shape: P
          }) : c ? Gg(c, v, k, P, M, h, !0, T) : Hr(k, {
            shape: P
          }, e, M, null), s.setItemGraphicEl(M, k), k.ignore = X, o.add(k);
        }
      }).remove(function(M) {
        var L = u.getItemGraphicEl(M);
        L && ys(L, e, M);
      }).execute();
      var A = this._backgroundGroup || (this._backgroundGroup = new kt());
      A.removeAll();
      for (var D = 0; D < S.length; ++D)
        A.add(S[D]);
      o.add(A), this._backgroundEls = S, this._data = s;
    }, t.prototype._renderLarge = function(e, i, n) {
      this._clear(), Zg(e, this.group), this._updateLargeClip(e);
    }, t.prototype._incrementalRenderLarge = function(e, i) {
      this._removeBackground(), Zg(i, this.group, this._progressiveEls, !0);
    }, t.prototype._updateLargeClip = function(e) {
      var i = e.get("clip", !0) && M2(e.coordinateSystem, !1, e), n = this.group;
      i ? n.setClipPath(i) : n.removeClipPath();
    }, t.prototype._enableRealtimeSort = function(e, i, n) {
      var a = this;
      if (i.count()) {
        var o = e.baseAxis;
        if (this._isFirstFrame)
          this._dispatchInitSort(i, e, n), this._isFirstFrame = !1;
        else {
          var s = function(u) {
            var l = i.getItemGraphicEl(u), f = l && l.shape;
            return f && // The result should be consistent with the initial sort by data value.
            // Do not support the case that both positive and negative exist.
            Math.abs(o.isHorizontal() ? f.height : f.width) || 0;
          };
          this._onRendered = function() {
            a._updateSortWithinSameData(i, s, o, n);
          }, n.getZr().on("rendered", this._onRendered);
        }
      }
    }, t.prototype._dataSort = function(e, i, n) {
      var a = [];
      return e.each(e.mapDimension(i.dim), function(o, s) {
        var u = n(s);
        u = u ?? NaN, a.push({
          dataIndex: s,
          mappedValue: u,
          ordinalNumber: o
        });
      }), a.sort(function(o, s) {
        return s.mappedValue - o.mappedValue;
      }), {
        ordinalNumbers: Y(a, function(o) {
          return o.ordinalNumber;
        })
      };
    }, t.prototype._isOrderChangedWithinSameData = function(e, i, n) {
      for (var a = n.scale, o = e.mapDimension(n.dim), s = Number.MAX_VALUE, u = 0, l = a.getOrdinalMeta().categories.length; u < l; ++u) {
        var f = e.rawIndexOf(o, a.getRawOrdinalNumber(u)), h = f < 0 ? Number.MIN_VALUE : i(e.indexOfRawIndex(f));
        if (h > s)
          return !0;
        s = h;
      }
      return !1;
    }, t.prototype._isOrderDifferentInView = function(e, i) {
      for (var n = i.scale, a = n.getExtent(), o = Math.max(0, a[0]), s = Math.min(a[1], n.getOrdinalMeta().categories.length - 1); o <= s; ++o)
        if (e.ordinalNumbers[o] !== n.getRawOrdinalNumber(o))
          return !0;
    }, t.prototype._updateSortWithinSameData = function(e, i, n, a) {
      if (this._isOrderChangedWithinSameData(e, i, n)) {
        var o = this._dataSort(e, n, i);
        this._isOrderDifferentInView(o, n) && (this._removeOnRenderedListener(a), a.dispatchAction({
          type: "changeAxisOrder",
          componentType: n.dim + "Axis",
          axisId: n.index,
          sortInfo: o
        }));
      }
    }, t.prototype._dispatchInitSort = function(e, i, n) {
      var a = i.baseAxis, o = this._dataSort(e, a, function(s) {
        return e.get(e.mapDimension(i.otherAxis.dim), s);
      });
      n.dispatchAction({
        type: "changeAxisOrder",
        componentType: a.dim + "Axis",
        isInitSort: !0,
        axisId: a.index,
        sortInfo: o
      });
    }, t.prototype.remove = function(e, i) {
      this._clear(this._model), this._removeOnRenderedListener(i);
    }, t.prototype.dispose = function(e, i) {
      this._removeOnRenderedListener(i);
    }, t.prototype._removeOnRenderedListener = function(e) {
      this._onRendered && (e.getZr().off("rendered", this._onRendered), this._onRendered = null);
    }, t.prototype._clear = function(e) {
      var i = this.group, n = this._data;
      e && e.isAnimationEnabled() && n && !this._isLargeDraw ? (this._removeBackground(), this._backgroundEls = [], n.eachItemGraphicEl(function(a) {
        ys(a, e, xt(a).dataIndex);
      })) : i.removeAll(), this._data = null, this._isFirstFrame = !0;
    }, t.prototype._removeBackground = function() {
      this.group.remove(this._backgroundGroup), this._backgroundGroup = null;
    }, t.type = Sn, t;
  })(cr)
), Fg = {
  cartesian2d: function(r, t) {
    var e = t.width < 0 ? -1 : 1, i = t.height < 0 ? -1 : 1;
    e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height);
    var n = r.x + r.width, a = r.y + r.height, o = ff(t.x, r.x), s = hf(t.x + t.width, n), u = ff(t.y, r.y), l = hf(t.y + t.height, a), f = s < o, h = l < u;
    return t.x = f && o > n ? s : o, t.y = h && u > a ? l : u, t.width = f ? 0 : s - o, t.height = h ? 0 : l - u, e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height), f || h;
  },
  polar: function(r, t) {
    var e = t.r0 <= t.r ? 1 : -1;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    var n = hf(t.r, r.r), a = ff(t.r0, r.r0);
    t.r = n, t.r0 = a;
    var o = n - a < 0;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    return o;
  }
}, Hg = {
  cartesian2d: function(r, t, e, i, n, a, o, s, u) {
    var l = new _t({
      shape: O({}, i),
      z2: 1
    });
    if (l.__dataIndex = e, l.name = "item", a) {
      var f = l.shape, h = n ? "height" : "width";
      f[h] = 0;
    }
    return l;
  },
  polar: function(r, t, e, i, n, a, o, s, u) {
    var l = !n && u ? zg : kn, f = new l({
      shape: i,
      z2: 1
    });
    f.name = "item";
    var h = fS(n);
    if (f.calculateTextPosition = pP(h, {
      isRoundCap: l === zg
    }), a) {
      var v = f.shape, c = n ? "r" : "endAngle", d = {};
      v[c] = n ? i.r0 : i.startAngle, d[c] = i[c], (s ? Hr : za)(f, {
        shape: d
        // __value: typeof dataValue === 'string' ? parseInt(dataValue, 10) : dataValue
      }, a);
    }
    return f;
  }
};
function _P(r, t) {
  var e = r.get("realtimeSort", !0), i = t.getBaseAxis();
  if (e && i.type === "category" && t.type === "cartesian2d")
    return {
      baseAxis: i,
      otherAxis: t.getOtherAxis(i)
    };
}
function Gg(r, t, e, i, n, a, o, s) {
  var u, l;
  a ? (l = {
    x: i.x,
    width: i.width
  }, u = {
    y: i.y,
    height: i.height
  }) : (l = {
    y: i.y,
    height: i.height
  }, u = {
    x: i.x,
    width: i.width
  }), s || (o ? Hr : za)(e, {
    shape: u
  }, t, n, null);
  var f = t ? r.baseAxis.model : null;
  (o ? Hr : za)(e, {
    shape: l
  }, f, n);
}
function Ug(r, t) {
  for (var e = 0; e < t.length; e++)
    if (!isFinite(r[t[e]]))
      return !0;
  return !1;
}
var SP = ["x", "y", "width", "height"], xP = ["cx", "cy", "r", "startAngle", "endAngle"], Wg = {
  cartesian2d: function(r) {
    return !Ug(r, SP);
  },
  polar: function(r) {
    return !Ug(r, xP);
  }
}, as = {
  // itemModel is only used to get borderWidth, which is not needed
  // when calculating bar background layout.
  cartesian2d: function(r, t, e) {
    var i = r.getItemLayout(t);
    if (!i)
      return null;
    var n = e ? bP(e, i) : 0, a = i.width > 0 ? 1 : -1, o = i.height > 0 ? 1 : -1;
    return {
      x: i.x + a * n / 2,
      y: i.y + o * n / 2,
      width: i.width - a * n,
      height: i.height - o * n
    };
  },
  polar: function(r, t, e) {
    var i = r.getItemLayout(t);
    return {
      cx: i.cx,
      cy: i.cy,
      r0: i.r0,
      r: i.r,
      startAngle: i.startAngle,
      endAngle: i.endAngle,
      clockwise: i.clockwise
    };
  }
};
function wP(r) {
  return r.startAngle != null && r.endAngle != null && r.startAngle === r.endAngle;
}
function fS(r) {
  return /* @__PURE__ */ (function(t) {
    var e = t ? "Arc" : "Angle";
    return function(i) {
      switch (i) {
        case "start":
        case "insideStart":
        case "end":
        case "insideEnd":
          return i + e;
        default:
          return i;
      }
    };
  })(r);
}
function Yg(r, t, e, i, n, a, o, s) {
  var u = t.getItemVisual(e, "style");
  if (s) {
    if (!a.get("roundCap")) {
      var f = r.shape, h = mP(i.getModel("itemStyle"), f);
      O(f, h), r.setShape(f);
    }
  } else {
    var l = i.get(["itemStyle", "borderRadius"]) || 0;
    r.setShape("r", l);
  }
  r.useStyle(u);
  var v = i.getShallow("cursor");
  v && r.attr("cursor", v);
  var c = s ? o ? n.r >= n.r0 ? "endArc" : "startArc" : n.endAngle >= n.startAngle ? "endAngle" : "startAngle" : o ? AP(n, a.coordinateSystem) : DP(n, a.coordinateSystem), d = ch(i);
  X0(r, d, {
    labelFetcher: a,
    labelDataIndex: e,
    defaultText: _2(a.getData(), e),
    inheritColor: u.fill,
    defaultOpacity: u.opacity,
    defaultOutsidePosition: c
  });
  var p = r.getTextContent();
  if (s && p) {
    var g = i.get(["label", "position"]);
    r.textConfig.inside = g === "middle" ? !0 : null, gP(r, g === "outside" ? c : g, fS(o), i.get(["label", "rotate"]));
  }
  qM(p, d, a.getRawValue(e), function(y) {
    return S2(t, y);
  });
  var m = i.getModel(["emphasis"]);
  M0(r, m.get("focus"), m.get("blurScope"), m.get("disabled")), ZT(r, i), wP(n) && (r.style.fill = "none", r.style.stroke = "none", b(r.states, function(y) {
    y.style && (y.style.fill = y.style.stroke = "none");
  }));
}
function bP(r, t) {
  var e = r.get(["itemStyle", "borderColor"]);
  if (!e || e === "none")
    return 0;
  var i = r.get(["itemStyle", "borderWidth"]) || 0, n = isNaN(t.width) ? Number.MAX_VALUE : Math.abs(t.width), a = isNaN(t.height) ? Number.MAX_VALUE : Math.abs(t.height);
  return Math.min(i, n, a);
}
var TP = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r() {
    }
    return r;
  })()
), Xg = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "largeBar", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new TP();
    }, t.prototype.buildPath = function(e, i) {
      for (var n = i.points, a = this.baseDimIdx, o = 1 - this.baseDimIdx, s = [], u = [], l = this.barWidth, f = 0; f < n.length; f += 3)
        u[a] = l, u[o] = n[f + 2], s[a] = n[f + a], s[o] = n[f + o], e.rect(s[0], s[1], u[0], u[1]);
    }, t;
  })(mt)
);
function Zg(r, t, e, i) {
  var n = r.getData(), a = n.getLayout("valueAxisHorizontal") ? 1 : 0, o = n.getLayout("largeDataIndices"), s = n.getLayout("size"), u = r.getModel("backgroundStyle"), l = n.getLayout("largeBackgroundPoints"), f = i ? Qy(r) : 0;
  if (l) {
    var h = new Xg({
      shape: {
        points: l
      },
      incremental: f,
      silent: !0,
      z2: 0
    });
    h.baseDimIdx = a, h.largeDataIndices = o, h.barWidth = s, h.useStyle(u.getItemStyle()), t.add(h), e && e.push(h);
  }
  var v = new Xg({
    shape: {
      points: n.getLayout("largePoints")
    },
    incremental: f,
    ignoreCoarsePointer: !0,
    z2: 1
  });
  v.baseDimIdx = a, v.largeDataIndices = o, v.barWidth = s, t.add(v), v.useStyle(n.getVisual("style")), v.style.stroke = null, xt(v).seriesIndex = r.seriesIndex, r.get("silent") || (v.on("mousedown", $g), v.on("mousemove", $g)), e && e.push(v);
}
var $g = Qv(function(r) {
  var t = this, e = MP(t, r.offsetX, r.offsetY);
  xt(t).dataIndex = e >= 0 ? e : null;
}, 30, !1);
function MP(r, t, e) {
  for (var i = r.baseDimIdx, n = 1 - i, a = r.shape.points, o = r.largeDataIndices, s = [], u = [], l = r.barWidth, f = 0, h = a.length / 3; f < h; f++) {
    var v = f * 3;
    if (u[i] = l, u[n] = a[v + 2], s[i] = a[v + i], s[n] = a[v + n], u[n] < 0 && (s[n] += u[n], u[n] = -u[n]), t >= s[0] && t <= s[0] + u[0] && e >= s[1] && e <= s[1] + u[1])
      return o[f];
  }
  return -1;
}
function hS(r, t, e) {
  if (kh(e, "cartesian2d")) {
    var i = t, n = e.getArea();
    return {
      x: r ? i.x : n.x,
      y: r ? n.y : i.y,
      width: r ? i.width : n.width,
      height: r ? n.height : i.height
    };
  } else {
    var n = e.getArea(), a = t;
    return {
      cx: n.cx,
      cy: n.cy,
      r0: r ? n.r0 : a.r0,
      r: r ? n.r : a.r,
      startAngle: r ? a.startAngle : 0,
      endAngle: r ? a.endAngle : Math.PI * 2
    };
  }
}
function CP(r, t, e) {
  var i = r.type === "polar" ? kn : _t;
  return new i({
    shape: hS(t, e, r),
    silent: !0,
    z2: 0
  });
}
function AP(r, t) {
  if (r.height === 0) {
    var e = t.getOtherAxis(t.getBaseAxis());
    return e.inverse ? "bottom" : "top";
  }
  return r.height > 0 ? "bottom" : "top";
}
function DP(r, t) {
  if (r.width === 0) {
    var e = t.getOtherAxis(t.getBaseAxis());
    return e.inverse ? "left" : "right";
  }
  return r.width >= 0 ? "right" : "left";
}
function IP(r) {
  r.registerChartView(yP), r.registerSeriesModel(cP), r.registerLayout(r.PRIORITY.VISUAL.LAYOUT, lP(Sn)), r.registerLayout(r.PRIORITY.VISUAL.PROGRESSIVE_LAYOUT, fP(Sn)), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, D2(Sn)), r.registerAction({
    type: "changeAxisOrder",
    event: "changeAxisOrder",
    update: "update"
  }, function(t, e) {
    var i = t.componentType || "series";
    e.eachComponent({
      mainType: i,
      query: t
    }, function(n) {
      t.sortInfo && n.axis.setCategorySortInfo(t.sortInfo);
    });
  }), vP(r);
}
var Vh = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.getCoordSysModel = function() {
      return this.getReferringComponents("grid", qt).models[0];
    }, t.type = "cartesian2dAxis", t;
  })(dt)
);
nr(Vh, bL);
var vS = {
  show: !0,
  // zlevel: 0,
  z: 0,
  // Inverse the axis.
  inverse: !1,
  // Axis name displayed.
  name: "",
  // 'start' | 'middle' | 'end'
  nameLocation: "end",
  // By degree. By default auto rotate by nameLocation.
  nameRotate: null,
  nameTruncate: {
    maxWidth: null,
    ellipsis: "...",
    placeholder: "."
  },
  // Use global text style by default.
  nameTextStyle: {
    // textMargin: never, // The default value will be specified based on `nameLocation`.
  },
  // The gap between axisName and axisLine.
  nameGap: 15,
  // Default `false` to support tooltip.
  silent: !1,
  // Default `false` to avoid legacy user event listener fail.
  triggerEvent: !1,
  tooltip: {
    show: !1
  },
  axisPointer: {},
  axisLine: {
    show: !0,
    onZero: "auto",
    onZeroAxisIndex: null,
    lineStyle: {
      color: U.color.axisLine,
      width: 1,
      type: "solid"
    },
    // The arrow at both ends the the axis.
    symbol: ["none", "none"],
    symbolSize: [10, 15],
    breakLine: !0
  },
  axisTick: {
    show: !0,
    // Whether axisTick is inside the grid or outside the grid.
    inside: !1,
    // The length of axisTick.
    length: 5,
    lineStyle: {
      width: 1
    }
  },
  axisLabel: {
    show: !0,
    // Whether axisLabel is inside the grid or outside the grid.
    inside: !1,
    rotate: 0,
    // true | false | null/undefined (auto)
    showMinLabel: null,
    // true | false | null/undefined (auto)
    showMaxLabel: null,
    margin: 8,
    // formatter: null,
    fontSize: 12,
    color: U.color.axisLabel,
    // In scenarios like axis labels, when labels text's progression direction matches the label
    // layout direction (e.g., when all letters are in a single line), extra start/end margin is
    // needed to prevent the text from appearing visually joined. In the other case, when lables
    // are stacked (e.g., having rotation or horizontal labels on yAxis), the layout needs to be
    // compact, so NO extra top/bottom margin should be applied.
    textMargin: [0, 3]
  },
  splitLine: {
    show: !0,
    showMinLine: !0,
    showMaxLine: !0,
    lineStyle: {
      color: U.color.axisSplitLine,
      width: 1,
      type: "solid"
    }
  },
  splitArea: {
    show: !1,
    areaStyle: {
      color: [U.color.backgroundTint, U.color.backgroundTransparent]
    }
  },
  breakArea: {
    show: !0,
    itemStyle: {
      color: U.color.neutral00,
      // Break border color should be darker than the splitLine
      // because it has opacity and should be more prominent
      borderColor: U.color.border,
      borderWidth: 1,
      borderType: [3, 3],
      opacity: 0.6
    },
    zigzagAmplitude: 4,
    zigzagMinSpan: 4,
    zigzagMaxSpan: 20,
    zigzagZ: 100,
    expandOnClick: !0
  },
  breakLabelLayout: {
    moveOverlap: "auto"
  }
}, LP = vt({
  // The gap at both ends of the axis. For categoryAxis, boolean.
  boundaryGap: !0,
  // Set false to faster category collection.
  deduplication: null,
  jitter: 0,
  jitterOverlap: !0,
  jitterMargin: 2,
  // splitArea: {
  // show: false
  // },
  splitLine: {
    show: !1
  },
  axisTick: {
    // If tick is align with label when boundaryGap is true
    alignWithLabel: !1,
    interval: "auto",
    show: "auto"
  },
  axisLabel: {
    interval: "auto"
  }
}, vS), gc = vt({
  boundaryGap: [0, 0],
  axisLine: {
    // Not shown when other axis is categoryAxis in cartesian
    show: "auto"
  },
  axisTick: {
    // Not shown when other axis is categoryAxis in cartesian
    show: "auto"
  },
  // TODO
  // min/max: [30, datamin, 60] or [20, datamin] or [datamin, 60]
  splitNumber: 5,
  minorTick: {
    // Minor tick, not available for cateogry axis.
    show: !1,
    // Split number of minor ticks. The value should be in range of (0, 100)
    splitNumber: 5,
    // Length of minor tick
    length: 3,
    // Line style
    lineStyle: {
      // Default to be same with axisTick
    }
  },
  minorSplitLine: {
    show: !1,
    lineStyle: {
      color: U.color.axisMinorSplitLine,
      width: 1
    }
  }
}, vS), PP = vt({
  splitNumber: 6,
  axisLabel: {
    // The default value of TimeScale is determined in `AxisBuilder`
    // showMinLabel: false,
    // showMaxLabel: false,
    rich: {
      primary: {
        fontWeight: "bold"
      }
    }
  },
  splitLine: {
    show: !1
  }
}, gc), RP = pt({
  logBase: 10
}, gc);
const EP = {
  category: LP,
  value: gc,
  time: PP,
  log: RP
};
function qg(r, t, e, i) {
  b(L1, function(n, a) {
    var o = vt(vt({}, EP[a], !0), i, !0), s = (
      /** @class */
      (function(u) {
        V(l, u);
        function l() {
          var f = u !== null && u.apply(this, arguments) || this;
          return f.type = t + "Axis." + a, f;
        }
        return l.prototype.mergeDefaultAndTheme = function(f, h) {
          var v = Ya(this), c = v ? vo(f) : {}, d = h.getTheme();
          vt(f, d.get(a + "Axis")), vt(f, this.getDefaultOption()), f.type = Kg(f), v && Pi(f, c, v);
        }, l.prototype.optionUpdated = function() {
          var f = this.option;
          f.type === "category" && (this.__ordinalMeta = Ih.createByAxisModel(this));
        }, l.prototype.getCategories = function(f) {
          var h = this.option;
          if (h.type === "category")
            return f ? h.data : this.__ordinalMeta.categories;
        }, l.prototype.getOrdinalMeta = function() {
          return this.__ordinalMeta;
        }, l.prototype.updateAxisBreaks = function(f) {
          var h = Uu();
          return h ? h.updateModelAxisBreak(this, f) : {
            breaks: []
          };
        }, l.type = t + "Axis." + a, l.defaultOption = o, l;
      })(e)
    );
    r.registerComponentModel(s);
  }), r.registerSubTypeDefaulter(t + "Axis", Kg);
}
function Kg(r) {
  return r.type || (r.data ? "category" : "value");
}
var OP = (
  /** @class */
  (function() {
    function r(t) {
      this.type = "cartesian", this._dimList = [], this._axes = {}, this.name = t || "";
    }
    return r.prototype.getAxis = function(t) {
      return this._axes[t];
    }, r.prototype.getAxes = function() {
      return Y(this._dimList, function(t) {
        return this._axes[t];
      }, this);
    }, r.prototype.getAxesByScale = function(t) {
      return t = t.toLowerCase(), Bt(this.getAxes(), function(e) {
        return e.scale.type === t;
      });
    }, r.prototype.addAxis = function(t) {
      var e = t.dim;
      this._axes[e] = t, this._dimList.push(e);
    }, r;
  })()
), Cs = ["x", "y"];
function Qg(r) {
  return (r.type === "interval" || r.type === "time") && !Zs(r);
}
var kP = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = dr, e.dimensions = Cs, e;
    }
    return t.prototype.calcAffineTransform = function() {
      this._transform = this._invTransform = null;
      var e = this.getAxis("x").scale, i = this.getAxis("y").scale;
      if (!(!Qg(e) || !Qg(i))) {
        var n = iu(e, null), a = iu(i, null), o = this.dataToPoint([n[0], a[0]]), s = this.dataToPoint([n[1], a[1]]), u = n[1] - n[0], l = a[1] - a[0];
        if (!(!u || !l)) {
          var f = (s[0] - o[0]) / u, h = (s[1] - o[1]) / l, v = o[0] - n[0] * f, c = o[1] - a[0] * h, d = this._transform = [f, 0, 0, h, v, c];
          this._invTransform = no([], d);
        }
      }
    }, t.prototype.getBaseAxis = function() {
      return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
    }, t.prototype.containPoint = function(e) {
      var i = this.getAxis("x"), n = this.getAxis("y");
      return i.contain(i.toLocalCoord(e[0])) && n.contain(n.toLocalCoord(e[1]));
    }, t.prototype.containData = function(e) {
      return this.getAxis("x").containData(e[0]) && this.getAxis("y").containData(e[1]);
    }, t.prototype.containZone = function(e, i) {
      var n = this.dataToPoint(e), a = this.dataToPoint(i), o = this.getArea(), s = new it(n[0], n[1], a[0] - n[0], a[1] - n[1]);
      return o.intersect(s);
    }, t.prototype.dataToPoint = function(e, i, n) {
      n = n || [];
      var a = e[0], o = e[1];
      if (this._transform && a != null && isFinite(a) && o != null && isFinite(o))
        return be(n, e, this._transform);
      var s = this.getAxis("x"), u = this.getAxis("y");
      return n[0] = s.toGlobalCoord(s.dataToCoord(a, i)), n[1] = u.toGlobalCoord(u.dataToCoord(o, i)), n;
    }, t.prototype.clampData = function(e, i) {
      var n = this.getAxis("x").scale, a = this.getAxis("y").scale, o = n.getExtent(), s = a.getExtent(), u = n.parse(e[0]), l = a.parse(e[1]);
      return i = i || [], i[0] = Math.min(Math.max(Math.min(o[0], o[1]), u), Math.max(o[0], o[1])), i[1] = Math.min(Math.max(Math.min(s[0], s[1]), l), Math.max(s[0], s[1])), i;
    }, t.prototype.pointToData = function(e, i, n) {
      if (n = n || [], this._invTransform)
        return be(n, e, this._invTransform);
      var a = this.getAxis("x"), o = this.getAxis("y");
      return n[0] = a.coordToData(a.toLocalCoord(e[0]), i), n[1] = o.coordToData(o.toLocalCoord(e[1]), i), n;
    }, t.prototype.getOtherAxis = function(e) {
      return this.getAxis(e.dim === "x" ? "y" : "x");
    }, t.prototype.getArea = function(e) {
      e = e || 0;
      var i = this.getAxis("x").getGlobalExtent(), n = this.getAxis("y").getGlobalExtent(), a = Math.min(i[0], i[1]) - e, o = Math.min(n[0], n[1]) - e, s = Math.max(i[0], i[1]) - a + e, u = Math.max(n[0], n[1]) - o + e;
      return new it(a, o, s, u);
    }, t;
  })(OP)
);
function BP(r, t) {
  var e = r.scale, i = r.model, n = X1(e, i, i.ecModel, r), a = Mn(e), o = Mn(t) ? t.intervalStub : t, s = a ? e.intervalStub : e, u = e.base, l = o.getTicks(), f = o.getTicks({
    expandToNicedExtent: !0
  }), h = l.length - 1, v, c, d;
  if (h === 1)
    v = c = 0, d = 1;
  else if (h === 2) {
    var p = Ct(l[0].value - l[1].value), g = Ct(l[1].value - l[2].value);
    v = c = 0, p === g ? d = 2 : (d = 1, p < g ? v = p / g : c = g / p);
  } else {
    var m = o.getConfig().interval;
    v = (1 - (l[0].value - f[0].value) / m) % 1, c = (1 - (f[h].value - l[h].value) / m) % 1, d = h - (v ? 1 : 0) - (c ? 1 : 0);
  }
  var y = n.zoomFixMM, _ = y[0] || y[1], S = [n.fixMM[0] || _, n.fixMM[1] || _], x = e.getExtent(), w = s.getExtent(), T = T1(w, S), C, A, D, M, L, I;
  function P(Z) {
    for (var j = 50, K = 0; K < j && !Z(); K++)
      D = a ? D * ut(u, 2) : eL(D), M = Ei(D);
  }
  function R() {
    C = ft(I - D * v, M);
  }
  function E() {
    A = ft(L + D * c, M);
  }
  function z() {
    I = v ? ft(C + D * v, M) : C;
  }
  function k() {
    L = c ? ft(A - D * c, M) : A;
  }
  if (S[0] && S[1]) {
    C = T[0], A = T[1], D = (A - C) / (d + v + c);
    var X = r.getExtent(), H = Ct(X[1] - X[0]);
    M = zy([A, C], H, 0.5 / d), z(), k(), Me(M) && (D = ft(D, M));
  } else {
    var G = T[1] - T[0];
    D = a ? ut(Hy(G), 1) : ov(G / d, Gy), M = Ei(D), S[0] ? (C = T[0], P(function() {
      if (z(), L = ft(I + D * d, M), E(), A >= T[1])
        return !0;
    })) : S[1] ? (A = T[1], P(function() {
      if (k(), I = ft(L - D * d, M), R(), C <= T[0])
        return !0;
    })) : P(function() {
      I = ft(Ln(T[0] / D) * D, M), L = ft(Ii(T[1] / D) * D, M);
      var Z = yr((L - I) / D);
      if (Z <= d) {
        var j = d - Z, K = void 0, nt = n.incl0 || a;
        if (nt && T[0] === 0)
          K = [0, j];
        else if (nt && T[1] === 0)
          K = [j, 0];
        else {
          var ht = Ii(j / 2);
          K = j % 2 === 0 ? [ht, ht] : C + A < T[0] + T[1] ? [ht, ht + 1] : [ht + 1, ht];
        }
        if (I = ft(I - D * K[0], M), L = ft(L + D * K[1], M), R(), E(), C <= T[0] && A >= T[1])
          return !0;
      }
    });
  }
  E1(e, S, w, [C, A], x, {
    // NOTE: Even in LogScale, `interval` should not be in log space.
    interval: D,
    // Force ticks count, otherwise cumulative error may cause more unexpected ticks to be generated.
    // Though the overlapping tick labels may be auto-ignored, but probably unexpected, e.g., the min
    // tick label is ignored but the secondary min tick label is shown, which is unexpected when
    // `axis.min` is user-specified or dataZoom-specified.
    intervalCount: d,
    intervalPrecision: M,
    niceExtent: [I, L]
  });
}
var Jg = [
  [3, 1],
  [0, 2]
  // xyIdx 1 => 'y'
], NP = (
  /** @class */
  (function() {
    function r(t, e, i) {
      this.type = "grid", this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this.axisPointerEnabled = !0, this.dimensions = Cs, this._initCartesian(t, e, i), this.model = t;
    }
    return r.prototype.getRect = function() {
      return this._rect;
    }, r.prototype.update = function(t, e) {
      var i = this._axesMap;
      b(this._axesList, function(o) {
        W1(o, kL);
        var s = o.scale;
        fe(s) && s.setSortInfo(o.model.get("categorySortInfo"));
      });
      function n(o) {
        for (var s = ot(o), u = [], l = s.length - 1; l >= 0; l--) {
          var f = o[+s[l]];
          f.__alignTo ? u.push(f) : Ig(f);
        }
        b(u, function(h) {
          zP(h, h.__alignTo) ? Ig(h) : BP(h, h.__alignTo.scale);
        });
      }
      n(i.x), n(i.y);
      var a = {};
      b(i.x, function(o) {
        jg(i, "y", o, a);
      }), b(i.y, function(o) {
        jg(i, "x", o, a);
      }), this.resize(this.model, e);
    }, r.prototype.resize = function(t, e, i) {
      var n = Yv(t, e), a = this._rect = Bn(t.getBoxLayoutParams(), n.refContainer), o = this._axesMap, s = this._coordsList, u = t.get("containLabel");
      if (cS(o, a), !i) {
        var l = HP(a, s, o, u, e), f = void 0;
        if (u)
          f = im(a.clone(), "axisLabel", null, a, o, l, n);
        else {
          var h = GP(t, a, n), v = h.outerBoundsRect, c = h.parsedOuterBoundsContain, d = h.outerBoundsClamp;
          v && (f = im(v, c, d, a, o, l, n));
        }
        dS(a, o, ke.determine, null, f, n), b(this._coordsList, function(p) {
          p.calcAffineTransform();
        });
      }
    }, r.prototype.getAxis = function(t, e) {
      var i = this._axesMap[t];
      if (i != null)
        return i[e || 0];
    }, r.prototype.getAxes = function() {
      return this._axesList.slice();
    }, r.prototype.getCartesian = function(t, e) {
      if (t != null && e != null) {
        var i = "x" + t + "y" + e;
        return this._coordsMap[i];
      }
      $(t) && (e = t.yAxisIndex, t = t.xAxisIndex);
      for (var n = 0, a = this._coordsList; n < a.length; n++)
        if (a[n].getAxis("x").index === t || a[n].getAxis("y").index === e)
          return a[n];
    }, r.prototype.getCartesians = function() {
      return this._coordsList.slice();
    }, r.prototype.convertToPixel = function(t, e, i) {
      var n = this._findConvertTarget(e);
      return n.cartesian ? n.cartesian.dataToPoint(i) : n.axis ? n.axis.toGlobalCoord(n.axis.dataToCoord(i)) : null;
    }, r.prototype.convertFromPixel = function(t, e, i) {
      var n = this._findConvertTarget(e);
      return n.cartesian ? n.cartesian.pointToData(i) : n.axis ? n.axis.coordToData(n.axis.toLocalCoord(i)) : null;
    }, r.prototype._findConvertTarget = function(t) {
      var e = t.seriesModel, i = t.xAxisModel || e && e.getReferringComponents("xAxis", qt).models[0], n = t.yAxisModel || e && e.getReferringComponents("yAxis", qt).models[0], a = t.gridModel, o = this._coordsList, s, u;
      if (e)
        s = e.coordinateSystem, st(o, s) < 0 && (s = null);
      else if (i && n)
        s = this.getCartesian(i.componentIndex, n.componentIndex);
      else if (i)
        u = this.getAxis("x", i.componentIndex);
      else if (n)
        u = this.getAxis("y", n.componentIndex);
      else if (a) {
        var l = a.coordinateSystem;
        l === this && (s = this._coordsList[0]);
      }
      return {
        cartesian: s,
        axis: u
      };
    }, r.prototype.containPoint = function(t) {
      var e = this._coordsList[0];
      if (e)
        return e.containPoint(t);
    }, r.prototype._initCartesian = function(t, e, i) {
      var n = this, a = this, o = {
        left: !1,
        right: !1,
        top: !1,
        bottom: !1
      }, s = {
        x: {},
        y: {}
      }, u = {
        x: 0,
        y: 0
      };
      if (e.eachComponent("xAxis", l("x"), this), e.eachComponent("yAxis", l("y"), this), !u.x || !u.y) {
        this._axesMap = {}, this._axesList = [];
        return;
      }
      this._axesMap = s, b(s.x, function(f, h) {
        b(s.y, function(v, c) {
          var d = "x" + h + "y" + c, p = new kP(d);
          p.master = n, p.model = t, n._coordsMap[d] = p, n._coordsList.push(p), p.addAxis(f), p.addAxis(v);
        });
      }), em(s.x), em(s.y);
      function l(f) {
        return function(h, v) {
          if (VP(h, t)) {
            var c = h.get("position");
            f === "x" ? c !== "top" && c !== "bottom" && (c = o.bottom ? "top" : "bottom") : c !== "left" && c !== "right" && (c = o.left ? "right" : "left"), o[c] = !0;
            var d = cL(h), p = new I2(f, dL(h, d), [0, 0], d, c);
            p.onBand = O1(p.scale, h), p.inverse = h.get("inverse"), h.axis = p, p.model = h, p.grid = a, p.index = v, a._axesList.push(p), s[f][v] = p, u[f]++;
          }
        };
      }
    }, r.prototype.getTooltipAxes = function(t) {
      var e = [], i = [];
      return b(this.getCartesians(), function(n) {
        var a = t != null && t !== "auto" ? n.getAxis(t) : n.getBaseAxis(), o = n.getOtherAxis(a);
        st(e, a) < 0 && e.push(a), st(i, o) < 0 && i.push(o);
      }), {
        baseAxes: e,
        otherAxes: i
      };
    }, r.create = function(t, e) {
      var i = [];
      return t.eachComponent("grid", function(n, a) {
        var o = new r(n, t, e);
        o.name = "grid_" + a, o.resize(n, e, !0), n.coordinateSystem = o, i.push(o), b(o._axesList, function(s) {
          zL(s, r.dimIdxMap);
        });
      }), t.eachSeries(function(n) {
        var a, o;
        AC({
          targetModel: n,
          coordSysType: dr,
          coordSysProvider: s
        });
        function s() {
          var u = $2(n), l = u.xAxisModel, f = u.yAxisModel;
          a = l.axis, o = f.axis;
          var h = l.getCoordSysModel(), v = h.coordinateSystem;
          return v.getCartesian(l.componentIndex, f.componentIndex);
        }
        a && o && (Mg(a, n, dr), Mg(o, n, dr));
      }, this), i;
    }, r.dimensions = Cs, r.dimIdxMap = ac(Cs), r;
  })()
);
function VP(r, t) {
  return r.getCoordSysModel() === t;
}
function jg(r, t, e, i) {
  e.getAxesOnZeroOf = function() {
    return a ? [a] : [];
  };
  var n = r[t], a, o = e.model, s = o.get(["axisLine", "onZero"]), u = o.get(["axisLine", "onZeroAxisIndex"]);
  if (!s)
    return;
  if (u != null)
    tm(s, n[u]) && (a = n[u]);
  else
    for (var l in n)
      if (ie(n, l) && tm(s, n[l]) && !i[f(n[l])]) {
        a = n[l];
        break;
      }
  a && (i[f(a)] = !0);
  function f(h) {
    return h.dim + "_" + h.index;
  }
}
function tm(r, t) {
  if (!t)
    return !1;
  var e = t.scale, i = pL(e, 0), n = t && t.type !== "category" && t.type !== "time" && i !== Lh;
  return n && r === "auto" && _L(t) && (n = !1), n;
}
function em(r) {
  for (var t = ot(r), e, i = [], n = t.length - 1; n >= 0; n--) {
    var a = r[+t[n]];
    b1(a.scale) && R1(a.model, a.type) == null && (a.model.get("alignTicks") && a.model.get("interval") == null ? i.push(a) : e = a);
  }
  e || (e = i.pop()), e && b(i, function(o) {
    o.__alignTo = e;
  });
}
function zP(r, t) {
  return Zs(r.scale) || Zs(t.scale) || t.scale.getTicks().length < 2;
}
function FP(r, t) {
  var e = r.getExtent(), i = e[0] + e[1];
  r.toGlobalCoord = r.dim === "x" ? function(n) {
    return n + t;
  } : function(n) {
    return i - n + t;
  }, r.toLocalCoord = r.dim === "x" ? function(n) {
    return n - t;
  } : function(n) {
    return i - n + t;
  };
}
function cS(r, t) {
  b(r.x, function(e) {
    return rm(e, t.x, t.width);
  }), b(r.y, function(e) {
    return rm(e, t.y, t.height);
  });
}
function rm(r, t, e) {
  var i = [0, e], n = r.inverse ? 1 : 0;
  r.setExtent(i[n], i[1 - n]), FP(r, t);
}
function im(r, t, e, i, n, a, o) {
  dS(i, n, ke.estimate, t, !1, o);
  var s = [0, 0, 0, 0];
  l(0), l(1), f(i, 0, NaN), f(i, 1, NaN);
  var u = ly(s, function(v) {
    return v > 0;
  }) == null;
  return Ws(i, s, !0, !0, e), cS(n, i), u;
  function l(v) {
    b(n[yi[v]], function(c) {
      if (Qa(c.model)) {
        var d = a.ensureRecord(c.model), p = d.labelInfoList;
        if (p)
          for (var g = 0; g < p.length; g++) {
            var m = p[g], y = c.scale.normalize(Gu(c.scale, Oi(m.label).labelInfo.tick));
            y = v === 1 ? 1 - y : y, f(m.rect, v, y), f(m.rect, 1 - v, NaN);
          }
        var _ = d.nameLayout;
        if (_) {
          var y = Cn(d.nameLocation) ? 0.5 : NaN;
          f(_.rect, v, y), f(_.rect, 1 - v, NaN);
        }
      }
    });
  }
  function f(v, c, d) {
    var p = r[yi[c]] - v[yi[c]], g = v[Fa[c]] + v[yi[c]] - (r[Fa[c]] + r[yi[c]]);
    p = h(p, 1 - d), g = h(g, d);
    var m = Jg[c][0], y = Jg[c][1];
    s[m] = ut(s[m], p), s[y] = ut(s[y], g);
  }
  function h(v, c) {
    return v > 0 && !Er(c) && c > 1e-4 && (v /= c), v;
  }
}
function HP(r, t, e, i, n) {
  var a = new eS(UP);
  return b(e, function(o) {
    return b(o, function(s) {
      if (Qa(s.model)) {
        var u = !i;
        s.axisBuilder = q2(r, t, s.model, n, a, u);
      }
    });
  }), a;
}
function dS(r, t, e, i, n, a) {
  var o = e === ke.determine;
  b(t, function(l) {
    return b(l, function(f) {
      Qa(f.model) && (K2(f.axisBuilder, r, f.model), f.axisBuilder.build(o ? {
        axisTickLabelDetermine: !0
      } : {
        axisTickLabelEstimate: !0
      }, {
        noPxChange: n
      }));
    });
  });
  var s = {
    x: 0,
    y: 0
  };
  u(0), u(1);
  function u(l) {
    s[yi[1 - l]] = r[Fa[l]] <= a.refContainer[Fa[l]] * 0.5 ? 0 : 1 - l === 1 ? 2 : 1;
  }
  b(t, function(l, f) {
    return b(l, function(h) {
      Qa(h.model) && ((i === "all" || o) && h.axisBuilder.build({
        axisName: !0
      }, {
        nameMarginLevel: s[f]
      }), o && h.axisBuilder.build({
        axisLine: !0
      }));
    });
  });
}
function GP(r, t, e) {
  var i, n = r.get("outerBoundsMode", !0);
  n === "same" ? i = t.clone() : (n == null || n === "auto") && (i = Bn(r.get("outerBounds", !0) || sS, e.refContainer));
  var a = r.get("outerBoundsContain", !0), o;
  a == null || a === "auto" || st(["all", "axisLabel"], a) < 0 ? o = "all" : o = a;
  var s = [Jf(W(r.get("outerBoundsClampWidth", !0), hu[0]), t.width), Jf(W(r.get("outerBoundsClampHeight", !0), hu[1]), t.height)];
  return {
    outerBoundsRect: i,
    parsedOuterBoundsContain: o,
    outerBoundsClamp: s
  };
}
var UP = function(r, t, e, i, n, a) {
  var o = e.axis.dim === "x" ? "y" : "x";
  rS(r, t, e, i, n, a), Cn(r.nameLocation) || b(t.recordMap[o], function(s) {
    s && s.labelInfoList && s.dirVec && nS(s.labelInfoList, s.dirVec, i, n);
  });
};
function WP(r, t) {
  var e = {
    /**
     * key: makeKey(axis.model)
     * value: {
     *      axis,
     *      coordSys,
     *      axisPointerModel,
     *      triggerTooltip,
     *      triggerEmphasis,
     *      involveSeries,
     *      snap,
     *      seriesModels,
     *      seriesDataCount
     * }
     */
    axesInfo: {},
    seriesInvolved: !1,
    /**
     * key: makeKey(coordSys.model)
     * value: Object: key makeKey(axis.model), value: axisInfo
     */
    coordSysAxesInfo: {},
    coordSysMap: {}
  };
  return YP(e, r, t), e.seriesInvolved && ZP(e, r), e;
}
function YP(r, t, e) {
  var i = t.getComponent("tooltip"), n = t.getComponent("axisPointer"), a = n.get("link", !0) || [], o = [];
  b(e.getCoordinateSystems(), function(s) {
    if (!s.axisPointerEnabled)
      return;
    var u = Ja(s.model), l = r.coordSysAxesInfo[u] = {};
    r.coordSysMap[u] = s;
    var f = s.model, h = f.getModel("tooltip", i);
    if (b(s.getAxes(), Jt(p, !1, null)), s.getTooltipAxes && i && h.get("show")) {
      var v = h.get("trigger") === "axis", c = h.get(["axisPointer", "type"]) === "cross", d = s.getTooltipAxes(h.get(["axisPointer", "axis"]));
      (v || c) && b(d.baseAxes, Jt(p, c ? "cross" : !0, v)), c && b(d.otherAxes, Jt(p, "cross", !1));
    }
    function p(g, m, y) {
      var _ = y.model.getModel("axisPointer", n), S = _.get("show");
      if (!(!S || S === "auto" && !g && !zh(_))) {
        m == null && (m = _.get("triggerTooltip")), _ = g ? XP(y, h, n, t, g, m) : _;
        var x = _.get("snap"), w = _.get("triggerEmphasis"), T = Ja(y.model), C = m || x || y.type === "category", A = r.axesInfo[T] = {
          key: T,
          axis: y,
          coordSys: s,
          axisPointerModel: _,
          triggerTooltip: m,
          triggerEmphasis: w,
          involveSeries: C,
          snap: x,
          useHandle: zh(_),
          seriesModels: [],
          linkGroup: null
        };
        l[T] = A, r.seriesInvolved = r.seriesInvolved || C;
        var D = $P(a, y);
        if (D != null) {
          var M = o[D] || (o[D] = {
            axesInfo: {}
          });
          M.axesInfo[T] = A, M.mapper = a[D].mapper, A.linkGroup = M;
        }
      }
    }
  });
}
function XP(r, t, e, i, n, a) {
  var o = t.getModel("axisPointer"), s = ["type", "snap", "lineStyle", "shadowStyle", "label", "animation", "animationDurationUpdate", "animationEasingUpdate", "z"], u = {};
  b(s, function(v) {
    u[v] = J(o.get(v));
  }), u.snap = r.type !== "category" && !!a, o.get("type") === "cross" && (u.type = "line");
  var l = u.label || (u.label = {});
  if (l.show == null && (l.show = !1), n === "cross") {
    var f = o.get(["label", "show"]);
    if (l.show = f ?? !0, !a) {
      var h = u.lineStyle = o.get("crossStyle");
      h && pt(l, h.textStyle);
    }
  }
  return r.model.getModel("axisPointer", new Tt(u, e, i));
}
function ZP(r, t) {
  t.eachSeries(function(e) {
    var i = e.coordinateSystem, n = e.get(["tooltip", "trigger"], !0), a = e.get(["tooltip", "show"], !0);
    !i || !i.model || n === "none" || n === !1 || n === "item" || a === !1 || e.get(["axisPointer", "show"], !0) === !1 || b(r.coordSysAxesInfo[Ja(i.model)], function(o) {
      var s = o.axis;
      i.getAxis(s.dim) === s && (o.seriesModels.push(e), o.seriesDataCount == null && (o.seriesDataCount = 0), o.seriesDataCount += e.getData().count());
    });
  });
}
function $P(r, t) {
  for (var e = t.model, i = t.dim, n = 0; n < r.length; n++) {
    var a = r[n] || {};
    if (vf(a[i + "AxisId"], e.id) || vf(a[i + "AxisIndex"], e.componentIndex) || vf(a[i + "AxisName"], e.name))
      return n;
  }
}
function vf(r, t) {
  return r === "all" || N(r) && st(r, t) >= 0 || r === t;
}
function qP(r) {
  var t = mc(r);
  if (t) {
    var e = t.axisPointerModel, i = t.axis.scale, n = e.option, a = e.get("status"), o = e.get("value");
    o != null && (o = i.parse(o));
    var s = zh(e);
    a == null && (n.status = s ? "show" : "hide");
    var u = i.getExtent();
    // Pick a value on axis when initializing.
    (o == null || o > u[1]) && (o = u[1]), o < u[0] && (o = u[0]), n.value = o, s && (n.status = t.axis.scale.isBlank() ? "hide" : "show");
  }
}
function mc(r) {
  var t = (r.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
  return t && t.axesInfo[Ja(r)];
}
function KP(r) {
  var t = mc(r);
  return t && t.axisPointerModel;
}
function zh(r) {
  return !!r.get(["handle", "show"]);
}
function Ja(r) {
  return r.type + "||" + r.id;
}
var nm = {}, pS = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.axisPointerClass && qP(e), r.prototype.render.apply(this, arguments), this._doUpdateAxisPointerClass(e, n, !0);
    }, t.prototype.updateAxisPointer = function(e, i, n, a) {
      this._doUpdateAxisPointerClass(e, n, !1);
    }, t.prototype.remove = function(e, i) {
      var n = this._axisPointer;
      n && n.remove(i);
    }, t.prototype.dispose = function(e, i) {
      this._disposeAxisPointer(i), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._doUpdateAxisPointerClass = function(e, i, n) {
      var a = t.getAxisPointerClass(this.axisPointerClass);
      if (a) {
        var o = KP(e);
        o ? (this._axisPointer || (this._axisPointer = new a())).render(e, o, i, n) : this._disposeAxisPointer(i);
      }
    }, t.prototype._disposeAxisPointer = function(e) {
      this._axisPointer && this._axisPointer.dispose(e), this._axisPointer = null;
    }, t.registerAxisPointerClass = function(e, i) {
      nm[e] = i;
    }, t.getAxisPointerClass = function(e) {
      return e && nm[e];
    }, t.type = "axis", t;
  })(Oe)
), Fh = lt();
function QP(r, t, e, i) {
  var n = e.axis;
  if (!n.scale.isBlank()) {
    var a = e.getModel("splitArea"), o = a.getModel("areaStyle"), s = o.get("color"), u = i.coordinateSystem.getRect(), l = n.getTicksCoords({
      tickModel: a,
      breakTicks: "none",
      pruneByBreak: "preserve_extent_bound"
    });
    if (l.length) {
      var f = s.length, h = Fh(r).splitAreaColors, v = Q(), c = 0;
      if (h)
        for (var d = 0; d < l.length; d++) {
          var p = h.get(l[d].tickValue);
          if (p != null) {
            c = (p + (f - 1) * d) % f;
            break;
          }
        }
      var g = n.toGlobalCoord(l[0].coord), m = o.getAreaStyle();
      s = N(s) ? s : [s];
      for (var d = 1; d < l.length; d++) {
        var y = n.toGlobalCoord(l[d].coord), _ = void 0, S = void 0, x = void 0, w = void 0;
        n.isHorizontal() ? (_ = g, S = u.y, x = y - _, w = u.height, g = _ + x) : (_ = u.x, S = g, x = u.width, w = y - S, g = S + w);
        var T = l[d - 1].tickValue;
        T != null && v.set(T, c), t.add(new _t({
          anid: T != null ? "area_" + T : null,
          shape: {
            x: _,
            y: S,
            width: x,
            height: w
          },
          style: pt({
            fill: s[c]
          }, m),
          autoBatch: !0,
          silent: !0
        })), c = (c + 1) % f;
      }
      Fh(r).splitAreaColors = v;
    }
  }
}
function JP(r) {
  Fh(r).splitAreaColors = null;
}
var jP = ["splitArea", "splitLine", "minorSplitLine", "breakArea"], gS = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.axisPointerClass = "CartesianAxisPointer", e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.group.removeAll();
      var o = this._axisGroup;
      if (this._axisGroup = new kt(), this.group.add(this._axisGroup), !!Qa(e)) {
        this._axisGroup.add(e.axis.axisBuilder.group), b(jP, function(u) {
          e.get([u, "show"]) && tR[u](this, this._axisGroup, e, e.getCoordSysModel(), n);
        }, this);
        var s = a && a.type === "changeAxisOrder" && a.isInitSort;
        s || H0(o, this._axisGroup, e), r.prototype.render.call(this, e, i, n, a);
      }
    }, t.prototype.remove = function() {
      JP(this);
    }, t.type = "cartesianAxis", t;
  })(pS)
), tR = {
  splitLine: function(r, t, e, i, n) {
    var a = e.axis;
    if (!a.scale.isBlank()) {
      var o = e.getModel("splitLine"), s = o.getModel("lineStyle"), u = s.get("color"), l = o.get("showMinLine") !== !1, f = o.get("showMaxLine") !== !1;
      u = N(u) ? u : [u];
      for (var h = i.coordinateSystem.getRect(), v = a.isHorizontal(), c = 0, d = a.getTicksCoords({
        tickModel: o,
        breakTicks: "none",
        pruneByBreak: "preserve_extent_bound"
      }), p = [], g = [], m = s.getLineStyle(), y = 0; y < d.length; y++) {
        var _ = a.toGlobalCoord(d[y].coord);
        if (!(y === 0 && !l || y === d.length - 1 && !f)) {
          var S = d[y].tickValue;
          v ? (p[0] = _, p[1] = h.y, g[0] = _, g[1] = h.y + h.height) : (p[0] = h.x, p[1] = _, g[0] = h.x + h.width, g[1] = _);
          var x = c++ % u.length, w = new Fr({
            anid: S != null ? "line_" + S : null,
            autoBatch: !0,
            shape: {
              x1: p[0],
              y1: p[1],
              x2: g[0],
              y2: g[1]
            },
            style: pt({
              stroke: u[x]
            }, m),
            silent: !0
          });
          Ha(w.shape, m.lineWidth), t.add(w);
        }
      }
    }
  },
  minorSplitLine: function(r, t, e, i, n) {
    var a = e.axis, o = e.getModel("minorSplitLine"), s = o.getModel("lineStyle"), u = i.coordinateSystem.getRect(), l = a.isHorizontal(), f = a.getMinorTicksCoords();
    if (f.length)
      for (var h = [], v = [], c = s.getLineStyle(), d = 0; d < f.length; d++)
        for (var p = 0; p < f[d].length; p++) {
          var g = a.toGlobalCoord(f[d][p].coord);
          l ? (h[0] = g, h[1] = u.y, v[0] = g, v[1] = u.y + u.height) : (h[0] = u.x, h[1] = g, v[0] = u.x + u.width, v[1] = g);
          var m = new Fr({
            anid: "minor_line_" + f[d][p].tickValue,
            autoBatch: !0,
            shape: {
              x1: h[0],
              y1: h[1],
              x2: v[0],
              y2: v[1]
            },
            style: c,
            silent: !0
          });
          Ha(m.shape, c.lineWidth), t.add(m);
        }
  },
  splitArea: function(r, t, e, i, n) {
    QP(r, t, e, i);
  },
  breakArea: function(r, t, e, i, n) {
    var a = Uu(), o = e.axis.scale;
    a && o.type !== "ordinal" && a.rectCoordBuildBreakAxis(t, r, e, i.coordinateSystem.getRect(), n);
  }
}, mS = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "xAxis", t;
  })(gS)
), eR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = mS.type, e;
    }
    return t.type = "yAxis", t;
  })(gS)
), rR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "grid", e;
    }
    return t.prototype.render = function(e, i) {
      this.group.removeAll(), e.get("show") && this.group.add(new _t({
        shape: e.coordinateSystem.getRect(),
        style: pt({
          fill: e.get("backgroundColor")
        }, e.getItemStyle()),
        silent: !0,
        z2: -1
      }));
    }, t.type = "grid", t;
  })(Oe)
), am = {
  // gridIndex: 0,
  // gridId: '',
  offset: 0
};
function iR(r) {
  r.registerComponentView(rR), r.registerComponentModel(iP), r.registerCoordinateSystem("cartesian2d", NP), qg(r, "x", Vh, am), qg(r, "y", Vh, am), r.registerComponentView(mS), r.registerComponentView(eR), r.registerPreprocessor(function(t) {
    t.xAxis && t.yAxis && !t.grid && (t.grid = {});
  });
}
var nR = lt();
function om(r, t) {
  return !!nR(r)[t];
}
Bi({
  type: "takeGlobalCursor",
  event: "globalCursorTaken",
  update: "update"
}, Pt);
var aR = {
  axisPointer: 1,
  tooltip: 1,
  brush: 1
};
function oR(r, t, e) {
  var i = t.getComponentByElement(r.topTarget);
  if (!i || i === e || aR.hasOwnProperty(i.mainType))
    return !1;
  var n = i.coordinateSystem;
  if (!n || n.model === e)
    return !1;
  var a = Ua(i), o = Ua(e);
  return !((a.zlevel - o.zlevel || a.z - o.z) <= 0);
}
var sR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i._zr = e;
      var n = q(i._mousedownHandler, i), a = q(i._mousemoveHandler, i), o = q(i._mouseupHandler, i), s = q(i._mousewheelHandler, i), u = q(i._pinchHandler, i);
      return i.enable = function(l, f) {
        var h = f.zInfo, v = Ua(h.component), c = v.z, d = v.zlevel, p = {
          component: h.component,
          z: c,
          zlevel: d,
          // By default roam controller is the lowest z2 comparing to other elememts in a component.
          z2: W(h.z2, -1 / 0)
        }, g = O({}, f.triggerInfo);
        this._opt = pt(O({}, f), {
          zoomOnMouseWheel: !0,
          moveOnMouseMove: !0,
          // By default, wheel do not trigger move.
          moveOnMouseWheel: !1,
          preventDefaultMouseMove: !0,
          zInfoParsed: p,
          triggerInfo: g,
          cursorGrab: "grab",
          cursorGrabbing: "grabbing"
        }), l == null && (l = !0), (!this._enabled || this._controlType !== l) && (this.disable(), this._enabled = !0, (l === !0 || l === "move" || l === "pan") && (na(e, "mousedown", n, p), na(e, "mousemove", a, p), na(e, "mouseup", o, p)), (l === !0 || l === "scale" || l === "zoom") && (na(e, "mousewheel", s, p), na(e, "pinch", u, p)));
      }, i.disable = function() {
        this._enabled && (this._enabled = !1, aa(e, "mousedown", n), aa(e, "mousemove", a), aa(e, "mouseup", o), aa(e, "mousewheel", s), aa(e, "pinch", u));
      }, i;
    }
    return t.prototype.isDragging = function() {
      return this._dragging;
    }, t.prototype.isPinching = function() {
      return this._pinching;
    }, t.prototype._checkPointer = function(e, i, n) {
      var a = this._opt, o = a.zInfoParsed;
      if (oR(e, a.api, o.component))
        return !1;
      var s = a.triggerInfo, u = s.roamTrigger, l = !1;
      return u === "global" && (l = !0), l || (l = s.isInSelf(e, i, n)), l && s.isInClip && !s.isInClip(e, i, n) && (l = !1), l;
    }, t.prototype._decideCursorStyle = function(e, i, n, a) {
      var o = e.target;
      if (!o && this._checkPointer(e, i, n))
        return this._opt.cursorGrab;
      if (a)
        return o && o.cursor || "default";
    }, t.prototype.dispose = function() {
      this.disable();
    }, t.prototype._mousedownHandler = function(e) {
      if (!(Ec(e) || ia(e))) {
        for (var i = e.target; i; ) {
          if (i.draggable)
            return;
          i = i.__hostTarget || i.parent;
        }
        var n = e.offsetX, a = e.offsetY;
        this._checkPointer(e, n, a) && (this._x = n, this._y = a, this._dragging = !0);
      }
    }, t.prototype._mousemoveHandler = function(e) {
      var i = this._zr;
      if (!(e.gestureEvent === "pinch" || om(i, "globalPan") || ia(e))) {
        var n = e.offsetX, a = e.offsetY;
        if (!this._dragging || !As("moveOnMouseMove", e, this._opt)) {
          var o = this._decideCursorStyle(e, n, a, !1);
          o && i.setCursorStyle(o);
          return;
        }
        i.setCursorStyle(this._opt.cursorGrabbing);
        var s = this._x, u = this._y, l = n - s, f = a - u;
        this._x = n, this._y = a, this._opt.preventDefaultMouseMove && gr(e.event), e.__ecRoamConsumed = !0, sm(this, "pan", "moveOnMouseMove", e, {
          dx: l,
          dy: f,
          oldX: s,
          oldY: u,
          newX: n,
          newY: a,
          isAvailableBehavior: null
        });
      }
    }, t.prototype._mouseupHandler = function(e) {
      if (!ia(e)) {
        var i = this._zr;
        if (!Ec(e)) {
          this._dragging = !1;
          var n = this._decideCursorStyle(e, e.offsetX, e.offsetY, !0);
          n && i.setCursorStyle(n);
        }
      }
    }, t.prototype._mousewheelHandler = function(e) {
      if (!ia(e)) {
        var i = As("zoomOnMouseWheel", e, this._opt), n = As("moveOnMouseWheel", e, this._opt), a = e.wheelDelta, o = Math.abs(a), s = e.offsetX, u = e.offsetY;
        if (!(a === 0 || !i && !n)) {
          if (i) {
            var l = o > 3 ? 1.4 : o > 1 ? 1.2 : 1.1, f = a > 0 ? l : 1 / l;
            this._checkTriggerMoveZoom(this, "zoom", "zoomOnMouseWheel", e, {
              scale: f,
              originX: s,
              originY: u,
              isAvailableBehavior: null
            });
          }
          if (n) {
            var h = Math.abs(a), v = (a > 0 ? 1 : -1) * (h > 3 ? 0.4 : h > 1 ? 0.15 : 0.05);
            this._checkTriggerMoveZoom(this, "scrollMove", "moveOnMouseWheel", e, {
              scrollDelta: v,
              originX: s,
              originY: u,
              isAvailableBehavior: null
            });
          }
        }
      }
    }, t.prototype._pinchHandler = function(e) {
      if (!(om(this._zr, "globalPan") || ia(e))) {
        var i = e.pinchScale > 1 ? 1.1 : 1 / 1.1;
        this._checkTriggerMoveZoom(this, "zoom", null, e, {
          scale: i,
          originX: e.pinchX,
          originY: e.pinchY,
          isAvailableBehavior: null
        });
      }
    }, t.prototype._checkTriggerMoveZoom = function(e, i, n, a, o) {
      e._checkPointer(a, o.originX, o.originY) && (gr(a.event), a.__ecRoamConsumed = !0, sm(e, i, n, a, o));
    }, t;
  })(ar)
);
function ia(r) {
  return r.__ecRoamConsumed;
}
var uR = lt();
function Yu(r) {
  var t = uR(r);
  return t.roam = t.roam || {}, t.uniform = t.uniform || {}, t;
}
function na(r, t, e, i) {
  for (var n = Yu(r), a = n.roam, o = a[t] = a[t] || [], s = 0; s < o.length; s++) {
    var u = o[s].zInfoParsed;
    if ((u.zlevel - i.zlevel || u.z - i.z || u.z2 - i.z2) <= 0)
      break;
  }
  o.splice(s, 0, {
    listener: e,
    zInfoParsed: i
  }), lR(r, t);
}
function aa(r, t, e) {
  for (var i = Yu(r), n = i.roam[t] || [], a = 0; a < n.length; a++)
    if (n[a].listener === e) {
      n.splice(a, 1), n.length || fR(r, t);
      return;
    }
}
function lR(r, t) {
  var e = Yu(r);
  e.uniform[t] || r.on(t, e.uniform[t] = function(i) {
    var n = e.roam[t];
    if (n)
      for (var a = 0; a < n.length; a++)
        n[a].listener(i);
  });
}
function fR(r, t) {
  var e = Yu(r), i = e.uniform;
  i[t] && (r.off(t, i[t]), i[t] = null);
}
function sm(r, t, e, i, n) {
  n.isAvailableBehavior = q(As, null, e, i), r.trigger(t, n);
}
function As(r, t, e) {
  var i = e[r];
  return !r || i && (!F(i) || t.event[i + "Key"]);
}
var ja = b, hR = $, vu = -1, Ut = (
  /** @class */
  (function() {
    function r(t) {
      var e = t.mappingMethod, i = t.type, n = this.option = J(t);
      this.type = i, this.mappingMethod = e, this._normalizeData = dR[e];
      var a = r.visualHandlers[i];
      this.applyVisual = a.applyVisual, this.getColorMapper = a.getColorMapper, this._normalizedToVisual = a._normalizedToVisual[e], e === "piecewise" ? (cf(n), vR(n)) : e === "category" ? n.categories ? cR(n) : cf(n, !0) : (Te(e !== "linear" || n.dataExtent), cf(n));
    }
    return r.prototype.mapValueToVisual = function(t) {
      var e = this._normalizeData(t);
      return this._normalizedToVisual(e, t);
    }, r.prototype.getNormalizer = function() {
      return q(this._normalizeData, this);
    }, r.listVisualTypes = function() {
      return ot(r.visualHandlers);
    }, r.isValidType = function(t) {
      return r.visualHandlers.hasOwnProperty(t);
    }, r.eachVisual = function(t, e, i) {
      $(t) ? b(t, e, i) : e.call(i, t);
    }, r.mapVisual = function(t, e, i) {
      var n, a = N(t) ? [] : $(t) ? {} : (n = !0, null);
      return r.eachVisual(t, function(o, s) {
        var u = e.call(i, o, s);
        n ? a = u : a[s] = u;
      }), a;
    }, r.retrieveVisuals = function(t) {
      var e = {}, i;
      return t && ja(r.visualHandlers, function(n, a) {
        t.hasOwnProperty(a) && (e[a] = t[a], i = !0);
      }), i ? e : null;
    }, r.prepareVisualTypes = function(t) {
      if (N(t))
        t = t.slice();
      else if (hR(t)) {
        var e = [];
        ja(t, function(i, n) {
          e.push(n);
        }), t = e;
      } else
        return [];
      return t.sort(function(i, n) {
        return n === "color" && i !== "color" && i.indexOf("color") === 0 ? 1 : -1;
      }), t;
    }, r.dependsOn = function(t, e) {
      return e === "color" ? !!(t && t.indexOf(e) === 0) : t === e;
    }, r.findPieceIndex = function(t, e, i) {
      for (var n, a = 1 / 0, o = 0, s = e.length; o < s; o++) {
        var u = e[o].value;
        if (u != null) {
          if (u === t || F(u) && u === t + "")
            return o;
          i && v(u, o);
        }
      }
      for (var o = 0, s = e.length; o < s; o++) {
        var l = e[o], f = l.interval, h = l.close;
        if (f) {
          if (f[0] === -1 / 0) {
            if (ss(h[1], t, f[1]))
              return o;
          } else if (f[1] === 1 / 0) {
            if (ss(h[0], f[0], t))
              return o;
          } else if (ss(h[0], f[0], t) && ss(h[1], t, f[1]))
            return o;
          i && v(f[0], o), i && v(f[1], o);
        }
      }
      if (i)
        return t === 1 / 0 ? e.length - 1 : t === -1 / 0 ? 0 : n;
      function v(c, d) {
        var p = Math.abs(c - t);
        p < a && (a = p, n = d);
      }
    }, r.visualHandlers = {
      color: {
        applyVisual: oa("color"),
        getColorMapper: function() {
          var t = this.option;
          return q(t.mappingMethod === "category" ? function(e, i) {
            return !i && (e = this._normalizeData(e)), ga.call(this, e);
          } : function(e, i, n) {
            var a = !!n;
            return !i && (e = this._normalizeData(e)), n = ll(e, t.parsedVisual, n), a ? n : Mi(n, "rgba");
          }, this);
        },
        _normalizedToVisual: {
          linear: function(t) {
            return Mi(ll(t, this.option.parsedVisual), "rgba");
          },
          category: ga,
          piecewise: function(t, e) {
            var i = Gh.call(this, e);
            return i == null && (i = Mi(ll(t, this.option.parsedVisual), "rgba")), i;
          },
          fixed: gi
        }
      },
      colorHue: os(function(t, e) {
        return pn(t, e);
      }),
      colorSaturation: os(function(t, e) {
        return pn(t, null, e);
      }),
      colorLightness: os(function(t, e) {
        return pn(t, null, null, e);
      }),
      colorAlpha: os(function(t, e) {
        return cw(t, e);
      }),
      decal: {
        applyVisual: oa("decal"),
        _normalizedToVisual: {
          linear: null,
          category: ga,
          piecewise: null,
          fixed: null
        }
      },
      opacity: {
        applyVisual: oa("opacity"),
        _normalizedToVisual: Hh([0, 1])
      },
      liftZ: {
        applyVisual: oa("liftZ"),
        _normalizedToVisual: {
          linear: gi,
          category: gi,
          piecewise: gi,
          fixed: gi
        }
      },
      symbol: {
        applyVisual: function(t, e, i) {
          var n = this.mapValueToVisual(t);
          i("symbol", n);
        },
        _normalizedToVisual: {
          linear: um,
          category: ga,
          piecewise: function(t, e) {
            var i = Gh.call(this, e);
            return i == null && (i = um.call(this, t)), i;
          },
          fixed: gi
        }
      },
      symbolSize: {
        applyVisual: oa("symbolSize"),
        _normalizedToVisual: Hh([0, 1])
      }
    }, r;
  })()
);
function vR(r) {
  var t = r.pieceList;
  r.hasSpecialVisual = !1, b(t, function(e, i) {
    e.originIndex = i, e.visual != null && (r.hasSpecialVisual = !0);
  });
}
function cR(r) {
  var t = r.categories, e = r.categoryMap = {}, i = r.visual;
  if (ja(t, function(o, s) {
    e[o] = s;
  }), !N(i)) {
    var n = [];
    $(i) ? ja(i, function(o, s) {
      var u = e[s];
      n[u ?? vu] = o;
    }) : n[vu] = i, i = yS(r, n);
  }
  for (var a = t.length - 1; a >= 0; a--)
    i[a] == null && (delete e[t[a]], t.pop());
}
function cf(r, t) {
  var e = r.visual, i = [];
  $(e) ? ja(e, function(a) {
    i.push(a);
  }) : e != null && i.push(e);
  var n = {
    color: 1,
    symbol: 1
  };
  !t && i.length === 1 && !n.hasOwnProperty(r.type) && (i[1] = i[0]), yS(r, i);
}
function os(r) {
  return {
    applyVisual: function(t, e, i) {
      var n = this.mapValueToVisual(t);
      i("color", r(e("color"), n));
    },
    _normalizedToVisual: Hh([0, 1])
  };
}
function um(r) {
  var t = this.option.visual;
  return t[Math.round(yt(r, [0, 1], [0, t.length - 1], !0))] || {};
}
function oa(r) {
  return function(t, e, i) {
    i(r, this.mapValueToVisual(t));
  };
}
function ga(r) {
  var t = this.option.visual;
  return t[this.option.loop && r !== vu ? r % t.length : r];
}
function gi() {
  return this.option.visual[0];
}
function Hh(r) {
  return {
    linear: function(t) {
      return yt(t, r, this.option.visual, !0);
    },
    category: ga,
    piecewise: function(t, e) {
      var i = Gh.call(this, e);
      return i == null && (i = yt(t, r, this.option.visual, !0)), i;
    },
    fixed: gi
  };
}
function Gh(r) {
  var t = this.option, e = t.pieceList;
  if (t.hasSpecialVisual) {
    var i = Ut.findPieceIndex(r, e), n = e[i];
    if (n && n.visual)
      return n.visual[this.type];
  }
}
function yS(r, t) {
  return r.visual = t, r.type === "color" && (r.parsedVisual = Y(t, function(e) {
    var i = Je(e);
    return i || [0, 0, 0, 1];
  })), t;
}
var dR = {
  linear: function(r) {
    return yt(r, this.option.dataExtent, [0, 1], !0);
  },
  piecewise: function(r) {
    var t = this.option.pieceList, e = Ut.findPieceIndex(r, t, !0);
    if (e != null)
      return yt(e, [0, t.length - 1], [0, 1], !0);
  },
  category: function(r) {
    var t = this.option.categories ? this.option.categoryMap[r] : r;
    return t ?? vu;
  },
  fixed: Pt
};
function ss(r, t, e) {
  return r ? t <= e : t < e;
}
function An(r, t, e, i, n, a) {
  r = r || 0;
  var o = pi(e[1], -e[0]);
  if (n != null && (n = ji(n, [0, o])), a != null && (a = Math.max(a, n ?? 0)), i === "all") {
    var s = Math.abs(pi(t[1], -t[0]));
    s = ji(s, [0, o]), n = a = ji(s, [n, a]), i = 0;
  }
  t[0] = ji(t[0], e), t[1] = ji(t[1], e);
  var u = df(t, i);
  t[i] += r;
  var l = n || 0, f = e.slice();
  u.sign < 0 ? f[0] = pi(f[0], l) : f[1] = pi(f[1], -l), t[i] = ji(t[i], f);
  var h;
  return h = df(t, i), n != null && (h.sign !== u.sign || h.span < n) && (t[1 - i] = pi(t[i], u.sign * n)), h = df(t, i), a != null && h.span > a && (t[1 - i] = pi(t[i], h.sign * a)), t;
}
function df(r, t) {
  var e = r[t] - r[1 - t];
  return {
    span: Math.abs(e),
    sign: e > 0 ? -1 : e < 0 ? 1 : t ? -1 : 1
  };
}
function ji(r, t) {
  return Math.min(t[1] != null ? t[1] : 1 / 0, Math.max(t[0] != null ? t[0] : -1 / 0, r));
}
var pR = 256, gR = (
  /** @class */
  (function() {
    function r() {
      this.blurSize = 30, this.pointSize = 20, this.maxOpacity = 1, this.minOpacity = 0, this._gradientPixels = {
        inRange: null,
        outOfRange: null
      };
      var t = we.createCanvas();
      this.canvas = t;
    }
    return r.prototype.update = function(t, e, i, n, a, o) {
      var s = this._getBrush(), u = this._getGradient(a, "inRange"), l = this._getGradient(a, "outOfRange"), f = this.pointSize + this.blurSize, h = this.canvas, v = h.getContext("2d"), c = t.length;
      h.width = e, h.height = i;
      for (var d = 0; d < c; ++d) {
        var p = t[d], g = p[0], m = p[1], y = p[2], _ = n(y);
        v.globalAlpha = _, v.drawImage(s, g - f, m - f);
      }
      if (!h.width || !h.height)
        return h;
      for (var S = v.getImageData(0, 0, h.width, h.height), x = S.data, w = 0, T = x.length, C = this.minOpacity, A = this.maxOpacity, D = A - C; w < T; ) {
        var _ = x[w + 3] / 256, M = Math.floor(_ * (pR - 1)) * 4;
        if (_ > 0) {
          var L = o(_) ? u : l;
          _ > 0 && (_ = _ * D + C), x[w++] = L[M], x[w++] = L[M + 1], x[w++] = L[M + 2], x[w++] = L[M + 3] * _ * 256;
        } else
          w += 4;
      }
      return v.putImageData(S, 0, 0), h;
    }, r.prototype._getBrush = function() {
      var t = this._brushCanvas || (this._brushCanvas = we.createCanvas()), e = this.pointSize + this.blurSize, i = e * 2;
      t.width = i, t.height = i;
      var n = t.getContext("2d");
      return n.clearRect(0, 0, i, i), n.shadowOffsetX = i, n.shadowBlur = this.blurSize, n.shadowColor = U.color.neutral99, n.beginPath(), n.arc(-e, e, this.pointSize, 0, Math.PI * 2, !0), n.closePath(), n.fill(), t;
    }, r.prototype._getGradient = function(t, e) {
      for (var i = this._gradientPixels, n = i[e] || (i[e] = new Uint8ClampedArray(256 * 4)), a = [0, 0, 0, 0], o = 0, s = 0; s < 256; s++)
        t[e](s / 255, !0, a), n[o++] = a[0], n[o++] = a[1], n[o++] = a[2], n[o++] = a[3];
      return n;
    }, r;
  })()
);
function mR(r, t, e) {
  var i = r[1] - r[0];
  t = Y(t, function(o) {
    return {
      interval: [(o.interval[0] - r[0]) / i, (o.interval[1] - r[0]) / i]
    };
  });
  var n = t.length, a = 0;
  return function(o) {
    var s;
    for (s = a; s < n; s++) {
      var u = t[s].interval;
      if (u[0] <= o && o <= u[1]) {
        a = s;
        break;
      }
    }
    if (s === n)
      for (s = a - 1; s >= 0; s--) {
        var u = t[s].interval;
        if (u[0] <= o && o <= u[1]) {
          a = s;
          break;
        }
      }
    return s >= 0 && s < n && e[s];
  };
}
function yR(r, t) {
  var e = r[1] - r[0];
  return t = [(t[0] - r[0]) / e, (t[1] - r[0]) / e], function(i) {
    return i >= t[0] && i <= t[1];
  };
}
var _R = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n) {
      var a;
      i.eachComponent("visualMap", function(s) {
        s.eachTargetSeries(function(u) {
          u === e && (a = s);
        });
      }), this._progressiveEls = null, this.group.removeAll();
      var o = e.coordinateSystem;
      o.type === "cartesian2d" || o.type === "calendar" || o.type === "matrix" ? this._renderOnGridLike(e, n, 0, e.getData().count()) : Bg(o) && this._renderOnGeo(o, e, a, n);
    }, t.prototype.incrementalPrepareRender = function(e, i, n) {
      this.group.removeAll();
    }, t.prototype.incrementalRender = function(e, i, n, a) {
      var o = i.coordinateSystem;
      o && (Bg(o) ? this.render(i, n, a) : (this._progressiveEls = [], this._renderOnGridLike(i, a, e.start, e.end, !0)));
    }, t.prototype.eachRendered = function(e) {
      Lu(this._progressiveEls || this.group, e);
    }, t.prototype._renderOnGridLike = function(e, i, n, a, o) {
      var s = e.coordinateSystem, u = kh(s, "cartesian2d"), l = kh(s, "matrix"), f, h, v, c;
      if (u) {
        var d = s.getAxis("x"), p = s.getAxis("y");
        f = Gr(d).w + 0.5, h = Gr(p).w + 0.5, v = d.scale.getExtent(), c = p.scale.getExtent();
      }
      for (var g = this.group, m = e.getData(), y = e.getModel(["emphasis", "itemStyle"]).getItemStyle(), _ = e.getModel(["blur", "itemStyle"]).getItemStyle(), S = e.getModel(["select", "itemStyle"]).getItemStyle(), x = e.get(["itemStyle", "borderRadius"]), w = ch(e), T = e.getModel("emphasis"), C = T.get("focus"), A = T.get("blurScope"), D = T.get("disabled"), M = u || l ? [m.mapDimension("x"), m.mapDimension("y"), m.mapDimension("value")] : [m.mapDimension("time"), m.mapDimension("value")], L = n; L < a; L++) {
        var I = void 0, P = m.getItemVisual(L, "style");
        if (u) {
          var R = m.get(M[0], L), E = m.get(M[1], L);
          if (isNaN(m.get(M[2], L)) || isNaN(R) || isNaN(E) || R < v[0] || R > v[1] || E < c[0] || E > c[1])
            continue;
          var z = s.dataToPoint([R, E]);
          I = new _t({
            shape: {
              x: z[0] - f / 2,
              y: z[1] - h / 2,
              width: f,
              height: h
            },
            style: P
          });
        } else if (l) {
          var k = s.dataToLayout([m.get(M[0], L), m.get(M[1], L)]).rect;
          if (Er(k.x))
            continue;
          I = new _t({
            z2: 1,
            shape: k,
            style: P
          });
        } else {
          if (isNaN(m.get(M[1], L)))
            continue;
          var X = s.dataToLayout([m.get(M[0], L)]), k = X.contentRect || X.rect;
          if (Er(k.x) || Er(k.y))
            continue;
          I = new _t({
            z2: 1,
            shape: k,
            style: P
          });
        }
        if (m.hasItemOption) {
          var H = m.getItemModel(L), G = H.getModel("emphasis");
          y = G.getModel("itemStyle").getItemStyle(), _ = H.getModel(["blur", "itemStyle"]).getItemStyle(), S = H.getModel(["select", "itemStyle"]).getItemStyle(), x = H.get(["itemStyle", "borderRadius"]), C = G.get("focus"), A = G.get("blurScope"), D = G.get("disabled"), w = ch(H);
        }
        I.shape.r = x;
        var Z = e.getRawValue(L), j = "-";
        Z && Z[2] != null && (j = Z[2] + ""), X0(I, w, {
          labelFetcher: e,
          labelDataIndex: L,
          defaultOpacity: P.opacity,
          defaultText: j
        }), I.ensureState("emphasis").style = y, I.ensureState("blur").style = _, I.ensureState("select").style = S, M0(I, C, A, D), I.incremental = Qy(e, o), o && (I.states.emphasis.hoverLayer = Cv), g.add(I), m.setItemGraphicEl(L, I), this._progressiveEls && this._progressiveEls.push(I);
      }
    }, t.prototype._renderOnGeo = function(e, i, n, a) {
      var o = n.targetVisuals.inRange, s = n.targetVisuals.outOfRange, u = i.getData(), l = this._hmLayer || this._hmLayer || new gR();
      l.blurSize = i.get("blurSize"), l.pointSize = i.get("pointSize"), l.minOpacity = i.get("minOpacity"), l.maxOpacity = i.get("maxOpacity");
      var f = e.getViewRect().clone(), h = e.getRoamTransform();
      f.applyTransform(h);
      var v = Math.max(f.x, 0), c = Math.max(f.y, 0), d = Math.min(f.width + f.x, a.getWidth()), p = Math.min(f.height + f.y, a.getHeight()), g = d - v, m = p - c, y = [u.mapDimension("lng"), u.mapDimension("lat"), u.mapDimension("value")], _ = u.mapArray(y, function(T, C, A) {
        var D = e.dataToPoint([T, C]);
        return D[0] -= v, D[1] -= c, D.push(A), D;
      }), S = n.getExtent(), x = n.type === "visualMap.continuous" ? yR(S, n.option.range) : mR(S, n.getPieceList(), n.option.selected);
      l.update(_, g, m, o.color.getNormalizer(), {
        inRange: o.color.getColorMapper(),
        outOfRange: s.color.getColorMapper()
      }, x);
      var w = new Be({
        style: {
          width: g,
          height: m,
          x: v,
          y: c,
          image: l.canvas
        },
        silent: !0
      });
      this.group.add(w);
    }, t.type = "heatmap", t;
  })(cr)
), SR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function(e, i) {
      return oc(null, this, {
        generateCoord: "value"
      });
    }, t.prototype.preventIncremental = function() {
      var e = ku.get(this.get("coordinateSystem"));
      if (e && e.dimensions)
        return e.dimensions[0] === "lng" && e.dimensions[1] === "lat";
    }, t.type = "series.heatmap", t.dependencies = ["grid", "geo", "calendar", "matrix"], t.defaultOption = {
      coordinateSystem: "cartesian2d",
      // zlevel: 0,
      z: 2,
      // Cartesian coordinate system
      // xAxisIndex: 0,
      // yAxisIndex: 0,
      // Geo coordinate system
      geoIndex: 0,
      blurSize: 30,
      pointSize: 20,
      maxOpacity: 1,
      minOpacity: 0,
      select: {
        itemStyle: {
          borderColor: U.color.primary
        }
      }
    }, t;
  })(rr)
);
function xR(r) {
  r.registerChartView(_R), r.registerSeriesModel(SR);
}
var _i = lt(), lm = J, pf = q, wR = (
  /** @class */
  (function() {
    function r() {
      this._dragging = !1, this.animationThreshold = 15;
    }
    return r.prototype.render = function(t, e, i, n) {
      var a = e.get("value"), o = e.get("status");
      if (this._axisModel = t, this._axisPointerModel = e, this._api = i, !(!n && this._lastValue === a && this._lastStatus === o)) {
        this._lastValue = a, this._lastStatus = o;
        var s = this._group, u = this._handle;
        if (!o || o === "hide") {
          s && s.hide(), u && u.hide();
          return;
        }
        s && s.show(), u && u.show();
        var l = {};
        this.makeElOption(l, a, t, e, i);
        var f = l.graphicKey;
        f !== this._lastGraphicKey && this.clear(i), this._lastGraphicKey = f;
        var h = this._moveAnimation = this.determineAnimation(t, e);
        if (!s)
          s = this._group = new kt(), this.createPointerEl(s, l, t, e), this.createLabelEl(s, l, t, e), i.getZr().add(s);
        else {
          var v = Jt(fm, e, h);
          this.updatePointerEl(s, l, v), this.updateLabelEl(s, l, v, e);
        }
        vm(s, e, !0), this._renderHandle(a);
      }
    }, r.prototype.remove = function(t) {
      this.clear(t);
    }, r.prototype.dispose = function(t) {
      this.clear(t);
    }, r.prototype.determineAnimation = function(t, e) {
      var i = e.get("animation"), n = t.axis, a = n.type === "category", o = e.get("snap");
      if (!o && !a)
        return !1;
      if (i === "auto" || i == null) {
        var s = this.animationThreshold;
        if (a && Gr(n).w > s)
          return !0;
        if (o) {
          var u = mc(t).seriesDataCount, l = n.getExtent();
          return Math.abs(l[0] - l[1]) / u > s;
        }
        return !1;
      }
      return i === !0;
    }, r.prototype.makeElOption = function(t, e, i, n, a) {
    }, r.prototype.createPointerEl = function(t, e, i, n) {
      var a = e.pointer;
      if (a) {
        var o = _i(t).pointerEl = new WM[a.type](lm(e.pointer));
        t.add(o);
      }
    }, r.prototype.createLabelEl = function(t, e, i, n) {
      if (e.label) {
        var a = _i(t).labelEl = new Gt(lm(e.label));
        t.add(a), hm(a, n);
      }
    }, r.prototype.updatePointerEl = function(t, e, i) {
      var n = _i(t).pointerEl;
      n && e.pointer && (n.setStyle(e.pointer.style), i(n, {
        shape: e.pointer.shape
      }));
    }, r.prototype.updateLabelEl = function(t, e, i, n) {
      var a = _i(t).labelEl;
      a && (a.setStyle(e.label.style), i(a, {
        // Consider text length change in vertical axis, animation should
        // be used on shape, otherwise the effect will be weird.
        // TODOTODO
        // shape: elOption.label.shape,
        x: e.label.x,
        y: e.label.y
      }), hm(a, n));
    }, r.prototype._renderHandle = function(t) {
      if (!(this._dragging || !this.updateHandleTransform)) {
        var e = this._axisPointerModel, i = this._api.getZr(), n = this._handle, a = e.getModel("handle"), o = e.get("status");
        if (!a.get("show") || !o || o === "hide") {
          n && i.remove(n), this._handle = null;
          return;
        }
        var s;
        this._handle || (s = !0, n = this._handle = G0(a.get("icon"), {
          cursor: "move",
          draggable: !0,
          onmousemove: function(l) {
            gr(l.event);
          },
          onmousedown: pf(this._onHandleDragMove, this, 0, 0),
          drift: pf(this._onHandleDragMove, this),
          ondragend: pf(this._onHandleDragEnd, this)
        }), i.add(n)), vm(n, e, !1), n.setStyle(a.getItemStyle(null, ["color", "borderColor", "borderWidth", "opacity", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"]));
        var u = a.get("size");
        N(u) || (u = [u, u]), n.scaleX = u[0] / 2, n.scaleY = u[1] / 2, Nu(this, "_doDispatchAxisPointer", a.get("throttle") || 0, "fixRate"), this._moveHandleToValue(t, s);
      }
    }, r.prototype._moveHandleToValue = function(t, e) {
      fm(this._axisPointerModel, !e && this._moveAnimation, this._handle, gf(this.getHandleTransform(t, this._axisModel, this._axisPointerModel)));
    }, r.prototype._onHandleDragMove = function(t, e) {
      var i = this._handle;
      if (i) {
        this._dragging = !0;
        var n = this.updateHandleTransform(gf(i), [t, e], this._axisModel, this._axisPointerModel);
        this._payloadInfo = n, i.stopAnimation(), i.attr(gf(n)), _i(i).lastProp = null, this._doDispatchAxisPointer();
      }
    }, r.prototype._doDispatchAxisPointer = function() {
      var t = this._handle;
      if (t) {
        var e = this._payloadInfo, i = this._axisModel;
        this._api.dispatchAction({
          type: "updateAxisPointer",
          x: e.cursorPoint[0],
          y: e.cursorPoint[1],
          tooltipOption: e.tooltipOption,
          axesInfo: [{
            axisDim: i.axis.dim,
            axisIndex: i.componentIndex
          }]
        });
      }
    }, r.prototype._onHandleDragEnd = function() {
      this._dragging = !1;
      var t = this._handle;
      if (t) {
        var e = this._axisPointerModel.get("value");
        this._moveHandleToValue(e), this._api.dispatchAction({
          type: "hideTip"
        });
      }
    }, r.prototype.clear = function(t) {
      this._lastValue = null, this._lastStatus = null;
      var e = t.getZr(), i = this._group, n = this._handle;
      e && i && (this._lastGraphicKey = null, i && e.remove(i), n && e.remove(n), this._group = null, this._handle = null, this._payloadInfo = null), qs(this, "_doDispatchAxisPointer");
    }, r.prototype.doClear = function() {
    }, r.prototype.buildLabel = function(t, e, i) {
      return i = i || 0, {
        x: t[i],
        y: t[1 - i],
        width: e[i],
        height: e[1 - i]
      };
    }, r;
  })()
);
function fm(r, t, e, i) {
  _S(_i(e).lastProp, i) || (_i(e).lastProp = i, t ? Hr(e, i, r) : (e.stopAnimation(), e.attr(i)));
}
function _S(r, t) {
  if ($(r) && $(t)) {
    var e = !0;
    return b(t, function(i, n) {
      e = e && _S(r[n], i);
    }), !!e;
  } else
    return r === t;
}
function hm(r, t) {
  r[t.get(["label", "show"]) ? "show" : "hide"]();
}
function gf(r) {
  return {
    x: r.x || 0,
    y: r.y || 0,
    rotation: r.rotation || 0
  };
}
function vm(r, t, e) {
  var i = t.get("z"), n = t.get("zlevel");
  r && r.traverse(function(a) {
    a.type !== "group" && (i != null && (a.z = i), n != null && (a.zlevel = n), a.silent = e);
  });
}
function bR(r) {
  var t = r.get("type"), e = r.getModel(t + "Style"), i;
  return t === "line" ? (i = e.getLineStyle(), i.fill = null) : t === "shadow" && (i = e.getAreaStyle(), i.stroke = null), i;
}
function TR(r, t, e, i, n) {
  var a = e.get("value"), o = SS(a, t.axis, t.ecModel, e.get("seriesDataIndices"), {
    precision: e.get(["label", "precision"]),
    formatter: e.get(["label", "formatter"])
  }), s = e.getModel("label"), u = Ou(s.get("padding") || 0), l = s.getFont(), f = ky(o, l), h = n.position, v = f.width + u[1] + u[3], c = f.height + u[0] + u[2], d = n.align;
  d === "right" && (h[0] -= v), d === "center" && (h[0] -= v / 2);
  var p = n.verticalAlign;
  p === "bottom" && (h[1] -= c), p === "middle" && (h[1] -= c / 2), MR(h, v, c, i);
  var g = s.get("backgroundColor");
  (!g || g === "auto") && (g = t.get(["axisLine", "lineStyle", "color"])), r.label = {
    // shape: {x: 0, y: 0, width: width, height: height, r: labelModel.get('borderRadius')},
    x: h[0],
    y: h[1],
    style: Ee(s, {
      text: o,
      font: l,
      fill: s.getTextColor(),
      padding: u,
      backgroundColor: g
    }),
    // Label should be over axisPointer.
    z2: 10
  };
}
function MR(r, t, e, i) {
  var n = i.getWidth(), a = i.getHeight();
  r[0] = Math.min(r[0] + t, n) - t, r[1] = Math.min(r[1] + e, a) - e, r[0] = Math.max(r[0], 0), r[1] = Math.max(r[1], 0);
}
function SS(r, t, e, i, n) {
  r = t.scale.parse(r);
  var a = t.scale.getLabel({
    value: r
  }, {
    // If `precision` is set, width can be fixed (like '12.00500'), which
    // helps to debounce when when moving label.
    precision: n.precision
  }), o = n.formatter;
  if (o) {
    var s = {
      value: au(t, {
        value: r
      }),
      axisDimension: t.dim,
      axisIndex: t.index,
      seriesData: []
    };
    b(i, function(u) {
      var l = e.getSeriesByIndex(u.seriesIndex), f = u.dataIndexInside, h = l && l.getDataParams(f);
      h && s.seriesData.push(h);
    }), F(o) ? a = o.replace("{value}", a) : et(o) && (a = o(s));
  }
  return a;
}
function xS(r, t, e) {
  var i = Qe();
  return ev(i, i, e.rotation), Of(i, i, e.position), Nr([r.dataToCoord(t), (e.labelOffset || 0) + (e.labelDirection || 1) * (e.labelMargin || 0)], i);
}
function CR(r, t, e, i, n, a) {
  var o = Vr.innerTextLayout(e.rotation, 0, e.labelDirection);
  e.labelMargin = n.get(["label", "margin"]), TR(t, i, n, a, {
    position: xS(i.axis, r, e),
    align: o.textAlign,
    verticalAlign: o.textVerticalAlign
  });
}
function AR(r, t, e) {
  return e = e || 0, {
    x1: r[e],
    y1: r[1 - e],
    x2: t[e],
    y2: t[1 - e]
  };
}
function DR(r, t, e) {
  return e = e || 0, {
    x: r[e],
    y: r[1 - e],
    width: t[e],
    height: t[1 - e]
  };
}
function IR(r, t, e) {
  return Gr(r, {
    fromStat: {
      sers: Y(t, function(i) {
        return e.getSeriesByIndex(i.seriesIndex);
      })
    },
    min: 1
  }).w;
}
function LR(r, t, e) {
  return [ut(Vt(t[0], t[1]), r - e / 2), Vt(r + e / 2, ut(t[0], t[1]))];
}
var PR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.makeElOption = function(e, i, n, a, o) {
      var s = n.axis, u = s.grid, l = a.get("type"), f = s.getGlobalExtent(), h = cm(u, s).getOtherAxis(s).getGlobalExtent(), v = s.toGlobalCoord(s.dataToCoord(i, !0));
      if (l && l !== "none") {
        var c = bR(a), d = RR[l](s, v, f, h, a.get("seriesDataIndices"), a.ecModel);
        d.style = c, e.graphicKey = d.type, e.pointer = d;
      }
      var p = fu(u.getRect(), n);
      CR(i, e, p, n, a, o);
    }, t.prototype.getHandleTransform = function(e, i, n) {
      var a = fu(i.axis.grid.getRect(), i, {
        labelInside: !1
      });
      a.labelMargin = n.get(["handle", "margin"]);
      var o = xS(i.axis, e, a);
      return {
        x: o[0],
        y: o[1],
        rotation: a.rotation + (a.labelDirection < 0 ? Math.PI : 0)
      };
    }, t.prototype.updateHandleTransform = function(e, i, n, a) {
      var o = n.axis, s = o.grid, u = o.getGlobalExtent(!0), l = cm(s, o).getOtherAxis(o).getGlobalExtent(), f = o.dim === "x" ? 0 : 1, h = [e.x, e.y];
      h[f] += i[f], h[f] = Vt(u[1], h[f]), h[f] = ut(u[0], h[f]);
      var v = (l[1] + l[0]) / 2, c = [v, v];
      c[f] = h[f];
      var d = [{
        verticalAlign: "middle"
      }, {
        align: "center"
      }];
      return {
        x: h[0],
        y: h[1],
        rotation: e.rotation,
        cursorPoint: c,
        tooltipOption: d[f]
      };
    }, t;
  })(wR)
);
function cm(r, t) {
  var e = {};
  return e[t.dim + "AxisIndex"] = t.index, r.getCartesian(e);
}
var RR = {
  line: function(r, t, e, i) {
    var n = AR([t, i[0]], [t, i[1]], dm(r));
    return {
      type: "Line",
      subPixelOptimize: !0,
      shape: n
    };
  },
  shadow: function(r, t, e, i, n, a) {
    var o = IR(r, n, a), s = i[1] - i[0], u = LR(t, e, o), l = u[0], f = u[1];
    return {
      type: "Rect",
      shape: DR([l, i[0]], [f - l, s], dm(r))
    };
  }
};
function dm(r) {
  return r.dim === "x" ? 0 : 1;
}
var ER = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "axisPointer", t.defaultOption = {
      // 'auto' means that show when triggered by tooltip or handle.
      show: "auto",
      // zlevel: 0,
      z: 50,
      type: "line",
      // axispointer triggered by tootip determine snap automatically,
      // see `modelHelper`.
      snap: !1,
      triggerTooltip: !0,
      triggerEmphasis: !0,
      value: null,
      status: null,
      link: [],
      // Do not set 'auto' here, otherwise global animation: false
      // will not effect at this axispointer.
      animation: null,
      animationDurationUpdate: 200,
      lineStyle: {
        color: U.color.border,
        width: 1,
        type: "dashed"
      },
      shadowStyle: {
        color: U.color.shadowTint
      },
      label: {
        show: !0,
        formatter: null,
        precision: "auto",
        margin: 3,
        color: U.color.neutral00,
        padding: [5, 7, 5, 7],
        backgroundColor: U.color.accent60,
        borderColor: null,
        borderWidth: 0,
        borderRadius: 3
      },
      handle: {
        show: !1,
        // eslint-disable-next-line
        icon: "M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z",
        size: 45,
        // handle margin is from symbol center to axis, which is stable when circular move.
        margin: 50,
        // color: '#1b8bbd'
        // color: '#2f4554'
        color: U.color.accent40,
        // For mobile performance
        throttle: 40
      }
    }, t;
  })(dt)
), vr = lt(), OR = b;
function wS(r, t, e) {
  if (!rt.node) {
    var i = t.getZr();
    vr(i).records || (vr(i).records = {}), kR(i, t);
    var n = vr(i).records[r] || (vr(i).records[r] = {});
    n.handler = e;
  }
}
function kR(r, t) {
  if (vr(r).initialized)
    return;
  vr(r).initialized = !0, e("click", Jt(mf, "click")), e("mousemove", Jt(mf, "mousemove")), e("mousewheel", Jt(mf, "mousewheel")), e("globalout", NR);
  function e(i, n) {
    r.on(i, function(a) {
      var o = VR(t);
      OR(vr(r).records, function(s) {
        s && n(s, a, o.dispatchAction);
      }), BR(o.pendings, t);
    });
  }
}
function BR(r, t) {
  var e = r.showTip.length, i = r.hideTip.length, n;
  e ? n = r.showTip[e - 1] : i && (n = r.hideTip[i - 1]), n && (n.dispatchAction = null, t.dispatchAction(n));
}
function NR(r, t, e) {
  r.handler("leave", null, e);
}
function mf(r, t, e, i) {
  t.handler(r, e, i);
}
function VR(r) {
  var t = {
    showTip: [],
    hideTip: []
  }, e = function(i) {
    var n = t[i.type];
    n ? n.push(i) : (i.dispatchAction = e, r.dispatchAction(i));
  };
  return {
    dispatchAction: e,
    pendings: t
  };
}
function Uh(r, t) {
  if (!rt.node) {
    var e = t.getZr(), i = (vr(e).records || {})[r];
    i && (vr(e).records[r] = null);
  }
}
var zR = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n) {
      var a = i.getComponent("tooltip"), o = e.get("triggerOn") || a && a.get("triggerOn") || "mousemove|click|mousewheel";
      wS("axisPointer", n, function(s, u, l) {
        o !== "none" && (s === "leave" || o.indexOf(s) >= 0) && l({
          type: "updateAxisPointer",
          currTrigger: s,
          x: u && u.offsetX,
          y: u && u.offsetY
        });
      });
    }, t.prototype.remove = function(e, i) {
      Uh("axisPointer", i);
    }, t.prototype.dispose = function(e, i) {
      Uh("axisPointer", i);
    }, t.type = "axisPointer", t;
  })(Oe)
);
function bS(r, t) {
  var e = [], i = r.seriesIndex, n;
  if (i == null || !(n = t.getSeriesByIndex(i)))
    return {
      point: []
    };
  var a = n.getData(), o = uo(a, r);
  if (o == null || o < 0 || N(o))
    return {
      point: []
    };
  var s = a.getItemGraphicEl(o), u = n.coordinateSystem;
  if (n.getTooltipPosition)
    e = n.getTooltipPosition(o) || [];
  else if (u && u.dataToPoint)
    if (r.isStacked) {
      var l = u.getBaseAxis(), f = u.getOtherAxis(l), h = f.dim, v = l.dim, c = h === "x" || h === "radius" ? 1 : 0, d = a.mapDimension(v), p = [];
      p[c] = a.get(d, o), p[1 - c] = a.get(a.getCalculationInfo("stackResultDimension"), o), e = u.dataToPoint(p) || [];
    } else
      e = u.dataToPoint(a.getValues(Y(u.dimensions, function(m) {
        return a.mapDimension(m);
      }), o)) || [];
  else if (s) {
    var g = s.getBoundingRect().clone();
    g.applyTransform(s.transform), e = [g.x + g.width / 2, g.y + g.height / 2];
  }
  return {
    point: e,
    el: s
  };
}
var pm = lt();
function FR(r, t, e) {
  var i = r.currTrigger, n = [r.x, r.y], a = r, o = r.dispatchAction || q(e.dispatchAction, e), s = t.getComponent("axisPointer").coordSysAxesInfo;
  if (s) {
    Ds(n) && (n = bS({
      seriesIndex: a.seriesIndex,
      // Do not use dataIndexInside from other ec instance.
      // FIXME: auto detect it?
      dataIndex: a.dataIndex
    }, t).point);
    var u = Ds(n), l = a.axesInfo, f = s.axesInfo, h = i === "leave" || Ds(n), v = {}, c = {}, d = {
      list: [],
      map: {}
    }, p = {
      showPointer: Jt(GR, c),
      showTooltip: Jt(UR, d)
    };
    b(s.coordSysMap, function(m, y) {
      var _ = u || m.containPoint(n);
      b(s.coordSysAxesInfo[y], function(S, x) {
        var w = S.axis, T = ZR(l, S);
        if (!h && _ && (!l || T)) {
          var C = T && T.value;
          C == null && !u && (C = w.pointToData(n)), C != null && gm(S, C, p, !1, v);
        }
      });
    });
    var g = {};
    return b(f, function(m, y) {
      var _ = m.linkGroup;
      _ && !c[y] && b(_.axesInfo, function(S, x) {
        var w = c[x];
        if (S !== m && w) {
          var T = w.value;
          _.mapper && (T = m.axis.scale.parse(_.mapper(T, mm(S), mm(m)))), g[m.key] = T;
        }
      });
    }), b(g, function(m, y) {
      gm(f[y], m, p, !0, v);
    }), WR(c, f, v), YR(d, n, r, o), XR(f, o, e), v;
  }
}
function gm(r, t, e, i, n) {
  var a = r.axis;
  if (!(a.scale.isBlank() || !a.containData(t))) {
    if (!r.involveSeries) {
      e.showPointer(r, t);
      return;
    }
    var o = HR(t, r), s = o.payloadBatch, u = o.snapToValue;
    s[0] && n.seriesIndex == null && O(n, s[0]), !i && r.snap && a.containData(u) && u != null && (t = u), e.showPointer(r, t, s), e.showTooltip(r, o, u);
  }
}
function HR(r, t) {
  var e = t.axis, i = e.dim, n = r, a = [], o = Number.MAX_VALUE, s = -1;
  return b(t.seriesModels, function(u, l) {
    var f = u.getData().mapDimensionsAll(i), h, v;
    if (u.getAxisTooltipData) {
      var c = u.getAxisTooltipData(f, r, e);
      v = c.dataIndices, h = c.nestestValue;
    } else {
      if (v = u.indicesOfNearest(
        i,
        f[0],
        r,
        // Add a threshold to avoid find the wrong dataIndex
        // when data length is not same.
        // false,
        e.type === "category" ? 0.5 : null
      ), !v.length)
        return;
      h = u.getData().get(f[0], v[0]);
    }
    if (Me(h)) {
      var d = r - h, p = Math.abs(d);
      p <= o && ((p < o || d >= 0 && s < 0) && (o = p, s = d, n = h, a.length = 0), b(v, function(g) {
        a.push({
          seriesIndex: u.seriesIndex,
          dataIndexInside: g,
          dataIndex: u.getData().getRawIndex(g)
        });
      }));
    }
  }), {
    payloadBatch: a,
    snapToValue: n
  };
}
function GR(r, t, e, i) {
  r[t.key] = {
    value: e,
    payloadBatch: i
  };
}
function UR(r, t, e, i) {
  var n = e.payloadBatch, a = t.axis, o = a.model, s = t.axisPointerModel;
  if (!(!t.triggerTooltip || !n.length)) {
    var u = t.coordSys.model, l = Ja(u), f = r.map[l];
    f || (f = r.map[l] = {
      coordSysId: u.id,
      coordSysIndex: u.componentIndex,
      coordSysType: u.type,
      coordSysMainType: u.mainType,
      dataByAxis: []
    }, r.list.push(f)), f.dataByAxis.push({
      axisDim: a.dim,
      axisIndex: o.componentIndex,
      axisType: o.type,
      axisId: o.id,
      value: i,
      // Caution: viewHelper.getValueLabel is actually on "view stage", which
      // depends that all models have been updated. So it should not be performed
      // here. Considering axisPointerModel used here is volatile, which is hard
      // to be retrieve in TooltipView, we prepare parameters here.
      valueLabelOpt: {
        precision: s.get(["label", "precision"]),
        formatter: s.get(["label", "formatter"])
      },
      seriesDataIndices: n.slice()
    });
  }
}
function WR(r, t, e) {
  var i = e.axesInfo = [];
  b(t, function(n, a) {
    var o = n.axisPointerModel.option, s = r[a];
    s ? (!n.useHandle && (o.status = "show"), o.value = s.value, o.seriesDataIndices = (s.payloadBatch || []).slice()) : !n.useHandle && (o.status = "hide"), o.status === "show" && i.push({
      axisDim: n.axis.dim,
      axisIndex: n.axis.model.componentIndex,
      value: o.value
    });
  });
}
function YR(r, t, e, i) {
  if (Ds(t) || !r.list.length) {
    i({
      type: "hideTip"
    });
    return;
  }
  var n = ((r.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
  i({
    type: "showTip",
    escapeConnect: !0,
    x: t[0],
    y: t[1],
    tooltipOption: e.tooltipOption,
    position: e.position,
    dataIndexInside: n.dataIndexInside,
    dataIndex: n.dataIndex,
    seriesIndex: n.seriesIndex,
    dataByCoordSys: r.list
  });
}
function XR(r, t, e) {
  var i = e.getZr(), n = "axisPointerLastHighlights", a = pm(i)[n] || {}, o = pm(i)[n] = {};
  b(r, function(f, h) {
    var v = f.axisPointerModel.option;
    v.status === "show" && f.triggerEmphasis && b(v.seriesDataIndices, function(c) {
      o[c.seriesIndex + "|" + c.dataIndex] = c;
    });
  });
  var s = [], u = [];
  function l(f) {
    return {
      seriesIndex: f.seriesIndex,
      dataIndex: f.dataIndex
    };
  }
  b(a, function(f, h) {
    !o[h] && u.push(l(f));
  }), b(o, function(f, h) {
    !a[h] && s.push(l(f));
  }), u.length && e.dispatchAction({
    type: "downplay",
    escapeConnect: !0,
    // Not blur others when highlight in axisPointer.
    notBlur: !0,
    batch: u
  }), s.length && e.dispatchAction({
    type: "highlight",
    escapeConnect: !0,
    // Not blur others when highlight in axisPointer.
    notBlur: !0,
    batch: s
  });
}
function ZR(r, t) {
  for (var e = 0; e < (r || []).length; e++) {
    var i = r[e];
    if (t.axis.dim === i.axisDim && t.axis.model.componentIndex === i.axisIndex)
      return i;
  }
}
function mm(r) {
  var t = r.axis.model, e = {}, i = e.axisDim = r.axis.dim;
  return e.axisIndex = e[i + "AxisIndex"] = t.componentIndex, e.axisName = e[i + "AxisName"] = t.name, e.axisId = e[i + "AxisId"] = t.id, e;
}
function Ds(r) {
  return !r || r[0] == null || isNaN(r[0]) || r[1] == null || isNaN(r[1]);
}
function TS(r) {
  pS.registerAxisPointerClass("CartesianAxisPointer", PR), r.registerComponentModel(ER), r.registerComponentView(zR), r.registerPreprocessor(function(t) {
    if (t) {
      (!t.axisPointer || t.axisPointer.length === 0) && (t.axisPointer = {});
      var e = t.axisPointer.link;
      e && !N(e) && (t.axisPointer.link = [e]);
    }
  }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, {
    overallReset: function(t, e) {
      t.getComponent("axisPointer").coordSysAxesInfo = WP(t, e);
    }
  }), r.registerAction({
    type: "updateAxisPointer",
    event: "updateAxisPointer",
    update: ":updateAxisPointer"
  }, FR);
}
function $R(r) {
  Sr(iR), Sr(TS);
}
var ym = ["x", "y", "radius", "angle", "single"], qR = lt(), KR = ["cartesian2d", "polar", "singleAxis"];
function QR(r) {
  var t = r.get("coordinateSystem");
  return st(KR, t) >= 0;
}
function Rr(r) {
  return r + "Axis";
}
function JR(r, t) {
  var e = Q(), i = [], n = Q();
  r.eachComponent({
    mainType: "dataZoom",
    query: t
  }, function(f) {
    n.get(f.uid) || s(f);
  });
  var a;
  do
    a = !1, r.eachComponent("dataZoom", o);
  while (a);
  function o(f) {
    !n.get(f.uid) && u(f) && (s(f), a = !0);
  }
  function s(f) {
    n.set(f.uid, !0), i.push(f), l(f);
  }
  function u(f) {
    var h = !1;
    return f.eachTargetAxis(function(v, c) {
      var d = e.get(v);
      d && d[c] && (h = !0);
    }), h;
  }
  function l(f) {
    f.eachTargetAxis(function(h, v) {
      (e.get(h) || e.set(h, []))[v] = !0;
    });
  }
  return i;
}
function MS(r) {
  var t = r.ecModel, e = {
    infoList: [],
    infoMap: Q()
  };
  return r.eachTargetAxis(function(i, n) {
    var a = t.getComponent(Rr(i), n);
    if (a) {
      var o = a.getCoordSysModel();
      if (o) {
        var s = o.uid, u = e.infoMap.get(s);
        u || (u = {
          model: o,
          axisModels: []
        }, e.infoList.push(u), e.infoMap.set(s, u)), u.axisModels.push(a);
      }
    }
  }), e;
}
function CS(r) {
  var t = qR(Z_(r));
  return t.axisProxyMap || (t.axisProxyMap = Q());
}
function cu(r) {
  if (r)
    return CS(r.ecModel).get(r.uid);
}
function jR(r, t) {
  CS(r.ecModel).set(r.uid, t);
}
function AS(r, t) {
  var e = t.getAxisModel().axis.__alignTo;
  return e && r.getAxisProxy(e.dim, e.model.componentIndex) ? cu(e.model) : null;
}
var yf = (
  /** @class */
  (function() {
    function r() {
      this.indexList = [], this.indexMap = [];
    }
    return r.prototype.add = function(t) {
      this.indexMap[t] || (this.indexList.push(t), this.indexMap[t] = !0);
    }, r;
  })()
), du = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._autoThrottle = !0, e._noTarget = !0, e._rangePropMode = ["percent", "percent"], e;
    }
    return t.prototype.init = function(e, i, n) {
      var a = _m(e);
      this.settledOption = a, this.mergeDefaultAndTheme(e, n), this._doInit(a);
    }, t.prototype.mergeOption = function(e) {
      var i = _m(e);
      vt(this.option, e, !0), vt(this.settledOption, i, !0), this._doInit(i);
    }, t.prototype._doInit = function(e) {
      var i = this.option;
      this._setDefaultThrottle(e), this._updateRangeUse(e);
      var n = this.settledOption;
      b([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        this._rangePropMode[o] === "value" && (i[a[0]] = n[a[0]] = null);
      }, this), this._resetTarget();
    }, t.prototype._resetTarget = function() {
      var e = this.get("orient", !0), i = this._targetAxisInfoMap = Q(), n = this._fillSpecifiedTargetAxis(i);
      n ? this._orient = e || this._makeAutoOrientByTargetAxis() : (this._orient = e || "horizontal", this._fillAutoTargetAxisByOrient(i, this._orient)), this._noTarget = !0, i.each(function(a) {
        a.indexList.length && (this._noTarget = !1);
      }, this);
    }, t.prototype._fillSpecifiedTargetAxis = function(e) {
      var i = !1;
      return b(ym, function(n) {
        var a = this.getReferringComponents(Rr(n), _b);
        if (a.specified) {
          i = !0;
          var o = new yf();
          b(a.models, function(s) {
            o.add(s.componentIndex);
          }), e.set(n, o);
        }
      }, this), i;
    }, t.prototype._fillAutoTargetAxisByOrient = function(e, i) {
      var n = this.ecModel, a = !0;
      if (a) {
        var o = i === "vertical" ? "y" : "x", s = n.findComponents({
          mainType: o + "Axis"
        });
        u(s, o);
      }
      if (a) {
        var s = n.findComponents({
          mainType: "singleAxis",
          filter: function(f) {
            return f.get("orient", !0) === i;
          }
        });
        u(s, "single");
      }
      function u(l, f) {
        var h = l[0];
        if (h) {
          var v = new yf();
          if (v.add(h.componentIndex), e.set(f, v), a = !1, f === "x" || f === "y") {
            var c = h.getReferringComponents("grid", qt).models[0];
            c && b(l, function(d) {
              h.componentIndex !== d.componentIndex && c === d.getReferringComponents("grid", qt).models[0] && v.add(d.componentIndex);
            });
          }
        }
      }
      a && b(ym, function(l) {
        if (a) {
          var f = n.findComponents({
            mainType: Rr(l),
            filter: function(v) {
              return v.get("type", !0) === "category";
            }
          });
          if (f[0]) {
            var h = new yf();
            h.add(f[0].componentIndex), e.set(l, h), a = !1;
          }
        }
      }, this);
    }, t.prototype._makeAutoOrientByTargetAxis = function() {
      var e;
      return this.eachTargetAxis(function(i) {
        !e && (e = i);
      }, this), e === "y" ? "vertical" : "horizontal";
    }, t.prototype._setDefaultThrottle = function(e) {
      if (e.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
        var i = this.ecModel.option;
        this.option.throttle = i.animation && i.animationDurationUpdate > 0 ? 100 : 20;
      }
    }, t.prototype._updateRangeUse = function(e) {
      var i = this._rangePropMode, n = this.get("rangeMode");
      b([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        var s = e[a[0]] != null, u = e[a[1]] != null;
        s && !u ? i[o] = "percent" : !s && u ? i[o] = "value" : n ? i[o] = n[o] : s && (i[o] = "percent");
      });
    }, t.prototype.noTarget = function() {
      return this._noTarget;
    }, t.prototype.getFirstTargetAxisModel = function() {
      var e;
      return this.eachTargetAxis(function(i, n) {
        e == null && (e = this.ecModel.getComponent(Rr(i), n));
      }, this), e;
    }, t.prototype.eachTargetAxis = function(e, i) {
      this._targetAxisInfoMap.each(function(n, a) {
        b(n.indexList, function(o) {
          e.call(i, a, o);
        });
      });
    }, t.prototype.getAxisProxy = function(e, i) {
      return cu(this.getAxisModel(e, i));
    }, t.prototype.getAxisModel = function(e, i) {
      var n = this._targetAxisInfoMap.get(e);
      if (n && n.indexMap[i])
        return this.ecModel.getComponent(Rr(e), i);
    }, t.prototype.setRawRange = function(e) {
      var i = this.option, n = this.settledOption;
      b([["start", "startValue"], ["end", "endValue"]], function(a) {
        (e[a[0]] != null || e[a[1]] != null) && (i[a[0]] = n[a[0]] = e[a[0]], i[a[1]] = n[a[1]] = e[a[1]]);
      }, this), this._updateRangeUse(e);
    }, t.prototype.setCalculatedRange = function(e) {
      var i = this.option;
      b(["start", "startValue", "end", "endValue"], function(n) {
        i[n] = e[n];
      });
    }, t.prototype.getPercentRange = function() {
      var e = this.findRepresentativeAxisProxy();
      if (e)
        return e.getWindow().percent;
    }, t.prototype.getValueRange = function(e, i) {
      if (e == null && i == null) {
        var n = this.findRepresentativeAxisProxy();
        if (n)
          return n.getWindow().value;
      } else
        return this.getAxisProxy(e, i).getWindow().value;
    }, t.prototype.findRepresentativeAxisProxy = function(e) {
      if (e)
        return cu(e);
      for (var i, n = this._targetAxisInfoMap.keys(), a = 0; a < n.length; a++)
        for (var o = n[a], s = this._targetAxisInfoMap.get(o), u = 0; u < s.indexList.length; u++) {
          var l = this.getAxisProxy(o, s.indexList[u]);
          if (l.hostedBy(this))
            return l;
          i || (i = l);
        }
      return i;
    }, t.prototype.getRangePropMode = function() {
      return this._rangePropMode.slice();
    }, t.prototype.getOrient = function() {
      return this._orient;
    }, t.type = "dataZoom", t.dependencies = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "series", "toolbox"], t.defaultOption = {
      // zlevel: 0,
      z: 4,
      filterMode: "filter",
      start: 0,
      end: 100
    }, t;
  })(dt)
);
function _m(r) {
  var t = {};
  return b(["start", "end", "startValue", "endValue", "throttle"], function(e) {
    r.hasOwnProperty(e) && (t[e] = r[e]);
  }), t;
}
var DS = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.dataZoomModel = e, this.ecModel = i, this.api = n;
    }, t.type = "dataZoom", t;
  })(Oe)
), tE = (
  /** @class */
  (function() {
    function r(t, e, i, n) {
      this._dimName = t, this._axisIndex = e, this.ecModel = n, this._dataZoomModel = i;
    }
    return r.prototype.hostedBy = function(t) {
      return this._dataZoomModel === t;
    }, r.prototype.getWindow = function() {
      return J(this._window);
    }, r.prototype.getTargetSeriesModels = function() {
      var t = [];
      return this.ecModel.eachSeries(function(e) {
        if (QR(e)) {
          var i = Rr(this._dimName), n = e.getReferringComponents(i, qt).models[0];
          n && this._axisIndex === n.componentIndex && t.push(e);
        }
      }, this), t;
    }, r.prototype.getAxisModel = function() {
      return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
    }, r.prototype.getMinMaxSpan = function() {
      return J(this._minMaxSpan);
    }, r.prototype.calculateDataWindow = function(t) {
      var e = this._extent, i = this.getAxisModel().axis, n = i.scale, a = this._dataZoomModel, o = a.getRangePropMode(), s = [0, 100], u = [], l = [], f, h = [!1, !1];
      b(["start", "end"], function(_, S) {
        var x = t[_], w = t[_ + "Value"];
        o[S] === "percent" ? (x == null && (x = s[S]), w = yt(x, s, e), h[S] = !0) : (f = !0, w == null ? w = e[S] : (w = n.parse(w), n.sanitize && (w = n.sanitize(w, e))), x = yt(w, e, s)), l[S] = w == null || isNaN(w) ? e[S] : w, u[S] = x == null || isNaN(x) ? s[S] : x;
      }), Pe(l), Pe(u);
      var v = this._minMaxSpan;
      f ? c(l, u, e, s, !1) : c(u, l, s, e, !0);
      function c(_, S, x, w, T) {
        var C = T ? "Span" : "ValueSpan";
        An(0, _, x, "all", v["min" + C], v["max" + C]);
        for (var A = 0; A < 2; A++)
          S[A] = yt(_[A], x, w, !0), T && (S[A] = S[A], h[A] = !0);
        gs(S);
      }
      var d = fe(n) || co(n), p = i.getExtent(), g = Ct(p[1] - p[0]), m = d ? 0 : zy(l, g, 0.5);
      b([[0, Ln], [1, Ii]], function(_) {
        var S = _[0], x = _[1];
        !h[S] || !isFinite(m) || (l[S] = ft(l[S], m), l[S] = Vt(e[1], ut(e[0], l[S])), u[S] === s[S] && (l[S] = e[S], d && (l[S] = x(l[S]))));
      }), gs(l);
      var y = [yt(l[0], e, s, !0), yt(l[1], e, s, !0)];
      return gs(y), {
        value: l,
        percent: u,
        percentInverted: y,
        valuePrecision: m
      };
    }, r.prototype.reset = function(t, e) {
      if (this.hostedBy(t)) {
        var i = this.getAxisModel().axis;
        W1(i, BL);
        var n = i.scale.rawExtentInfo;
        this._extent = n.makeNoZoom(), this._updateMinMaxSpan();
        var a = t.settledOption;
        e && (a = pt({
          start: e[0],
          end: e[1]
        }, a));
        var o = this._window = this.calculateDataWindow(a), s = o.percent, u = o.value;
        s[0] !== 0 && n.setZoomMM(0, u[0]), s[1] !== 100 && n.setZoomMM(1, u[1]);
      }
    }, r.prototype.filterData = function(t, e) {
      if (!this.hostedBy(t))
        return;
      var i = this._dimName, n = this.getTargetSeriesModels(), a = t.get("filterMode"), o = this._window.value;
      if (a === "none")
        return;
      b(n, function(u) {
        var l = u.getData(), f = l.mapDimensionsAll(i);
        if (f.length) {
          if (a === "weakFilter") {
            var h = l.getStore(), v = Y(f, function(c) {
              return l.getDimensionIndex(c);
            }, l);
            l.filterSelf(function(c) {
              for (var d, p, g, m = 0; m < f.length; m++) {
                var y = h.get(v[m], c), _ = !isNaN(y), S = y < o[0], x = y > o[1];
                if (_ && !S && !x)
                  return !0;
                _ && (g = !0), S && (d = !0), x && (p = !0);
              }
              return g && d && p;
            });
          } else
            b(f, function(c) {
              if (a === "empty")
                u.setData(l = l.map(c, function(p) {
                  return s(p) ? p : NaN;
                }));
              else {
                var d = {};
                d[c] = o, l.selectRange(d);
              }
            });
          b(f, function(c) {
            l.setApproximateExtent(o, c);
          });
        }
      });
      function s(u) {
        return u >= o[0] && u <= o[1];
      }
    }, r.prototype._updateMinMaxSpan = function() {
      var t = this._minMaxSpan = {}, e = this._dataZoomModel, i = this._extent;
      b(["min", "max"], function(n) {
        var a = e.get(n + "Span"), o = e.get(n + "ValueSpan");
        o != null && (o = this.getAxisModel().axis.scale.parse(o)), o != null ? a = yt(i[0] + o, i, [0, 100], !0) : a != null && (o = yt(a, [0, 100], i, !0) - i[0]), t[n + "Span"] = a, t[n + "ValueSpan"] = o;
      }, this);
    }, r;
  })()
), eE = {
  dirtyOnOverallProgress: !0,
  // `dataZoomProcessor` will only be performed in needed series. Consider if
  // there is a line series and a pie series, it is better not to update the
  // line series if only pie series is needed to be updated.
  getTargetSeries: function(r) {
    function t(n) {
      r.eachComponent("dataZoom", function(a) {
        a.eachTargetAxis(function(o, s) {
          var u = r.getComponent(Rr(o), s);
          n(o, s, u, a);
        });
      });
    }
    var e = [];
    t(function(n, a, o, s) {
      if (!cu(o)) {
        var u = new tE(n, a, s, r);
        e.push(u), jR(o, u);
      }
    });
    var i = Q();
    return b(e, function(n) {
      b(n.getTargetSeriesModels(), function(a) {
        i.set(a.uid, a);
      });
    }), i;
  },
  // Consider appendData, where filter should be performed. Because data process is
  // in block mode currently, it is not need to worry about that the overallProgress
  // execute every frame.
  overallReset: function(r, t) {
    r.eachComponent("dataZoom", function(e) {
      var i = [];
      e.eachTargetAxis(function(n, a) {
        var o = e.getAxisProxy(n, a), s = AS(e, o);
        s ? i.push([o, s]) : o.reset(e, null);
      }), b(i, function(n) {
        n[0].reset(e, n[1].getWindow().percentInverted);
      }), e.eachTargetAxis(function(n, a) {
        e.getAxisProxy(n, a).filterData(e, t);
      });
    }), r.eachComponent("dataZoom", function(e) {
      var i = e.findRepresentativeAxisProxy();
      if (i) {
        var n = i.getWindow(), a = n.percent, o = n.value;
        e.setCalculatedRange({
          start: a[0],
          end: a[1],
          startValue: o[0],
          endValue: o[1]
        });
      }
    });
  }
};
function rE(r) {
  r.registerAction("dataZoom", function(t, e) {
    var i = JR(e, t);
    b(i, function(n) {
      n.setRawRange({
        start: t.start,
        end: t.end,
        startValue: t.startValue,
        endValue: t.endValue
      });
    });
  });
}
var iE = lv();
function IS(r) {
  iE(r, function() {
    r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, eE), rE(r), r.registerSubTypeDefaulter("dataZoom", function() {
      return "slider";
    });
  });
}
var nE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "tooltip", t.dependencies = ["axisPointer"], t.defaultOption = {
      // zlevel: 0,
      z: 60,
      show: !0,
      // tooltip main content
      showContent: !0,
      // 'trigger' only works on coordinate system.
      // 'item' | 'axis' | 'none'
      trigger: "item",
      // 'click' | 'mousemove' | 'none'
      triggerOn: "mousemove|click|mousewheel",
      alwaysShowContent: !1,
      renderMode: "auto",
      // whether restraint content inside viewRect.
      // If renderMode: 'richText', default true.
      // If renderMode: 'html', defaults to `false` (for backward compat).
      confine: null,
      showDelay: 0,
      hideDelay: 100,
      // Animation transition time, unit is second
      transitionDuration: 0.4,
      displayTransition: !0,
      enterable: !1,
      backgroundColor: U.color.neutral00,
      // box shadow
      shadowBlur: 10,
      shadowColor: "rgba(0, 0, 0, .2)",
      shadowOffsetX: 1,
      shadowOffsetY: 2,
      // tooltip border radius, unit is px, default is 4
      borderRadius: 4,
      // tooltip border width, unit is px, default is 0 (no border)
      borderWidth: 1,
      defaultBorderColor: U.color.border,
      // Tooltip inside padding, default is 5 for all direction
      // Array is allowed to set up, right, bottom, left, same with css
      // The default value: See `tooltip/tooltipMarkup.ts#getPaddingFromTooltipModel`.
      padding: null,
      // Extra css text
      extraCssText: "",
      // axis indicator, trigger by axis
      axisPointer: {
        // default is line
        // legal values: 'line' | 'shadow' | 'cross'
        type: "line",
        // Valid when type is line, appoint tooltip line locate on which line. Optional
        // legal values: 'x' | 'y' | 'angle' | 'radius' | 'auto'
        // default is 'auto', chose the axis which type is category.
        // for multiply y axis, cartesian coord chose x axis, polar chose angle axis
        axis: "auto",
        animation: "auto",
        animationDurationUpdate: 200,
        animationEasingUpdate: "exponentialOut",
        crossStyle: {
          color: U.color.borderShade,
          width: 1,
          type: "dashed",
          // TODO formatter
          textStyle: {}
        }
        // lineStyle and shadowStyle should not be specified here,
        // otherwise it will always override those styles on option.axisPointer.
      },
      textStyle: {
        color: U.color.tertiary,
        fontSize: 14
      }
    }, t;
  })(dt)
);
function LS(r) {
  var t = r.get("confine");
  return t != null ? !!t : r.get("renderMode") === "richText";
}
function PS(r) {
  if (rt.domSupported) {
    for (var t = document.documentElement.style, e = 0, i = r.length; e < i; e++)
      if (r[e] in t)
        return r[e];
  }
}
var RS = PS(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]), aE = PS(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]);
function ES(r, t) {
  if (!r)
    return t;
  t = a_(t, !0);
  var e = r.indexOf(t);
  return r = e === -1 ? t : "-" + r.slice(0, e) + "-" + t, r.toLowerCase();
}
function oE(r, t) {
  var e = r.currentStyle || document.defaultView && document.defaultView.getComputedStyle(r);
  return e ? e[t] : null;
}
var sE = ES(aE, "transition"), yc = ES(RS, "transform"), uE = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + (rt.transform3dSupported ? "will-change:transform;" : "");
function lE(r) {
  return r = r === "left" ? "right" : r === "right" ? "left" : r === "top" ? "bottom" : "top", r;
}
function fE(r, t, e) {
  if (!F(e) || e === "inside")
    return "";
  var i = r.get("backgroundColor"), n = r.get("borderWidth");
  t = Wa(t);
  var a = lE(e), o = Math.max(Math.round(n) * 1.5, 6), s = "", u = yc + ":", l;
  st(["left", "right"], a) > -1 ? (s += "top:50%", u += "translateY(-50%) rotate(" + (l = a === "left" ? -225 : -45) + "deg)") : (s += "left:50%", u += "translateX(-50%) rotate(" + (l = a === "top" ? 225 : 45) + "deg)");
  var f = l * Math.PI / 180, h = o + n, v = h * Math.abs(Math.cos(f)) + h * Math.abs(Math.sin(f)), c = Math.round(((v - Math.SQRT2 * n) / 2 + Math.SQRT2 * n - (v - h) / 2) * 100) / 100;
  s += ";" + a + ":-" + c + "px";
  var d = t + " solid " + n + "px;", p = ["position:absolute;width:" + o + "px;height:" + o + "px;z-index:-1;", s + ";" + u + ";", "border-bottom:" + d, "border-right:" + d, "background-color:" + i + ";"];
  return '<div style="' + p.join("") + '"></div>';
}
function hE(r, t, e) {
  var i = "cubic-bezier(0.23,1,0.32,1)", n = "", a = "";
  return e && (n = " " + r / 2 + "s " + i, a = "opacity" + n + ",visibility" + n), t || (n = " " + r + "s " + i, a += (a.length ? "," : "") + (rt.transformSupported ? "" + yc + n : ",left" + n + ",top" + n)), sE + ":" + a;
}
function Sm(r, t, e) {
  var i = r.toFixed(0) + "px", n = t.toFixed(0) + "px";
  if (!rt.transformSupported)
    return e ? "top:" + n + ";left:" + i + ";" : [["top", n], ["left", i]];
  var a = rt.transform3dSupported, o = "translate" + (a ? "3d" : "") + "(" + i + "," + n + (a ? ",0" : "") + ")";
  return e ? "top:0;left:0;" + yc + ":" + o + ";" : [["top", 0], ["left", 0], [RS, o]];
}
function vE(r) {
  var t = [], e = r.get("fontSize"), i = r.getTextColor();
  i && t.push("color:" + i), t.push("font:" + r.getFont());
  var n = W(r.get("lineHeight"), Math.round(e * 3 / 2));
  e && t.push("line-height:" + n + "px");
  var a = r.get("textShadowColor"), o = r.get("textShadowBlur") || 0, s = r.get("textShadowOffsetX") || 0, u = r.get("textShadowOffsetY") || 0;
  return a && o && t.push("text-shadow:" + s + "px " + u + "px " + o + "px " + a), b(["decoration", "align"], function(l) {
    var f = r.get(l);
    f && t.push("text-" + l + ":" + f);
  }), t.join(";");
}
function cE(r, t, e, i) {
  var n = [], a = r.get("transitionDuration"), o = r.get("backgroundColor"), s = r.get("shadowBlur"), u = r.get("shadowColor"), l = r.get("shadowOffsetX"), f = r.get("shadowOffsetY"), h = r.getModel("textStyle"), v = O_(r, "html"), c = l + "px " + f + "px " + s + "px " + u;
  return n.push("box-shadow:" + c), t && a > 0 && n.push(hE(a, e, i)), o && n.push("background-color:" + o), b(["width", "color", "radius"], function(d) {
    var p = "border-" + d, g = a_(p), m = r.get(g);
    m != null && n.push(p + ":" + m + (d === "color" ? "" : "px"));
  }), n.push(vE(h)), v != null && n.push("padding:" + Ou(v).join("px ") + "px"), n.join(";") + ";";
}
function xm(r, t, e, i, n) {
  var a = t && t.painter;
  if (e) {
    var o = a && a.getViewportRoot();
    o && Lx(r, o, e, i, n);
  } else {
    r[0] = i, r[1] = n;
    var s = a && a.getViewportRootOffset();
    s && (r[0] += s.offsetLeft, r[1] += s.offsetTop);
  }
  r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var dE = (
  /** @class */
  (function() {
    function r(t, e) {
      if (this._show = !1, this._styleCoord = [0, 0, 0, 0], this._enterable = !0, this._alwaysShowContent = !1, this._firstShow = !0, this._longHide = !0, rt.wxa)
        return null;
      var i = document.createElement("div");
      i.domBelongToZr = !0, this.el = i;
      var n = this._zr = t.getZr(), a = e.appendTo, o = a && (F(a) ? document.querySelector(a) : Pa(a) ? a : et(a) && a(t.getDom()));
      xm(this._styleCoord, n, o, t.getWidth() / 2, t.getHeight() / 2), (o || t.getDom()).appendChild(i), this._api = t, this._container = o;
      var s = this;
      i.onmouseenter = function() {
        s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
      }, i.onmousemove = function(u) {
        if (u = u || window.event, !s._enterable) {
          var l = n.handler, f = n.painter.getViewportRoot();
          de(f, u, !0), l.dispatch("mousemove", u);
        }
      }, i.onmouseleave = function() {
        s._inContent = !1, s._enterable && s._show && s.hideLater(s._hideDelay);
      };
    }
    return r.prototype.update = function(t) {
      if (!this._container) {
        var e = this._api.getDom(), i = oE(e, "position"), n = e.style;
        n.position !== "absolute" && i !== "absolute" && (n.position = "relative");
      }
      var a = t.get("alwaysShowContent");
      a && this._moveIfResized(), this._alwaysShowContent = a, this._enableDisplayTransition = t.get("displayTransition") && t.get("transitionDuration") > 0, this.el.className = t.get("className") || "";
    }, r.prototype.show = function(t, e) {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var i = this.el, n = i.style, a = this._styleCoord;
      i.innerHTML ? n.cssText = uE + cE(t, !this._firstShow, this._longHide, this._enableDisplayTransition) + Sm(a[0], a[1], !0) + ("border-color:" + Wa(e) + ";") + (t.get("extraCssText") || "") + (";pointer-events:" + (this._enterable ? "auto" : "none")) : n.display = "none", this._show = !0, this._firstShow = !1, this._longHide = !1;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this.el;
      if (t == null) {
        o.innerHTML = "";
        return;
      }
      var s = "";
      if (F(a) && i.get("trigger") === "item" && !LS(i) && (s = fE(i, n, a)), F(t))
        o.innerHTML = t + s;
      else if (t) {
        o.innerHTML = "", N(t) || (t = [t]);
        for (var u = 0; u < t.length; u++)
          Pa(t[u]) && t[u].parentNode !== o && o.appendChild(t[u]);
        if (s && o.childNodes.length) {
          var l = document.createElement("div");
          l.innerHTML = s, o.appendChild(l);
        }
      }
    }, r.prototype.setEnterable = function(t) {
      this._enterable = t;
    }, r.prototype.getSize = function() {
      var t = this.el;
      return t ? [t.offsetWidth, t.offsetHeight] : [0, 0];
    }, r.prototype.moveTo = function(t, e) {
      if (this.el) {
        var i = this._styleCoord;
        if (xm(i, this._zr, this._container, t, e), i[0] != null && i[1] != null) {
          var n = this.el.style, a = Sm(i[0], i[1]);
          b(a, function(o) {
            n[o[0]] = o[1];
          });
        }
      }
    }, r.prototype._moveIfResized = function() {
      var t = this._styleCoord[2], e = this._styleCoord[3];
      this.moveTo(t * this._zr.getWidth(), e * this._zr.getHeight());
    }, r.prototype.hide = function() {
      var t = this, e = this.el.style;
      this._enableDisplayTransition ? (e.visibility = "hidden", e.opacity = "0") : e.display = "none", rt.transform3dSupported && (e.willChange = ""), this._show = !1, this._longHideTimeout = setTimeout(function() {
        return t._longHide = !0;
      }, 500);
    }, r.prototype.hideLater = function(t) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(q(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var t = this._zr;
      Px(t && t.painter && t.painter.getViewportRoot(), this._container);
      var e = this.el;
      if (e) {
        e.onmouseenter = e.onmousemove = e.onmouseleave = null;
        var i = e.parentNode;
        i && i.removeChild(e);
      }
      this.el = this._container = null;
    }, r;
  })()
), pE = (
  /** @class */
  (function() {
    function r(t) {
      this._show = !1, this._styleCoord = [0, 0, 0, 0], this._alwaysShowContent = !1, this._enterable = !0, this._zr = t.getZr(), bm(this._styleCoord, this._zr, t.getWidth() / 2, t.getHeight() / 2);
    }
    return r.prototype.update = function(t) {
      var e = t.get("alwaysShowContent");
      e && this._moveIfResized(), this._alwaysShowContent = e;
    }, r.prototype.show = function() {
      this._hideTimeout && clearTimeout(this._hideTimeout), this.el.show(), this._show = !0;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this;
      $(t) && re(""), this.el && this._zr.remove(this.el);
      var s = i.getModel("textStyle");
      this.el = new Gt({
        style: {
          rich: e.richTextStyles,
          text: t,
          lineHeight: 22,
          borderWidth: 1,
          borderColor: n,
          textShadowColor: s.get("textShadowColor"),
          fill: i.get(["textStyle", "color"]),
          padding: O_(i, "richText"),
          verticalAlign: "top",
          align: "left"
        },
        z: i.get("z")
      }), b(["backgroundColor", "borderRadius", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"], function(l) {
        o.el.style[l] = i.get(l);
      }), b(["textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], function(l) {
        o.el.style[l] = s.get(l) || 0;
      }), this._zr.add(this.el);
      var u = this;
      this.el.on("mouseover", function() {
        u._enterable && (clearTimeout(u._hideTimeout), u._show = !0), u._inContent = !0;
      }), this.el.on("mouseout", function() {
        u._enterable && u._show && u.hideLater(u._hideDelay), u._inContent = !1;
      });
    }, r.prototype.setEnterable = function(t) {
      this._enterable = t;
    }, r.prototype.getSize = function() {
      var t = this.el, e = this.el.getBoundingRect(), i = wm(t.style);
      return [e.width + i.left + i.right, e.height + i.top + i.bottom];
    }, r.prototype.moveTo = function(t, e) {
      var i = this.el;
      if (i) {
        var n = this._styleCoord;
        bm(n, this._zr, t, e), t = n[0], e = n[1];
        var a = i.style, o = Dr(a.borderWidth || 0), s = wm(a);
        i.x = t + o + s.left, i.y = e + o + s.top, i.markRedraw();
      }
    }, r.prototype._moveIfResized = function() {
      var t = this._styleCoord[2], e = this._styleCoord[3];
      this.moveTo(t * this._zr.getWidth(), e * this._zr.getHeight());
    }, r.prototype.hide = function() {
      this.el && this.el.hide(), this._show = !1;
    }, r.prototype.hideLater = function(t) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(q(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      this._zr.remove(this.el);
    }, r;
  })()
);
function Dr(r) {
  return Math.max(0, r);
}
function wm(r) {
  var t = Dr(r.shadowBlur || 0), e = Dr(r.shadowOffsetX || 0), i = Dr(r.shadowOffsetY || 0);
  return {
    left: Dr(t - e),
    right: Dr(t + e),
    top: Dr(t - i),
    bottom: Dr(t + i)
  };
}
function bm(r, t, e, i) {
  r[0] = e, r[1] = i, r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var gE = new _t({
  shape: {
    x: -1,
    y: -1,
    width: 2,
    height: 2
  }
}), mE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.init = function(e, i) {
      if (!(rt.node || !i.getDom())) {
        var n = e.getComponent("tooltip"), a = this._renderMode = wb(n.get("renderMode"));
        this._tooltipContent = a === "richText" ? new pE(i) : new dE(i, {
          appendTo: n.get("appendToBody", !0) ? "body" : n.get("appendTo", !0)
        });
      }
    }, t.prototype.render = function(e, i, n) {
      if (!(rt.node || !n.getDom())) {
        this.group.removeAll(), this._tooltipModel = e, this._ecModel = i, this._api = n;
        var a = this._tooltipContent;
        a.update(e), a.setEnterable(e.get("enterable")), this._initGlobalListener(), this._keepShow(), this._renderMode !== "richText" && e.get("transitionDuration") ? Nu(this, "_updatePosition", 50, "fixRate") : qs(this, "_updatePosition");
      }
    }, t.prototype._initGlobalListener = function() {
      var e = this._tooltipModel, i = e.get("triggerOn");
      wS("itemTooltip", this._api, q(function(n, a, o) {
        i !== "none" && (i.indexOf(n) >= 0 ? this._tryShow(a, o) : n === "leave" && this._hide(o));
      }, this));
    }, t.prototype._keepShow = function() {
      var e = this._tooltipModel, i = this._ecModel, n = this._api, a = e.get("triggerOn");
      if (e.get("trigger") !== "axis" && (this._lastDataByCoordSys = null, this._cbParamsList = null), this._lastX != null && this._lastY != null && a !== "none" && a !== "click") {
        var o = this;
        clearTimeout(this._refreshUpdateTimeout), this._refreshUpdateTimeout = setTimeout(function() {
          !n.isDisposed() && o.manuallyShowTip(e, i, n, {
            x: o._lastX,
            y: o._lastY,
            dataByCoordSys: o._lastDataByCoordSys
          });
        });
      }
    }, t.prototype.manuallyShowTip = function(e, i, n, a) {
      if (!(a.from === this.uid || rt.node || !n.getDom())) {
        var o = Tm(a, n);
        this._ticket = "";
        var s = a.dataByCoordSys, u = xE(a, i, n);
        if (u) {
          var l = u.el.getBoundingRect().clone();
          l.applyTransform(u.el.transform), this._tryShow({
            offsetX: l.x + l.width / 2,
            offsetY: l.y + l.height / 2,
            target: u.el,
            position: a.position,
            // When manully trigger, the mouse is not on the el, so we'd better to
            // position tooltip on the bottom of the el and display arrow is possible.
            positionDefault: "bottom"
          }, o);
        } else if (a.tooltip && a.x != null && a.y != null) {
          var f = gE;
          f.x = a.x, f.y = a.y, f.update(), xt(f).tooltipConfig = {
            name: null,
            option: a.tooltip
          }, this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            target: f
          }, o);
        } else if (s)
          this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            position: a.position,
            dataByCoordSys: s,
            tooltipOption: a.tooltipOption
          }, o);
        else if (a.seriesIndex != null) {
          if (this._manuallyAxisShowTip(e, i, n, a))
            return;
          var h = bS(a, i), v = h.point[0], c = h.point[1];
          v != null && c != null && this._tryShow({
            offsetX: v,
            offsetY: c,
            target: h.el,
            position: a.position,
            // When manully trigger, the mouse is not on the el, so we'd better to
            // position tooltip on the bottom of the el and display arrow is possible.
            positionDefault: "bottom"
          }, o);
        } else a.x != null && a.y != null && (n.dispatchAction({
          type: "updateAxisPointer",
          x: a.x,
          y: a.y
        }), this._tryShow({
          offsetX: a.x,
          offsetY: a.y,
          position: a.position,
          target: n.getZr().findHover(a.x, a.y).target
        }, o));
      }
    }, t.prototype.manuallyHideTip = function(e, i, n, a) {
      var o = this._tooltipContent;
      this._tooltipModel && o.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = this._lastDataByCoordSys = null, this._cbParamsList = null, a.from !== this.uid && this._hide(Tm(a, n));
    }, t.prototype._manuallyAxisShowTip = function(e, i, n, a) {
      var o = a.seriesIndex, s = a.dataIndex, u = i.getComponent("axisPointer").coordSysAxesInfo;
      if (!(o == null || s == null || u == null)) {
        var l = i.getSeriesByIndex(o);
        if (l) {
          var f = l.getData(), h = sa([f.getItemModel(s), l, (l.coordinateSystem || {}).model], this._tooltipModel);
          if (h.get("trigger") === "axis")
            return n.dispatchAction({
              type: "updateAxisPointer",
              seriesIndex: o,
              dataIndex: s,
              position: a.position
            }), !0;
        }
      }
    }, t.prototype._tryShow = function(e, i) {
      var n = e.target, a = this._tooltipModel;
      if (a) {
        this._lastX = e.offsetX, this._lastY = e.offsetY;
        var o = e.dataByCoordSys;
        if (o && o.length)
          this._showAxisTooltip(o, e);
        else if (n) {
          var s = xt(n);
          if (s.ssrType === "legend")
            return;
          this._lastDataByCoordSys = null, this._cbParamsList = null;
          var u, l;
          hn(n, function(f) {
            if (f.tooltipDisabled)
              return u = l = null, !0;
            u || l || (xt(f).dataIndex != null ? u = f : xt(f).tooltipConfig != null && (l = f));
          }, !0), u ? this._showSeriesItemTooltip(e, u, i) : l ? this._showComponentItemTooltip(e, l, i) : this._hide(i);
        } else
          this._lastDataByCoordSys = null, this._cbParamsList = null, this._hide(i);
      }
    }, t.prototype._showOrMove = function(e, i) {
      var n = e.get("showDelay");
      i = q(i, this), clearTimeout(this._showTimout), n > 0 ? this._showTimout = setTimeout(i, n) : i();
    }, t.prototype._showAxisTooltip = function(e, i) {
      var n = this._ecModel, a = this._tooltipModel, o = [i.offsetX, i.offsetY], s = sa([i.tooltipOption], a), u = this._renderMode, l = [], f = Za("section", {
        blocks: [],
        noHeader: !0
      }), h = [], v = new ql();
      b(e, function(y) {
        b(y.dataByAxis, function(_) {
          var S = n.getComponent(_.axisDim + "Axis", _.axisIndex), x = _.value, w = S.axis, T = w.scale.parse(x);
          if (!(!S || x == null)) {
            var C = SS(x, w, n, _.seriesDataIndices, _.valueLabelOpt), A = Za("section", {
              header: C,
              noHeader: !qe(C),
              sortBlocks: !0,
              blocks: []
            });
            f.blocks.push(A), b(_.seriesDataIndices, function(D) {
              var M = n.getSeriesByIndex(D.seriesIndex), L = D.dataIndexInside, I = M.getDataParams(L);
              if (!(I.dataIndex < 0)) {
                I.axisDim = _.axisDim, I.axisIndex = _.axisIndex, I.axisType = _.axisType, I.axisId = _.axisId, I.axisValue = au(S.axis, {
                  value: T
                }), I.axisValueLabel = C, I.marker = v.makeTooltipMarker("item", Wa(I.color), u);
                var P = Dp(M.formatTooltip(L, !0, null)), R = P.frag;
                if (R) {
                  var E = sa([M], a).get("valueFormatter");
                  A.blocks.push(E ? O({
                    valueFormatter: E
                  }, R) : R);
                }
                P.text && h.push(P.text), l.push(I);
              }
            });
          }
        });
      }), f.blocks.reverse(), h.reverse();
      var c = i.position, d = s.get("order"), p = Ep(f, v, u, d, n.get("useUTC"), s.get("textStyle"));
      p && h.unshift(p);
      var g = u === "richText" ? `

` : "<br/>", m = h.join(g);
      this._showOrMove(s, function() {
        this._updateContentNotChangedOnAxis(e, l) ? this._updatePosition(s, c, o[0], o[1], this._tooltipContent, l) : this._showTooltipContent(s, m, l, Math.random() + "", o[0], o[1], c, null, v);
      });
    }, t.prototype._showSeriesItemTooltip = function(e, i, n) {
      var a = this._ecModel, o = xt(i), s = o.seriesIndex, u = a.getSeriesByIndex(s), l = o.dataModel || u, f = o.dataIndex, h = o.dataType, v = l.getData(h), c = this._renderMode, d = e.positionDefault, p = sa([v.getItemModel(f), l, u && (u.coordinateSystem || {}).model], this._tooltipModel, d ? {
        position: d
      } : null), g = p.get("trigger");
      if (!(g != null && g !== "item")) {
        var m = l.getDataParams(f, h), y = new ql();
        m.marker = y.makeTooltipMarker("item", Wa(m.color), c);
        var _ = Dp(l.formatTooltip(f, !1, h)), S = p.get("order"), x = p.get("valueFormatter"), w = _.frag, T = w ? Ep(x ? O({
          valueFormatter: x
        }, w) : w, y, c, S, a.get("useUTC"), p.get("textStyle")) : _.text, C = "item_" + l.name + "_" + f;
        this._showOrMove(p, function() {
          this._showTooltipContent(p, T, m, C, e.offsetX, e.offsetY, e.position, e.target, y);
        }), n({
          type: "showTip",
          dataIndexInside: f,
          dataIndex: v.getRawIndex(f),
          seriesIndex: s,
          from: this.uid
        });
      }
    }, t.prototype._showComponentItemTooltip = function(e, i, n) {
      var a = this._renderMode === "html", o = xt(i), s = o.tooltipConfig, u = s.option || {}, l = u.encodeHTMLContent;
      if (F(u)) {
        var f = u;
        u = {
          content: f,
          // Fixed formatter
          formatter: f
        }, l = !0;
      }
      l && a && u.content && (u = J(u), u.content = Zt(u.content));
      var h = [u], v = this._ecModel.getComponent(o.componentMainType, o.componentIndex);
      v && h.push(v), h.push({
        formatter: u.content
      });
      var c = e.positionDefault, d = sa(h, this._tooltipModel, c ? {
        position: c
      } : null), p = d.get("content"), g = Math.random() + "", m = new ql();
      this._showOrMove(d, function() {
        var y = J(d.get("formatterParams") || {});
        this._showTooltipContent(d, p, y, g, e.offsetX, e.offsetY, e.position, i, m);
      }), n({
        type: "showTip",
        from: this.uid
      });
    }, t.prototype._showTooltipContent = function(e, i, n, a, o, s, u, l, f) {
      if (this._ticket = "", !(!e.get("showContent") || !e.get("show"))) {
        var h = this._tooltipContent;
        h.setEnterable(e.get("enterable"));
        var v = e.get("formatter");
        u = u || e.get("position");
        var c = i, d = this._getNearestPoint([o, s], n, e.get("trigger"), e.get("borderColor"), e.get("defaultBorderColor", !0)), p = d.color;
        if (v)
          if (F(v)) {
            var g = e.ecModel.get("useUTC"), m = N(n) ? n[0] : n, y = m && m.axisType && m.axisType.indexOf("time") >= 0;
            c = v, y && (c = Eu(m.axisValue, c, g)), c = o_(c, n, !0);
          } else if (et(v)) {
            var _ = q(function(S, x) {
              S === this._ticket && (h.setContent(x, f, e, p, u), this._updatePosition(e, u, o, s, h, n, l));
            }, this);
            this._ticket = a, c = v(n, a, _);
          } else
            c = v;
        h.setContent(c, f, e, p, u), h.show(e, p), this._updatePosition(e, u, o, s, h, n, l);
      }
    }, t.prototype._getNearestPoint = function(e, i, n, a, o) {
      if (n === "axis" || N(i))
        return {
          color: a || o
        };
      if (!N(i))
        return {
          color: a || i.color || i.borderColor
        };
    }, t.prototype._updatePosition = function(e, i, n, a, o, s, u) {
      var l = this._api.getWidth(), f = this._api.getHeight();
      i = i || e.get("position");
      var h = o.getSize(), v = e.get("align"), c = e.get("verticalAlign"), d = u && u.getBoundingRect().clone();
      if (u && d.applyTransform(u.transform), et(i) && (i = i([n, a], s, o.el, d, {
        viewSize: [l, f],
        contentSize: h.slice()
      })), N(i))
        n = Nt(i[0], l), a = Nt(i[1], f);
      else if ($(i)) {
        var p = i;
        p.width = h[0], p.height = h[1];
        var g = Bn(p, {
          width: l,
          height: f
        });
        n = g.x, a = g.y, v = null, c = null;
      } else if (F(i) && u) {
        var m = SE(i, d, h, e.get("borderWidth"));
        n = m[0], a = m[1];
      } else {
        var m = yE(n, a, o, l, f, v ? null : 20, c ? null : 20);
        n = m[0], a = m[1];
      }
      if (v && (n -= Mm(v) ? h[0] / 2 : v === "right" ? h[0] : 0), c && (a -= Mm(c) ? h[1] / 2 : c === "bottom" ? h[1] : 0), LS(e)) {
        var m = _E(n, a, o, l, f);
        n = m[0], a = m[1];
      }
      o.moveTo(n, a);
    }, t.prototype._updateContentNotChangedOnAxis = function(e, i) {
      var n = this._lastDataByCoordSys, a = this._cbParamsList, o = !!n && n.length === e.length;
      return o && b(n, function(s, u) {
        var l = s.dataByAxis || [], f = e[u] || {}, h = f.dataByAxis || [];
        o = o && l.length === h.length, o && b(l, function(v, c) {
          var d = h[c] || {}, p = v.seriesDataIndices || [], g = d.seriesDataIndices || [];
          o = o && v.value === d.value && v.axisType === d.axisType && v.axisId === d.axisId && p.length === g.length, o && b(p, function(m, y) {
            var _ = g[y];
            o = o && m.seriesIndex === _.seriesIndex && m.dataIndex === _.dataIndex;
          }), a && b(v.seriesDataIndices, function(m) {
            var y = m.seriesIndex, _ = i[y], S = a[y];
            _ && S && S.data !== _.data && (o = !1);
          });
        });
      }), this._lastDataByCoordSys = e, this._cbParamsList = i, !!o;
    }, t.prototype._hide = function(e) {
      this._lastDataByCoordSys = null, this._cbParamsList = null, e({
        type: "hideTip",
        from: this.uid
      });
    }, t.prototype.dispose = function(e, i) {
      rt.node || !i.getDom() || (qs(this, "_updatePosition"), this._tooltipContent.dispose(), Uh("itemTooltip", i), this._tooltipContent = null, this._tooltipModel = null, this._lastDataByCoordSys = null, this._cbParamsList = null);
    }, t.type = "tooltip", t;
  })(Oe)
);
function sa(r, t, e) {
  var i = t.ecModel, n;
  e ? (n = new Tt(e, i, i), n = new Tt(t.option, n, i)) : n = t;
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a];
    o && (o instanceof Tt && (o = o.get("tooltip", !0)), F(o) && (o = {
      formatter: o
    }), o && (n = new Tt(o, n, i)));
  }
  return n;
}
function Tm(r, t) {
  return r.dispatchAction || q(t.dispatchAction, t);
}
function yE(r, t, e, i, n, a, o) {
  var s = e.getSize(), u = s[0], l = s[1];
  return a != null && (r + u + a + 2 > i ? r -= u + a : r += a), o != null && (t + l + o > n ? t -= l + o : t += o), [r, t];
}
function _E(r, t, e, i, n) {
  var a = e.getSize(), o = a[0], s = a[1];
  return r = Math.min(r + o, i) - o, t = Math.min(t + s, n) - s, r = Math.max(r, 0), t = Math.max(t, 0), [r, t];
}
function SE(r, t, e, i) {
  var n = e[0], a = e[1], o = Math.ceil(Math.SQRT2 * i) + 8, s = 0, u = 0, l = t.width, f = t.height;
  switch (r) {
    case "inside":
      s = t.x + l / 2 - n / 2, u = t.y + f / 2 - a / 2;
      break;
    case "top":
      s = t.x + l / 2 - n / 2, u = t.y - a - o;
      break;
    case "bottom":
      s = t.x + l / 2 - n / 2, u = t.y + f + o;
      break;
    case "left":
      s = t.x - n - o, u = t.y + f / 2 - a / 2;
      break;
    case "right":
      s = t.x + l + o, u = t.y + f / 2 - a / 2;
  }
  return [s, u];
}
function Mm(r) {
  return r === "center" || r === "middle";
}
function xE(r, t, e) {
  var i = uv(r).queryOptionMap, n = i.keys()[0];
  if (!(!n || n === "series")) {
    var a = En(t, n, i.get(n), {
      useDefault: !1,
      enableAll: !1,
      enableNone: !1
    }), o = a.models[0];
    if (o) {
      var s = e.getViewOfComponentModel(o), u;
      if (s.group.traverse(function(l) {
        var f = xt(l).tooltipConfig;
        if (f && f.name === r.name)
          return u = l, !0;
      }), u)
        return {
          componentMainType: n,
          componentIndex: o.componentIndex,
          el: u
        };
    }
  }
}
function wE(r) {
  Sr(TS), r.registerComponentModel(nE), r.registerComponentView(mE), r.registerAction({
    type: "showTip",
    event: "showTip",
    update: "tooltip:manuallyShowTip"
  }, Pt), r.registerAction({
    type: "hideTip",
    event: "hideTip",
    update: "tooltip:manuallyHideTip"
  }, Pt);
}
var Cm = b;
function Am(r) {
  if (r) {
    for (var t in r)
      if (r.hasOwnProperty(t))
        return !0;
  }
}
function Dm(r, t, e) {
  var i = {};
  return Cm(t, function(a) {
    var o = i[a] = n();
    Cm(r[a], function(s, u) {
      if (Ut.isValidType(u)) {
        var l = {
          type: u,
          visual: s
        };
        e && e(l, a), o[u] = new Ut(l), u === "opacity" && (l = J(l), l.type = "colorAlpha", o.__hidden.__alphaForOpacity = new Ut(l));
      }
    });
  }), i;
  function n() {
    var a = function() {
    };
    a.prototype.__hidden = a.prototype;
    var o = new a();
    return o;
  }
}
function bE(r, t, e) {
  var i;
  b(e, function(n) {
    t.hasOwnProperty(n) && Am(t[n]) && (i = !0);
  }), i && b(e, function(n) {
    t.hasOwnProperty(n) && Am(t[n]) ? r[n] = J(t[n]) : delete r[n];
  });
}
function TE(r, t, e, i) {
  var n = {};
  return b(r, function(a) {
    var o = Ut.prepareVisualTypes(t[a]);
    n[a] = o;
  }), {
    progress: function(o, s) {
      var u;
      i != null && (u = s.getDimensionIndex(i));
      function l(x) {
        return W_(s, h, x);
      }
      function f(x, w) {
        yD(s, h, x, w);
      }
      for (var h, v = s.getStore(); (h = o.next()) != null; ) {
        var c = s.getRawDataItem(h);
        if (!(c && c.visualMap === !1))
          for (var d = i != null ? v.get(u, h) : h, p = e(d), g = t[p], m = n[p], y = 0, _ = m.length; y < _; y++) {
            var S = m[y];
            g[S] && g[S].applyVisual(d, l, f);
          }
      }
    }
  };
}
var ME = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.inside", t.defaultOption = ho(du.defaultOption, {
      disabled: !1,
      zoomLock: !1,
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !1,
      preventDefaultMouseMove: !0
    }), t;
  })(du)
), _c = lt();
function CE(r, t, e) {
  _c(r).coordSysRecordMap.each(function(i) {
    var n = i.dataZoomInfoMap.get(t.uid);
    n && (n.getRange = e);
  });
}
function AE(r, t) {
  for (var e = _c(r).coordSysRecordMap, i = e.keys(), n = 0; n < i.length; n++) {
    var a = i[n], o = e.get(a), s = o.dataZoomInfoMap;
    if (s) {
      var u = t.uid, l = s.get(u);
      l && (s.removeKey(u), s.keys().length || OS(e, o));
    }
  }
}
function OS(r, t) {
  if (t) {
    r.removeKey(t.model.uid);
    var e = t.controller;
    e && e.dispose();
  }
}
function DE(r, t) {
  var e = {
    model: t,
    containsPoint: Jt(LE, t),
    dispatchAction: Jt(IE, r),
    dataZoomInfoMap: null,
    controller: null
  }, i = e.controller = new sR(r.getZr());
  return b(["pan", "zoom", "scrollMove"], function(n) {
    i.on(n, function(a) {
      var o = [];
      e.dataZoomInfoMap.each(function(s) {
        if (a.isAvailableBehavior(s.model.option)) {
          var u = (s.getRange || {})[n], l = u && u(s.dzReferCoordSysInfo, e.model.mainType, e.controller, a);
          !s.model.get("disabled", !0) && l && o.push({
            dataZoomId: s.model.id,
            start: l[0],
            end: l[1]
          });
        }
      }), o.length && e.dispatchAction(o);
    });
  }), e;
}
function IE(r, t) {
  r.isDisposed() || r.dispatchAction({
    type: "dataZoom",
    animation: {
      easing: "cubicOut",
      duration: 100
    },
    batch: t
  });
}
function LE(r, t, e, i) {
  return r.coordinateSystem.containPoint([e, i]);
}
function PE(r, t, e) {
  var i, n = "type_", a = {
    type_true: 2,
    type_move: 1,
    type_false: 0,
    type_undefined: -1
  }, o = !0, s, u;
  return r.each(function(l) {
    var f = l.model, h = f.get("disabled", !0) ? !1 : f.get("zoomLock", !0) ? "move" : !0;
    a[n + h] > a[n + i] && (i = h), o = o && f.get("preventDefaultMouseMove", !0), s = W(f.get("cursorGrab", !0), s), u = W(f.get("cursorGrabbing", !0), u);
  }), {
    controlType: i,
    opt: {
      // RoamController will enable all of these functionalities,
      // and the final behavior is determined by its event listener
      // provided by each inside zoom.
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !0,
      preventDefaultMouseMove: !!o,
      api: e,
      zInfo: {
        component: t.model
      },
      triggerInfo: {
        roamTrigger: null,
        isInSelf: t.containsPoint
      },
      cursorGrab: s,
      cursorGrabbing: u
    }
  };
}
function RE(r) {
  r.registerUpdateLifecycle("coordsys:aftercreate", function(t, e) {
    var i = _c(e), n = i.coordSysRecordMap || (i.coordSysRecordMap = Q());
    n.each(function(a) {
      a.dataZoomInfoMap = null;
    }), t.eachComponent({
      mainType: "dataZoom",
      subType: "inside"
    }, function(a) {
      var o = MS(a);
      b(o.infoList, function(s) {
        var u = s.model.uid, l = n.get(u) || n.set(u, DE(e, s.model)), f = l.dataZoomInfoMap || (l.dataZoomInfoMap = Q());
        f.set(a.uid, {
          dzReferCoordSysInfo: s,
          model: a,
          getRange: null
        });
      });
    }), n.each(function(a) {
      var o = a.controller, s, u = a.dataZoomInfoMap;
      if (u) {
        var l = u.keys()[0];
        l != null && (s = u.get(l));
      }
      if (!s) {
        OS(n, a);
        return;
      }
      var f = PE(u, a, e);
      o.enable(f.controlType, f.opt), Nu(a, "dispatchAction", s.model.get("throttle", !0), "fixRate");
    });
  });
}
var EE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "dataZoom.inside", e;
    }
    return t.prototype.render = function(e, i, n) {
      if (r.prototype.render.apply(this, arguments), e.noTarget()) {
        this._clear();
        return;
      }
      this.range = e.getPercentRange(), CE(n, e, {
        pan: q(_f.pan, this),
        zoom: q(_f.zoom, this),
        scrollMove: q(_f.scrollMove, this)
      });
    }, t.prototype.dispose = function() {
      this._clear(), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._clear = function() {
      AE(this.api, this.dataZoomModel), this.range = null;
    }, t.type = "dataZoom.inside", t;
  })(DS)
), _f = {
  zoom: function(r, t, e, i) {
    var n = this.range, a = n.slice(), o = r.axisModels[0];
    if (o) {
      var s = Sf[t](null, [i.originX, i.originY], o, e, r), u = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0], l = Math.max(1 / i.scale, 0);
      a[0] = (a[0] - u) * l + u, a[1] = (a[1] - u) * l + u;
      var f = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
      if (An(0, a, [0, 100], 0, f.minSpan, f.maxSpan), this.range = a, n[0] !== a[0] || n[1] !== a[1])
        return a;
    }
  },
  pan: Im(function(r, t, e, i, n, a) {
    var o = Sf[i]([a.oldX, a.oldY], [a.newX, a.newY], t, n, e);
    return o.signal * (r[1] - r[0]) * o.pixel / o.pixelLength;
  }),
  scrollMove: Im(function(r, t, e, i, n, a) {
    var o = Sf[i]([0, 0], [a.scrollDelta, a.scrollDelta], t, n, e);
    return o.signal * (r[1] - r[0]) * a.scrollDelta;
  })
};
function Im(r) {
  return function(t, e, i, n) {
    var a = this.range, o = a.slice(), s = t.axisModels[0];
    if (s) {
      var u = r(o, s, t, e, i, n);
      if (An(u, o, [0, 100], "all"), this.range = o, a[0] !== o[0] || a[1] !== o[1])
        return o;
    }
  };
}
var Sf = {
  grid: function(r, t, e, i, n) {
    var a = e.axis, o = {}, s = n.model.coordinateSystem.getRect();
    return r = r || [0, 0], a.dim === "x" ? (o.pixel = t[0] - r[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - r[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
  },
  polar: function(r, t, e, i, n) {
    var a = e.axis, o = {}, s = n.model.coordinateSystem, u = s.getRadiusAxis().getExtent(), l = s.getAngleAxis().getExtent();
    return r = r ? s.pointToCoord(r) : [0, 0], t = s.pointToCoord(t), e.mainType === "radiusAxis" ? (o.pixel = t[0] - r[0], o.pixelLength = u[1] - u[0], o.pixelStart = u[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - r[1], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? -1 : 1), o;
  },
  singleAxis: function(r, t, e, i, n) {
    var a = e.axis, o = n.model.coordinateSystem.getRect(), s = {};
    return r = r || [0, 0], a.orient === "horizontal" ? (s.pixel = t[0] - r[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = t[1] - r[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
  }
};
function OE(r) {
  IS(r), r.registerComponentModel(ME), r.registerComponentView(EE), RE(r);
}
var kE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.slider", t.layoutMode = "box", t.defaultOption = ho(du.defaultOption, {
      show: !0,
      // deault value can only be drived in view stage.
      right: "ph",
      top: "ph",
      width: "ph",
      height: "ph",
      left: null,
      bottom: null,
      borderColor: U.color.accent10,
      borderRadius: 0,
      backgroundColor: U.color.transparent,
      // dataBackgroundColor: '#ddd',
      dataBackground: {
        lineStyle: {
          color: U.color.accent30,
          width: 0.5
        },
        areaStyle: {
          color: U.color.accent20,
          opacity: 0.2
        }
      },
      selectedDataBackground: {
        lineStyle: {
          color: U.color.accent40,
          width: 0.5
        },
        areaStyle: {
          color: U.color.accent20,
          opacity: 0.3
        }
      },
      // Color of selected window.
      fillerColor: "rgba(135,175,274,0.2)",
      handleIcon: "path://M-9.35,34.56V42m0-40V9.5m-2,0h4a2,2,0,0,1,2,2v21a2,2,0,0,1-2,2h-4a2,2,0,0,1-2-2v-21A2,2,0,0,1-11.35,9.5Z",
      // Percent of the slider height
      handleSize: "100%",
      handleStyle: {
        color: U.color.neutral00,
        borderColor: U.color.accent20
      },
      moveHandleSize: 7,
      moveHandleIcon: "path://M-320.9-50L-320.9-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-348-41-339-50-320.9-50z M-212.3-50L-212.3-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-239.4-41-230.4-50-212.3-50z M-103.7-50L-103.7-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-130.9-41-121.8-50-103.7-50z",
      moveHandleStyle: {
        color: U.color.accent40,
        opacity: 0.5
      },
      showDetail: !0,
      showDataShadow: "auto",
      realtime: !0,
      zoomLock: !1,
      textStyle: {
        color: U.color.tertiary
      },
      brushSelect: !0,
      brushStyle: {
        color: U.color.accent30,
        opacity: 0.3
      },
      emphasis: {
        handleLabel: {
          show: !0
        },
        handleStyle: {
          borderColor: U.color.accent40
        },
        moveHandleStyle: {
          opacity: 0.8
        }
      },
      defaultLocationEdgeGap: 15
    }), t;
  })(du)
), ua = _t, BE = 1, xf = 30, NE = 7, la = "horizontal", Lm = "vertical", VE = 5, zE = ["line", "bar", "candlestick", "scatter"], FE = {
  easing: "cubicOut",
  duration: 100,
  delay: 0
}, HE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._displayables = {}, e;
    }
    return t.prototype.init = function(e, i) {
      this.api = i, this._onBrush = q(this._onBrush, this), this._onBrushEnd = q(this._onBrushEnd, this);
    }, t.prototype.render = function(e, i, n, a) {
      if (r.prototype.render.apply(this, arguments), Nu(this, "_dispatchZoomAction", e.get("throttle"), "fixRate"), this._orient = e.getOrient(), e.get("show") === !1) {
        this.group.removeAll();
        return;
      }
      if (e.noTarget()) {
        this._clear(), this.group.removeAll();
        return;
      }
      (!a || a.type !== "dataZoom" || a.from !== this.uid) && this._buildView(), this._updateView();
    }, t.prototype.dispose = function() {
      this._clear(), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._clear = function() {
      qs(this, "_dispatchZoomAction");
      var e = this.api.getZr();
      e.off("mousemove", this._onBrush), e.off("mouseup", this._onBrushEnd);
    }, t.prototype._buildView = function() {
      var e = this.group;
      e.removeAll(), this._brushing = !1, this._displayables.brushRect = null, this._resetLocation(), this._resetInterval();
      var i = this._displayables.sliderGroup = new kt();
      this._renderBackground(), this._renderHandle(), this._renderDataShadow(), e.add(i), this._positionGroup();
    }, t.prototype._resetLocation = function() {
      var e = this.dataZoomModel, i = this.api, n = e.get("brushSelect"), a = n ? NE : 0, o = Yv(e, i).refContainer, s = this._findCoordRect(), u = e.get("defaultLocationEdgeGap", !0) || 0, l = this._orient === la ? {
        // Why using 'right', because right should be used in vertical,
        // and it is better to be consistent for dealing with position param merge.
        right: o.width - s.x - s.width,
        top: o.height - xf - u - a,
        width: s.width,
        height: xf
      } : {
        right: u,
        top: s.y,
        width: xf,
        height: s.height
      }, f = vo(e.option);
      b(["right", "top", "width", "height"], function(v) {
        f[v] === "ph" && (f[v] = l[v]);
      });
      var h = Bn(f, o);
      this._location = {
        x: h.x,
        y: h.y
      }, this._size = [h.width, h.height], this._orient === Lm && this._size.reverse();
    }, t.prototype._positionGroup = function() {
      var e = this.group, i = this._location, n = this._orient, a = this.dataZoomModel.getFirstTargetAxisModel(), o = a && a.get("inverse"), s = this._displayables.sliderGroup, u = (this._dataShadowInfo || {}).otherAxisInverse;
      s.attr(n === la && !o ? {
        scaleY: u ? 1 : -1,
        scaleX: 1
      } : n === la && o ? {
        scaleY: u ? 1 : -1,
        scaleX: -1
      } : n === Lm && !o ? {
        scaleY: u ? -1 : 1,
        scaleX: 1,
        rotation: Math.PI / 2
      } : {
        scaleY: u ? -1 : 1,
        scaleX: -1,
        rotation: Math.PI / 2
      });
      var l = e.getBoundingRect([s]), f = isNaN(l.x) ? 0 : l.x, h = isNaN(l.y) ? 0 : l.y;
      e.x = i.x - f, e.y = i.y - h, e.markRedraw();
    }, t.prototype._getViewExtent = function() {
      return [0, this._size[0]];
    }, t.prototype._renderBackground = function() {
      var e = this.dataZoomModel, i = this._size, n = this._displayables.sliderGroup, a = e.get("brushSelect");
      n.add(new ua({
        silent: !0,
        shape: {
          x: 0,
          y: 0,
          width: i[0],
          height: i[1]
        },
        style: {
          fill: e.get("backgroundColor")
        },
        z2: -40
      }));
      var o = new ua({
        shape: {
          x: 0,
          y: 0,
          width: i[0],
          height: i[1]
        },
        style: {
          fill: "transparent"
        },
        z2: 0,
        onclick: q(this._onClickPanel, this)
      }), s = this.api.getZr();
      a ? (o.on("mousedown", this._onBrushStart, this), o.cursor = "crosshair", s.on("mousemove", this._onBrush), s.on("mouseup", this._onBrushEnd)) : (s.off("mousemove", this._onBrush), s.off("mouseup", this._onBrushEnd)), n.add(o);
    }, t.prototype._renderDataShadow = function() {
      var e = this._dataShadowInfo = this._prepareDataShadowInfo();
      if (this._displayables.dataShadowSegs = [], !e)
        return;
      var i = this._size, n = this._shadowSize || [], a = e.series, o = a.getRawData(), s = a.getShadowDim && a.getShadowDim(), u = s && o.getDimensionInfo(s) ? a.getShadowDim() : e.otherDim;
      if (u == null)
        return;
      var l = this._shadowPolygonPts, f = this._shadowPolylinePts;
      if (o !== this._shadowData || u !== this._shadowDim || i[0] !== n[0] || i[1] !== n[1]) {
        var h = o.getDataExtent(e.thisDim), v = o.getDataExtent(u), c = (v[1] - v[0]) * 0.3;
        v = [v[0] - c, v[1] + c];
        var d = [0, i[1]], p = [0, i[0]], g = [[i[0], 0], [0, 0]], m = [], y = p[1] / Math.max(1, o.count() - 1), _ = i[0] / (h[1] - h[0]), S = e.thisAxis.type === "time", x = -y, w = Math.round(o.count() / i[0]), T;
        o.each([e.thisDim, u], function(L, I, P) {
          if (w > 0 && P % w) {
            S || (x += y);
            return;
          }
          x = S ? (+L - h[0]) * _ : x + y;
          var R = I == null || isNaN(I) || I === "", E = R ? 0 : yt(I, v, d, !0);
          R && !T && P ? (g.push([g[g.length - 1][0], 0]), m.push([m[m.length - 1][0], 0])) : !R && T && (g.push([x, 0]), m.push([x, 0])), R || (g.push([x, E]), m.push([x, E])), T = R;
        }), l = this._shadowPolygonPts = g, f = this._shadowPolylinePts = m;
      }
      this._shadowData = o, this._shadowDim = u, this._shadowSize = [i[0], i[1]];
      var C = this.dataZoomModel;
      function A(L) {
        var I = C.getModel(L ? "selectedDataBackground" : "dataBackground"), P = new kt(), R = new fo({
          shape: {
            points: l
          },
          segmentIgnoreThreshold: 1,
          style: I.getModel("areaStyle").getAreaStyle(),
          silent: !0,
          z2: -20
        }), E = new Du({
          shape: {
            points: f
          },
          segmentIgnoreThreshold: 1,
          style: I.getModel("lineStyle").getLineStyle(),
          silent: !0,
          z2: -19
        });
        return P.add(R), P.add(E), P;
      }
      for (var D = 0; D < 3; D++) {
        var M = A(D === 1);
        this._displayables.sliderGroup.add(M), this._displayables.dataShadowSegs.push(M);
      }
    }, t.prototype._prepareDataShadowInfo = function() {
      var e = this.dataZoomModel, i = e.get("showDataShadow");
      if (i !== !1) {
        var n, a = this.ecModel;
        return e.eachTargetAxis(function(o, s) {
          var u = e.getAxisProxy(o, s).getTargetSeriesModels();
          b(u, function(l) {
            if (!n && !(i !== !0 && st(zE, l.get("type")) < 0)) {
              var f = a.getComponent(Rr(o), s).axis, h = GE(o), v, c = l.coordinateSystem;
              h != null && c.getOtherAxis && (v = c.getOtherAxis(f).inverse), h = l.getData().mapDimension(h);
              var d = l.getData().mapDimension(o);
              n = {
                thisAxis: f,
                series: l,
                thisDim: d,
                otherDim: h,
                otherAxisInverse: v
              };
            }
          }, this);
        }, this), n;
      }
    }, t.prototype._renderHandle = function() {
      var e = this.group, i = this._displayables, n = i.handles = [null, null], a = i.handleLabels = [null, null], o = this._displayables.sliderGroup, s = this._size, u = this.dataZoomModel, l = this.api, f = u.get("borderRadius") || 0, h = u.get("brushSelect"), v = i.filler = new ua({
        silent: h,
        style: {
          fill: u.get("fillerColor")
        },
        textConfig: {
          position: "inside"
        }
      });
      o.add(v), o.add(new ua({
        silent: !0,
        subPixelOptimize: !0,
        shape: {
          x: 0,
          y: 0,
          width: s[0],
          height: s[1],
          r: f
        },
        style: {
          // deprecated option
          stroke: u.get("dataBackgroundColor") || u.get("borderColor"),
          lineWidth: BE,
          fill: U.color.transparent
        }
      })), b([0, 1], function(_) {
        var S = u.get("handleIcon");
        !Qs[S] && S.indexOf("path://") < 0 && S.indexOf("image://") < 0 && (S = "path://" + S);
        var x = Ri(S, -1, 0, 2, 2, null, !0);
        x.attr({
          cursor: UE(this._orient),
          draggable: !0,
          drift: q(this._onDragMove, this, _),
          ondragend: q(this._onDragEnd, this),
          onmouseover: q(this._onOverDataInfoTriggerArea, this, !0),
          onmouseout: q(this._onOverDataInfoTriggerArea, this, !1),
          z2: 5
        });
        var w = x.getBoundingRect(), T = u.get("handleSize");
        this._handleHeight = Nt(T, this._size[1]), this._handleWidth = w.width / w.height * this._handleHeight, x.setStyle(u.getModel("handleStyle").getItemStyle()), x.style.strokeNoScale = !0, x.rectHover = !0, x.ensureState("emphasis").style = u.getModel(["emphasis", "handleStyle"]).getItemStyle(), T0(x);
        var C = u.get("handleColor");
        C != null && (x.style.fill = C), o.add(n[_] = x);
        var A = u.getModel("textStyle"), D = u.get("handleLabel") || {}, M = D.show || !1;
        e.add(a[_] = new Gt({
          silent: !0,
          invisible: !M,
          style: Ee(A, {
            x: 0,
            y: 0,
            text: "",
            verticalAlign: "middle",
            align: "center",
            fill: A.getTextColor(),
            font: A.getFont()
          }),
          z2: 10
        }));
      }, this);
      var c = v;
      if (h) {
        var d = Nt(u.get("moveHandleSize"), s[1]), p = i.moveHandle = new _t({
          style: u.getModel("moveHandleStyle").getItemStyle(),
          silent: !0,
          shape: {
            r: [0, 0, 2, 2],
            y: s[1] - 0.5,
            height: d
          }
        }), g = d * 0.8, m = i.moveHandleIcon = Ri(u.get("moveHandleIcon"), -g / 2, -g / 2, g, g, U.color.neutral00, !0);
        m.silent = !0, m.y = s[1] + d / 2 - 0.5, p.ensureState("emphasis").style = u.getModel(["emphasis", "moveHandleStyle"]).getItemStyle();
        var y = Math.min(s[1] / 2, Math.max(d, 10));
        c = i.moveZone = new _t({
          invisible: !0,
          shape: {
            y: s[1] - y,
            height: d + y
          }
        }), c.on("mouseover", function() {
          l.enterEmphasis(p);
        }).on("mouseout", function() {
          l.leaveEmphasis(p);
        }), o.add(p), o.add(m), o.add(c);
      }
      c.attr({
        draggable: !0,
        cursor: "grab",
        drift: q(this._onActualMoveZoneDrift, this),
        ondragstart: q(this._onActualMoveZoneDragStart, this),
        ondragend: q(this._onActualMoveZoneDragEnd, this),
        onmouseover: q(this._onOverDataInfoTriggerArea, this, !0),
        onmouseout: q(this._onOverDataInfoTriggerArea, this, !1)
      });
    }, t.prototype._resetInterval = function() {
      var e = this._range = this.dataZoomModel.getPercentRange(), i = this._getViewExtent();
      this._handleEnds = [yt(e[0], [0, 100], i, !0), yt(e[1], [0, 100], i, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      var n = this.dataZoomModel, a = this._handleEnds, o = this._getViewExtent(), s = n.findRepresentativeAxisProxy().getMinMaxSpan(), u = [0, 100];
      An(i, a, o, n.get("zoomLock") ? "all" : e, s.minSpan != null ? yt(s.minSpan, u, o, !0) : null, s.maxSpan != null ? yt(s.maxSpan, u, o, !0) : null);
      var l = this._range, f = this._range = Pe([yt(a[0], o, u, !0), yt(a[1], o, u, !0)]);
      return !l || l[0] !== f[0] || l[1] !== f[1];
    }, t.prototype._updateView = function(e) {
      var i = this._displayables, n = this._handleEnds, a = Pe(n.slice()), o = this._size;
      b([0, 1], function(c) {
        var d = i.handles[c], p = this._handleHeight;
        d.attr({
          scaleX: p / 2,
          scaleY: p / 2,
          // This is a trick, by adding an extra tiny offset to let the default handle's end point align to the drag window.
          // NOTE: It may affect some custom shapes a bit. But we prefer to have better result by default.
          x: n[c] + (c ? -1 : 1),
          y: o[1] / 2 - p / 2
        });
      }, this), i.filler.setShape({
        x: a[0],
        y: 0,
        width: a[1] - a[0],
        height: o[1]
      });
      var s = {
        x: a[0],
        width: a[1] - a[0]
      };
      i.moveHandle && (i.moveHandle.setShape(s), i.moveZone.setShape(s), i.moveZone.getBoundingRect(), i.moveHandleIcon && i.moveHandleIcon.attr("x", s.x + s.width / 2));
      for (var u = i.dataShadowSegs, l = [0, a[0], a[1], o[0]], f = 0; f < u.length; f++) {
        var h = u[f], v = h.getClipPath();
        v || (v = new _t(), h.setClipPath(v)), v.setShape({
          x: l[f],
          y: 0,
          width: l[f + 1] - l[f],
          height: o[1]
        });
      }
      this._updateDataInfo(e);
    }, t.prototype._updateDataInfo = function(e) {
      var i = this.dataZoomModel, n = this._displayables, a = n.handleLabels, o = this._orient, s = ["", ""];
      if (i.get("showDetail")) {
        var u = i.findRepresentativeAxisProxy(), l = u.getAxisModel().axis.scale;
        if (u) {
          var f = this._range, h;
          if (e) {
            var v = {
              start: f[0],
              end: f[1]
            }, c = AS(i, u);
            if (c) {
              var d = c.calculateDataWindow(v).percentInverted;
              v = {
                start: d[0],
                end: d[1]
              };
            }
            h = u.calculateDataWindow(v);
          } else
            h = u.getWindow();
          s = [Pm(i, 0, h, l), Pm(i, 1, h, l)];
        }
      }
      var p = Pe(this._handleEnds.slice());
      g.call(this, 0), g.call(this, 1);
      function g(m) {
        var y = Ma(n.handles[m].parent, this.group), _ = Dv(m === 0 ? "right" : "left", y), S = this._handleWidth / 2 + VE, x = Nr([p[m] + (m === 0 ? -S : S), this._size[1] / 2], y);
        a[m].setStyle({
          x: x[0],
          y: x[1],
          verticalAlign: o === la ? "middle" : _,
          align: o === la ? _ : "center",
          text: s[m]
        });
      }
    }, t.prototype._onOverDataInfoTriggerArea = function(e) {
      this._isOverDataInfoTriggerArea = e, this._showDataInfo(e);
    }, t.prototype._showDataInfo = function(e) {
      var i = this.dataZoomModel.get("handleLabel") || {}, n = i.show || !1, a = this.dataZoomModel.getModel(["emphasis", "handleLabel"]), o = a.get("show") || !1, s = e || this._dragging ? o : n, u = this._displayables, l = u.handleLabels;
      l[0].attr("invisible", !s), l[1].attr("invisible", !s), u.moveHandle && this.api[s ? "enterEmphasis" : "leaveEmphasis"](u.moveHandle, 1);
    }, t.prototype._onActualMoveZoneDrift = function(e, i, n) {
      this.api.getZr().setCursorStyle("grabbing"), this._onDragMove("all", e, i, n);
    }, t.prototype._onActualMoveZoneDragStart = function(e) {
      e.target.attr("cursor", "grabbing"), this._showDataInfo(!0);
    }, t.prototype._onActualMoveZoneDragEnd = function(e) {
      e.target.attr("cursor", "grab"), this._onDragEnd();
    }, t.prototype._onDragMove = function(e, i, n, a) {
      this._dragging = !0, gr(a.event);
      var o = this._displayables.sliderGroup.getLocalTransform(), s = Nr([i, n], o, !0), u = this._updateInterval(e, s[0]), l = this.dataZoomModel.get("realtime");
      this._updateView(!l), u && l && this._dispatchZoomAction(!0);
    }, t.prototype._onDragEnd = function() {
      this._dragging = !1, this._isOverDataInfoTriggerArea || this._showDataInfo(!1);
      var e = this.dataZoomModel.get("realtime");
      !e && this._dispatchZoomAction(!1);
    }, t.prototype._onClickPanel = function(e) {
      var i = this._size, n = this._displayables.sliderGroup.transformCoordToLocal(e.offsetX, e.offsetY);
      if (!(n[0] < 0 || n[0] > i[0] || n[1] < 0 || n[1] > i[1])) {
        var a = this._handleEnds, o = (a[0] + a[1]) / 2, s = this._updateInterval("all", n[0] - o);
        this._updateView(), s && this._dispatchZoomAction(!1);
      }
    }, t.prototype._onBrushStart = function(e) {
      var i = e.offsetX, n = e.offsetY;
      this._brushStart = new gt(i, n), this._brushing = !0, this._brushStartTime = +/* @__PURE__ */ new Date();
    }, t.prototype._onBrushEnd = function(e) {
      if (this._brushing) {
        var i = this._displayables.brushRect;
        if (this._brushing = !1, !!i) {
          i.attr("ignore", !0);
          var n = i.shape, a = +/* @__PURE__ */ new Date();
          if (!(a - this._brushStartTime < 200 && Math.abs(n.width) < 5)) {
            var o = this._getViewExtent(), s = [0, 100], u = this._handleEnds = [n.x, n.x + n.width], l = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
            An(0, u, o, 0, l.minSpan != null ? yt(l.minSpan, s, o, !0) : null, l.maxSpan != null ? yt(l.maxSpan, s, o, !0) : null), this._range = Pe([yt(u[0], o, s, !0), yt(u[1], o, s, !0)]), this._updateView(), this._dispatchZoomAction(!1);
          }
        }
      }
    }, t.prototype._onBrush = function(e) {
      this._brushing && (gr(e.event), this._updateBrushRect(e.offsetX, e.offsetY));
    }, t.prototype._updateBrushRect = function(e, i) {
      var n = this._displayables, a = this.dataZoomModel, o = n.brushRect;
      o || (o = n.brushRect = new ua({
        silent: !0,
        style: a.getModel("brushStyle").getItemStyle()
      }), n.sliderGroup.add(o)), o.attr("ignore", !1);
      var s = this._brushStart, u = this._displayables.sliderGroup, l = u.transformCoordToLocal(e, i), f = u.transformCoordToLocal(s.x, s.y), h = this._size;
      l[0] = Math.max(Math.min(h[0], l[0]), 0), o.setShape({
        x: f[0],
        y: 0,
        width: l[0] - f[0],
        height: h[1]
      });
    }, t.prototype._dispatchZoomAction = function(e) {
      var i = this._range;
      this.api.dispatchAction({
        type: "dataZoom",
        from: this.uid,
        dataZoomId: this.dataZoomModel.id,
        animation: e ? FE : null,
        start: i[0],
        end: i[1]
      });
    }, t.prototype._findCoordRect = function() {
      var e, i = MS(this.dataZoomModel).infoList;
      if (!e && i.length) {
        var n = i[0].model.coordinateSystem;
        e = n.getRect && n.getRect();
      }
      if (!e) {
        var a = this.api.getWidth(), o = this.api.getHeight();
        e = {
          x: a * 0.2,
          y: o * 0.2,
          width: a * 0.6,
          height: o * 0.6
        };
      }
      return e;
    }, t.type = "dataZoom.slider", t;
  })(DS)
);
function Pm(r, t, e, i) {
  var n = r.get("labelFormatter"), a = r.get("labelPrecision");
  (a == null || a === "auto") && (a = e.valuePrecision);
  var o = e.value[t], s = o == null || isNaN(o) ? "" : fe(i) || co(i) ? i.getLabel({
    value: Math.round(o)
  }) : isFinite(a) ? ft(o, a, !0) : o + "";
  return et(n) ? n(o, s) : F(n) ? n.replace("{value}", s) : s;
}
function GE(r) {
  var t = {
    x: "y",
    y: "x",
    radius: "angle",
    angle: "radius"
  };
  return t[r];
}
function UE(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
function WE(r) {
  r.registerComponentModel(kE), r.registerComponentView(HE), IS(r);
}
function YE(r) {
  Sr(OE), Sr(WE);
}
var kS = {
  /**
   * @public
   */
  get: function(r, t, e) {
    var i = J((XE[r] || {})[t]);
    return e && N(i) ? i[i.length - 1] : i;
  }
}, XE = {
  color: {
    active: ["#006edd", "#e0ffff"],
    inactive: [U.color.transparent]
  },
  colorHue: {
    active: [0, 360],
    inactive: [0, 0]
  },
  colorSaturation: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  colorLightness: {
    active: [0.9, 0.5],
    inactive: [0, 0]
  },
  colorAlpha: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  opacity: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  symbol: {
    active: ["circle", "roundRect", "diamond"],
    inactive: ["none"]
  },
  symbolSize: {
    active: [10, 50],
    inactive: [0, 0]
  }
}, Rm = Ut.mapVisual, ZE = Ut.eachVisual, $E = N, wf = b, qE = Pe, KE = yt, pu = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.stateList = ["inRange", "outOfRange"], e.replacableOptionKeys = ["inRange", "outOfRange", "target", "controller", "color"], e.layoutMode = {
        type: "box",
        ignoreSize: !0
      }, e.dataBound = [-1 / 0, 1 / 0], e.targetVisuals = {}, e.controllerVisuals = {}, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n);
    }, t.prototype.optionUpdated = function(e, i) {
      var n = this.option;
      !i && bE(n, e, this.replacableOptionKeys), this.textStyleModel = this.getModel("textStyle"), this.resetItemSize(), this.completeVisualOption();
    }, t.prototype.resetVisual = function(e) {
      var i = this.stateList;
      e = q(e, this), this.controllerVisuals = Dm(this.option.controller, i, e), this.targetVisuals = Dm(this.option.target, i, e);
    }, t.prototype.getItemSymbol = function() {
      return null;
    }, t.prototype.getTargetSeriesIndices = function() {
      var e = this, i = this.option.seriesTargets;
      if (i) {
        var n = [];
        return wf(i, function(u) {
          if (u.seriesIndex != null)
            n.push(u.seriesIndex);
          else if (u.seriesId != null) {
            var l;
            e.ecModel.eachSeries(function(f) {
              f.id === u.seriesId && (l = f);
            }), l && n.push(l.componentIndex);
          }
        }), n;
      }
      var a = this.option.seriesId, o = this.option.seriesIndex;
      o == null && a == null && (o = "all");
      var s = En(this.ecModel, "series", {
        index: o,
        id: a
      }, {
        useDefault: !1,
        enableAll: !0,
        enableNone: !1
      }).models;
      return Y(s, function(u) {
        return u.componentIndex;
      });
    }, t.prototype.eachTargetSeries = function(e, i) {
      b(this.getTargetSeriesIndices(), function(n) {
        var a = this.ecModel.getSeriesByIndex(n);
        a && e.call(i, a);
      }, this);
    }, t.prototype.isTargetSeries = function(e) {
      var i = !1;
      return this.eachTargetSeries(function(n) {
        n === e && (i = !0);
      }), i;
    }, t.prototype.formatValueText = function(e, i, n) {
      var a = this.option, o = a.precision, s = this.dataBound, u = a.formatter, l;
      n = n || ["<", ">"], N(e) && (e = e.slice(), l = !0);
      var f = i ? e : l ? [h(e[0]), h(e[1])] : h(e);
      if (F(u))
        return u.replace("{value}", l ? f[0] : f).replace("{value2}", l ? f[1] : f);
      if (et(u))
        return l ? u(e[0], e[1]) : u(e);
      if (l)
        return e[0] === s[0] ? n[0] + " " + f[1] : e[1] === s[1] ? n[1] + " " + f[0] : f[0] + " - " + f[1];
      return f;
      function h(v) {
        return v === s[0] ? "min" : v === s[1] ? "max" : (+v).toFixed(Math.min(o, 20));
      }
    }, t.prototype.resetExtent = function() {
      var e = this.option, i = qE([e.min, e.max]);
      this._dataExtent = i;
    }, t.prototype.getDimension = function(e) {
      var i = this, n = this.option.seriesTargets;
      if (n) {
        var a = ly(n, function(o) {
          return o.seriesIndex != null && o.seriesIndex === e || o.seriesId != null && o.seriesId === i.ecModel.getSeriesByIndex(e).id;
        });
        if (a)
          return a.dimension;
      }
      return this.option.dimension;
    }, t.prototype.getDataDimensionIndex = function(e) {
      var i = e.hostModel.seriesIndex, n = this.getDimension(i);
      if (n != null)
        return e.getDimensionIndex(n);
      for (var a = e.dimensions, o = a.length - 1; o >= 0; o--) {
        var s = a[o], u = e.getDimensionInfo(s);
        if (!u.isCalculationCoord)
          return u.storeDimIndex;
      }
    }, t.prototype.getExtent = function() {
      return this._dataExtent.slice();
    }, t.prototype.completeVisualOption = function() {
      var e = this.ecModel, i = this.option, n = {
        inRange: i.inRange,
        outOfRange: i.outOfRange
      }, a = i.target || (i.target = {}), o = i.controller || (i.controller = {});
      vt(a, n), vt(o, n);
      var s = this.isCategory();
      u.call(this, a), u.call(this, o), l.call(this, a, "inRange", "outOfRange"), f.call(this, o);
      function u(h) {
        $E(i.color) && !h.inRange && (h.inRange = {
          color: i.color.slice().reverse()
        }), h.inRange = h.inRange || {
          color: e.get("gradientColor")
        };
      }
      function l(h, v, c) {
        var d = h[v], p = h[c];
        d && !p && (p = h[c] = {}, wf(d, function(g, m) {
          if (Ut.isValidType(m)) {
            var y = kS.get(m, "inactive", s);
            y != null && (p[m] = y, m === "color" && !p.hasOwnProperty("opacity") && !p.hasOwnProperty("colorAlpha") && (p.opacity = [0, 0]));
          }
        }));
      }
      function f(h) {
        var v = (h.inRange || {}).symbol || (h.outOfRange || {}).symbol, c = (h.inRange || {}).symbolSize || (h.outOfRange || {}).symbolSize, d = this.get("inactiveColor"), p = this.getItemSymbol(), g = p || "roundRect";
        wf(this.stateList, function(m) {
          var y = this.itemSize, _ = h[m];
          _ || (_ = h[m] = {
            color: s ? d : [d]
          }), _.symbol == null && (_.symbol = v && J(v) || (s ? g : [g])), _.symbolSize == null && (_.symbolSize = c && J(c) || (s ? y[0] : [y[0], y[0]])), _.symbol = Rm(_.symbol, function(w) {
            return w === "none" ? g : w;
          });
          var S = _.symbolSize;
          if (S != null) {
            var x = -1 / 0;
            ZE(S, function(w) {
              w > x && (x = w);
            }), _.symbolSize = Rm(S, function(w) {
              return KE(w, [0, x], [0, y[0]], !0);
            });
          }
        }, this);
      }
    }, t.prototype.resetItemSize = function() {
      this.itemSize = [parseFloat(this.get("itemWidth")), parseFloat(this.get("itemHeight"))];
    }, t.prototype.isCategory = function() {
      return !!this.option.categories;
    }, t.prototype.setSelected = function(e) {
    }, t.prototype.getSelected = function() {
      return null;
    }, t.prototype.getValueState = function(e) {
      return null;
    }, t.prototype.getVisualMeta = function(e) {
      return null;
    }, t.type = "visualMap", t.dependencies = ["series"], t.defaultOption = {
      show: !0,
      // zlevel: 0,
      z: 4,
      // seriesIndex: 'all',
      min: 0,
      max: 200,
      left: 0,
      right: null,
      top: null,
      bottom: 0,
      itemWidth: null,
      itemHeight: null,
      inverse: !1,
      orient: "vertical",
      backgroundColor: U.color.transparent,
      borderColor: U.color.borderTint,
      contentColor: U.color.theme[0],
      inactiveColor: U.color.disabled,
      borderWidth: 0,
      padding: U.size.m,
      // 接受数组分别设定上右下左边距，同css
      textGap: 10,
      precision: 0,
      textStyle: {
        color: U.color.secondary
        // 值域文字颜色
      }
    }, t;
  })(dt)
), Em = [20, 140], QE = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.optionUpdated = function(e, i) {
      r.prototype.optionUpdated.apply(this, arguments), this.resetExtent(), this.resetVisual(function(n) {
        n.mappingMethod = "linear", n.dataExtent = this.getExtent();
      }), this._resetRange();
    }, t.prototype.resetItemSize = function() {
      r.prototype.resetItemSize.apply(this, arguments);
      var e = this.itemSize;
      (e[0] == null || isNaN(e[0])) && (e[0] = Em[0]), (e[1] == null || isNaN(e[1])) && (e[1] = Em[1]);
    }, t.prototype._resetRange = function() {
      var e = this.getExtent(), i = this.option.range;
      !i || i.auto ? (e.auto = 1, this.option.range = e) : N(i) && (i[0] > i[1] && i.reverse(), i[0] = Math.max(i[0], e[0]), i[1] = Math.min(i[1], e[1]));
    }, t.prototype.completeVisualOption = function() {
      r.prototype.completeVisualOption.apply(this, arguments), b(this.stateList, function(e) {
        var i = this.option.controller[e].symbolSize;
        i && i[0] !== i[1] && (i[0] = i[1] / 3);
      }, this);
    }, t.prototype.setSelected = function(e) {
      this.option.range = e.slice(), this._resetRange();
    }, t.prototype.getSelected = function() {
      var e = this.getExtent(), i = Pe((this.get("range") || []).slice());
      return i[0] > e[1] && (i[0] = e[1]), i[1] > e[1] && (i[1] = e[1]), i[0] < e[0] && (i[0] = e[0]), i[1] < e[0] && (i[1] = e[0]), i;
    }, t.prototype.getValueState = function(e) {
      var i = this.option.range, n = this.getExtent(), a = W(this.option.unboundedRange, !0);
      return (a && i[0] <= n[0] || i[0] <= e) && (a && i[1] >= n[1] || e <= i[1]) ? "inRange" : "outOfRange";
    }, t.prototype.findTargetDataIndices = function(e) {
      var i = [];
      return this.eachTargetSeries(function(n) {
        var a = [], o = n.getData();
        o.each(this.getDataDimensionIndex(o), function(s, u) {
          e[0] <= s && s <= e[1] && a.push(u);
        }, this), i.push({
          seriesId: n.id,
          dataIndex: a
        });
      }, this), i;
    }, t.prototype.getVisualMeta = function(e) {
      var i = Om(this, "outOfRange", this.getExtent()), n = Om(this, "inRange", this.option.range.slice()), a = [];
      function o(c, d) {
        a.push({
          value: c,
          color: e(c, d)
        });
      }
      for (var s = 0, u = 0, l = n.length, f = i.length; u < f && (!n.length || i[u] <= n[0]); u++)
        i[u] < n[s] && o(i[u], "outOfRange");
      for (var h = 1; s < l; s++, h = 0)
        h && a.length && o(n[s], "outOfRange"), o(n[s], "inRange");
      for (var h = 1; u < f; u++)
        (!n.length || n[n.length - 1] < i[u]) && (h && (a.length && o(a[a.length - 1].value, "outOfRange"), h = 0), o(i[u], "outOfRange"));
      var v = a.length;
      return {
        stops: a,
        outerColors: [v ? a[0].color : "transparent", v ? a[v - 1].color : "transparent"]
      };
    }, t.type = "visualMap.continuous", t.defaultOption = ho(pu.defaultOption, {
      align: "auto",
      calculable: !1,
      hoverLink: !0,
      realtime: !0,
      handleIcon: "path://M-11.39,9.77h0a3.5,3.5,0,0,1-3.5,3.5h-22a3.5,3.5,0,0,1-3.5-3.5h0a3.5,3.5,0,0,1,3.5-3.5h22A3.5,3.5,0,0,1-11.39,9.77Z",
      handleSize: "120%",
      handleStyle: {
        borderColor: U.color.neutral00,
        borderWidth: 1
      },
      indicatorIcon: "circle",
      indicatorSize: "50%",
      indicatorStyle: {
        borderColor: U.color.neutral00,
        borderWidth: 2,
        shadowBlur: 2,
        shadowOffsetX: 1,
        shadowOffsetY: 1,
        shadowColor: U.color.shadow
      }
      // emphasis: {
      //     handleStyle: {
      //         shadowBlur: 3,
      //         shadowOffsetX: 1,
      //         shadowOffsetY: 1,
      //         shadowColor: tokens.color.shadow
      //     }
      // }
    }), t;
  })(pu)
);
function Om(r, t, e) {
  if (e[0] === e[1])
    return e.slice();
  for (var i = 200, n = (e[1] - e[0]) / i, a = e[0], o = [], s = 0; s <= i && a < e[1]; s++)
    o.push(a), a += n;
  return o.push(e[1]), o;
}
var BS = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.autoPositionValues = {
        left: 1,
        right: 1,
        top: 1,
        bottom: 1
      }, e;
    }
    return t.prototype.init = function(e, i) {
      this.ecModel = e, this.api = i;
    }, t.prototype.render = function(e, i, n, a) {
      if (this.visualMapModel = e, e.get("show") === !1) {
        this.group.removeAll();
        return;
      }
      this.doRender(e, i, n, a);
    }, t.prototype.renderBackground = function(e) {
      var i = this.visualMapModel, n = Ou(i.get("padding") || 0), a = e.getBoundingRect();
      e.add(new _t({
        z2: -1,
        silent: !0,
        shape: {
          x: a.x - n[3],
          y: a.y - n[0],
          width: a.width + n[3] + n[1],
          height: a.height + n[0] + n[2]
        },
        style: {
          fill: i.get("backgroundColor"),
          stroke: i.get("borderColor"),
          lineWidth: i.get("borderWidth")
        }
      }));
    }, t.prototype.getControllerVisual = function(e, i, n) {
      n = n || {};
      var a = n.forceState, o = this.visualMapModel, s = {};
      if (i === "color") {
        var u = o.get("contentColor");
        s.color = u;
      }
      function l(c) {
        return s[c];
      }
      function f(c, d) {
        s[c] = d;
      }
      var h = o.controllerVisuals[a || o.getValueState(e)], v = Ut.prepareVisualTypes(h);
      return b(v, function(c) {
        var d = h[c];
        n.convertOpacityToAlpha && c === "opacity" && (c = "colorAlpha", d = h.__alphaForOpacity), Ut.dependsOn(c, i) && d && d.applyVisual(e, l, f);
      }), s[i];
    }, t.prototype.positionGroup = function(e) {
      var i = this.visualMapModel, n = this.api, a = Yv(i, n).refContainer;
      PC(e, i.getBoxLayoutParams(), a);
    }, t.prototype.doRender = function(e, i, n, a) {
    }, t.type = "visualMap", t;
  })(Oe)
), km = [["left", "right", "width"], ["top", "bottom", "height"]];
function NS(r, t, e) {
  var i = r.option, n = i.align;
  if (n != null && n !== "auto")
    return n;
  for (var a = {
    width: t.getWidth(),
    height: t.getHeight()
  }, o = i.orient === "horizontal" ? 1 : 0, s = km[o], u = [0, null, 10], l = {}, f = 0; f < 3; f++)
    l[km[1 - o][f]] = u[f], l[s[f]] = f === 2 ? e[0] : i[s[f]];
  var h = [["x", "width", 3], ["y", "height", 0]][o], v = Bn(l, a, i.padding);
  return s[(v.margin[h[2]] || 0) + v[h[0]] + v[h[1]] * 0.5 < a[h[1]] * 0.5 ? 0 : 1];
}
function Is(r, t) {
  return b(r || [], function(e) {
    e.dataIndex != null && (e.dataIndexInside = e.dataIndex, e.dataIndex = null), e.highlightKey = "visualMap" + (t ? t.componentIndex : "");
  }), r;
}
var Ye = yt, JE = b, Bm = Math.min, bf = Math.max, jE = 12, tO = 6, eO = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._shapes = {}, e._dataInterval = [], e._handleEnds = [], e._hoverLinkDataIndices = [], e;
    }
    return t.prototype.init = function(e, i) {
      r.prototype.init.call(this, e, i), this._hoverLinkFromSeriesMouseOver = q(this._hoverLinkFromSeriesMouseOver, this), this._hideIndicator = q(this._hideIndicator, this);
    }, t.prototype.doRender = function(e, i, n, a) {
      (!a || a.type !== "selectDataRange" || a.from !== this.uid) && this._buildView();
    }, t.prototype._buildView = function() {
      this.group.removeAll();
      var e = this.visualMapModel, i = this.group;
      this._orient = e.get("orient"), this._useHandle = e.get("calculable"), this._resetInterval(), this._renderBar(i);
      var n = e.get("text");
      this._renderEndsText(i, n, 0), this._renderEndsText(i, n, 1), this._updateView(!0), this.renderBackground(i), this._updateView(), this._enableHoverLinkToSeries(), this._enableHoverLinkFromSeries(), this.positionGroup(i);
    }, t.prototype._renderEndsText = function(e, i, n) {
      if (i) {
        var a = i[1 - n];
        a = a != null ? a + "" : "";
        var o = this.visualMapModel, s = o.get("textGap"), u = o.itemSize, l = this._shapes.mainGroup, f = this._applyTransform([u[0] / 2, n === 0 ? -s : u[1] + s], l), h = this._applyTransform(n === 0 ? "bottom" : "top", l), v = this._orient, c = this.visualMapModel.textStyleModel;
        this.group.add(new Gt({
          style: Ee(c, {
            x: f[0],
            y: f[1],
            verticalAlign: c.get("verticalAlign") || (v === "horizontal" ? "middle" : h),
            align: c.get("align") || (v === "horizontal" ? h : "center"),
            text: a
          })
        }));
      }
    }, t.prototype._renderBar = function(e) {
      var i = this.visualMapModel, n = this._shapes, a = i.itemSize, o = this._orient, s = this._useHandle, u = NS(i, this.api, a), l = n.mainGroup = this._createBarGroup(u), f = new kt();
      l.add(f), f.add(n.outOfRange = Nm()), f.add(n.inRange = Nm(null, s ? zm(this._orient) : null, q(this._dragHandle, this, "all", !1), q(this._dragHandle, this, "all", !0))), f.setClipPath(new _t({
        shape: {
          x: 0,
          y: 0,
          width: a[0],
          height: a[1],
          r: 3
        }
      }));
      var h = i.textStyleModel.getTextRect("国"), v = bf(h.width, h.height);
      s && (n.handleThumbs = [], n.handleLabels = [], n.handleLabelPoints = [], this._createHandle(i, l, 0, a, v, o), this._createHandle(i, l, 1, a, v, o)), this._createIndicator(i, l, a, v, o), e.add(l);
    }, t.prototype._createHandle = function(e, i, n, a, o, s) {
      var u = q(this._dragHandle, this, n, !1), l = q(this._dragHandle, this, n, !0), f = mr(e.get("handleSize"), a[0]), h = Ri(e.get("handleIcon"), -f / 2, -f / 2, f, f, null, !0), v = zm(this._orient);
      h.attr({
        cursor: v,
        draggable: !0,
        drift: u,
        ondragend: l,
        onmousemove: function(m) {
          gr(m.event);
        }
      }), h.x = a[0] / 2, h.useStyle(e.getModel("handleStyle").getItemStyle()), h.setStyle({
        strokeNoScale: !0,
        strokeFirst: !0
      }), h.style.lineWidth *= 2, h.ensureState("emphasis").style = e.getModel(["emphasis", "handleStyle"]).getItemStyle(), xv(h, !0), i.add(h);
      var c = this.visualMapModel.textStyleModel, d = new Gt({
        cursor: v,
        draggable: !0,
        drift: u,
        onmousemove: function(m) {
          gr(m.event);
        },
        ondragend: l,
        style: Ee(c, {
          x: 0,
          y: 0,
          text: ""
        })
      });
      d.ensureState("blur").style = {
        opacity: 0.1
      }, d.stateTransition = {
        duration: 200
      }, this.group.add(d);
      var p = [f, 0], g = this._shapes;
      g.handleThumbs[n] = h, g.handleLabelPoints[n] = p, g.handleLabels[n] = d;
    }, t.prototype._createIndicator = function(e, i, n, a, o) {
      var s = mr(e.get("indicatorSize"), n[0]), u = Ri(e.get("indicatorIcon"), -s / 2, -s / 2, s, s, null, !0);
      u.attr({
        cursor: "move",
        invisible: !0,
        silent: !0,
        x: n[0] / 2
      });
      var l = e.getModel("indicatorStyle").getItemStyle();
      if (u instanceof Be) {
        var f = u.style;
        u.useStyle(O({
          // TODO other properties like x, y ?
          image: f.image,
          x: f.x,
          y: f.y,
          width: f.width,
          height: f.height
        }, l));
      } else
        u.useStyle(l);
      i.add(u);
      var h = this.visualMapModel.textStyleModel, v = new Gt({
        silent: !0,
        invisible: !0,
        style: Ee(h, {
          x: 0,
          y: 0,
          text: ""
        })
      });
      this.group.add(v);
      var c = [(o === "horizontal" ? a / 2 : tO) + n[0] / 2, 0], d = this._shapes;
      d.indicator = u, d.indicatorLabel = v, d.indicatorLabelPoint = c, this._firstShowIndicator = !0;
    }, t.prototype._dragHandle = function(e, i, n, a) {
      if (this._useHandle) {
        if (this._dragging = !i, !i) {
          var o = this._applyTransform([n, a], this._shapes.mainGroup, !0);
          this._updateInterval(e, o[1]), this._hideIndicator(), this._updateView();
        }
        i === !this.visualMapModel.get("realtime") && this.api.dispatchAction({
          type: "selectDataRange",
          from: this.uid,
          visualMapId: this.visualMapModel.id,
          selected: this._dataInterval.slice()
        }), i ? !this._hovering && this._clearHoverLinkToSeries() : Vm(this.visualMapModel) && this._doHoverLinkToSeries(this._handleEnds[e], !1);
      }
    }, t.prototype._resetInterval = function() {
      var e = this.visualMapModel, i = this._dataInterval = e.getSelected(), n = e.getExtent(), a = [0, e.itemSize[1]];
      this._handleEnds = [Ye(i[0], n, a, !0), Ye(i[1], n, a, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      i = i || 0;
      var n = this.visualMapModel, a = this._handleEnds, o = [0, n.itemSize[1]];
      An(
        i,
        a,
        o,
        e,
        // cross is forbidden
        0
      );
      var s = n.getExtent();
      this._dataInterval = [Ye(a[0], o, s, !0), Ye(a[1], o, s, !0)];
    }, t.prototype._updateView = function(e) {
      var i = this.visualMapModel, n = i.getExtent(), a = this._shapes, o = [0, i.itemSize[1]], s = e ? o : this._handleEnds, u = this._createBarVisual(this._dataInterval, n, s, "inRange"), l = this._createBarVisual(n, n, o, "outOfRange");
      a.inRange.setStyle({
        fill: u.barColor
        // opacity: visualInRange.opacity
      }).setShape("points", u.barPoints), a.outOfRange.setStyle({
        fill: l.barColor
        // opacity: visualOutOfRange.opacity
      }).setShape("points", l.barPoints), this._updateHandle(s, u);
    }, t.prototype._createBarVisual = function(e, i, n, a) {
      var o = {
        forceState: a,
        convertOpacityToAlpha: !0
      }, s = this._makeColorGradient(e, o), u = [this.getControllerVisual(e[0], "symbolSize", o), this.getControllerVisual(e[1], "symbolSize", o)], l = this._createBarPoints(n, u);
      return {
        barColor: new E0(0, 0, 0, 1, s),
        barPoints: l,
        handlesColor: [s[0].color, s[s.length - 1].color]
      };
    }, t.prototype._makeColorGradient = function(e, i) {
      var n = 100, a = [], o = (e[1] - e[0]) / n;
      a.push({
        color: this.getControllerVisual(e[0], "color", i),
        offset: 0
      });
      for (var s = 1; s < n; s++) {
        var u = e[0] + o * s;
        if (u > e[1])
          break;
        a.push({
          color: this.getControllerVisual(u, "color", i),
          offset: s / n
        });
      }
      return a.push({
        color: this.getControllerVisual(e[1], "color", i),
        offset: 1
      }), a;
    }, t.prototype._createBarPoints = function(e, i) {
      var n = this.visualMapModel.itemSize;
      return [[n[0] - i[0], e[0]], [n[0], e[0]], [n[0], e[1]], [n[0] - i[1], e[1]]];
    }, t.prototype._createBarGroup = function(e) {
      var i = this._orient, n = this.visualMapModel.get("inverse");
      return new kt(i === "horizontal" && !n ? {
        scaleX: e === "bottom" ? 1 : -1,
        rotation: Math.PI / 2
      } : i === "horizontal" && n ? {
        scaleX: e === "bottom" ? -1 : 1,
        rotation: -Math.PI / 2
      } : i === "vertical" && !n ? {
        scaleX: e === "left" ? 1 : -1,
        scaleY: -1
      } : {
        scaleX: e === "left" ? 1 : -1
      });
    }, t.prototype._updateHandle = function(e, i) {
      if (this._useHandle) {
        var n = this._shapes, a = this.visualMapModel, o = n.handleThumbs, s = n.handleLabels, u = a.itemSize, l = a.getExtent(), f = this._applyTransform("left", n.mainGroup);
        JE([0, 1], function(h) {
          var v = o[h];
          v.setStyle("fill", i.handlesColor[h]), v.y = e[h];
          var c = Ye(e[h], [0, u[1]], l, !0), d = this.getControllerVisual(c, "symbolSize");
          v.scaleX = v.scaleY = d / u[0], v.x = u[0] - d / 2;
          var p = Nr(n.handleLabelPoints[h], Ma(v, this.group));
          if (this._orient === "horizontal") {
            var g = f === "left" || f === "top" ? (u[0] - d) / 2 : (u[0] - d) / -2;
            p[1] += g;
          }
          s[h].setStyle({
            x: p[0],
            y: p[1],
            text: a.formatValueText(this._dataInterval[h]),
            verticalAlign: "middle",
            align: this._orient === "vertical" ? this._applyTransform("left", n.mainGroup) : "center"
          });
        }, this);
      }
    }, t.prototype._showIndicator = function(e, i, n, a) {
      var o = this.visualMapModel, s = o.getExtent(), u = o.itemSize, l = [0, u[1]], f = this._shapes, h = f.indicator;
      if (h) {
        h.attr("invisible", !1);
        var v = {
          convertOpacityToAlpha: !0
        }, c = this.getControllerVisual(e, "color", v), d = this.getControllerVisual(e, "symbolSize"), p = Ye(e, s, l, !0), g = u[0] - d / 2, m = {
          x: h.x,
          y: h.y
        };
        h.y = p, h.x = g;
        var y = Nr(f.indicatorLabelPoint, Ma(h, this.group)), _ = f.indicatorLabel;
        _.attr("invisible", !1);
        var S = this._applyTransform("left", f.mainGroup), x = this._orient, w = x === "horizontal";
        _.setStyle({
          text: (n || "") + o.formatValueText(i),
          verticalAlign: w ? S : "middle",
          align: w ? "center" : S
        });
        var T = {
          x: g,
          y: p,
          style: {
            fill: c
          }
        }, C = {
          style: {
            x: y[0],
            y: y[1]
          }
        };
        if (o.ecModel.isAnimationEnabled() && !this._firstShowIndicator) {
          var A = {
            duration: 100,
            easing: "cubicInOut",
            additive: !0
          };
          h.x = m.x, h.y = m.y, h.animateTo(T, A), _.animateTo(C, A);
        } else
          h.attr(T), _.attr(C);
        this._firstShowIndicator = !1;
        var D = this._shapes.handleLabels;
        if (D)
          for (var M = 0; M < D.length; M++)
            this.api.enterBlur(D[M]);
      }
    }, t.prototype._enableHoverLinkToSeries = function() {
      var e = this;
      this._shapes.mainGroup.on("mousemove", function(i) {
        if (e._hovering = !0, !e._dragging) {
          var n = e.visualMapModel.itemSize, a = e._applyTransform([i.offsetX, i.offsetY], e._shapes.mainGroup, !0, !0);
          a[1] = Bm(bf(0, a[1]), n[1]), e._doHoverLinkToSeries(a[1], 0 <= a[0] && a[0] <= n[0]);
        }
      }).on("mouseout", function() {
        e._hovering = !1, !e._dragging && e._clearHoverLinkToSeries();
      });
    }, t.prototype._enableHoverLinkFromSeries = function() {
      var e = this.api.getZr();
      this.visualMapModel.option.hoverLink ? (e.on("mouseover", this._hoverLinkFromSeriesMouseOver, this), e.on("mouseout", this._hideIndicator, this)) : this._clearHoverLinkFromSeries();
    }, t.prototype._doHoverLinkToSeries = function(e, i) {
      var n = this.visualMapModel, a = n.itemSize;
      if (n.option.hoverLink) {
        var o = [0, a[1]], s = n.getExtent();
        e = Bm(bf(o[0], e), o[1]);
        var u = rO(n, s, o), l = [e - u, e + u], f = Ye(e, o, s, !0), h = [Ye(l[0], o, s, !0), Ye(l[1], o, s, !0)];
        l[0] < o[0] && (h[0] = -1 / 0), l[1] > o[1] && (h[1] = 1 / 0), i && (h[0] === -1 / 0 ? this._showIndicator(f, h[1], "< ", u) : h[1] === 1 / 0 ? this._showIndicator(f, h[0], "> ", u) : this._showIndicator(f, f, "≈ ", u));
        var v = this._hoverLinkDataIndices, c = [];
        (i || Vm(n)) && (c = this._hoverLinkDataIndices = n.findTargetDataIndices(h));
        var d = mb(v, c);
        this._dispatchHighDown("downplay", Is(d[0], n)), this._dispatchHighDown("highlight", Is(d[1], n));
      }
    }, t.prototype._hoverLinkFromSeriesMouseOver = function(e) {
      var i;
      if (hn(e.target, function(u) {
        var l = xt(u);
        if (l.dataIndex != null)
          return i = l, !0;
      }, !0), !!i) {
        var n = this.ecModel.getSeriesByIndex(i.seriesIndex), a = this.visualMapModel;
        if (a.isTargetSeries(n)) {
          var o = n.getData(i.dataType), s = o.getStore().get(a.getDataDimensionIndex(o), i.dataIndex);
          isNaN(s) || this._showIndicator(s, s);
        }
      }
    }, t.prototype._hideIndicator = function() {
      var e = this._shapes;
      e.indicator && e.indicator.attr("invisible", !0), e.indicatorLabel && e.indicatorLabel.attr("invisible", !0);
      var i = this._shapes.handleLabels;
      if (i)
        for (var n = 0; n < i.length; n++)
          this.api.leaveBlur(i[n]);
    }, t.prototype._clearHoverLinkToSeries = function() {
      this._hideIndicator();
      var e = this._hoverLinkDataIndices;
      this._dispatchHighDown("downplay", Is(e, this.visualMapModel)), e.length = 0;
    }, t.prototype._clearHoverLinkFromSeries = function() {
      this._hideIndicator();
      var e = this.api.getZr();
      e.off("mouseover", this._hoverLinkFromSeriesMouseOver), e.off("mouseout", this._hideIndicator);
    }, t.prototype._applyTransform = function(e, i, n, a) {
      var o = Ma(i, a ? null : this.group);
      return N(e) ? Nr(e, o, n) : Dv(e, o, n);
    }, t.prototype._dispatchHighDown = function(e, i) {
      i && i.length && this.api.dispatchAction({
        type: e,
        batch: i
      });
    }, t.prototype.dispose = function() {
      this._clearHoverLinkFromSeries(), this._clearHoverLinkToSeries();
    }, t.type = "visualMap.continuous", t;
  })(BS)
);
function Nm(r, t, e, i) {
  return new fo({
    shape: {
      points: r
    },
    draggable: !!e,
    cursor: t,
    drift: e,
    onmousemove: function(n) {
      gr(n.event);
    },
    ondragend: i
  });
}
function rO(r, t, e) {
  var i = jE / 2, n = r.get("hoverLinkDataSize");
  return n && (i = Ye(n, t, e, !0) / 2), i;
}
function Vm(r) {
  var t = r.get("hoverLinkOnHandle");
  return !!(t ?? r.get("realtime"));
}
function zm(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
var iO = {
  type: "selectDataRange",
  event: "dataRangeSelected",
  // FIXME use updateView appears wrong
  update: "update"
}, nO = function(r, t) {
  t.eachComponent({
    mainType: "visualMap",
    query: r
  }, function(e) {
    e.setSelected(r.selected);
  });
}, aO = [
  {
    createOnAllSeries: !0,
    reset: function(r, t) {
      var e = [];
      return t.eachComponent("visualMap", function(i) {
        var n = r.pipelineContext;
        !i.isTargetSeries(r) || n && n.large || e.push(TE(i.stateList, i.targetVisuals, q(i.getValueState, i), i.getDataDimensionIndex(r.getData())));
      }), e;
    }
  },
  // Only support color.
  {
    createOnAllSeries: !0,
    reset: function(r, t) {
      var e = r.getData(), i = [];
      t.eachComponent("visualMap", function(n) {
        if (n.isTargetSeries(r)) {
          var a = n.getVisualMeta(q(oO, null, r, n)) || {
            stops: [],
            outerColors: []
          }, o = n.getDataDimensionIndex(e);
          o >= 0 && (a.dimension = o, i.push(a));
        }
      }), r.getData().setVisual("visualMeta", i);
    }
  }
];
function oO(r, t, e, i) {
  for (var n = t.targetVisuals[i], a = Ut.prepareVisualTypes(n), o = {
    color: Y_(r.getData(), "color")
    // default color.
  }, s = 0, u = a.length; s < u; s++) {
    var l = a[s], f = n[l === "opacity" ? "__alphaForOpacity" : l];
    f && f.applyVisual(e, h, v);
  }
  return o.color;
  function h(c) {
    return o[c];
  }
  function v(c, d) {
    o[c] = d;
  }
}
var Fm = b;
function sO(r) {
  var t = r && r.visualMap;
  N(t) || (t = t ? [t] : []), Fm(t, function(e) {
    if (e) {
      tn(e, "splitList") && !tn(e, "pieces") && (e.pieces = e.splitList, delete e.splitList);
      var i = e.pieces;
      i && N(i) && Fm(i, function(n) {
        $(n) && (tn(n, "start") && !tn(n, "min") && (n.min = n.start), tn(n, "end") && !tn(n, "max") && (n.max = n.end));
      });
    }
  });
}
function tn(r, t) {
  return r && r.hasOwnProperty && r.hasOwnProperty(t);
}
var Hm = !1;
function VS(r) {
  Hm || (Hm = !0, r.registerSubTypeDefaulter("visualMap", function(t) {
    return !t.categories && (!(t.pieces ? t.pieces.length > 0 : t.splitNumber > 0) || t.calculable) ? "continuous" : "piecewise";
  }), r.registerAction(iO, nO), b(aO, function(t) {
    r.registerVisual(r.PRIORITY.VISUAL.COMPONENT, t);
  }), r.registerPreprocessor(sO));
}
function uO(r) {
  r.registerComponentModel(QE), r.registerComponentView(eO), VS(r);
}
var lO = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._pieceList = [], e;
    }
    return t.prototype.optionUpdated = function(e, i) {
      r.prototype.optionUpdated.apply(this, arguments), this.resetExtent();
      var n = this._mode = this._determineMode();
      this._pieceList = [], fO[this._mode].call(this, this._pieceList), this._resetSelected(e, i);
      var a = this.option.categories;
      this.resetVisual(function(o, s) {
        n === "categories" ? (o.mappingMethod = "category", o.categories = J(a)) : (o.dataExtent = this.getExtent(), o.mappingMethod = "piecewise", o.pieceList = Y(this._pieceList, function(u) {
          return u = J(u), s !== "inRange" && (u.visual = null), u;
        }));
      });
    }, t.prototype.completeVisualOption = function() {
      var e = this.option, i = {}, n = Ut.listVisualTypes(), a = this.isCategory();
      b(e.pieces, function(s) {
        b(n, function(u) {
          s.hasOwnProperty(u) && (i[u] = 1);
        });
      }), b(i, function(s, u) {
        var l = !1;
        b(this.stateList, function(f) {
          l = l || o(e, f, u) || o(e.target, f, u);
        }, this), !l && b(this.stateList, function(f) {
          (e[f] || (e[f] = {}))[u] = kS.get(u, f === "inRange" ? "active" : "inactive", a);
        });
      }, this);
      function o(s, u, l) {
        return s && s[u] && s[u].hasOwnProperty(l);
      }
      r.prototype.completeVisualOption.apply(this, arguments);
    }, t.prototype._resetSelected = function(e, i) {
      var n = this.option, a = this._pieceList, o = (i ? n : e).selected || {};
      if (n.selected = o, b(a, function(u, l) {
        var f = this.getSelectedMapKey(u);
        o.hasOwnProperty(f) || (o[f] = !0);
      }, this), n.selectedMode === "single") {
        var s = !1;
        b(a, function(u, l) {
          var f = this.getSelectedMapKey(u);
          o[f] && (s ? o[f] = !1 : s = !0);
        }, this);
      }
    }, t.prototype.getItemSymbol = function() {
      return this.get("itemSymbol");
    }, t.prototype.getSelectedMapKey = function(e) {
      return this._mode === "categories" ? e.value + "" : e.index + "";
    }, t.prototype.getPieceList = function() {
      return this._pieceList;
    }, t.prototype._determineMode = function() {
      var e = this.option;
      return e.pieces && e.pieces.length > 0 ? "pieces" : this.option.categories ? "categories" : "splitNumber";
    }, t.prototype.setSelected = function(e) {
      this.option.selected = J(e);
    }, t.prototype.getValueState = function(e) {
      var i = Ut.findPieceIndex(e, this._pieceList);
      return i != null && this.option.selected[this.getSelectedMapKey(this._pieceList[i])] ? "inRange" : "outOfRange";
    }, t.prototype.findTargetDataIndices = function(e) {
      var i = [], n = this._pieceList;
      return this.eachTargetSeries(function(a) {
        var o = [], s = a.getData();
        s.each(this.getDataDimensionIndex(s), function(u, l) {
          var f = Ut.findPieceIndex(u, n);
          f === e && o.push(l);
        }, this), i.push({
          seriesId: a.id,
          dataIndex: o
        });
      }, this), i;
    }, t.prototype.getRepresentValue = function(e) {
      var i;
      if (this.isCategory())
        i = e.value;
      else if (e.value != null)
        i = e.value;
      else {
        var n = e.interval || [];
        i = n[0] === -1 / 0 && n[1] === 1 / 0 ? 0 : (n[0] + n[1]) / 2;
      }
      return i;
    }, t.prototype.getVisualMeta = function(e) {
      if (this.isCategory())
        return;
      var i = [], n = ["", ""], a = this;
      function o(f, h) {
        var v = a.getRepresentValue({
          interval: f
        });
        h || (h = a.getValueState(v));
        var c = e(v, h);
        f[0] === -1 / 0 ? n[0] = c : f[1] === 1 / 0 ? n[1] = c : i.push({
          value: f[0],
          color: c
        }, {
          value: f[1],
          color: c
        });
      }
      var s = this._pieceList.slice();
      if (!s.length)
        s.push({
          interval: [-1 / 0, 1 / 0]
        });
      else {
        var u = s[0].interval[0];
        u !== -1 / 0 && s.unshift({
          interval: [-1 / 0, u]
        }), u = s[s.length - 1].interval[1], u !== 1 / 0 && s.push({
          interval: [u, 1 / 0]
        });
      }
      var l = -1 / 0;
      return b(s, function(f) {
        var h = f.interval;
        h && (h[0] > l && o([l, h[0]], "outOfRange"), o(h.slice()), l = h[1]);
      }, this), {
        stops: i,
        outerColors: n
      };
    }, t.type = "visualMap.piecewise", t.defaultOption = ho(pu.defaultOption, {
      selected: null,
      minOpen: !1,
      maxOpen: !1,
      align: "auto",
      itemWidth: 20,
      itemHeight: 14,
      itemSymbol: "roundRect",
      pieces: null,
      categories: null,
      splitNumber: 5,
      selectedMode: "multiple",
      itemGap: 10,
      hoverLink: !0
      // Enable hover highlight.
    }), t;
  })(pu)
), fO = {
  splitNumber: function(r) {
    var t = this.option, e = Math.min(t.precision, 20), i = this.getExtent(), n = t.splitNumber;
    n = Math.max(parseInt(n, 10), 1), t.splitNumber = n;
    for (var a = (i[1] - i[0]) / n; +a.toFixed(e) !== a && e < 5; )
      e++;
    t.precision = e, a = +a.toFixed(e), t.minOpen && r.push({
      interval: [-1 / 0, i[0]],
      close: [0, 0]
    });
    for (var o = 0, s = i[0]; o < n; s += a, o++) {
      var u = o === n - 1 ? i[1] : s + a;
      r.push({
        interval: [s, u],
        close: [1, 1]
      });
    }
    t.maxOpen && r.push({
      interval: [i[1], 1 / 0],
      close: [0, 0]
    }), cd(r), b(r, function(l, f) {
      l.index = f, l.text = this.formatValueText(l.interval);
    }, this);
  },
  categories: function(r) {
    var t = this.option;
    b(t.categories, function(e) {
      r.push({
        text: this.formatValueText(e, !0),
        value: e
      });
    }, this), Gm(t, r);
  },
  pieces: function(r) {
    var t = this.option;
    b(t.pieces, function(e, i) {
      $(e) || (e = {
        value: e
      });
      var n = {
        text: "",
        index: i
      };
      if (e.label != null && (n.text = e.label), e.hasOwnProperty("value")) {
        var a = n.value = e.value;
        n.interval = [a, a], n.close = [1, 1];
      } else {
        for (var o = n.interval = [], s = n.close = [0, 0], u = [1, 0, 1], l = [-1 / 0, 1 / 0], f = [], h = 0; h < 2; h++) {
          for (var v = [["gte", "gt", "min"], ["lte", "lt", "max"]][h], c = 0; c < 3 && o[h] == null; c++)
            o[h] = e[v[c]], s[h] = u[c], f[h] = c === 2;
          o[h] == null && (o[h] = l[h]);
        }
        f[0] && o[1] === 1 / 0 && (s[0] = 0), f[1] && o[0] === -1 / 0 && (s[1] = 0), o[0] === o[1] && s[0] && s[1] && (n.value = o[0]);
      }
      n.visual = Ut.retrieveVisuals(e), r.push(n);
    }, this), Gm(t, r), cd(r), b(r, function(e) {
      var i = e.close, n = [["<", "≤"][i[1]], [">", "≥"][i[0]]];
      e.text = e.text || this.formatValueText(e.value != null ? e.value : e.interval, !1, n);
    }, this);
  }
};
function Gm(r, t) {
  var e = r.inverse;
  (r.orient === "vertical" ? !e : e) && t.reverse();
}
var hO = (
  /** @class */
  (function(r) {
    V(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.doRender = function() {
      var e = this.group;
      e.removeAll();
      var i = this.visualMapModel, n = i.get("textGap"), a = i.textStyleModel, o = this._getItemAlign(), s = i.itemSize, u = this._getViewData(), l = u.endsText, f = Ra(i.get("showLabel", !0), !l), h = !i.get("selectedMode");
      l && this._renderEndsText(e, l[0], s, f, o), b(u.viewPieceList, function(v) {
        var c = v.piece, d = new kt();
        d.onclick = q(this._onItemClick, this, c), this._enableHoverLink(d, v.indexInModelPieceList);
        var p = i.getRepresentValue(c);
        if (this._createItemSymbol(d, p, [0, 0, s[0], s[1]], h), f) {
          var g = this.visualMapModel.getValueState(p), m = a.get("align") || o;
          d.add(new Gt({
            style: Ee(a, {
              x: m === "right" ? -n : s[0] + n,
              y: s[1] / 2,
              text: c.text,
              verticalAlign: a.get("verticalAlign") || "middle",
              align: m,
              opacity: W(a.get("opacity"), g === "outOfRange" ? 0.5 : 1)
            }),
            silent: h
          }));
        }
        e.add(d);
      }, this), l && this._renderEndsText(e, l[1], s, f, o), IC(i.get("orient"), e, i.get("itemGap")), this.renderBackground(e), this.positionGroup(e);
    }, t.prototype._enableHoverLink = function(e, i) {
      var n = this;
      e.on("mouseover", function() {
        return a("highlight");
      }).on("mouseout", function() {
        return a("downplay");
      });
      var a = function(o) {
        var s = n.visualMapModel;
        s.option.hoverLink && n.api.dispatchAction({
          type: o,
          batch: Is(s.findTargetDataIndices(i), s)
        });
      };
    }, t.prototype._getItemAlign = function() {
      var e = this.visualMapModel, i = e.option;
      if (i.orient === "vertical")
        return NS(e, this.api, e.itemSize);
      var n = i.align;
      return (!n || n === "auto") && (n = "left"), n;
    }, t.prototype._renderEndsText = function(e, i, n, a, o) {
      if (i) {
        var s = new kt(), u = this.visualMapModel.textStyleModel;
        s.add(new Gt({
          style: Ee(u, {
            x: a ? o === "right" ? n[0] : 0 : n[0] / 2,
            y: n[1] / 2,
            verticalAlign: "middle",
            align: a ? o : "center",
            text: i
          })
        })), e.add(s);
      }
    }, t.prototype._getViewData = function() {
      var e = this.visualMapModel, i = Y(e.getPieceList(), function(s, u) {
        return {
          piece: s,
          indexInModelPieceList: u
        };
      }), n = e.get("text"), a = e.get("orient"), o = e.get("inverse");
      return (a === "horizontal" ? o : !o) ? i.reverse() : n && (n = n.slice().reverse()), {
        viewPieceList: i,
        endsText: n
      };
    }, t.prototype._createItemSymbol = function(e, i, n, a) {
      var o = Ri(
        // symbol will be string
        this.getControllerVisual(i, "symbol"),
        n[0],
        n[1],
        n[2],
        n[3],
        // color will be string
        this.getControllerVisual(i, "color")
      );
      o.silent = a, e.add(o);
    }, t.prototype._onItemClick = function(e) {
      var i = this.visualMapModel, n = i.option, a = n.selectedMode;
      if (a) {
        var o = J(n.selected), s = i.getSelectedMapKey(e);
        a === "single" || a === !0 ? (o[s] = !0, b(o, function(u, l) {
          o[l] = l === s;
        })) : o[s] = !o[s], this.api.dispatchAction({
          type: "selectDataRange",
          from: this.uid,
          visualMapId: this.visualMapModel.id,
          selected: o
        });
      }
    }, t.type = "visualMap.piecewise", t;
  })(BS)
);
function vO(r) {
  r.registerComponentModel(lO), r.registerComponentView(hO), VS(r);
}
function cO(r) {
  Sr(uO), Sr(vO);
}
var dO = {
  label: {
    enabled: !0
  },
  decal: {
    show: !1
  }
}, Um = lt(), Wm = lt(), pO = hv(gO);
function gO(r, t) {
  var e = r.getModel("aria");
  if (!e.get("enabled"))
    return;
  var i = Wm(r).scope || (Wm(r).scope = {}), n = J(dO);
  vt(n.label, r.getLocaleModel().get("aria"), !1), vt(e.option, n, !1), a(), o();
  function a() {
    var f = e.getModel("decal"), h = f.get("show");
    if (h) {
      var v = Q();
      r.eachSeries(function(c) {
        c.isColorBySeries() || (Um(c).scope = v.get(c.type) || v.set(c.type, {}));
      }), r.eachSeries(function(c) {
        if (et(c.enableAriaDecal)) {
          c.enableAriaDecal();
          return;
        }
        var d = c.getData();
        if (c.isColorBySeries()) {
          var _ = hp(c.ecModel, c.name, i, r.getSeriesCount()), S = d.getVisual("decal");
          d.setVisual("decal", x(S, _));
        } else {
          var p = c.getRawData(), g = {}, m = Um(c).scope;
          d.each(function(w) {
            var T = d.getRawIndex(w);
            g[T] = w;
          });
          var y = p.count();
          p.each(function(w) {
            var T = g[w], C = p.getName(w) || w + "", A = hp(c.ecModel, C, m, y), D = d.getItemVisual(T, "decal");
            d.setItemVisual(T, "decal", x(D, A));
          });
        }
        function x(w, T) {
          var C = w ? O(O({}, T), w) : T;
          return C.dirty = !0, C;
        }
      });
    }
  }
  function o() {
    var f = t.getZr().dom;
    if (f) {
      var h = r.getLocaleModel().get("aria"), v = e.getModel("label");
      if (v.option = pt(v.option, h), !!v.get("enabled")) {
        if (f.setAttribute("role", "img"), v.get("description")) {
          f.setAttribute("aria-label", v.get("description"));
          return;
        }
        var c = r.getSeriesCount(), d = v.get(["data", "maxCount"]) || 10, p = v.get(["series", "maxCount"]) || 10, g = Math.min(c, p), m;
        if (!(c < 1)) {
          var y = u();
          if (y) {
            var _ = v.get(["general", "withTitle"]);
            m = s(_, {
              title: y
            });
          } else
            m = v.get(["general", "withoutTitle"]);
          var S = [], x = c > 1 ? v.get(["series", "multiple", "prefix"]) : v.get(["series", "single", "prefix"]);
          m += s(x, {
            seriesCount: c
          }), r.eachSeries(function(A, D) {
            if (D < g) {
              var M = void 0, L = A.get("name"), I = L ? "withName" : "withoutName";
              M = c > 1 ? v.get(["series", "multiple", I]) : v.get(["series", "single", I]), M = s(M, {
                seriesId: A.seriesIndex,
                seriesName: A.get("name"),
                seriesType: l(A.subType)
              });
              var P = A.getData();
              if (P.count() > d) {
                var R = v.get(["data", "partialData"]);
                M += s(R, {
                  displayCnt: d
                });
              } else
                M += v.get(["data", "allData"]);
              for (var E = v.get(["data", "separator", "middle"]), z = v.get(["data", "separator", "end"]), k = v.get(["data", "excludeDimensionId"]), X = [], H = 0; H < P.count(); H++)
                if (H < d) {
                  var G = P.getName(H), Z = k ? Bt(P.getValues(H), function(K, nt) {
                    return st(k, nt) === -1;
                  }) : P.getValues(H), j = v.get(["data", G ? "withName" : "withoutName"]);
                  X.push(s(j, {
                    name: G,
                    value: Z.join(E)
                  }));
                }
              M += X.join(E) + z, S.push(M);
            }
          });
          var w = v.getModel(["series", "multiple", "separator"]), T = w.get("middle"), C = w.get("end");
          m += S.join(T) + C, f.setAttribute("aria-label", m);
        }
      }
    }
  }
  function s(f, h) {
    if (!F(f))
      return f;
    var v = f;
    return b(h, function(c, d) {
      v = v.replace(new RegExp("\\{\\s*" + d + "\\s*\\}", "g"), c);
    }), v;
  }
  function u() {
    var f = r.get("title");
    return f && f.length && (f = f[0]), f && f.text;
  }
  function l(f) {
    var h = r.getLocaleModel().get(["series", "typeNames"]);
    return h[f] || h.chart;
  }
}
function mO(r) {
  if (!(!r || !r.aria)) {
    var t = r.aria;
    t.show != null && (t.enabled = t.show), t.label = t.label || {}, b(["description", "general", "series", "data"], function(e) {
      t[e] != null && (t.label[e] = t[e]);
    });
  }
}
function yO(r) {
  r.registerPreprocessor(mO), r.registerVisual(r.PRIORITY.VISUAL.ARIA, pO);
}
var Tf = Math.sin, Mf = Math.cos, zS = Math.PI, di = Math.PI * 2, _O = 180 / zS, FS = (function() {
  function r() {
  }
  return r.prototype.reset = function(t) {
    this._start = !0, this._d = [], this._str = "", this._p = Math.pow(10, t || 4);
  }, r.prototype.moveTo = function(t, e) {
    this._add("M", t, e);
  }, r.prototype.lineTo = function(t, e) {
    this._add("L", t, e);
  }, r.prototype.bezierCurveTo = function(t, e, i, n, a, o) {
    this._add("C", t, e, i, n, a, o);
  }, r.prototype.quadraticCurveTo = function(t, e, i, n) {
    this._add("Q", t, e, i, n);
  }, r.prototype.arc = function(t, e, i, n, a, o) {
    this.ellipse(t, e, i, i, 0, n, a, o);
  }, r.prototype.ellipse = function(t, e, i, n, a, o, s, u) {
    var l = s - o, f = !u, h = Math.abs(l), v = Lr(h - di) || (f ? l >= di : -l >= di), c = l > 0 ? l % di : l % di + di, d = !1;
    v ? d = !0 : Lr(h) ? d = !1 : d = c >= zS == !!f;
    var p = t + i * Mf(o), g = e + n * Tf(o);
    this._start && this._add("M", p, g);
    var m = Math.round(a * _O);
    if (v) {
      var y = 1 / this._p, _ = (f ? 1 : -1) * (di - y);
      this._add("A", i, n, m, 1, +f, t + i * Mf(o + _), e + n * Tf(o + _)), y > 0.01 && this._add("A", i, n, m, 0, +f, p, g);
    } else {
      var S = t + i * Mf(s), x = e + n * Tf(s);
      this._add("A", i, n, m, +d, +f, S, x);
    }
  }, r.prototype.rect = function(t, e, i, n) {
    this._add("M", t, e), this._add("l", i, 0), this._add("l", 0, n), this._add("l", -i, 0), this._add("Z");
  }, r.prototype.closePath = function() {
    this._d.length > 0 && this._add("Z");
  }, r.prototype._add = function(t, e, i, n, a, o, s, u, l) {
    for (var f = [], h = this._p, v = 1; v < arguments.length; v++) {
      var c = arguments[v];
      if (isNaN(c)) {
        this._invalid = !0;
        return;
      }
      f.push(Math.round(c * h) / h);
    }
    this._d.push(t + f.join(" ")), this._start = t === "Z";
  }, r.prototype.generateStr = function() {
    this._str = this._invalid ? "" : this._d.join(""), this._d = [];
  }, r.prototype.getStr = function() {
    return this._str;
  }, r;
})(), Sc = "none", SO = Math.round;
function xO(r) {
  var t = r.fill;
  return t != null && t !== Sc;
}
function wO(r) {
  var t = r.stroke;
  return t != null && t !== Sc;
}
var Wh = ["lineCap", "miterLimit", "lineJoin"], bO = Y(Wh, function(r) {
  return "stroke-" + r.toLowerCase();
});
function TO(r, t, e, i) {
  var n = t.opacity == null ? 1 : t.opacity;
  if (e instanceof Be) {
    r("opacity", n);
    return;
  }
  if (xO(t)) {
    var a = Ea(t.fill);
    r("fill", a.color);
    var o = t.fillOpacity != null ? t.fillOpacity * a.opacity * n : a.opacity * n;
    o < 1 && r("fill-opacity", o);
  } else
    r("fill", Sc);
  if (wO(t)) {
    var s = Ea(t.stroke);
    r("stroke", s.color);
    var u = t.strokeNoScale ? e.getLineScale() : 1, l = u ? (t.lineWidth || 0) / u : 0, f = t.strokeOpacity != null ? t.strokeOpacity * s.opacity * n : s.opacity * n, h = t.strokeFirst;
    if (l !== 1 && r("stroke-width", l), h && r("paint-order", h ? "stroke" : "fill"), f < 1 && r("stroke-opacity", f), t.lineDash) {
      var v = Jv(e), c = v[0], d = v[1];
      c && (d = SO(d || 0), r("stroke-dasharray", c.join(",")), (d || i) && r("stroke-dashoffset", d));
    }
    for (var p = 0; p < Wh.length; p++) {
      var g = Wh[p];
      if (t[g] !== Hs[g]) {
        var m = t[g] || Hs[g];
        m && r(bO[p], m);
      }
    }
  }
}
var HS = "http://www.w3.org/2000/svg", GS = "http://www.w3.org/1999/xlink", MO = "http://www.w3.org/2000/xmlns/", CO = "http://www.w3.org/XML/1998/namespace", Ym = "ecmeta_";
function US(r) {
  return document.createElementNS(HS, r);
}
function Lt(r, t, e, i, n) {
  return {
    tag: r,
    attrs: e || {},
    children: i,
    text: n,
    key: t
  };
}
function AO(r, t) {
  var e = [];
  if (t)
    for (var i in t) {
      var n = t[i], a = i;
      n !== !1 && (n !== !0 && n != null && (a += '="' + n + '"'), e.push(a));
    }
  return "<" + r + " " + e.join(" ") + ">";
}
function DO(r) {
  return "</" + r + ">";
}
function xc(r, t) {
  t = t || {};
  var e = t.newline ? `
` : "";
  function i(n) {
    var a = n.children, o = n.tag, s = n.attrs, u = n.text;
    return AO(o, s) + (o !== "style" ? Zt(u) : u || "") + (a ? "" + e + Y(a, function(l) {
      return i(l);
    }).join(e) + e : "") + DO(o);
  }
  return i(r);
}
function IO(r, t, e) {
  e = e || {};
  var i = e.newline ? `
` : "", n = " {" + i, a = i + "}", o = Y(ot(r), function(u) {
    return u + n + Y(ot(r[u]), function(l) {
      return l + ":" + r[u][l] + ";";
    }).join(i) + a;
  }).join(i), s = Y(ot(t), function(u) {
    return "@keyframes " + u + n + Y(ot(t[u]), function(l) {
      return l + n + Y(ot(t[u][l]), function(f) {
        var h = t[u][l][f];
        return f === "d" && (h = 'path("' + h + '")'), f + ":" + h + ";";
      }).join(i) + a;
    }).join(i) + a;
  }).join(i);
  return !o && !s ? "" : ["<![CDATA[", o, s, "]]>"].join(i);
}
function Yh(r) {
  return {
    zrId: r,
    shadowCache: {},
    patternCache: {},
    gradientCache: {},
    clipPathCache: {},
    defs: {},
    cssNodes: {},
    cssAnims: {},
    cssStyleCache: {},
    cssAnimIdx: 0,
    shadowIdx: 0,
    gradientIdx: 0,
    patternIdx: 0,
    clipPathIdx: 0
  };
}
function Xm(r, t, e, i) {
  return Lt("svg", "root", {
    width: r,
    height: t,
    xmlns: HS,
    "xmlns:xlink": GS,
    version: "1.1",
    baseProfile: "full",
    viewBox: i ? "0 0 " + r + " " + t : !1
  }, e);
}
var LO = 0;
function WS() {
  return LO++;
}
var Zm = {
  cubicIn: "0.32,0,0.67,0",
  cubicOut: "0.33,1,0.68,1",
  cubicInOut: "0.65,0,0.35,1",
  quadraticIn: "0.11,0,0.5,0",
  quadraticOut: "0.5,1,0.89,1",
  quadraticInOut: "0.45,0,0.55,1",
  quarticIn: "0.5,0,0.75,0",
  quarticOut: "0.25,1,0.5,1",
  quarticInOut: "0.76,0,0.24,1",
  quinticIn: "0.64,0,0.78,0",
  quinticOut: "0.22,1,0.36,1",
  quinticInOut: "0.83,0,0.17,1",
  sinusoidalIn: "0.12,0,0.39,0",
  sinusoidalOut: "0.61,1,0.88,1",
  sinusoidalInOut: "0.37,0,0.63,1",
  exponentialIn: "0.7,0,0.84,0",
  exponentialOut: "0.16,1,0.3,1",
  exponentialInOut: "0.87,0,0.13,1",
  circularIn: "0.55,0,1,0.45",
  circularOut: "0,0.55,0.45,1",
  circularInOut: "0.85,0,0.15,1"
}, mi = "transform-origin";
function PO(r, t, e) {
  var i = O({}, r.shape);
  O(i, t), r.buildPath(e, i);
  var n = new FS();
  return n.reset(Iy(r)), e.rebuildPath(n, 1), n.generateStr(), n.getStr();
}
function RO(r, t) {
  var e = t.originX, i = t.originY;
  (e || i) && (r[mi] = e + "px " + i + "px");
}
var EO = {
  fill: "fill",
  opacity: "opacity",
  lineWidth: "stroke-width",
  lineDashOffset: "stroke-dashoffset"
};
function YS(r, t) {
  var e = t.zrId + "-ani-" + t.cssAnimIdx++;
  return t.cssAnims[e] = r, e;
}
function OO(r, t, e) {
  var i = r.shape.paths, n = {}, a, o;
  if (b(i, function(u) {
    var l = Yh(e.zrId);
    l.animation = !0, Xu(u, {}, l, !0);
    var f = l.cssAnims, h = l.cssNodes, v = ot(f), c = v.length;
    if (c) {
      o = v[c - 1];
      var d = f[o];
      for (var p in d) {
        var g = d[p];
        n[p] = n[p] || { d: "" }, n[p].d += g.d || "";
      }
      for (var m in h) {
        var y = h[m].animation;
        y.indexOf(o) >= 0 && (a = y);
      }
    }
  }), !!a) {
    t.d = !1;
    var s = YS(n, e);
    return a.replace(o, s);
  }
}
function $m(r) {
  return F(r) ? Zm[r] ? "cubic-bezier(" + Zm[r] + ")" : rv(r) ? r : "" : "";
}
function Xu(r, t, e, i) {
  var n = r.animators, a = n.length, o = [];
  if (r instanceof P0) {
    var s = OO(r, t, e);
    if (s)
      o.push(s);
    else if (!a)
      return;
  } else if (!a)
    return;
  for (var u = {}, l = 0; l < a; l++) {
    var f = n[l], h = [f.getMaxTime() / 1e3 + "s"], v = $m(f.getClip().easing), c = f.getDelay();
    v ? h.push(v) : h.push("linear"), c && h.push(c / 1e3 + "s"), f.getLoop() && h.push("infinite");
    var d = h.join(" ");
    u[d] = u[d] || [d, []], u[d][1].push(f);
  }
  function p(y) {
    var _ = y[1], S = _.length, x = {}, w = {}, T = {}, C = "animation-timing-function";
    function A(jt, Rt, At) {
      for (var tt = jt.getTracks(), at = jt.getMaxTime(), Ce = 0; Ce < tt.length; Ce++) {
        var It = tt[Ce];
        if (It.needsAnimate()) {
          var zn = It.keyframes, Ur = It.propName;
          if (At && (Ur = At(Ur)), Ur)
            for (var Zu = 0; Zu < zn.length; Zu++) {
              var po = zn[Zu], go = Math.round(po.time / at * 100) + "%", Cc = $m(po.easing), Ac = po.rawValue;
              (F(Ac) || wt(Ac)) && (Rt[go] = Rt[go] || {}, Rt[go][Ur] = po.rawValue, Cc && (Rt[go][C] = Cc));
            }
        }
      }
    }
    for (var D = 0; D < S; D++) {
      var M = _[D], L = M.targetName;
      L ? L === "shape" && A(M, w) : !i && A(M, x);
    }
    for (var I in x) {
      var P = {};
      Oa(P, r), O(P, x[I]);
      var R = Ly(P), E = x[I][C];
      T[I] = R ? {
        transform: R
      } : {}, RO(T[I], P), E && (T[I][C] = E);
    }
    var z, k = !0;
    for (var I in w) {
      T[I] = T[I] || {};
      var X = !z, E = w[I][C];
      X && (z = new Li());
      var H = z.len();
      z.reset(), T[I].d = PO(r, w[I], z);
      var G = z.len();
      if (!X && H !== G) {
        k = !1;
        break;
      }
      E && (T[I][C] = E);
    }
    if (!k)
      for (var I in T)
        delete T[I].d;
    if (!i)
      for (var D = 0; D < S; D++) {
        var M = _[D], L = M.targetName;
        L === "style" && A(M, T, function(tt) {
          return EO[tt];
        });
      }
    for (var Z = ot(T), j = !0, K, D = 1; D < Z.length; D++) {
      var nt = Z[D - 1], ht = Z[D];
      if (T[nt][mi] !== T[ht][mi]) {
        j = !1;
        break;
      }
      K = T[nt][mi];
    }
    if (j && K) {
      for (var I in T)
        T[I][mi] && delete T[I][mi];
      t[mi] = K;
    }
    if (Bt(Z, function(jt) {
      return ot(T[jt]).length > 0;
    }).length) {
      var Yt = YS(T, e);
      return Yt + " " + y[0] + " both";
    }
  }
  for (var g in u) {
    var s = p(u[g]);
    s && o.push(s);
  }
  if (o.length) {
    var m = e.zrId + "-cls-" + WS();
    e.cssNodes["." + m] = {
      animation: o.join(",")
    }, t.class = m;
  }
}
function kO(r, t, e) {
  if (!r.ignore)
    if (r.isSilent()) {
      var i = {
        "pointer-events": "none"
      };
      qm(i, t, e);
    } else {
      var n = r.states.emphasis && r.states.emphasis.style ? r.states.emphasis.style : {}, a = n.fill;
      if (!a) {
        var o = r.style && r.style.fill, s = r.states.select && r.states.select.style && r.states.select.style.fill, u = r.currentStates.indexOf("select") >= 0 && s || o;
        u && (a = Ff(u));
      }
      var l = n.lineWidth;
      if (l) {
        var f = !n.strokeNoScale && r.transform ? r.transform[0] : 1;
        l = l / f;
      }
      var i = {
        cursor: "pointer"
      };
      a && (i.fill = a), n.stroke && (i.stroke = n.stroke), l && (i["stroke-width"] = l), qm(i, t, e);
    }
}
function qm(r, t, e, i) {
  var n = JSON.stringify(r), a = e.cssStyleCache[n];
  a || (a = e.zrId + "-cls-" + WS(), e.cssStyleCache[n] = a, e.cssNodes["." + a + ":hover"] = r), t.class = t.class ? t.class + " " + a : a;
}
var to = Math.round;
function XS(r) {
  return r && F(r.src);
}
function ZS(r) {
  return r && et(r.toDataURL);
}
function wc(r, t, e, i) {
  TO(function(n, a) {
    var o = n === "fill" || n === "stroke";
    o && Dy(a) ? qS(t, r, n, i) : o && iv(a) ? KS(e, r, n, i) : r[n] = a, o && i.ssr && a === "none" && (r["pointer-events"] = "visible");
  }, t, e, !1), GO(e, r, i);
}
function bc(r, t) {
  var e = Zw(t);
  e && (e.each(function(i, n) {
    i != null && (r[(Ym + n).toLowerCase()] = i + "");
  }), t.isSilent() && (r[Ym + "silent"] = "true"));
}
function Km(r) {
  return Lr(r[0] - 1) && Lr(r[1]) && Lr(r[2]) && Lr(r[3] - 1);
}
function BO(r) {
  return Lr(r[4]) && Lr(r[5]);
}
function Tc(r, t, e) {
  if (t && !(BO(t) && Km(t))) {
    var i = 1e4;
    r.transform = Km(t) ? "translate(" + to(t[4] * i) / i + " " + to(t[5] * i) / i + ")" : dw(t);
  }
}
function Qm(r, t, e) {
  for (var i = r.points, n = [], a = 0; a < i.length; a++)
    n.push(to(i[a][0] * e) / e), n.push(to(i[a][1] * e) / e);
  t.points = n.join(" ");
}
function Jm(r) {
  return !r.smooth;
}
function NO(r) {
  var t = Y(r, function(e) {
    return typeof e == "string" ? [e, e] : e;
  });
  return function(e, i, n) {
    for (var a = 0; a < t.length; a++) {
      var o = t[a], s = e[o[0]];
      s != null && (i[o[1]] = to(s * n) / n);
    }
  };
}
var VO = {
  circle: [NO(["cx", "cy", "r"])],
  polyline: [Qm, Jm],
  polygon: [Qm, Jm]
};
function zO(r) {
  for (var t = r.animators, e = 0; e < t.length; e++)
    if (t[e].targetName === "shape")
      return !0;
  return !1;
}
function $S(r, t) {
  var e = r.style, i = r.shape, n = VO[r.type], a = {}, o = t.animation, s = "path", u = r.style.strokePercent, l = t.compress && Iy(r) || 4;
  if (n && !t.willUpdate && !(n[1] && !n[1](i)) && !(o && zO(r)) && !(u < 1)) {
    s = r.type;
    var f = Math.pow(10, l);
    n[0](i, a, f);
  } else {
    var h = !r.path || r.shapeChanged();
    r.path || r.createPathProxy();
    var v = r.path;
    h && (v.beginPath(), r.buildPath(v, r.shape), r.pathUpdated());
    var c = v.getVersion(), d = r, p = d.__svgPathBuilder;
    (d.__svgPathVersion !== c || !p || u !== d.__svgPathStrokePercent) && (p || (p = d.__svgPathBuilder = new FS()), p.reset(l), v.rebuildPath(p, u), p.generateStr(), d.__svgPathVersion = c, d.__svgPathStrokePercent = u), a.d = p.getStr();
  }
  return Tc(a, r.transform), wc(a, e, r, t), bc(a, r), t.animation && Xu(r, a, t), t.emphasis && kO(r, a, t), Lt(s, r.id + "", a);
}
function FO(r, t) {
  var e = r.style, i = e.image;
  if (i && !F(i) && (XS(i) ? i = i.src : ZS(i) && (i = i.toDataURL())), !!i) {
    var n = e.x || 0, a = e.y || 0, o = e.width, s = e.height, u = {
      href: i,
      width: o,
      height: s
    };
    return n && (u.x = n), a && (u.y = a), Tc(u, r.transform), wc(u, e, r, t), bc(u, r), t.animation && Xu(r, u, t), Lt("image", r.id + "", u);
  }
}
function HO(r, t) {
  var e = r.style, i = e.text;
  if (i != null && (i += ""), !(!i || isNaN(e.x) || isNaN(e.y))) {
    var n = e.font || pr, a = e.x || 0, o = gw(e.y || 0, oo(n), e.textBaseline), s = pw[e.textAlign] || e.textAlign, u = {
      "dominant-baseline": "central",
      "text-anchor": s
    };
    if (l0(e)) {
      var l = "", f = e.fontStyle, h = u0(e.fontSize);
      if (!parseFloat(h))
        return;
      var v = e.fontFamily || ny, c = e.fontWeight;
      l += "font-size:" + h + ";font-family:" + v + ";", f && f !== "normal" && (l += "font-style:" + f + ";"), c && c !== "normal" && (l += "font-weight:" + c + ";"), u.style = l;
    } else
      u.style = "font: " + n;
    return i.match(/\s/) && (u["xml:space"] = "preserve"), a && (u.x = a), o && (u.y = o), Tc(u, r.transform), wc(u, e, r, t), bc(u, r), t.animation && Xu(r, u, t), Lt("text", r.id + "", u, void 0, i);
  }
}
function jm(r, t) {
  if (r instanceof mt)
    return $S(r, t);
  if (r instanceof Be)
    return FO(r, t);
  if (r instanceof Va)
    return HO(r, t);
}
function GO(r, t, e) {
  var i = r.style;
  if (mw(i)) {
    var n = yw(r), a = e.shadowCache, o = a[n];
    if (!o) {
      var s = r.getGlobalScale(), u = s[0], l = s[1];
      if (!u || !l)
        return;
      var f = i.shadowOffsetX || 0, h = i.shadowOffsetY || 0, v = i.shadowBlur, c = Ea(i.shadowColor), d = c.opacity, p = c.color, g = v / 2 / u, m = v / 2 / l, y = g + " " + m;
      o = e.zrId + "-s" + e.shadowIdx++, e.defs[o] = Lt("filter", o, {
        id: o,
        x: "-100%",
        y: "-100%",
        width: "300%",
        height: "300%"
      }, [
        Lt("feDropShadow", "", {
          dx: f / u,
          dy: h / l,
          stdDeviation: y,
          "flood-color": p,
          "flood-opacity": d
        })
      ]), a[n] = o;
    }
    t.filter = _u(o);
  }
}
function qS(r, t, e, i) {
  var n = r[e], a, o = {
    gradientUnits: n.global ? "userSpaceOnUse" : "objectBoundingBox"
  };
  if (Cy(n))
    a = "linearGradient", o.x1 = n.x, o.y1 = n.y, o.x2 = n.x2, o.y2 = n.y2;
  else if (Ay(n))
    a = "radialGradient", o.cx = W(n.x, 0.5), o.cy = W(n.y, 0.5), o.r = W(n.r, 0.5);
  else
    return;
  for (var s = n.colorStops, u = [], l = 0, f = s.length; l < f; ++l) {
    var h = Hf(s[l].offset) * 100 + "%", v = s[l].color, c = Ea(v), d = c.color, p = c.opacity, g = {
      offset: h
    };
    g["stop-color"] = d, p < 1 && (g["stop-opacity"] = p), u.push(Lt("stop", l + "", g));
  }
  var m = Lt(a, "", o, u), y = xc(m), _ = i.gradientCache, S = _[y];
  S || (S = i.zrId + "-g" + i.gradientIdx++, _[y] = S, o.id = S, i.defs[S] = Lt(a, S, o, u)), t[e] = _u(S);
}
function KS(r, t, e, i) {
  var n = r.style[e], a = r.getBoundingRect(), o = {}, s = n.repeat, u = s === "no-repeat", l = s === "repeat-x", f = s === "repeat-y", h;
  if (My(n)) {
    var v = n.imageWidth, c = n.imageHeight, d = void 0, p = n.image;
    if (F(p) ? d = p : XS(p) ? d = p.src : ZS(p) && (d = p.toDataURL()), typeof Image > "u") {
      var g = "Image width/height must been given explictly in svg-ssr renderer.";
      Te(v, g), Te(c, g);
    } else if (v == null || c == null) {
      var m = function(D, M) {
        if (D) {
          var L = D.elm, I = v || M.width, P = c || M.height;
          D.tag === "pattern" && (l ? (P = 1, I /= a.width) : f && (I = 1, P /= a.height)), D.attrs.width = I, D.attrs.height = P, L && (L.setAttribute("width", I), L.setAttribute("height", P));
        }
      }, y = cv(d, null, r, function(D) {
        u || m(w, D), m(h, D);
      });
      y && y.width && y.height && (v = v || y.width, c = c || y.height);
    }
    h = Lt("image", "img", {
      href: d,
      width: v,
      height: c
    }), o.width = v, o.height = c;
  } else n.svgElement && (h = J(n.svgElement), o.width = n.svgWidth, o.height = n.svgHeight);
  if (h) {
    var _, S;
    u ? _ = S = 1 : l ? (S = 1, _ = o.width / a.width) : f ? (_ = 1, S = o.height / a.height) : o.patternUnits = "userSpaceOnUse", _ != null && !isNaN(_) && (o.width = _), S != null && !isNaN(S) && (o.height = S);
    var x = Ly(n);
    x && (o.patternTransform = x);
    var w = Lt("pattern", "", o, [h]), T = xc(w), C = i.patternCache, A = C[T];
    A || (A = i.zrId + "-p" + i.patternIdx++, C[T] = A, o.id = A, w = i.defs[A] = Lt("pattern", A, o, [h])), t[e] = _u(A);
  }
}
function UO(r, t, e) {
  var i = e.clipPathCache, n = e.defs, a = i[r.id];
  if (!a) {
    a = e.zrId + "-c" + e.clipPathIdx++;
    var o = {
      id: a
    };
    i[r.id] = a, n[a] = Lt("clipPath", a, o, [$S(r, e)]);
  }
  t["clip-path"] = _u(a);
}
function ty(r) {
  return document.createTextNode(r);
}
function Si(r, t, e) {
  r.insertBefore(t, e);
}
function ey(r, t) {
  r.removeChild(t);
}
function ry(r, t) {
  r.appendChild(t);
}
function QS(r) {
  return r.parentNode;
}
function JS(r) {
  return r.nextSibling;
}
function Cf(r, t) {
  r.textContent = t;
}
var iy = 58, WO = 120, YO = Lt("", "");
function Xh(r) {
  return r === void 0;
}
function Xe(r) {
  return r !== void 0;
}
function XO(r, t, e) {
  for (var i = {}, n = t; n <= e; ++n) {
    var a = r[n].key;
    a !== void 0 && (i[a] = n);
  }
  return i;
}
function ma(r, t) {
  var e = r.key === t.key, i = r.tag === t.tag;
  return i && e;
}
function eo(r) {
  var t, e = r.children, i = r.tag;
  if (Xe(i)) {
    var n = r.elm = US(i);
    if (Mc(YO, r), N(e))
      for (t = 0; t < e.length; ++t) {
        var a = e[t];
        a != null && ry(n, eo(a));
      }
    else Xe(r.text) && !$(r.text) && ry(n, ty(r.text));
  } else
    r.elm = ty(r.text);
  return r.elm;
}
function jS(r, t, e, i, n) {
  for (; i <= n; ++i) {
    var a = e[i];
    a != null && Si(r, eo(a), t);
  }
}
function gu(r, t, e, i) {
  for (; e <= i; ++e) {
    var n = t[e];
    if (n != null)
      if (Xe(n.tag)) {
        var a = QS(n.elm);
        ey(a, n.elm);
      } else
        ey(r, n.elm);
  }
}
function Mc(r, t) {
  var e, i = t.elm, n = r && r.attrs || {}, a = t.attrs || {};
  if (n !== a) {
    for (e in a) {
      var o = a[e], s = n[e];
      s !== o && (o === !0 ? i.setAttribute(e, "") : o === !1 ? i.removeAttribute(e) : e === "style" ? i.style.cssText = o : e.charCodeAt(0) !== WO ? i.setAttribute(e, o) : e === "xmlns:xlink" || e === "xmlns" ? i.setAttributeNS(MO, e, o) : e.charCodeAt(3) === iy ? i.setAttributeNS(CO, e, o) : e.charCodeAt(5) === iy ? i.setAttributeNS(GS, e, o) : i.setAttribute(e, o));
    }
    for (e in n)
      e in a || i.removeAttribute(e);
  }
}
function ZO(r, t, e) {
  for (var i = 0, n = 0, a = t.length - 1, o = t[0], s = t[a], u = e.length - 1, l = e[0], f = e[u], h, v, c, d; i <= a && n <= u; )
    o == null ? o = t[++i] : s == null ? s = t[--a] : l == null ? l = e[++n] : f == null ? f = e[--u] : ma(o, l) ? (nn(o, l), o = t[++i], l = e[++n]) : ma(s, f) ? (nn(s, f), s = t[--a], f = e[--u]) : ma(o, f) ? (nn(o, f), Si(r, o.elm, JS(s.elm)), o = t[++i], f = e[--u]) : ma(s, l) ? (nn(s, l), Si(r, s.elm, o.elm), s = t[--a], l = e[++n]) : (Xh(h) && (h = XO(t, i, a)), v = h[l.key], Xh(v) ? Si(r, eo(l), o.elm) : (c = t[v], c.tag !== l.tag ? Si(r, eo(l), o.elm) : (nn(c, l), t[v] = void 0, Si(r, c.elm, o.elm))), l = e[++n]);
  (i <= a || n <= u) && (i > a ? (d = e[u + 1] == null ? null : e[u + 1].elm, jS(r, d, e, n, u)) : gu(r, t, i, a));
}
function nn(r, t) {
  var e = t.elm = r.elm, i = r.children, n = t.children;
  r !== t && (Mc(r, t), Xh(t.text) ? Xe(i) && Xe(n) ? i !== n && ZO(e, i, n) : Xe(n) ? (Xe(r.text) && Cf(e, ""), jS(e, null, n, 0, n.length - 1)) : Xe(i) ? gu(e, i, 0, i.length - 1) : Xe(r.text) && Cf(e, "") : r.text !== t.text && (Xe(i) && gu(e, i, 0, i.length - 1), Cf(e, t.text)));
}
function $O(r, t) {
  if (ma(r, t))
    nn(r, t);
  else {
    var e = r.elm, i = QS(e);
    eo(t), i !== null && (Si(i, t.elm, JS(e)), gu(i, [r], 0, 0));
  }
  return t;
}
var qO = 0, KO = (function() {
  function r(t, e, i) {
    if (this.type = "svg", this.configLayer = QO(), this.storage = e, this._opts = i = O({}, i), this.root = t, this._id = "zr" + qO++, this._oldVNode = Xm(i.width, i.height), t && !i.ssr) {
      var n = this._viewport = document.createElement("div");
      n.style.cssText = "position:relative;overflow:hidden";
      var a = this._svgDom = this._oldVNode.elm = US("svg");
      Mc(null, this._oldVNode), n.appendChild(a), t.appendChild(n);
    }
    this.resize(i.width, i.height);
  }
  return r.prototype.getType = function() {
    return this.type;
  }, r.prototype.getViewportRoot = function() {
    return this._viewport;
  }, r.prototype.getViewportRootOffset = function() {
    var t = this.getViewportRoot();
    if (t)
      return {
        offsetLeft: t.offsetLeft || 0,
        offsetTop: t.offsetTop || 0
      };
  }, r.prototype.getSvgDom = function() {
    return this._svgDom;
  }, r.prototype.refresh = function() {
    if (this.root) {
      var t = this.renderToVNode({
        willUpdate: !0
      });
      t.attrs.style = "position:absolute;left:0;top:0;user-select:none", $O(this._oldVNode, t), this._oldVNode = t;
    }
  }, r.prototype.renderOneToVNode = function(t) {
    return jm(t, Yh(this._id));
  }, r.prototype.renderToVNode = function(t) {
    t = t || {};
    var e = this.storage.getDisplayList(!0), i = this._width, n = this._height, a = Yh(this._id);
    a.animation = t.animation, a.willUpdate = t.willUpdate, a.compress = t.compress, a.emphasis = t.emphasis, a.ssr = this._opts.ssr;
    var o = [], s = this._bgVNode = JO(i, n, this._backgroundColor, a);
    s && o.push(s);
    var u = t.compress ? null : this._mainVNode = Lt("g", "main", {}, []);
    this._paintList(e, a, u ? u.children : o), u && o.push(u);
    var l = Y(ot(a.defs), function(v) {
      return a.defs[v];
    });
    if (l.length && o.push(Lt("defs", "defs", {}, l)), t.animation) {
      var f = IO(a.cssNodes, a.cssAnims, { newline: !0 });
      if (f) {
        var h = Lt("style", "stl", {}, [], f);
        o.push(h);
      }
    }
    return Xm(i, n, o, t.useViewBox);
  }, r.prototype.renderToString = function(t) {
    return t = t || {}, xc(this.renderToVNode({
      animation: W(t.cssAnimation, !0),
      emphasis: W(t.cssEmphasis, !0),
      willUpdate: !1,
      compress: !0,
      useViewBox: W(t.useViewBox, !0)
    }), { newline: !0 });
  }, r.prototype.setBackgroundColor = function(t) {
    this._backgroundColor = t;
  }, r.prototype.getSvgRoot = function() {
    return this._mainVNode && this._mainVNode.elm;
  }, r.prototype._paintList = function(t, e, i) {
    for (var n = t.length, a = [], o = 0, s, u, l = 0, f = 0; f < n; f++) {
      var h = t[f];
      if (!h.invisible) {
        var v = h.__clipPaths, c = v && v.length || 0, d = u && u.length || 0, p = void 0;
        for (p = Math.max(c - 1, d - 1); p >= 0 && !(v && u && v[p] === u[p]); p--)
          ;
        for (var g = d - 1; g > p; g--)
          o--, s = a[o - 1];
        for (var m = p + 1; m < c; m++) {
          var y = {};
          UO(v[m], y, e);
          var _ = Lt("g", "clip-g-" + l++, y, []);
          (s ? s.children : i).push(_), a[o++] = _, s = _;
        }
        u = v;
        var S = jm(h, e);
        S && (s ? s.children : i).push(S);
      }
    }
  }, r.prototype.resize = function(t, e) {
    var i = this._opts, n = this.root, a = this._viewport;
    if (t != null && (i.width = t), e != null && (i.height = e), n && a && (a.style.display = "none", t = Xp(n, 0, i), e = Xp(n, 1, i), a.style.display = ""), this._width !== t || this._height !== e) {
      if (this._width = t, this._height = e, a) {
        var o = a.style;
        o.width = t + "px", o.height = e + "px";
      }
      if (iv(this._backgroundColor))
        this.refresh();
      else {
        var s = this._svgDom;
        s && (s.setAttribute("width", t), s.setAttribute("height", e));
        var u = this._bgVNode && this._bgVNode.elm;
        u && (u.setAttribute("width", t), u.setAttribute("height", e));
      }
    }
  }, r.prototype.getWidth = function() {
    return this._width;
  }, r.prototype.getHeight = function() {
    return this._height;
  }, r.prototype.dispose = function() {
    this.root && (this.root.innerHTML = ""), this._svgDom = this._viewport = this.storage = this._oldVNode = this._bgVNode = this._mainVNode = null;
  }, r.prototype.clear = function() {
    this._svgDom && (this._svgDom.innerHTML = null), this._oldVNode = null;
  }, r.prototype.toDataURL = function(t) {
    var e = this.renderToString(), i = "data:image/svg+xml;";
    return t ? (e = Sw(e), e && i + "base64," + e) : i + "charset=UTF-8," + encodeURIComponent(e);
  }, r;
})();
function QO(r) {
  return function() {
  };
}
function JO(r, t, e, i) {
  var n;
  if (e && e !== "none")
    if (n = Lt("rect", "bg", {
      width: r,
      height: t,
      x: "0",
      y: "0"
    }), Dy(e))
      qS({ fill: e }, n.attrs, "fill", i);
    else if (iv(e))
      KS({
        style: {
          fill: e
        },
        dirty: Pt,
        getBoundingRect: function() {
          return { width: r, height: t };
        }
      }, n.attrs, "fill", i);
    else {
      var a = Ea(e), o = a.color, s = a.opacity;
      n.attrs.fill = o, s < 1 && (n.attrs["fill-opacity"] = s);
    }
  return n;
}
function jO(r) {
  r.registerPainter("svg", KO);
}
kv("FR", tx);
Sr([IP, xR, $R, wE, YE, cO, yO, jO]);
function tk(r, t, e = "en", i = "#edf2f7") {
  const n = [...r.signals].sort((a, o) => o.count - a.count);
  return [
    {
      grid: { left: 48, right: 16, bottom: 80, top: 24 },
      xAxis: { type: "category", data: r.daily.map((a) => a.date) },
      yAxis: { type: "value", minInterval: 1 },
      dataZoom: [{ type: "slider", bottom: 8 }, { type: "inside" }],
      series: [{ type: "bar", name: $u(e, "Emissions"), data: r.daily.map((a) => a.count), itemStyle: { color: t } }]
    },
    {
      grid: { left: 16, right: 32, bottom: 40, top: 16, containLabel: !0 },
      xAxis: { type: "value", minInterval: 1 },
      yAxis: {
        type: "category",
        inverse: !0,
        axisLabel: { width: 130, overflow: "truncate" },
        data: n.map((a) => `${a.label} (v${a.version})`)
      },
      dataZoom: n.length > 8 ? [{ type: "slider", yAxisIndex: 0, right: 0, startValue: 0, endValue: 7 }] : [],
      series: [{ type: "bar", name: $u(e, "Emissions"), data: n.map((a) => a.count), itemStyle: { color: t }, label: { show: !0, position: "right" } }]
    },
    {
      grid: { left: 42, right: 12, bottom: 80, top: 16 },
      xAxis: { type: "category", data: Array.from({ length: 24 }, (a, o) => `${o} h`), splitArea: { show: !1 } },
      yAxis: { type: "category", data: Array.from({ length: 7 }, (a, o) => new Intl.DateTimeFormat(e, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + o)))), inverse: !0 },
      visualMap: { min: 0, max: Math.max(1, ...(r.heatmap ?? []).map((a) => a.count)), calculable: !1, orient: "horizontal", left: "center", bottom: 4, inRange: { color: [i, t] } },
      series: [{ type: "heatmap", name: $u(e, "Emissions"), data: (r.heatmap ?? []).map((a) => [a.hour, a.weekday - 1, a.count]) }]
    }
  ];
}
function rk(r, t, e, i = "en") {
  const n = e.getPropertyValue("--primary-color").trim() || "#6750a4", a = e.getPropertyValue("--ha-card-background").trim() || e.getPropertyValue("--card-background-color").trim() || "#edf2f7", o = e.getPropertyValue("--primary-text-color").trim() || "#333", s = [];
  try {
    return tk(t, n, i, a).forEach((u, l) => {
      const f = r.querySelectorAll(".chart")[l], h = f.getBoundingClientRect(), v = gI(f, void 0, {
        locale: i.toUpperCase(),
        renderer: "svg",
        width: h.width || f.clientWidth || 600,
        height: h.height || 320
      });
      s.push(v), v.setOption({
        ...u,
        animation: !1,
        textStyle: { color: o },
        aria: { enabled: !0 },
        tooltip: { trigger: "item", renderMode: "richText", confine: !0 }
      });
    }), s;
  } catch (u) {
    throw s.forEach((l) => l.dispose()), u;
  }
}
export {
  tk as chartOptions,
  rk as renderCharts
};

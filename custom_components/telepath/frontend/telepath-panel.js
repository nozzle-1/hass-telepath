import { t as Q, l as ot } from "./localize-62s87Pb1.js";
const T = globalThis, B = T.ShadowRoot && (T.ShadyCSS === void 0 || T.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, U = /* @__PURE__ */ Symbol(), I = /* @__PURE__ */ new WeakMap();
let tt = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== U) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (B && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = I.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && I.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const lt = (n) => new tt(typeof n == "string" ? n : n + "", void 0, U), et = (n, ...t) => {
  const e = n.length === 1 ? n[0] : t.reduce((i, s, a) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[a + 1], n[0]);
  return new tt(e, n, U);
}, ct = (n, t) => {
  if (B) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = T.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, n.appendChild(i);
  }
}, L = B ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return lt(e);
})(n) : n;
const { is: ht, defineProperty: dt, getOwnPropertyDescriptor: pt, getOwnPropertyNames: ut, getOwnPropertySymbols: gt, getPrototypeOf: vt } = Object, D = globalThis, F = D.trustedTypes, mt = F ? F.emptyScript : "", ft = D.reactiveElementPolyfillSupport, A = (n, t) => n, H = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? mt : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, t) {
  let e = n;
  switch (t) {
    case Boolean:
      e = n !== null;
      break;
    case Number:
      e = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(n);
      } catch {
        e = null;
      }
  }
  return e;
} }, it = (n, t) => !ht(n, t), V = { attribute: !0, type: String, converter: H, reflect: !1, useDefault: !1, hasChanged: it };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), D.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let x = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = V) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && dt(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: a } = pt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: s, set(r) {
      const c = s?.call(this);
      a?.call(this, r), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? V;
  }
  static _$Ei() {
    if (this.hasOwnProperty(A("elementProperties"))) return;
    const t = vt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(A("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(A("properties"))) {
      const e = this.properties, i = [...ut(e), ...gt(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(L(s));
    } else t !== void 0 && e.push(L(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ct(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : H).toAttribute(e, i.type);
      this._$Em = t, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), r = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : H;
      this._$Em = s;
      const c = r.fromAttribute(e, a.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, a) {
    if (t !== void 0) {
      const r = this.constructor;
      if (s === !1 && (a = this[t]), i ??= r.getPropertyOptions(t), !((i.hasChanged ?? it)(a, e) || i.useDefault && i.reflect && a === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: a }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), a !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, a] of i) {
        const { wrapped: r } = a, c = this[s];
        r !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, a, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[A("elementProperties")] = /* @__PURE__ */ new Map(), x[A("finalized")] = /* @__PURE__ */ new Map(), ft?.({ ReactiveElement: x }), (D.reactiveElementVersions ??= []).push("2.1.2");
const N = globalThis, W = (n) => n, P = N.trustedTypes, Y = P ? P.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, st = "$lit$", m = `lit$${Math.random().toFixed(9).slice(2)}$`, at = "?" + m, bt = `<${at}>`, y = document, z = () => y.createComment(""), S = (n) => n === null || typeof n != "object" && typeof n != "function", q = Array.isArray, yt = (n) => q(n) || typeof n?.[Symbol.iterator] == "function", O = `[ 	
\f\r]`, k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, X = /-->/g, K = />/g, f = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Z = /'/g, J = /"/g, rt = /^(?:script|style|textarea|title)$/i, xt = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), l = xt(1), w = /* @__PURE__ */ Symbol.for("lit-noChange"), u = /* @__PURE__ */ Symbol.for("lit-nothing"), G = /* @__PURE__ */ new WeakMap(), b = y.createTreeWalker(y, 129);
function nt(n, t) {
  if (!q(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Y !== void 0 ? Y.createHTML(t) : t;
}
const $t = (n, t) => {
  const e = n.length - 1, i = [];
  let s, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = k;
  for (let c = 0; c < e; c++) {
    const o = n[c];
    let h, p, d = -1, g = 0;
    for (; g < o.length && (r.lastIndex = g, p = r.exec(o), p !== null); ) g = r.lastIndex, r === k ? p[1] === "!--" ? r = X : p[1] !== void 0 ? r = K : p[2] !== void 0 ? (rt.test(p[2]) && (s = RegExp("</" + p[2], "g")), r = f) : p[3] !== void 0 && (r = f) : r === f ? p[0] === ">" ? (r = s ?? k, d = -1) : p[1] === void 0 ? d = -2 : (d = r.lastIndex - p[2].length, h = p[1], r = p[3] === void 0 ? f : p[3] === '"' ? J : Z) : r === J || r === Z ? r = f : r === X || r === K ? r = k : (r = f, s = void 0);
    const v = r === f && n[c + 1].startsWith("/>") ? " " : "";
    a += r === k ? o + bt : d >= 0 ? (i.push(h), o.slice(0, d) + st + o.slice(d) + m + v) : o + m + (d === -2 ? c : v);
  }
  return [nt(n, a + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class C {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let a = 0, r = 0;
    const c = t.length - 1, o = this.parts, [h, p] = $t(t, e);
    if (this.el = C.createElement(h, i), b.currentNode = this.el.content, e === 2 || e === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = b.nextNode()) !== null && o.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(st)) {
          const g = p[r++], v = s.getAttribute(d).split(m), M = /([.?@])?(.*)/.exec(g);
          o.push({ type: 1, index: a, name: M[2], strings: v, ctor: M[1] === "." ? _t : M[1] === "?" ? kt : M[1] === "@" ? At : R }), s.removeAttribute(d);
        } else d.startsWith(m) && (o.push({ type: 6, index: a }), s.removeAttribute(d));
        if (rt.test(s.tagName)) {
          const d = s.textContent.split(m), g = d.length - 1;
          if (g > 0) {
            s.textContent = P ? P.emptyScript : "";
            for (let v = 0; v < g; v++) s.append(d[v], z()), b.nextNode(), o.push({ type: 2, index: ++a });
            s.append(d[g], z());
          }
        }
      } else if (s.nodeType === 8) if (s.data === at) o.push({ type: 2, index: a });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(m, d + 1)) !== -1; ) o.push({ type: 7, index: a }), d += m.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = y.createElement("template");
    return i.innerHTML = t, i;
  }
}
function _(n, t, e = n, i) {
  if (t === w) return t;
  let s = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const a = S(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(n), s._$AT(n, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = s : e._$Cl = s), s !== void 0 && (t = _(n, s._$AS(n, t.values), s, i)), t;
}
class wt {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, s = (t?.creationScope ?? y).importNode(e, !0);
    b.currentNode = s;
    let a = b.nextNode(), r = 0, c = 0, o = i[0];
    for (; o !== void 0; ) {
      if (r === o.index) {
        let h;
        o.type === 2 ? h = new E(a, a.nextSibling, this, t) : o.type === 1 ? h = new o.ctor(a, o.name, o.strings, this, t) : o.type === 6 && (h = new zt(a, this, t)), this._$AV.push(h), o = i[++c];
      }
      r !== o?.index && (a = b.nextNode(), r++);
    }
    return b.currentNode = y, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class E {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = _(this, t, e), S(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== w && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : yt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== u && S(this._$AH) ? this._$AA.nextSibling.data = t : this.T(y.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = C.createElement(nt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const a = new wt(s, this), r = a.u(this.options);
      a.p(e), this.T(r), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = G.get(t.strings);
    return e === void 0 && G.set(t.strings, e = new C(t)), e;
  }
  k(t) {
    q(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const a of t) s === e.length ? e.push(i = new E(this.O(z()), this.O(z()), this, this.options)) : i = e[s], i._$AI(a), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = W(t).nextSibling;
      W(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class R {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, a) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(t, e = this, i, s) {
    const a = this.strings;
    let r = !1;
    if (a === void 0) t = _(this, t, e, 0), r = !S(t) || t !== this._$AH && t !== w, r && (this._$AH = t);
    else {
      const c = t;
      let o, h;
      for (t = a[0], o = 0; o < a.length - 1; o++) h = _(this, c[i + o], e, o), h === w && (h = this._$AH[o]), r ||= !S(h) || h !== this._$AH[o], h === u ? t = u : t !== u && (t += (h ?? "") + a[o + 1]), this._$AH[o] = h;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class _t extends R {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class kt extends R {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class At extends R {
  constructor(t, e, i, s, a) {
    super(t, e, i, s, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = _(this, t, e, 0) ?? u) === w) return;
    const i = this._$AH, s = t === u && i !== u || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== u && (i === u || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class zt {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    _(this, t);
  }
}
const St = N.litHtmlPolyfillSupport;
St?.(C, E), (N.litHtmlVersions ??= []).push("3.3.3");
const Ct = (n, t, e) => {
  const i = e?.renderBefore ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = e?.renderBefore ?? null;
    i._$litPart$ = s = new E(t.insertBefore(z(), a), a, void 0, e ?? {});
  }
  return s._$AI(n), s;
};
const j = globalThis;
class $ extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ct(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return w;
  }
}
$._$litElement$ = !0, $.finalized = !0, j.litElementHydrateSupport?.({ LitElement: $ });
const Et = j.litElementPolyfillSupport;
Et?.({ LitElement: $ });
(j.litElementVersions ??= []).push("4.2.2");
class Mt extends $ {
  constructor() {
    super(...arguments), this.language = "en", this.error = "", this.loading = !0, this.charts = [], this.revision = 0;
  }
  static {
    this.properties = { theme: { attribute: !1 }, data: { attribute: !1 }, error: { state: !0 }, loading: { state: !0 }, language: { attribute: !1 } };
  }
  t(t) {
    return Q(this.language, t);
  }
  static {
    this.styles = et`
    :host { display: block; min-width: 0; }
    .chart { width: 100%; height: 320px; }
    section { border: 1px solid var(--divider-color, #ddd); border-radius: var(--ha-card-border-radius, 12px); background: var(--ha-card-background, var(--card-background-color)); padding: var(--ha-space-4, 16px); margin: var(--ha-space-4, 16px) 0; }
    h3 { margin: 0 0 8px; font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); }
    p { color: var(--secondary-text-color); }
  `;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.revision++, this.dispose();
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate("data");
  }
  dispose() {
    this.observer?.disconnect(), cancelAnimationFrame(this.resizeFrame ?? 0), this.charts.forEach((t) => t.dispose()), this.charts = [];
  }
  willUpdate() {
    this.lang = this.language;
  }
  updated(t) {
    (t.has("data") || t.has("language") || t.has("theme")) && this.draw();
  }
  async draw() {
    const t = ++this.revision;
    if (this.dispose(), !!this.data) {
      this.loading = !0, this.error = "";
      try {
        const { renderCharts: e } = await import("./statistics-engine-Zagbobxf.js");
        if (!this.isConnected || t !== this.revision) return;
        const i = Array.from(this.shadowRoot.querySelectorAll(".chart")), s = () => {
          if (!(!this.isConnected || t !== this.revision) && !i.some((a) => a.getBoundingClientRect().width <= 0))
            try {
              this.charts.length ? this.charts.forEach((a) => a.resize()) : this.charts = e(this.shadowRoot, this.data, getComputedStyle(this), this.language), this.loading = !1, this.error = "";
            } catch {
              this.dispose(), this.loading = !1, this.error = "Charts unavailable. The tables below remain available.";
            }
        };
        typeof ResizeObserver < "u" && (this.observer = new ResizeObserver(() => {
          cancelAnimationFrame(this.resizeFrame ?? 0), this.resizeFrame = requestAnimationFrame(s);
        }), i.forEach((a) => this.observer.observe(a))), this.resizeFrame = requestAnimationFrame(s);
      } catch {
        t === this.revision && (this.dispose(), this.loading = !1, this.error = "Charts unavailable. The tables below remain available.");
      }
    }
  }
  render() {
    return l`<p role="status">${this.t(this.error) || (this.loading ? this.t("Loading charts…") : "")}</p>
      ${this.error ? l`<button @click=${() => this.draw()}>${this.t("Retry charts")}</button>` : ""}
      <section><h3>${this.t("Emissions over time")}</h3><p>${this.t("Drag the slider to zoom into the period.")}</p><div class="chart" data-chart="daily" role="img" aria-label=${this.t("Daily emissions, values in the table below")}></div></section>
      <section><h3>${this.t("Most frequent signals")}</h3><div class="chart" data-chart="ranking" role="img" aria-label=${this.t("Ranking by historical definition, values in the table below")}></div></section>
      <section><h3>${this.t("Weekly rhythm")}</h3><p>${this.t("Local hours; repeated hours are added together.")}</p><div class="chart" data-chart="heatmap" role="img" aria-label=${this.t("Heatmap by day and hour, values in the table below")}></div></section>`;
  }
}
customElements.define("telepath-statistics-charts", Mt);
function Tt() {
  const n = crypto.getRandomValues(new Uint8Array(16));
  n[6] = n[6] & 15 | 64, n[8] = n[8] & 63 | 128;
  const t = Array.from(
    n,
    (e) => e.toString(16).padStart(2, "0")
  ).join("");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
class Pt extends $ {
  constructor() {
    super(...arguments), this.historyBusy = !1, this.historyMessage = "", this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.canSend = !0, this.participants = [], this.activeTab = "send", this.statisticsMessage = "", this.statisticsBusy = !1, this.statisticsRequest = 0, this.duplicating = !1, this.categoriesOpen = !1, this.saving = !1, this.dragTouchMove = {
      passive: !1,
      handleEvent: (t) => {
        this.drag && t.preventDefault();
      }
    }, this.editorMessage = "", this.status = "", this.busy = !1, this.generation = 0, this.catalogue = [], this.categories = [], this.preferences = {
      favorites: [],
      send_category: "all",
      favorites_only: !1
    }, this.preferencesBusy = !1, this.preferencesMessage = "", this.feedback = {}, this.authorized = !1, this.intensities = {}, this.backupActive = !1, this.startPanelTouch = (t) => {
      this.touchPosition = t.touches.length === 1 ? { x: t.touches[0].clientX, y: t.touches[0].clientY } : void 0;
    }, this.movePanelTouch = (t) => {
      if (t.touches.length !== 1 || !this.touchPosition) return;
      const e = t.touches[0], i = this.touchPosition.y - e.clientY, s = this.touchPosition.x - e.clientX;
      this.touchPosition = { x: e.clientX, y: e.clientY }, Math.abs(i) > Math.abs(s) && this.containPanelScroll(t, i);
    }, this.wheelPanel = (t) => {
      !t.ctrlKey && Math.abs(t.deltaY) > Math.abs(t.deltaX) && this.containPanelScroll(t, t.deltaY);
    }, this.updatePanelHeight = () => {
      cancelAnimationFrame(this.heightFrame ?? 0), this.heightFrame = requestAnimationFrame(() => {
        const t = window.visualViewport, e = Math.max(
          0,
          this.getBoundingClientRect().top + window.scrollY
        ), s = `${Math.max(
          0,
          (t?.height ?? window.innerHeight) - e
        )}px`;
        this.style.getPropertyValue("--telepath-panel-height") !== s && this.style.setProperty("--telepath-panel-height", s);
      });
    };
  }
  static {
    this.properties = {
      historyBusy: { state: !0 },
      historyMessage: { state: !0 },
      debugOpen: { state: !0 },
      debugBusy: { state: !0 },
      debugMessage: { state: !0 },
      activeTab: { state: !0 },
      statistics: { state: !0 },
      statisticsMessage: { state: !0 },
      statisticsBusy: { state: !0 },
      hass: { attribute: !1 },
      status: { state: !0 },
      busy: { state: !0 },
      catalogue: { state: !0 },
      categories: { state: !0 },
      preferences: { state: !0 },
      preferencesBusy: { state: !0 },
      preferencesMessage: { state: !0 },
      feedback: { state: !0 },
      authorized: { state: !0 },
      intensities: { state: !0 },
      editing: { state: !0 },
      categoryEditing: { state: !0 },
      categoriesOpen: { state: !0 },
      saving: { state: !0 },
      drag: { state: !0 },
      dropTarget: { state: !0 },
      dropCategory: { state: !0 },
      editorMessage: { state: !0 }
    };
  }
  cancelPendingDrag() {
    this.pendingDrag && clearTimeout(this.pendingDrag.timer), this.pendingDrag = void 0;
  }
  containPanelScroll(t, e) {
    if (!(!e || !t.cancelable)) {
      for (const i of t.composedPath()) {
        if (i === this) break;
        if (!(i instanceof HTMLElement) || !/^(auto|scroll)$/.test(getComputedStyle(i).overflowY))
          continue;
        const s = i.scrollHeight - i.clientHeight;
        if (s > 0 && (e < 0 ? i.scrollTop > 0 : i.scrollTop < s - 1))
          return;
      }
      t.preventDefault();
    }
  }
  static {
    this.styles = et`
    /* Fill the visible space below the panel's actual position in Home Assistant. */
    :host {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      width: 100%;
      min-width: 0;
      height: var(--telepath-panel-height, 100dvh);
      overflow: hidden;
      overscroll-behavior: none;
      overflow-wrap: anywhere;
      color: var(--primary-text-color, #23343b);
      background: var(--primary-background-color, #f5f7f8);
      min-height: 0;
      --accent: var(--primary-color, #007d83);
    }
    * {
      box-sizing: border-box;
    }
    [hidden] {
      display: none !important;
    }
    header {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      height: var(--header-height, 56px);
      padding: 0 max(12px, env(safe-area-inset-right, 0px)) 0
        max(4px, env(safe-area-inset-left, 0px));
      background: var(--card-background-color, white);
      border-bottom: 1px solid var(--divider-color, #dce5e7);
    }
    header > div {
      min-width: 0;
    }
    header button {
      flex-shrink: 0;
      border: 0;
      background: transparent;
    }
    .menu-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      padding: 12px;
    }
    .menu-button svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    header span {
      font-size: var(--ha-font-size-s, 12px);
      color: var(--secondary-text-color, #627780);
    }
    h1 {
      font-size: 1.3rem;
      line-height: 1;
      letter-spacing: -0.03em;
      margin: 0;
    }
    main {
      min-height: 0;
      min-width: 0;
      width: 100%;
      /* Keep a scroll container even on short tabs (Send / Advanced), so
         touch scrolling cannot pan the surrounding Home Assistant page. */
      overflow-x: hidden;
      overflow-y: scroll;
      overscroll-behavior-y: none;
      scroll-padding-block: 20px;
      padding: 12px max(16px, env(safe-area-inset-right, 0px)) 24px
        max(16px, env(safe-area-inset-left, 0px));
    }
    h2 {
      font-size: clamp(1.5rem, 3vw, 2rem);
      letter-spacing: -0.035em;
      margin: 8px 0;
    }
    h3 {
      font-size: 1.05rem;
    }
    p {
      line-height: 1.6;
    }
    button {
      min-width: 44px;
      min-height: 44px;
      font: inherit;
      padding: 10px 16px;
      cursor: pointer;
      color: inherit;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 12px;
      transition:
        background 0.15s,
        border-color 0.15s;
    }
    button:hover:not(:disabled) {
      border-color: var(--accent);
      background: color-mix(
        in srgb,
        var(--accent) 8%,
        var(--card-background-color, white)
      );
    }
    button.primary {
      background: var(--accent);
      color: var(--text-primary-color, white);
      border-color: var(--accent);
      font-weight: 600;
    }
    button.primary:hover:not(:disabled) {
      background: var(--accent);
      filter: brightness(0.94);
    }
    button:disabled {
      cursor: default;
      opacity: 0.55;
    }
    :is(button, input, textarea, select, summary):focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 3px;
    }
    .header-actions {
      margin-inline-start: auto;
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .connection-indicator {
      display: grid;
      place-items: center;
      width: 32px;
      height: 44px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }
    .status-dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--warning-color, #b97819);
    }
    .status-dot[data-ready="true"] {
      background: var(--success-color, #25866b);
    }
    .refresh {
      display: grid;
      place-items: center;
      width: 44px;
      padding: 10px;
      background: transparent;
      border-color: transparent;
    }
    .refresh svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    [role="tabpanel"],
    .statistics-content {
      min-width: 0;
    }
    nav {
      min-width: 0;
      display: flex;
      justify-content: center;
      gap: var(--ha-space-2, 8px);
      padding: 8px max(12px, env(safe-area-inset-right, 0px))
        max(8px, env(safe-area-inset-bottom, 0px))
        max(12px, env(safe-area-inset-left, 0px));
      border-top: 1px solid var(--divider-color, #dce5e7);
      background: var(--card-background-color, white);
      box-shadow: 0 -4px 20px #00000006;
      z-index: 1;
    }
    nav button {
      flex: 1;
      min-width: 0;
      max-width: 240px;
      min-height: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      font-size: 0.75rem;
      background: transparent;
      border-color: transparent;
      color: var(--secondary-text-color, #627780);
      font-weight: 600;
    }
    nav svg {
      display: block;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    nav button[aria-selected="true"] {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 10%, transparent);
    }
    .page-heading {
      padding-top: 16px;
    }
    .page-heading p {
      color: var(--secondary-text-color, #627780);
      margin: 8px 0;
    }
    .eyebrow {
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .heading-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    form {
      min-width: 0;
      margin: 20px 0;
      padding: 16px;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    form label {
      min-width: 0;
      display: grid;
      gap: 8px;
      margin: 12px 0;
      font-size: var(--ha-font-size-m, 14px);
    }
    input,
    textarea,
    select {
      box-sizing: border-box;
      min-width: 0;
      max-width: 100%;
      width: 100%;
      min-height: 44px;
      font: inherit;
      color: inherit;
      background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 10px;
      padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
    }
    textarea {
      min-height: 100px;
      resize: vertical;
    }
    .statistics {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      align-items: end;
    }
    .statistics label {
      margin: 0;
    }
    .statistics button,
    .heading-actions > button {
      width: 100%;
    }
    .signals {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
      gap: var(--ha-space-3, 12px);
      margin: 16px 0;
    }
    article {
      min-width: 0;
      padding: var(--ha-space-4, 16px);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--card-background-color, white);
    }
    .signals > article {
      padding: 12px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .signals .preview {
      margin: 6px 0 0;
      font-size: var(--ha-font-size-s, 12px);
      line-height: 1.4;
    }
    .signals .signal-title {
      margin: 0;
      font-size: var(--ha-font-size-l, 16px);
    }
    .signals label {
      display: grid;
      gap: 4px;
      margin-top: 10px;
      font-size: var(--ha-font-size-s, 12px);
    }
    article.drop-target {
      outline: 3px solid var(--accent);
    }
    .send {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      width: 100%;
      text-align: left;
      font-weight: 600;
      font-size: var(--ha-font-size-l, 16px);
      padding: 0;
      border-color: transparent;
    }
    .send ha-icon,
    .signal-heading ha-icon {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 25%, #000);
      --mdc-icon-size: 20px;
      width: 20px;
      height: 20px;
      padding: 8px;
      border-radius: 10px;
      box-sizing: content-box;
    }
    .signal-heading {
      display: flex;
      gap: var(--ha-space-3, 12px);
      align-items: center;
    }
    .card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2, 8px);
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid var(--divider-color, #dce5e7);
    }
    .card-actions button {
      padding: 8px 12px;
      font-size: var(--ha-font-size-m, 14px);
    }
    .card-actions p {
      width: 100%;
      margin: 4px 0;
      font-size: var(--ha-font-size-s, 12px);
      color: var(--secondary-text-color, #627780);
    }
    .preview {
      font-size: var(--ha-font-size-m, 14px);
      color: var(--secondary-text-color, #627780);
      overflow-wrap: anywhere;
    }
    .feedback {
      font-size: var(--ha-font-size-m, 14px);
      padding: 12px;
      border-radius: 12px;
      background: var(--secondary-background-color, #eaf0f1);
    }
    .notice {
      color: var(--secondary-text-color, #627780);
      font-size: var(--ha-font-size-s, 12px);
    }
    details {
      padding: var(--ha-space-4, 16px);
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 16px;
    }
    summary {
      cursor: pointer;
      min-height: 32px;
      font-weight: 600;
    }
    details article {
      margin-top: 12px;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .metrics article {
      padding: 12px;
    }
    .metrics span {
      display: block;
      color: var(--secondary-text-color, #627780);
      font-size: var(--ha-font-size-s, 12px);
    }
    .metrics strong {
      display: block;
      color: var(--accent);
      font-size: clamp(1.4rem, 5vw, 2rem);
      margin-top: 8px;
    }
    .table-scroll {
      width: 100%;
      max-width: 100%;
      overflow: auto;
      overscroll-behavior-x: contain;
      border: 1px solid var(--divider-color, #dce5e7);
      border-radius: 16px;
      background: var(--card-background-color, white);
    }
    .daily-table {
      max-height: 360px;
    }
    table {
      min-width: 520px;
      width: 100%;
      border-collapse: collapse;
      font-size: var(--ha-font-size-m, 14px);
    }
    caption {
      text-align: left;
      padding: 16px;
      color: var(--secondary-text-color, #627780);
    }
    th,
    td {
      padding: var(--ha-space-4, 16px);
      text-align: left;
      border-bottom: 1px solid var(--divider-color, #dce5e7);
      overflow-wrap: anywhere;
    }
    meter {
      width: 100%;
      min-width: 64px;
      accent-color: var(--accent);
    }
    .empty-state {
      text-align: center;
      padding: 40px 24px;
      border: 1px dashed var(--divider-color, #dce5e7);
      border-radius: var(--ha-card-border-radius, 12px);
      color: var(--secondary-text-color, #627780);
    }
    nav {
      gap: 2px;
    }
    nav button {
      padding: 8px 6px;
    }
    @media (min-width: 700px) {
      main {
        padding: var(--ha-space-4, 16px) 32px 32px;
      }
      form {
        padding: 24px;
      }
      .statistics {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
      }
      .statistics button,
      .heading-actions > button {
        width: auto;
      }
      .metrics {
        gap: 16px;
      }
      .metrics article {
        padding: var(--ha-space-4, 16px);
      }
    }

    :host {
      font-family: var(
        --ha-font-family-body,
        var(--paper-font-body1_-_font-family, Roboto, sans-serif)
      );
      --accent: var(--primary-color, #03a9f4);
    }
    h1,
    h2,
    h3 {
      font-family: var(--ha-font-family-heading, inherit);
      letter-spacing: normal;
      font-weight: var(--ha-font-weight-medium, 500);
    }
    h2 {
      font-size: var(--ha-font-size-xl, 20px);
    }
    header {
      background: var(
        --app-header-background-color,
        var(--primary-background-color)
      );
      color: var(--app-header-text-color, var(--primary-text-color));
    }
    .page-heading {
      margin-bottom: 24px;
    }
    .eyebrow {
      display: none;
    }
    button {
      border-radius: var(--ha-button-border-radius, 20px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    article,
    details,
    form,
    .table-scroll {
      border-radius: var(--ha-card-border-radius, 12px);
      border-width: var(--ha-card-border-width, 1px);
      border-color: var(--ha-card-border-color, var(--divider-color));
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .signals {
      gap: 16px;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
      margin: 20px 0 28px;
    }
    .signals > article {
      position: relative;
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .favorite {
      position: absolute;
      inset-inline-end: 8px;
      top: 16px;
      padding: 8px;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 24px;
    }
    .favorite[aria-pressed="true"] {
      color: var(--accent);
    }
    .signals small {
      color: var(--secondary-text-color);
    }
    input,
    textarea,
    select {
      border-radius: var(--ha-border-radius-sm, 8px);
      background: var(--input-fill-color, var(--secondary-background-color));
      border-color: var(
        --input-outlined-idle-border-color,
        var(--divider-color)
      );
    }
    .category-list {
      margin-top: 16px;
    }
    .category-row {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-top: 1px solid var(--divider-color);
    }
    .category-row > span {
      flex: 1;
    }
    .category-row small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .category-row ha-icon {
      color: var(--secondary-text-color);
    }
    details + details,
    .statistics-details {
      margin-top: 24px;
    }
    .statistics {
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      align-items: end;
    }
    .statistics button {
      width: auto;
    }
    dialog {
      color: var(--primary-text-color);
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
      border: 0;
      border-radius: var(--ha-dialog-border-radius, 16px);
      padding: 0;
      width: min(560px, calc(100vw - 32px));
      max-height: calc(100dvh - 48px);
      overflow: auto;
      box-shadow: var(--ha-dialog-box-shadow, 0 12px 48px rgb(0 0 0 / 28%));
    }
    dialog::backdrop {
      background: var(--mdc-dialog-scrim-color, rgb(0 0 0 / 45%));
    }
    dialog form {
      margin: 0;
      border: 0;
      padding: 24px;
      box-shadow: none;
    }
    .dialog-heading {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 20px;
    }
    .dialog-heading h2 {
      flex: 1;
      margin: 0;
      font-size: 22px;
    }
    .dialog-heading button {
      border: 0;
      background: transparent;
      width: 44px;
      height: 44px;
      padding: 0;
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 24px;
    }
    [role="status"]:empty {
      display: none;
    }
    @media (max-width: 599px) {
      main {
        padding-inline: 16px;
      }
      .heading-actions > button {
        width: auto;
      }
      dialog form {
        padding: var(--ha-space-4, 16px);
      }
    }

    .send-page-heading {
      padding-top: 8px;
      margin-bottom: 24px;
    }
    .send-page-heading p {
      margin: 8px 0 0;
      font-size: 14px;
    }
    .signal-section {
      margin-bottom: 28px;
    }
    .signal-section > h3 {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      margin: 0;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 16px;
    }
    .signal-section > h3 ha-icon {
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
    }
    .favorites-section > h3 ha-icon {
      color: var(--primary-color);
    }
    .section-count {
      margin-inline-start: auto;
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: normal;
    }
    .signal-section .signals {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
      gap: 8px;
      margin: 12px 0 0;
    }
    .signals > .send-card {
      padding: 0;
      overflow: hidden;
      align-self: start;
    }
    .send-row {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) 44px;
      align-items: center;
      min-height: 64px;
      padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .send-row > ha-icon {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 25%, #000);
      --mdc-icon-size: 20px;
      padding: 6px;
      border-radius: 10px;
    }
    .send-label {
      flex: 1;
      min-width: 0;
      font-size: 14px;
      line-height: 1.4;
      font-weight: 500;
    }
    .send-card .send {
      display: grid;
      place-items: center;
      gap: 0;
      line-height: 1;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      min-height: 44px;
      padding: 0;
      border: 0;
      color: var(--secondary-text-color);
      background: transparent;
      border-radius: 50%;
    }
    .send-card .send ha-icon {
      display: block;
      margin: 0;
      line-height: 1;
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
      padding: 0;
      background: transparent;
      color: inherit;
      border-radius: 0;
    }
    .send-card .send:is(:hover, :focus-visible):not(:disabled) {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 18%, transparent);
    }
    .send-card .send:active:not(:disabled) {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 28%, transparent);
    }
    .send-card .send-intensity {
      display: grid;
      gap: 0;
      margin: 0;
      padding: 8px 16px 4px;
      border-top: 1px solid var(--divider-color);
      color: var(--secondary-text-color);
    }
    .intensity-heading {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
    }
    .intensity-heading output {
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .send-intensity input[type="range"] {
      appearance: none;
      -webkit-appearance: none;
      width: 100%;
      height: 44px;
      min-height: 44px;
      padding: 0;
      margin: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      cursor: pointer;
      accent-color: var(--primary-color);
    }
    .send-intensity input[type="range"]::-webkit-slider-runnable-track {
      height: 8px;
      background: var(--intensity-gradient);
      border-radius: 4px;
    }
    .send-intensity input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      -webkit-appearance: none;
      height: 24px;
      width: 24px;
      margin-top: -8px;
      border: 2px solid var(--card-background-color, white);
      border-radius: 50%;
      background: var(--intensity-color);
      box-shadow: 0 0 0 2px var(--intensity-color);
    }
    .send-intensity input[type="range"]::-moz-range-track {
      height: 8px;
      background: var(--intensity-gradient);
      border-radius: 4px;
    }
    .send-intensity input[type="range"]::-moz-range-thumb {
      height: 20px;
      width: 20px;
      border: 2px solid var(--card-background-color, white);
      border-radius: 50%;
      background: var(--intensity-color);
      box-shadow: 0 0 0 2px var(--intensity-color);
    }
    .intensity-graduations {
      display: flex;
      justify-content: space-between;
      padding: 0 10px 8px;
      font-size: 11px;
      line-height: 16px;
    }
    .intensity-graduations > span {
      display: grid;
      justify-items: center;
      min-width: 10px;
      color: var(--secondary-text-color);
    }
    .intensity-graduations > span::before {
      content: "";
      width: 4px;
      height: 4px;
      margin-bottom: 4px;
      border-radius: 50%;
      background: var(--tick-color);
    }
    .intensity-graduations > .selected {
      color: var(--primary-text-color);
      font-weight: 700;
    }
    .send-intensity input:disabled {
      opacity: 0.5;
      cursor: default;
    }
    @media (max-width: 599px) {
      .signal-section .signals {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .send-card .feedback {
      margin: 0;
      border-radius: 0;
    }
    .send-card > button:not(.send) {
      margin: 8px;
    }

    .catalogue-toolbar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .categories-manager {
      padding: 24px;
    }
    .signals > .catalogue-card {
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .deletion-tiles {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 360px), 1fr));
      align-items: stretch;
    }
    .deletion-card .catalogue-card-header {
      grid-template-columns: 40px minmax(0, 1fr) auto;
    }
    .deletion-card .delete-definition {
      grid-column: 3;
      grid-row: 1;
      margin: 0;
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      min-height: 44px;
      color: var(--error-color, #db4437);
      border-color: var(--divider-color);
      justify-content: center;
    }
    .catalogue-delete {
      color: var(--error-color, #db4437);
    }
    .delete-definition ha-icon {
      --mdc-icon-size: 20px;
    }
    .dialog-destructive-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-inline-end: auto;
    }
    .dialog-destructive-actions:empty {
      display: none;
    }
    .archive-action {
      color: var(--error-color);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    /* Keep every action at the same touch target size. Icon-only actions use
       the square form while text actions keep a consistent height. */
    button,
    .dialog-actions > button,
    .catalogue-toolbar > button {
      min-height: 44px;
    }
    /* All icons inside actions share one visual size and stay centered. */
    button ha-icon,
    button svg {
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
      --mdc-icon-size: 24px;
      display: block;
    }
    .dialog-destructive-actions .catalogue-delete {
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      justify-content: center;
    }
    .dialog-destructive-actions .archive-action:has(.sr-only) {
      width: 44px;
      height: 44px;
      min-width: 44px;
      padding: 0;
      justify-content: center;
    }
    @media (max-width: 599px) {
      .catalogue-toolbar {
        width: 100%;
      }
      .catalogue-toolbar > button {
        flex: 1;
      }
      .categories-manager {
        padding: var(--ha-space-4, 16px);
      }
    }
    #panel-catalogue .signal-section .signals {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 360px), 1fr));
      gap: 12px;
      align-items: stretch;
    }
    .catalogue-card-header {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) 44px 44px 44px;
      grid-template-rows: minmax(44px, auto) auto;
      column-gap: 8px;
      row-gap: 8px;
      align-items: center;
    }
    .catalogue-card .signal-heading {
      display: contents;
    }
    .catalogue-card .signal-heading > ha-icon {
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      justify-self: center;
      box-sizing: border-box;
      width: 40px;
      height: 40px;
      margin: 0;
      padding: 8px;
      --mdc-icon-size: 24px;
      border-radius: 50%;
    }
    .catalogue-card .signal-title {
      grid-column: 2;
      grid-row: 1;
      align-self: center;
      min-width: 0;
      margin: 0;
      padding: 0;
      font-size: 16px;
      line-height: 22px;
      font-weight: 500;
      word-break: normal;
      overflow-wrap: anywhere;
    }
    .catalogue-card .favorite,
    .catalogue-card .duplicate-signal,
    .catalogue-card .edit-signal {
      position: static;
      grid-row: 1;
      align-self: center;
      justify-self: center;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      min-height: 44px;
      margin: 0;
      padding: 10px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
    }
    .catalogue-card .favorite {
      grid-column: 3;
    }
    .catalogue-card .favorite[aria-pressed="true"] {
      color: var(--primary-color);
    }
    .catalogue-card .edit-signal {
      grid-column: 4;
    }
    .catalogue-card .duplicate-signal {
      grid-column: 5;
    }
    .catalogue-card :is(.favorite, .edit-signal, .duplicate-signal) ha-icon {
      display: block;
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
      margin: 0;
      padding: 0;
      line-height: 1;
    }
    .catalogue-intensity {
      grid-column: 2 / -1;
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .catalogue-card .preview {
      grid-column: 2 / -1;
      grid-row: 2;
      align-self: start;
      min-width: 0;
      min-height: 0;
      margin: 0;
      padding: 0;
      font-size: 14px;
      line-height: 21px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    @media (max-width: 380px) {
      .signals > .catalogue-card {
        padding: 12px;
      }
      .catalogue-card-header {
        column-gap: 4px;
      }
    }
    .category-drop-target {
      outline: 2px solid var(--primary-color);
      outline-offset: 6px;
      border-radius: var(--ha-card-border-radius, 12px);
      background: color-mix(in srgb, var(--primary-color) 6%, transparent);
    }
    .category-drop-hint {
      padding: var(--ha-space-4, 16px) 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
      border: 1px dashed var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .catalogue-card {
      cursor: grab;
      -webkit-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }
    .catalogue-card.dragging {
      cursor: grabbing;
      outline: 2px solid var(--primary-color);
      box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgb(0 0 0 / 20%));
      opacity: 0.7;
    }

    /* Shared Home Assistant theme metrics for every panel and dialog. */
    :host {
      font-size: var(--ha-font-size-m, 14px);
      font-weight: var(--ha-font-weight-normal, 400);
      line-height: var(--ha-line-height-normal, 1.5);
      -webkit-font-smoothing: var(--ha-font-smoothing, antialiased);
      --telepath-space: var(--ha-space-4, 16px);
      --telepath-section-space: var(--ha-space-4, 16px);
    }
    h1 {
      font-size: var(--ha-font-size-l, 16px);
      line-height: var(--ha-line-height-normal, 1.5);
    }
    h3,
    .signal-section > h3 {
      font-size: var(--ha-font-size-l, 16px);
    }
    p {
      line-height: var(--ha-line-height-normal, 1.5);
    }
    main {
      padding: var(--telepath-section-space)
        max(var(--telepath-space), env(safe-area-inset-right, 0px))
        var(--telepath-section-space)
        max(var(--telepath-space), env(safe-area-inset-left, 0px));
    }
    .page-heading,
    .send-page-heading {
      padding-top: 0;
      margin-bottom: var(--telepath-section-space);
    }
    form,
    article,
    details,
    .metrics article,
    .categories-manager,
    .signals > .catalogue-card {
      padding: var(--telepath-space);
    }
    form {
      margin: var(--telepath-space) 0;
    }
    form label {
      gap: var(--ha-space-2, 8px);
      margin: var(--telepath-space) 0;
      font-size: var(--ha-font-size-m, 14px);
      color: var(--ha-color-text-secondary, var(--secondary-text-color));
    }
    form label:first-of-type {
      margin-top: 0;
    }
    .statistics label {
      margin: 0;
    }
    input:not([type="range"]),
    textarea,
    select {
      min-height: 56px;
      padding: var(--ha-space-4, 16px);
      font-size: var(--ha-font-size-l, 16px);
      line-height: var(--ha-line-height-normal, 1.5);
      color: var(--ha-color-text-primary, var(--primary-text-color));
      background: var(
        --ha-color-form-background,
        var(--input-fill-color, var(--secondary-background-color, #f2f2f2))
      );
      border: 1px solid
        var(
          --ha-color-border-neutral-normal,
          var(--input-outlined-idle-border-color, var(--divider-color))
        );
      border-radius: var(--ha-border-radius-sm, 8px);
    }
    :is(input:not([type="range"]), textarea, select):hover:not(:disabled) {
      background: var(
        --ha-color-form-background-hover,
        var(--input-fill-color, var(--secondary-background-color, #e6e6e6))
      );
    }
    :is(input:not([type="range"]), textarea, select):focus {
      border-color: var(--primary-color);
    }
    :is(input, textarea, select):disabled {
      background: var(
        --ha-color-form-background-disabled,
        var(--disabled-color)
      );
      color: var(--disabled-text-color);
      cursor: default;
    }
    textarea {
      min-height: 112px;
    }
    button {
      font-size: var(--ha-font-size-m, 14px);
      line-height: var(--ha-line-height-normal, 1.5);
      padding: var(--ha-space-2, 8px) var(--ha-space-4, 16px);
    }
    .dialog-heading {
      margin-bottom: var(--telepath-section-space);
    }
    .dialog-heading h2 {
      font-size: var(--ha-font-size-xl, 20px);
    }
    dialog form {
      padding: var(--telepath-section-space);
    }
    .dialog-actions {
      margin-top: var(--telepath-section-space);
    }
    .signals,
    .signal-section .signals,
    #panel-catalogue .signal-section .signals {
      gap: var(--ha-space-2, 8px);
      margin-block: var(--telepath-space);
    }
    .signal-section {
      margin-bottom: var(--telepath-section-space);
    }
    .send-row {
      padding: var(--ha-space-2, 8px) var(--telepath-space);
      gap: var(--telepath-space);
    }
    .send-label {
      font-size: var(--ha-font-size-m, 14px);
    }
    .send-row > ha-icon {
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 40px;
      height: 40px;
      margin: 0;
      line-height: 1;
      --mdc-icon-size: 24px;
      padding: 8px;
      border-radius: 50%;
    }
    .feedback,
    .category-drop-hint {
      padding: var(--telepath-space);
      font-size: var(--ha-font-size-m, 14px);
    }
    .notice,
    .preview,
    .send-page-heading p,
    table {
      font-size: var(--ha-font-size-m, 14px);
    }
    th,
    td,
    caption {
      padding: var(--telepath-space);
    }
    .empty-state,
    .table-scroll {
      border-radius: var(--ha-card-border-radius, 12px);
    }
    @media (min-width: 700px) {
      main {
        padding-inline: var(--ha-space-8, 32px);
      }
    }
    .color-field {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    .color-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .color-controls input[type="color"] {
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      padding: 4px;
      cursor: pointer;
    }
    .color-controls input[name="color"] {
      flex: 1;
      min-width: 0;
      width: 0;
    }
    .color-controls .clear-color {
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      padding: 0;
      display: grid;
      place-items: center;
    }
    .color-field small {
      color: var(--secondary-text-color);
    }
    .editor > ha-input,
    .editor > ha-textarea,
    .editor > ha-select,
    .editor > ha-icon-picker {
      width: 100%;
      min-width: 0;
      margin-block: 12px;
    }
    ha-input,
    ha-textarea,
    ha-select,
    ha-icon-picker {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      width: 100%;
      min-width: 0;
      max-width: 100%;
    }
    .editor > ha-icon-picker {
      display: block;
    }
    .statistics ha-select {
      justify-self: stretch;
    }
    .catalogue-card .signal-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .metrics strong {
      font-size: var(--ha-font-size-2xl, 24px);
    }
    button {
      min-height: 36px;
    }
    header button,
    nav button,
    .send-card .send,
    .catalogue-card :is(.favorite, .edit-signal, .duplicate-signal) {
      min-height: 44px;
    }
    .send-row {
      min-height: 56px;
      padding-block: 4px;
    }
    .editor .description-field {
      position: relative;
      display: block;
      margin-block: 12px;
    }
    .description-field > span {
      position: absolute;
      z-index: 1;
      inset-block-start: 8px;
      inset-inline: 16px;
      pointer-events: none;
      font-size: var(--ha-font-size-xs, 12px);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .description-field:focus-within > span {
      color: var(--primary-color);
    }
    .description-field textarea {
      display: block;
      min-height: 88px;
      padding: 28px 16px 8px;
      font-size: var(--ha-font-size-m, 14px);
      border: 0;
      border-bottom: 1px solid
        var(--ha-color-border-neutral-loud, var(--divider-color));
      border-radius: 4px 4px 0 0;
      outline: none;
    }
    .description-field textarea:focus {
      box-shadow: inset 0 -2px 0 var(--primary-color);
    }
    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }
    }
  `;
  }
  get language() {
    return ot(this.hass?.locale?.language ?? this.hass?.language);
  }
  t(t, e) {
    return Q(this.language, t, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("touchstart", this.startPanelTouch, {
      passive: !0
    }), this.addEventListener("touchmove", this.movePanelTouch, { passive: !1 }), this.addEventListener("wheel", this.wheelPanel, { passive: !1 }), this.loadFormControls(), window.addEventListener("resize", this.updatePanelHeight), window.visualViewport?.addEventListener("resize", this.updatePanelHeight), typeof ResizeObserver < "u" && this.parentElement && (this.panelResizeObserver = new ResizeObserver(this.updatePanelHeight), this.panelResizeObserver.observe(this.parentElement)), this.updatePanelHeight(), this.hasUpdated && this.refresh();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("touchstart", this.startPanelTouch), this.removeEventListener("touchmove", this.movePanelTouch), this.removeEventListener("wheel", this.wheelPanel), this.touchPosition = void 0, window.removeEventListener("resize", this.updatePanelHeight), window.visualViewport?.removeEventListener(
      "resize",
      this.updatePanelHeight
    ), this.panelResizeObserver?.disconnect(), this.panelResizeObserver = void 0, cancelAnimationFrame(this.heightFrame ?? 0), this.activeTab = "send", this.categoriesOpen = !1, this.generation++, this.statistics = void 0, this.statisticsRequest++, this.statisticsMessage = "", this.statisticsBusy = !1, this.cancelPendingDrag(), this.drag = void 0, this.dropTarget = void 0, this.dropCategory = void 0, this.editing = void 0, this.categoryEditing = void 0, this.editorMessage = "", this.saving = !1, this.status = "", this.busy = !1, this.catalogue = [], this.categories = [], this.preferences = {
      favorites: [],
      send_category: "all",
      favorites_only: !1
    }, this.preferencesBusy = !1, this.preferencesMessage = "", this.feedback = {}, this.intensities = {}, this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1;
  }
  willUpdate() {
    this.lang = this.language;
  }
  updated(t) {
    if (this.activeTab === "statistics" && this.authorized && (t.has("activeTab") || t.has("authorized")) && this.loadStatistics(), t.has("editing") && this.editing !== void 0) {
      const s = this.shadowRoot?.querySelector(
        '[name="intensity_max"]'
      );
      s && (s.value = String(this.editing?.intensity_max ?? "__none__"));
    }
    const e = this.shadowRoot?.querySelector("dialog");
    if (e && !e.open ? (this.dialogTrigger ??= this.shadowRoot?.activeElement, e.showModal()) : !e && this.dialogTrigger && (this.dialogTrigger.focus({ preventScroll: !0 }), this.dialogTrigger = void 0), !t.has("hass")) return;
    const i = t.get("hass");
    (i?.connected !== this.hass?.connected || i?.connection !== this.hass?.connection || i?.user.id !== this.hass?.user.id) && this.refresh();
  }
  async refresh() {
    this.categoriesOpen = !1;
    const t = ++this.generation;
    this.statistics = void 0, this.statisticsRequest++, this.statisticsMessage = "", this.statisticsBusy = !1;
    const e = this.hass;
    if (this.cancelPendingDrag(), this.drag = void 0, this.dropTarget = void 0, this.dropCategory = void 0, this.editing = void 0, this.categoryEditing = void 0, this.editorMessage = "", this.saving = !1, this.status = "", this.busy = !1, this.catalogue = [], this.categories = [], this.preferences = {
      favorites: [],
      send_category: "all",
      favorites_only: !1
    }, this.preferencesBusy = !1, this.preferencesMessage = "", (this.sessionConnection !== e?.connection || this.sessionUser !== e?.user.id || !e?.connected) && (this.activeTab = "send", this.categoriesOpen = !1, this.feedback = {}, this.intensities = {}), this.sessionConnection = e?.connection, this.sessionUser = e?.user.id, this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, !this.isConnected || !e?.connected) {
      this.status = "Disconnected from Home Assistant.";
      return;
    }
    this.busy = !0;
    try {
      const i = await e.callWS({
        type: "telepath/bootstrap"
      });
      if (t !== this.generation) return;
      this.canSend = i.can_send !== !1, this.participants = i.participants ?? [], this.catalogue = i.catalogue ?? [], this.categories = i.categories ?? [], this.preferences = i.preferences ?? {
        favorites: [],
        send_category: "all",
        favorites_only: !1
      }, this.restoreTab(), this.authorized = !0, this.backupActive = i.backup_active, this.status = i.backup_active ? "Backup in progress." : i.storage_state === "ready" ? "Connected to Telepath." : "Telepath storage is unavailable.";
    } catch (i) {
      if (t !== this.generation) return;
      const s = i?.code;
      this.status = s === "unauthorized" ? "Access is restricted to the configured participants and administrators." : s === "not_loaded" ? "The Telepath integration is unavailable." : "Unable to connect to Telepath. Please try again.";
    } finally {
      t === this.generation && (this.busy = !1);
    }
  }
  async savePreferences(t) {
    if (!this.hass?.connected || this.preferencesBusy || this.backupActive)
      return;
    const e = this.generation;
    this.preferencesBusy = !0, this.preferencesMessage = "";
    try {
      const i = await this.hass.callWS({
        type: "telepath/preferences",
        ...t
      });
      if (e !== this.generation) return;
      this.preferences = i;
    } catch (i) {
      if (e !== this.generation) return;
      if (i?.code === "unauthorized") {
        this.refresh();
        return;
      }
      this.preferencesMessage = "Unable to save preferences. Please try again.";
    } finally {
      e === this.generation && (this.preferencesBusy = !1);
    }
  }
  showSendToast(t) {
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message: this.t(t) },
        bubbles: !0,
        composed: !0
      })
    );
  }
  async send(t, e = !1) {
    const i = this.hass;
    if (!i?.connected || !this.authorized) return;
    const s = this.feedback[t.id];
    if (s?.busy) return;
    const a = e && s ? s.command : {
      command_id: Tt(),
      signal_id: t.id,
      version: t.version,
      ...this.intensities[t.id] === void 0 ? {} : { intensity: this.intensities[t.id] }
    }, r = this.generation;
    this.feedback = {
      ...this.feedback,
      [t.id]: {
        command: a,
        busy: !0,
        uncertain: !1,
        message: this.t("Sending…")
      }
    };
    try {
      const c = await i.callWS({
        type: "telepath/send",
        ...a
      });
      if (r !== this.generation) return;
      this.showResult(t.id, a, c), this.intensities = { ...this.intensities, [t.id]: void 0 };
    } catch (c) {
      if (r !== this.generation) return;
      const o = c?.code, h = [
        "unauthorized",
        "invalid_signal",
        "conflict",
        "busy",
        "storage_unavailable",
        "not_loaded"
      ].includes(o ?? ""), p = o === "unauthorized" ? this.t("Access denied.") : o === "storage_unavailable" ? this.t("Cannot send: storage unavailable or backup in progress.") : o === "busy" ? this.t("Too many pending sends. Please try again later.") : o === "invalid_signal" ? this.t("This signal has changed. Refresh the catalogue.") : o === "conflict" ? this.t(
        "This command conflicts with an existing command. Refresh the catalogue."
      ) : o === "not_loaded" ? this.t(
        "Telepath is unavailable. The send outcome is unknown."
      ) : this.t(
        "Unknown outcome. Check the same command before sending again."
      );
      this.feedback = {
        ...this.feedback,
        [t.id]: {
          command: a,
          busy: !1,
          uncertain: !h || o === "not_loaded",
          message: p
        }
      }, this.showSendToast(p), o === "unauthorized" && (this.catalogue = [], this.categories = [], this.preferences = {
        favorites: [],
        send_category: "all",
        favorites_only: !1
      }, this.preferencesBusy = !1, this.preferencesMessage = "", this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, this.status = "Access is restricted to the configured participants and administrators.");
    }
  }
  showResult(t, e, i) {
    const s = Object.values(i.notifications), a = s.filter((h) => h === "called").length, r = s.filter(
      (h) => h === "unknown" || h === "timeout"
    ).length, c = i.persistence === "persisted" ? this.t("Signal saved.") : this.t("History pending: it may be lost in a failure."), o = i.error ? this.t("Unable to complete the send.") : `${this.t("{called}/{total} notification call(s) succeeded.", { called: a, total: s.length })}${r ? this.t(" Some outcomes are unknown.") : ""}`;
    this.showSendToast(`${c} ${o}`), this.feedback = {
      ...this.feedback,
      [t]: {
        command: e,
        busy: !1,
        uncertain: !1,
        result: i,
        message: `${c} ${o}`
      }
    };
  }
  async checkStatus(t) {
    const e = this.feedback[t.id];
    if (!e || e.busy || !this.hass?.connected) return;
    const i = this.generation;
    this.feedback = { ...this.feedback, [t.id]: { ...e, busy: !0 } };
    try {
      const s = await this.hass.callWS({
        type: "telepath/command",
        ...e.command
      });
      if (i !== this.generation) return;
      s ? this.showResult(t.id, e.command, s) : (this.showSendToast(
        this.t("Command not found. You can retry the same send.")
      ), this.feedback = {
        ...this.feedback,
        [t.id]: {
          ...e,
          busy: !1,
          uncertain: !0,
          message: this.t("Command not found. You can retry the same send.")
        }
      });
    } catch (s) {
      if (i !== this.generation) return;
      if (s?.code === "unauthorized") {
        this.catalogue = [], this.categories = [], this.preferences = {
          favorites: [],
          send_category: "all",
          favorites_only: !1
        }, this.preferencesBusy = !1, this.preferencesMessage = "", this.feedback = {}, this.intensities = {}, this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, this.status = "Access is restricted to the configured participants and administrators.";
        return;
      }
      this.showSendToast(this.t("Unable to check. No new signal was sent.")), i === this.generation && (this.feedback = {
        ...this.feedback,
        [t.id]: {
          ...e,
          busy: !1,
          message: this.t("Unable to check. No new signal was sent.")
        }
      });
    }
  }
  async loadFormControls() {
    if (["ha-input", "ha-textarea", "ha-select", "ha-icon-picker"].every(
      (i) => customElements.get(i)
    ))
      return;
    const t = window.loadCardHelpers;
    if (!t) return;
    let e;
    try {
      if (await (await t()).createCardElement({
        type: "entities",
        entities: []
      }).constructor.getConfigElement(), !this.isConnected) return;
      e = document.createElement("ha-form"), Object.assign(e, {
        hass: this.hass,
        data: {},
        schema: [
          { name: "text", type: "string" },
          { name: "icon", selector: { icon: {} } },
          { name: "message", selector: { text: { multiline: !0 } } },
          { name: "choice", type: "select", options: [["value", "Value"]] }
        ]
      }), e.hidden = !0, this.shadowRoot.append(e), await Promise.all(
        ["ha-input", "ha-textarea", "ha-select", "ha-icon-picker"].map(
          (a) => customElements.whenDefined(a)
        )
      );
    } catch (i) {
      console.warn(
        "Telepath: unable to load Home Assistant form controls",
        i
      );
    } finally {
      e?.remove();
    }
  }
  renderIconPicker(t) {
    return l`<ha-icon-picker
      name="icon"
      label=${this.t("Icon")}
      required
      .value=${t}
      ?disabled=${this.saving || this.backupActive}
      @value-changed=${(e) => {
      const i = e.currentTarget;
      i.value = e.detail.value ?? "", i.invalid = !/^mdi:[a-z0-9-]+$/.test(i.value) || i.value.length > 80;
    }}
    ></ha-icon-picker>`;
  }
  renderSelect(t, e, i, s, a) {
    return l`<ha-select
      name=${t}
      .label=${e}
      .value=${i || "__none__"}
      .options=${s.map((r) => ({
      ...r,
      value: r.value || "__none__"
    }))}
      @selected=${(r) => {
      r.currentTarget.value = r.detail.value, a?.();
    }}
    ></ha-select>`;
  }
  signalColor(t) {
    return t.color || this.categories.find((e) => e.id === t.category_id)?.color || "var(--secondary-text-color, #727272)";
  }
  renderColorPicker(t, e = !1) {
    return l`<div class="color-field">
      <span>${this.t("Icon color")}</span>
      <div class="color-controls">
      <input type="color" aria-label=${this.t("Icon color")} .value=${t || "#727272"}
        @input=${(i) => {
      const s = i.target, a = s.closest(".color-field").querySelector('input[name="color"]');
      a.value = s.value;
    }}>
      <input type="text" name="color" aria-label=${this.t("Custom color")}
        pattern="#[0-9a-fA-F]{6}" placeholder=${this.t("Automatic")}
        .value=${t ?? ""}>
      <button type="button" class="clear-color" aria-label=${this.t("Clear color")} title=${this.t("Clear color")} @click=${(i) => {
      const s = i.currentTarget.closest(".color-field");
      s.querySelector('input[name="color"]').value = "", s.querySelector('input[type="color"]').value = "#727272";
    }}>✕</button>
      </div>
      <small>${this.t(e ? "Leave empty to use the category color." : "Leave empty to use the theme color.")}</small>
    </div>`;
  }
  formValues(t) {
    const e = new FormData(t);
    for (const i of Array.from(
      t.querySelectorAll(
        "ha-input[name], ha-textarea[name], ha-select[name], ha-icon-picker[name]"
      )
    ))
      e.set(
        i.getAttribute("name"),
        i.value === "__none__" ? "" : i.value ?? ""
      );
    return e;
  }
  validateForm(t) {
    if (!t.reportValidity()) return !1;
    for (const i of Array.from(
      t.querySelectorAll(
        "ha-input, ha-textarea"
      )
    ))
      if (i.reportValidity && !i.reportValidity())
        return i.focus(), !1;
    const e = t.querySelector("ha-icon-picker");
    return e && (!/^mdi:[a-z0-9-]+$/.test(e.value ?? "") || e.value.length > 80) ? (e.invalid = !0, e.errorMessage = this.t("Choose a valid MDI icon."), e.focus(), !1) : !0;
  }
  async saveDefinition(t) {
    t.preventDefault();
    const e = t.target;
    if (!this.validateForm(e)) return;
    const i = this.formValues(e), s = String(i.get("intensity_max") ?? "");
    await this.editCatalogue({
      ...this.editing && !this.duplicating ? { signal_id: this.editing.id, version: this.editing.version } : {},
      category_id: i.get("category_id") || null,
      label: i.get("label"),
      message: i.get("message"),
      icon: i.get("icon"),
      ...i.get("color") || this.editing?.color ? { color: i.get("color") || null } : {},
      intensity_min: s ? 1 : null,
      intensity_max: s ? Number(s) : null
    });
  }
  startDrag(t, e) {
    if (t.button !== 0 || t.isPrimary === !1 || this.saving || this.backupActive || !this.hass?.connected || this.drag || this.pendingDrag || t.target.closest("button, input, select, textarea, a"))
      return;
    const i = t.currentTarget, s = this.generation;
    i.setPointerCapture(t.pointerId);
    const a = setTimeout(() => {
      this.pendingDrag = void 0, !(s !== this.generation || !this.isConnected || this.saving || this.backupActive || !this.hass?.connected) && (this.drag = {
        pointer: t.pointerId,
        source: e,
        catalogue: [...this.catalogue],
        generation: s
      }, this.dropTarget = void 0, this.dropCategory = void 0);
    }, 450);
    this.pendingDrag = {
      timer: a,
      pointer: t.pointerId,
      x: t.clientX,
      y: t.clientY
    };
  }
  updateDrag(t) {
    const e = this.pendingDrag;
    if (e?.pointer === t.pointerId && Math.hypot(t.clientX - e.x, t.clientY - e.y) > 8 && this.cancelPendingDrag(), this.drag?.pointer !== t.pointerId) return;
    t.preventDefault();
    const i = this.shadowRoot?.elementFromPoint(
      t.clientX,
      t.clientY
    ), s = i?.closest(
      "#panel-catalogue .signal-section[data-category]"
    ), a = s?.dataset.category, r = a === "" || this.categories.some((o) => o.id === a && !o.archived) || a === (this.drag.source.category_id ?? "");
    this.dropCategory = r ? a : void 0;
    const c = s ? i?.closest("article[data-signal]")?.dataset.signal : void 0;
    this.dropTarget = c !== this.drag.source.id ? c : void 0;
  }
  finishDrag(t, e = !1) {
    this.pendingDrag?.pointer === t.pointerId && this.cancelPendingDrag();
    const i = this.drag;
    if (!i || i.pointer !== t.pointerId) return;
    const s = i.catalogue.find(
      (c) => c.id === this.dropTarget
    ), a = this.dropCategory;
    if (this.cancelPendingDrag(), this.drag = void 0, this.dropTarget = void 0, this.dropCategory = void 0, e || a === void 0 || i.generation !== this.generation || this.backupActive)
      return;
    const r = i.source;
    a !== (r.category_id ?? "") ? this.editCatalogue({
      signal_id: r.id,
      version: r.version,
      label: r.label,
      message: r.message,
      icon: r.icon,
      ...r.color ? { color: r.color } : {},
      intensity_min: r.intensity_min ?? null,
      intensity_max: r.intensity_max ?? null,
      category_id: a || null
    }) : s && this.editCatalogue({
      signal_id: r.id,
      version: r.version,
      move_to: s.id,
      target_version: s.version
    });
  }
  async editCatalogue(t) {
    if (this.saving || !this.hass?.connected || !this.authorized) return;
    const e = this.generation;
    this.saving = !0, this.editorMessage = "";
    try {
      const i = await this.hass.callWS({
        type: "telepath/catalogue/edit",
        ...t
      });
      if (e !== this.generation) return;
      this.catalogue = i.catalogue, this.editing = void 0, this.categoryEditing = void 0, this.intensities = {}, this.editorMessage = "Catalogue saved.";
    } catch (i) {
      if (e !== this.generation) return;
      const s = i?.code;
      this.editorMessage = s === "conflict" ? "This signal was changed elsewhere. Refresh the catalogue before trying again." : s === "invalid_signal" ? "Invalid definition or archived signal. Check the fields or refresh the catalogue." : "Save not confirmed. Refresh the catalogue before trying again.", s === "unauthorized" && (this.catalogue = [], this.categories = [], this.preferences = {
        favorites: [],
        send_category: "all",
        favorites_only: !1
      }, this.preferencesBusy = !1, this.preferencesMessage = "", this.feedback = {}, this.intensities = {}, this.editing = void 0, this.categoryEditing = void 0, this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, this.status = "Access is restricted to the configured participants and administrators.");
    } finally {
      e === this.generation && (this.saving = !1);
    }
  }
  async saveCategory(t, e) {
    t.preventDefault();
    const i = t.target;
    if (!this.validateForm(i) || this.saving || !this.authorized || !this.hass?.connected)
      return;
    const s = this.generation;
    this.saving = !0, this.editorMessage = "";
    try {
      const a = await this.hass.callWS({
        type: "telepath/category/edit",
        label: this.formValues(i).get("label"),
        icon: this.formValues(i).get("icon"),
        ...this.formValues(i).get("color") || e?.color ? { color: this.formValues(i).get("color") || null } : {},
        ...e ? {
          category_id: e.id,
          version: e.version,
          archived: t.submitter?.getAttribute("name") === "toggle-archive" ? !e.archived : !!e.archived
        } : {}
      });
      if (s !== this.generation) return;
      this.categories = a.categories, this.catalogue = a.catalogue, this.editing = void 0, this.categoryEditing = void 0, this.editorMessage = "Category saved.", e || i.reset();
    } catch (a) {
      if (s !== this.generation) return;
      this.editorMessage = "Save not confirmed. Refresh the catalogue before trying again.", a?.code === "unauthorized" && (this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, this.catalogue = [], this.categories = [], this.statistics = void 0);
    } finally {
      s === this.generation && (this.saving = !1);
    }
  }
  closeEditor() {
    this.saving || (this.editing = void 0, this.categoryEditing = void 0, this.editorMessage = "");
  }
  renderCategories() {
    return !this.categoriesOpen || this.categoryEditing !== void 0 ? "" : l`<dialog
      class="categories"
      aria-labelledby="categories-dialog-title"
      @cancel=${(t) => {
      t.preventDefault(), this.categoriesOpen = !1;
    }}
    >
      <div class="categories-manager">
        <div class="dialog-heading">
          <h2 id="categories-dialog-title">${this.t("Categories")}</h2>
          <button
            aria-label=${this.t("Close")}
            @click=${() => {
      this.categoriesOpen = !1;
    }}
          >
            ✕
          </button>
        </div>
        <p class="preview">
          ${this.t("Organize shared signals. Their history is preserved.")}
        </p>
        <button
          @click=${() => {
      this.categoryEditing = null, this.editorMessage = "";
    }}
          ?disabled=${this.saving || this.backupActive}
        >
          ${this.t("Add a category")}
        </button>
        <div class="category-list">
          ${this.categories.map(
      (t) => l`<div class="category-row">
                <ha-icon
                  style=${`color: ${t.color || "var(--secondary-text-color, #727272)"}`}
                  .icon=${t.icon ?? "mdi:folder-outline"}
                  aria-hidden="true"
                ></ha-icon>
                <span
                  >${t.label}<small
                    >${t.archived ? this.t("Archived") : this.t("{count} signal(s)", {
        count: this.catalogue.filter(
          (e) => !e.archived && e.category_id === t.id
        ).length
      })}</small
                  ></span
                >
                <button
                  aria-label=${this.t("Edit category {name}", {
        name: t.label
      })}
                  @click=${() => {
        this.categoryEditing = t, this.editorMessage = "";
      }}
                  ?disabled=${this.saving || this.backupActive}
                >
                  ${this.t("Edit")}
                </button>
              </div>`
    )}
        </div>
      </div>
    </dialog>`;
  }
  renderCategoryEditor() {
    if (this.categoryEditing === void 0) return "";
    const t = this.categoryEditing;
    return l`<dialog
      aria-labelledby="category-dialog-title"
      @cancel=${(e) => {
      e.preventDefault(), this.closeEditor();
    }}
    >
      <form
        class="editor"
        @submit=${(e) => this.saveCategory(e, t ?? void 0)}
      >
        <div class="dialog-heading">
          <h2 id="category-dialog-title">
            ${t ? this.t("Edit category") : this.t("Add a category")}
          </h2>
          <button
            type="button"
            aria-label=${this.t("Close")}
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ✕
          </button>
        </div>
        <ha-input
          label=${this.t("Name")}
          autofocus
          name="label"
          required
          maxlength="80"
          .value=${t?.label ?? ""}
        ></ha-input>
        ${this.renderIconPicker(t?.icon ?? "mdi:folder-outline")}
        ${this.renderColorPicker(t?.color)}
        <p class="preview">
          ${this.t("Archiving preserves associated signals and their history.")}
        </p>
        <p role="status">${this.t(this.editorMessage)}</p>
        <p role="status">${this.historyMessage}</p>
        <div class="dialog-actions">
          <div class="dialog-destructive-actions">
          ${t ? this.renderDeleteButton("category", t) : ""}
          ${t ? l`<button
                type="submit"
                class="archive-action"
                name="toggle-archive"
                aria-label=${t.archived ? this.t("Restore category") : this.t("Archive category")}
                title=${t.archived ? this.t("Restore category") : this.t("Archive category")}
                ?disabled=${this.saving || this.backupActive}
              >
                <ha-icon
                  icon=${t.archived ? "mdi:archive-arrow-up-outline" : "mdi:archive-outline"}
                  aria-hidden="true"
                ></ha-icon>
                <span class="sr-only">
                ${t.archived ? this.t("Restore category") : this.t("Archive category")}
                </span>
              </button>` : ""}
          </div>
          <button
            type="button"
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ${this.t("Cancel")}
          </button>
          <button class="primary" ?disabled=${this.saving || this.backupActive}>
            ${this.saving ? this.t("Saving…") : this.t("Save")}
          </button>
        </div>
      </form>
    </dialog>`;
  }
  renderDescription(t) {
    return customElements.get("ha-textarea") ? l`<ha-textarea
        label=${this.t("Description / notification message")}
        name="message"
        required
        maxlength="500"
        rows="2"
        resize="auto"
        .value=${t?.message ?? ""}
      ></ha-textarea>` : l`<label class="description-field"
      ><span>${this.t("Description / notification message")}</span>
      <textarea
        name="message"
        required
        maxlength="500"
        rows="2"
        .value=${t?.message ?? ""}
      ></textarea>
    </label>`;
  }
  renderEditor() {
    if (this.editing === void 0) return "";
    const t = this.editing;
    return l`<dialog
      aria-labelledby="signal-dialog-title"
      @cancel=${(e) => {
      e.preventDefault(), this.closeEditor();
    }}
    >
      <form class="editor" @submit=${this.saveDefinition}>
        <div class="dialog-heading">
          <h2 id="signal-dialog-title">
            ${t && !this.duplicating ? this.t("Edit signal") : this.t("Create a pulse signal")}
          </h2>
          <button
            type="button"
            aria-label=${this.t("Close")}
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ✕
          </button>
        </div>
        <ha-input
          label=${this.t("Name")}
          autofocus
          name="label"
          required
          maxlength="80"
          .value=${t?.label ?? ""}
        ></ha-input>
        ${this.renderDescription(t)}
        ${this.renderIconPicker(t?.icon ?? "mdi:signal-variant")}
        ${this.renderColorPicker(t?.color, !0)}
        ${this.renderSelect(
      "category_id",
      this.t("Category"),
      t?.category_id ?? "",
      [
        { value: "", label: this.t("Uncategorized") },
        ...this.categories.filter((e) => !e.archived || e.id === t?.category_id).map((e) => ({
          value: e.id,
          label: `${e.label}${e.archived ? this.t(" (archived)") : ""}`
        }))
      ]
    )}
        ${this.renderSelect(
      "intensity_max",
      this.t("Optional scale"),
      String(t?.intensity_max ?? ""),
      [
        { value: "", label: this.t("No intensity") },
        ...[1, 2, 3, 4, 5].map((e) => ({
          value: String(e),
          label: this.t("1 to {max}", { max: e })
        }))
      ]
    )}
        <p class="preview">
          ${this.t(
      "The name, icon and message appear on the button and in the notification. Past emissions keep their original definition."
    )}
        </p>
        <p role="status">${this.t(this.editorMessage)}</p>
        <p role="status">${this.historyMessage}</p>
        <div class="dialog-actions">
          <div class="dialog-destructive-actions">
          ${t && !this.duplicating ? this.renderDeleteButton("signal", t) : ""}
          ${t && !this.duplicating ? l`<button
                class="archive-action"
                type="button"
                aria-label=${this.t("Archive")}
                title=${this.t("Archive")}
                ?disabled=${this.saving || this.backupActive}
                @click=${() => this.editCatalogue({
      signal_id: t.id,
      version: t.version,
      archived: !0
    })}
              >
                <ha-icon icon="mdi:archive-outline" aria-hidden="true"></ha-icon
                ><span class="sr-only">${this.t("Archive")}</span>
              </button>` : ""}
          </div>
          <button
            class="primary"
            type="submit"
            ?disabled=${this.saving || this.backupActive}
          >
            ${this.saving ? this.t("Saving…") : this.t("Save")}
          </button>
          <button
            type="button"
            ?disabled=${this.saving}
            @click=${this.closeEditor}
          >
            ${this.t("Cancel")}
          </button>
        </div>
      </form>
    </dialog>`;
  }
  async loadStatistics() {
    if (!this.authorized || !this.hass?.connected) return;
    const t = this.shadowRoot?.querySelector("form.statistics");
    if (!t) return;
    const e = this.formValues(t), i = Number(e.get("days")), s = Math.floor(Date.now() / 1e3) + 1, a = this.generation, r = ++this.statisticsRequest;
    this.statistics = void 0, this.statisticsBusy = !0, this.statisticsMessage = "";
    try {
      const c = await this.hass.callWS({
        type: "telepath/statistics",
        start: Math.max(0, s - i * 86400),
        end: s,
        direction: e.get("direction"),
        ...e.get("category_id") === "all" ? {} : { category_id: e.get("category_id") || null }
      });
      a === this.generation && r === this.statisticsRequest && (this.statistics = c);
    } catch (c) {
      if (a !== this.generation || r !== this.statisticsRequest)
        return;
      const o = c?.code;
      this.statisticsMessage = o === "statistics_limit" ? "More than 10,000 emissions: select a shorter period." : "Statistics unavailable. Please try again.", o === "unauthorized" && (this.debugOpen = !1, this.debugBusy = !1, this.debugMessage = "", this.participants = [], this.authorized = !1, this.catalogue = [], this.categories = [], this.preferences = {
        favorites: [],
        send_category: "all",
        favorites_only: !1
      }, this.preferencesBusy = !1, this.preferencesMessage = "", this.feedback = {}, this.intensities = {}, this.status = "Access is restricted to the configured participants and administrators.");
    } finally {
      a === this.generation && r === this.statisticsRequest && (this.statisticsBusy = !1);
    }
  }
  renderStatistics() {
    const t = this.statistics;
    return l`<div class="statistics-content">
      <form
        class="statistics"
        @submit=${(e) => e.preventDefault()}
      >
        ${this.renderSelect(
      "days",
      this.t("Rolling period"),
      "30",
      [7, 30, 90, 366].map((e) => ({
        value: String(e),
        label: this.t("{days} days", { days: e })
      })),
      () => {
        this.loadStatistics();
      }
    )}
        ${this.renderSelect(
      "direction",
      this.t("Direction"),
      "both",
      [
        { value: "both", label: this.t("Both directions") },
        { value: "sent", label: this.t("Sent by me") },
        { value: "received", label: this.t("Received by me") }
      ],
      () => {
        this.loadStatistics();
      }
    )}
        ${this.renderSelect(
      "category_id",
      this.t("Historical category"),
      "all",
      [
        { value: "all", label: this.t("All categories") },
        { value: "", label: this.t("Uncategorized") },
        ...this.categories.map((e) => ({
          value: e.id,
          label: `${e.label}${e.archived ? this.t(" (archived)") : ""}`
        }))
      ],
      () => {
        this.loadStatistics();
      }
    )}
      </form>
      <p role="status">
        ${this.statisticsBusy ? this.t("Loading…") : this.t(this.statisticsMessage)}
      </p>
      ${t ? l`<div class="metrics">
              <article>
                <span>${this.t("Total emissions")}</span
                ><strong>${t.total}</strong>
              </article>
              <article>
                <span>${this.t("Sent")}</span><strong>${t.sent}</strong>
              </article>
              <article>
                <span>${this.t("Received")}</span
                ><strong>${t.received}</strong>
              </article>
            </div>
            <p class="notice">
              ${this.t(
      "{total} recorded emission(s): {sent} sent, {received} received. Time zone: {zone}. Notifications and unpersisted emissions are not counted.",
      {
        total: t.total,
        sent: t.sent,
        received: t.received,
        zone: t.time_zone
      }
    )}
            </p>
            ${t.total === 0 ? l`<p>
                  ${this.t("No emissions recorded for these filters.")}
                </p>` : ""}
            ${this.activeTab === "statistics" ? l`<telepath-statistics-charts
                  .data=${t}
                  .theme=${this.hass?.themes}
                  .language=${this.language}
                ></telepath-statistics-charts>` : ""}
            <details class="statistics-details">
              <summary>${this.t("View detailed data")}</summary>
              <h3>${this.t("Ranking by historical definition")}</h3>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Signal ranking")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t("Each version keeps its label and scale.")}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Signal")}</th>
                      <th>${this.t("Emissions")}</th>
                      <th>${this.t("Average intensity")}</th>
                      <th>${this.t("Provided / missing values")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${t.signals.map(
      (e) => l`<tr>
                          <th scope="row">
                            ${e.label} (v${e.version})<br /><small
                              >${e.category_label ?? this.t("Uncategorized")}</small
                            >
                          </th>
                          <td>${e.count}</td>
                          <td>
                            ${e.intensity_min === null ? this.t("No scale") : `${e.intensity_mean?.toLocaleString(this.language, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? this.t("Unavailable")} [${e.intensity_min}–${e.intensity_max}]`}
                          </td>
                          <td>
                            ${e.intensity_count} / ${e.intensity_missing}
                          </td>
                        </tr>`
    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Emissions per day")}</h3>
              <div
                class="table-scroll daily-table"
                role="region"
                aria-label=${this.t("Emissions per day")}
                tabindex="0"
              >
                <table>
                  <thead>
                    <tr>
                      <th>Date (${t.time_zone})</th>
                      <th>${this.t("Emissions")}</th>
                      <th>${this.t("Histogram")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${t.daily.map(
      (e) => l`<tr>
                          <th scope="row">${e.date}</th>
                          <td>${e.count}</td>
                          <td>
                            <meter
                              aria-label=${e.date}
                              min="0"
                              max=${Math.max(
        1,
        ...t.daily.map((i) => i.count)
      )}
                              value=${e.count}
                            >
                              ${e.count}
                            </meter>
                          </td>
                        </tr>`
    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Distribution by day and hour")}</h3>
              <p>
                ${this.t(
      "Counts in local time ({zone}). Repeated hours are added to the same cell.",
      { zone: t.time_zone }
    )}
              </p>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Hourly distribution")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t("Number of emissions by weekday and hour")}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Day")}</th>
                      ${Array.from(
      { length: 24 },
      (e, i) => l`<th scope="col">${i} h</th>`
    )}
                    </tr>
                  </thead>
                  <tbody>
                    ${[
      this.t("Monday"),
      this.t("Tuesday"),
      this.t("Wednesday"),
      this.t("Thursday"),
      this.t("Friday"),
      this.t("Saturday"),
      this.t("Sunday")
    ].map(
      (e, i) => l`<tr>
                          <th scope="row">${e}</th>
                          ${(t.heatmap ?? []).filter((s) => s.weekday === i + 1).map(
        (s) => l`<td
                                  style=${`background-color: color-mix(in srgb, var(--primary-color, #6750a4) ${Math.round(s.count / Math.max(1, ...(t.heatmap ?? []).map((a) => a.count)) * 55)}%, transparent)`}
                                >
                                  ${s.count}
                                </td>`
      )}
                        </tr>`
    )}
                  </tbody>
                </table>
              </div>
              <h3>${this.t("Emission timeline")}</h3>
              <div
                class="table-scroll"
                role="region"
                aria-label=${this.t("Emission timeline")}
                tabindex="0"
              >
                <table>
                  <caption>
                    ${this.t(
      "Chronological order; UTC offsets distinguish repeated hours. Showing the latest {count} emission(s) of {total}.",
      {
        count: t.timeline?.length ?? 0,
        total: t.total
      }
    )}
                  </caption>
                  <thead>
                    <tr>
                      <th>${this.t("Local date")}</th>
                      <th>${this.t("Historical signal")}</th>
                      <th>${this.t("Direction")}</th>
                      <th>${this.t("Intensity")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(t.timeline ?? []).slice(-200).map(
      (e) => l`<tr>
                          <td>${e.local_time}</td>
                          <th scope="row">
                            ${e.label} (v${e.version})
                          </th>
                          <td>
                            ${e.direction === "sent" ? this.t("Sent emission") : this.t("Received emission")}
                          </td>
                          <td>
                            ${e.intensity === null ? this.t("Not provided") : `${e.intensity} [${e.intensity_min}–${e.intensity_max}]`}
                          </td>
                        </tr>`
    )}
                  </tbody>
                </table>
              </div>
            </details>` : ""}
    </div>`;
  }
  openMenu() {
    this.dispatchEvent(
      new CustomEvent("hass-toggle-menu", { bubbles: !0, composed: !0 })
    );
  }
  availableTabs() {
    return this.canSend ? ["send", "catalogue", "statistics", "advanced"] : ["catalogue", "statistics", "advanced"];
  }
  restoreTab() {
    this.activeTab = this.availableTabs()[0];
    try {
      const t = localStorage.getItem(
        `telepath:last-tab:${this.hass?.user.id}`
      );
      this.activeTab = t && this.availableTabs().includes(t) ? t : this.availableTabs()[0];
    } catch {
    }
  }
  selectTab(t) {
    if (this.availableTabs().includes(t)) {
      if (this.activeTab = t, this.authorized && this.hass?.user.id)
        try {
          localStorage.setItem(`telepath:last-tab:${this.hass.user.id}`, t);
        } catch {
        }
      this.cancelPendingDrag(), this.drag = void 0, this.dropTarget = void 0, this.dropCategory = void 0;
    }
  }
  tabKeydown(t) {
    const e = this.availableTabs(), i = e.indexOf(this.activeTab), s = t.key === "ArrowRight" ? (i + 1) % e.length : t.key === "ArrowLeft" ? (i + e.length - 1) % e.length : t.key === "Home" ? 0 : t.key === "End" ? e.length - 1 : -1;
    s < 0 || (t.preventDefault(), this.selectTab(e[s]), this.updateComplete.then(
      () => this.shadowRoot?.querySelector(`#tab-${e[s]}`)?.focus()
    ));
  }
  intensityColor(t) {
    return [
      "var(--disabled-text-color, #9e9e9e)",
      "var(--green-color, #4caf50)",
      "var(--light-green-color, #8bc34a)",
      "var(--yellow-color, #ffeb3b)",
      "var(--orange-color, #ff9800)",
      "var(--red-color, #f44336)"
    ][t] ?? "var(--red-color, #f44336)";
  }
  intensityStyle(t) {
    const e = t.intensity_max, i = Array.from(
      { length: e + 1 },
      (s, a) => `${this.intensityColor(a)} ${a / e * 100}%`
    );
    return `--intensity-color: ${this.intensityColor(this.intensities[t.id] ?? 0)}; --intensity-gradient: linear-gradient(to right, ${i.join(", ")});`;
  }
  renderSignals(t, e, i = this.t("Pulse signals")) {
    return l`
      <section class="signals" aria-label=${i}>
        ${(e ?? this.catalogue.filter((s) => !s.archived)).map(
      (s) => {
        const a = this.feedback[s.id];
        return l`<article
              data-signal=${s.id}
              class=${t ? `catalogue-card ${this.dropTarget === s.id ? "drop-target" : ""} ${this.drag?.source.id === s.id ? "dragging" : ""}` : "send-card"}
              @pointerdown=${(r) => {
          t && this.startDrag(r, s);
        }}
              @pointermove=${this.updateDrag}
              @pointerup=${this.finishDrag}
              @pointercancel=${(r) => this.finishDrag(r, !0)}
              @lostpointercapture=${(r) => this.finishDrag(r, !0)}
              @touchmove=${this.dragTouchMove}
              @contextmenu=${(r) => {
          t && r.preventDefault();
        }}
            >
              ${t ? l`<div class="catalogue-card-header">
                    <div class="signal-heading">
                      <ha-icon style=${`color: ${this.signalColor(s)}`} .icon=${s.icon}></ha-icon>
                      <h3 class="signal-title">${s.label}</h3>
                    </div>
                    <button
                      class="favorite"
                      title=${this.t("Add or remove from favorites")}
                      aria-label=${this.t("Favorite: {name}", {
          name: s.label
        })}
                      aria-pressed=${this.preferences.favorites.includes(
          s.id
        )}
                      ?disabled=${this.preferencesBusy || this.backupActive || !this.hass?.connected}
                      @click=${() => this.savePreferences({
          favorites: this.preferences.favorites.includes(
            s.id
          ) ? this.preferences.favorites.filter(
            (r) => r !== s.id
          ) : [...this.preferences.favorites, s.id]
        })}
                    >
                      <ha-icon
                        .icon=${this.preferences.favorites.includes(s.id) ? "mdi:star" : "mdi:star-outline"}
                        aria-hidden="true"
                      ></ha-icon>
                    </button>
                    <button
                      class="edit-signal"
                      aria-label=${this.t("Edit: {name}", {
          name: s.label
        })}
                      title=${this.t("Edit")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
          this.duplicating = !1, this.editing = s, this.editorMessage = "";
        }}
                    >
                      <ha-icon icon="mdi:pencil" aria-hidden="true"></ha-icon
                      ><span class="sr-only">${this.t("Edit")}</span>
                    </button>
                    <button
                      class="duplicate-signal"
                      aria-label=${this.t("Duplicate: {name}", { name: s.label })}
                      title=${this.t("Duplicate")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
          this.duplicating = !0, this.editing = { ...s }, this.editorMessage = "";
        }}
                    >
                      <ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon>
                      <span class="sr-only">${this.t("Duplicate")}</span>
                    </button>
                    <p class="preview">${s.message}</p>
                    ${s.intensity_min != null && s.intensity_max != null ? l`<p class="catalogue-intensity">
                          ${this.t("Intensity: {min} to {max}", {
          min: s.intensity_min,
          max: s.intensity_max
        })}
                        </p>` : ""}
                  </div>` : l`<div class="send-row">
                    <ha-icon style=${`color: ${this.signalColor(s)}`} .icon=${s.icon} aria-hidden="true"></ha-icon
                    ><span class="send-label">${s.label}</span
                    ><button
                      class="send send-action"
                      title=${this.t("Send: {name}", { name: s.label })}
                      aria-label=${this.t("Send: {name}", {
          name: s.label
        })}
                      ?disabled=${!this.hass?.connected || this.backupActive || !!a?.busy || !!a?.uncertain}
                      @click=${() => this.send(s)}
                    >
                      <ha-icon icon="mdi:send" aria-hidden="true"></ha-icon>
                    </button>
                  </div>`}
              ${!t && s.intensity_min != null && s.intensity_max != null ? l` <label
                    class="send-intensity"
                    style=${this.intensityStyle(s)}
                  >
                    <span class="intensity-heading"
                      ><span>${this.t("Intensity")}</span
                      ><output
                        >${this.intensities[s.id] === void 0 ? this.t("No intensity") : `${this.intensities[s.id]} / ${s.intensity_max}`}</output
                      ></span
                    >
                    <input
                      type="range"
                      min="0"
                      max=${s.intensity_max}
                      step="1"
                      aria-label=${this.t("Intensity for {name}", {
          name: s.label
        })}
                      aria-valuetext=${this.intensities[s.id] === void 0 ? this.t("No intensity") : this.t("{value} out of {max}", {
          value: this.intensities[s.id],
          max: s.intensity_max
        })}
                      ?disabled=${!this.hass?.connected || this.backupActive || !!a?.busy || !!a?.uncertain}
                      .value=${String(this.intensities[s.id] ?? 0)}
                      @input=${(r) => {
          const c = Number(
            r.target.value
          );
          this.intensities = {
            ...this.intensities,
            [s.id]: c === 0 ? void 0 : c
          };
        }}
                    />
                    <span class="intensity-graduations" aria-hidden="true"
                      >${Array.from(
          { length: s.intensity_max + 1 },
          (r, c) => l`<span
                            class=${(this.intensities[s.id] ?? 0) === c ? "selected" : ""}
                            style=${`--tick-color: ${this.intensityColor(c)}`}
                            >${c}</span
                          >`
        )}</span
                    >
                  </label>` : ""}
              ${!t && a ? l`${a.uncertain ? l`<button
                        ?disabled=${a.busy || !this.hass?.connected}
                        @click=${() => this.send(s, !0)}
                      >
                        ${this.t("Retry the same send")}
                      </button>` : ""}
                  ${a.result?.persistence === "pending" ? l`<button
                        ?disabled=${a.busy || !this.hass?.connected}
                        @click=${() => this.checkStatus(s)}
                      >
                        ${this.t("Check persistence")}
                      </button>` : ""}` : ""}
            </article>`;
      }
    )}
      </section>
      ${!e && !this.catalogue.some((s) => !s.archived) ? l`<div class="empty-state">
            <ha-icon icon="mdi:message-outline"></ha-icon>
            <h3>${this.t("No signals available")}</h3>
            <p>
              ${this.t(
      "Create or restore a signal in the catalogue to get started."
    )}
            </p>
          </div>` : ""}
    `;
  }
  renderCategorySections(t = !1) {
    const e = this.catalogue.filter((s) => !s.archived);
    return !e.length && !t ? l`<div class="empty-state">
        <ha-icon icon="mdi:message-outline"></ha-icon>
        <h3>${this.t("No signals available")}</h3>
        <p>
          ${this.t(
      "Create or restore a signal in the catalogue to get started."
    )}
        </p>
      </div>` : [
      .../* @__PURE__ */ new Set([
        ...this.categories.map((s) => s.id),
        ...e.map((s) => s.category_id ?? ""),
        ...t ? [""] : []
      ])
    ].map((s, a) => {
      const r = e.filter(
        (h) => (h.category_id ?? "") === s
      ), c = this.categories.find((h) => h.id === s);
      if (!r.length && (!t || c?.archived)) return "";
      const o = s ? c?.label ?? r[0]?.category_label ?? this.t("Other signals") : this.t("Uncategorized");
      return l`<section
        class=${`signal-section ${t && this.dropCategory === s ? "category-drop-target" : ""}`}
        data-category=${s}
        aria-labelledby=${`${t ? "catalogue" : "send"}-category-${a}`}
      >
        <h3 id=${`${t ? "catalogue" : "send"}-category-${a}`}>
          <ha-icon
            style=${`color: ${c?.color || "var(--secondary-text-color, #727272)"}`}
            .icon=${c?.icon ?? "mdi:folder-outline"}
            aria-hidden="true"
          ></ha-icon
          >${o}<span class="section-count">${r.length}</span>
        </h3>
        ${r.length ? this.renderSignals(t, r, o) : l`<p class="category-drop-hint">
              ${this.t("Drop a signal here to assign it to this category.")}
            </p>`}
      </section>`;
    });
  }
  async debugNotify(t) {
    t.preventDefault();
    const e = t.currentTarget, i = new FormData(e), s = this.catalogue.find(
      (c) => c.id === i.get("signal_id")
    ), a = this.hass;
    if (!s || !a?.connected || this.debugBusy || this.backupActive)
      return;
    const r = this.generation;
    this.debugBusy = !0, this.debugMessage = "";
    try {
      const c = await a.callWS({
        type: "telepath/debug/notify",
        recipient_id: i.get("recipient_id"),
        signal_id: s.id,
        version: s.version,
        ...s.intensity_min != null ? { intensity: s.intensity_min } : {}
      });
      if (r !== this.generation) return;
      this.debugMessage = Object.entries(c.notifications).map(([o, h]) => `${o}: ${this.t(h)}`).join(" · ");
    } catch {
      if (r !== this.generation) return;
      this.debugMessage = this.t(
        "Test outcome unknown. Check the phone before trying again."
      );
    } finally {
      r === this.generation && (this.debugBusy = !1);
    }
  }
  renderDeleteButton(t, e) {
    return this.hass?.user.is_admin ? l`<button
      type="button"
      class="archive-action delete-definition catalogue-delete"
      aria-label=${`${this.t("Delete")}: ${e.label}`}
      title=${this.t("Delete")}
      ?disabled=${this.historyBusy || this.saving || this.backupActive || !this.hass.connected}
      @click=${() => this.deleteDefinition(t, e)}
    ><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>
      <span class="sr-only">${this.t("Delete")}</span></button>` : "";
  }
  async deleteDefinition(t, e) {
    const i = this.hass;
    if (!i?.user.is_admin || !i.connected || this.historyBusy || this.backupActive || !window.confirm(`${this.t("Permanently delete this item? History is preserved. Category signals become uncategorized.")}
${e.label}`)) return;
    const s = this.generation;
    this.historyBusy = !0, this.historyMessage = "";
    try {
      const a = await i.callWS({
        type: "telepath/definition/delete",
        kind: t,
        definition_id: e.id,
        version: e.version,
        confirmed: !0
      });
      if (s !== this.generation) return;
      this.catalogue = a.catalogue, this.categories = a.categories, this.editing = void 0, this.categoryEditing = void 0, this.historyMessage = this.t("Item deleted.");
    } catch {
      s === this.generation && (this.historyMessage = this.t("Deletion not confirmed. Please refresh and try again."));
    } finally {
      s === this.generation && (this.historyBusy = !1);
    }
  }
  async clearHistory() {
    const t = this.hass;
    if (!t?.connected || this.historyBusy || this.backupActive || !window.confirm(
      this.t(
        "Permanently delete all shared exchange history? This cannot be undone."
      )
    ))
      return;
    const e = this.generation;
    this.historyBusy = !0, this.historyMessage = "";
    try {
      if (await t.callWS({ type: "telepath/history/clear", confirmed: !0 }), e !== this.generation) return;
      ++this.statisticsRequest, this.statisticsBusy = !1, this.statistics = void 0, this.feedback = {}, this.historyMessage = this.t("History deleted.");
    } catch (i) {
      if (e !== this.generation) return;
      this.historyMessage = this.t(
        i?.code === "busy" ? "A send is in progress. Try again once it has finished." : "Deletion not confirmed. Please try again."
      );
    } finally {
      this.historyBusy = !1;
    }
  }
  renderDebug() {
    return l`<details
      ?open=${this.debugOpen}
      @toggle=${(t) => {
      this.debugOpen = t.currentTarget.open;
    }}
    >
      <summary>Debug</summary>
      <p>
        ${this.t(
      "Send a TEST notification without adding it to history. A successful call does not confirm delivery. Scaled signals use their minimum intensity."
    )}
      </p>
      <form @submit=${this.debugNotify}>
        <label
          >${this.t("Recipient")}<select
            name="recipient_id"
            required
            ?disabled=${this.debugBusy}
          >
            ${this.participants.map(
      (t) => l`<option value=${t.id}>${t.name}</option>`
    )}
          </select></label
        >
        <label
          >${this.t("Signal")}<select
            name="signal_id"
            required
            ?disabled=${this.debugBusy}
          >
            ${this.catalogue.filter((t) => !t.archived).map(
      (t) => l`<option value=${t.id}>${t.label}</option>`
    )}
          </select></label
        >
        <button
          type="submit"
          ?disabled=${this.debugBusy || this.backupActive || !this.catalogue.some((t) => !t.archived)}
        >
          ${this.t("Send test notification")}
        </button>
      </form>
      <p role="status">${this.debugMessage}</p>
    </details>`;
  }
  render() {
    const t = this.catalogue.filter(
      (i) => !i.archived && this.preferences.favorites.includes(i.id)
    ), e = [
      {
        id: "send",
        label: this.t("Send"),
        path: "M22 2 9 15 M22 2 15 22 9 15 2 9Z"
      },
      {
        id: "catalogue",
        label: this.t("Catalogue"),
        path: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"
      },
      {
        id: "statistics",
        label: this.t("Statistics"),
        path: "M3 3v18h18 M7 16v-5 M12 16V7 M17 16v-8"
      },
      {
        id: "advanced",
        label: this.t("Advanced"),
        path: "M4 7h16 M4 17h16 M9 4v6 M15 14v6"
      }
    ].filter((i) => this.availableTabs().includes(i.id));
    return l` <header>
        <button
          class="menu-button"
          aria-label=${this.t("Open the Home Assistant menu")}
          @click=${this.openMenu}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2"></path>
          </svg>
        </button>
        <div><h1>Telepath</h1></div>
        <div class="header-actions">
          <div
            class="connection-indicator"
            role="status"
            aria-live="polite"
            title=${this.busy ? this.t("Connecting to Telepath…") : this.t(this.status)}
          >
            <span
              class="status-dot"
              aria-hidden="true"
              data-ready=${!this.busy && this.authorized && this.status === "Connected to Telepath."}
            ></span>
            <span class="sr-only"
              >${this.busy ? this.t("Connecting to Telepath…") : this.t(this.status)}</span
            >
          </div>
          <button
            class="refresh"
            aria-label=${this.t("Refresh connection and catalogue")}
            title=${this.t("Refresh connection and catalogue")}
            ?disabled=${this.busy || !this.hass?.connected || Object.values(this.feedback).some((i) => i.busy)}
            @click=${this.refresh}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M20 7v5h-5 M4 17v-5h5 M6.1 6.1A8 8 0 0 1 20 12 M4 12a8 8 0 0 0 13.9 5.9"
              ></path>
            </svg>
          </button>
        </div>
      </header>
      <main>
        ${this.authorized ? "" : l`<div class="empty-state" role="status">
              <ha-icon icon="mdi:message-outline" aria-hidden="true"></ha-icon>
              <h2>Telepath</h2>
              <p>
                ${this.busy ? this.t("Connecting to Telepath…") : this.t(this.status)}
              </p>
            </div>`}
        ${this.authorized ? l`
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-send"
                aria-labelledby="tab-send"
                ?hidden=${!this.canSend || this.activeTab !== "send"}
              >
                <div class="page-heading send-page-heading">
                  <h2>${this.t("Send")}</h2>
                  <p>${this.t("Choose a signal to send.")}</p>
                </div>
                ${t.length ? l`<section
                      class="signal-section favorites-section"
                      aria-labelledby="favorites-heading"
                    >
                      <h3 id="favorites-heading">
                        <ha-icon icon="mdi:star" aria-hidden="true"></ha-icon
                        >${this.t("Favorites")}<span class="section-count"
                          >${t.length}</span
                        >
                      </h3>
                      ${this.renderSignals(
      !1,
      t,
      this.t("Favorite signals")
    )}
                    </section>` : ""}
                ${this.renderCategorySections()}
                <p class="notice">
                  ${this.t(
      "A successful call does not guarantee delivery or reading."
    )}
                </p>
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-catalogue"
                aria-labelledby="tab-catalogue"
                ?hidden=${this.activeTab !== "catalogue"}
              >
                <div class="page-heading heading-actions">
                  <div>
                    <span class="eyebrow">${this.t("Your own words")}</span>
                    <h2>${this.t("The shared catalogue")}</h2>
                    <p>
                      ${this.t(
      "Create your signals and arrange their display order."
    )}
                    </p>
                  </div>
                  <div class="catalogue-toolbar">
                    <button
                      @click=${() => {
      this.categoriesOpen = !0;
    }}
                    >
                      ${this.t("Manage categories")}</button
                    ><button
                      class="primary"
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
      this.duplicating = !1, this.editing = null, this.editorMessage = "";
    }}
                    >
                      ${this.t("Create a signal")}
                    </button>
                  </div>
                </div>
                <p class="notice">
                  ${this.t("Stars mark your personal favorites in Send.")}
                </p>
                <p role="status">${this.t(this.preferencesMessage)}</p>

                <p role="status" aria-live="polite">
                  ${this.t(this.editorMessage)}
                </p>
                <p role="status" aria-live="polite">${this.historyMessage}</p>
                ${this.renderCategorySections(!0)}
                <details>
                  <summary>
                    ${this.t("Archived signals ·")}
                    ${this.catalogue.filter((i) => i.archived).length}
                  </summary>
                  <p>
                    ${this.t(
      "Restoring makes the signal available for new sends and preserves its history."
    )}
                  </p>
                  ${this.catalogue.filter((i) => i.archived).map(
      (i) => l`<article>
                          <h3>${i.label}</h3>
                          <button
                      class="duplicate-signal"
                      aria-label=${this.t("Duplicate: {name}", { name: i.label })}
                      title=${this.t("Duplicate")}
                      ?disabled=${this.saving || this.backupActive}
                      @click=${() => {
        this.duplicating = !0, this.editing = { ...i }, this.editorMessage = "";
      }}
                    >
                      <ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon>
                      <span class="sr-only">${this.t("Duplicate")}</span>
                    </button>
                    <p class="preview">${i.message}</p>
                          <small
                            >${i.category_label ?? this.t("Uncategorized")}</small
                          >
                          <button
                            ?disabled=${this.saving || this.backupActive}
                            @click=${() => this.editCatalogue({
        signal_id: i.id,
        version: i.version,
        restore: !0
      })}
                          >
                            ${this.t("Restore")}
                          </button>
                        </article>`
    )}
                </details>
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-statistics"
                aria-labelledby="tab-statistics"
                ?hidden=${this.activeTab !== "statistics"}
              >
                <div class="page-heading">
                  <span class="eyebrow">${this.t("Take a step back")}</span>
                  <h2>${this.t("Your exchanges in perspective")}</h2>
                  <p>${this.t("Explore shared signals at your own pace.")}</p>
                </div>
                ${this.renderStatistics()}
              </section>
              <section
                role="tabpanel"
                tabindex="0"
                id="panel-advanced"
                aria-labelledby="tab-advanced"
                ?hidden=${this.activeTab !== "advanced"}
              >
                <div class="page-heading"><h2>${this.t("Advanced")}</h2></div>
                ${this.renderDebug()}
                ${this.hass?.user.is_admin ? l`<section>
                      <h3>${this.t("Delete a signal or category")}</h3>
                      <p>${this.t("History is preserved. Deleting a category leaves its signals uncategorized.")}</p>
                      ${["signal", "category"].map((i) => l`
                        <h4>${this.t(i === "signal" ? "Signal" : "Category")}</h4>
                        <div class="signals deletion-tiles">
                          ${(i === "signal" ? this.catalogue : this.categories).map((s) => l`
                            <article class="catalogue-card deletion-card">
                              <div class="catalogue-card-header">
                                <div class="signal-heading">
                                  <ha-icon style=${`color: ${s.color || "var(--secondary-text-color, #727272)"}`} .icon=${s.icon ?? "mdi:folder-outline"} aria-hidden="true"></ha-icon>
                                  <h3 class="signal-title">${s.label}</h3>
                                </div>
                                <button class="archive-action delete-definition"
                                  aria-label=${`${this.t("Delete")} : ${s.label}`}
                                  title=${this.t("Delete")}
                                  ?disabled=${this.historyBusy || this.saving || this.backupActive || !this.hass?.connected}
                                  @click=${() => this.deleteDefinition(i, s)}>
                                  <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>
                                  <span class="sr-only">${this.t("Delete")}</span>
                                </button>
                                ${"message" in s ? l`<p class="preview">${s.message}</p>` : ""}
                                ${s.archived ? l`<small class="catalogue-intensity">${this.t("Archived")}</small>` : ""}
                              </div>
                            </article>`)}
                        </div>
                      `)}
                      <h3>${this.t("History")}</h3>
                      <p>
                        ${this.t(
      "Permanently deletes exchange history for both participants. Signals, categories and preferences are preserved."
    )}
                      </p>
                      <button
                        class="clear-history"
                        ?disabled=${this.historyBusy || this.backupActive || !this.hass?.connected}
                        @click=${this.clearHistory}
                      >
                        ${this.t("Delete all history")}
                      </button>
                      <p role="status">${this.historyMessage}</p>
                    </section>` : ""}
              </section>
            ` : ""}
      </main>
      ${this.authorized ? this.renderEditor() : ""}
      ${this.authorized ? this.renderCategoryEditor() : ""}
      ${this.authorized ? this.renderCategories() : ""}
      ${this.authorized ? l`
            <nav
              role="tablist"
              aria-label=${this.t("Telepath navigation")}
              @keydown=${this.tabKeydown}
            >
              ${e.map(
      (i) => l`<button
                    role="tab"
                    id=${`tab-${i.id}`}
                    aria-controls=${`panel-${i.id}`}
                    aria-selected=${this.activeTab === i.id}
                    tabindex=${this.activeTab === i.id ? 0 : -1}
                    @click=${() => this.selectTab(i.id)}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d=${i.path}></path></svg
                    ><span>${i.label}</span>
                  </button>`
    )}
            </nav>
          ` : ""}`;
  }
}
customElements.get("telepath-panel") || customElements.define("telepath-panel", Pt);
export {
  Pt as TelepathPanel
};

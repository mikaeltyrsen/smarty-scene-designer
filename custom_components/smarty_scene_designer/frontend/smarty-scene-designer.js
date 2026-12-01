const D = globalThis, ee = D.ShadowRoot && (D.ShadyCSS === void 0 || D.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, te = /* @__PURE__ */ Symbol(), ne = /* @__PURE__ */ new WeakMap();
let Ce = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== te) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ee && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ne.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const De = (a) => new Ce(typeof a == "string" ? a : a + "", void 0, te), je = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((s, i, r) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + a[r + 1], a[0]);
  return new Ce(t, a, te);
}, Ie = (a, e) => {
  if (ee) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = D.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, a.appendChild(s);
  }
}, de = ee ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return De(t);
})(a) : a;
const { is: Be, defineProperty: Ze, getOwnPropertyDescriptor: We, getOwnPropertyNames: qe, getOwnPropertySymbols: Fe, getPrototypeOf: Ke } = Object, B = globalThis, le = B.trustedTypes, Je = le ? le.emptyScript : "", Ye = B.reactiveElementPolyfillSupport, V = (a, e) => a, Q = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Je : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, e) {
  let t = a;
  switch (e) {
    case Boolean:
      t = a !== null;
      break;
    case Number:
      t = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(a);
      } catch {
        t = null;
      }
  }
  return t;
} }, He = (a, e) => !Be(a, e), ce = { attribute: !0, type: String, converter: Q, reflect: !1, useDefault: !1, hasChanged: He };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), B.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let k = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ce) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && Ze(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: r } = We(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: i, set(o) {
      const d = i?.call(this);
      r?.call(this, o), this.requestUpdate(e, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ce;
  }
  static _$Ei() {
    if (this.hasOwnProperty(V("elementProperties"))) return;
    const e = Ke(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(V("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(V("properties"))) {
      const t = this.properties, s = [...qe(t), ...Fe(t)];
      for (const i of s) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, i] of t) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const i = this._$Eu(t, s);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const i of s) t.unshift(de(i));
    } else e !== void 0 && t.push(de(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ie(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, s);
    if (i !== void 0 && s.reflect === !0) {
      const r = (s.converter?.toAttribute !== void 0 ? s.converter : Q).toAttribute(t, s.type);
      this._$Em = e, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const r = s.getPropertyOptions(i), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : Q;
      this._$Em = i;
      const d = o.fromAttribute(t, r.type);
      this[i] = d ?? this._$Ej?.get(i) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (i === !1 && (r = this[e]), s ??= o.getPropertyOptions(e), !((s.hasChanged ?? He)(r, t) || s.useDefault && s.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: i, wrapped: r }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, r] of this._$Ep) this[i] = r;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [i, r] of s) {
        const { wrapped: o } = r, d = this[i];
        o !== !0 || this._$AL.has(i) || d === void 0 || this.C(i, void 0, r, d);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
k.elementStyles = [], k.shadowRootOptions = { mode: "open" }, k[V("elementProperties")] = /* @__PURE__ */ new Map(), k[V("finalized")] = /* @__PURE__ */ new Map(), Ye?.({ ReactiveElement: k }), (B.reactiveElementVersions ??= []).push("2.1.2");
const se = globalThis, he = (a) => a, j = se.trustedTypes, pe = j ? j.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Me = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, Se = "?" + x, Ge = `<${Se}>`, A = document, z = () => A.createComment(""), T = (a) => a === null || typeof a != "object" && typeof a != "function", ie = Array.isArray, Qe = (a) => ie(a) || typeof a?.[Symbol.iterator] == "function", q = `[ 	
\f\r]`, S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, ue = />/g, $ = RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, fe = /"/g, Ee = /^(?:script|style|textarea|title)$/i, Xe = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), l = Xe(1), L = /* @__PURE__ */ Symbol.for("lit-noChange"), h = /* @__PURE__ */ Symbol.for("lit-nothing"), ve = /* @__PURE__ */ new WeakMap(), w = A.createTreeWalker(A, 129);
function Ve(a, e) {
  if (!ie(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return pe !== void 0 ? pe.createHTML(e) : e;
}
const et = (a, e) => {
  const t = a.length - 1, s = [];
  let i, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = S;
  for (let d = 0; d < t; d++) {
    const n = a[d];
    let p, f, c = -1, g = 0;
    for (; g < n.length && (o.lastIndex = g, f = o.exec(n), f !== null); ) g = o.lastIndex, o === S ? f[1] === "!--" ? o = me : f[1] !== void 0 ? o = ue : f[2] !== void 0 ? (Ee.test(f[2]) && (i = RegExp("</" + f[2], "g")), o = $) : f[3] !== void 0 && (o = $) : o === $ ? f[0] === ">" ? (o = i ?? S, c = -1) : f[1] === void 0 ? c = -2 : (c = o.lastIndex - f[2].length, p = f[1], o = f[3] === void 0 ? $ : f[3] === '"' ? fe : ge) : o === fe || o === ge ? o = $ : o === me || o === ue ? o = S : (o = $, i = void 0);
    const u = o === $ && a[d + 1].startsWith("/>") ? " " : "";
    r += o === S ? n + Ge : c >= 0 ? (s.push(p), n.slice(0, c) + Me + n.slice(c) + x + u) : n + x + (c === -2 ? d : u);
  }
  return [Ve(a, r + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class N {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let r = 0, o = 0;
    const d = e.length - 1, n = this.parts, [p, f] = et(e, t);
    if (this.el = N.createElement(p, s), w.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (i = w.nextNode()) !== null && n.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const c of i.getAttributeNames()) if (c.endsWith(Me)) {
          const g = f[o++], u = i.getAttribute(c).split(x), v = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: r, name: v[2], strings: u, ctor: v[1] === "." ? st : v[1] === "?" ? it : v[1] === "@" ? at : Z }), i.removeAttribute(c);
        } else c.startsWith(x) && (n.push({ type: 6, index: r }), i.removeAttribute(c));
        if (Ee.test(i.tagName)) {
          const c = i.textContent.split(x), g = c.length - 1;
          if (g > 0) {
            i.textContent = j ? j.emptyScript : "";
            for (let u = 0; u < g; u++) i.append(c[u], z()), w.nextNode(), n.push({ type: 2, index: ++r });
            i.append(c[g], z());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Se) n.push({ type: 2, index: r });
      else {
        let c = -1;
        for (; (c = i.data.indexOf(x, c + 1)) !== -1; ) n.push({ type: 7, index: r }), c += x.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const s = A.createElement("template");
    return s.innerHTML = e, s;
  }
}
function H(a, e, t = a, s) {
  if (e === L) return e;
  let i = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const r = T(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== r && (i?._$AO?.(!1), r === void 0 ? i = void 0 : (i = new r(a), i._$AT(a, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = i : t._$Cl = i), i !== void 0 && (e = H(a, i._$AS(a, e.values), i, s)), e;
}
class tt {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, i = (e?.creationScope ?? A).importNode(t, !0);
    w.currentNode = i;
    let r = w.nextNode(), o = 0, d = 0, n = s[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let p;
        n.type === 2 ? p = new M(r, r.nextSibling, this, e) : n.type === 1 ? p = new n.ctor(r, n.name, n.strings, this, e) : n.type === 6 && (p = new rt(r, this, e)), this._$AV.push(p), n = s[++d];
      }
      o !== n?.index && (r = w.nextNode(), o++);
    }
    return w.currentNode = A, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class M {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = H(this, e, t), T(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== L && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Qe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && T(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = N.createElement(Ve(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const r = new tt(i, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = ve.get(e.strings);
    return t === void 0 && ve.set(e.strings, t = new N(e)), t;
  }
  k(e) {
    ie(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, i = 0;
    for (const r of e) i === t.length ? t.push(s = new M(this.O(z()), this.O(z()), this, this.options)) : s = t[i], s._$AI(r), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = he(e).nextSibling;
      he(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, i, r) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(e, t = this, s, i) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = H(this, e, t, 0), o = !T(e) || e !== this._$AH && e !== L, o && (this._$AH = e);
    else {
      const d = e;
      let n, p;
      for (e = r[0], n = 0; n < r.length - 1; n++) p = H(this, d[s + n], t, n), p === L && (p = this._$AH[n]), o ||= !T(p) || p !== this._$AH[n], p === h ? e = h : e !== h && (e += (p ?? "") + r[n + 1]), this._$AH[n] = p;
    }
    o && !i && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class st extends Z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class it extends Z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class at extends Z {
  constructor(e, t, s, i, r) {
    super(e, t, s, i, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = H(this, e, t, 0) ?? h) === L) return;
    const s = this._$AH, i = e === h && s !== h || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, r = e !== h && (s === h || i);
    i && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class rt {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    H(this, e);
  }
}
const ot = { I: M }, nt = se.litHtmlPolyfillSupport;
nt?.(N, M), (se.litHtmlVersions ??= []).push("3.3.3");
const dt = (a, e, t) => {
  const s = t?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const r = t?.renderBefore ?? null;
    s._$litPart$ = i = new M(e.insertBefore(z(), r), r, void 0, t ?? {});
  }
  return i._$AI(a), i;
};
const ae = globalThis;
let O = class extends k {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = dt(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return L;
  }
};
O._$litElement$ = !0, O.finalized = !0, ae.litElementHydrateSupport?.({ LitElement: O });
const lt = ae.litElementPolyfillSupport;
lt?.({ LitElement: O });
(ae.litElementVersions ??= []).push("4.2.2");
const ct = { CHILD: 2 }, ht = (a) => (...e) => ({ _$litDirective$: a, values: e });
let pt = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, s) {
    this._$Ct = e, this._$AM = t, this._$Ci = s;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
const { I: mt } = ot, be = (a) => a, xe = () => document.createComment(""), E = (a, e, t) => {
  const s = a._$AA.parentNode, i = e === void 0 ? a._$AB : e._$AA;
  if (t === void 0) {
    const r = s.insertBefore(xe(), i), o = s.insertBefore(xe(), i);
    t = new mt(r, o, a, a.options);
  } else {
    const r = t._$AB.nextSibling, o = t._$AM, d = o !== a;
    if (d) {
      let n;
      t._$AQ?.(a), t._$AM = a, t._$AP !== void 0 && (n = a._$AU) !== o._$AU && t._$AP(n);
    }
    if (r !== i || d) {
      let n = t._$AA;
      for (; n !== r; ) {
        const p = be(n).nextSibling;
        be(s).insertBefore(n, i), n = p;
      }
    }
  }
  return t;
}, y = (a, e, t = a) => (a._$AI(e, t), a), ut = {}, gt = (a, e = ut) => a._$AH = e, ft = (a) => a._$AH, F = (a) => {
  a._$AR(), a._$AA.remove();
};
const $e = (a, e, t) => {
  const s = /* @__PURE__ */ new Map();
  for (let i = e; i <= t; i++) s.set(a[i], i);
  return s;
}, ye = ht(class extends pt {
  constructor(a) {
    if (super(a), a.type !== ct.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(a, e, t) {
    let s;
    t === void 0 ? t = e : e !== void 0 && (s = e);
    const i = [], r = [];
    let o = 0;
    for (const d of a) i[o] = s ? s(d, o) : o, r[o] = t(d, o), o++;
    return { values: r, keys: i };
  }
  render(a, e, t) {
    return this.dt(a, e, t).values;
  }
  update(a, [e, t, s]) {
    const i = ft(a), { values: r, keys: o } = this.dt(e, t, s);
    if (!Array.isArray(i)) return this.ut = o, r;
    const d = this.ut ??= [], n = [];
    let p, f, c = 0, g = i.length - 1, u = 0, v = r.length - 1;
    for (; c <= g && u <= v; ) if (i[c] === null) c++;
    else if (i[g] === null) g--;
    else if (d[c] === o[u]) n[u] = y(i[c], r[u]), c++, u++;
    else if (d[g] === o[v]) n[v] = y(i[g], r[v]), g--, v--;
    else if (d[c] === o[v]) n[v] = y(i[c], r[v]), E(a, n[v + 1], i[c]), c++, v--;
    else if (d[g] === o[u]) n[u] = y(i[g], r[u]), E(a, i[c], i[g]), g--, u++;
    else if (p === void 0 && (p = $e(o, u, v), f = $e(d, c, g)), p.has(d[c])) if (p.has(d[g])) {
      const b = f.get(o[u]), W = b !== void 0 ? i[b] : null;
      if (W === null) {
        const oe = E(a, i[c]);
        y(oe, r[u]), n[u] = oe;
      } else n[u] = y(W, r[u]), E(a, i[c], W), i[b] = null;
      u++;
    } else F(i[g]), g--;
    else F(i[c]), c++;
    for (; u <= v; ) {
      const b = E(a, n[v + 1]);
      y(b, r[u]), n[u++] = b;
    }
    for (; c <= g; ) {
      const b = i[c++];
      b !== null && F(b);
    }
    return this.ut = o, gt(a, n), L;
  }
});
var U = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", vt = "M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14M7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10M19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7M21 15H13V9H19C20.1 9 21 9.9 21 11Z", bt = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", K = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", xt = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", _e = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", $t = "M21.4 7.5C22.2 8.3 22.2 9.6 21.4 10.3L18.6 13.1L10.8 5.3L13.6 2.5C14.4 1.7 15.7 1.7 16.4 2.5L18.2 4.3L21.2 1.3L22.6 2.7L19.6 5.7L21.4 7.5M15.6 13.3L14.2 11.9L11.4 14.7L9.3 12.6L12.1 9.8L10.7 8.4L7.9 11.2L6.4 9.8L3.6 12.6C2.8 13.4 2.8 14.7 3.6 15.4L5.4 17.2L1.4 21.2L2.8 22.6L6.8 18.6L8.6 20.4C9.4 21.2 10.7 21.2 11.4 20.4L14.2 17.6L12.8 16.2L15.6 13.3Z", yt = "M3 6H21C21.55 6 22 6.45 22 7C22 7.55 21.55 8 21 8V19H19V17H15V19H13V8H5V19H3V8C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6M16 10.5V11H18V10.5C18 10.22 17.78 10 17.5 10H16.5C16.22 10 16 10.22 16 10.5M16 14.5V15H18V14.5C18 14.22 17.78 14 17.5 14H16.5C16.22 14 16 14.22 16 14.5Z", _t = "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z", wt = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Oe = "M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22", we = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", J = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", ze = "M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z", At = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", Ae = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z", Lt = "M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z", C = "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z", kt = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", Ct = "M8,5.14V19.14L19,12.14L8,5.14Z", Le = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", Ht = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13", Mt = "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z", Te = "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", St = "M7.5,2C5.71,3.15 4.5,5.18 4.5,7.5C4.5,9.82 5.71,11.85 7.53,13C4.46,13 2,10.54 2,7.5A5.5,5.5 0 0,1 7.5,2M19.07,3.5L20.5,4.93L4.93,20.5L3.5,19.07L19.07,3.5M12.89,5.93L11.41,5L9.97,6L10.39,4.3L9,3.24L10.75,3.12L11.33,1.47L12,3.1L13.73,3.13L12.38,4.26L12.89,5.93M9.59,9.54L8.43,8.81L7.31,9.59L7.65,8.27L6.56,7.44L7.92,7.35L8.37,6.06L8.88,7.33L10.24,7.36L9.19,8.23L9.59,9.54M19,13.5A5.5,5.5 0 0,1 13.5,19C12.28,19 11.15,18.6 10.24,17.93L17.93,10.24C18.6,11.15 19,12.28 19,13.5M14.6,20.08L17.37,18.93L17.13,22.28L14.6,20.08M18.93,17.38L20.08,14.61L22.28,17.15L18.93,17.38M20.08,12.42L18.94,9.64L22.28,9.88L20.08,12.42M9.63,18.93L12.4,20.08L9.87,22.27L9.63,18.93Z", Et = "M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z", Ne = "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z", Vt = "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M5,16H19A1,1 0 0,1 20,17A1,1 0 0,1 19,18H5A1,1 0 0,1 4,17A1,1 0 0,1 5,16M17,20A1,1 0 0,1 18,21A1,1 0 0,1 17,22H7A1,1 0 0,1 6,21A1,1 0 0,1 7,20H17M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7Z", Ot = "M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13";
const zt = je`
  :host{display:block;min-height:100%;--sd-primary:var(--primary-color,#03a9f4);--sd-bg:var(--primary-background-color,#fafafa);--sd-card:var(--ha-card-background,var(--card-background-color,#fff));--sd-text:var(--primary-text-color,#212121);--sd-muted:var(--secondary-text-color,#666);--sd-border:var(--divider-color,#e3e5e8);--sd-hover:var(--secondary-background-color,#f1f3f5);--sd-green:#22834b;--sd-warm:#a66a08;font-family:var(--primary-font-family,Roboto,Arial,sans-serif);color:var(--sd-text);background:var(--sd-bg);font-size:14px;-webkit-font-smoothing:antialiased;color-scheme:light}
  :host([theme=dark]){--sd-bg:#111;--sd-card:#1c1c1c;--sd-text:#e1e1e1;--sd-muted:#aaa;--sd-border:#333;--sd-hover:#272727;--sd-green:#72d69b;--sd-warm:#f2bd62;color-scheme:dark}
  :host([theme=light]){--sd-bg:#fafafa;--sd-card:#fff;--sd-text:#212121;--sd-muted:#666;--sd-border:#e3e5e8;--sd-hover:#f1f3f5;--sd-green:#22834b;--sd-warm:#a66a08;color-scheme:light}
  :host([ha-dark]){color-scheme:dark;--sd-green:#72d69b;--sd-warm:#f2bd62}
  @media(prefers-color-scheme:dark){:host([demo]:not([theme=light])){--sd-bg:#111;--sd-card:#1c1c1c;--sd-text:#e1e1e1;--sd-muted:#aaa;--sd-border:#333;--sd-hover:#272727;--sd-green:#72d69b;--sd-warm:#f2bd62;color-scheme:dark}}
  *{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}button,a,input,select{outline-offset:3px}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--sd-primary)}button{transition:background-color .15s,box-shadow .15s,color .15s}button:active:not(:disabled){scale:.96}h1,h2,h3,p{margin:0}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}svg{width:22px;height:22px;fill:currentColor;flex-shrink:0}button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:6px;min-height:40px;padding:0 16px;color:var(--sd-text);background:transparent}button:hover:not(:disabled){background:var(--sd-hover)}.icon-button{width:42px;padding:0;flex-shrink:0}.primary{background:var(--sd-primary);color:#fff;font-weight:600}.primary:hover:not(:disabled){background:color-mix(in srgb,var(--sd-primary) 85%,#000)}.outlined{border:1px solid var(--sd-border);background:var(--sd-card)}.text-button{color:var(--sd-primary);font-weight:600}.danger{color:#d94343}.small{font-size:13px}.muted{color:var(--sd-muted)}.eyebrow{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:var(--sd-muted)}.row{display:flex;align-items:center;gap:12px}.spread{justify-content:space-between}.grow{flex:1;min-width:0}.stack{display:flex;flex-direction:column;gap:8px}.hidden{display:none}
  .toolbar{height:65px;display:flex;align-items:center;gap:12px;padding:0 24px;background:var(--sd-card);border-bottom:1px solid var(--sd-border);position:sticky;top:0;z-index:4}.brand-icon{color:var(--sd-primary);display:flex}.brand-icon svg{width:30px;height:30px}.brand{font-size:18px;font-weight:500;letter-spacing:-.3px}.brand span{font-weight:700}.toolbar-end{margin-left:auto;display:flex;align-items:center;gap:10px}.demo-label{padding:5px 9px;border-radius:4px;background:var(--sd-hover);font-size:12px;color:var(--sd-muted)}.shell{display:grid;grid-template-columns:232px 1fr;min-height:calc(100vh - 65px)}
  nav{position:sticky;top:65px;height:calc(100vh - 65px);overflow:auto;padding:26px 14px 18px;background:var(--sd-card);border-right:1px solid var(--sd-border);display:flex;flex-direction:column;gap:4px}nav .eyebrow{padding:0 14px;margin:10px 0}nav button{width:100%;justify-content:flex-start;padding:0 13px;gap:13px;min-height:44px;font-weight:500}nav button svg{color:var(--sd-muted)}nav button.active{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 11%,transparent)}nav button.active svg{color:var(--sd-primary)}.nav-count{margin-left:auto;color:var(--sd-muted);font-size:12px;font-variant-numeric:tabular-nums}.nav-divider{height:1px;background:var(--sd-border);margin:17px 12px}.nav-bottom{margin-top:auto;padding-top:32px}.connection{display:flex;align-items:center;gap:7px;padding:14px 13px 0;font-size:12px;color:var(--sd-muted)}.connection svg{width:16px;height:16px;color:var(--sd-green)}
  main{width:100%;max-width:1440px;margin:0 auto;padding:36px 40px 60px;min-width:0}.page-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:26px}.page-heading h1{font-size:28px;font-weight:500;letter-spacing:-.6px;margin-bottom:8px}.page-heading p{font-size:14px;line-height:1.6;color:var(--sd-muted)}.heading-actions{display:flex;gap:8px;flex-shrink:0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:30px}.stat{background:var(--sd-card);border:1px solid var(--sd-border);border-radius:12px;padding:18px 20px;display:flex;align-items:center;gap:16px}.stat-icon{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--sd-primary) 10%,transparent);color:var(--sd-primary)}.stat:nth-child(2) .stat-icon{color:var(--sd-warm);background:color-mix(in srgb,var(--sd-warm) 10%,transparent)}.stat:nth-child(3) .stat-icon{color:var(--sd-green);background:color-mix(in srgb,var(--sd-green) 10%,transparent)}.stat-value{font-size:24px;font-weight:500;line-height:1.2;font-variant-numeric:tabular-nums}.stat-label{font-size:12px;color:var(--sd-muted);margin-top:4px}
  .filterbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:25px}.search{position:relative;width:300px}.search svg{position:absolute;left:13px;top:11px;color:var(--sd-muted);width:20px}.search input{padding-left:42px;width:100%;height:42px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:7px}.tabs{display:flex;gap:4px}.tabs button{color:var(--sd-muted);border-radius:20px;padding:0 15px;min-height:34px}.tabs button.selected{background:color-mix(in srgb,var(--sd-primary) 12%,transparent);color:var(--sd-primary);font-weight:600}.section-title{display:flex;align-items:center;gap:10px;margin:26px 0 15px}.section-title h2{font-size:17px;font-weight:500}.section-title>svg{color:var(--sd-muted);width:21px}.section-title span{font-size:12px;color:var(--sd-muted)}.section-title button{margin-left:auto;min-height:32px;font-size:13px}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.scene-card{border:1px solid var(--sd-border);background:var(--sd-card);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0;transition:box-shadow .15s,border-color .15s}.scene-card:hover{box-shadow:0 3px 12px #0000000a;border-color:color-mix(in srgb,var(--sd-muted) 45%,var(--sd-border))}.scene-card.matching{border-color:color-mix(in srgb,var(--sd-green) 37%,var(--sd-border))}.card-main{padding:20px 20px 14px;flex:1}.scene-symbol{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--sd-warm);background:color-mix(in srgb,var(--sd-warm) 12%,transparent)}.scene-symbol.night{color:#9581d7;background:color-mix(in srgb,#9581d7 12%,transparent)}.scene-symbol.relax{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 10%,transparent)}.card-heading{margin:17px 0 6px;display:flex;align-items:center;gap:8px}.card-heading h3{font-weight:500;font-size:18px;overflow-wrap:anywhere}.card-meta{color:var(--sd-muted);font-size:12px}.badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:5px 8px;border-radius:20px;color:var(--sd-muted);background:var(--sd-hover);white-space:nowrap}.badge svg{width:13px;height:13px}.badge.on{color:var(--sd-green);background:color-mix(in srgb,var(--sd-green) 10%,transparent)}.badge.unavailable{color:var(--sd-warm)}.swatches{display:flex;align-items:center;gap:6px;margin-top:20px;min-height:22px}.swatch{width:18px;height:18px;border-radius:50%;background:var(--color,#f1be69);border:1px solid #00000012}.swatch.off{background:var(--sd-hover);border-color:var(--sd-border)}.swatches span:last-child{margin-left:5px;font-size:12px;color:var(--sd-muted)}.card-footer{padding:9px 12px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--sd-border)}.card-footer button{font-size:13px;min-height:34px;padding:0 10px}.card-footer .icon-button{width:34px;padding:0}.card-footer svg{width:19px}.master-rooms{display:flex;flex-direction:column;gap:9px;margin-top:20px}.master-room{display:flex;gap:8px;align-items:center;font-size:12px}.master-room .room-state{margin-left:auto;color:var(--sd-muted)}.master-room svg{width:15px;height:15px;color:var(--sd-muted)}.master-room .is-on{color:var(--sd-green)}.progress{height:3px;border-radius:5px;background:var(--sd-hover);margin-top:18px;overflow:hidden}.progress span{display:block;height:100%;background:var(--sd-green)}
  .area-icon{display:inline-flex;width:22px;height:22px;flex-shrink:0;--mdc-icon-size:22px}
  .note{display:flex;align-items:flex-start;gap:10px;color:var(--sd-muted);font-size:13px;line-height:1.6;padding:16px 18px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:9px;margin-top:30px}.note svg{width:18px;height:18px;margin-top:1px;flex-shrink:0;color:var(--sd-primary)}.empty{text-align:center;padding:60px 20px;border:1px dashed var(--sd-border);border-radius:12px;background:var(--sd-card)}.empty>svg{width:48px;height:48px;color:var(--sd-primary);margin-bottom:14px}.empty h2{font-size:20px;font-weight:500}.empty p{color:var(--sd-muted);margin:10px auto 22px;max-width:390px;line-height:1.6}.error{padding:13px 16px;border-radius:8px;background:color-mix(in srgb,#d94343 10%,var(--sd-card));color:#d94343;margin-bottom:18px;line-height:1.5;display:flex;align-items:center;gap:10px}.error button{margin-left:auto;color:inherit}.settings{max-width:820px}.settings-section{border:1px solid var(--sd-border);border-radius:12px;background:var(--sd-card);padding:24px;margin-bottom:20px}.settings-section h2{font-size:18px;font-weight:500;margin-bottom:10px}.settings-section p{color:var(--sd-muted);line-height:1.7;margin-bottom:16px}.settings-row{padding:15px 0;border-bottom:1px solid var(--sd-border);display:flex;align-items:center;justify-content:space-between;gap:20px}.settings-row:last-child{border-bottom:0}.settings-row strong{font-weight:500}.settings-row p{font-size:12px;margin:4px 0 0}.settings-row>span{font-variant-numeric:tabular-nums;white-space:nowrap}.settings a{color:var(--sd-primary)}
  dialog{width:min(860px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:0;border:1px solid var(--sd-border);border-radius:16px;background:var(--sd-card);color:var(--sd-text);box-shadow:0 16px 60px #0004;overflow:hidden}dialog::backdrop{background:#0008;backdrop-filter:blur(2px)}.dialog-layout{display:flex;flex-direction:column;max-height:calc(100dvh - 50px)}.dialog-header{padding:21px 24px;border-bottom:1px solid var(--sd-border);display:flex;gap:12px;align-items:center}.dialog-header h2{font-size:21px;font-weight:500}.dialog-header p{font-size:12px;color:var(--sd-muted);margin-top:5px}.dialog-header .icon-button{margin-left:auto}.dialog-content{padding:24px;overflow:auto}.dialog-footer{padding:14px 24px;border-top:1px solid var(--sd-border);display:flex;gap:8px;justify-content:flex-end}.dialog-footer .danger{margin-right:auto}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.field{display:flex;flex-direction:column;gap:7px;font-size:13px}.field>span{font-weight:500}.field small{font-size:12px;line-height:1.5;color:var(--sd-muted)}input:where(:not([type=checkbox]):not([type=range]):not([type=color])),select{height:44px;padding:0 12px;border:1px solid var(--sd-border);border-radius:7px;background:var(--sd-card);color:var(--sd-text);min-width:0}select{max-width:100%}input[type=range],input[type=checkbox]{accent-color:var(--sd-primary)}input[type=checkbox]{width:18px;height:18px;cursor:pointer}input[type=range]{width:100%;margin:9px 0}input[type=color]{height:38px;width:100%;padding:3px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:6px}.icon-picker{display:flex;gap:5px;flex-wrap:wrap}.icon-picker button{padding:0;width:39px;border:1px solid transparent}.icon-picker button.selected{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 12%,transparent);border-color:var(--sd-primary)}.form-section{margin-top:25px;padding-top:22px;border-top:1px solid var(--sd-border)}.form-section h3{font-size:15px;font-weight:500}.form-section>p{color:var(--sd-muted);font-size:12px;line-height:1.6;margin-top:6px}.light-list{display:flex;flex-direction:column;gap:9px;margin-top:15px}.light-editor{border:1px solid var(--sd-border);border-radius:9px;overflow:hidden}.light-editor.selected{border-color:color-mix(in srgb,var(--sd-primary) 35%,var(--sd-border))}.light-row{display:flex;align-items:center;gap:10px;padding:10px 14px;min-height:56px}.light-row label{display:flex;align-items:center;gap:12px;flex:1;cursor:pointer;min-width:0}.light-row svg{color:var(--sd-warm);width:20px}.light-row small{font-size:11px;color:var(--sd-muted);display:block;margin-top:3px;overflow-wrap:anywhere}.light-controls{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:16px;background:var(--sd-bg);border-top:1px solid var(--sd-border)}.light-controls label{font-size:12px;display:block}.light-controls .value{float:right;color:var(--sd-muted);font-variant-numeric:tabular-nums}.power-choice{display:flex;background:var(--sd-hover);padding:2px;border-radius:6px}.power-choice button{padding:0 10px;min-height:30px;font-size:12px}.power-choice button.selected{background:var(--sd-card);color:var(--sd-primary);box-shadow:0 1px 3px #0001}.color-mode{width:100%;margin-bottom:8px;height:34px!important;font-size:12px}.room-select{display:grid;grid-template-columns:1fr 1.2fr;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--sd-border)}.room-select>span{display:flex;gap:10px;align-items:center}.room-select svg{color:var(--sd-muted);width:20px}.inline-note{padding:12px 14px;background:var(--sd-hover);border-radius:7px;font-size:12px;color:var(--sd-muted);line-height:1.6;margin-top:15px}.entity-list{display:flex;flex-direction:column;gap:7px;margin-top:12px}.entity-list code{font-size:12px;padding:7px 10px;background:var(--sd-hover);border-radius:4px;overflow-wrap:anywhere}.toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:20;padding:14px 22px;border-radius:9px;background:var(--sd-text);color:var(--sd-card);box-shadow:0 5px 20px #0002;max-width:calc(100vw - 32px);display:flex;gap:10px;align-items:center}.toast svg{width:18px}.mobile-menu{display:none}.loading{padding:60px;text-align:center;color:var(--sd-muted)}
  @media(min-width:1500px){main{padding-left:55px;padding-right:55px}}
  @media(max-width:1180px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:28px 24px}.shell{grid-template-columns:205px 1fr}.heading-actions{flex-direction:column}.page-heading h1{font-size:25px}.stats{gap:10px}.stat{padding:15px 12px;gap:10px}}
  @media(max-width:760px){.toolbar{padding:0 12px;gap:7px}.brand{font-size:16px}.brand-icon svg{width:25px}.demo-label{display:none}.mobile-menu{display:inline-flex}.shell{display:block}nav{display:none}nav.open{display:flex;position:fixed;left:0;top:65px;bottom:0;width:240px;z-index:8;box-shadow:10px 0 25px #0003}.nav-scrim{position:fixed;inset:65px 0 0;background:#0005;z-index:7}main{padding:25px 16px 40px}.page-heading{align-items:flex-start}.page-heading h1{font-size:24px}.page-heading p{font-size:13px}.heading-actions .outlined{display:none}.heading-actions .primary{padding:0 12px;font-size:13px;white-space:nowrap}.stats{gap:8px}.stat{padding:13px 10px;gap:7px}.stat-icon{width:30px;height:30px}.stat-icon svg{width:18px;height:18px}.stat-value{font-size:20px}.stat-label{font-size:10px}.filterbar{flex-direction:column;align-items:stretch;gap:12px}.search{width:100%}.tabs{justify-content:flex-start}.cards{gap:12px}.card-main{padding:16px}.card-heading h3{font-size:16px}.card-meta{font-size:11px}.badge{font-size:10px;padding:4px 6px}.scene-symbol{width:36px;height:36px;border-radius:9px}.scene-symbol svg{width:21px}.card-footer{padding:7px}.card-footer button{font-size:12px}.card-footer .text-button{gap:4px}.swatches span:last-child{font-size:11px}.swatch{width:14px;height:14px}.form-grid{grid-template-columns:1fr}.dialog-content{padding:18px}.dialog-header{padding:17px 18px}.dialog-footer{padding:12px 18px}.light-controls{gap:12px}.toolbar-end{gap:2px}.master-room{flex-wrap:wrap}.settings-row{gap:12px}.settings-row>span{font-size:12px}}
  @media(max-width:420px){.cards{grid-template-columns:1fr}.stat-icon{display:none}.page-heading{gap:10px}.heading-actions .primary{font-size:12px}.brand span{display:none}.room-select{grid-template-columns:1fr;gap:8px}.light-controls{grid-template-columns:1fr}.settings-section{padding:18px}}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}button:active:not(:disabled){scale:1}dialog::backdrop{backdrop-filter:none}}
`;
function Tt(a = globalThis.crypto) {
  if (typeof a.randomUUID == "function") return a.randomUUID();
  const e = a.getRandomValues(new Uint8Array(16));
  e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
  const t = Array.from(e, (s) => s.toString(16).padStart(2, "0")).join("");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
function Nt(a, e) {
  if (!e || ["unknown", "unavailable"].includes(e.state)) return null;
  if (e.state !== a.state) return !1;
  if (a.state === "off") return !0;
  const t = e.attributes;
  for (const [s, i] of [["brightness", 8], ["color_temp_kelvin", 150]]) {
    if (a[s] === void 0) continue;
    if (s === "color_temp_kelvin" && t.color_mode && t.color_mode !== "color_temp") return !1;
    const r = t[s];
    if (typeof r != "number" || !Number.isFinite(r)) return null;
    if (Math.abs(r - a[s]) > i) return !1;
  }
  if (a.hs_color) {
    if (["color_temp", "white"].includes(t.color_mode || "")) return !1;
    if (!t.hs_color || t.hs_color.some((i) => !Number.isFinite(i))) return null;
    const s = Math.abs(t.hs_color[0] - a.hs_color[0]) % 360;
    if (a.hs_color[1] > 5 && Math.min(s, 360 - s) > 5 || Math.abs(t.hs_color[1] - a.hs_color[1]) > 5) return !1;
  }
  return !0;
}
function Ue(a, e) {
  const t = a.kind === "master" ? (a.children || []).map((s) => {
    const i = e.scenes.find((r) => r.id === s);
    return i ? Ue(i, e).state : "unavailable";
  }) : Object.entries(a.targets || {}).map(([s, i]) => {
    const r = Nt(i, e.lights.find((o) => o.entity_id === s));
    return r === null ? "unavailable" : r ? "on" : "off";
  });
  return { state: t.includes("unavailable") ? "unavailable" : t.length > 0 && t.every((s) => s === "on") ? "on" : "off", matched: t.filter((s) => s === "on").length, total: t.length, unit: a.kind === "master" ? "rooms" : "lights" };
}
function re(a) {
  return { ...a, statuses: Object.fromEntries(a.scenes.map((e) => [e.id, Ue(e, a)])) };
}
function Y(a, e) {
  return a.kind === "room" ? a.targets || {} : Object.assign({}, ...(a.children || []).map((t) => e.scenes.find((s) => s.id === t)?.targets || {}));
}
function ke([a, e]) {
  const t = e / 100, s = (i) => {
    const r = (i + a / 60) % 6;
    return Math.round(255 * (1 - t * Math.max(0, Math.min(r, 4 - r, 1)))).toString(16).padStart(2, "0");
  };
  return `#${s(5)}${s(3)}${s(1)}`;
}
function Ut(a) {
  const [e, t, s] = [1, 3, 5].map((n) => parseInt(a.slice(n, n + 2), 16) / 255), i = Math.max(e, t, s), r = Math.min(e, t, s), o = i - r;
  return [((o === 0 ? 0 : i === e ? (t - s) / o % 6 : i === t ? (s - e) / o + 2 : (e - t) / o + 4) * 60 + 360) % 360, i === 0 ? 0 : o / i * 100];
}
const Re = "smarty-scene-designer-demo-v1";
function Pe() {
  const a = [{ id: "living_room", name: "Living room" }, { id: "bedroom", name: "Bedroom" }, { id: "kitchen", name: "Kitchen" }, { id: "office", name: "Office" }, { id: "hallway", name: "Hallway" }], e = { living_room: ["Floor lamp", "Sofa lamp", "Ceiling light"], bedroom: ["Bedside left", "Bedside right", "Bedroom ceiling"], kitchen: ["Kitchen pendants", "Counter lights"], office: ["Desk lamp", "Office ceiling"], hallway: ["Entrance light", "Hallway ceiling"] }, t = a.flatMap((i) => e[i.id].map((r, o) => ({ entity_id: `light.${i.id}_${o + 1}`, name: r, area_id: i.id, state: "on", attributes: { brightness: 102, color_temp_kelvin: 2700, color_mode: "color_temp", supported_color_modes: ["color_temp", "hs"], min_color_temp_kelvin: 2e3, max_color_temp_kelvin: 6500 } }))), s = a.flatMap((i, r) => ["Relax", "Cozy", "Good night"].map((o, d) => {
    const n = Object.fromEntries(t.filter((p) => p.area_id === i.id).map((p, f) => [p.entity_id, d === 2 ? { state: "off" } : { state: "on", brightness: d === 0 ? 102 : f === 0 ? 64 : 38, color_temp_kelvin: d === 0 ? 2700 : 2200 }]));
    return { id: `${i.id}_${d}`, name: o, kind: "room", area_id: i.id, icon: d === 0 ? "mdi:sofa" : d === 1 ? "mdi:weather-sunset" : "mdi:weather-night", targets: n, transition: 2, off_mode: d === 2 ? "none" : "lights_off" };
  }));
  s.push({ id: "master_evening", name: "Evening at home", kind: "master", icon: "mdi:weather-sunset", children: a.map((i) => `${i.id}_1`), transition: 2, off_mode: "lights_off" }, { id: "master_goodnight", name: "Good night", kind: "master", icon: "mdi:weather-night", children: a.map((i) => `${i.id}_2`), transition: 3, off_mode: "none" });
  for (const i of t)
    if (["living_room", "bedroom"].includes(i.area_id)) {
      const r = s.find((o) => o.id === `${i.area_id}_1`).targets[i.entity_id];
      Object.assign(i.attributes, r);
    }
  return re({ revision: 0, scenes: s, areas: a, lights: t, statuses: {}, entity_ids: {} });
}
function Rt() {
  try {
    const a = localStorage.getItem(Re);
    if (a) {
      const e = JSON.parse(a);
      if (Array.isArray(e.scenes) && Array.isArray(e.lights) && Array.isArray(e.areas)) return re(e);
    }
  } catch {
  }
  return Pe();
}
const R = "smarty_scene_designer", G = { "mdi:palette": C, "mdi:sofa": Te, "mdi:weather-night": Ne, "mdi:weather-sunset": Vt, "mdi:lightbulb": ze, "mdi:movie": Lt, "mdi:home": Oe, "mdi:power": Ht }, m = (a) => l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${a}></path></svg>`, P = (a) => /bed/i.test(a) ? vt : /kitchen/i.test(a) ? Mt : /office|study/i.test(a) ? yt : /hall|entrance/i.test(a) ? _t : Te, _ = (a) => a instanceof Error ? a.message : typeof a == "object" && a && "message" in a ? String(a.message) : "Something went wrong. Please try again.", I = class I extends O {
  constructor() {
    super(...arguments), this.demo = !1, this.data = { revision: 0, scenes: [], areas: [], lights: [], statuses: {}, entity_ids: {} }, this.view = "all", this.query = "", this.filter = "all", this.draft = null, this.error = "", this.dialogError = "", this.busy = "", this.loading = !0, this.toast = "", this.menuOpen = !1, this.appearance = "system", this.showAllLights = !1, this.confirmDelete = !1, this.initialized = !1, this.connectedEpoch = 0, this.editorRevision = 0, this.refreshInFlight = !1, this.refreshAgain = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.connectedEpoch++;
    try {
      this.appearance = localStorage.getItem("smarty-appearance") || "system";
    } catch {
    }
    this.applyTheme(), this.hasAttribute("demo") && (this.demo = !0, this.data = Rt(), this.loading = !1), this.hass && !this.demo && this.initialize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.connectedEpoch++, this.unsubscribe?.(), this.unsubscribe = void 0, this.initialized = !1, clearTimeout(this.reloadTimer), clearTimeout(this.toastTimer);
  }
  updated(e) {
    if (e.has("hass") && this.hass && (this.toggleAttribute("ha-dark", !!this.hass.themes?.darkMode && this.appearance === "system"), !this.demo && !this.initialized && this.initialize()), e.has("draft")) {
      const t = this.renderRoot.querySelector("dialog");
      if (this.draft && t && !t.open)
        try {
          t.showModal();
        } catch (s) {
          this.draft = null, this.error = `Could not open the scene editor: ${_(s)}`;
        }
      !this.draft && t?.open && t.close();
    }
  }
  async initialize() {
    if (this.initialized || !this.hass) return;
    this.initialized = !0;
    const e = this.connectedEpoch;
    try {
      const t = await this.hass.connection.subscribeEvents(() => this.scheduleRefresh(), `${R}_updated`);
      if (e !== this.connectedEpoch) {
        t();
        return;
      }
      this.unsubscribe = t, await this.refresh();
    } catch (t) {
      this.error = _(t), this.initialized = !1, this.loading = !1;
    }
  }
  scheduleRefresh() {
    clearTimeout(this.reloadTimer), this.reloadTimer = setTimeout(() => {
      this.refresh();
    }, 150);
  }
  async refresh() {
    if (!(!this.hass || this.demo)) {
      if (this.refreshInFlight) {
        this.refreshAgain = !0;
        return;
      }
      this.refreshInFlight = !0;
      try {
        this.data = await this.hass.callWS({ type: `${R}/get` }), this.error = "";
      } catch (e) {
        this.error = _(e);
      } finally {
        this.loading = !1, this.refreshInFlight = !1, this.refreshAgain && (this.refreshAgain = !1, this.scheduleRefresh());
      }
    }
  }
  applyTheme() {
    this.appearance === "system" ? this.removeAttribute("theme") : this.setAttribute("theme", this.appearance), this.toggleAttribute("ha-dark", !!this.hass?.themes?.darkMode && this.appearance === "system");
    try {
      localStorage.setItem("smarty-appearance", this.appearance);
    } catch {
    }
  }
  cycleTheme() {
    this.appearance = this.appearance === "system" ? "light" : this.appearance === "light" ? "dark" : "system", this.applyTheme(), this.notify(`Appearance: ${this.appearance === "system" ? this.demo ? "system" : "Home Assistant" : this.appearance}`);
  }
  notify(e) {
    this.toast = e, clearTimeout(this.toastTimer), this.toastTimer = setTimeout(() => this.toast = "", 4e3);
  }
  persistDemo() {
    this.data = re(this.data);
    try {
      localStorage.setItem(Re, JSON.stringify(this.data));
    } catch {
      this.error = "Browser storage is full or disabled. Demo changes will not survive a reload.";
    }
  }
  navigate(e) {
    this.view = e, this.query = "", this.filter = "all", this.menuOpen = !1;
  }
  areaName(e) {
    return this.data.areas.find((t) => t.id === e)?.name || "Missing room";
  }
  sceneLabel(e) {
    return `${e.kind === "master" ? "Master" : this.areaName(e.area_id)} · ${e.name}`;
  }
  openEditor(e, t = "room", s) {
    this.editorRevision = this.data.revision, this.dialogError = "", this.showAllLights = !1, this.confirmDelete = !1;
    try {
      this.draft = e ? structuredClone(e) : { id: Tt(), name: "", kind: t, icon: t === "master" ? "mdi:home" : "mdi:sofa", area_id: t === "room" ? s || (this.view.startsWith("area:") ? this.view.slice(5) : this.data.areas[0]?.id || "") : void 0, targets: t === "room" ? {} : void 0, children: t === "master" ? [] : void 0, transition: 2, off_mode: "none" };
    } catch (i) {
      this.error = `Could not open the scene editor: ${_(i)}`;
    }
  }
  closeEditor() {
    this.busy || (this.draft = null, this.dialogError = "");
  }
  edit(e) {
    this.draft = { ...this.draft, ...e }, this.dialogError = "";
  }
  updateTarget(e, t) {
    const s = { ...this.draft.targets[e], ...t };
    s.state === "off" ? this.edit({ targets: { ...this.draft.targets, [e]: { state: "off" } } }) : this.edit({ targets: { ...this.draft.targets, [e]: s } });
  }
  capture(e) {
    if (e.state === "off") return { state: "off" };
    const t = e.attributes, s = { state: "on" };
    return t.brightness !== void 0 && t.brightness > 0 && (s.brightness = t.brightness), t.color_mode === "color_temp" && t.color_temp_kelvin ? s.color_temp_kelvin = t.color_temp_kelvin : t.hs_color && (s.hs_color = [...t.hs_color]), s;
  }
  toggleLight(e, t) {
    const s = { ...this.draft.targets };
    t ? s[e.entity_id] = this.capture(e) : delete s[e.entity_id], this.edit({ targets: s });
  }
  setColorMode(e, t) {
    const s = { ...this.draft.targets[e.entity_id] };
    delete s.hs_color, delete s.color_temp_kelvin, t === "temperature" && (s.color_temp_kelvin = Math.max(e.attributes.min_color_temp_kelvin || 2e3, Math.min(e.attributes.max_color_temp_kelvin || 6500, 2700))), t === "color" && (s.hs_color = e.attributes.hs_color || [35, 65]), this.edit({ targets: { ...this.draft.targets, [e.entity_id]: s } });
  }
  validation() {
    const e = this.draft;
    if (!e.name.trim()) return "Give your scene a name.";
    if (e.name.length > 80) return "Scene names can contain up to 80 characters.";
    if (e.kind === "room" && !e.area_id) return "Choose a room. Create rooms in Home Assistant under Settings → Areas first.";
    if (e.kind === "room" && !Object.keys(e.targets || {}).length) return "Select at least one light.";
    if (e.kind === "master" && !e.children?.length) return "Choose at least one room scene.";
    if (!Number.isFinite(e.transition) || e.transition < 0 || e.transition > 60) return "Transition must be between 0 and 60 seconds.";
    if (this.data.scenes.some((t) => t.id !== e.id && t.kind === e.kind && t.area_id === e.area_id && t.name.toLowerCase() === e.name.trim().toLowerCase())) return "That scene name already exists in this room.";
    if (e.off_mode === "scene" && (!e.off_scene_id || e.off_scene_id === e.id)) return "Choose a different scene for the switch off action.";
    if (e.off_mode === "lights_off" && Object.values(Y(e, this.data)).every((t) => t.state === "off")) return "An all-off scene needs a different off scene or no switch.";
    if (e.kind === "master") {
      const t = /* @__PURE__ */ new Set();
      for (const s of e.children || []) {
        const i = this.data.scenes.find((r) => r.id === s);
        if (!i) return "A selected room scene no longer exists.";
        for (const r of Object.keys(i.targets || {})) {
          if (t.has(r)) return "Two selected room scenes control the same light. Remove one of those selections.";
          t.add(r);
        }
      }
    }
    return "";
  }
  async save() {
    if (this.dialogError = this.validation(), !this.dialogError) {
      this.busy = "save";
      try {
        const e = structuredClone(this.draft);
        e.name = e.name.trim(), this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: [...this.data.scenes.filter((t) => t.id !== e.id), e] }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${R}/save`, scene: e, revision: this.editorRevision }), this.draft = null, this.notify(`“${e.name}” saved`);
      } catch (e) {
        this.dialogError = _(e);
      } finally {
        this.busy = "";
      }
    }
  }
  async deleteScene() {
    const e = this.draft, t = this.data.scenes.find((s) => s.children?.includes(e.id) || s.off_scene_id === e.id);
    if (t) {
      this.dialogError = `Remove the reference in “${t.name}” before deleting this scene.`;
      return;
    }
    this.busy = "delete";
    try {
      this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: this.data.scenes.filter((s) => s.id !== e.id) }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${R}/delete`, scene_id: e.id, revision: this.editorRevision }), this.draft = null, this.notify(`“${e.name}” deleted`);
    } catch (s) {
      this.dialogError = _(s);
    } finally {
      this.busy = "";
    }
  }
  async activate(e) {
    this.busy = e.id, this.error = "";
    try {
      if (this.demo) {
        const t = Y(e, this.data);
        this.data = { ...this.data, lights: this.data.lights.map((s) => {
          const i = t[s.entity_id];
          if (!i) return s;
          const { state: r, ...o } = i;
          return { ...s, state: r, attributes: { ...s.attributes, ...o, ...i.color_temp_kelvin ? { color_mode: "color_temp" } : i.hs_color ? { color_mode: "hs" } : {} } };
        }) }, this.persistDemo();
      } else {
        const t = this.data.entity_ids[e.id]?.scene;
        if (!t) throw new Error("Home Assistant is still creating this scene entity. Try again in a moment.");
        await this.hass.callService("scene", "turn_on", { entity_id: t }), await this.refresh();
      }
      this.notify(`${this.demo ? "Demo: " : ""}“${e.name}” applied`);
    } catch (t) {
      this.error = _(t);
    } finally {
      this.busy = "";
    }
  }
  exportScenes() {
    const e = new Blob([JSON.stringify({ format: "smarty-scene-designer", version: 1, scenes: this.data.scenes }, null, 2)], { type: "application/json" }), t = URL.createObjectURL(e), s = document.createElement("a");
    s.href = t, s.download = "smarty-scenes.json", s.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3), this.notify("Scene definitions exported");
  }
  filteredScenes() {
    return this.data.scenes.filter((e) => (this.view === "master" ? e.kind === "master" : this.view.startsWith("area:") ? e.kind === "room" && e.area_id === this.view.slice(5) : !0) && (this.filter === "all" || (this.filter === "matching" ? this.data.statuses[e.id]?.state === "on" : e.kind === this.filter)) && `${e.name} ${e.kind === "room" ? this.areaName(e.area_id) : "master"}`.toLowerCase().includes(this.query.toLowerCase()));
  }
  render() {
    const e = this.appearance === "light" ? Ot : this.appearance === "dark" ? Ne : St;
    return l`
      <header class="toolbar"><button class="icon-button mobile-menu" aria-label="Toggle rooms menu" @click=${() => this.menuOpen = !this.menuOpen}>${m(Ae)}</button>${this.demo ? h : l`<button class="icon-button" aria-label="Toggle Home Assistant sidebar" @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: !0, composed: !0 }))}>${m(Ae)}</button>`}<div class="brand-icon">${m(C)}</div><div class="brand"><span>Smarty</span> Scene Designer</div><div class="toolbar-end">${this.demo ? l`<span class="demo-label">Demo · no devices connected</span>` : h}<button class="icon-button" aria-label="Change theme" title=${`Appearance: ${this.appearance}`} @click=${this.cycleTheme}>${m(e)}</button><button class="icon-button" aria-label="Settings" @click=${() => this.navigate("settings")}>${m(_e)}</button></div></header>
      <div class="shell">${this.menuOpen ? l`<div class="nav-scrim" @click=${() => this.menuOpen = !1}></div>` : h}${this.renderNav()}<main>${this.error ? l`<div class="error" role="alert">${m(U)}<span>${this.error}</span><button @click=${() => {
      this.refresh();
    }}>Retry</button></div>` : h}${this.loading ? l`<div class="loading">Loading your rooms and scenes…</div>` : this.view === "settings" ? this.renderSettings() : this.renderScenes()}</main></div>
      ${this.renderEditor()}${this.toast ? l`<div class="toast" role="status">${m(K)}${this.toast}</div>` : h}`;
  }
  renderNav() {
    return l`<nav class=${this.menuOpen ? "open" : ""} aria-label="Scene navigation"><div class="eyebrow">Scene library</div><button class=${this.view === "all" ? "active" : ""} @click=${() => this.navigate("all")}>${m(Et)}All scenes<span class="nav-count">${this.data.scenes.length}</span></button><button class=${this.view === "master" ? "active" : ""} @click=${() => this.navigate("master")}>${m(J)}Master scenes<span class="nav-count">${this.data.scenes.filter((e) => e.kind === "master").length}</span></button><div class="nav-divider"></div><div class="eyebrow">Your rooms</div>${this.data.areas.map((e) => l`<button class=${this.view === `area:${e.id}` ? "active" : ""} @click=${() => this.navigate(`area:${e.id}`)}>${e.icon ? l`<ha-icon class="area-icon" .icon=${e.icon} aria-hidden="true"></ha-icon>` : m(P(e.name))}${e.name}<span class="nav-count">${this.data.scenes.filter((t) => t.area_id === e.id).length}</span></button>`)}${this.data.areas.length ? h : l`<p class="muted small" style="padding:12px">Your Home Assistant areas will appear here.</p>`}<div class="nav-bottom"><button class=${this.view === "settings" ? "active" : ""} @click=${() => this.navigate("settings")}>${m(_e)}Settings & help</button><div class="connection">${m(this.demo ? we : $t)}${this.demo ? "Interactive demo" : this.error ? "Connection needs attention" : "Home Assistant connected"}</div></div></nav>`;
  }
  renderScenes() {
    const e = this.filteredScenes(), t = this.data.scenes.filter((d) => this.data.statuses[d.id]?.state === "on").length, s = this.view === "master" ? "Master scenes" : this.view.startsWith("area:") ? this.areaName(this.view.slice(5)) : "Your scenes", i = this.view === "master" ? "One scene. Every room, just the way you like it." : this.view.startsWith("area:") ? "Set the mood, one light at a time." : "The right atmosphere, in every room.", r = [];
    e.some((d) => d.kind === "master") && r.push({ title: "Master scenes", path: J, scenes: e.filter((d) => d.kind === "master") });
    for (const d of this.data.areas) {
      const n = e.filter((p) => p.area_id === d.id && p.kind === "room");
      n.length && r.push({ title: d.name, path: P(d.name), scenes: n, area: d.id });
    }
    const o = e.filter((d) => d.kind === "room" && !this.data.areas.some((n) => n.id === d.area_id));
    return o.length && r.push({ title: "Missing rooms", path: U, scenes: o }), l`<div class="page-heading"><div><h1>${s}</h1><p>${i}</p></div><div class="heading-actions">${this.view === "all" ? l`<button class="outlined" @click=${() => this.openEditor(void 0, "master")}>${m(J)}New master</button>` : h}<button class="primary" @click=${() => this.openEditor(void 0, this.view === "master" ? "master" : "room")}>${m(Le)}${this.view === "master" ? "New master" : "New scene"}</button></div></div>
      <div class="stats"><div class="stat"><div class="stat-icon">${m(C)}</div><div><div class="stat-value">${this.data.scenes.length}</div><div class="stat-label">Saved scenes</div></div></div><div class="stat"><div class="stat-icon">${m(Oe)}</div><div><div class="stat-value">${this.data.areas.length}</div><div class="stat-label">Rooms in your home</div></div></div><div class="stat"><div class="stat-icon">${m(K)}</div><div><div class="stat-value">${t}</div><div class="stat-label">Currently matching</div></div></div></div>
      <div class="filterbar"><div class="tabs" aria-label="Filter scenes">${[["all", "All"], ["room", "Room scenes"], ["master", "Master scenes"], ["matching", "Matching"]].filter(([d]) => this.view === "all" || !["room", "master"].includes(d)).map(([d, n]) => l`<button class=${this.filter === d ? "selected" : ""} aria-pressed=${this.filter === d} @click=${() => this.filter = d}>${n}</button>`)}</div><label class="search">${m(At)}<input aria-label="Search scenes" placeholder="Search scenes" .value=${this.query} @input=${(d) => this.query = d.target.value}></label></div>
      ${r.length ? r.map((d) => l`<section><div class="section-title">${m(d.path)}<h2>${d.title}</h2><span>${d.scenes.length} scenes</span><button class="text-button" @click=${() => this.openEditor(void 0, d.area ? "room" : "master", d.area)}>${m(Le)}Add scene</button></div><div class="cards">${ye(d.scenes, (n) => n.id, (n) => this.renderCard(n))}</div></section>`) : l`<div class="empty">${m(C)}<h2>${this.query || this.filter !== "all" ? "No scenes match your filter" : "Start with a little atmosphere"}</h2><p>${this.query || this.filter !== "all" ? "Try another search or filter to find your scenes." : "Create a room scene with your favorite light settings, then bring rooms together in a master scene."}</p><button class="primary" @click=${() => this.query || this.filter !== "all" ? (this.query = "", this.filter = "all") : this.openEditor(void 0, this.view === "master" ? "master" : "room")}>${this.query || this.filter !== "all" ? "Clear filters" : "Create your first scene"}</button></div>`}
      <div class="note">${m(we)}<span><strong>Matching means your lights look right.</strong> Status follows your devices, even when you change a light manually. Multiple scenes can match at once.</span></div>`;
  }
  renderCard(e) {
    const t = this.data.statuses[e.id] || { state: "unavailable", matched: 0, total: 0 }, s = Object.values(e.targets || {}), i = Object.keys(Y(e, this.data)).some((o) => {
      const d = this.data.lights.find((n) => n.entity_id === o);
      return !d || ["unavailable", "unknown"].includes(d.state);
    }), r = e.icon === "mdi:weather-night" ? "night" : e.icon === "mdi:sofa" ? "relax" : "";
    return l`<article class="scene-card ${t.state === "on" ? "matching" : ""}"><div class="card-main"><div class="row spread"><div class="scene-symbol ${r}">${m(G[e.icon] || C)}</div><span class="badge ${t.state}">${t.state === "on" ? m(bt) : t.state === "unavailable" ? m(U) : h}${t.state === "on" ? "Matching" : t.state === "unavailable" ? "Unavailable" : e.kind === "master" ? `${t.matched} of ${t.total} rooms` : "Not matching"}</span></div><div class="card-heading"><h3>${e.name}</h3></div><div class="card-meta">${e.kind === "master" ? `${e.children?.length || 0} rooms` : `${s.length} ${s.length === 1 ? "light" : "lights"}`} · ${e.transition}s transition${e.off_mode !== "none" ? " · Switch enabled" : ""}</div>
      ${e.kind === "master" ? l`<div class="master-rooms">${(e.children || []).map((o) => {
      const d = this.data.scenes.find((n) => n.id === o);
      return l`<div class="master-room">${m(this.data.statuses[o]?.state === "on" ? K : P(this.areaName(d?.area_id)))}<span>${this.areaName(d?.area_id)}</span><span class="room-state">${d?.name || "Missing scene"}</span></div>`;
    })}</div><div class="progress"><span style=${`width:${t.total ? t.matched / t.total * 100 : 0}%`}></span></div>` : l`<div class="swatches">${s.slice(0, 7).map((o) => l`<span class="swatch ${o.state === "off" ? "off" : ""}" title=${o.state === "off" ? "Off" : o.color_temp_kelvin ? `${o.color_temp_kelvin} K` : "On"} style=${`--color:${o.hs_color ? ke(o.hs_color) : o.color_temp_kelvin && o.color_temp_kelvin > 4500 ? "#c9dfff" : "#efbd73"}`}></span>`)}<span>${s.every((o) => o.state === "off") ? "All lights off" : `${s.filter((o) => o.state === "on").length} ${s.filter((o) => o.state === "on").length === 1 ? "light" : "lights"} on`}</span></div>`}</div><div class="card-footer"><button class="text-button" aria-label=${`Activate ${this.sceneLabel(e)}`} ?disabled=${!!this.busy || i} @click=${() => {
      this.activate(e);
    }}>${m(Ct)}${this.busy === e.id ? "Applying…" : "Activate"}</button><button class="icon-button" aria-label=${`Edit ${this.sceneLabel(e)}`} title="Edit scene" @click=${() => this.openEditor(e)}>${m(kt)}</button></div></article>`;
  }
  renderSettings() {
    return l`<div class="page-heading"><div><h1>Settings & help</h1><p>A little control over how Scene Designer feels and works.</p></div></div><div class="settings"><section class="settings-section"><h2>Appearance</h2><p>Uses Home Assistant’s theme colors by default.</p><label class="field"><span>Color mode</span><select .value=${this.appearance} @change=${(e) => {
      this.appearance = e.target.value, this.applyTheme();
    }}><option value="system" ?selected=${this.appearance === "system"}>${this.demo ? "Follow system" : "Follow Home Assistant"}</option><option value="light" ?selected=${this.appearance === "light"}>Light</option><option value="dark" ?selected=${this.appearance === "dark"}>Dark</option></select></label></section><section class="settings-section"><h2>Scene matching</h2><p>A scene matches when every saved light setting matches the device. These small tolerances account for device rounding.</p>${[["Brightness", "Only checked when explicitly saved.", "±3%"], ["White temperature", "Compared in Kelvin, in white temperature mode.", "±150 K"], ["Color", "Hue wraps correctly around the color wheel.", "±5° hue / ±5% saturation"], ["Unavailable devices", "A missing device or attribute makes status unavailable.", "No false matches"], ["Lights that are off", "Brightness and color are ignored.", "On/off only"]].map(([e, t, s]) => l`<div class="settings-row"><div><strong>${e}</strong><p>${t}</p></div><span>${s}</span></div>`)}</section><section class="settings-section"><h2>Scenes & switches</h2><p>Every saved scene creates a native Home Assistant scene and a matching binary sensor. Choose an off action in the editor to create a switch as well. A master scene’s status follows all of its selected room scenes.</p><p>Saving edits does not change any lights. Use Activate to apply the scene. Scene definitions are stored in Home Assistant and included in your Home Assistant backups.</p><button class="outlined" @click=${this.exportScenes}>${m(wt)}Export scene definitions</button><p class="small" style="margin-top:12px">Export is a portable JSON reference. Restore your integration data using a Home Assistant backup.</p></section>${this.demo ? l`<section class="settings-section"><h2>Try the live status</h2><p>This preview uses sample rooms and stores changes only in this browser. Change a simulated light to see matching indicators update.</p><button class="outlined" @click=${() => {
      const e = this.data.lights[0];
      this.data = { ...this.data, lights: this.data.lights.map((t, s) => s === 0 ? { ...t, state: t.state === "on" ? "off" : "on" } : t) }, this.persistDemo(), this.notify(`${e.name} changed in demo`);
    }}>Toggle living room floor lamp</button><button class="text-button" @click=${() => {
      this.data = Pe(), this.persistDemo(), this.notify("Demo reset");
    }}>Reset demo</button></section>` : h}<p class="muted small">Smarty Scene Designer · v0.1.2 · <a href="https://github.com/mikaeltyrsen/smarty-scene-designer" target="_blank" rel="noopener noreferrer">Source & installation</a></p></div>`;
  }
  renderEditor() {
    const e = this.draft, t = !!e && this.data.scenes.some((s) => s.id === e.id);
    return l`<dialog aria-labelledby="editor-title" @cancel=${(s) => {
      s.preventDefault(), this.closeEditor();
    }}>${e ? l`<div class="dialog-layout"><header class="dialog-header"><div class="scene-symbol">${m(G[e.icon] || C)}</div><div><h2 id="editor-title">${t ? "Edit" : "New"} ${e.kind === "master" ? "master" : "room"} scene</h2><p>${e.kind === "master" ? "Bring your favorite room scenes together." : "Design a mood. Your lights change only when you activate it."}</p></div><button class="icon-button" aria-label="Close scene editor" ?disabled=${!!this.busy} @click=${this.closeEditor}>${m(xt)}</button></header><div class="dialog-content">${this.dialogError ? l`<div class="error" role="alert">${m(U)}${this.dialogError}</div>` : h}<div class="form-grid"><label class="field"><span>Scene name</span><input autofocus maxlength="80" placeholder=${e.kind === "master" ? "e.g. Evening at home" : "e.g. Cozy"} .value=${e.name} @input=${(s) => this.edit({ name: s.target.value })}></label>${e.kind === "room" ? l`<label class="field"><span>Room</span><select .value=${e.area_id || ""} @change=${(s) => this.edit({ area_id: s.target.value, targets: {} })}><option value="" disabled>Choose a room</option>${this.data.areas.map((s) => l`<option value=${s.id} ?selected=${e.area_id === s.id}>${s.name}</option>`)}</select></label>` : l`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(s) => this.edit({ transition: s.target.valueAsNumber })}><small>Seconds, applied to every selected room.</small></label>`}<div class="field"><span>Icon</span><div class="icon-picker">${Object.entries(G).map(([s, i]) => l`<button class=${e.icon === s ? "selected" : ""} aria-label=${`Icon ${s.slice(4)}`} aria-pressed=${e.icon === s} @click=${() => this.edit({ icon: s })}>${m(i)}</button>`)}</div></div>${e.kind === "room" ? l`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(s) => this.edit({ transition: s.target.valueAsNumber })}><small>Seconds. Supported lights fade to their new settings.</small></label>` : h}</div>${e.kind === "room" ? this.renderRoomEditor(e) : this.renderMasterEditor(e)}<section class="form-section"><h3>Home Assistant switch</h3><p>Choose what switching this scene off should do. Its on/off status always follows the lights.</p><label class="field" style="margin-top:14px"><span>When switched off</span><select .value=${e.off_mode} @change=${(s) => this.edit({ off_mode: s.target.value, off_scene_id: void 0 })}><option value="none" ?selected=${e.off_mode === "none"}>No switch — scene and matching sensor only</option><option value="lights_off" ?selected=${e.off_mode === "lights_off"}>Turn off the lights included in this scene</option><option value="scene" ?selected=${e.off_mode === "scene"}>Activate another scene</option></select></label>${e.off_mode === "scene" ? l`<label class="field" style="margin-top:12px"><span>Off scene</span><select .value=${e.off_scene_id || ""} @change=${(s) => this.edit({ off_scene_id: s.target.value })}><option value="">Select a scene</option>${this.data.scenes.filter((s) => s.id !== e.id).map((s) => l`<option value=${s.id} ?selected=${e.off_scene_id === s.id}>${this.sceneLabel(s)}</option>`)}</select></label>` : h}${t && this.data.entity_ids[e.id] ? l`<div class="entity-list">${Object.values(this.data.entity_ids[e.id]).map((s) => l`<code>${s}</code>`)}</div>` : l`<div class="inline-note">${this.demo ? "Demo preview: no Home Assistant entities are created." : "A native scene and matching sensor will be created when you save."}</div>`}</section>${this.confirmDelete ? l`<div class="error" role="alert" style="margin:20px 0 0;display:block">Delete “${e.name}” and its generated entities? Existing automations using them will need updating.<div class="row" style="margin-top:10px"><button class="danger outlined" ?disabled=${!!this.busy} @click=${() => {
      this.deleteScene();
    }}>Delete permanently</button><button @click=${() => this.confirmDelete = !1}>Keep scene</button></div></div>` : h}</div><footer class="dialog-footer">${t ? l`<button class="danger" ?disabled=${!!this.busy} @click=${() => this.confirmDelete = !0}>Delete</button>` : h}<button ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button class="primary" ?disabled=${!!this.busy} @click=${() => {
      this.save();
    }}>${this.busy === "save" ? "Saving…" : "Save scene"}</button></footer></div>` : h}</dialog>`;
  }
  renderMasterEditor(e) {
    return l`<section class="form-section"><h3>Room scenes</h3><p>Choose one scene per room. Unselected rooms stay exactly as they are.</p>${this.data.areas.map((t) => {
      const s = this.data.scenes.filter((r) => r.kind === "room" && r.area_id === t.id), i = (e.children || []).find((r) => s.some((o) => o.id === r)) || "";
      return l`<label class="room-select"><span>${m(P(t.name))}${t.name}</span><select aria-label=${`Scene for ${t.name}`} .value=${i} @change=${(r) => {
        const o = r.target.value;
        this.edit({ children: [...(e.children || []).filter((d) => !s.some((n) => n.id === d)), ...o ? [o] : []] });
      }}><option value="">${s.length ? "Leave unchanged" : "Create a room scene first"}</option>${s.map((r) => l`<option value=${r.id} ?selected=${i === r.id}>${r.name}</option>`)}</select></label>`;
    })}<div class="inline-note">Master scenes use the latest saved version of each room scene. Editing a room scene automatically updates every master that uses it.</div></section>`;
  }
  renderRoomEditor(e) {
    const t = this.data.lights.filter((i) => this.showAllLights || i.area_id === e.area_id || !!e.targets?.[i.entity_id]), s = Object.keys(e.targets || {}).filter((i) => !this.data.lights.some((r) => r.entity_id === i));
    return l`<section class="form-section"><div class="row spread"><div><h3>Lights</h3><p class="muted small" style="margin-top:6px">${Object.keys(e.targets || {}).length} selected · Unselected lights stay unchanged.</p></div><button class="text-button small" @click=${() => {
      const i = { ...e.targets };
      for (const r of Object.keys(i)) {
        const o = this.data.lights.find((d) => d.entity_id === r);
        o && !["unavailable", "unknown"].includes(o.state) && (i[r] = this.capture(o));
      }
      this.edit({ targets: i });
    }}>Use current states</button></div><label class="row small muted" style="margin-top:15px"><input type="checkbox" .checked=${this.showAllLights} @change=${(i) => this.showAllLights = i.target.checked}>Show lights from all rooms</label><div class="light-list">${ye(t, (i) => i.entity_id, (i) => this.renderLight(i, e.targets?.[i.entity_id]))}${s.map((i) => l`<div class="light-row"><span class="grow">${i}<small>Missing light — remove or restore this device.</small></span><button @click=${() => {
      const r = { ...e.targets };
      delete r[i], this.edit({ targets: r });
    }}>Remove</button></div>`)}</div>${t.length ? h : l`<div class="inline-note">No lights are assigned to this room. Show lights from all rooms, or assign devices to an area in Home Assistant.</div>`}</section>`;
  }
  renderLight(e, t) {
    const s = e.attributes.supported_color_modes || [], i = s.some((n) => !["onoff", "unknown"].includes(n)), r = s.some((n) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(n)), o = t?.color_temp_kelvin ? "temperature" : t?.hs_color ? "color" : "unchanged", d = ["unavailable", "unknown"].includes(e.state);
    return l`<div class="light-editor ${t ? "selected" : ""}"><div class="light-row"><label><input type="checkbox" aria-label=${`Include ${e.name}`} .checked=${!!t} ?disabled=${d && !t} @change=${(n) => this.toggleLight(e, n.target.checked)}>${m(ze)}<span>${e.name}<small>${d ? "Unavailable" : e.entity_id}</small></span></label>${t ? l`<div class="power-choice"><button class=${t.state === "on" ? "selected" : ""} aria-label=${`Set ${e.name} on`} aria-pressed=${t.state === "on"} @click=${() => this.updateTarget(e.entity_id, { state: "on" })}>On</button><button class=${t.state === "off" ? "selected" : ""} aria-label=${`Set ${e.name} off`} aria-pressed=${t.state === "off"} @click=${() => this.updateTarget(e.entity_id, { state: "off" })}>Off</button></div>` : h}</div>${t?.state === "on" ? l`<div class="light-controls">${i ? l`<div><label class="row" style="display:flex"><input type="checkbox" aria-label=${`Set brightness for ${e.name}`} .checked=${t.brightness !== void 0} @change=${(n) => {
      const p = { ...t };
      n.target.checked ? p.brightness = e.attributes.brightness || 128 : delete p.brightness, this.edit({ targets: { ...this.draft.targets, [e.entity_id]: p } });
    }}>Brightness <span class="value">${t.brightness !== void 0 ? `${Math.round(t.brightness / 255 * 100)}%` : "Unchanged"}</span></label>${t.brightness !== void 0 ? l`<input type="range" aria-label=${`${e.name} brightness`} min="1" max="255" .value=${String(t.brightness)} @input=${(n) => this.updateTarget(e.entity_id, { brightness: Number(n.target.value) })}>` : h}</div>` : l`<p class="muted small">This light supports on/off only.</p>`}${s.includes("color_temp") || r ? l`<div><select class="color-mode" aria-label=${`${e.name} color mode`} .value=${o} @change=${(n) => this.setColorMode(e, n.target.value)}><option value="unchanged" ?selected=${o === "unchanged"}>Keep current color</option>${s.includes("color_temp") ? l`<option value="temperature" ?selected=${o === "temperature"}>White temperature</option>` : h}${r ? l`<option value="color" ?selected=${o === "color"}>Color</option>` : h}</select>${o === "temperature" ? l`<label>Warm to cool <span class="value">${t.color_temp_kelvin} K</span></label><input type="range" aria-label=${`${e.name} temperature`} min=${e.attributes.min_color_temp_kelvin || 2e3} max=${e.attributes.max_color_temp_kelvin || 6500} step="50" .value=${String(t.color_temp_kelvin)} @input=${(n) => this.updateTarget(e.entity_id, { color_temp_kelvin: Number(n.target.value) })}>` : o === "color" ? l`<input type="color" aria-label=${`${e.name} color`} .value=${ke(t.hs_color)} @input=${(n) => this.updateTarget(e.entity_id, { hs_color: Ut(n.target.value) })}>` : h}</div>` : h}</div>` : h}</div>`;
  }
};
I.styles = zt, I.properties = { hass: { attribute: !1 }, demo: { type: Boolean, reflect: !0 }, data: { state: !0 }, view: { state: !0 }, query: { state: !0 }, filter: { state: !0 }, draft: { state: !0 }, error: { state: !0 }, dialogError: { state: !0 }, busy: { state: !0 }, loading: { state: !0 }, toast: { state: !0 }, menuOpen: { state: !0 }, appearance: { state: !0 }, showAllLights: { state: !0 }, confirmDelete: { state: !0 } };
let X = I;
customElements.get("smarty-scene-designer") || customElements.define("smarty-scene-designer", X);
export {
  X as SmartySceneDesigner
};

const j = globalThis, tt = j.ShadowRoot && (j.ShadyCSS === void 0 || j.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, et = /* @__PURE__ */ Symbol(), nt = /* @__PURE__ */ new WeakMap();
let Lt = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== et) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (tt && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = nt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && nt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Rt = (r) => new Lt(typeof r == "string" ? r : r + "", void 0, et), jt = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, s, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + r[a + 1], r[0]);
  return new Lt(e, r, et);
}, Dt = (r, t) => {
  if (tt) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = j.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, r.appendChild(i);
  }
}, dt = tt ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Rt(e);
})(r) : r;
const { is: It, defineProperty: Bt, getOwnPropertyDescriptor: Zt, getOwnPropertyNames: Wt, getOwnPropertySymbols: Ft, getPrototypeOf: qt } = Object, B = globalThis, lt = B.trustedTypes, Kt = lt ? lt.emptyScript : "", Jt = B.reactiveElementPolyfillSupport, V = (r, t) => r, Q = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Kt : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, Ht = (r, t) => !It(r, t), ct = { attribute: !0, type: String, converter: Q, reflect: !1, useDefault: !1, hasChanged: Ht };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), B.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let C = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ct) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && Bt(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: a } = Zt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const d = s?.call(this);
      a?.call(this, o), this.requestUpdate(t, d, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ct;
  }
  static _$Ei() {
    if (this.hasOwnProperty(V("elementProperties"))) return;
    const t = qt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(V("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(V("properties"))) {
      const e = this.properties, i = [...Wt(e), ...Ft(e)];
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
      for (const s of i) e.unshift(dt(s));
    } else t !== void 0 && e.push(dt(t));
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
    return Dt(t, this.constructor.elementStyles), t;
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
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : Q).toAttribute(e, i.type);
      this._$Em = t, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : Q;
      this._$Em = s;
      const d = o.fromAttribute(e, a.type);
      this[s] = d ?? this._$Ej?.get(s) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, a) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? Ht)(a, e) || i.useDefault && i.reflect && a === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: a }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        const { wrapped: o } = a, d = this[s];
        o !== !0 || this._$AL.has(s) || d === void 0 || this.C(s, void 0, a, d);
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[V("elementProperties")] = /* @__PURE__ */ new Map(), C[V("finalized")] = /* @__PURE__ */ new Map(), Jt?.({ ReactiveElement: C }), (B.reactiveElementVersions ??= []).push("2.1.2");
const it = globalThis, ht = (r) => r, D = it.trustedTypes, pt = D ? D.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Et = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, Mt = "?" + $, Yt = `<${Mt}>`, A = document, z = () => A.createComment(""), T = (r) => r === null || typeof r != "object" && typeof r != "function", st = Array.isArray, Gt = (r) => st(r) || typeof r?.[Symbol.iterator] == "function", F = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ut = /-->/g, mt = />/g, y = RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), gt = /'/g, ft = /"/g, St = /^(?:script|style|textarea|title)$/i, Qt = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), l = Qt(1), k = /* @__PURE__ */ Symbol.for("lit-noChange"), h = /* @__PURE__ */ Symbol.for("lit-nothing"), vt = /* @__PURE__ */ new WeakMap(), w = A.createTreeWalker(A, 129);
function Vt(r, t) {
  if (!st(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return pt !== void 0 ? pt.createHTML(t) : t;
}
const Xt = (r, t) => {
  const e = r.length - 1, i = [];
  let s, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = M;
  for (let d = 0; d < e; d++) {
    const n = r[d];
    let p, f, c = -1, g = 0;
    for (; g < n.length && (o.lastIndex = g, f = o.exec(n), f !== null); ) g = o.lastIndex, o === M ? f[1] === "!--" ? o = ut : f[1] !== void 0 ? o = mt : f[2] !== void 0 ? (St.test(f[2]) && (s = RegExp("</" + f[2], "g")), o = y) : f[3] !== void 0 && (o = y) : o === y ? f[0] === ">" ? (o = s ?? M, c = -1) : f[1] === void 0 ? c = -2 : (c = o.lastIndex - f[2].length, p = f[1], o = f[3] === void 0 ? y : f[3] === '"' ? ft : gt) : o === ft || o === gt ? o = y : o === ut || o === mt ? o = M : (o = y, s = void 0);
    const m = o === y && r[d + 1].startsWith("/>") ? " " : "";
    a += o === M ? n + Yt : c >= 0 ? (i.push(p), n.slice(0, c) + Et + n.slice(c) + $ + m) : n + $ + (c === -2 ? d : m);
  }
  return [Vt(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class P {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const d = t.length - 1, n = this.parts, [p, f] = Xt(t, e);
    if (this.el = P.createElement(p, i), w.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (s = w.nextNode()) !== null && n.length < d; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const c of s.getAttributeNames()) if (c.endsWith(Et)) {
          const g = f[o++], m = s.getAttribute(c).split($), v = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: a, name: v[2], strings: m, ctor: v[1] === "." ? ee : v[1] === "?" ? ie : v[1] === "@" ? se : Z }), s.removeAttribute(c);
        } else c.startsWith($) && (n.push({ type: 6, index: a }), s.removeAttribute(c));
        if (St.test(s.tagName)) {
          const c = s.textContent.split($), g = c.length - 1;
          if (g > 0) {
            s.textContent = D ? D.emptyScript : "";
            for (let m = 0; m < g; m++) s.append(c[m], z()), w.nextNode(), n.push({ type: 2, index: ++a });
            s.append(c[g], z());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Mt) n.push({ type: 2, index: a });
      else {
        let c = -1;
        for (; (c = s.data.indexOf($, c + 1)) !== -1; ) n.push({ type: 7, index: a }), c += $.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = A.createElement("template");
    return i.innerHTML = t, i;
  }
}
function H(r, t, e = r, i) {
  if (t === k) return t;
  let s = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const a = T(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(r), s._$AT(r, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = s : e._$Cl = s), s !== void 0 && (t = H(r, s._$AS(r, t.values), s, i)), t;
}
class te {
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
    const { el: { content: e }, parts: i } = this._$AD, s = (t?.creationScope ?? A).importNode(e, !0);
    w.currentNode = s;
    let a = w.nextNode(), o = 0, d = 0, n = i[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let p;
        n.type === 2 ? p = new E(a, a.nextSibling, this, t) : n.type === 1 ? p = new n.ctor(a, n.name, n.strings, this, t) : n.type === 6 && (p = new re(a, this, t)), this._$AV.push(p), n = i[++d];
      }
      o !== n?.index && (a = w.nextNode(), o++);
    }
    return w.currentNode = A, s;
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
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = H(this, t, e), T(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== k && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Gt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && T(this._$AH) ? this._$AA.nextSibling.data = t : this.T(A.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = P.createElement(Vt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const a = new te(s, this), o = a.u(this.options);
      a.p(e), this.T(o), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = vt.get(t.strings);
    return e === void 0 && vt.set(t.strings, e = new P(t)), e;
  }
  k(t) {
    st(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const a of t) s === e.length ? e.push(i = new E(this.O(z()), this.O(z()), this, this.options)) : i = e[s], i._$AI(a), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = ht(t).nextSibling;
      ht(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, a) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = h;
  }
  _$AI(t, e = this, i, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = H(this, t, e, 0), o = !T(t) || t !== this._$AH && t !== k, o && (this._$AH = t);
    else {
      const d = t;
      let n, p;
      for (t = a[0], n = 0; n < a.length - 1; n++) p = H(this, d[i + n], e, n), p === k && (p = this._$AH[n]), o ||= !T(p) || p !== this._$AH[n], p === h ? t = h : t !== h && (t += (p ?? "") + a[n + 1]), this._$AH[n] = p;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ee extends Z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class ie extends Z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class se extends Z {
  constructor(t, e, i, s, a) {
    super(t, e, i, s, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = H(this, t, e, 0) ?? h) === k) return;
    const i = this._$AH, s = t === h && i !== h || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== h && (i === h || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class re {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    H(this, t);
  }
}
const ae = { I: E }, oe = it.litHtmlPolyfillSupport;
oe?.(P, E), (it.litHtmlVersions ??= []).push("3.3.3");
const ne = (r, t, e) => {
  const i = e?.renderBefore ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = e?.renderBefore ?? null;
    i._$litPart$ = s = new E(t.insertBefore(z(), a), a, void 0, e ?? {});
  }
  return s._$AI(r), s;
};
const rt = globalThis;
let O = class extends C {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ne(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return k;
  }
};
O._$litElement$ = !0, O.finalized = !0, rt.litElementHydrateSupport?.({ LitElement: O });
const de = rt.litElementPolyfillSupport;
de?.({ LitElement: O });
(rt.litElementVersions ??= []).push("4.2.2");
const le = { CHILD: 2 }, ce = (r) => (...t) => ({ _$litDirective$: r, values: t });
let he = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
const { I: pe } = ae, bt = (r) => r, xt = () => document.createComment(""), S = (r, t, e) => {
  const i = r._$AA.parentNode, s = t === void 0 ? r._$AB : t._$AA;
  if (e === void 0) {
    const a = i.insertBefore(xt(), s), o = i.insertBefore(xt(), s);
    e = new pe(a, o, r, r.options);
  } else {
    const a = e._$AB.nextSibling, o = e._$AM, d = o !== r;
    if (d) {
      let n;
      e._$AQ?.(r), e._$AM = r, e._$AP !== void 0 && (n = r._$AU) !== o._$AU && e._$AP(n);
    }
    if (a !== s || d) {
      let n = e._$AA;
      for (; n !== a; ) {
        const p = bt(n).nextSibling;
        bt(i).insertBefore(n, s), n = p;
      }
    }
  }
  return e;
}, _ = (r, t, e = r) => (r._$AI(t, e), r), ue = {}, me = (r, t = ue) => r._$AH = t, ge = (r) => r._$AH, q = (r) => {
  r._$AR(), r._$AA.remove();
};
const $t = (r, t, e) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = t; s <= e; s++) i.set(r[s], s);
  return i;
}, yt = ce(class extends he {
  constructor(r) {
    if (super(r), r.type !== le.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(r, t, e) {
    let i;
    e === void 0 ? e = t : t !== void 0 && (i = t);
    const s = [], a = [];
    let o = 0;
    for (const d of r) s[o] = i ? i(d, o) : o, a[o] = e(d, o), o++;
    return { values: a, keys: s };
  }
  render(r, t, e) {
    return this.dt(r, t, e).values;
  }
  update(r, [t, e, i]) {
    const s = ge(r), { values: a, keys: o } = this.dt(t, e, i);
    if (!Array.isArray(s)) return this.ut = o, a;
    const d = this.ut ??= [], n = [];
    let p, f, c = 0, g = s.length - 1, m = 0, v = a.length - 1;
    for (; c <= g && m <= v; ) if (s[c] === null) c++;
    else if (s[g] === null) g--;
    else if (d[c] === o[m]) n[m] = _(s[c], a[m]), c++, m++;
    else if (d[g] === o[v]) n[v] = _(s[g], a[v]), g--, v--;
    else if (d[c] === o[v]) n[v] = _(s[c], a[v]), S(r, n[v + 1], s[c]), c++, v--;
    else if (d[g] === o[m]) n[m] = _(s[g], a[m]), S(r, s[c], s[g]), g--, m++;
    else if (p === void 0 && (p = $t(o, m, v), f = $t(d, c, g)), p.has(d[c])) if (p.has(d[g])) {
      const b = f.get(o[m]), W = b !== void 0 ? s[b] : null;
      if (W === null) {
        const ot = S(r, s[c]);
        _(ot, a[m]), n[m] = ot;
      } else n[m] = _(W, a[m]), S(r, s[c], W), s[b] = null;
      m++;
    } else q(s[g]), g--;
    else q(s[c]), c++;
    for (; m <= v; ) {
      const b = S(r, n[v + 1]);
      _(b, a[m]), n[m++] = b;
    }
    for (; c <= g; ) {
      const b = s[c++];
      b !== null && q(b);
    }
    return this.ut = o, me(r, n), k;
  }
});
var N = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", fe = "M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14M7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10M19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7M21 15H13V9H19C20.1 9 21 9.9 21 11Z", ve = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", K = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", be = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", _t = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", xe = "M21.4 7.5C22.2 8.3 22.2 9.6 21.4 10.3L18.6 13.1L10.8 5.3L13.6 2.5C14.4 1.7 15.7 1.7 16.4 2.5L18.2 4.3L21.2 1.3L22.6 2.7L19.6 5.7L21.4 7.5M15.6 13.3L14.2 11.9L11.4 14.7L9.3 12.6L12.1 9.8L10.7 8.4L7.9 11.2L6.4 9.8L3.6 12.6C2.8 13.4 2.8 14.7 3.6 15.4L5.4 17.2L1.4 21.2L2.8 22.6L6.8 18.6L8.6 20.4C9.4 21.2 10.7 21.2 11.4 20.4L14.2 17.6L12.8 16.2L15.6 13.3Z", $e = "M3 6H21C21.55 6 22 6.45 22 7C22 7.55 21.55 8 21 8V19H19V17H15V19H13V8H5V19H3V8C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6M16 10.5V11H18V10.5C18 10.22 17.78 10 17.5 10H16.5C16.22 10 16 10.22 16 10.5M16 14.5V15H18V14.5C18 14.22 17.78 14 17.5 14H16.5C16.22 14 16 14.22 16 14.5Z", ye = "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z", _e = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Ot = "M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22", wt = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", J = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", zt = "M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z", we = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", At = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z", Ae = "M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z", L = "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z", ke = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", Ce = "M8,5.14V19.14L19,12.14L8,5.14Z", kt = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", Le = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13", He = "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z", Tt = "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", Ee = "M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z", Me = "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z", Se = "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M5,16H19A1,1 0 0,1 20,17A1,1 0 0,1 19,18H5A1,1 0 0,1 4,17A1,1 0 0,1 5,16M17,20A1,1 0 0,1 18,21A1,1 0 0,1 17,22H7A1,1 0 0,1 6,21A1,1 0 0,1 7,20H17M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7Z";
const Ve = jt`
  :host{display:block;min-height:100%;--sd-primary:var(--primary-color,#03a9f4);--sd-bg:var(--primary-background-color,#fafafa);--sd-card:var(--ha-card-background,var(--card-background-color,#fff));--sd-text:var(--primary-text-color,#212121);--sd-muted:var(--secondary-text-color,#666);--sd-border:var(--divider-color,#e3e5e8);--sd-hover:var(--secondary-background-color,#f1f3f5);--sd-green:#22834b;--sd-warm:#a66a08;font-family:var(--primary-font-family,Roboto,Arial,sans-serif);color:var(--sd-text);background:var(--sd-bg);font-size:14px;-webkit-font-smoothing:antialiased;color-scheme:light}
  :host([ha-dark]){color-scheme:dark;--sd-green:#72d69b;--sd-warm:#f2bd62}
  @media(prefers-color-scheme:dark){:host([demo]){--sd-bg:#111;--sd-card:#1c1c1c;--sd-text:#e1e1e1;--sd-muted:#aaa;--sd-border:#333;--sd-hover:#272727;--sd-green:#72d69b;--sd-warm:#f2bd62;color-scheme:dark}}
  *{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}button,a,input,select{outline-offset:3px}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--sd-primary)}button{transition:background-color .15s,box-shadow .15s,color .15s}button:active:not(:disabled){scale:.96}h1,h2,h3,p{margin:0}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}svg{width:22px;height:22px;fill:currentColor;flex-shrink:0}button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:6px;min-height:40px;padding:0 16px;color:var(--sd-text);background:transparent}button:hover:not(:disabled){background:var(--sd-hover)}.icon-button{width:42px;padding:0;flex-shrink:0}.primary{background:var(--sd-primary);color:#fff;font-weight:600}.primary:hover:not(:disabled){background:color-mix(in srgb,var(--sd-primary) 85%,#000)}.outlined{border:1px solid var(--sd-border);background:var(--sd-card)}.text-button{color:var(--sd-primary);font-weight:600}.danger{color:#d94343}.small{font-size:13px}.muted{color:var(--sd-muted)}.eyebrow{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:var(--sd-muted)}.row{display:flex;align-items:center;gap:12px}.spread{justify-content:space-between}.grow{flex:1;min-width:0}.stack{display:flex;flex-direction:column;gap:8px}.hidden{display:none}
  .toolbar{height:65px;display:flex;align-items:center;gap:12px;padding:0 24px;background:var(--sd-card);border-bottom:1px solid var(--sd-border);position:sticky;top:0;z-index:4}.brand-icon{color:var(--sd-primary);display:flex}.brand-icon svg{width:30px;height:30px}.brand{font-size:18px;font-weight:500;letter-spacing:-.3px}.brand span{font-weight:700}.toolbar-end{margin-left:auto;display:flex;align-items:center;gap:10px}.demo-label{padding:5px 9px;border-radius:4px;background:var(--sd-hover);font-size:12px;color:var(--sd-muted)}.shell{display:grid;grid-template-columns:232px 1fr;min-height:calc(100vh - 65px)}
  nav{position:sticky;top:65px;height:calc(100vh - 65px);overflow:auto;padding:26px 14px 18px;background:var(--sd-card);border-right:1px solid var(--sd-border);display:flex;flex-direction:column;gap:4px}nav .eyebrow{padding:0 14px;margin:10px 0}nav button{width:100%;justify-content:flex-start;padding:0 13px;gap:13px;min-height:44px;font-weight:500}nav button svg{color:var(--sd-muted)}nav button.active{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 11%,transparent)}nav button.active svg{color:var(--sd-primary)}.nav-count{margin-left:auto;color:var(--sd-muted);font-size:12px;font-variant-numeric:tabular-nums}.nav-divider{height:1px;background:var(--sd-border);margin:17px 12px}.nav-bottom{margin-top:auto;padding-top:32px}.connection{display:flex;align-items:center;gap:7px;padding:14px 13px 0;font-size:12px;color:var(--sd-muted)}.connection svg{width:16px;height:16px;color:var(--sd-green)}
  main{width:100%;max-width:1440px;margin:0 auto;padding:36px 40px 60px;min-width:0}.page-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:26px}.page-heading h1{font-size:28px;font-weight:500;letter-spacing:-.6px;margin-bottom:8px}.page-heading p{font-size:14px;line-height:1.6;color:var(--sd-muted)}.heading-actions{display:flex;gap:8px;flex-shrink:0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:30px}.stat{background:var(--sd-card);border:1px solid var(--sd-border);border-radius:12px;padding:18px 20px;display:flex;align-items:center;gap:16px}.stat-icon{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--sd-primary) 10%,transparent);color:var(--sd-primary)}.stat:nth-child(2) .stat-icon{color:var(--sd-warm);background:color-mix(in srgb,var(--sd-warm) 10%,transparent)}.stat:nth-child(3) .stat-icon{color:var(--sd-green);background:color-mix(in srgb,var(--sd-green) 10%,transparent)}.stat-value{font-size:24px;font-weight:500;line-height:1.2;font-variant-numeric:tabular-nums}.stat-label{font-size:12px;color:var(--sd-muted);margin-top:4px}
  .filterbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:25px}.search{position:relative;width:300px}.search svg{position:absolute;left:13px;top:11px;color:var(--sd-muted);width:20px}.search input{padding-left:42px;width:100%;height:42px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:7px}.tabs{display:flex;gap:4px}.tabs button{color:var(--sd-muted);border-radius:20px;padding:0 15px;min-height:34px}.tabs button.selected{background:color-mix(in srgb,var(--sd-primary) 12%,transparent);color:var(--sd-primary);font-weight:600}.section-title{display:flex;align-items:center;gap:10px;margin:26px 0 15px}.section-title h2{font-size:17px;font-weight:500}.section-title>svg{color:var(--sd-muted);width:21px}.section-title span{font-size:12px;color:var(--sd-muted)}.section-title button{margin-left:auto;min-height:32px;font-size:13px}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.scene-card{border:1px solid var(--sd-border);background:var(--sd-card);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0;transition:box-shadow .15s,border-color .15s}.scene-card:hover{box-shadow:0 3px 12px #0000000a;border-color:color-mix(in srgb,var(--sd-muted) 45%,var(--sd-border))}.scene-card.matching{border-color:color-mix(in srgb,var(--sd-green) 37%,var(--sd-border))}.card-main{padding:20px 20px 14px;flex:1}.scene-symbol{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--sd-warm);background:color-mix(in srgb,var(--sd-warm) 12%,transparent)}.scene-symbol.night{color:#9581d7;background:color-mix(in srgb,#9581d7 12%,transparent)}.scene-symbol.relax{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 10%,transparent)}.card-heading{margin:17px 0 6px;display:flex;align-items:center;gap:8px}.card-heading h3{font-weight:500;font-size:18px;overflow-wrap:anywhere}.card-meta{color:var(--sd-muted);font-size:12px}.badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:5px 8px;border-radius:20px;color:var(--sd-muted);background:var(--sd-hover);white-space:nowrap}.badge svg{width:13px;height:13px}.badge.on{color:var(--sd-green);background:color-mix(in srgb,var(--sd-green) 10%,transparent)}.badge.unavailable{color:var(--sd-warm)}.swatches{display:flex;align-items:center;gap:6px;margin-top:20px;min-height:22px}.swatch{width:18px;height:18px;border-radius:50%;background:var(--color,#f1be69);border:1px solid #00000012}.swatch.off{background:var(--sd-hover);border-color:var(--sd-border)}.swatches span:last-child{margin-left:5px;font-size:12px;color:var(--sd-muted)}.card-footer{padding:9px 12px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--sd-border)}.card-footer button{font-size:13px;min-height:34px;padding:0 10px}.card-footer .icon-button{width:34px;padding:0}.card-footer svg{width:19px}.master-rooms{display:flex;flex-direction:column;gap:9px;margin-top:20px}.master-room{display:flex;gap:8px;align-items:center;font-size:12px}.master-room .room-state{margin-left:auto;color:var(--sd-muted)}.master-room svg{width:15px;height:15px;color:var(--sd-muted)}.master-room .is-on{color:var(--sd-green)}.progress{height:3px;border-radius:5px;background:var(--sd-hover);margin-top:18px;overflow:hidden}.progress span{display:block;height:100%;background:var(--sd-green)}
  .area-icon{display:inline-flex;width:22px;height:22px;flex-shrink:0;--mdc-icon-size:22px}
  .note{display:flex;align-items:flex-start;gap:10px;color:var(--sd-muted);font-size:13px;line-height:1.6;padding:16px 18px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:9px;margin-top:30px}.note svg{width:18px;height:18px;margin-top:1px;flex-shrink:0;color:var(--sd-primary)}.empty{text-align:center;padding:60px 20px;border:1px dashed var(--sd-border);border-radius:12px;background:var(--sd-card)}.empty>svg{width:48px;height:48px;color:var(--sd-primary);margin-bottom:14px}.empty h2{font-size:20px;font-weight:500}.empty p{color:var(--sd-muted);margin:10px auto 22px;max-width:390px;line-height:1.6}.error{padding:13px 16px;border-radius:8px;background:color-mix(in srgb,#d94343 10%,var(--sd-card));color:#d94343;margin-bottom:18px;line-height:1.5;display:flex;align-items:center;gap:10px}.error button{margin-left:auto;color:inherit}.settings{max-width:820px}.settings-section{border:1px solid var(--sd-border);border-radius:12px;background:var(--sd-card);padding:24px;margin-bottom:20px}.settings-section h2{font-size:18px;font-weight:500;margin-bottom:10px}.settings-section p{color:var(--sd-muted);line-height:1.7;margin-bottom:16px}.settings-row{padding:15px 0;border-bottom:1px solid var(--sd-border);display:flex;align-items:center;justify-content:space-between;gap:20px}.settings-row:last-child{border-bottom:0}.settings-row strong{font-weight:500}.settings-row p{font-size:12px;margin:4px 0 0}.settings-row>span{font-variant-numeric:tabular-nums;white-space:nowrap}.settings a{color:var(--sd-primary)}
  .editor-fields{border:0;padding:0;margin:0;min-width:0}.live-edit{padding:14px;background:var(--sd-hover);border:1px solid var(--sd-border);border-radius:8px;margin-bottom:20px}.live-edit.enabled{border-color:var(--sd-primary)}.live-edit label{display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer}.live-edit p{font-size:12px;line-height:1.5;color:var(--sd-muted);margin:6px 0 0 28px}
  dialog{width:min(860px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:0;border:1px solid var(--sd-border);border-radius:16px;background:var(--sd-card);color:var(--sd-text);box-shadow:0 16px 60px #0004;overflow:hidden}dialog::backdrop{background:#0008;backdrop-filter:blur(2px)}.dialog-layout{display:flex;flex-direction:column;max-height:calc(100dvh - 50px)}.dialog-header{padding:21px 24px;border-bottom:1px solid var(--sd-border);display:flex;gap:12px;align-items:center}.dialog-header h2{font-size:21px;font-weight:500}.dialog-header p{font-size:12px;color:var(--sd-muted);margin-top:5px}.dialog-header .icon-button{margin-left:auto}.dialog-content{padding:24px;overflow:auto}.dialog-footer{padding:14px 24px;border-top:1px solid var(--sd-border);display:flex;gap:8px;justify-content:flex-end}.dialog-footer .danger{margin-right:auto}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.field{display:flex;flex-direction:column;gap:7px;font-size:13px}.field>span{font-weight:500}.field small{font-size:12px;line-height:1.5;color:var(--sd-muted)}input:where(:not([type=checkbox]):not([type=range]):not([type=color])),select{height:44px;padding:0 12px;border:1px solid var(--sd-border);border-radius:7px;background:var(--sd-card);color:var(--sd-text);min-width:0}select{max-width:100%}input[type=range],input[type=checkbox]{accent-color:var(--sd-primary)}input[type=checkbox]{width:18px;height:18px;cursor:pointer}input[type=range]{width:100%;margin:9px 0}input[type=color]{height:38px;width:100%;padding:3px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:6px}.icon-picker{display:flex;gap:5px;flex-wrap:wrap}.icon-picker button{padding:0;width:39px;border:1px solid transparent}.icon-picker button.selected{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 12%,transparent);border-color:var(--sd-primary)}.form-section{margin-top:25px;padding-top:22px;border-top:1px solid var(--sd-border)}.form-section h3{font-size:15px;font-weight:500}.form-section>p{color:var(--sd-muted);font-size:12px;line-height:1.6;margin-top:6px}.light-list{display:flex;flex-direction:column;gap:9px;margin-top:15px}.light-editor{border:1px solid var(--sd-border);border-radius:9px;overflow:hidden}.light-editor.selected{border-color:color-mix(in srgb,var(--sd-primary) 35%,var(--sd-border))}.light-row{display:flex;align-items:center;gap:10px;padding:10px 14px;min-height:56px}.light-row label{display:flex;align-items:center;gap:12px;flex:1;cursor:pointer;min-width:0}.light-row svg{color:var(--sd-warm);width:20px}.light-row small{font-size:11px;color:var(--sd-muted);display:block;margin-top:3px;overflow-wrap:anywhere}.light-controls{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:16px;background:var(--sd-bg);border-top:1px solid var(--sd-border)}.light-controls label{font-size:12px;display:block}.light-controls .value{float:right;color:var(--sd-muted);font-variant-numeric:tabular-nums}.power-choice{display:flex;background:var(--sd-hover);padding:2px;border-radius:6px}.power-choice button{padding:0 10px;min-height:30px;font-size:12px}.power-choice button.selected{background:var(--sd-card);color:var(--sd-primary);box-shadow:0 1px 3px #0001}.color-mode{width:100%;margin-bottom:8px;height:34px!important;font-size:12px}.room-select{display:grid;grid-template-columns:1fr 1.2fr;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--sd-border)}.room-select>span{display:flex;gap:10px;align-items:center}.room-select svg{color:var(--sd-muted);width:20px}.inline-note{padding:12px 14px;background:var(--sd-hover);border-radius:7px;font-size:12px;color:var(--sd-muted);line-height:1.6;margin-top:15px}.entity-list{display:flex;flex-direction:column;gap:7px;margin-top:12px}.entity-list code{font-size:12px;padding:7px 10px;background:var(--sd-hover);border-radius:4px;overflow-wrap:anywhere}.toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:20;padding:14px 22px;border-radius:9px;background:var(--sd-text);color:var(--sd-card);box-shadow:0 5px 20px #0002;max-width:calc(100vw - 32px);display:flex;gap:10px;align-items:center}.toast svg{width:18px}.mobile-menu{display:none}.loading{padding:60px;text-align:center;color:var(--sd-muted)}
  @media(min-width:1500px){main{padding-left:55px;padding-right:55px}}
  @media(max-width:1180px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:28px 24px}.shell{grid-template-columns:205px 1fr}.heading-actions{flex-direction:column}.page-heading h1{font-size:25px}.stats{gap:10px}.stat{padding:15px 12px;gap:10px}}
  @media(max-width:760px){.toolbar{padding:0 12px;gap:7px}.brand{font-size:16px}.brand-icon svg{width:25px}.demo-label{display:none}.mobile-menu{display:inline-flex}.shell{display:block}nav{display:none}nav.open{display:flex;position:fixed;left:0;top:65px;bottom:0;width:240px;z-index:8;box-shadow:10px 0 25px #0003}.nav-scrim{position:fixed;inset:65px 0 0;background:#0005;z-index:7}main{padding:25px 16px 40px}.page-heading{align-items:flex-start}.page-heading h1{font-size:24px}.page-heading p{font-size:13px}.heading-actions .outlined{display:none}.heading-actions .primary{padding:0 12px;font-size:13px;white-space:nowrap}.stats{gap:8px}.stat{padding:13px 10px;gap:7px}.stat-icon{width:30px;height:30px}.stat-icon svg{width:18px;height:18px}.stat-value{font-size:20px}.stat-label{font-size:10px}.filterbar{flex-direction:column;align-items:stretch;gap:12px}.search{width:100%}.tabs{justify-content:flex-start}.cards{gap:12px}.card-main{padding:16px}.card-heading h3{font-size:16px}.card-meta{font-size:11px}.badge{font-size:10px;padding:4px 6px}.scene-symbol{width:36px;height:36px;border-radius:9px}.scene-symbol svg{width:21px}.card-footer{padding:7px}.card-footer button{font-size:12px}.card-footer .text-button{gap:4px}.swatches span:last-child{font-size:11px}.swatch{width:14px;height:14px}.form-grid{grid-template-columns:1fr}.dialog-content{padding:18px}.dialog-header{padding:17px 18px}.dialog-footer{padding:12px 18px}.light-controls{gap:12px}.toolbar-end{gap:2px}.master-room{flex-wrap:wrap}.settings-row{gap:12px}.settings-row>span{font-size:12px}}
  @media(max-width:420px){.cards{grid-template-columns:1fr}.stat-icon{display:none}.page-heading{gap:10px}.heading-actions .primary{font-size:12px}.brand span{display:none}.room-select{grid-template-columns:1fr;gap:8px}.light-controls{grid-template-columns:1fr}.settings-section{padding:18px}}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}button:active:not(:disabled){scale:1}dialog::backdrop{backdrop-filter:none}}
`;
function Oe(r = globalThis.crypto) {
  if (typeof r.randomUUID == "function") return r.randomUUID();
  const t = r.getRandomValues(new Uint8Array(16));
  t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
  const e = Array.from(t, (i) => i.toString(16).padStart(2, "0")).join("");
  return `${e.slice(0, 8)}-${e.slice(8, 12)}-${e.slice(12, 16)}-${e.slice(16, 20)}-${e.slice(20)}`;
}
class ze {
  constructor(t, e) {
    this.active = !1, this.generation = 0, this.failed = !1, this.current = {}, this.pending = {}, this.send = t, this.onError = e;
  }
  start(t) {
    this.stop(), this.active = !0, this.failed = !1, this.update(t);
  }
  stop() {
    this.active = !1, this.generation++, clearTimeout(this.timer), this.timer = void 0, this.current = {}, this.pending = {};
  }
  update(t) {
    if (this.active) {
      for (const e of Object.keys(this.pending)) t[e] || delete this.pending[e];
      for (const [e, i] of Object.entries(t))
        JSON.stringify(i) !== JSON.stringify(this.current[e]) && (this.pending[e] = structuredClone(i));
      this.current = structuredClone(t), !this.timer && Object.keys(this.pending).length && (this.timer = setTimeout(() => {
        this.timer = void 0, this.drain();
      }, 150));
    }
  }
  async flush() {
    const t = this.generation;
    for (clearTimeout(this.timer), this.timer = void 0; this.active && t === this.generation && (this.inFlight || Object.keys(this.pending).length); )
      await this.drain();
    return !this.failed;
  }
  async drain() {
    if (this.inFlight) {
      await this.inFlight;
      return;
    }
    if (!this.active || !Object.keys(this.pending).length) return;
    const t = this.generation, e = this.pending;
    this.pending = {}, this.inFlight = Promise.resolve().then(() => this.send(e)).then(() => {
    }, (i) => {
      t === this.generation && (this.stop(), this.failed = !0, this.onError(i));
    }), await this.inFlight, this.inFlight = void 0, this.active && Object.keys(this.pending).length && !this.timer && (this.timer = setTimeout(() => {
      this.timer = void 0, this.drain();
    }, 150));
  }
}
function Te(r, t) {
  if (!t || ["unknown", "unavailable"].includes(t.state)) return null;
  if (t.state !== r.state) return !1;
  if (r.state === "off") return !0;
  const e = t.attributes;
  for (const [i, s] of [["brightness", 8], ["color_temp_kelvin", 150]]) {
    if (r[i] === void 0) continue;
    if (i === "color_temp_kelvin" && e.color_mode && e.color_mode !== "color_temp") return !1;
    const a = e[i];
    if (typeof a != "number" || !Number.isFinite(a)) return null;
    if (Math.abs(a - r[i]) > s) return !1;
  }
  if (r.hs_color) {
    if (["color_temp", "white"].includes(e.color_mode || "")) return !1;
    if (!e.hs_color || e.hs_color.some((s) => !Number.isFinite(s))) return null;
    const i = Math.abs(e.hs_color[0] - r.hs_color[0]) % 360;
    if (r.hs_color[1] > 5 && Math.min(i, 360 - i) > 5 || Math.abs(e.hs_color[1] - r.hs_color[1]) > 5) return !1;
  }
  return !0;
}
function Pt(r, t) {
  const e = r.kind === "master" ? (r.children || []).map((i) => {
    const s = t.scenes.find((a) => a.id === i);
    return s ? Pt(s, t).state : "unavailable";
  }) : Object.entries(r.targets || {}).map(([i, s]) => {
    const a = Te(s, t.lights.find((o) => o.entity_id === i));
    return a === null ? "unavailable" : a ? "on" : "off";
  });
  return { state: e.includes("unavailable") ? "unavailable" : e.length > 0 && e.every((i) => i === "on") ? "on" : "off", matched: e.filter((i) => i === "on").length, total: e.length, unit: r.kind === "master" ? "rooms" : "lights" };
}
function at(r) {
  return { ...r, statuses: Object.fromEntries(r.scenes.map((t) => [t.id, Pt(t, r)])) };
}
function Y(r, t) {
  return r.kind === "room" ? r.targets || {} : Object.assign({}, ...(r.children || []).map((e) => t.scenes.find((i) => i.id === e)?.targets || {}));
}
function Ct([r, t]) {
  const e = t / 100, i = (s) => {
    const a = (s + r / 60) % 6;
    return Math.round(255 * (1 - e * Math.max(0, Math.min(a, 4 - a, 1)))).toString(16).padStart(2, "0");
  };
  return `#${i(5)}${i(3)}${i(1)}`;
}
function Pe(r) {
  const [t, e, i] = [1, 3, 5].map((n) => parseInt(r.slice(n, n + 2), 16) / 255), s = Math.max(t, e, i), a = Math.min(t, e, i), o = s - a;
  return [((o === 0 ? 0 : s === t ? (e - i) / o % 6 : s === e ? (i - t) / o + 2 : (t - e) / o + 4) * 60 + 360) % 360, s === 0 ? 0 : o / s * 100];
}
const Nt = "smarty-scene-designer-demo-v1";
function Ut() {
  const r = [{ id: "living_room", name: "Living room" }, { id: "bedroom", name: "Bedroom" }, { id: "kitchen", name: "Kitchen" }, { id: "office", name: "Office" }, { id: "hallway", name: "Hallway" }], t = { living_room: ["Floor lamp", "Sofa lamp", "Ceiling light"], bedroom: ["Bedside left", "Bedside right", "Bedroom ceiling"], kitchen: ["Kitchen pendants", "Counter lights"], office: ["Desk lamp", "Office ceiling"], hallway: ["Entrance light", "Hallway ceiling"] }, e = r.flatMap((s) => t[s.id].map((a, o) => ({ entity_id: `light.${s.id}_${o + 1}`, name: a, area_id: s.id, state: "on", attributes: { brightness: 102, color_temp_kelvin: 2700, color_mode: "color_temp", supported_color_modes: ["color_temp", "hs"], min_color_temp_kelvin: 2e3, max_color_temp_kelvin: 6500 } }))), i = r.flatMap((s, a) => ["Relax", "Cozy", "Good night"].map((o, d) => {
    const n = Object.fromEntries(e.filter((p) => p.area_id === s.id).map((p, f) => [p.entity_id, d === 2 ? { state: "off" } : { state: "on", brightness: d === 0 ? 102 : f === 0 ? 64 : 38, color_temp_kelvin: d === 0 ? 2700 : 2200 }]));
    return { id: `${s.id}_${d}`, name: o, kind: "room", area_id: s.id, icon: d === 0 ? "mdi:sofa" : d === 1 ? "mdi:weather-sunset" : "mdi:weather-night", targets: n, transition: 2, off_mode: d === 2 ? "none" : "lights_off" };
  }));
  i.push({ id: "master_evening", name: "Evening at home", kind: "master", icon: "mdi:weather-sunset", children: r.map((s) => `${s.id}_1`), transition: 2, off_mode: "lights_off" }, { id: "master_goodnight", name: "Good night", kind: "master", icon: "mdi:weather-night", children: r.map((s) => `${s.id}_2`), transition: 3, off_mode: "none" });
  for (const s of e)
    if (["living_room", "bedroom"].includes(s.area_id)) {
      const a = i.find((o) => o.id === `${s.area_id}_1`).targets[s.entity_id];
      Object.assign(s.attributes, a);
    }
  return at({ revision: 0, scenes: i, areas: r, lights: e, statuses: {}, entity_ids: {} });
}
function Ne() {
  try {
    const r = localStorage.getItem(Nt);
    if (r) {
      const t = JSON.parse(r);
      if (Array.isArray(t.scenes) && Array.isArray(t.lights) && Array.isArray(t.areas)) return at(t);
    }
  } catch {
  }
  return Ut();
}
const U = "smarty_scene_designer", G = { "mdi:palette": L, "mdi:sofa": Tt, "mdi:weather-night": Me, "mdi:weather-sunset": Se, "mdi:lightbulb": zt, "mdi:movie": Ae, "mdi:home": Ot, "mdi:power": Le }, u = (r) => l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${r}></path></svg>`, R = (r) => /bed/i.test(r) ? fe : /kitchen/i.test(r) ? He : /office|study/i.test(r) ? $e : /hall|entrance/i.test(r) ? ye : Tt, x = (r) => r instanceof Error ? r.message : typeof r == "object" && r && "message" in r ? String(r.message) : "Something went wrong. Please try again.", I = class I extends O {
  constructor() {
    super(...arguments), this.demo = !1, this.data = { revision: 0, scenes: [], areas: [], lights: [], statuses: {}, entity_ids: {} }, this.view = "all", this.query = "", this.filter = "all", this.draft = null, this.error = "", this.dialogError = "", this.busy = "", this.loading = !0, this.toast = "", this.menuOpen = !1, this.showAllLights = !1, this.confirmDelete = !1, this.liveEdit = !1, this.preview = new ze((t) => this.applyPreview(t), (t) => {
      this.liveEdit = !1, this.dialogError = `Live Edit stopped: ${x(t)}`;
    }), this.initialized = !1, this.connectedEpoch = 0, this.editorRevision = 0, this.refreshInFlight = !1, this.refreshAgain = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.connectedEpoch++, this.toggleAttribute("ha-dark", !!this.hass?.themes?.darkMode), this.hasAttribute("demo") && (this.demo = !0, this.data = Ne(), this.loading = !1), this.hass && !this.demo && this.initialize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopPreview(), this.connectedEpoch++, this.unsubscribe?.(), this.unsubscribe = void 0, this.initialized = !1, clearTimeout(this.reloadTimer), clearTimeout(this.toastTimer);
  }
  updated(t) {
    if (t.has("hass") && this.hass && (this.toggleAttribute("ha-dark", !!this.hass.themes?.darkMode), !this.demo && !this.initialized && this.initialize()), t.has("draft")) {
      const e = this.renderRoot.querySelector("dialog");
      if (this.draft && e && !e.open)
        try {
          e.showModal();
        } catch (i) {
          this.draft = null, this.error = `Could not open the scene editor: ${x(i)}`;
        }
      !this.draft && e?.open && e.close();
    }
  }
  async initialize() {
    if (this.initialized || !this.hass) return;
    this.initialized = !0;
    const t = this.connectedEpoch;
    try {
      const e = await this.hass.connection.subscribeEvents(() => this.scheduleRefresh(), `${U}_updated`);
      if (t !== this.connectedEpoch) {
        e();
        return;
      }
      this.unsubscribe = e, await this.refresh();
    } catch (e) {
      this.error = x(e), this.initialized = !1, this.loading = !1;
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
        this.data = await this.hass.callWS({ type: `${U}/get` }), this.error = "";
      } catch (t) {
        this.error = x(t);
      } finally {
        this.loading = !1, this.refreshInFlight = !1, this.refreshAgain && (this.refreshAgain = !1, this.scheduleRefresh());
      }
    }
  }
  notify(t) {
    this.toast = t, clearTimeout(this.toastTimer), this.toastTimer = setTimeout(() => this.toast = "", 4e3);
  }
  persistDemo() {
    this.data = at(this.data);
    try {
      localStorage.setItem(Nt, JSON.stringify(this.data));
    } catch {
      this.error = "Browser storage is full or disabled. Demo changes will not survive a reload.";
    }
  }
  navigate(t) {
    this.view = t, this.query = "", this.filter = "all", this.menuOpen = !1;
  }
  areaName(t) {
    return this.data.areas.find((e) => e.id === t)?.name || "Missing room";
  }
  sceneLabel(t) {
    return `${t.kind === "master" ? "Master" : this.areaName(t.area_id)} · ${t.name}`;
  }
  openEditor(t, e = "room", i) {
    this.stopPreview(), this.editorRevision = this.data.revision, this.dialogError = "", this.showAllLights = !1, this.confirmDelete = !1;
    try {
      this.draft = t ? structuredClone(t) : { id: Oe(), name: "", kind: e, icon: e === "master" ? "mdi:home" : "mdi:sofa", area_id: e === "room" ? i || (this.view.startsWith("area:") ? this.view.slice(5) : this.data.areas[0]?.id || "") : void 0, targets: e === "room" ? {} : void 0, children: e === "master" ? [] : void 0, transition: 2, off_mode: "none" };
    } catch (s) {
      this.error = `Could not open the scene editor: ${x(s)}`;
    }
  }
  closeEditor() {
    this.busy || (this.stopPreview(), this.draft = null, this.dialogError = "");
  }
  edit(t) {
    this.busy || (t.area_id !== void 0 && t.area_id !== this.draft?.area_id && this.stopPreview(), this.draft = { ...this.draft, ...t }, this.dialogError = "", this.liveEdit && t.targets && this.preview.update(this.draft.targets || {}));
  }
  stopPreview() {
    this.liveEdit = !1, this.preview.stop();
  }
  toggleLiveEdit(t) {
    this.busy || this.draft?.kind !== "room" || (this.dialogError = "", this.liveEdit = t, t ? this.preview.start(this.draft.targets || {}) : this.preview.stop());
  }
  async applyPreview(t) {
    const e = Object.keys(t).filter((i) => !this.data.lights.some((s) => s.entity_id === i && !["unavailable", "unknown"].includes(s.state)));
    if (e.length) throw new Error(`Unavailable lights: ${e.join(", ")}`);
    this.demo ? (this.data = { ...this.data, lights: this.data.lights.map((i) => {
      const s = t[i.entity_id];
      if (!s) return i;
      const { state: a, ...o } = s;
      return { ...i, state: a, attributes: { ...i.attributes, ...o, ...s.color_temp_kelvin ? { color_mode: "color_temp" } : s.hs_color ? { color_mode: "hs" } : {} } };
    }) }, this.persistDemo()) : await this.hass.callService("scene", "apply", { entities: t, transition: 0 });
  }
  updateTarget(t, e) {
    const i = { ...this.draft.targets[t], ...e };
    i.state === "off" ? this.edit({ targets: { ...this.draft.targets, [t]: { state: "off" } } }) : this.edit({ targets: { ...this.draft.targets, [t]: i } });
  }
  capture(t) {
    if (t.state === "off") return { state: "off" };
    const e = t.attributes, i = { state: "on" };
    return e.brightness !== void 0 && e.brightness > 0 && (i.brightness = e.brightness), e.color_mode === "color_temp" && e.color_temp_kelvin ? i.color_temp_kelvin = e.color_temp_kelvin : e.hs_color && (i.hs_color = [...e.hs_color]), i;
  }
  toggleLight(t, e) {
    const i = { ...this.draft.targets };
    e ? i[t.entity_id] = this.capture(t) : delete i[t.entity_id], this.edit({ targets: i });
  }
  setColorMode(t, e) {
    const i = { ...this.draft.targets[t.entity_id] };
    delete i.hs_color, delete i.color_temp_kelvin, e === "temperature" && (i.color_temp_kelvin = Math.max(t.attributes.min_color_temp_kelvin || 2e3, Math.min(t.attributes.max_color_temp_kelvin || 6500, 2700))), e === "color" && (i.hs_color = t.attributes.hs_color || [35, 65]), this.edit({ targets: { ...this.draft.targets, [t.entity_id]: i } });
  }
  validation() {
    const t = this.draft;
    if (!t.name.trim()) return "Give your scene a name.";
    if (t.name.length > 80) return "Scene names can contain up to 80 characters.";
    if (t.kind === "room" && !t.area_id) return "Choose a room. Create rooms in Home Assistant under Settings → Areas first.";
    if (t.kind === "room" && !Object.keys(t.targets || {}).length) return "Select at least one light.";
    if (t.kind === "master" && !t.children?.length) return "Choose at least one room scene.";
    if (!Number.isFinite(t.transition) || t.transition < 0 || t.transition > 60) return "Transition must be between 0 and 60 seconds.";
    if (this.data.scenes.some((e) => e.id !== t.id && e.kind === t.kind && e.area_id === t.area_id && e.name.toLowerCase() === t.name.trim().toLowerCase())) return "That scene name already exists in this room.";
    if (t.off_mode === "scene" && (!t.off_scene_id || t.off_scene_id === t.id)) return "Choose a different scene for the switch off action.";
    if (t.off_mode === "lights_off" && Object.values(Y(t, this.data)).every((e) => e.state === "off")) return "An all-off scene needs a different off scene or no switch.";
    if (t.kind === "master") {
      const e = /* @__PURE__ */ new Set();
      for (const i of t.children || []) {
        const s = this.data.scenes.find((a) => a.id === i);
        if (!s) return "A selected room scene no longer exists.";
        for (const a of Object.keys(s.targets || {})) {
          if (e.has(a)) return "Two selected room scenes control the same light. Remove one of those selections.";
          e.add(a);
        }
      }
    }
    return "";
  }
  async save() {
    if (this.dialogError = this.validation(), !this.dialogError) {
      this.busy = "save";
      try {
        const t = structuredClone(this.draft);
        if (t.name = t.name.trim(), this.liveEdit && !await this.preview.flush()) return;
        this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: [...this.data.scenes.filter((e) => e.id !== t.id), t] }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${U}/save`, scene: t, revision: this.editorRevision }), this.stopPreview(), this.draft = null, this.notify(`“${t.name}” saved`);
      } catch (t) {
        this.dialogError = x(t);
      } finally {
        this.busy = "";
      }
    }
  }
  async deleteScene() {
    const t = this.draft, e = this.data.scenes.find((i) => i.children?.includes(t.id) || i.off_scene_id === t.id);
    if (e) {
      this.dialogError = `Remove the reference in “${e.name}” before deleting this scene.`;
      return;
    }
    this.stopPreview(), this.busy = "delete";
    try {
      this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: this.data.scenes.filter((i) => i.id !== t.id) }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${U}/delete`, scene_id: t.id, revision: this.editorRevision }), this.draft = null, this.notify(`“${t.name}” deleted`);
    } catch (i) {
      this.dialogError = x(i);
    } finally {
      this.busy = "";
    }
  }
  async activate(t) {
    this.busy = t.id, this.error = "";
    try {
      if (this.demo) {
        const e = Y(t, this.data);
        this.data = { ...this.data, lights: this.data.lights.map((i) => {
          const s = e[i.entity_id];
          if (!s) return i;
          const { state: a, ...o } = s;
          return { ...i, state: a, attributes: { ...i.attributes, ...o, ...s.color_temp_kelvin ? { color_mode: "color_temp" } : s.hs_color ? { color_mode: "hs" } : {} } };
        }) }, this.persistDemo();
      } else {
        const e = this.data.entity_ids[t.id]?.scene;
        if (!e) throw new Error("Home Assistant is still creating this scene entity. Try again in a moment.");
        await this.hass.callService("scene", "turn_on", { entity_id: e }), await this.refresh();
      }
      this.notify(`${this.demo ? "Demo: " : ""}“${t.name}” applied`);
    } catch (e) {
      this.error = x(e);
    } finally {
      this.busy = "";
    }
  }
  exportScenes() {
    const t = new Blob([JSON.stringify({ format: "smarty-scene-designer", version: 1, scenes: this.data.scenes }, null, 2)], { type: "application/json" }), e = URL.createObjectURL(t), i = document.createElement("a");
    i.href = e, i.download = "smarty-scenes.json", i.click(), setTimeout(() => URL.revokeObjectURL(e), 1e3), this.notify("Scene definitions exported");
  }
  filteredScenes() {
    return this.data.scenes.filter((t) => (this.view === "master" ? t.kind === "master" : this.view.startsWith("area:") ? t.kind === "room" && t.area_id === this.view.slice(5) : !0) && (this.filter === "all" || (this.filter === "matching" ? this.data.statuses[t.id]?.state === "on" : t.kind === this.filter)) && `${t.name} ${t.kind === "room" ? this.areaName(t.area_id) : "master"}`.toLowerCase().includes(this.query.toLowerCase()));
  }
  render() {
    return l`
      <header class="toolbar"><button class="icon-button mobile-menu" aria-label="Toggle rooms menu" @click=${() => this.menuOpen = !this.menuOpen}>${u(At)}</button>${this.demo ? h : l`<button class="icon-button" aria-label="Toggle Home Assistant sidebar" @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: !0, composed: !0 }))}>${u(At)}</button>`}<div class="brand-icon">${u(L)}</div><div class="brand"><span>Smarty</span> Scene Designer</div><div class="toolbar-end">${this.demo ? l`<span class="demo-label">Demo · no devices connected</span>` : h}<button class="icon-button" aria-label="Settings" @click=${() => this.navigate("settings")}>${u(_t)}</button></div></header>
      <div class="shell">${this.menuOpen ? l`<div class="nav-scrim" @click=${() => this.menuOpen = !1}></div>` : h}${this.renderNav()}<main>${this.error ? l`<div class="error" role="alert">${u(N)}<span>${this.error}</span><button @click=${() => {
      this.refresh();
    }}>Retry</button></div>` : h}${this.loading ? l`<div class="loading">Loading your rooms and scenes…</div>` : this.view === "settings" ? this.renderSettings() : this.renderScenes()}</main></div>
      ${this.renderEditor()}${this.toast ? l`<div class="toast" role="status">${u(K)}${this.toast}</div>` : h}`;
  }
  renderNav() {
    return l`<nav class=${this.menuOpen ? "open" : ""} aria-label="Scene navigation"><div class="eyebrow">Scene library</div><button class=${this.view === "all" ? "active" : ""} @click=${() => this.navigate("all")}>${u(Ee)}All scenes<span class="nav-count">${this.data.scenes.length}</span></button><button class=${this.view === "master" ? "active" : ""} @click=${() => this.navigate("master")}>${u(J)}Master scenes<span class="nav-count">${this.data.scenes.filter((t) => t.kind === "master").length}</span></button><div class="nav-divider"></div><div class="eyebrow">Your rooms</div>${this.data.areas.map((t) => l`<button class=${this.view === `area:${t.id}` ? "active" : ""} @click=${() => this.navigate(`area:${t.id}`)}>${t.icon ? l`<ha-icon class="area-icon" .icon=${t.icon} aria-hidden="true"></ha-icon>` : u(R(t.name))}${t.name}<span class="nav-count">${this.data.scenes.filter((e) => e.area_id === t.id).length}</span></button>`)}${this.data.areas.length ? h : l`<p class="muted small" style="padding:12px">Your Home Assistant areas will appear here.</p>`}<div class="nav-bottom"><button class=${this.view === "settings" ? "active" : ""} @click=${() => this.navigate("settings")}>${u(_t)}Settings & help</button><div class="connection">${u(this.demo ? wt : xe)}${this.demo ? "Interactive demo" : this.error ? "Connection needs attention" : "Home Assistant connected"}</div></div></nav>`;
  }
  renderScenes() {
    const t = this.filteredScenes(), e = this.data.scenes.filter((d) => this.data.statuses[d.id]?.state === "on").length, i = this.view === "master" ? "Master scenes" : this.view.startsWith("area:") ? this.areaName(this.view.slice(5)) : "Your scenes", s = this.view === "master" ? "One scene. Every room, just the way you like it." : this.view.startsWith("area:") ? "Set the mood, one light at a time." : "The right atmosphere, in every room.", a = [];
    t.some((d) => d.kind === "master") && a.push({ title: "Master scenes", path: J, scenes: t.filter((d) => d.kind === "master") });
    for (const d of this.data.areas) {
      const n = t.filter((p) => p.area_id === d.id && p.kind === "room");
      n.length && a.push({ title: d.name, path: R(d.name), scenes: n, area: d.id });
    }
    const o = t.filter((d) => d.kind === "room" && !this.data.areas.some((n) => n.id === d.area_id));
    return o.length && a.push({ title: "Missing rooms", path: N, scenes: o }), l`<div class="page-heading"><div><h1>${i}</h1><p>${s}</p></div><div class="heading-actions">${this.view === "all" ? l`<button class="outlined" @click=${() => this.openEditor(void 0, "master")}>${u(J)}New master</button>` : h}<button class="primary" @click=${() => this.openEditor(void 0, this.view === "master" ? "master" : "room")}>${u(kt)}${this.view === "master" ? "New master" : "New scene"}</button></div></div>
      <div class="stats"><div class="stat"><div class="stat-icon">${u(L)}</div><div><div class="stat-value">${this.data.scenes.length}</div><div class="stat-label">${this.data.scenes.length === 1 ? "scene" : "scenes"}</div></div></div><div class="stat"><div class="stat-icon">${u(Ot)}</div><div><div class="stat-value">${this.data.areas.length}</div><div class="stat-label">${this.data.areas.length === 1 ? "room" : "rooms"}</div></div></div><div class="stat"><div class="stat-icon">${u(K)}</div><div><div class="stat-value">${e}</div><div class="stat-label">on</div></div></div></div>
      <div class="filterbar"><div class="tabs" aria-label="Filter scenes">${[["all", "All"], ["room", "Room scenes"], ["master", "Master scenes"], ["matching", "On"]].filter(([d]) => this.view === "all" || !["room", "master"].includes(d)).map(([d, n]) => l`<button class=${this.filter === d ? "selected" : ""} aria-pressed=${this.filter === d} @click=${() => this.filter = d}>${n}</button>`)}</div><label class="search">${u(we)}<input aria-label="Search scenes" placeholder="Search scenes" .value=${this.query} @input=${(d) => this.query = d.target.value}></label></div>
      ${a.length ? a.map((d) => l`<section><div class="section-title">${u(d.path)}<h2>${d.title}</h2><span>${d.scenes.length} scenes</span><button class="text-button" @click=${() => this.openEditor(void 0, d.area ? "room" : "master", d.area)}>${u(kt)}Add scene</button></div><div class="cards">${yt(d.scenes, (n) => n.id, (n) => this.renderCard(n))}</div></section>`) : l`<div class="empty">${u(L)}<h2>${this.query || this.filter !== "all" ? "No scenes match your filter" : "Start with a little atmosphere"}</h2><p>${this.query || this.filter !== "all" ? "Try another search or filter to find your scenes." : "Create a room scene with your favorite light settings, then bring rooms together in a master scene."}</p><button class="primary" @click=${() => this.query || this.filter !== "all" ? (this.query = "", this.filter = "all") : this.openEditor(void 0, this.view === "master" ? "master" : "room")}>${this.query || this.filter !== "all" ? "Clear filters" : "Create your first scene"}</button></div>`}
      <div class="note">${u(wt)}<span><strong>On means your lights use this scene’s settings.</strong> Status follows your devices, even when you change a light manually. Multiple scenes can be On at once.</span></div>`;
  }
  renderCard(t) {
    const e = this.data.statuses[t.id] || { state: "unavailable", matched: 0, total: 0 }, i = Object.values(t.targets || {}), s = Object.keys(Y(t, this.data)).some((o) => {
      const d = this.data.lights.find((n) => n.entity_id === o);
      return !d || ["unavailable", "unknown"].includes(d.state);
    }), a = t.icon === "mdi:weather-night" ? "night" : t.icon === "mdi:sofa" ? "relax" : "";
    return l`<article class="scene-card ${e.state === "on" ? "matching" : ""}"><div class="card-main"><div class="row spread"><div class="scene-symbol ${a}">${u(G[t.icon] || L)}</div><span class="badge ${e.state}">${e.state === "on" ? u(ve) : e.state === "unavailable" ? u(N) : h}${e.state === "on" ? "On" : e.state === "unavailable" ? "Unavailable" : "Off"}</span></div><div class="card-heading"><h3>${t.name}</h3></div><div class="card-meta">${t.kind === "master" ? `${t.children?.length || 0} rooms` : `${i.length} ${i.length === 1 ? "light" : "lights"}`} · ${t.transition}s transition${t.off_mode !== "none" ? " · Switch enabled" : ""}</div>
      ${t.kind === "master" ? l`<div class="master-rooms">${(t.children || []).map((o) => {
      const d = this.data.scenes.find((n) => n.id === o);
      return l`<div class="master-room">${u(this.data.statuses[o]?.state === "on" ? K : R(this.areaName(d?.area_id)))}<span>${this.areaName(d?.area_id)}</span><span class="room-state">${d?.name || "Missing scene"}</span></div>`;
    })}</div><div class="progress"><span style=${`width:${e.total ? e.matched / e.total * 100 : 0}%`}></span></div>` : l`<div class="swatches">${i.slice(0, 7).map((o) => l`<span class="swatch ${o.state === "off" ? "off" : ""}" title=${o.state === "off" ? "Off" : o.color_temp_kelvin ? `${o.color_temp_kelvin} K` : "On"} style=${`--color:${o.hs_color ? Ct(o.hs_color) : o.color_temp_kelvin && o.color_temp_kelvin > 4500 ? "#c9dfff" : "#efbd73"}`}></span>`)}<span>${i.every((o) => o.state === "off") ? "All lights off" : `${i.filter((o) => o.state === "on").length} ${i.filter((o) => o.state === "on").length === 1 ? "light" : "lights"} on`}</span></div>`}</div><div class="card-footer"><button class="text-button" aria-label=${`Activate ${this.sceneLabel(t)}`} ?disabled=${!!this.busy || s} @click=${() => {
      this.activate(t);
    }}>${u(Ce)}${this.busy === t.id ? "Applying…" : "Activate"}</button><button class="icon-button" aria-label=${`Edit ${this.sceneLabel(t)}`} title="Edit scene" @click=${() => this.openEditor(t)}>${u(ke)}</button></div></article>`;
  }
  renderSettings() {
    return l`<div class="page-heading"><div><h1>Settings & help</h1><p>A little control over how Scene Designer feels and works.</p></div></div><div class="settings"><section class="settings-section"><h2>Scene status</h2><p>A scene is On when its lights use every saved setting, and Off otherwise. These small tolerances account for device rounding.</p>${[["Brightness", "Only checked when explicitly saved.", "±3%"], ["White temperature", "Compared in Kelvin, in white temperature mode.", "±150 K"], ["Color", "Hue wraps correctly around the color wheel.", "±5° hue / ±5% saturation"], ["Unavailable devices", "A missing device or attribute makes status unavailable.", "No false On status"], ["Lights that are off", "Brightness and color are ignored.", "On/off only"]].map(([t, e, i]) => l`<div class="settings-row"><div><strong>${t}</strong><p>${e}</p></div><span>${i}</span></div>`)}</section><section class="settings-section"><h2>Scenes & switches</h2><p>Every saved scene creates a native Home Assistant scene and a status binary sensor. Choose an off action in the editor to create a switch as well. A master scene is On when all of its selected room scenes are On.</p><p>Saving edits does not change any lights unless Live Edit is enabled. Live Edit previews room settings as you adjust them; lights keep their last preview when you stop. Use Activate to apply a saved scene. Scene definitions are stored in Home Assistant and included in your Home Assistant backups.</p><button class="outlined" @click=${this.exportScenes}>${u(_e)}Export scene definitions</button><p class="small" style="margin-top:12px">Export is a portable JSON reference. Restore your integration data using a Home Assistant backup.</p></section>${this.demo ? l`<section class="settings-section"><h2>Try the live status</h2><p>This preview uses sample rooms and stores changes only in this browser. Change a simulated light to see On/Off indicators update.</p><button class="outlined" @click=${() => {
      const t = this.data.lights[0];
      this.data = { ...this.data, lights: this.data.lights.map((e, i) => i === 0 ? { ...e, state: e.state === "on" ? "off" : "on" } : e) }, this.persistDemo(), this.notify(`${t.name} changed in demo`);
    }}>Toggle living room floor lamp</button><button class="text-button" @click=${() => {
      this.data = Ut(), this.persistDemo(), this.notify("Demo reset");
    }}>Reset demo</button></section>` : h}<p class="muted small">Smarty Scene Designer · v0.1.6 · <a href="https://github.com/mikaeltyrsen/smarty-scene-designer" target="_blank" rel="noopener noreferrer">Source & installation</a></p></div>`;
  }
  renderEditor() {
    const t = this.draft, e = !!t && this.data.scenes.some((i) => i.id === t.id);
    return l`<dialog aria-labelledby="editor-title" @cancel=${(i) => {
      i.preventDefault(), this.closeEditor();
    }}>${t ? l`<div class="dialog-layout"><header class="dialog-header"><div class="scene-symbol">${u(G[t.icon] || L)}</div><div><h2 id="editor-title">${e ? "Edit" : "New"} ${t.kind === "master" ? "master" : "room"} scene</h2><p>${t.kind === "master" ? "Bring your favorite room scenes together." : "Design a mood. Enable Live Edit to preview it on your lights."}</p></div><button class="icon-button" aria-label="Close scene editor" ?disabled=${!!this.busy} @click=${this.closeEditor}>${u(be)}</button></header><div class="dialog-content">${this.dialogError ? l`<div class="error" role="alert">${u(N)}${this.dialogError}</div>` : h}<fieldset class="editor-fields" ?disabled=${!!this.busy}><div class="form-grid"><label class="field"><span>Scene name</span><input autofocus maxlength="80" placeholder=${t.kind === "master" ? "e.g. Evening at home" : "e.g. Cozy"} .value=${t.name} @input=${(i) => this.edit({ name: i.target.value })}></label>${t.kind === "room" ? l`<label class="field"><span>Room</span><select .value=${t.area_id || ""} @change=${(i) => this.edit({ area_id: i.target.value, targets: {} })}><option value="" disabled>Choose a room</option>${this.data.areas.map((i) => l`<option value=${i.id} ?selected=${t.area_id === i.id}>${i.name}</option>`)}</select></label>` : l`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(t.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds, applied to every selected room.</small></label>`}<div class="field"><span>Icon</span><div class="icon-picker">${Object.entries(G).map(([i, s]) => l`<button class=${t.icon === i ? "selected" : ""} aria-label=${`Icon ${i.slice(4)}`} aria-pressed=${t.icon === i} @click=${() => this.edit({ icon: i })}>${u(s)}</button>`)}</div></div>${t.kind === "room" ? l`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(t.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds. Supported lights fade to their new settings.</small></label>` : h}</div>${t.kind === "room" ? this.renderRoomEditor(t) : this.renderMasterEditor(t)}<section class="form-section"><h3>Home Assistant switch</h3><p>Choose what switching this scene off should do. Its on/off status always follows the lights.</p><label class="field" style="margin-top:14px"><span>When switched off</span><select .value=${t.off_mode} @change=${(i) => this.edit({ off_mode: i.target.value, off_scene_id: void 0 })}><option value="none" ?selected=${t.off_mode === "none"}>No switch — scene and status sensor only</option><option value="lights_off" ?selected=${t.off_mode === "lights_off"}>Turn off the lights included in this scene</option><option value="scene" ?selected=${t.off_mode === "scene"}>Activate another scene</option></select></label>${t.off_mode === "scene" ? l`<label class="field" style="margin-top:12px"><span>Off scene</span><select .value=${t.off_scene_id || ""} @change=${(i) => this.edit({ off_scene_id: i.target.value })}><option value="">Select a scene</option>${this.data.scenes.filter((i) => i.id !== t.id).map((i) => l`<option value=${i.id} ?selected=${t.off_scene_id === i.id}>${this.sceneLabel(i)}</option>`)}</select></label>` : h}${e && this.data.entity_ids[t.id] ? l`<div class="entity-list">${Object.values(this.data.entity_ids[t.id]).map((i) => l`<code>${i}</code>`)}</div>` : l`<div class="inline-note">${this.demo ? "Demo preview: no Home Assistant entities are created." : "A native scene and status sensor will be created when you save."}</div>`}</section></fieldset>${this.confirmDelete ? l`<div class="error" role="alert" style="margin:20px 0 0;display:block">Delete “${t.name}” and its generated entities? Existing automations using them will need updating.<div class="row" style="margin-top:10px"><button class="danger outlined" ?disabled=${!!this.busy} @click=${() => {
      this.deleteScene();
    }}>Delete permanently</button><button @click=${() => this.confirmDelete = !1}>Keep scene</button></div></div>` : h}</div><footer class="dialog-footer">${e ? l`<button class="danger" ?disabled=${!!this.busy} @click=${() => this.confirmDelete = !0}>Delete</button>` : h}<button ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button class="primary" ?disabled=${!!this.busy} @click=${() => {
      this.save();
    }}>${this.busy === "save" ? "Saving…" : "Save scene"}</button></footer></div>` : h}</dialog>`;
  }
  renderMasterEditor(t) {
    return l`<section class="form-section"><h3>Room scenes</h3><p>Choose one scene per room. Unselected rooms stay exactly as they are.</p>${this.data.areas.map((e) => {
      const i = this.data.scenes.filter((a) => a.kind === "room" && a.area_id === e.id), s = (t.children || []).find((a) => i.some((o) => o.id === a)) || "";
      return l`<label class="room-select"><span>${u(R(e.name))}${e.name}</span><select aria-label=${`Scene for ${e.name}`} .value=${s} @change=${(a) => {
        const o = a.target.value;
        this.edit({ children: [...(t.children || []).filter((d) => !i.some((n) => n.id === d)), ...o ? [o] : []] });
      }}><option value="">${i.length ? "Leave unchanged" : "Create a room scene first"}</option>${i.map((a) => l`<option value=${a.id} ?selected=${s === a.id}>${a.name}</option>`)}</select></label>`;
    })}<div class="inline-note">Master scenes use the latest saved version of each room scene. Editing a room scene automatically updates every master that uses it.</div></section>`;
  }
  renderRoomEditor(t) {
    const e = this.data.lights.filter((s) => this.showAllLights || s.area_id === t.area_id || !!t.targets?.[s.entity_id]), i = Object.keys(t.targets || {}).filter((s) => !this.data.lights.some((a) => a.entity_id === s));
    return l`<section class="form-section"><div class="live-edit ${this.liveEdit ? "enabled" : ""}"><label><input type="checkbox" .checked=${this.liveEdit} @change=${(s) => this.toggleLiveEdit(s.target.checked)}>Live Edit</label><p>${this.demo ? "Preview changes on simulated lights." : "Apply changes to selected lights as you edit."} Lights keep their last preview when you turn this off or close the editor.</p></div><div class="row spread"><div><h3>Lights</h3><p class="muted small" style="margin-top:6px">${Object.keys(t.targets || {}).length} selected · Unselected lights stay unchanged.</p></div><button class="text-button small" @click=${() => {
      const s = { ...t.targets };
      for (const a of Object.keys(s)) {
        const o = this.data.lights.find((d) => d.entity_id === a);
        o && !["unavailable", "unknown"].includes(o.state) && (s[a] = this.capture(o));
      }
      this.edit({ targets: s });
    }}>Use current states</button></div><label class="row small muted" style="margin-top:15px"><input type="checkbox" .checked=${this.showAllLights} @change=${(s) => this.showAllLights = s.target.checked}>Show lights from all rooms</label><div class="light-list">${yt(e, (s) => s.entity_id, (s) => this.renderLight(s, t.targets?.[s.entity_id]))}${i.map((s) => l`<div class="light-row"><span class="grow">${s}<small>Missing light — remove or restore this device.</small></span><button @click=${() => {
      const a = { ...t.targets };
      delete a[s], this.edit({ targets: a });
    }}>Remove</button></div>`)}</div>${e.length ? h : l`<div class="inline-note">No lights are assigned to this room. Show lights from all rooms, or assign devices to an area in Home Assistant.</div>`}</section>`;
  }
  renderLight(t, e) {
    const i = t.attributes.supported_color_modes || [], s = i.some((n) => !["onoff", "unknown"].includes(n)), a = i.some((n) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(n)), o = e?.color_temp_kelvin ? "temperature" : e?.hs_color ? "color" : "unchanged", d = ["unavailable", "unknown"].includes(t.state);
    return l`<div class="light-editor ${e ? "selected" : ""}"><div class="light-row"><label><input type="checkbox" aria-label=${`Include ${t.name}`} .checked=${!!e} ?disabled=${d && !e} @change=${(n) => this.toggleLight(t, n.target.checked)}>${u(zt)}<span>${t.name}<small>${d ? "Unavailable" : t.entity_id}</small></span></label>${e ? l`<div class="power-choice"><button class=${e.state === "on" ? "selected" : ""} aria-label=${`Set ${t.name} on`} aria-pressed=${e.state === "on"} @click=${() => this.updateTarget(t.entity_id, { state: "on" })}>On</button><button class=${e.state === "off" ? "selected" : ""} aria-label=${`Set ${t.name} off`} aria-pressed=${e.state === "off"} @click=${() => this.updateTarget(t.entity_id, { state: "off" })}>Off</button></div>` : h}</div>${e?.state === "on" ? l`<div class="light-controls">${s ? l`<div><label class="row" style="display:flex"><input type="checkbox" aria-label=${`Set brightness for ${t.name}`} .checked=${e.brightness !== void 0} @change=${(n) => {
      const p = { ...e };
      n.target.checked ? p.brightness = t.attributes.brightness || 128 : delete p.brightness, this.edit({ targets: { ...this.draft.targets, [t.entity_id]: p } });
    }}>Brightness <span class="value">${e.brightness !== void 0 ? `${Math.round(e.brightness / 255 * 100)}%` : "Unchanged"}</span></label>${e.brightness !== void 0 ? l`<input type="range" aria-label=${`${t.name} brightness`} min="1" max="255" .value=${String(e.brightness)} @input=${(n) => this.updateTarget(t.entity_id, { brightness: Number(n.target.value) })}>` : h}</div>` : l`<p class="muted small">This light supports on/off only.</p>`}${i.includes("color_temp") || a ? l`<div><select class="color-mode" aria-label=${`${t.name} color mode`} .value=${o} @change=${(n) => this.setColorMode(t, n.target.value)}><option value="unchanged" ?selected=${o === "unchanged"}>Keep current color</option>${i.includes("color_temp") ? l`<option value="temperature" ?selected=${o === "temperature"}>White temperature</option>` : h}${a ? l`<option value="color" ?selected=${o === "color"}>Color</option>` : h}</select>${o === "temperature" ? l`<label>Warm to cool <span class="value">${e.color_temp_kelvin} K</span></label><input type="range" aria-label=${`${t.name} temperature`} min=${t.attributes.min_color_temp_kelvin || 2e3} max=${t.attributes.max_color_temp_kelvin || 6500} step="50" .value=${String(e.color_temp_kelvin)} @input=${(n) => this.updateTarget(t.entity_id, { color_temp_kelvin: Number(n.target.value) })}>` : o === "color" ? l`<input type="color" aria-label=${`${t.name} color`} .value=${Ct(e.hs_color)} @input=${(n) => this.updateTarget(t.entity_id, { hs_color: Pe(n.target.value) })}>` : h}</div>` : h}</div>` : h}</div>`;
  }
};
I.styles = Ve, I.properties = { hass: { attribute: !1 }, demo: { type: Boolean, reflect: !0 }, data: { state: !0 }, view: { state: !0 }, query: { state: !0 }, filter: { state: !0 }, draft: { state: !0 }, error: { state: !0 }, dialogError: { state: !0 }, busy: { state: !0 }, loading: { state: !0 }, toast: { state: !0 }, menuOpen: { state: !0 }, showAllLights: { state: !0 }, confirmDelete: { state: !0 }, liveEdit: { state: !0 } };
let X = I;
customElements.get("smarty-scene-designer") || customElements.define("smarty-scene-designer", X);
export {
  X as SmartySceneDesigner
};

const R = globalThis, ee = R.ShadowRoot && (R.ShadyCSS === void 0 || R.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, te = /* @__PURE__ */ Symbol(), ne = /* @__PURE__ */ new WeakMap();
let He = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== te) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ee && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ne.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const je = (a) => new He(typeof a == "string" ? a : a + "", void 0, te), Ie = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[r + 1], a[0]);
  return new He(t, a, te);
}, Be = (a, e) => {
  if (ee) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = R.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, a.appendChild(i);
  }
}, le = ee ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return je(t);
})(a) : a;
const { is: Fe, defineProperty: Ze, getOwnPropertyDescriptor: We, getOwnPropertyNames: qe, getOwnPropertySymbols: Ke, getPrototypeOf: Qe } = Object, B = globalThis, de = B.trustedTypes, Je = de ? de.emptyScript : "", Ge = B.reactiveElementPolyfillSupport, z = (a, e) => a, G = { toAttribute(a, e) {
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
} }, Me = (a, e) => !Fe(a, e), ce = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: Me };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), B.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let L = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ce) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Ze(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: r } = We(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const l = s?.call(this);
      r?.call(this, o), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ce;
  }
  static _$Ei() {
    if (this.hasOwnProperty(z("elementProperties"))) return;
    const e = Qe(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(z("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(z("properties"))) {
      const t = this.properties, i = [...qe(t), ...Ke(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(le(s));
    } else e !== void 0 && t.push(le(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Be(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : G).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = i.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : G;
      this._$Em = s;
      const l = o.fromAttribute(t, r.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? Me)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, r] of i) {
        const { wrapped: o } = r, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, r, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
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
L.elementStyles = [], L.shadowRootOptions = { mode: "open" }, L[z("elementProperties")] = /* @__PURE__ */ new Map(), L[z("finalized")] = /* @__PURE__ */ new Map(), Ge?.({ ReactiveElement: L }), (B.reactiveElementVersions ??= []).push("2.1.2");
const ie = globalThis, he = (a) => a, j = ie.trustedTypes, pe = j ? j.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Ve = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, Oe = "?" + x, Ye = `<${Oe}>`, A = document, P = () => A.createComment(""), N = (a) => a === null || typeof a != "object" && typeof a != "function", se = Array.isArray, Xe = (a) => se(a) || typeof a?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ue = /-->/g, me = />/g, y = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), fe = /'/g, ge = /"/g, ze = /^(?:script|style|textarea|title)$/i, et = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), d = et(1), k = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), ve = /* @__PURE__ */ new WeakMap(), w = A.createTreeWalker(A, 129);
function Te(a, e) {
  if (!se(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return pe !== void 0 ? pe.createHTML(e) : e;
}
const tt = (a, e) => {
  const t = a.length - 1, i = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = M;
  for (let l = 0; l < t; l++) {
    const n = a[l];
    let c, g, h = -1, f = 0;
    for (; f < n.length && (o.lastIndex = f, g = o.exec(n), g !== null); ) f = o.lastIndex, o === M ? g[1] === "!--" ? o = ue : g[1] !== void 0 ? o = me : g[2] !== void 0 ? (ze.test(g[2]) && (s = RegExp("</" + g[2], "g")), o = y) : g[3] !== void 0 && (o = y) : o === y ? g[0] === ">" ? (o = s ?? M, h = -1) : g[1] === void 0 ? h = -2 : (h = o.lastIndex - g[2].length, c = g[1], o = g[3] === void 0 ? y : g[3] === '"' ? ge : fe) : o === ge || o === fe ? o = y : o === ue || o === me ? o = M : (o = y, s = void 0);
    const m = o === y && a[l + 1].startsWith("/>") ? " " : "";
    r += o === M ? n + Ye : h >= 0 ? (i.push(c), n.slice(0, h) + Ve + n.slice(h) + x + m) : n + x + (h === -2 ? l : m);
  }
  return [Te(a, r + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class D {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const l = e.length - 1, n = this.parts, [c, g] = tt(e, t);
    if (this.el = D.createElement(c, i), w.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = w.nextNode()) !== null && n.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Ve)) {
          const f = g[o++], m = s.getAttribute(h).split(x), v = /([.?@])?(.*)/.exec(f);
          n.push({ type: 1, index: r, name: v[2], strings: m, ctor: v[1] === "." ? st : v[1] === "?" ? at : v[1] === "@" ? rt : F }), s.removeAttribute(h);
        } else h.startsWith(x) && (n.push({ type: 6, index: r }), s.removeAttribute(h));
        if (ze.test(s.tagName)) {
          const h = s.textContent.split(x), f = h.length - 1;
          if (f > 0) {
            s.textContent = j ? j.emptyScript : "";
            for (let m = 0; m < f; m++) s.append(h[m], P()), w.nextNode(), n.push({ type: 2, index: ++r });
            s.append(h[f], P());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Oe) n.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(x, h + 1)) !== -1; ) n.push({ type: 7, index: r }), h += x.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = A.createElement("template");
    return i.innerHTML = e, i;
  }
}
function E(a, e, t = a, i) {
  if (e === k) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = N(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(a), s._$AT(a, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = E(a, s._$AS(a, e.values), s, i)), e;
}
class it {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? A).importNode(t, !0);
    w.currentNode = s;
    let r = w.nextNode(), o = 0, l = 0, n = i[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let c;
        n.type === 2 ? c = new H(r, r.nextSibling, this, e) : n.type === 1 ? c = new n.ctor(r, n.name, n.strings, this, e) : n.type === 6 && (c = new ot(r, this, e)), this._$AV.push(c), n = i[++l];
      }
      o !== n?.index && (r = w.nextNode(), o++);
    }
    return w.currentNode = A, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = E(this, e, t), N(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== k && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Xe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && N(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = D.createElement(Te(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const r = new it(s, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = ve.get(e.strings);
    return t === void 0 && ve.set(e.strings, t = new D(e)), t;
  }
  k(e) {
    se(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const r of e) s === t.length ? t.push(i = new H(this.O(P()), this.O(P()), this, this.options)) : i = t[s], i._$AI(r), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = he(e).nextSibling;
      he(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class F {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, r) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(e, t = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = E(this, e, t, 0), o = !N(e) || e !== this._$AH && e !== k, o && (this._$AH = e);
    else {
      const l = e;
      let n, c;
      for (e = r[0], n = 0; n < r.length - 1; n++) c = E(this, l[i + n], t, n), c === k && (c = this._$AH[n]), o ||= !N(c) || c !== this._$AH[n], c === p ? e = p : e !== p && (e += (c ?? "") + r[n + 1]), this._$AH[n] = c;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class st extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class at extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class rt extends F {
  constructor(e, t, i, s, r) {
    super(e, t, i, s, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = E(this, e, t, 0) ?? p) === k) return;
    const i = this._$AH, s = e === p && i !== p || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== p && (i === p || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ot {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    E(this, e);
  }
}
const nt = { I: H }, lt = ie.litHtmlPolyfillSupport;
lt?.(D, H), (ie.litHtmlVersions ??= []).push("3.3.3");
const dt = (a, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = s = new H(e.insertBefore(P(), r), r, void 0, t ?? {});
  }
  return s._$AI(a), s;
};
const ae = globalThis;
let T = class extends L {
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
    return k;
  }
};
T._$litElement$ = !0, T.finalized = !0, ae.litElementHydrateSupport?.({ LitElement: T });
const ct = ae.litElementPolyfillSupport;
ct?.({ LitElement: T });
(ae.litElementVersions ??= []).push("4.2.2");
const ht = { CHILD: 2 }, pt = (a) => (...e) => ({ _$litDirective$: a, values: e });
let ut = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, i) {
    this._$Ct = e, this._$AM = t, this._$Ci = i;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
const { I: mt } = nt, be = (a) => a, $e = () => document.createComment(""), V = (a, e, t) => {
  const i = a._$AA.parentNode, s = e === void 0 ? a._$AB : e._$AA;
  if (t === void 0) {
    const r = i.insertBefore($e(), s), o = i.insertBefore($e(), s);
    t = new mt(r, o, a, a.options);
  } else {
    const r = t._$AB.nextSibling, o = t._$AM, l = o !== a;
    if (l) {
      let n;
      t._$AQ?.(a), t._$AM = a, t._$AP !== void 0 && (n = a._$AU) !== o._$AU && t._$AP(n);
    }
    if (r !== s || l) {
      let n = t._$AA;
      for (; n !== r; ) {
        const c = be(n).nextSibling;
        be(i).insertBefore(n, s), n = c;
      }
    }
  }
  return t;
}, _ = (a, e, t = a) => (a._$AI(e, t), a), ft = {}, gt = (a, e = ft) => a._$AH = e, vt = (a) => a._$AH, q = (a) => {
  a._$AR(), a._$AA.remove();
};
const xe = (a, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(a[s], s);
  return i;
}, ye = pt(class extends ut {
  constructor(a) {
    if (super(a), a.type !== ht.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(a, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const s = [], r = [];
    let o = 0;
    for (const l of a) s[o] = i ? i(l, o) : o, r[o] = t(l, o), o++;
    return { values: r, keys: s };
  }
  render(a, e, t) {
    return this.dt(a, e, t).values;
  }
  update(a, [e, t, i]) {
    const s = vt(a), { values: r, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = o, r;
    const l = this.ut ??= [], n = [];
    let c, g, h = 0, f = s.length - 1, m = 0, v = r.length - 1;
    for (; h <= f && m <= v; ) if (s[h] === null) h++;
    else if (s[f] === null) f--;
    else if (l[h] === o[m]) n[m] = _(s[h], r[m]), h++, m++;
    else if (l[f] === o[v]) n[v] = _(s[f], r[v]), f--, v--;
    else if (l[h] === o[v]) n[v] = _(s[h], r[v]), V(a, n[v + 1], s[h]), h++, v--;
    else if (l[f] === o[m]) n[m] = _(s[f], r[m]), V(a, s[h], s[f]), f--, m++;
    else if (c === void 0 && (c = xe(o, m, v), g = xe(l, h, f)), c.has(l[h])) if (c.has(l[f])) {
      const b = g.get(o[m]), Z = b !== void 0 ? s[b] : null;
      if (Z === null) {
        const oe = V(a, s[h]);
        _(oe, r[m]), n[m] = oe;
      } else n[m] = _(Z, r[m]), V(a, s[h], Z), s[b] = null;
      m++;
    } else q(s[f]), f--;
    else q(s[h]), h++;
    for (; m <= v; ) {
      const b = V(a, n[v + 1]);
      _(b, r[m]), n[m++] = b;
    }
    for (; h <= f; ) {
      const b = s[h++];
      b !== null && q(b);
    }
    return this.ut = o, gt(a, n), k;
  }
});
var C = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", bt = "M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14M7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10M19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7M21 15H13V9H19C20.1 9 21 9.9 21 11Z", $t = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", K = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", _e = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", xt = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", we = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", yt = "M3 6H21C21.55 6 22 6.45 22 7C22 7.55 21.55 8 21 8V19H19V17H15V19H13V8H5V19H3V8C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6M16 10.5V11H18V10.5C18 10.22 17.78 10 17.5 10H16.5C16.22 10 16 10.22 16 10.5M16 14.5V15H18V14.5C18 14.22 17.78 14 17.5 14H16.5C16.22 14 16 14.22 16 14.5Z", _t = "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z", wt = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Y = "M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22", Ae = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", Pe = "M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z", ke = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", At = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z", kt = "M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z", S = "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z", Ct = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", Lt = "M8,5.14V19.14L19,12.14L8,5.14Z", Ce = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", St = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13", Et = "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z", Ne = "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", Ht = "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z", Mt = "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M5,16H19A1,1 0 0,1 20,17A1,1 0 0,1 19,18H5A1,1 0 0,1 4,17A1,1 0 0,1 5,16M17,20A1,1 0 0,1 18,21A1,1 0 0,1 17,22H7A1,1 0 0,1 6,21A1,1 0 0,1 7,20H17M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7Z";
const Vt = Ie`
  :host{display:block;min-height:100%;--sd-primary:var(--primary-color,#03a9f4);--sd-bg:var(--primary-background-color,#fafafa);--sd-card:var(--ha-card-background,var(--card-background-color,#fff));--sd-text:var(--primary-text-color,#212121);--sd-muted:var(--secondary-text-color,#666);--sd-border:var(--divider-color,#e3e5e8);--sd-hover:var(--secondary-background-color,#f1f3f5);--sd-green:#22834b;--sd-warm:#a66a08;font-family:var(--primary-font-family,Roboto,Arial,sans-serif);color:var(--sd-text);background:var(--sd-bg);font-size:14px;-webkit-font-smoothing:antialiased;color-scheme:light}
  :host([ha-dark]){color-scheme:dark;--sd-green:#72d69b;--sd-warm:#f2bd62}
  @media(prefers-color-scheme:dark){:host([demo]){--sd-bg:#111;--sd-card:#1c1c1c;--sd-text:#e1e1e1;--sd-muted:#aaa;--sd-border:#333;--sd-hover:#272727;--sd-green:#72d69b;--sd-warm:#f2bd62;color-scheme:dark}}
  *{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}button,a,input,select{outline-offset:3px}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--sd-primary)}button{transition:background-color .15s,box-shadow .15s,color .15s}button:active:not(:disabled){scale:.96}h1,h2,h3,p{margin:0}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}svg{width:22px;height:22px;fill:currentColor;flex-shrink:0}button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:6px;min-height:40px;padding:0 16px;color:var(--sd-text);background:transparent}button:hover:not(:disabled){background:var(--sd-hover)}.icon-button{width:42px;padding:0;flex-shrink:0}.primary{background:var(--sd-primary);color:#fff;font-weight:600}.primary:hover:not(:disabled){background:color-mix(in srgb,var(--sd-primary) 85%,#000)}.outlined{border:1px solid var(--sd-border);background:var(--sd-card)}.text-button{color:var(--sd-primary);font-weight:600}.danger{color:#d94343}.small{font-size:13px}.muted{color:var(--sd-muted)}.eyebrow{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:var(--sd-muted)}.row{display:flex;align-items:center;gap:12px}.spread{justify-content:space-between}.grow{flex:1;min-width:0}.stack{display:flex;flex-direction:column;gap:8px}.hidden{display:none}
  .toolbar{height:65px;display:flex;align-items:center;gap:12px;padding:0 24px;background:var(--sd-card);border-bottom:1px solid var(--sd-border);position:sticky;top:0;z-index:4}.brand-icon{color:var(--sd-primary);display:flex}.brand-icon svg{width:30px;height:30px}.brand{font-size:18px;font-weight:500;letter-spacing:-.3px}.brand span{font-weight:700}.toolbar-end{margin-left:auto;display:flex;align-items:center;gap:10px}.demo-label{padding:5px 9px;border-radius:4px;background:var(--sd-hover);font-size:12px;color:var(--sd-muted)}.shell{min-height:calc(100vh - 65px)}
  main{width:100%;max-width:1440px;margin:0 auto;padding:36px 40px 60px;min-width:0}.page-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:26px}.page-heading h1{font-size:28px;font-weight:500;letter-spacing:-.6px;margin-bottom:8px}.page-heading p{font-size:14px;line-height:1.6;color:var(--sd-muted)}.heading-actions{display:flex;gap:8px;flex-shrink:0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:30px}.stat{background:var(--sd-card);border:1px solid var(--sd-border);border-radius:12px;padding:18px 20px;display:flex;align-items:center;gap:16px}.stat>svg{width:24px;height:24px;aspect-ratio:1 / 1;flex:0 0 24px;color:var(--sd-primary)}.stat-value{font-size:24px;font-weight:500;line-height:1.2;font-variant-numeric:tabular-nums}.stat-label{font-size:12px;color:var(--sd-muted);margin-top:4px}
  .filterbar{display:flex;align-items:center;gap:12px;margin-bottom:25px}.scene-filter{flex:0 0 200px;min-width:0}.scene-filter select{width:100%;height:44px;cursor:pointer}.scene-filter.filtered select{border-color:var(--sd-primary);color:var(--sd-primary)}.filter-mobile{display:none}.search{position:relative;flex:1;min-width:0}.search svg{position:absolute;left:13px;top:12px;color:var(--sd-muted);width:20px}.search input{padding-left:42px;width:100%;height:44px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:7px}.section-title{display:flex;align-items:center;gap:10px;margin:26px 0 15px}.section-title h2{font-size:17px;font-weight:500}.section-title>svg{color:var(--sd-muted);width:21px}.section-title span{font-size:12px;color:var(--sd-muted)}.section-title button{margin-left:auto;min-height:32px;font-size:13px}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.scene-card{border:1px solid var(--sd-border);background:var(--sd-card);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0;transition:box-shadow .15s,border-color .15s}.scene-card:hover{box-shadow:0 3px 12px #0000000a;border-color:color-mix(in srgb,var(--sd-muted) 45%,var(--sd-border))}.scene-card.matching{border-color:color-mix(in srgb,var(--sd-green) 37%,var(--sd-border))}.card-main{padding:20px 20px 14px;flex:1}.scene-symbol{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--sd-warm);background:color-mix(in srgb,var(--sd-warm) 12%,transparent)}.scene-symbol.night{color:#9581d7;background:color-mix(in srgb,#9581d7 12%,transparent)}.scene-symbol.relax{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 10%,transparent)}.card-heading{margin:17px 0 6px;display:flex;align-items:center;gap:8px}.card-heading h3{font-weight:500;font-size:18px;overflow-wrap:anywhere}.card-meta{color:var(--sd-muted);font-size:12px}.badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:5px 8px;border-radius:20px;color:var(--sd-muted);background:var(--sd-hover);white-space:nowrap}.badge svg{width:13px;height:13px}.badge.on{color:var(--sd-green);background:color-mix(in srgb,var(--sd-green) 10%,transparent)}.badge.unavailable{color:var(--sd-warm)}.swatches{display:flex;align-items:center;gap:6px;margin-top:20px;min-height:22px}.swatch{width:18px;height:18px;border-radius:50%;background:var(--color,#f1be69);border:1px solid #00000012}.swatch.off{background:var(--sd-hover);border-color:var(--sd-border)}.swatches span:last-child{margin-left:5px;font-size:12px;color:var(--sd-muted)}.availability-note{display:flex;align-items:flex-start;gap:8px;margin-top:14px;color:var(--sd-warm);font-size:12px;line-height:1.5}.availability-note svg{width:18px;height:18px;flex:0 0 18px}.availability-note small{display:block;color:var(--sd-muted);overflow-wrap:anywhere}.card-actions{display:flex;gap:4px}.card-footer{padding:9px 12px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--sd-border)}.card-footer button{font-size:13px;min-height:34px;padding:0 10px}.card-footer .icon-button{width:34px;padding:0}.card-footer svg{width:19px}.master-rooms{display:flex;flex-direction:column;gap:9px;margin-top:20px}.master-room{display:flex;gap:8px;align-items:center;font-size:12px}.master-room .room-state{margin-left:auto;color:var(--sd-muted)}.master-room svg{width:15px;height:15px;color:var(--sd-muted)}.master-room .is-on{color:var(--sd-green)}.progress{height:3px;border-radius:5px;background:var(--sd-hover);margin-top:18px;overflow:hidden}.progress span{display:block;height:100%;background:var(--sd-green)}
  .area-icon{color:var(--sd-muted);display:inline-flex;width:22px;height:22px;flex-shrink:0;--mdc-icon-size:22px}
  .back-to-scenes{margin:0 0 16px;padding-left:0;min-height:44px}
  .empty{text-align:center;padding:60px 20px;border:1px dashed var(--sd-border);border-radius:12px;background:var(--sd-card)}.empty>svg{width:48px;height:48px;color:var(--sd-primary);margin-bottom:14px}.empty h2{font-size:20px;font-weight:500}.empty p{color:var(--sd-muted);margin:10px auto 22px;max-width:390px;line-height:1.6}.error{padding:13px 16px;border-radius:8px;background:color-mix(in srgb,#d94343 10%,var(--sd-card));color:#d94343;margin-bottom:18px;line-height:1.5;display:flex;align-items:center;gap:10px}.error button{margin-left:auto;color:inherit}.settings{max-width:820px}.settings-section{border:1px solid var(--sd-border);border-radius:12px;background:var(--sd-card);padding:24px;margin-bottom:20px}.settings-section h2{font-size:18px;font-weight:500;margin-bottom:10px}.settings-section p{color:var(--sd-muted);line-height:1.7;margin-bottom:16px}.settings-row{padding:15px 0;border-bottom:1px solid var(--sd-border);display:flex;align-items:center;justify-content:space-between;gap:20px}.settings-row:last-child{border-bottom:0}.settings-row strong{font-weight:500}.settings-row p{font-size:12px;margin:4px 0 0}.settings-row>span{font-variant-numeric:tabular-nums;white-space:nowrap}.settings a{color:var(--sd-primary)}
  .editor-fields{border:0;padding:0;margin:0;min-width:0}.live-edit{padding:14px;background:var(--sd-hover);border:1px solid var(--sd-border);border-radius:8px;margin-bottom:20px}.live-edit.enabled{border-color:var(--sd-primary)}.live-edit label{display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer}.live-edit p{font-size:12px;line-height:1.5;color:var(--sd-muted);margin:6px 0 0 28px}
  dialog{width:min(860px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:0;border:1px solid var(--sd-border);border-radius:16px;background:var(--sd-card);color:var(--sd-text);box-shadow:0 16px 60px #0004;overflow:hidden}dialog.duplicate-dialog{width:min(500px,calc(100vw - 32px))}.duplicate-dialog .dialog-header p{overflow-wrap:anywhere}.duplicate-dialog .dialog-header>div:nth-child(2){min-width:0}dialog::backdrop{background:#0008;backdrop-filter:blur(2px)}.dialog-layout{display:flex;flex-direction:column;max-height:calc(100dvh - 50px)}.dialog-header{padding:21px 24px;border-bottom:1px solid var(--sd-border);display:flex;gap:12px;align-items:center}.dialog-header h2{font-size:21px;font-weight:500}.dialog-header p{font-size:12px;color:var(--sd-muted);margin-top:5px}.dialog-header .icon-button{margin-left:auto}.dialog-content{padding:24px;overflow:auto}.dialog-footer{padding:14px 24px;border-top:1px solid var(--sd-border);display:flex;gap:8px;justify-content:flex-end}.dialog-footer .danger{margin-right:auto}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.field{display:flex;flex-direction:column;gap:7px;font-size:13px}.field>span{font-weight:500}.field small{font-size:12px;line-height:1.5;color:var(--sd-muted)}input:where(:not([type=checkbox]):not([type=range]):not([type=color])),select{height:44px;padding:0 12px;border:1px solid var(--sd-border);border-radius:7px;background:var(--sd-card);color:var(--sd-text);min-width:0}select{max-width:100%}input[type=range],input[type=checkbox]{accent-color:var(--sd-primary)}input[type=checkbox]{width:18px;height:18px;cursor:pointer}input[type=range]{width:100%;margin:9px 0}input[type=color]{height:38px;width:100%;padding:3px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:6px}.icon-picker{display:flex;gap:5px;flex-wrap:wrap}.icon-picker button{padding:0;width:39px;border:1px solid transparent}.icon-picker button.selected{color:var(--sd-primary);background:color-mix(in srgb,var(--sd-primary) 12%,transparent);border-color:var(--sd-primary)}.form-section{margin-top:25px;padding-top:22px;border-top:1px solid var(--sd-border)}.form-section h3{font-size:15px;font-weight:500}.form-section>p{color:var(--sd-muted);font-size:12px;line-height:1.6;margin-top:6px}.device-filters{display:flex;gap:10px;margin-top:18px}.device-room-filter{position:relative;flex:0 0 40%;min-width:0;max-width:210px}.device-room-filter summary{display:flex;align-items:center;gap:7px;height:44px;padding:0 10px;border:1px solid var(--sd-border);border-radius:7px;cursor:pointer;font-size:13px;list-style:none}.device-room-filter summary::-webkit-details-marker{display:none}.device-room-filter summary>svg{width:18px;height:18px}.device-room-filter summary>span:first-of-type{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.device-room-filter[open] summary{border-color:var(--sd-primary)}.device-filter-menu{position:absolute;top:50px;left:0;z-index:5;width:280px;max-width:calc(100vw - 72px);max-height:calc(100dvh - 250px);overflow-y:auto;padding:14px;background:var(--sd-card);border:1px solid var(--sd-border);border-radius:10px;box-shadow:0 8px 24px #0003}.device-filter-menu>strong{display:block;font-size:12px;margin-top:15px}.device-room-option{display:flex;align-items:center;gap:8px;min-height:40px;font-size:13px;cursor:pointer}.device-room-options{max-height:200px;overflow:auto;border-top:1px solid var(--sd-border)}.device-filter-menu>button{width:100%;margin-top:8px}.device-filters .search input{padding-left:40px}.device-filter-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;color:var(--sd-muted);font-size:12px}.device-filter-summary button{padding:0 6px}.light-list{display:flex;flex-direction:column;gap:9px;margin-top:15px}.light-editor{border:1px solid var(--sd-border);border-radius:9px;overflow:hidden}.light-editor.selected{border-color:color-mix(in srgb,var(--sd-primary) 35%,var(--sd-border))}.light-row{display:flex;align-items:center;gap:10px;padding:10px 14px;min-height:56px}.light-row label{display:flex;align-items:center;gap:12px;flex:1;cursor:pointer;min-width:0}.light-row svg{color:var(--sd-warm);width:20px}.light-row small{font-size:11px;color:var(--sd-muted);display:block;margin-top:3px;overflow-wrap:anywhere}.light-controls{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:16px;background:var(--sd-bg);border-top:1px solid var(--sd-border)}.light-controls label{font-size:12px;display:block}.light-controls .value{float:right;color:var(--sd-muted);font-variant-numeric:tabular-nums}.power-choice{display:flex;background:var(--sd-hover);padding:2px;border-radius:6px}.power-choice button{padding:0 10px;min-height:30px;font-size:12px}.power-choice button.selected{background:var(--sd-card);color:var(--sd-primary);box-shadow:0 1px 3px #0001}.color-mode{width:100%;margin-bottom:8px;height:34px!important;font-size:12px}.room-select{display:grid;grid-template-columns:1fr 1.2fr;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--sd-border)}.room-select>span{display:flex;gap:10px;align-items:center}.room-select svg{color:var(--sd-muted);width:20px}.inline-note{padding:12px 14px;background:var(--sd-hover);border-radius:7px;font-size:12px;color:var(--sd-muted);line-height:1.6;margin-top:15px}.entity-list{display:flex;flex-direction:column;gap:7px;margin-top:12px}.entity-list code{font-size:12px;padding:7px 10px;background:var(--sd-hover);border-radius:4px;overflow-wrap:anywhere}.toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:20;padding:14px 22px;border-radius:9px;background:var(--sd-text);color:var(--sd-card);box-shadow:0 5px 20px #0002;max-width:calc(100vw - 32px);display:flex;gap:10px;align-items:center}.toast svg{width:18px}.loading{padding:60px;text-align:center;color:var(--sd-muted)}
  @media(min-width:1500px){main{padding-left:55px;padding-right:55px}}
  @media(max-width:1180px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:28px 24px}.heading-actions{flex-direction:column}.page-heading h1{font-size:25px}.stats{gap:10px}.stat{padding:15px 12px;gap:10px}}
  @media(max-width:760px){.toolbar{padding:0 12px;gap:7px}.brand{font-size:16px}.brand-icon svg{width:25px}.demo-label{display:none}main{padding:25px 16px 40px}.page-heading{align-items:flex-start}.page-heading h1{font-size:24px}.page-heading p{font-size:13px}.heading-actions .outlined{display:none}.heading-actions .primary{padding:0 12px;font-size:13px;white-space:nowrap}.stats{gap:8px}.stat{padding:13px 10px;gap:7px}.stat-value{font-size:20px}.stat-label{font-size:10px}.filterbar{gap:8px}.scene-filter{flex:0 0 42%}.filter-desktop{display:none}.filter-mobile{display:block}.cards{gap:12px}.card-main{padding:16px}.card-heading h3{font-size:16px}.card-meta{font-size:11px}.badge{font-size:10px;padding:4px 6px}.scene-symbol{width:36px;height:36px;border-radius:9px}.scene-symbol svg{width:21px}.card-footer{padding:7px}.card-footer button{font-size:12px}.card-footer .text-button{gap:4px}.swatches span:last-child{font-size:11px}.swatch{width:14px;height:14px}.form-grid{grid-template-columns:1fr}.dialog-content{padding:18px}.dialog-header{padding:17px 18px}.dialog-footer{padding:12px 18px}.light-controls{gap:12px}.toolbar-end{gap:2px}.master-room{flex-wrap:wrap}.settings-row{gap:12px}.settings-row>span{font-size:12px}}
  @media(max-width:420px){.cards{grid-template-columns:1fr}.page-heading{gap:10px}.heading-actions .primary{font-size:12px}.room-select{grid-template-columns:1fr;gap:8px}.light-controls{grid-template-columns:1fr}.settings-section{padding:18px}}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}button:active:not(:disabled){scale:1}dialog::backdrop{backdrop-filter:none}}
`;
function Le(a = globalThis.crypto) {
  if (typeof a.randomUUID == "function") return a.randomUUID();
  const e = a.getRandomValues(new Uint8Array(16));
  e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
  const t = Array.from(e, (i) => i.toString(16).padStart(2, "0")).join("");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
function Ot(a, e) {
  return { ...structuredClone(a), id: e, name: "" };
}
class zt {
  constructor(e, t) {
    this.active = !1, this.generation = 0, this.failed = !1, this.current = {}, this.pending = {}, this.send = e, this.onError = t;
  }
  start(e) {
    this.stop(), this.active = !0, this.failed = !1, this.update(e);
  }
  stop() {
    this.active = !1, this.generation++, clearTimeout(this.timer), this.timer = void 0, this.current = {}, this.pending = {};
  }
  update(e) {
    if (this.active) {
      for (const t of Object.keys(this.pending)) e[t] || delete this.pending[t];
      for (const [t, i] of Object.entries(e))
        JSON.stringify(i) !== JSON.stringify(this.current[t]) && (this.pending[t] = structuredClone(i));
      this.current = structuredClone(e), !this.timer && Object.keys(this.pending).length && (this.timer = setTimeout(() => {
        this.timer = void 0, this.drain();
      }, 150));
    }
  }
  async flush() {
    const e = this.generation;
    for (clearTimeout(this.timer), this.timer = void 0; this.active && e === this.generation && (this.inFlight || Object.keys(this.pending).length); )
      await this.drain();
    return !this.failed;
  }
  async drain() {
    if (this.inFlight) {
      await this.inFlight;
      return;
    }
    if (!this.active || !Object.keys(this.pending).length) return;
    const e = this.generation, t = this.pending;
    this.pending = {}, this.inFlight = Promise.resolve().then(() => this.send(t)).then(() => {
    }, (i) => {
      e === this.generation && (this.stop(), this.failed = !0, this.onError(i));
    }), await this.inFlight, this.inFlight = void 0, this.active && Object.keys(this.pending).length && !this.timer && (this.timer = setTimeout(() => {
      this.timer = void 0, this.drain();
    }, 150));
  }
}
function Tt(a, e, t, i) {
  const s = new Set(a.lights.map((l) => l.entity_id)), r = a.lights.map((l) => ({ light: l, missing: !1 }));
  for (const l of Object.keys(e.targets || {}))
    s.has(l) || r.push({ light: { entity_id: l, name: l, area_id: e.area_id, state: "unavailable", attributes: {} }, missing: !0 });
  const o = i.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return r.filter(({ light: l }) => {
    const n = !!e.targets?.[l.entity_id], g = (t.areas === null || t.areas.includes(l.area_id || "")) && (t.selection === "all" || t.selection === "selected" && n || t.selection === "unselected" && !n || t.selection === "unavailable" && ["unknown", "unavailable"].includes(l.state)), h = a.areas.find((m) => m.id === l.area_id)?.name || "", f = `${l.name} ${l.entity_id} ${h}`.toLocaleLowerCase();
    return g && o.every((m) => f.includes(m));
  });
}
function Pt(a) {
  return a.device_filter ?? { areas: a.area_id ? [a.area_id] : [], selection: "all" };
}
function Se(a, e) {
  if (!e || ["unknown", "unavailable"].includes(e.state)) return null;
  if (e.state !== a.state) return !1;
  if (a.state === "off") return !0;
  const t = e.attributes;
  for (const [i, s] of [["brightness", 8], ["color_temp_kelvin", 150]]) {
    if (a[i] === void 0) continue;
    if (i === "color_temp_kelvin" && t.color_mode && t.color_mode !== "color_temp") return !1;
    const r = t[i];
    if (typeof r != "number" || !Number.isFinite(r)) return null;
    if (Math.abs(r - a[i]) > s) return !1;
  }
  if (a.hs_color) {
    if (["color_temp", "white"].includes(t.color_mode || "")) return !1;
    if (!t.hs_color || t.hs_color.some((s) => !Number.isFinite(s))) return null;
    const i = Math.abs(t.hs_color[0] - a.hs_color[0]) % 360;
    if (a.hs_color[1] > 5 && Math.min(i, 360 - i) > 5 || Math.abs(t.hs_color[1] - a.hs_color[1]) > 5) return !1;
  }
  return !0;
}
function De(a, e) {
  const t = O(a, e), i = Object.keys(t).filter((o) => !e.lights.some((l) => l.entity_id === o && !["unknown", "unavailable"].includes(l.state))), s = Object.entries(t).filter(([o]) => !i.includes(o)).map(([o, l]) => Se(l, e.lights.find((n) => n.entity_id === o)) === !0), r = a.kind === "master" ? (a.children || []).map((o) => {
    const l = e.scenes.find((n) => n.id === o);
    return l ? De(l, e).state === "on" : !1;
  }) : Object.entries(t).map(([o, l]) => Se(l, e.lights.find((n) => n.entity_id === o)) === !0);
  return { state: s.length > 0 && s.every(Boolean) ? "on" : "off", matched: r.filter(Boolean).length, total: r.length, unit: a.kind === "master" ? "rooms" : "lights", available_lights: s.length, unavailable_entities: i };
}
function re(a) {
  return { ...a, statuses: Object.fromEntries(a.scenes.map((e) => [e.id, De(e, a)])) };
}
function O(a, e) {
  return a.kind === "room" ? a.targets || {} : Object.assign({}, ...(a.children || []).map((t) => e.scenes.find((i) => i.id === t)?.targets || {}));
}
function Ee([a, e]) {
  const t = e / 100, i = (s) => {
    const r = (s + a / 60) % 6;
    return Math.round(255 * (1 - t * Math.max(0, Math.min(r, 4 - r, 1)))).toString(16).padStart(2, "0");
  };
  return `#${i(5)}${i(3)}${i(1)}`;
}
function Nt(a) {
  const [e, t, i] = [1, 3, 5].map((n) => parseInt(a.slice(n, n + 2), 16) / 255), s = Math.max(e, t, i), r = Math.min(e, t, i), o = s - r;
  return [((o === 0 ? 0 : s === e ? (t - i) / o % 6 : s === t ? (i - e) / o + 2 : (e - t) / o + 4) * 60 + 360) % 360, s === 0 ? 0 : o / s * 100];
}
const Ue = "smarty-scene-designer-demo-v1";
function Re() {
  const a = [{ id: "living_room", name: "Living room" }, { id: "bedroom", name: "Bedroom" }, { id: "kitchen", name: "Kitchen" }, { id: "office", name: "Office" }, { id: "hallway", name: "Hallway" }], e = { living_room: ["Floor lamp", "Sofa lamp", "Ceiling light"], bedroom: ["Bedside left", "Bedside right", "Bedroom ceiling"], kitchen: ["Kitchen pendants", "Counter lights"], office: ["Desk lamp", "Office ceiling"], hallway: ["Entrance light", "Hallway ceiling"] }, t = a.flatMap((s) => e[s.id].map((r, o) => ({ entity_id: `light.${s.id}_${o + 1}`, name: r, area_id: s.id, state: "on", attributes: { brightness: 102, color_temp_kelvin: 2700, color_mode: "color_temp", supported_color_modes: ["color_temp", "hs"], min_color_temp_kelvin: 2e3, max_color_temp_kelvin: 6500 } }))), i = a.flatMap((s, r) => ["Relax", "Cozy", "Good night"].map((o, l) => {
    const n = Object.fromEntries(t.filter((c) => c.area_id === s.id).map((c, g) => [c.entity_id, l === 2 ? { state: "off" } : { state: "on", brightness: l === 0 ? 102 : g === 0 ? 64 : 38, color_temp_kelvin: l === 0 ? 2700 : 2200 }]));
    return { id: `${s.id}_${l}`, name: o, kind: "room", area_id: s.id, icon: l === 0 ? "mdi:sofa" : l === 1 ? "mdi:weather-sunset" : "mdi:weather-night", targets: n, transition: 2, off_mode: l === 2 ? "none" : "lights_off" };
  }));
  i.push({ id: "master_evening", name: "Evening at home", kind: "master", icon: "mdi:weather-sunset", children: a.map((s) => `${s.id}_1`), transition: 2, off_mode: "lights_off" }, { id: "master_goodnight", name: "Good night", kind: "master", icon: "mdi:weather-night", children: a.map((s) => `${s.id}_2`), transition: 3, off_mode: "none" });
  for (const s of t)
    if (["living_room", "bedroom"].includes(s.area_id)) {
      const r = i.find((o) => o.id === `${s.area_id}_1`).targets[s.entity_id];
      Object.assign(s.attributes, r);
    }
  return re({ revision: 0, scenes: i, areas: a, lights: t, statuses: {}, entity_ids: {} });
}
function Dt() {
  try {
    const a = localStorage.getItem(Ue);
    if (a) {
      const e = JSON.parse(a);
      if (Array.isArray(e.scenes) && Array.isArray(e.lights) && Array.isArray(e.areas)) return re(e);
    }
  } catch {
  }
  return Re();
}
const U = "smarty_scene_designer", Q = { "mdi:palette": S, "mdi:sofa": Ne, "mdi:weather-night": Ht, "mdi:weather-sunset": Mt, "mdi:lightbulb": Pe, "mdi:movie": kt, "mdi:home": Y, "mdi:power": St }, u = (a) => d`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${a}></path></svg>`, J = (a) => /bed/i.test(a) ? bt : /kitchen/i.test(a) ? Et : /office|study/i.test(a) ? yt : /hall|entrance/i.test(a) ? _t : Ne, $ = (a) => a instanceof Error ? a.message : typeof a == "object" && a && "message" in a ? String(a.message) : "Something went wrong. Please try again.", I = class I extends T {
  constructor() {
    super(...arguments), this.demo = !1, this.data = { revision: 0, scenes: [], areas: [], lights: [], statuses: {}, entity_ids: {} }, this.view = "all", this.query = "", this.filter = "all", this.draft = null, this.duplicateSource = null, this.error = "", this.dialogError = "", this.busy = "", this.loading = !0, this.toast = "", this.deviceQuery = "", this.confirmDelete = !1, this.liveEdit = !1, this.preview = new zt((e) => this.applyPreview(e), (e) => {
      this.liveEdit = !1, this.dialogError = `Live Edit stopped: ${$(e)}`;
    }), this.initialized = !1, this.connectedEpoch = 0, this.editorRevision = 0, this.refreshInFlight = !1, this.refreshAgain = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.connectedEpoch++, this.toggleAttribute("ha-dark", !!this.hass?.themes?.darkMode), this.hasAttribute("demo") && (this.demo = !0, this.data = Dt(), this.loading = !1), this.hass && !this.demo && this.initialize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopPreview(), this.connectedEpoch++, this.unsubscribe?.(), this.unsubscribe = void 0, this.initialized = !1, clearTimeout(this.reloadTimer), clearTimeout(this.toastTimer);
  }
  updated(e) {
    if (e.has("hass") && this.hass && (this.toggleAttribute("ha-dark", !!this.hass.themes?.darkMode), !this.demo && !this.initialized && this.initialize()), e.has("data") && this.filter.startsWith("area:") && !this.data.areas.some((t) => t.id === this.filter.slice(5)) && (this.filter = "all"), e.has("draft")) {
      const t = this.renderRoot.querySelector("dialog");
      if (this.draft && t && !t.open)
        try {
          t.showModal();
        } catch (i) {
          this.draft = null, this.error = `Could not open the scene editor: ${$(i)}`;
        }
      !this.draft && t?.open && t.close();
    }
  }
  async initialize() {
    if (this.initialized || !this.hass) return;
    this.initialized = !0;
    const e = this.connectedEpoch;
    try {
      const t = await this.hass.connection.subscribeEvents(() => this.scheduleRefresh(), `${U}_updated`);
      if (e !== this.connectedEpoch) {
        t();
        return;
      }
      this.unsubscribe = t, await this.refresh();
    } catch (t) {
      this.error = $(t), this.initialized = !1, this.loading = !1;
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
      } catch (e) {
        this.error = $(e);
      } finally {
        this.loading = !1, this.refreshInFlight = !1, this.refreshAgain && (this.refreshAgain = !1, this.scheduleRefresh());
      }
    }
  }
  notify(e) {
    this.toast = e, clearTimeout(this.toastTimer), this.toastTimer = setTimeout(() => this.toast = "", 4e3);
  }
  persistDemo() {
    this.data = re(this.data);
    try {
      localStorage.setItem(Ue, JSON.stringify(this.data));
    } catch {
      this.error = "Browser storage is full or disabled. Demo changes will not survive a reload.";
    }
  }
  navigate(e) {
    this.view = e;
  }
  areaName(e) {
    return this.data.areas.find((t) => t.id === e)?.name || "Missing room";
  }
  sceneLabel(e) {
    return `${e.kind === "master" ? "Master" : this.areaName(e.area_id)} · ${e.name}`;
  }
  openEditor(e, t = "room", i) {
    this.stopPreview(), this.duplicateSource = null, this.editorRevision = this.data.revision, this.dialogError = "", this.deviceQuery = "", this.confirmDelete = !1;
    try {
      this.draft = e ? structuredClone(e) : { id: Le(), name: "", kind: t, icon: t === "master" ? "mdi:home" : "mdi:sofa", area_id: t === "room" ? i || (this.filter.startsWith("area:") ? this.filter.slice(5) : this.data.areas[0]?.id || "") : void 0, targets: t === "room" ? {} : void 0, children: t === "master" ? [] : void 0, transition: 2, off_mode: "none" };
    } catch (s) {
      this.error = `Could not open the scene editor: ${$(s)}`;
    }
  }
  openDuplicate(e) {
    if (!this.busy)
      try {
        this.openEditor(Ot(e, Le())), this.draft && (this.duplicateSource = e.name);
      } catch (t) {
        this.error = `Could not duplicate this scene: ${$(t)}`;
      }
  }
  closeEditor() {
    this.busy || (this.stopPreview(), this.draft = null, this.duplicateSource = null, this.dialogError = "");
  }
  edit(e) {
    this.busy || (e.area_id !== void 0 && e.area_id !== this.draft?.area_id && (this.stopPreview(), this.deviceQuery = "", e = { ...e, device_filter: { areas: [e.area_id], selection: "all" } }), this.draft = { ...this.draft, ...e }, this.dialogError = "", this.liveEdit && e.targets && this.preview.update(this.draft.targets || {}));
  }
  stopPreview() {
    this.liveEdit = !1, this.preview.stop();
  }
  toggleLiveEdit(e) {
    this.busy || this.draft?.kind !== "room" || (this.dialogError = "", this.liveEdit = e, e ? this.preview.start(this.draft.targets || {}) : this.preview.stop());
  }
  async applyPreview(e) {
    e = Object.fromEntries(Object.entries(e).filter(([t]) => this.data.lights.some((i) => i.entity_id === t && !["unavailable", "unknown"].includes(i.state)))), Object.keys(e).length && (this.demo ? (this.data = { ...this.data, lights: this.data.lights.map((t) => {
      const i = e[t.entity_id];
      if (!i) return t;
      const { state: s, ...r } = i;
      return { ...t, state: s, attributes: { ...t.attributes, ...r, ...i.color_temp_kelvin ? { color_mode: "color_temp" } : i.hs_color ? { color_mode: "hs" } : {} } };
    }) }, this.persistDemo()) : await this.hass.callService("scene", "apply", { entities: e, transition: 0 }));
  }
  updateTarget(e, t) {
    const i = { ...this.draft.targets[e], ...t };
    i.state === "off" ? this.edit({ targets: { ...this.draft.targets, [e]: { state: "off" } } }) : this.edit({ targets: { ...this.draft.targets, [e]: i } });
  }
  capture(e) {
    if (e.state === "off") return { state: "off" };
    const t = e.attributes, i = { state: "on" };
    return t.brightness !== void 0 && t.brightness > 0 && (i.brightness = t.brightness), t.color_mode === "color_temp" && t.color_temp_kelvin ? i.color_temp_kelvin = t.color_temp_kelvin : t.hs_color && (i.hs_color = [...t.hs_color]), i;
  }
  toggleLight(e, t) {
    const i = { ...this.draft.targets };
    t ? i[e.entity_id] = this.capture(e) : delete i[e.entity_id], this.edit({ targets: i });
  }
  setColorMode(e, t) {
    const i = { ...this.draft.targets[e.entity_id] };
    delete i.hs_color, delete i.color_temp_kelvin, t === "temperature" && (i.color_temp_kelvin = Math.max(e.attributes.min_color_temp_kelvin || 2e3, Math.min(e.attributes.max_color_temp_kelvin || 6500, 2700))), t === "color" && (i.hs_color = e.attributes.hs_color || [35, 65]), this.edit({ targets: { ...this.draft.targets, [e.entity_id]: i } });
  }
  validation() {
    const e = this.draft;
    if (!e.name.trim()) return "Give your scene a name.";
    if (e.name.length > 80) return "Scene names can contain up to 80 characters.";
    if (e.kind === "room" && !e.area_id) return "Choose a room. Create rooms in Home Assistant under Settings → Areas first.";
    if (e.kind === "room" && !Object.keys(e.targets || {}).length) return "Select at least one light.";
    if (e.kind === "master" && !e.children?.length) return "Choose at least one room scene.";
    if (!Number.isFinite(e.transition) || e.transition < 0 || e.transition > 60) return "Transition must be between 0 and 60 seconds.";
    if (this.data.scenes.some((t) => t.id !== e.id && t.kind === e.kind && t.area_id === e.area_id && t.name.toLowerCase() === e.name.trim().toLowerCase())) return e.kind === "master" ? "A master scene with that name already exists." : "That scene name already exists in this room.";
    if (e.off_mode === "scene" && (!e.off_scene_id || e.off_scene_id === e.id)) return "Choose a different scene for the switch off action.";
    if (e.off_mode === "lights_off" && Object.values(O(e, this.data)).every((t) => t.state === "off")) return "An all-off scene needs a different off scene or no switch.";
    if (e.kind === "master") {
      const t = /* @__PURE__ */ new Set();
      for (const i of e.children || []) {
        const s = this.data.scenes.find((r) => r.id === i);
        if (!s) return "A selected room scene no longer exists.";
        for (const r of Object.keys(s.targets || {})) {
          if (t.has(r)) return "Two selected room scenes control the same light. Remove one of those selections.";
          t.add(r);
        }
      }
    }
    return "";
  }
  async save() {
    if (!(this.busy || !this.draft) && (this.dialogError = this.validation(), !this.dialogError)) {
      this.busy = "save";
      try {
        const e = structuredClone(this.draft);
        if (e.name = e.name.trim(), this.liveEdit && !await this.preview.flush()) return;
        this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: [...this.data.scenes.filter((t) => t.id !== e.id), e] }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${U}/save`, scene: e, revision: this.editorRevision }), this.stopPreview(), this.draft = null, this.notify(`“${e.name}” saved`);
      } catch (e) {
        this.dialogError = $(e);
      } finally {
        this.busy = "";
      }
    }
  }
  async deleteScene() {
    const e = this.draft, t = this.data.scenes.find((i) => i.children?.includes(e.id) || i.off_scene_id === e.id);
    if (t) {
      this.dialogError = `Remove the reference in “${t.name}” before deleting this scene.`;
      return;
    }
    this.stopPreview(), this.busy = "delete";
    try {
      this.demo ? (this.data = { ...this.data, revision: this.data.revision + 1, scenes: this.data.scenes.filter((i) => i.id !== e.id) }, this.persistDemo()) : this.data = await this.hass.callWS({ type: `${U}/delete`, scene_id: e.id, revision: this.editorRevision }), this.draft = null, this.notify(`“${e.name}” deleted`);
    } catch (i) {
      this.dialogError = $(i);
    } finally {
      this.busy = "";
    }
  }
  unavailableLights(e) {
    return this.data.statuses[e.id]?.unavailable_entities ?? Object.keys(O(e, this.data)).filter((t) => {
      const i = this.data.lights.find((s) => s.entity_id === t);
      return !i || ["unavailable", "unknown"].includes(i.state);
    });
  }
  async activate(e) {
    this.busy = e.id, this.error = "";
    try {
      if (this.demo) {
        const i = this.unavailableLights(e), s = Object.fromEntries(Object.entries(O(e, this.data)).filter(([r]) => !i.includes(r)));
        if (!Object.keys(s).length) throw new Error("No lights are available for this scene. Try again when a light reconnects.");
        this.data = { ...this.data, lights: this.data.lights.map((r) => {
          const o = s[r.entity_id];
          if (!o) return r;
          const { state: l, ...n } = o;
          return { ...r, state: l, attributes: { ...r.attributes, ...n, ...o.color_temp_kelvin ? { color_mode: "color_temp" } : o.hs_color ? { color_mode: "hs" } : {} } };
        }) }, this.persistDemo();
      } else {
        const i = this.data.entity_ids[e.id]?.scene;
        if (!i) throw new Error("Home Assistant is still creating this scene entity. Try again in a moment.");
        await this.hass.callService("scene", "turn_on", { entity_id: i }), await this.refresh();
      }
      const t = this.unavailableLights(e).length;
      this.notify(`${this.demo ? "Demo: " : ""}“${e.name}” applied${t ? ` · ${t} ${t === 1 ? "light" : "lights"} unavailable` : ""}`);
    } catch (t) {
      this.error = $(t);
    } finally {
      this.busy = "";
    }
  }
  exportScenes() {
    const e = new Blob([JSON.stringify({ format: "smarty-scene-designer", version: 1, scenes: this.data.scenes }, null, 2)], { type: "application/json" }), t = URL.createObjectURL(e), i = document.createElement("a");
    i.href = t, i.download = "smarty-scenes.json", i.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3), this.notify("Scene definitions exported");
  }
  filteredScenes() {
    return this.data.scenes.filter((e) => (this.filter === "all" || (this.filter === "matching" ? this.data.statuses[e.id]?.state === "on" : this.filter.startsWith("area:") ? e.kind === "room" && e.area_id === this.filter.slice(5) : e.kind === this.filter)) && `${e.name} ${e.kind === "room" ? this.areaName(e.area_id) : "master"}`.toLowerCase().includes(this.query.toLowerCase()));
  }
  render() {
    return d`
      <header class="toolbar">${this.demo ? p : d`<button class="icon-button" aria-label="Toggle Home Assistant sidebar" @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: !0, composed: !0 }))}>${u(At)}</button>`}<div class="brand-icon">${u(S)}</div><div class="brand"><span>Smarty</span> Scenes</div><div class="toolbar-end">${this.demo ? d`<span class="demo-label">Demo · no devices connected</span>` : p}<button class="icon-button" aria-label="Settings" aria-pressed=${this.view === "settings"} @click=${() => this.navigate(this.view === "settings" ? "all" : "settings")}>${u(xt)}</button></div></header>
      <div class="shell"><main>${this.error ? d`<div class="error" role="alert">${u(C)}<span>${this.error}</span><button @click=${() => {
      this.refresh();
    }}>Retry</button></div>` : p}${this.loading ? d`<div class="loading">Loading your rooms and scenes…</div>` : this.view === "settings" ? this.renderSettings() : this.renderScenes()}</main></div>
      ${this.renderEditor()}${this.toast ? d`<div class="toast" role="status">${u(K)}${this.toast}</div>` : p}`;
  }
  renderSceneFilter(e) {
    const t = [["all", "All", "All"], ["room", "Room scenes", "Room"], ["master", "Master scenes", "Master"], ["matching", "Active", "Active"]];
    return d`<select class=${e ? "filter-mobile" : "filter-desktop"} aria-label="Filter scenes" .value=${this.filter} @change=${(i) => this.filter = i.target.value}>${t.map(([i, s, r]) => d`<option value=${i} ?selected=${this.filter === i}>${e ? r : s}</option>`)}${this.data.areas.length ? d`<optgroup label="Rooms">${this.data.areas.map((i) => d`<option value=${`area:${i.id}`} ?selected=${this.filter === `area:${i.id}`}>${i.name}</option>`)}</optgroup>` : p}</select>`;
  }
  renderScenes() {
    const e = this.filteredScenes(), t = !!this.query || this.filter === "matching", i = this.data.scenes.filter((n) => this.data.statuses[n.id]?.state === "on").length, s = this.filter === "master" ? "Master scenes" : this.filter.startsWith("area:") ? this.areaName(this.filter.slice(5)) : "Your scenes", r = this.filter === "master" ? "One scene. Every room, just the way you like it." : this.filter.startsWith("area:") ? "Set the mood, one light at a time." : "The right atmosphere, in every room.", o = [];
    e.some((n) => n.kind === "master") && o.push({ title: "Master scenes", path: Ae, scenes: e.filter((n) => n.kind === "master") });
    for (const n of this.data.areas) {
      const c = e.filter((g) => g.area_id === n.id && g.kind === "room");
      c.length && o.push({ title: n.name, path: J(n.name), scenes: c, area: n.id });
    }
    const l = e.filter((n) => n.kind === "room" && !this.data.areas.some((c) => c.id === n.area_id));
    return l.length && o.push({ title: "Missing rooms", path: C, scenes: l }), d`<div class="page-heading"><div><h1>${s}</h1><p>${r}</p></div><div class="heading-actions">${this.filter !== "master" ? d`<button class="outlined" @click=${() => this.openEditor(void 0, "master")}>${u(Ae)}New master</button>` : p}<button class="primary" @click=${() => this.openEditor(void 0, this.filter === "master" ? "master" : "room")}>${u(Ce)}${this.filter === "master" ? "New master" : "New scene"}</button></div></div>
      <div class="stats"><div class="stat">${u(S)}<div><div class="stat-value">${this.data.scenes.length}</div><div class="stat-label">${this.data.scenes.length === 1 ? "scene" : "scenes"}</div></div></div><div class="stat">${u(Y)}<div><div class="stat-value">${this.data.areas.length}</div><div class="stat-label">${this.data.areas.length === 1 ? "room" : "rooms"}</div></div></div><div class="stat">${u(K)}<div><div class="stat-value">${i}</div><div class="stat-label">active</div></div></div></div>
      <div class="filterbar"><div class="scene-filter ${this.filter !== "all" ? "filtered" : ""}">${this.renderSceneFilter(!1)}${this.renderSceneFilter(!0)}</div><label class="search">${u(ke)}<input aria-label="Search scenes" placeholder="Search scenes" .value=${this.query} @input=${(n) => this.query = n.target.value}></label></div>
      ${o.length ? o.map((n) => d`<section><div class="section-title">${n.area && this.data.areas.find((c) => c.id === n.area)?.icon ? d`<ha-icon class="area-icon" .icon=${this.data.areas.find((c) => c.id === n.area).icon} aria-hidden="true"></ha-icon>` : u(n.path)}<h2>${n.title}</h2><span>${n.scenes.length} scenes</span><button class="text-button" @click=${() => this.openEditor(void 0, n.area ? "room" : "master", n.area)}>${u(Ce)}Add scene</button></div><div class="cards">${ye(n.scenes, (c) => c.id, (c) => this.renderCard(c))}</div></section>`) : d`<div class="empty">${u(S)}<h2>${t ? "No scenes match your filter" : "Start with a little atmosphere"}</h2><p>${t ? "Try another search or filter to find your scenes." : "Create a room scene with your favorite light settings, then bring rooms together in a master scene."}</p><button class="primary" @click=${() => t ? (this.query = "", this.filter = "all") : this.openEditor(void 0, this.filter === "master" ? "master" : "room")}>${t ? "Clear filters" : "Create your first scene"}</button></div>`}
      `;
  }
  renderCard(e) {
    const t = this.data.statuses[e.id] || { state: "unavailable", matched: 0, total: 0 }, i = Object.values(e.targets || {}), s = this.unavailableLights(e), r = Object.keys(O(e, this.data)).length - s.length, o = e.icon === "mdi:weather-night" ? "night" : e.icon === "mdi:sofa" ? "relax" : "";
    return d`<article class="scene-card ${t.state === "on" ? "matching" : ""}"><div class="card-main"><div class="row spread"><div class="scene-symbol ${o}">${u(Q[e.icon] || S)}</div><span class="badge ${t.state}">${t.state === "on" ? u($t) : t.state === "unavailable" ? u(C) : p}${t.state === "on" ? "Active" : t.state === "unavailable" ? "Unavailable" : "Off"}</span></div><div class="card-heading"><h3>${e.name}</h3></div><div class="card-meta">${e.kind === "master" ? `${e.children?.length || 0} rooms` : `${i.length} ${i.length === 1 ? "light" : "lights"}`} · ${e.transition}s transition${e.off_mode !== "none" ? " · Switch enabled" : ""}</div>
      ${e.kind === "master" ? d`<div class="master-rooms">${(e.children || []).map((l) => {
      const n = this.data.scenes.find((c) => c.id === l);
      return d`<div class="master-room">${u(this.data.statuses[l]?.state === "on" ? K : J(this.areaName(n?.area_id)))}<span>${this.areaName(n?.area_id)}</span><span class="room-state">${n?.name || "Missing scene"}</span></div>`;
    })}</div><div class="progress"><span style=${`width:${t.total ? t.matched / t.total * 100 : 0}%`}></span></div>` : d`<div class="swatches">${i.slice(0, 7).map((l) => d`<span class="swatch ${l.state === "off" ? "off" : ""}" title=${l.state === "off" ? "Off" : l.color_temp_kelvin ? `${l.color_temp_kelvin} K` : "On"} style=${`--color:${l.hs_color ? Ee(l.hs_color) : l.color_temp_kelvin && l.color_temp_kelvin > 4500 ? "#c9dfff" : "#efbd73"}`}></span>`)}<span>${i.every((l) => l.state === "off") ? "All lights off" : `${i.filter((l) => l.state === "on").length} ${i.filter((l) => l.state === "on").length === 1 ? "light" : "lights"} on`}</span></div>`}${s.length ? d`<div class="availability-note">${u(C)}<span>${r ? `${s.length} ${s.length === 1 ? "light" : "lights"} unavailable` : "No lights available"}<small>${s.map((l) => this.data.lights.find((n) => n.entity_id === l)?.name || l).join(", ")}</small></span></div>` : p}</div><div class="card-footer"><button class="text-button" aria-label=${`Activate ${this.sceneLabel(e)}`} ?disabled=${!!this.busy || r === 0} @click=${() => {
      this.activate(e);
    }}>${u(Lt)}${this.busy === e.id ? "Applying…" : "Activate"}</button><div class="card-actions"><button class="icon-button" aria-label=${`Duplicate ${this.sceneLabel(e)}`} title="Duplicate scene" ?disabled=${!!this.busy} @click=${() => this.openDuplicate(e)}>${u(we)}</button><button class="icon-button" aria-label=${`Edit ${this.sceneLabel(e)}`} title="Edit scene" @click=${() => this.openEditor(e)}>${u(Ct)}</button></div></div></article>`;
  }
  renderSettings() {
    return d`<button class="text-button back-to-scenes" @click=${() => this.navigate("all")}>Back to scenes</button><div class="page-heading"><div><h1>Settings & help</h1><p>A little control over how Smarty Scenes feels and works.</p></div></div><div class="settings"><section class="settings-section"><h2>Scene status</h2><p>A scene is Active when at least one light is available and all available lights use the saved settings. Otherwise it is Off. These small tolerances account for device rounding.</p>${[["Brightness", "Only checked when explicitly saved.", "±3%"], ["White temperature", "Compared in Kelvin, in white temperature mode.", "±150 K"], ["Color", "Hue wraps correctly around the color wheel.", "±5° hue / ±5% saturation"], ["Unavailable devices", "Offline lights are skipped. Available lights still work. Missing settings on an available light keep the scene Off.", "Shown separately"], ["Lights that are off", "Brightness and color are ignored.", "On/off only"]].map(([e, t, i]) => d`<div class="settings-row"><div><strong>${e}</strong><p>${t}</p></div><span>${i}</span></div>`)}</section><section class="settings-section"><h2>Scenes & switches</h2><p>Every saved scene creates a native Home Assistant scene and a status binary sensor. Choose an off action in the editor to create a switch as well. A master scene applies all available lights across its rooms. It is Active when those lights use the saved settings; rooms with no available lights are skipped.</p><p>Saving edits does not change any lights unless Live Edit is enabled. Live Edit previews room settings as you adjust them; lights keep their last preview when you stop. Use Activate to apply a saved scene. Scene definitions are stored in Home Assistant and included in your Home Assistant backups.</p><button class="outlined" @click=${this.exportScenes}>${u(wt)}Export scene definitions</button><p class="small" style="margin-top:12px">Export is a portable JSON reference. Restore your integration data using a Home Assistant backup.</p></section>${this.demo ? d`<section class="settings-section"><h2>Try the live status</h2><p>This preview uses sample rooms and stores changes only in this browser. Change a simulated light to see Active/Off indicators update.</p><button class="outlined" @click=${() => {
      const e = this.data.lights[0];
      this.data = { ...this.data, lights: this.data.lights.map((t, i) => i === 0 ? { ...t, state: t.state === "on" ? "off" : "on" } : t) }, this.persistDemo(), this.notify(`${e.name} changed in demo`);
    }}>Toggle living room floor lamp</button><button class="text-button" @click=${() => {
      this.data = Re(), this.persistDemo(), this.notify("Demo reset");
    }}>Reset demo</button></section>` : p}<p class="muted small">Smarty Scenes · v0.1.16 · <a href="https://github.com/mikaeltyrsen/smarty-scene-designer" target="_blank" rel="noopener noreferrer">Source & installation</a></p></div>`;
  }
  renderDuplicateDialog() {
    return d`<dialog class="duplicate-dialog" aria-labelledby="duplicate-title" @cancel=${(e) => {
      e.preventDefault(), this.closeEditor();
    }}><form class="dialog-layout" @submit=${(e) => {
      e.preventDefault(), this.save();
    }}><header class="dialog-header"><div class="scene-symbol">${u(we)}</div><div><h2 id="duplicate-title">Duplicate scene</h2><p>Create a copy of “${this.duplicateSource}”.</p></div><button type="button" class="icon-button" aria-label="Close duplicate dialog" ?disabled=${!!this.busy} @click=${this.closeEditor}>${u(_e)}</button></header><div class="dialog-content">${this.dialogError ? d`<div class="error" role="alert">${u(C)}${this.dialogError}</div>` : p}<label class="field"><span>New scene name</span><input autofocus required maxlength="80" aria-label="New scene name" aria-describedby="duplicate-help" .value=${this.draft.name} ?disabled=${!!this.busy} @input=${(e) => this.edit({ name: e.target.value })}><small id="duplicate-help">The copy keeps the same settings and room filters. Your lights stay as they are.</small></label></div><footer class="dialog-footer"><button type="button" ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button type="submit" class="primary" ?disabled=${!!this.busy}>${this.busy === "save" ? "Creating…" : "Create scene"}</button></footer></form></dialog>`;
  }
  renderEditor() {
    if (this.draft && this.duplicateSource !== null) return this.renderDuplicateDialog();
    const e = this.draft, t = !!e && this.data.scenes.some((i) => i.id === e.id);
    return d`<dialog aria-labelledby="editor-title" @cancel=${(i) => {
      i.preventDefault(), this.closeEditor();
    }}>${e ? d`<div class="dialog-layout"><header class="dialog-header"><div class="scene-symbol">${u(Q[e.icon] || S)}</div><div><h2 id="editor-title">${t ? "Edit" : "New"} ${e.kind === "master" ? "master" : "room"} scene</h2><p>${e.kind === "master" ? "Bring your favorite room scenes together." : "Design a mood. Enable Live Edit to preview it on your lights."}</p></div><button class="icon-button" aria-label="Close scene editor" ?disabled=${!!this.busy} @click=${this.closeEditor}>${u(_e)}</button></header><div class="dialog-content">${this.dialogError ? d`<div class="error" role="alert">${u(C)}${this.dialogError}</div>` : p}<fieldset class="editor-fields" ?disabled=${!!this.busy}><div class="form-grid"><label class="field"><span>Scene name</span><input autofocus maxlength="80" placeholder=${e.kind === "master" ? "e.g. Evening at home" : "e.g. Cozy"} .value=${e.name} @input=${(i) => this.edit({ name: i.target.value })}></label>${e.kind === "room" ? d`<label class="field"><span>Room</span><select .value=${e.area_id || ""} @change=${(i) => this.edit({ area_id: i.target.value, targets: {} })}><option value="" disabled>Choose a room</option>${this.data.areas.map((i) => d`<option value=${i.id} ?selected=${e.area_id === i.id}>${i.name}</option>`)}</select></label>` : d`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds, applied to every selected room.</small></label>`}<div class="field"><span>Icon</span><div class="icon-picker">${Object.entries(Q).map(([i, s]) => d`<button class=${e.icon === i ? "selected" : ""} aria-label=${`Icon ${i.slice(4)}`} aria-pressed=${e.icon === i} @click=${() => this.edit({ icon: i })}>${u(s)}</button>`)}</div></div>${e.kind === "room" ? d`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds. Supported lights fade to their new settings.</small></label>` : p}</div>${e.kind === "room" ? this.renderRoomEditor(e) : this.renderMasterEditor(e)}<section class="form-section"><h3>Home Assistant switch</h3><p>Choose what switching this scene off should do. Its on/off status always follows the lights.</p><label class="field" style="margin-top:14px"><span>When switched off</span><select .value=${e.off_mode} @change=${(i) => this.edit({ off_mode: i.target.value, off_scene_id: void 0 })}><option value="none" ?selected=${e.off_mode === "none"}>No switch — scene and status sensor only</option><option value="lights_off" ?selected=${e.off_mode === "lights_off"}>Turn off the lights included in this scene</option><option value="scene" ?selected=${e.off_mode === "scene"}>Activate another scene</option></select></label>${e.off_mode === "scene" ? d`<label class="field" style="margin-top:12px"><span>Off scene</span><select .value=${e.off_scene_id || ""} @change=${(i) => this.edit({ off_scene_id: i.target.value })}><option value="">Select a scene</option>${this.data.scenes.filter((i) => i.id !== e.id).map((i) => d`<option value=${i.id} ?selected=${e.off_scene_id === i.id}>${this.sceneLabel(i)}</option>`)}</select></label>` : p}${t && this.data.entity_ids[e.id] ? d`<div class="entity-list">${Object.values(this.data.entity_ids[e.id]).map((i) => d`<code>${i}</code>`)}</div>` : d`<div class="inline-note">${this.demo ? "Demo preview: no Home Assistant entities are created." : "A native scene and status sensor will be created when you save."}</div>`}</section></fieldset>${this.confirmDelete ? d`<div class="error" role="alert" style="margin:20px 0 0;display:block">Delete “${e.name}” and its generated entities? Existing automations using them will need updating.<div class="row" style="margin-top:10px"><button class="danger outlined" ?disabled=${!!this.busy} @click=${() => {
      this.deleteScene();
    }}>Delete permanently</button><button @click=${() => this.confirmDelete = !1}>Keep scene</button></div></div>` : p}</div><footer class="dialog-footer">${t ? d`<button class="danger" ?disabled=${!!this.busy} @click=${() => this.confirmDelete = !0}>Delete</button>` : p}<button ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button class="primary" ?disabled=${!!this.busy} @click=${() => {
      this.save();
    }}>${this.busy === "save" ? "Saving…" : "Save scene"}</button></footer></div>` : p}</dialog>`;
  }
  renderMasterEditor(e) {
    return d`<section class="form-section"><h3>Room scenes</h3><p>Choose one scene per room. Unselected rooms stay exactly as they are.</p>${this.data.areas.map((t) => {
      const i = this.data.scenes.filter((r) => r.kind === "room" && r.area_id === t.id), s = (e.children || []).find((r) => i.some((o) => o.id === r)) || "";
      return d`<label class="room-select"><span>${u(J(t.name))}${t.name}</span><select aria-label=${`Scene for ${t.name}`} .value=${s} @change=${(r) => {
        const o = r.target.value;
        this.edit({ children: [...(e.children || []).filter((l) => !i.some((n) => n.id === l)), ...o ? [o] : []] });
      }}><option value="">${i.length ? "Leave unchanged" : "Create a room scene first"}</option>${i.map((r) => d`<option value=${r.id} ?selected=${s === r.id}>${r.name}</option>`)}</select></label>`;
    })}<div class="inline-note">Master scenes use the latest saved version of each room scene. Editing a room scene automatically updates every master that uses it.</div></section>`;
  }
  renderDeviceFilters(e, t) {
    const i = [...this.data.areas, { id: "", name: "No room" }];
    for (const r of t.areas || []) i.some((o) => o.id === r) || i.push({ id: r, name: `Missing room (${r})` });
    const s = t.areas === null ? "All rooms" : t.areas.length === 1 ? i.find((r) => r.id === t.areas[0]).name : `${t.areas.length} rooms`;
    return d`<details class="device-room-filter" @toggle=${(r) => {
      const o = r.currentTarget;
      o.open && o.querySelector(".device-filter-menu")?.scrollIntoView({ block: "nearest" });
    }}><summary aria-label="Filter devices">${u(Y)}<span>${s}</span><span aria-hidden="true">▾</span></summary><div class="device-filter-menu"><label class="field"><span>Show devices</span><select aria-label="Device selection filter" .value=${t.selection} @change=${(r) => this.edit({ device_filter: { ...t, selection: r.target.value } })}>${[["all", "All devices"], ["selected", "Selected"], ["unselected", "Unselected"], ["unavailable", "Unavailable"]].map(([r, o]) => d`<option value=${r} ?selected=${t.selection === r}>${o}</option>`)}</select></label><strong>Rooms</strong><label class="device-room-option"><input type="checkbox" aria-label="Show devices from all rooms" .checked=${t.areas === null} @change=${(r) => this.edit({ device_filter: { ...t, areas: r.target.checked ? null : [] } })}>All rooms</label><div class="device-room-options">${i.map((r) => d`<label class="device-room-option"><input type="checkbox" aria-label=${`Show devices from ${r.name}`} .checked=${t.areas === null || t.areas.includes(r.id)} @change=${(o) => {
      const l = t.areas === null ? i.map((n) => n.id) : t.areas;
      this.edit({ device_filter: { ...t, areas: o.target.checked ? [.../* @__PURE__ */ new Set([...l, r.id])] : l.filter((n) => n !== r.id) } });
    }}>${r.name}</label>`)}</div><button class="text-button" @click=${(r) => {
      r.currentTarget.closest("details").open = !1;
    }}>Done</button></div></details>`;
  }
  renderRoomEditor(e) {
    const t = Pt(e), i = Tt(this.data, e, t, this.deviceQuery);
    return d`<section class="form-section"><div class="live-edit ${this.liveEdit ? "enabled" : ""}"><label><input type="checkbox" .checked=${this.liveEdit} @change=${(s) => this.toggleLiveEdit(s.target.checked)}>Live Edit</label><p>${this.demo ? "Preview changes on simulated lights." : "Apply changes to selected lights as you edit."} Lights keep their last preview when you turn this off or close the editor.</p></div><div class="row spread"><div><h3>Lights</h3><p class="muted small" style="margin-top:6px">${Object.keys(e.targets || {}).length} selected · Unselected lights stay unchanged.</p></div><button class="text-button small" @click=${() => {
      const s = { ...e.targets };
      for (const r of Object.keys(s)) {
        const o = this.data.lights.find((l) => l.entity_id === r);
        o && !["unavailable", "unknown"].includes(o.state) && (s[r] = this.capture(o));
      }
      this.edit({ targets: s });
    }}>Use current states</button></div><div class="device-filters">${this.renderDeviceFilters(e, t)}<label class="search">${u(ke)}<input type="search" aria-label="Search devices" placeholder="Search devices" .value=${this.deviceQuery} @input=${(s) => this.deviceQuery = s.target.value}></label></div><div class="device-filter-summary"><span role="status">${i.length} shown · ${Object.keys(e.targets || {}).length} selected</span><span>Filters saved with scene</span></div><div class="light-list">${ye(i, (s) => s.light.entity_id, ({ light: s, missing: r }) => r ? d`<div class="light-row"><span class="grow">${s.entity_id}<small>Missing light — remove or restore this device.</small></span><button aria-label=${`Remove ${s.entity_id}`} @click=${() => {
      const o = { ...e.targets };
      delete o[s.entity_id], this.edit({ targets: o });
    }}>Remove</button></div>` : this.renderLight(s, e.targets?.[s.entity_id]))}</div>${i.length ? p : d`<div class="inline-note">No devices found. Try another search or filter. Selected lights stay in this scene.<button class="text-button small" @click=${() => {
      this.deviceQuery = "", this.edit({ device_filter: { areas: null, selection: "all" } });
    }}>Show all devices</button></div>`}</section>`;
  }
  renderLight(e, t) {
    const i = e.attributes.supported_color_modes || [], s = i.some((n) => !["onoff", "unknown"].includes(n)), r = i.some((n) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(n)), o = t?.color_temp_kelvin ? "temperature" : t?.hs_color ? "color" : "unchanged", l = ["unavailable", "unknown"].includes(e.state);
    return d`<div class="light-editor ${t ? "selected" : ""}"><div class="light-row"><label><input type="checkbox" aria-label=${`Include ${e.name}`} .checked=${!!t} ?disabled=${l && !t} @change=${(n) => this.toggleLight(e, n.target.checked)}>${u(Pe)}<span>${e.name}<small>${l ? "Unavailable" : e.entity_id}</small></span></label>${t ? d`<div class="power-choice"><button class=${t.state === "on" ? "selected" : ""} aria-label=${`Set ${e.name} on`} aria-pressed=${t.state === "on"} @click=${() => this.updateTarget(e.entity_id, { state: "on" })}>On</button><button class=${t.state === "off" ? "selected" : ""} aria-label=${`Set ${e.name} off`} aria-pressed=${t.state === "off"} @click=${() => this.updateTarget(e.entity_id, { state: "off" })}>Off</button></div>` : p}</div>${t?.state === "on" ? d`<div class="light-controls">${s ? d`<div><label class="row" style="display:flex"><input type="checkbox" aria-label=${`Set brightness for ${e.name}`} .checked=${t.brightness !== void 0} @change=${(n) => {
      const c = { ...t };
      n.target.checked ? c.brightness = e.attributes.brightness || 128 : delete c.brightness, this.edit({ targets: { ...this.draft.targets, [e.entity_id]: c } });
    }}>Brightness <span class="value">${t.brightness !== void 0 ? `${Math.round(t.brightness / 255 * 100)}%` : "Unchanged"}</span></label>${t.brightness !== void 0 ? d`<input type="range" aria-label=${`${e.name} brightness`} min="1" max="255" .value=${String(t.brightness)} @input=${(n) => this.updateTarget(e.entity_id, { brightness: Number(n.target.value) })}>` : p}</div>` : d`<p class="muted small">This light supports on/off only.</p>`}${i.includes("color_temp") || r ? d`<div><select class="color-mode" aria-label=${`${e.name} color mode`} .value=${o} @change=${(n) => this.setColorMode(e, n.target.value)}><option value="unchanged" ?selected=${o === "unchanged"}>Keep current color</option>${i.includes("color_temp") ? d`<option value="temperature" ?selected=${o === "temperature"}>White temperature</option>` : p}${r ? d`<option value="color" ?selected=${o === "color"}>Color</option>` : p}</select>${o === "temperature" ? d`<label>Warm to cool <span class="value">${t.color_temp_kelvin} K</span></label><input type="range" aria-label=${`${e.name} temperature`} min=${e.attributes.min_color_temp_kelvin || 2e3} max=${e.attributes.max_color_temp_kelvin || 6500} step="50" .value=${String(t.color_temp_kelvin)} @input=${(n) => this.updateTarget(e.entity_id, { color_temp_kelvin: Number(n.target.value) })}>` : o === "color" ? d`<input type="color" aria-label=${`${e.name} color`} .value=${Ee(t.hs_color)} @input=${(n) => this.updateTarget(e.entity_id, { hs_color: Nt(n.target.value) })}>` : p}</div>` : p}</div>` : p}</div>`;
  }
};
I.styles = Vt, I.properties = { hass: { attribute: !1 }, demo: { type: Boolean, reflect: !0 }, data: { state: !0 }, view: { state: !0 }, query: { state: !0 }, filter: { state: !0 }, draft: { state: !0 }, duplicateSource: { state: !0 }, error: { state: !0 }, dialogError: { state: !0 }, busy: { state: !0 }, loading: { state: !0 }, toast: { state: !0 }, deviceQuery: { state: !0 }, confirmDelete: { state: !0 }, liveEdit: { state: !0 } };
let X = I;
customElements.get("smarty-scene-designer") || customElements.define("smarty-scene-designer", X);
export {
  X as SmartySceneDesigner
};

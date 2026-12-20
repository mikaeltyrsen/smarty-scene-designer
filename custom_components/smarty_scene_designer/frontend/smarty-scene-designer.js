const j = globalThis, se = j.ShadowRoot && (j.ShadyCSS === void 0 || j.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ae = /* @__PURE__ */ Symbol(), pe = /* @__PURE__ */ new WeakMap();
let Ve = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== ae) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (se && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = pe.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && pe.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Be = (r) => new Ve(typeof r == "string" ? r : r + "", void 0, ae), Ze = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((i, s, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + r[a + 1], r[0]);
  return new Ve(t, r, ae);
}, Fe = (r, e) => {
  if (se) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = j.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, r.appendChild(i);
  }
}, ue = se ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Be(t);
})(r) : r;
const { is: We, defineProperty: qe, getOwnPropertyDescriptor: Ke, getOwnPropertyNames: Qe, getOwnPropertySymbols: Je, getPrototypeOf: Ge } = Object, Z = globalThis, me = Z.trustedTypes, Ye = me ? me.emptyScript : "", Xe = Z.reactiveElementPolyfillSupport, z = (r, e) => r, ee = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? Ye : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, Oe = (r, e) => !We(r, e), fe = { attribute: !0, type: String, converter: ee, reflect: !1, useDefault: !1, hasChanged: Oe };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Z.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let L = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = fe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && qe(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: a } = Ke(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const n = s?.call(this);
      a?.call(this, o), this.requestUpdate(e, n, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? fe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(z("elementProperties"))) return;
    const e = Ge(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(z("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(z("properties"))) {
      const t = this.properties, i = [...Qe(t), ...Je(t)];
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
      for (const s of i) t.unshift(ue(s));
    } else e !== void 0 && t.push(ue(e));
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
    return Fe(e, this.constructor.elementStyles), e;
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
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : ee).toAttribute(t, i.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : ee;
      this._$Em = s;
      const n = o.fromAttribute(t, a.type);
      this[s] = n ?? this._$Ej?.get(s) ?? n, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? Oe)(a, t) || i.useDefault && i.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: a }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, a] of i) {
        const { wrapped: o } = a, n = this[s];
        o !== !0 || this._$AL.has(s) || n === void 0 || this.C(s, void 0, a, n);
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
L.elementStyles = [], L.shadowRootOptions = { mode: "open" }, L[z("elementProperties")] = /* @__PURE__ */ new Map(), L[z("finalized")] = /* @__PURE__ */ new Map(), Xe?.({ ReactiveElement: L }), (Z.reactiveElementVersions ??= []).push("2.1.2");
const re = globalThis, ge = (r) => r, I = re.trustedTypes, ve = I ? I.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ze = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, Te = "?" + x, et = `<${Te}>`, k = document, N = () => k.createComment(""), P = (r) => r === null || typeof r != "object" && typeof r != "function", oe = Array.isArray, tt = (r) => oe(r) || typeof r?.[Symbol.iterator] == "function", q = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, be = /-->/g, $e = />/g, y = RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), xe = /'/g, ye = /"/g, Ne = /^(?:script|style|textarea|title)$/i, it = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), c = it(1), C = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), _e = /* @__PURE__ */ new WeakMap(), A = k.createTreeWalker(k, 129);
function Pe(r, e) {
  if (!oe(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ve !== void 0 ? ve.createHTML(e) : e;
}
const st = (r, e) => {
  const t = r.length - 1, i = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = M;
  for (let n = 0; n < t; n++) {
    const l = r[n];
    let d, u, h = -1, f = 0;
    for (; f < l.length && (o.lastIndex = f, u = o.exec(l), u !== null); ) f = o.lastIndex, o === M ? u[1] === "!--" ? o = be : u[1] !== void 0 ? o = $e : u[2] !== void 0 ? (Ne.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = y) : u[3] !== void 0 && (o = y) : o === y ? u[0] === ">" ? (o = s ?? M, h = -1) : u[1] === void 0 ? h = -2 : (h = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? y : u[3] === '"' ? ye : xe) : o === ye || o === xe ? o = y : o === be || o === $e ? o = M : (o = y, s = void 0);
    const g = o === y && r[n + 1].startsWith("/>") ? " " : "";
    a += o === M ? l + et : h >= 0 ? (i.push(d), l.slice(0, h) + ze + l.slice(h) + x + g) : l + x + (h === -2 ? n : g);
  }
  return [Pe(r, a + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class R {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const n = e.length - 1, l = this.parts, [d, u] = st(e, t);
    if (this.el = R.createElement(d, i), A.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = A.nextNode()) !== null && l.length < n; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(ze)) {
          const f = u[o++], g = s.getAttribute(h).split(x), v = /([.?@])?(.*)/.exec(f);
          l.push({ type: 1, index: a, name: v[2], strings: g, ctor: v[1] === "." ? rt : v[1] === "?" ? ot : v[1] === "@" ? nt : F }), s.removeAttribute(h);
        } else h.startsWith(x) && (l.push({ type: 6, index: a }), s.removeAttribute(h));
        if (Ne.test(s.tagName)) {
          const h = s.textContent.split(x), f = h.length - 1;
          if (f > 0) {
            s.textContent = I ? I.emptyScript : "";
            for (let g = 0; g < f; g++) s.append(h[g], N()), A.nextNode(), l.push({ type: 2, index: ++a });
            s.append(h[f], N());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Te) l.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(x, h + 1)) !== -1; ) l.push({ type: 7, index: a }), h += x.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const i = k.createElement("template");
    return i.innerHTML = e, i;
  }
}
function E(r, e, t = r, i) {
  if (e === C) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const a = P(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(r), s._$AT(r, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = E(r, s._$AS(r, e.values), s, i)), e;
}
class at {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? k).importNode(t, !0);
    A.currentNode = s;
    let a = A.nextNode(), o = 0, n = 0, l = i[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let d;
        l.type === 2 ? d = new H(a, a.nextSibling, this, e) : l.type === 1 ? d = new l.ctor(a, l.name, l.strings, this, e) : l.type === 6 && (d = new lt(a, this, e)), this._$AV.push(d), l = i[++n];
      }
      o !== l?.index && (a = A.nextNode(), o++);
    }
    return A.currentNode = k, s;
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
    e = E(this, e, t), P(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== C && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : tt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && P(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = R.createElement(Pe(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new at(s, this), o = a.u(this.options);
      a.p(t), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = _e.get(e.strings);
    return t === void 0 && _e.set(e.strings, t = new R(e)), t;
  }
  k(e) {
    oe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const a of e) s === t.length ? t.push(i = new H(this.O(N()), this.O(N()), this, this.options)) : i = t[s], i._$AI(a), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = ge(e).nextSibling;
      ge(e).remove(), e = i;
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
  constructor(e, t, i, s, a) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(e, t = this, i, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = E(this, e, t, 0), o = !P(e) || e !== this._$AH && e !== C, o && (this._$AH = e);
    else {
      const n = e;
      let l, d;
      for (e = a[0], l = 0; l < a.length - 1; l++) d = E(this, n[i + l], t, l), d === C && (d = this._$AH[l]), o ||= !P(d) || d !== this._$AH[l], d === p ? e = p : e !== p && (e += (d ?? "") + a[l + 1]), this._$AH[l] = d;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class rt extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class ot extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class nt extends F {
  constructor(e, t, i, s, a) {
    super(e, t, i, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = E(this, e, t, 0) ?? p) === C) return;
    const i = this._$AH, s = e === p && i !== p || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, a = e !== p && (i === p || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class lt {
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
const dt = { I: H }, ct = re.litHtmlPolyfillSupport;
ct?.(R, H), (re.litHtmlVersions ??= []).push("3.3.3");
const ht = (r, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    i._$litPart$ = s = new H(e.insertBefore(N(), a), a, void 0, t ?? {});
  }
  return s._$AI(r), s;
};
const ne = globalThis;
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ht(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return C;
  }
};
T._$litElement$ = !0, T.finalized = !0, ne.litElementHydrateSupport?.({ LitElement: T });
const pt = ne.litElementPolyfillSupport;
pt?.({ LitElement: T });
(ne.litElementVersions ??= []).push("4.2.2");
const ut = { CHILD: 2 }, mt = (r) => (...e) => ({ _$litDirective$: r, values: e });
let ft = class {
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
const { I: gt } = dt, we = (r) => r, Ae = () => document.createComment(""), V = (r, e, t) => {
  const i = r._$AA.parentNode, s = e === void 0 ? r._$AB : e._$AA;
  if (t === void 0) {
    const a = i.insertBefore(Ae(), s), o = i.insertBefore(Ae(), s);
    t = new gt(a, o, r, r.options);
  } else {
    const a = t._$AB.nextSibling, o = t._$AM, n = o !== r;
    if (n) {
      let l;
      t._$AQ?.(r), t._$AM = r, t._$AP !== void 0 && (l = r._$AU) !== o._$AU && t._$AP(l);
    }
    if (a !== s || n) {
      let l = t._$AA;
      for (; l !== a; ) {
        const d = we(l).nextSibling;
        we(i).insertBefore(l, s), l = d;
      }
    }
  }
  return t;
}, _ = (r, e, t = r) => (r._$AI(e, t), r), vt = {}, bt = (r, e = vt) => r._$AH = e, $t = (r) => r._$AH, K = (r) => {
  r._$AR(), r._$AA.remove();
};
const ke = (r, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(r[s], s);
  return i;
}, Q = mt(class extends ft {
  constructor(r) {
    if (super(r), r.type !== ut.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(r, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const s = [], a = [];
    let o = 0;
    for (const n of r) s[o] = i ? i(n, o) : o, a[o] = t(n, o), o++;
    return { values: a, keys: s };
  }
  render(r, e, t) {
    return this.dt(r, e, t).values;
  }
  update(r, [e, t, i]) {
    const s = $t(r), { values: a, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = o, a;
    const n = this.ut ??= [], l = [];
    let d, u, h = 0, f = s.length - 1, g = 0, v = a.length - 1;
    for (; h <= f && g <= v; ) if (s[h] === null) h++;
    else if (s[f] === null) f--;
    else if (n[h] === o[g]) l[g] = _(s[h], a[g]), h++, g++;
    else if (n[f] === o[v]) l[v] = _(s[f], a[v]), f--, v--;
    else if (n[h] === o[v]) l[v] = _(s[h], a[v]), V(r, l[v + 1], s[h]), h++, v--;
    else if (n[f] === o[g]) l[g] = _(s[f], a[g]), V(r, s[h], s[f]), f--, g++;
    else if (d === void 0 && (d = ke(o, g, v), u = ke(n, h, f)), d.has(n[h])) if (d.has(n[f])) {
      const b = u.get(o[g]), W = b !== void 0 ? s[b] : null;
      if (W === null) {
        const he = V(r, s[h]);
        _(he, a[g]), l[g] = he;
      } else l[g] = _(W, a[g]), V(r, s[h], W), s[b] = null;
      g++;
    } else K(s[f]), f--;
    else K(s[h]), h++;
    for (; g <= v; ) {
      const b = V(r, l[v + 1]);
      _(b, a[g]), l[g++] = b;
    }
    for (; h <= f; ) {
      const b = s[h++];
      b !== null && K(b);
    }
    return this.ut = o, bt(r, l), C;
  }
});
var w = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", xt = "M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14M7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10M19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7M21 15H13V9H19C20.1 9 21 9.9 21 11Z", yt = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", J = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", G = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", _t = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", Ce = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", wt = "M3 6H21C21.55 6 22 6.45 22 7C22 7.55 21.55 8 21 8V19H19V17H15V19H13V8H5V19H3V8C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6M16 10.5V11H18V10.5C18 10.22 17.78 10 17.5 10H16.5C16.22 10 16 10.22 16 10.5M16 14.5V15H18V14.5C18 14.22 17.78 14 17.5 14H16.5C16.22 14 16 14.22 16 14.5Z", At = "M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z", kt = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", te = "M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22", O = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", Re = "M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z", Le = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", Ct = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z", Lt = "M20.84 2.18L16.91 2.96L19.65 6.5L21.62 6.1L20.84 2.18M13.97 3.54L12 3.93L14.75 7.46L16.71 7.07L13.97 3.54M9.07 4.5L7.1 4.91L9.85 8.44L11.81 8.05L9.07 4.5M4.16 5.5L3.18 5.69C2.1 5.9 1.39 6.96 1.61 8.04L2 10L6.9 9.03L4.16 5.5M20 12V20H4V12H20M22 10H2V20C2 21.11 2.9 22 4 22H20C21.11 22 22 21.11 22 20V10Z", S = "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z", St = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", Et = "M8,5.14V19.14L19,12.14L8,5.14Z", Se = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", Ht = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13", Mt = "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z", De = "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", Vt = "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z", Ot = "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M5,16H19A1,1 0 0,1 20,17A1,1 0 0,1 19,18H5A1,1 0 0,1 4,17A1,1 0 0,1 5,16M17,20A1,1 0 0,1 18,21A1,1 0 0,1 17,22H7A1,1 0 0,1 6,21A1,1 0 0,1 7,20H17M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7Z";
const zt = Ze`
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
  .included-scenes select{width:100%;cursor:pointer;margin-top:12px;font-size:14px}
  .included-row,.included-note{display:flex;align-items:center;gap:10px;overflow-wrap:anywhere;font-size:13px}
  .included-row{border:1px solid var(--sd-border);border-radius:8px;margin-top:8px;padding:3px 4px 3px 13px}
  .included-row:first-child{margin-top:12px}
  .included-row>svg{color:var(--sd-primary);width:20px}
  .included-row button{min-height:44px;width:44px;color:var(--sd-muted)}
  .included-note{font-size:12px;gap:6px;color:var(--sd-muted);margin-top:10px}
  .included-note svg{width:16px;height:16px}
  .included-scenes .error{margin:12px 0 0;font-size:13px}
  .dialog-content .error{overflow-wrap:anywhere}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}button:active:not(:disabled){scale:1}dialog::backdrop{backdrop-filter:none}}
`;
function Ee(r = globalThis.crypto) {
  if (typeof r.randomUUID == "function") return r.randomUUID();
  const e = r.getRandomValues(new Uint8Array(16));
  e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
  const t = Array.from(e, (i) => i.toString(16).padStart(2, "0")).join("");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
function Tt(r, e) {
  return { ...structuredClone(r), id: e, name: "" };
}
class Nt {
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
function Pt(r, e, t, i) {
  const s = new Set(r.lights.map((n) => n.entity_id)), a = r.lights.map((n) => ({ light: n, missing: !1 }));
  for (const n of Object.keys(e.targets || {}))
    s.has(n) || a.push({ light: { entity_id: n, name: n, area_id: e.area_id, state: "unavailable", attributes: {} }, missing: !0 });
  const o = i.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return a.filter(({ light: n }) => {
    const l = !!e.targets?.[n.entity_id], u = (t.areas === null || t.areas.includes(n.area_id || "")) && (t.selection === "all" || t.selection === "selected" && l || t.selection === "unselected" && !l || t.selection === "unavailable" && ["unknown", "unavailable"].includes(n.state)), h = r.areas.find((g) => g.id === n.area_id)?.name || "", f = `${n.name} ${n.entity_id} ${h}`.toLocaleLowerCase();
    return u && o.every((g) => f.includes(g));
  });
}
function Rt(r) {
  return r.device_filter ?? { areas: r.area_id ? [r.area_id] : [], selection: "all" };
}
function Dt(r, e) {
  if (e?.state == null || ["unknown", "unavailable"].includes(e.state)) return null;
  if (e.state !== r.state) return !1;
  if (r.state === "off") return !0;
  const t = e.attributes;
  for (const [i, s] of [["brightness", 8], ["color_temp_kelvin", 150]]) {
    if (r[i] === void 0) continue;
    if (i === "color_temp_kelvin" && t.color_mode && t.color_mode !== "color_temp") return !1;
    const a = t[i];
    if (typeof a != "number" || !Number.isFinite(a)) return null;
    if (Math.abs(a - r[i]) > s) return !1;
  }
  if (r.hs_color) {
    if (["color_temp", "white"].includes(t.color_mode || "")) return !1;
    if (!t.hs_color || t.hs_color.some((s) => !Number.isFinite(s))) return null;
    const i = Math.abs(t.hs_color[0] - r.hs_color[0]) % 360;
    if (r.hs_color[1] > 5 && Math.min(i, 360 - i) > 5 || Math.abs(t.hs_color[1] - r.hs_color[1]) > 5) return !1;
  }
  return !0;
}
function le(r, e) {
  const t = new Map(r.scenes.map((i) => [i.id, i]));
  return e && t.set(e.id, e), t;
}
function de(r, e) {
  const t = {}, i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function a(n) {
    if (i.has(n.id)) return "A scene cannot include itself, even through another scene.";
    if (s.has(n.id)) return "";
    i.add(n.id);
    const l = n.children ?? [];
    if (l.length > 100) return "Choose up to 100 room scenes.";
    if (n.kind === "room") {
      const u = Object.entries(n.targets ?? {});
      if (u.length > 200) return "Choose up to 200 lights.";
      if (!u.length && !l.length) return "Select at least one light or room scene.";
      for (const [h, f] of u) {
        if (Object.hasOwn(t, h)) return `Two scenes control the same light (${h}). Include it in only one scene.`;
        t[h] = f;
      }
    } else if (!l.length) return "Choose at least one room scene.";
    if (new Set(l).size !== l.length) return "Select each room scene only once.";
    const d = /* @__PURE__ */ new Set();
    for (const u of l) {
      const h = e.get(u);
      if (!h) return "A selected room scene no longer exists.";
      if (h.kind !== "room") return "Only room scenes can be included.";
      if (n.kind === "master" && h.area_id) {
        if (d.has(h.area_id)) return "Select only one scene per room in a master scene.";
        d.add(h.area_id);
      }
      const f = a(h);
      if (f) return f;
    }
    return i.delete(n.id), s.add(n.id), "";
  }
  const o = a(r);
  return { targets: o ? {} : t, error: o };
}
function He(r, e) {
  const t = le(e, r), i = /* @__PURE__ */ new Map();
  for (const a of t.values())
    for (const o of a.children ?? [])
      i.has(o) || i.set(o, []), i.get(o).push(a);
  const s = /* @__PURE__ */ new Set([r]);
  for (const a of s) {
    const { targets: o, error: n } = de(a, t), l = a === r ? "" : `Check “${a.name || a.id}”. `;
    if (n) return l + n;
    if (a.off_mode === "lights_off" && Object.values(o).every((d) => d.state === "off"))
      return l + "An all-off scene needs a different off scene or no switch.";
    for (const d of i.get(a.id) ?? []) s.add(d);
  }
  return "";
}
function D(r, e) {
  return de(r, le(e, r)).targets;
}
function Ue(r, e, t) {
  const { targets: i } = de(r, e), s = [];
  let a = 0, o = 0;
  for (const [d, u] of Object.entries(i)) {
    const h = t.get(d);
    if (h?.state == null || ["unknown", "unavailable"].includes(h.state)) {
      s.push(d);
      continue;
    }
    o++, Dt(u, h) && a++;
  }
  const n = o > 0 && a === o ? "on" : "off";
  let l = o + s.length;
  if (r.kind === "master") {
    const d = r.children ?? [];
    l = d.length, a = d.filter((u) => {
      const h = e.get(u);
      return h?.kind === "room" && Ue(h, e, t).state === "on";
    }).length;
  }
  return { state: n, matched: a, total: l, unit: r.kind === "master" ? "rooms" : "lights", available_lights: o, unavailable_entities: s };
}
function ce(r) {
  const e = le(r), t = new Map(r.lights.map((i) => [i.entity_id, i]));
  return { ...r, statuses: Object.fromEntries(r.scenes.map((i) => [i.id, Ue(i, e, t)])) };
}
function Me([r, e]) {
  const t = e / 100, i = (s) => {
    const a = (s + r / 60) % 6;
    return Math.round(255 * (1 - t * Math.max(0, Math.min(a, 4 - a, 1)))).toString(16).padStart(2, "0");
  };
  return `#${i(5)}${i(3)}${i(1)}`;
}
function Ut(r) {
  const [e, t, i] = [1, 3, 5].map((l) => parseInt(r.slice(l, l + 2), 16) / 255), s = Math.max(e, t, i), a = Math.min(e, t, i), o = s - a;
  return [((o === 0 ? 0 : s === e ? (t - i) / o % 6 : s === t ? (i - e) / o + 2 : (e - t) / o + 4) * 60 + 360) % 360, s === 0 ? 0 : o / s * 100];
}
const je = "smarty-scene-designer-demo-v1";
function Ie() {
  const r = [{ id: "living_room", name: "Living room" }, { id: "bedroom", name: "Bedroom" }, { id: "kitchen", name: "Kitchen" }, { id: "office", name: "Office" }, { id: "hallway", name: "Hallway" }], e = { living_room: ["Floor lamp", "Sofa lamp", "Ceiling light"], bedroom: ["Bedside left", "Bedside right", "Bedroom ceiling"], kitchen: ["Kitchen pendants", "Counter lights"], office: ["Desk lamp", "Office ceiling"], hallway: ["Entrance light", "Hallway ceiling"] }, t = r.flatMap((s) => e[s.id].map((a, o) => ({ entity_id: `light.${s.id}_${o + 1}`, name: a, area_id: s.id, state: "on", attributes: { brightness: 102, color_temp_kelvin: 2700, color_mode: "color_temp", supported_color_modes: ["color_temp", "hs"], min_color_temp_kelvin: 2e3, max_color_temp_kelvin: 6500 } }))), i = r.flatMap((s, a) => ["Relax", "Cozy", "Good night"].map((o, n) => {
    const l = Object.fromEntries(t.filter((d) => d.area_id === s.id).map((d, u) => [d.entity_id, n === 2 ? { state: "off" } : { state: "on", brightness: n === 0 ? 102 : u === 0 ? 64 : 38, color_temp_kelvin: n === 0 ? 2700 : 2200 }]));
    return { id: `${s.id}_${n}`, name: o, kind: "room", area_id: s.id, icon: n === 0 ? "mdi:sofa" : n === 1 ? "mdi:weather-sunset" : "mdi:weather-night", targets: l, transition: 2, off_mode: n === 2 ? "none" : "lights_off" };
  }));
  i.push({ id: "master_evening", name: "Evening at home", kind: "master", icon: "mdi:weather-sunset", children: r.map((s) => `${s.id}_1`), transition: 2, off_mode: "lights_off" }, { id: "master_goodnight", name: "Good night", kind: "master", icon: "mdi:weather-night", children: r.map((s) => `${s.id}_2`), transition: 3, off_mode: "none" });
  for (const s of t)
    if (["living_room", "bedroom"].includes(s.area_id)) {
      const a = i.find((o) => o.id === `${s.area_id}_1`).targets[s.entity_id];
      Object.assign(s.attributes, a);
    }
  return ce({ revision: 0, scenes: i, areas: r, lights: t, statuses: {}, entity_ids: {} });
}
function jt() {
  try {
    const r = localStorage.getItem(je);
    if (r) {
      const e = JSON.parse(r);
      if (Array.isArray(e.scenes) && Array.isArray(e.lights) && Array.isArray(e.areas)) return ce(e);
    }
  } catch {
  }
  return Ie();
}
const U = "smarty_scene_designer", Y = { "mdi:palette": S, "mdi:sofa": De, "mdi:weather-night": Vt, "mdi:weather-sunset": Ot, "mdi:lightbulb": Re, "mdi:movie": Lt, "mdi:home": te, "mdi:power": Ht }, m = (r) => c`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${r}></path></svg>`, X = (r) => /bed/i.test(r) ? xt : /kitchen/i.test(r) ? Mt : /office|study/i.test(r) ? wt : /hall|entrance/i.test(r) ? At : De, $ = (r) => r instanceof Error ? r.message : typeof r == "object" && r && "message" in r ? String(r.message) : "Something went wrong. Please try again.", B = class B extends T {
  constructor() {
    super(...arguments), this.demo = !1, this.data = { revision: 0, scenes: [], areas: [], lights: [], statuses: {}, entity_ids: {} }, this.view = "all", this.query = "", this.filter = "all", this.draft = null, this.duplicateSource = null, this.error = "", this.dialogError = "", this.busy = "", this.loading = !0, this.toast = "", this.deviceQuery = "", this.confirmDelete = !1, this.liveEdit = !1, this.preview = new Nt((e) => this.applyPreview(e), (e) => {
      this.liveEdit = !1, this.dialogError = `Live Edit stopped: ${$(e)}`;
    }), this.initialized = !1, this.connectedEpoch = 0, this.editorRevision = 0, this.refreshInFlight = !1, this.refreshAgain = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.connectedEpoch++, this.toggleAttribute("ha-dark", !!this.hass?.themes?.darkMode), this.hasAttribute("demo") && (this.demo = !0, this.data = jt(), this.loading = !1), this.hass && !this.demo && this.initialize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopPreview(), this.connectedEpoch++, this.unsubscribe?.(), this.unsubscribe = void 0, this.initialized = !1, clearTimeout(this.reloadTimer), clearTimeout(this.toastTimer);
  }
  updated(e) {
    if (e.has("hass") && this.hass && (this.toggleAttribute("ha-dark", !!this.hass.themes?.darkMode), !this.demo && !this.initialized && this.initialize()), e.has("data") && this.filter.startsWith("area:") && !this.data.areas.some((t) => t.id === this.filter.slice(5)) && (this.filter = "all"), e.has("dialogError") && this.dialogError && this.renderRoot.querySelector("dialog .error")?.scrollIntoView({ block: "nearest" }), e.has("draft")) {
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
    this.data = ce(this.data);
    try {
      localStorage.setItem(je, JSON.stringify(this.data));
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
      this.draft = e ? structuredClone(e) : { id: Ee(), name: "", kind: t, icon: t === "master" ? "mdi:home" : "mdi:sofa", area_id: t === "room" ? i || (this.filter.startsWith("area:") ? this.filter.slice(5) : this.data.areas[0]?.id || "") : void 0, targets: t === "room" ? {} : void 0, children: t === "master" ? [] : void 0, transition: 2, off_mode: "none" };
    } catch (s) {
      this.error = `Could not open the scene editor: ${$(s)}`;
    }
  }
  openDuplicate(e) {
    if (!this.busy)
      try {
        this.openEditor(Tt(e, Ee())), this.draft && (this.duplicateSource = e.name);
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
      const { state: s, ...a } = i;
      return { ...t, state: s, attributes: { ...t.attributes, ...a, ...i.color_temp_kelvin ? { color_mode: "color_temp" } : i.hs_color ? { color_mode: "hs" } : {} } };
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
    return e.name.trim() ? e.name.length > 80 ? "Scene names can contain up to 80 characters." : e.kind === "room" && !e.area_id ? "Choose a room. Create rooms in Home Assistant under Settings → Areas first." : e.kind === "room" && e.children?.length && !this.demo && !this.data.supports_room_children ? "Restart Home Assistant to finish updating Smarty Scenes before saving included scenes." : !Number.isFinite(e.transition) || e.transition < 0 || e.transition > 60 ? "Transition must be between 0 and 60 seconds." : this.data.scenes.some((t) => t.id !== e.id && t.kind === e.kind && t.area_id === e.area_id && t.name.toLowerCase() === e.name.trim().toLowerCase()) ? e.kind === "master" ? "A master scene with that name already exists." : "That scene name already exists in this room." : e.off_mode === "scene" && (!e.off_scene_id || e.off_scene_id === e.id) ? "Choose a different scene for the switch off action." : He(e, this.data) : "Give your scene a name.";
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
    return this.data.statuses[e.id]?.unavailable_entities ?? Object.keys(D(e, this.data)).filter((t) => {
      const i = this.data.lights.find((s) => s.entity_id === t);
      return !i || ["unavailable", "unknown"].includes(i.state);
    });
  }
  async activate(e) {
    this.busy = e.id, this.error = "";
    try {
      if (this.demo) {
        const i = this.unavailableLights(e), s = Object.fromEntries(Object.entries(D(e, this.data)).filter(([a]) => !i.includes(a)));
        if (!Object.keys(s).length) throw new Error("No lights are available for this scene. Try again when a light reconnects.");
        this.data = { ...this.data, lights: this.data.lights.map((a) => {
          const o = s[a.entity_id];
          if (!o) return a;
          const { state: n, ...l } = o;
          return { ...a, state: n, attributes: { ...a.attributes, ...l, ...o.color_temp_kelvin ? { color_mode: "color_temp" } : o.hs_color ? { color_mode: "hs" } : {} } };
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
    return c`
      <header class="toolbar">${this.demo ? p : c`<button class="icon-button" aria-label="Toggle Home Assistant sidebar" @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: !0, composed: !0 }))}>${m(Ct)}</button>`}<div class="brand-icon">${m(S)}</div><div class="brand"><span>Smarty</span> Scenes</div><div class="toolbar-end">${this.demo ? c`<span class="demo-label">Demo · no devices connected</span>` : p}<button class="icon-button" aria-label="Settings" aria-pressed=${this.view === "settings"} @click=${() => this.navigate(this.view === "settings" ? "all" : "settings")}>${m(_t)}</button></div></header>
      <div class="shell"><main>${this.error ? c`<div class="error" role="alert">${m(w)}<span>${this.error}</span><button @click=${() => {
      this.refresh();
    }}>Retry</button></div>` : p}${this.loading ? c`<div class="loading">Loading your rooms and scenes…</div>` : this.view === "settings" ? this.renderSettings() : this.renderScenes()}</main></div>
      ${this.renderEditor()}${this.toast ? c`<div class="toast" role="status">${m(J)}${this.toast}</div>` : p}`;
  }
  renderSceneFilter(e) {
    const t = [["all", "All", "All"], ["room", "Room scenes", "Room"], ["master", "Master scenes", "Master"], ["matching", "Active", "Active"]];
    return c`<select class=${e ? "filter-mobile" : "filter-desktop"} aria-label="Filter scenes" .value=${this.filter} @change=${(i) => this.filter = i.target.value}>${t.map(([i, s, a]) => c`<option value=${i} ?selected=${this.filter === i}>${e ? a : s}</option>`)}${this.data.areas.length ? c`<optgroup label="Rooms">${this.data.areas.map((i) => c`<option value=${`area:${i.id}`} ?selected=${this.filter === `area:${i.id}`}>${i.name}</option>`)}</optgroup>` : p}</select>`;
  }
  renderScenes() {
    const e = this.filteredScenes(), t = !!this.query || this.filter === "matching", i = this.data.scenes.filter((l) => this.data.statuses[l.id]?.state === "on").length, s = this.filter === "master" ? "Master scenes" : this.filter.startsWith("area:") ? this.areaName(this.filter.slice(5)) : "Your scenes", a = this.filter === "master" ? "One scene. Every room, just the way you like it." : this.filter.startsWith("area:") ? "Set the mood, one light at a time." : "The right atmosphere, in every room.", o = [];
    e.some((l) => l.kind === "master") && o.push({ title: "Master scenes", path: O, scenes: e.filter((l) => l.kind === "master") });
    for (const l of this.data.areas) {
      const d = e.filter((u) => u.area_id === l.id && u.kind === "room");
      d.length && o.push({ title: l.name, path: X(l.name), scenes: d, area: l.id });
    }
    const n = e.filter((l) => l.kind === "room" && !this.data.areas.some((d) => d.id === l.area_id));
    return n.length && o.push({ title: "Missing rooms", path: w, scenes: n }), c`<div class="page-heading"><div><h1>${s}</h1><p>${a}</p></div><div class="heading-actions">${this.filter !== "master" ? c`<button class="outlined" @click=${() => this.openEditor(void 0, "master")}>${m(O)}New master</button>` : p}<button class="primary" @click=${() => this.openEditor(void 0, this.filter === "master" ? "master" : "room")}>${m(Se)}${this.filter === "master" ? "New master" : "New scene"}</button></div></div>
      <div class="stats"><div class="stat">${m(S)}<div><div class="stat-value">${this.data.scenes.length}</div><div class="stat-label">${this.data.scenes.length === 1 ? "scene" : "scenes"}</div></div></div><div class="stat">${m(te)}<div><div class="stat-value">${this.data.areas.length}</div><div class="stat-label">${this.data.areas.length === 1 ? "room" : "rooms"}</div></div></div><div class="stat">${m(J)}<div><div class="stat-value">${i}</div><div class="stat-label">active</div></div></div></div>
      <div class="filterbar"><div class="scene-filter ${this.filter !== "all" ? "filtered" : ""}">${this.renderSceneFilter(!1)}${this.renderSceneFilter(!0)}</div><label class="search">${m(Le)}<input aria-label="Search scenes" placeholder="Search scenes" .value=${this.query} @input=${(l) => this.query = l.target.value}></label></div>
      ${o.length ? o.map((l) => c`<section><div class="section-title">${l.area && this.data.areas.find((d) => d.id === l.area)?.icon ? c`<ha-icon class="area-icon" .icon=${this.data.areas.find((d) => d.id === l.area).icon} aria-hidden="true"></ha-icon>` : m(l.path)}<h2>${l.title}</h2><span>${l.scenes.length} scenes</span><button class="text-button" @click=${() => this.openEditor(void 0, l.area ? "room" : "master", l.area)}>${m(Se)}Add scene</button></div><div class="cards">${Q(l.scenes, (d) => d.id, (d) => this.renderCard(d))}</div></section>`) : c`<div class="empty">${m(S)}<h2>${t ? "No scenes match your filter" : "Start with a little atmosphere"}</h2><p>${t ? "Try another search or filter to find your scenes." : "Create a room scene with your favorite light settings, then bring rooms together in a master scene."}</p><button class="primary" @click=${() => t ? (this.query = "", this.filter = "all") : this.openEditor(void 0, this.filter === "master" ? "master" : "room")}>${t ? "Clear filters" : "Create your first scene"}</button></div>`}
      `;
  }
  renderCard(e) {
    const t = this.data.statuses[e.id] || { state: "unavailable", matched: 0, total: 0 }, i = Object.values(D(e, this.data)), s = this.unavailableLights(e), a = i.length - s.length, o = e.icon === "mdi:weather-night" ? "night" : e.icon === "mdi:sofa" ? "relax" : "";
    return c`<article class="scene-card ${t.state === "on" ? "matching" : ""}"><div class="card-main"><div class="row spread"><div class="scene-symbol ${o}">${m(Y[e.icon] || S)}</div><span class="badge ${t.state}">${t.state === "on" ? m(yt) : t.state === "unavailable" ? m(w) : p}${t.state === "on" ? "Active" : t.state === "unavailable" ? "Unavailable" : "Off"}</span></div><div class="card-heading"><h3>${e.name}</h3></div><div class="card-meta">${e.kind === "master" ? `${e.children?.length || 0} rooms` : `${i.length} ${i.length === 1 ? "light" : "lights"}`} · ${e.transition}s transition${e.off_mode !== "none" ? " · Switch enabled" : ""}</div>
      ${e.kind === "master" ? c`<div class="master-rooms">${(e.children || []).map((n) => {
      const l = this.data.scenes.find((d) => d.id === n);
      return c`<div class="master-room">${m(this.data.statuses[n]?.state === "on" ? J : X(this.areaName(l?.area_id)))}<span>${this.areaName(l?.area_id)}</span><span class="room-state">${l?.name || "Missing scene"}</span></div>`;
    })}</div><div class="progress"><span style=${`width:${t.total ? t.matched / t.total * 100 : 0}%`}></span></div>` : c`<div class="swatches">${i.slice(0, 7).map((n) => c`<span class="swatch ${n.state === "off" ? "off" : ""}" title=${n.state === "off" ? "Off" : n.color_temp_kelvin ? `${n.color_temp_kelvin} K` : "On"} style=${`--color:${n.hs_color ? Me(n.hs_color) : n.color_temp_kelvin && n.color_temp_kelvin > 4500 ? "#c9dfff" : "#efbd73"}`}></span>`)}<span>${i.every((n) => n.state === "off") ? "All lights off" : `${i.filter((n) => n.state === "on").length} ${i.filter((n) => n.state === "on").length === 1 ? "light" : "lights"} on`}</span></div>`}
      ${e.kind === "room" && e.children?.length ? c`<div class="included-note">${m(O)}<span>Includes ${e.children.length === 1 ? this.includedLabel(e.children[0]) : `${e.children.length} scenes`}</span></div>` : p}
      ${s.length ? c`<div class="availability-note">${m(w)}<span>${a ? `${s.length} ${s.length === 1 ? "light" : "lights"} unavailable` : "No lights available"}<small>${s.map((n) => this.data.lights.find((l) => l.entity_id === n)?.name || n).join(", ")}</small></span></div>` : p}</div><div class="card-footer"><button class="text-button" aria-label=${`Activate ${this.sceneLabel(e)}`} ?disabled=${!!this.busy || a === 0} @click=${() => {
      this.activate(e);
    }}>${m(Et)}${this.busy === e.id ? "Applying…" : "Activate"}</button><div class="card-actions"><button class="icon-button" aria-label=${`Duplicate ${this.sceneLabel(e)}`} title="Duplicate scene" ?disabled=${!!this.busy} @click=${() => this.openDuplicate(e)}>${m(Ce)}</button><button class="icon-button" aria-label=${`Edit ${this.sceneLabel(e)}`} title="Edit scene" @click=${() => this.openEditor(e)}>${m(St)}</button></div></div></article>`;
  }
  renderSettings() {
    return c`<button class="text-button back-to-scenes" @click=${() => this.navigate("all")}>Back to scenes</button><div class="page-heading"><div><h1>Settings & help</h1><p>A little control over how Smarty Scenes feels and works.</p></div></div><div class="settings"><section class="settings-section"><h2>Scene status</h2><p>A scene is Active when at least one light is available and all available lights use the saved settings. Otherwise it is Off. These small tolerances account for device rounding.</p>${[["Brightness", "Only checked when explicitly saved.", "±3%"], ["White temperature", "Compared in Kelvin, in white temperature mode.", "±150 K"], ["Color", "Hue wraps correctly around the color wheel.", "±5° hue / ±5% saturation"], ["Unavailable devices", "Offline lights are skipped. Available lights still work. Missing settings on an available light keep the scene Off.", "Shown separately"], ["Lights that are off", "Brightness and color are ignored.", "On/off only"]].map(([e, t, i]) => c`<div class="settings-row"><div><strong>${e}</strong><p>${t}</p></div><span>${i}</span></div>`)}</section><section class="settings-section"><h2>Scenes & switches</h2><p>Every saved scene creates a native Home Assistant scene and a status binary sensor. Choose an off action in the editor to create a switch as well. Room scenes can include other room scenes. Activating one applies all the included lights together, using the transition of the scene you activate.</p><p>Saving edits does not change any lights unless Live Edit is enabled. Live Edit previews only the lights you select directly. They keep their last preview when you stop. Use Activate to apply a saved scene. Scene definitions are stored in Home Assistant and included in your Home Assistant backups.</p><button class="outlined" @click=${this.exportScenes}>${m(kt)}Export scene definitions</button><p class="small" style="margin-top:12px">Export is a portable JSON reference. Restore your integration data using a Home Assistant backup.</p></section>${this.demo ? c`<section class="settings-section"><h2>Try the live status</h2><p>This preview uses sample rooms and stores changes only in this browser. Change a simulated light to see Active/Off indicators update.</p><button class="outlined" @click=${() => {
      const e = this.data.lights[0];
      this.data = { ...this.data, lights: this.data.lights.map((t, i) => i === 0 ? { ...t, state: t.state === "on" ? "off" : "on" } : t) }, this.persistDemo(), this.notify(`${e.name} changed in demo`);
    }}>Toggle living room floor lamp</button><button class="text-button" @click=${() => {
      this.data = Ie(), this.persistDemo(), this.notify("Demo reset");
    }}>Reset demo</button></section>` : p}<p class="muted small">Smarty Scenes · v0.1.17 · <a href="https://github.com/mikaeltyrsen/smarty-scene-designer" target="_blank" rel="noopener noreferrer">Source & installation</a></p></div>`;
  }
  renderDuplicateDialog() {
    return c`<dialog class="duplicate-dialog" aria-labelledby="duplicate-title" @cancel=${(e) => {
      e.preventDefault(), this.closeEditor();
    }}><form class="dialog-layout" @submit=${(e) => {
      e.preventDefault(), this.save();
    }}><header class="dialog-header"><div class="scene-symbol">${m(Ce)}</div><div><h2 id="duplicate-title">Duplicate scene</h2><p>Create a copy of “${this.duplicateSource}”.</p></div><button type="button" class="icon-button" aria-label="Close duplicate dialog" ?disabled=${!!this.busy} @click=${this.closeEditor}>${m(G)}</button></header><div class="dialog-content">${this.dialogError ? c`<div class="error" role="alert">${m(w)}${this.dialogError}</div>` : p}<label class="field"><span>New scene name</span><input autofocus required maxlength="80" aria-label="New scene name" aria-describedby="duplicate-help" .value=${this.draft.name} ?disabled=${!!this.busy} @input=${(e) => this.edit({ name: e.target.value })}><small id="duplicate-help">The copy keeps the same settings and room filters. Your lights stay as they are.</small></label></div><footer class="dialog-footer"><button type="button" ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button type="submit" class="primary" ?disabled=${!!this.busy}>${this.busy === "save" ? "Creating…" : "Create scene"}</button></footer></form></dialog>`;
  }
  renderEditor() {
    if (this.draft && this.duplicateSource !== null) return this.renderDuplicateDialog();
    const e = this.draft, t = !!e && this.data.scenes.some((i) => i.id === e.id);
    return c`<dialog aria-labelledby="editor-title" @cancel=${(i) => {
      i.preventDefault(), this.closeEditor();
    }}>${e ? c`<div class="dialog-layout"><header class="dialog-header"><div class="scene-symbol">${m(Y[e.icon] || S)}</div><div><h2 id="editor-title">${t ? "Edit" : "New"} ${e.kind === "master" ? "master" : "room"} scene</h2><p>${e.kind === "master" ? "Bring your favorite room scenes together." : "Choose lights and room scenes to run together."}</p></div><button class="icon-button" aria-label="Close scene editor" ?disabled=${!!this.busy} @click=${this.closeEditor}>${m(G)}</button></header><div class="dialog-content">${this.dialogError ? c`<div class="error" role="alert">${m(w)}${this.dialogError}</div>` : p}<fieldset class="editor-fields" ?disabled=${!!this.busy}><div class="form-grid"><label class="field"><span>Scene name</span><input autofocus maxlength="80" placeholder=${e.kind === "master" ? "e.g. Evening at home" : "e.g. Cozy"} .value=${e.name} @input=${(i) => this.edit({ name: i.target.value })}></label>${e.kind === "room" ? c`<label class="field"><span>Room</span><select .value=${e.area_id || ""} @change=${(i) => this.edit({ area_id: i.target.value, targets: {} })}><option value="" disabled>Choose a room</option>${this.data.areas.map((i) => c`<option value=${i.id} ?selected=${e.area_id === i.id}>${i.name}</option>`)}</select></label>` : c`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds, applied to every selected room.</small></label>`}<div class="field"><span>Icon</span><div class="icon-picker">${Object.entries(Y).map(([i, s]) => c`<button class=${e.icon === i ? "selected" : ""} aria-label=${`Icon ${i.slice(4)}`} aria-pressed=${e.icon === i} @click=${() => this.edit({ icon: i })}>${m(s)}</button>`)}</div></div>${e.kind === "room" ? c`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(e.transition)} @input=${(i) => this.edit({ transition: i.target.valueAsNumber })}><small>Seconds. Supported lights fade to their new settings.</small></label>` : p}</div>${e.kind === "room" ? this.renderRoomEditor(e) : this.renderMasterEditor(e)}<section class="form-section"><h3>Home Assistant switch</h3><p>Choose what switching this scene off should do. Its on/off status always follows the lights.</p><label class="field" style="margin-top:14px"><span>When switched off</span><select .value=${e.off_mode} @change=${(i) => this.edit({ off_mode: i.target.value, off_scene_id: void 0 })}><option value="none" ?selected=${e.off_mode === "none"}>No switch — scene and status sensor only</option><option value="lights_off" ?selected=${e.off_mode === "lights_off"}>Turn off the lights included in this scene</option><option value="scene" ?selected=${e.off_mode === "scene"}>Activate another scene</option></select></label>${e.off_mode === "scene" ? c`<label class="field" style="margin-top:12px"><span>Off scene</span><select .value=${e.off_scene_id || ""} @change=${(i) => this.edit({ off_scene_id: i.target.value })}><option value="">Select a scene</option>${this.data.scenes.filter((i) => i.id !== e.id).map((i) => c`<option value=${i.id} ?selected=${e.off_scene_id === i.id}>${this.sceneLabel(i)}</option>`)}</select></label>` : p}${t && this.data.entity_ids[e.id] ? c`<div class="entity-list">${Object.values(this.data.entity_ids[e.id]).map((i) => c`<code>${i}</code>`)}</div>` : c`<div class="inline-note">${this.demo ? "Demo preview: no Home Assistant entities are created." : "A native scene and status sensor will be created when you save."}</div>`}</section></fieldset>${this.confirmDelete ? c`<div class="error" role="alert" style="margin:20px 0 0;display:block">Delete “${e.name}” and its generated entities? Existing automations using them will need updating.<div class="row" style="margin-top:10px"><button class="danger outlined" ?disabled=${!!this.busy} @click=${() => {
      this.deleteScene();
    }}>Delete permanently</button><button @click=${() => this.confirmDelete = !1}>Keep scene</button></div></div>` : p}</div><footer class="dialog-footer">${t ? c`<button class="danger" ?disabled=${!!this.busy} @click=${() => this.confirmDelete = !0}>Delete</button>` : p}<button ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button class="primary" ?disabled=${!!this.busy} @click=${() => {
      this.save();
    }}>${this.busy === "save" ? "Saving…" : "Save scene"}</button></footer></div>` : p}</dialog>`;
  }
  renderMasterEditor(e) {
    return c`<section class="form-section"><h3>Room scenes</h3><p>Choose one scene per room. Each selection also runs its included scenes.</p>${this.data.areas.map((t) => {
      const i = this.data.scenes.filter((a) => a.kind === "room" && a.area_id === t.id), s = (e.children || []).find((a) => i.some((o) => o.id === a)) || "";
      return c`<label class="room-select"><span>${m(X(t.name))}${t.name}</span><select aria-label=${`Scene for ${t.name}`} .value=${s} @change=${(a) => {
        const o = a.target.value;
        this.edit({ children: [...(e.children || []).filter((n) => !i.some((l) => l.id === n)), ...o ? [o] : []] });
      }}><option value="">${i.length ? "Leave unchanged" : "Create a room scene first"}</option>${i.map((a) => c`<option value=${a.id} ?selected=${s === a.id}>${a.name}</option>`)}</select></label>`;
    })}<div class="inline-note">Master scenes use the latest saved version of each room scene. Editing a room scene automatically updates every master that uses it.</div></section>`;
  }
  includedLabel(e) {
    const t = this.data.scenes.find((s) => s.id === e);
    if (!t) return "Missing scene";
    const i = this.areaName(t.area_id);
    return t.name.startsWith(i + " ") ? t.name : `${i} · ${t.name}`;
  }
  renderIncludedScenes(e) {
    if (!this.demo && !this.data.supports_room_children)
      return c`<div class="inline-note">Restart Home Assistant to finish updating Smarty Scenes and include other room scenes.</div>`;
    const t = e.children || [], i = this.data.areas.map((o) => ({
      area: o,
      options: this.data.scenes.filter((n) => n.kind === "room" && n.area_id === o.id && n.id !== e.id && !t.includes(n.id)).sort((n, l) => n.name.localeCompare(l.name))
    })).filter((o) => o.options.length).sort((o, n) => o.area.name.localeCompare(n.area.name)), s = (o) => {
      const n = o.currentTarget, l = n.value;
      n.value = "", l && this.edit({ children: [...t, l] });
    }, a = t.length ? He(e, this.data) : "";
    return c`<section class="form-section included-scenes" aria-labelledby="included-title">
      <h3 id="included-title">Included scenes</h3>
      <p id="included-help">Run other room scenes with these lights. Each uses its latest saved settings and this scene’s transition.</p>
      <div aria-live="polite">
        ${Q(t, (o) => o, (o) => c`<div class="included-row">
          ${m(O)}<span class="grow">${this.includedLabel(o)}</span>
          <button type="button" class="icon-button" aria-label=${`Remove ${this.includedLabel(o)}`}
            @click=${() => this.edit({ children: t.filter((n) => n !== o) })}>${m(G)}</button>
        </div>`)}
      </div>
      ${i.length ? c`<select aria-label="Add a scene" aria-describedby="included-help" @change=${s}>
        <option value="" disabled selected>Add a scene…</option>
        ${i.map(({ area: o, options: n }) => c`<optgroup label=${o.name}>
          ${n.map((l) => c`<option value=${l.id}>${l.name}</option>`)}
        </optgroup>`)}
      </select>` : c`<p>${t.length ? "All other room scenes are included." : "Save another room scene to include it here."}</p>`}
      ${a && !this.dialogError ? c`<div class="error" role="alert">${m(w)}${a}</div>` : p}
    </section>`;
  }
  renderDeviceFilters(e, t) {
    const i = [...this.data.areas, { id: "", name: "No room" }];
    for (const a of t.areas || []) i.some((o) => o.id === a) || i.push({ id: a, name: `Missing room (${a})` });
    const s = t.areas === null ? "All rooms" : t.areas.length === 1 ? i.find((a) => a.id === t.areas[0]).name : `${t.areas.length} rooms`;
    return c`<details class="device-room-filter" @toggle=${(a) => {
      const o = a.currentTarget;
      o.open && o.querySelector(".device-filter-menu")?.scrollIntoView({ block: "nearest" });
    }}><summary aria-label="Filter devices">${m(te)}<span>${s}</span><span aria-hidden="true">▾</span></summary><div class="device-filter-menu"><label class="field"><span>Show devices</span><select aria-label="Device selection filter" .value=${t.selection} @change=${(a) => this.edit({ device_filter: { ...t, selection: a.target.value } })}>${[["all", "All devices"], ["selected", "Selected"], ["unselected", "Unselected"], ["unavailable", "Unavailable"]].map(([a, o]) => c`<option value=${a} ?selected=${t.selection === a}>${o}</option>`)}</select></label><strong>Rooms</strong><label class="device-room-option"><input type="checkbox" aria-label="Show devices from all rooms" .checked=${t.areas === null} @change=${(a) => this.edit({ device_filter: { ...t, areas: a.target.checked ? null : [] } })}>All rooms</label><div class="device-room-options">${i.map((a) => c`<label class="device-room-option"><input type="checkbox" aria-label=${`Show devices from ${a.name}`} .checked=${t.areas === null || t.areas.includes(a.id)} @change=${(o) => {
      const n = t.areas === null ? i.map((l) => l.id) : t.areas;
      this.edit({ device_filter: { ...t, areas: o.target.checked ? [.../* @__PURE__ */ new Set([...n, a.id])] : n.filter((l) => l !== a.id) } });
    }}>${a.name}</label>`)}</div><button class="text-button" @click=${(a) => {
      a.currentTarget.closest("details").open = !1;
    }}>Done</button></div></details>`;
  }
  renderRoomEditor(e) {
    const t = Rt(e), i = Pt(this.data, e, t, this.deviceQuery), s = /* @__PURE__ */ new Map();
    for (const a of e.children || []) {
      const o = this.data.scenes.find((n) => n.id === a);
      if (o) for (const n of Object.keys(D(o, this.data))) s.set(n, a);
    }
    return c`${this.renderIncludedScenes(e)}
      <section class="form-section"><div class="live-edit ${this.liveEdit ? "enabled" : ""}"><label><input type="checkbox" .checked=${this.liveEdit} @change=${(a) => this.toggleLiveEdit(a.target.checked)}>Live Edit</label><p>${this.demo ? "Preview changes on simulated lights." : "Apply changes to selected lights as you edit."} ${e.children?.length ? "Included scenes run only on activation. " : ""}Lights keep their last preview when you turn this off or close the editor.</p></div><div class="row spread"><div><h3>Lights</h3><p class="muted small" style="margin-top:6px">${Object.keys(e.targets || {}).length} selected${s.size ? ` directly · ${s.size} via included scenes` : " · Unselected lights stay unchanged."}</p></div><button class="text-button small" @click=${() => {
      const a = { ...e.targets };
      for (const o of Object.keys(a)) {
        const n = this.data.lights.find((l) => l.entity_id === o);
        n && !["unavailable", "unknown"].includes(n.state) && (a[o] = this.capture(n));
      }
      this.edit({ targets: a });
    }}>Use current states</button></div><div class="device-filters">${this.renderDeviceFilters(e, t)}<label class="search">${m(Le)}<input type="search" aria-label="Search devices" placeholder="Search devices" .value=${this.deviceQuery} @input=${(a) => this.deviceQuery = a.target.value}></label></div><div class="device-filter-summary"><span role="status">${i.length} shown · ${Object.keys(e.targets || {}).length} selected</span><span>Filters saved with scene</span></div><div class="light-list">${Q(i, (a) => a.light.entity_id, ({ light: a, missing: o }) => o ? c`<div class="light-row"><span class="grow">${a.entity_id}<small>Missing light — remove or restore this device.</small></span><button aria-label=${`Remove ${a.entity_id}`} @click=${() => {
      const n = { ...e.targets };
      delete n[a.entity_id], this.edit({ targets: n });
    }}>Remove</button></div>` : this.renderLight(a, e.targets?.[a.entity_id], s.get(a.entity_id)))}</div>${i.length ? p : c`<div class="inline-note">No devices found. Try another search or filter. Selected lights stay in this scene.<button class="text-button small" @click=${() => {
      this.deviceQuery = "", this.edit({ device_filter: { areas: null, selection: "all" } });
    }}>Show all devices</button></div>`}</section>`;
  }
  renderLight(e, t, i) {
    if (i && !t) return c`<div class="light-editor"><div class="light-row">
      ${m(O)}<span class="grow">${e.name}<small>Included via ${this.includedLabel(i)}</small></span>
    </div></div>`;
    const s = e.attributes.supported_color_modes || [], a = s.some((d) => !["onoff", "unknown"].includes(d)), o = s.some((d) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), n = t?.color_temp_kelvin ? "temperature" : t?.hs_color ? "color" : "unchanged", l = ["unavailable", "unknown"].includes(e.state);
    return c`<div class="light-editor ${t ? "selected" : ""}"><div class="light-row"><label><input type="checkbox" aria-label=${`Include ${e.name}`} .checked=${!!t} ?disabled=${l && !t} @change=${(d) => this.toggleLight(e, d.target.checked)}>${m(Re)}<span>${e.name}<small>${l ? "Unavailable" : e.entity_id}</small></span></label>${t ? c`<div class="power-choice"><button class=${t.state === "on" ? "selected" : ""} aria-label=${`Set ${e.name} on`} aria-pressed=${t.state === "on"} @click=${() => this.updateTarget(e.entity_id, { state: "on" })}>On</button><button class=${t.state === "off" ? "selected" : ""} aria-label=${`Set ${e.name} off`} aria-pressed=${t.state === "off"} @click=${() => this.updateTarget(e.entity_id, { state: "off" })}>Off</button></div>` : p}</div>${t?.state === "on" ? c`<div class="light-controls">${a ? c`<div><label class="row" style="display:flex"><input type="checkbox" aria-label=${`Set brightness for ${e.name}`} .checked=${t.brightness !== void 0} @change=${(d) => {
      const u = { ...t };
      d.target.checked ? u.brightness = e.attributes.brightness || 128 : delete u.brightness, this.edit({ targets: { ...this.draft.targets, [e.entity_id]: u } });
    }}>Brightness <span class="value">${t.brightness !== void 0 ? `${Math.round(t.brightness / 255 * 100)}%` : "Unchanged"}</span></label>${t.brightness !== void 0 ? c`<input type="range" aria-label=${`${e.name} brightness`} min="1" max="255" .value=${String(t.brightness)} @input=${(d) => this.updateTarget(e.entity_id, { brightness: Number(d.target.value) })}>` : p}</div>` : c`<p class="muted small">This light supports on/off only.</p>`}${s.includes("color_temp") || o ? c`<div><select class="color-mode" aria-label=${`${e.name} color mode`} .value=${n} @change=${(d) => this.setColorMode(e, d.target.value)}><option value="unchanged" ?selected=${n === "unchanged"}>Keep current color</option>${s.includes("color_temp") ? c`<option value="temperature" ?selected=${n === "temperature"}>White temperature</option>` : p}${o ? c`<option value="color" ?selected=${n === "color"}>Color</option>` : p}</select>${n === "temperature" ? c`<label>Warm to cool <span class="value">${t.color_temp_kelvin} K</span></label><input type="range" aria-label=${`${e.name} temperature`} min=${e.attributes.min_color_temp_kelvin || 2e3} max=${e.attributes.max_color_temp_kelvin || 6500} step="50" .value=${String(t.color_temp_kelvin)} @input=${(d) => this.updateTarget(e.entity_id, { color_temp_kelvin: Number(d.target.value) })}>` : n === "color" ? c`<input type="color" aria-label=${`${e.name} color`} .value=${Me(t.hs_color)} @input=${(d) => this.updateTarget(e.entity_id, { hs_color: Ut(d.target.value) })}>` : p}</div>` : p}</div>` : p}</div>`;
  }
};
B.styles = zt, B.properties = { hass: { attribute: !1 }, demo: { type: Boolean, reflect: !0 }, data: { state: !0 }, view: { state: !0 }, query: { state: !0 }, filter: { state: !0 }, draft: { state: !0 }, duplicateSource: { state: !0 }, error: { state: !0 }, dialogError: { state: !0 }, busy: { state: !0 }, loading: { state: !0 }, toast: { state: !0 }, deviceQuery: { state: !0 }, confirmDelete: { state: !0 }, liveEdit: { state: !0 } };
let ie = B;
customElements.get("smarty-scene-designer") || customElements.define("smarty-scene-designer", ie);
export {
  ie as SmartySceneDesigner
};

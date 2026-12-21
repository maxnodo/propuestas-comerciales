/* Mini-shim del harness de prototipado (.dc.html) — solo para previsualizar el diseño. */
(function () {
  'use strict';

  window.DCLogic = class DCLogic {
    constructor(props) { this.props = props || {}; }
    setState(patch) {
      const p = typeof patch === 'function' ? patch(this.state) : patch;
      Object.assign(this.state, p);
      window.__dcRender && window.__dcRender();
    }
  };

  function evalExpr(expr, scope) {
    try {
      const keys = []; for (const k in scope) keys.push(k);
      const fn = new Function(...keys, 'return (' + expr + ');');
      return fn(...keys.map(k => scope[k]));
    } catch (e) { return undefined; }
  }

  function interpText(str, scope) {
    return str.replace(/\{\{\s*([\s\S]+?)\s*\}\}/g, (_, ex) => {
      const v = evalExpr(ex, scope);
      return v == null ? '' : String(v);
    });
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';

  // Keep the weather panel and its controls alive while the cart or chat redraws.
  const persistentNodes = new WeakMap();
  function renderNode(node, scope, out, inSvg) {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = document.createTextNode(interpText(node.textContent, scope));
      out.appendChild(t);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.tagName.toLowerCase();

    if (node.hasAttribute('data-persist')) {
      if (!persistentNodes.has(node)) persistentNodes.set(node, node.cloneNode(true));
      out.appendChild(persistentNodes.get(node));
      return;
    }
    if (tag === 'helmet') {
      // ya movido al head en el arranque
      return;
    }
    if (tag === 'sc-if') {
      const raw = node.getAttribute('value') || '';
      const m = raw.match(/\{\{\s*([\s\S]+?)\s*\}\}/);
      const val = m ? evalExpr(m[1], scope) : false;
      if (val) Array.from(node.childNodes).forEach(c => renderNode(c, scope, out, inSvg));
      return;
    }
    if (tag === 'sc-for') {
      const raw = node.getAttribute('list') || '';
      const as = node.getAttribute('as') || 'item';
      const m = raw.match(/\{\{\s*([\s\S]+?)\s*\}\}/);
      const list = (m ? evalExpr(m[1], scope) : []) || [];
      list.forEach(item => {
        const child = Object.create(scope);
        child[as] = item;
        Array.from(node.childNodes).forEach(c => renderNode(c, child, out, inSvg));
      });
      return;
    }

    const svgNow = inSvg || tag === 'svg';
    const el = svgNow ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name, value = attr.value;
      if (name === 'onclick') {
        const m = value.match(/\{\{\s*([\s\S]+?)\s*\}\}/);
        if (m) {
          const fn = evalExpr(m[1], scope);
          if (typeof fn === 'function') el.addEventListener('click', fn);
        }
        continue;
      }
      if (name === 'style-hover') {
        const hoverCss = value;
        el.addEventListener('mouseenter', () => { el.dataset.prevStyle = el.getAttribute('style') || ''; el.setAttribute('style', el.dataset.prevStyle + ';' + hoverCss); });
        el.addEventListener('mouseleave', () => { el.setAttribute('style', el.dataset.prevStyle || ''); });
        continue;
      }
      // Resolve product photos only after the catalog item is in scope.
      // Avoid a request for the literal template variable while parsing HTML.
      if (tag === 'img' && name === 'data-photo') {
        el.src = interpText(value, scope);
        continue;
      }
      if (name.startsWith('hint-')) continue;
      el.setAttribute(name === 'data-cx' ? 'cx' : name, interpText(value, scope));
    }
    Array.from(node.childNodes).forEach(c => renderNode(c, scope, el, svgNow));
    out.appendChild(el);
  }

  function boot() {
    const root = document.querySelector('x-dc');
    if (!root) return;
    // mover helmet al head
    const helmet = root.querySelector('helmet');
    if (helmet) { Array.from(helmet.childNodes).forEach(n => document.head.appendChild(n)); helmet.remove(); }

    const scriptEl = document.querySelector('script[type="text/x-dc"]');
    const code = scriptEl ? scriptEl.textContent : 'class Component extends DCLogic {}';
    const Component = new Function('DCLogic', code + '\nreturn Component;')(window.DCLogic);

    const propsSpec = scriptEl ? JSON.parse(scriptEl.dataset.props || '{}') : {};
    const props = {};
    Object.keys(propsSpec).forEach(k => { props[k] = propsSpec[k].default; });

    const inst = new Component(props);
    inst.props = props;

    const template = root.cloneNode(true);
    const mount = document.createElement('div');
    root.replaceWith(mount);

    window.__dcRender = function () {
      const vals = inst.renderVals ? inst.renderVals() : {};
      const frag = document.createDocumentFragment();
      Array.from(template.childNodes).forEach(c => renderNode(c, vals, frag));
      mount.textContent = '';
      mount.appendChild(frag);
    };
    window.__dcRender();
    inst.componentDidMount && inst.componentDidMount();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

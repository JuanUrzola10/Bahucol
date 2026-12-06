/* Lista de interés (carrito) y favoritos, guardados en el navegador del cliente. */
(function () {
  'use strict';

  function storeList(key) {
    let items = [];
    const listeners = [];
    const read = () => {
      try { const v = JSON.parse(localStorage.getItem(key) || '[]'); items = Array.isArray(v) ? v : []; } catch (e) { items = []; }
    };
    const write = () => {
      try { localStorage.setItem(key, JSON.stringify(items)); } catch (e) { /* sin almacenamiento */ }
      listeners.forEach((fn) => fn());
    };
    read();
    window.addEventListener('storage', (e) => { if (e.key === key) { read(); listeners.forEach((fn) => fn()); } });
    return { get: () => items, set: (v) => { items = v; write(); }, save: write, on: (fn) => listeners.push(fn) };
  }

  /* ---------- Lista de interés ---------- */
  const L = storeList('bahucol_lista_v1');
  const clamp = (n) => Math.max(1, Math.min(99, Math.floor(Number(n) || 1)));
  const keyOf = (ref, v) => ref + '|' + Object.keys(v || {}).sort().map((k) => k + '=' + v[k]).join('&');

  const Cart = {
    onChange: L.on,
    add(ref, variante, cantidad) {
      const items = L.get().filter((i) => i && i.ref);
      const key = keyOf(ref, variante);
      const f = items.find((i) => i.key === key);
      if (f) f.cantidad = clamp(f.cantidad + (cantidad || 1));
      else items.push({ key, ref, variante: variante || {}, cantidad: clamp(cantidad || 1) });
      L.set(items);
    },
    setQty(key, n) { const f = L.get().find((i) => i.key === key); if (f) { f.cantidad = clamp(n); L.save(); } },
    remove(key) { L.set(L.get().filter((i) => i.key !== key)); },
    clear() { L.set([]); },
    lines() {
      return L.get().filter((i) => i && i.ref).map((item) => {
        const p = Store.producto(item.ref);
        const valido = !!(p && p.disponibilidad !== 'agotado');
        const precio = p ? p.precio : 0;
        return { item, producto: p, valido, precio, subtotal: valido ? precio * item.cantidad : 0 };
      });
    },
    count() { return L.get().reduce((s, i) => s + (i.cantidad || 0), 0); },
    total() { return Cart.lines().reduce((s, l) => s + l.subtotal, 0); },
  };

  /* ---------- Favoritos ---------- */
  const F = storeList('bahucol_favoritos_v1');
  const Favs = {
    onChange: F.on,
    has(ref) { return F.get().includes(ref); },
    toggle(ref) {
      const list = F.get().slice();
      const i = list.indexOf(ref);
      if (i >= 0) list.splice(i, 1); else list.push(ref);
      F.set(list);
      return i < 0;
    },
    products() { return F.get().map(Store.producto).filter(Boolean); },
    count() { return Favs.products().length; },
  };

  window.Cart = Cart;
  window.Favs = Favs;
})();

window.Niva = window.Niva || {};
(() => {
  const { find } = window.Niva.Data;
  let cart = window.Niva.Storage.load().filter((line) => find(line.id));
  const listeners = new Set();
  const items = () => cart.map((line) => ({ ...line, product: find(line.id) }));
  const count = () => cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = () => items().reduce((sum, line) => sum + line.product.price * line.qty, 0);
  function notify() { window.Niva.Storage.save(cart); listeners.forEach((listener) => listener(items())); }
  window.Niva.Cart = {
    items, count, subtotal,
    add(id, size = null) {
      if (!find(id)) return;
      const key = `${id}:${size || "ONE-SIZE"}`;
      const line = cart.find((row) => row.key === key);
      if (line) line.qty += 1; else cart.push({ id, size, key, qty: 1 });
      notify();
    },
    change(key, amount) {
      const line = cart.find((row) => row.key === key);
      if (!line) return;
      line.qty += amount;
      if (line.qty < 1) cart = cart.filter((row) => row.key !== key);
      notify();
    },
    remove(key) { cart = cart.filter((row) => row.key !== key); notify(); },
    clear() { cart = []; notify(); },
    subscribe(listener) { listeners.add(listener); listener(items()); return () => listeners.delete(listener); }
  };
})();

window.Niva = window.Niva || {};
const CART_KEY = "niva-store-cart-v1";
window.Niva.Storage = {
  load() {
    try {
      const value = JSON.parse(window.localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(value) ? value.filter((line) => line && typeof line.id === "string" && typeof line.key === "string" && Number.isInteger(line.qty) && line.qty > 0) : [];
    } catch { return []; }
  },
  save(value) {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(value)); } catch { /* The cart still works for this visit. */ }
  }
};

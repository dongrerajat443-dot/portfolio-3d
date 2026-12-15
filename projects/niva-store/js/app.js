window.Niva = window.Niva || {};
(() => {
  const store = document.querySelector("#store-view"), checkout = document.querySelector("#checkout-view");
  function showStore() { checkout.classList.add("hidden"); store.classList.remove("hidden"); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function showCheckout() { store.classList.add("hidden"); checkout.classList.remove("hidden"); window.Niva.Checkout.render(checkout); window.scrollTo({ top: 0, behavior: "smooth" }); }
  window.Niva.Navbar.init({ search: window.Niva.Grid.setSearch, category: window.Niva.Grid.setCategory });
  window.Niva.Grid.render();
  document.addEventListener("niva:checkout", showCheckout);
  document.querySelector("#product-grid").addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-card-add]");
    const detailsButton = event.target.closest("[data-open-product]");
    if (addButton) {
      const product = window.Niva.Data.find(addButton.dataset.cardAdd);
      if (product.sizes?.length) window.Niva.ProductModal.show(product.id);
      else { window.Niva.Cart.add(product.id); window.Niva.Drawer.open(); }
    } else if (detailsButton) window.Niva.ProductModal.show(detailsButton.dataset.openProduct);
  });
  checkout.addEventListener("click", (event) => { if (event.target.closest("[data-back]")) showStore(); });
  document.querySelectorAll('a[href="#home"], a[href="#shop"]').forEach((link) => link.addEventListener("click", () => {
    if (!checkout.classList.contains("hidden")) showStore();
  }));
})();

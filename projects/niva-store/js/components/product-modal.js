window.Niva = window.Niva || {};
(() => {
  const dialog = document.querySelector("#product-dialog");
  let selectedSize = null;
  function show(id) {
    const item = window.Niva.Data.find(id);
    if (!item) return;
    selectedSize = item.sizes?.includes("M") ? "M" : item.sizes?.[0] || null;
    const videoMime = item.video?.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    const media = item.video
      ? `<video class="product-video" controls playsinline preload="metadata" poster="${item.image}"><source src="${item.video}" type="${videoMime}">Your browser does not support this video.</video>`
      : `<img src="${item.image}" alt="${item.name}">`;
    const sizes = item.sizes ? `<p class="size-label">Choose a size</p><div class="sizes">${item.sizes.map((size) => `<button class="${size === selectedSize ? "selected" : ""}" data-size="${size}" aria-pressed="${size === selectedSize}">${size}</button>`).join("")}</div>` : `<p class="size-label">One size, made to go everywhere.</p><div class="sizes"><button class="selected" disabled>ONE SIZE</button></div>`;
    dialog.innerHTML = `<button class="dialog-close" aria-label="Close">×</button><div class="product-detail">${media}<div class="product-detail-copy"><p class="eyebrow">${item.category} · ${item.badge}</p><h2>${item.name}</h2><p class="rating"><span>★★★★★</span> &nbsp; ${item.rating} · ${item.reviews} happy reviews</p><p class="detail-price">${window.Niva.Currency.money(item.price)}</p><p class="detail-description">${item.description}</p>${sizes}<button class="button dark" data-add="${item.id}">Add to bag <span>↗</span></button></div></div>`;
    dialog.showModal();
  }
  dialog.addEventListener("close", () => dialog.querySelector("video")?.pause());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
    const size = event.target.closest("[data-size]");
    if (size) {
      selectedSize = size.dataset.size;
      dialog.querySelectorAll("[data-size]").forEach((button) => {
        const active = button === size;
        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      window.Niva.Cart.add(addButton.dataset.add, selectedSize);
      dialog.close();
      document.querySelector("#open-cart").click();
    }
  });
  window.Niva.ProductModal = { show };
})();

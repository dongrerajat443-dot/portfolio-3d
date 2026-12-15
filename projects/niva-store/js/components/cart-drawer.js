window.Niva = window.Niva || {};
(() => {
  const panel = document.querySelector("#cart-panel"), backdrop = document.querySelector("#backdrop");
  let previouslyFocused = null;
  function open() {
    previouslyFocused = document.activeElement;
    panel.inert = false;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    backdrop.classList.remove("hidden");
    requestAnimationFrame(() => backdrop.classList.add("visible"));
    document.body.classList.add("no-scroll");
    document.querySelector("#close-cart").focus();
  }
  function close() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    backdrop.classList.remove("visible");
    document.body.classList.remove("no-scroll");
    window.setTimeout(() => { if (!panel.classList.contains("open")) backdrop.classList.add("hidden"); }, 230);
    if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
  }
  function render(lines) {
    const cart = window.Niva.Cart, money = window.Niva.Currency.money;
    document.querySelector("#cart-count").textContent = cart.count();
    document.querySelector("#bag-count").textContent = cart.count() ? `(${cart.count()})` : "";
    const list = document.querySelector("#cart-items"), foot = document.querySelector("#cart-foot");
    if (!lines.length) {
      list.innerHTML = `<div class="cart-empty"><b>✳</b><h3>Your bag has room to grow.</h3><p>Find a little something for your everyday.</p><button class="button outline" data-action="keep-shopping">See the good things</button></div>`;
      foot.innerHTML = "";
      return;
    }
    list.innerHTML = lines.map(({ key, qty, size, product }) => `<article class="cart-line"><img src="${product.image}" alt="${product.name}"><div class="cart-line-main"><h3>${product.name}</h3><small>${size ? `Size ${size}` : "One size"}</small><div class="quantity"><button data-change="-1" data-key="${key}" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-change="1" data-key="${key}" aria-label="Increase quantity">+</button></div></div><div class="line-end"><span class="line-price">${money(product.price * qty)}</span><button class="remove" data-remove="${key}">Remove</button></div></article>`).join("");
    const amount = cart.subtotal(), remaining = Math.max(0, 2500 - amount), progress = Math.min(100, amount / 2500 * 100);
    foot.innerHTML = `<div class="shipping-note">${remaining ? `You're ${money(remaining)} away from free shipping.` : "Shipping is on us. Lovely."}<div class="progress"><span style="width:${progress}%"></span></div></div><div class="subtotal"><span>Subtotal</span><span>${money(amount)}</span></div><p class="shipping-caption">Shipping and taxes, if applicable, are shown at checkout.</p><button class="button dark" data-action="checkout">Continue to checkout ↗</button>`;
  }
  document.querySelector("#open-cart").addEventListener("click", open);
  document.querySelector("#close-cart").addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("open")) close();
    if (event.key === "Tab" && panel.classList.contains("open")) {
      const focusable = [...panel.querySelectorAll("button:not(:disabled), a[href]")], first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  document.querySelector("#cart-items").addEventListener("click", (event) => {
    const cart = window.Niva.Cart, quantity = event.target.closest("[data-change]"), remove = event.target.closest("[data-remove]");
    if (quantity) cart.change(quantity.dataset.key, Number(quantity.dataset.change));
    if (remove) cart.remove(remove.dataset.remove);
    if (event.target.closest('[data-action="keep-shopping"]')) close();
  });
  document.querySelector("#cart-foot").addEventListener("click", (event) => {
    if (event.target.closest('[data-action="checkout"]')) { close(); document.dispatchEvent(new Event("niva:checkout")); }
  });
  window.Niva.Cart.subscribe(render);
  window.Niva.Drawer = { open, close };
})();

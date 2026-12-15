window.Niva = window.Niva || {};
(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  function render(root) {
    const cart = window.Niva.Cart, lines = cart.items(), money = window.Niva.Currency.money;
    if (!lines.length) {
      root.innerHTML = `<div class="checkout-shell"><div class="order-success"><h1>Your bag is waiting for you.</h1><p>Pick out something lovely and it will be right here.</p><a class="button dark" href="#shop" data-back>Explore the collection ↗</a></div></div>`;
      return;
    }
    const total = cart.subtotal(), free = total >= 2500;
    const summary = lines.map(({ product, size, qty }) => `<div class="summary-line"><img src="${product.image}" alt="${escapeHtml(product.name)}"><div><p>${escapeHtml(product.name)}</p><small>${size ? `Size ${escapeHtml(size)} · ` : ""}Qty ${qty}</small></div><span class="summary-price">${money(product.price * qty)}</span></div>`).join("");
    root.innerHTML = `<div class="checkout-shell"><a class="back-link" href="#shop" data-back>← &nbsp;Back to shopping</a><h1 class="checkout-title">A few little details.</h1><div class="checkout-layout"><form class="checkout-form" id="order-form"><h2>Where should we send the good things?</h2><div class="fields"><div class="field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" pattern="[0-9+() -]{8,16}" autocomplete="tel" required></div><div class="field full"><label for="address">Address</label><input id="address" name="address" autocomplete="street-address" required></div><div class="field"><label for="city">City</label><input id="city" name="city" required></div><div class="field"><label for="state">State</label><input id="state" name="state" required></div><div class="field"><label for="pin">PIN code</label><input id="pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" required></div></div><fieldset class="delivery"><legend>Delivery</legend><label><span><input type="radio" name="delivery" value="standard" checked> Standard · 3–6 days</span><b>${free ? "Free" : money(99)}</b></label><label><span><input type="radio" name="delivery" value="express"> Express · 1–3 days</span><b>${money(199)}</b></label></fieldset><div class="demo-note"><strong>Demo checkout</strong><p>This sample order does not take payment or contact a store.</p></div><button class="button dark place-order">Place demo order ↗</button></form><aside class="summary-card"><h2>Your lovely things</h2><div class="summary-list">${summary}</div><div class="summary-row"><span>Subtotal</span><span>${money(total)}</span></div><div class="summary-row" id="delivery-cost"><span>Delivery</span><span>${free ? "Free" : money(99)}</span></div><div class="summary-row total"><span>Total</span><span id="total-cost">${money(total + (free ? 0 : 99))}</span></div><p class="fine-print">No payment will be taken on this demo site.</p></aside></div></div>`;
    root.querySelectorAll('[name="delivery"]').forEach((radio) => radio.addEventListener("change", () => {
      const fee = root.querySelector('[name="delivery"]:checked').value === "express" ? 199 : free ? 0 : 99;
      root.querySelector("#delivery-cost").lastElementChild.textContent = fee ? money(fee) : "Free";
      root.querySelector("#total-cost").textContent = money(total + fee);
    }));
    root.querySelector("#order-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const firstName = new FormData(event.currentTarget).get("name").trim().split(/\s+/)[0];
      const order = `NV-${Date.now().toString().slice(-7)}`;
      const amount = root.querySelector("#total-cost").textContent;
      cart.clear();
      root.innerHTML = `<div class="checkout-shell"><div class="order-success"><div class="success-icon">✓</div><p class="eyebrow">A little something is on its way</p><h1>Thank you, ${escapeHtml(firstName)}.</h1><p>This is a sample confirmation. No real order was placed and no payment was taken.</p><div class="order-number">Order number &nbsp;<strong>${order}</strong><br>Total &nbsp;${amount}</div><a class="button dark" href="#shop" data-back>Back to the good things ↗</a></div></div>`;
    });
  }
  window.Niva.Checkout = { render };
})();

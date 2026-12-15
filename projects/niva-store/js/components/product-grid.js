window.Niva = window.Niva || {};
(() => {
  const grid = document.querySelector("#product-grid");
  let category = "All", query = "", sort = "featured";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  function render() {
    let list = window.Niva.Data.products.filter((item) => (category === "All" || item.category === category) && (`${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase())));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    grid.innerHTML = list.map((item) => `<article class="product-card">
      <div class="product-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"><span class="badge">${escapeHtml(item.badge)}</span></div>
      <div class="product-info"><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.category)} · ${item.rating} ★ (${item.reviews})</p></div><div class="price">${window.Niva.Currency.money(item.price)}${item.oldPrice ? `<span class="old-price">${window.Niva.Currency.money(item.oldPrice)}</span>` : ""}</div></div>
      <div class="card-actions"><button class="card-quick" data-open-product="${escapeHtml(item.id)}">Quick view</button><button class="card-add" data-card-add="${escapeHtml(item.id)}">Add to bag</button></div>
    </article>`).join("");
    document.querySelector("#result-count").textContent = `${list.length} ${list.length === 1 ? "lovely thing" : "lovely things"}`;
    grid.classList.toggle("hidden", list.length === 0);
    document.querySelector("#empty-state").classList.toggle("hidden", list.length > 0);
  }
  function setCategory(value) {
    category = value;
    document.querySelectorAll(".filter").forEach((button) => button.classList.toggle("active", button.dataset.category === value));
    render();
  }
  function setSearch(value) { query = value; render(); }
  document.querySelector(".filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) setCategory(button.dataset.category);
  });
  document.querySelector("#sort").addEventListener("change", (event) => { sort = event.target.value; render(); });
  document.querySelector("#reset-filters").addEventListener("click", () => {
    document.querySelector("#search").value = "";
    setSearch("");
    setCategory("All");
  });
  window.Niva.Grid = { render, setCategory, setSearch };
})();

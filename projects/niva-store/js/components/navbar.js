window.Niva = window.Niva || {};
window.Niva.Navbar = {
  init({ search, category }) {
    const menuButton = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#main-nav");
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", (event) => {
      const link = event.target.closest("[data-nav-category]");
      if (!link) return;
      category(link.dataset.navCategory);
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
    document.querySelector("#search").addEventListener("input", (event) => search(event.target.value));
    document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
      event.preventDefault();
      document.querySelector("#newsletter-message").textContent = "Lovely. You're on the list!";
      event.currentTarget.reset();
    });
  }
};


// ===== BURGER MENU =====

(function () {

  // Get menu elements
  const menuBtn = document.getElementById("menuBtn");
  const sideMenu = document.getElementById("sideMenu");
  const menuOverlay = document.getElementById("menuOverlay");

  // Check if menu elements exist
  if (!menuBtn || !sideMenu || !menuOverlay) return;

  // Prevent duplicate initialization
  if (window.menuInitialized) return;
  window.menuInitialized = true;

  // Open menu
  function openMenu() {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
    menuBtn.setAttribute("aria-expanded", "true");
  }

  // Close menu
  function closeMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  // Burger button click
  menuBtn.addEventListener("click", function () {
    if (sideMenu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when overlay is clicked
  menuOverlay.addEventListener("click", closeMenu);

  // Close after selecting a navigation link
  sideMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Close using Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

})();

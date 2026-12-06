
// ===== BURGER MENU =====

(function () {

  // Prevent duplicate initialization
  if (window.menuInitialized) return;
  window.menuInitialized = true;

  const menuBtn = document.getElementById("menuBtn");
  const sideMenu = document.getElementById("sideMenu");
  const menuOverlay = document.getElementById("menuOverlay");

  if (!menuBtn || !sideMenu || !menuOverlay) return;

  function openMenu() {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
    menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", openMenu);
  menuOverlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

})();

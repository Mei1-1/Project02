/* =========================================================
   1. Dark Mode Toggle (all pages)
   ========================================================= */
const themeBtn = document.querySelector("#themeBtn");

// Toggle light and dark Bootstrap 6 theme
function toggleTheme() {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(goDark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", toggleTheme);
}

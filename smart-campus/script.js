/* Theme toggle: switches data-theme on <html>, saves the choice */
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const label = document.getElementById("themeLabel");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  toggle.setAttribute("aria-pressed", dark);
  label.textContent = dark ? "Light mode" : "Dark mode";
}

applyTheme(root.getAttribute("data-theme"));

toggle.addEventListener("click", function () {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

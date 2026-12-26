const portfolio = document.querySelector(".portfolio");
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-toggle-label");

const applyTheme = (theme) => {
  portfolio.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "light" ? "dark" : "light"} mode`);
  themeLabel.textContent = `${theme === "light" ? "Dark" : "Light"} mode`;
};

const savedTheme = window.localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = portfolio.dataset.theme === "light" ? "dark" : "light";
  window.localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

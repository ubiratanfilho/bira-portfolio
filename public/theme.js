// Apply the preference before the stylesheet paints the page.
(() => {
  const key = "portfolio-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // Storage may be disabled by the browser's privacy settings.
  }
  const buttons = () => document.querySelectorAll(".theme-picker button");
  function applyTheme() {
    const theme = preference || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    chromeColor.content = theme === "dark" ? "#101923" : "#fbfdff";
    for (const button of buttons()) {
      button.setAttribute("aria-pressed", String(button.value === theme));
    }
  }

  applyTheme();
  system.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    for (const button of buttons()) {
      button.addEventListener("click", () => {
        preference = button.value;
        applyTheme();
        try {
          localStorage.setItem(key, preference);
        } catch {
          // The selection still applies to this page when storage is disabled.
        }
      });
    }
    applyTheme();
    document.querySelector(".theme-picker").hidden = false;
  });
})();

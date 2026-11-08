// Apply the preference before the stylesheet paints the page.
(() => {
  const key = "portfolio-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let toggle;
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // Storage may be disabled by the browser's privacy settings.
  }

  function applyTheme() {
    const theme = preference || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    chromeColor.content = theme === "dark" ? "#101923" : "#fbfdff";
    if (toggle) {
      toggle.value = theme === "dark" ? "light" : "dark";
      toggle.title = `Switch to ${toggle.value} mode`;
      toggle.setAttribute("aria-label", toggle.title);
    }
  }

  applyTheme();
  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;
    system.addEventListener("change", applyTheme);
    toggle.addEventListener("click", () => {
      preference = toggle.value;
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The selection still applies to this page when storage is disabled.
      }
    });
  });
})();

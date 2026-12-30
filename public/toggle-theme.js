// Apply the system theme before first paint unless a recent choice overrides it.
(() => {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const day = 24 * 60 * 60 * 1000;
  let preference;
  let expires = 0;
  try {
    preference = localStorage.getItem("theme");
    expires = Number(localStorage.getItem("themeSetTimestamp")) + day;
  } catch {
    // Private windows can block storage. The switch still works in memory.
  }
  const current = () =>
    Date.now() < expires && (preference === "dark" || preference === "light")
      ? preference
      : system.matches
        ? "dark"
        : "light";

  function render(doc = document) {
    const theme = current();
    const es = doc.documentElement.lang === "es";
    const label =
      theme === "dark"
        ? es
          ? "Usar modo claro"
          : "Use light mode"
        : es
          ? "Usar modo oscuro"
          : "Use dark mode";
    doc.documentElement.dataset.theme = theme;
    doc.documentElement.style.colorScheme = theme;
    doc.querySelector("#theme-btn")?.setAttribute("aria-label", label);
    doc
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", theme === "dark" ? "#161713" : "#faf9f5");
  }

  render();
  document.addEventListener("DOMContentLoaded", () => render(), { once: true });
  document.addEventListener("astro:before-swap", (event) => render(event.newDocument));
  document.addEventListener("astro:after-swap", () => render());
  system.addEventListener("change", () => render());
  document.addEventListener("click", (event) => {
    if (!event.target.closest?.("#theme-btn")) return;
    preference = current() === "dark" ? "light" : "dark";
    const now = Date.now();
    expires = now + day;
    try {
      localStorage.setItem("theme", preference);
      localStorage.setItem("themeSetTimestamp", String(now));
    } catch {
      // In-memory choice above also applies on Astro navigations.
    }
    if (document.startViewTransition && !reduced.matches) {
      document.startViewTransition(() => render());
    } else {
      render();
    }
  });
})();

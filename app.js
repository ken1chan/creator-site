(function highlightActiveTab() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const links = document.querySelectorAll("[data-tab]");

  links.forEach((a) => {
    const href = (a.getAttribute("href") || "").replace(/\/$/, "");
    const isHome = href === "" || href === "/" || href === "/index.html";

    const match =
      (isHome && path === "/") ||
      (!isHome && href && (path === href || path.startsWith(href + "/")));

    if (match) a.setAttribute("aria-current", "page");
  });
})();

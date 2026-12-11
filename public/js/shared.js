document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("js-enabled");

  const loadContent = async () => {
    const response = await fetch("content/en/shared.json");

    if (!response.ok) {
      throw new Error(`Could not load shared.json (${response.status})`);
    }

    const content = await response.json();

    document.querySelector("#company-name").textContent = content.companyName;
    document.querySelector("#footer-text").textContent = content.footer;


    const navLinks = document.querySelector("#primary-navigation");
    navLinks.replaceChildren();

    content.navigation.forEach((item) => {
      const listItem = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.href;  
      link.textContent = item.label;
      listItem.appendChild(link);
      navLinks.appendChild(listItem);
    });

  };

  loadContent().catch((error) => {
    console.error(error);
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#primary-navigation");

  if (navToggle instanceof HTMLButtonElement && navLinks instanceof HTMLElement) {
    const setMenuOpen = (isOpen) => {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      navLinks.classList.toggle("is-open", isOpen);
    };

    navToggle.addEventListener("click", () => {
      setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  const navbar = document.querySelector(".navbar");

  if (navbar instanceof HTMLElement) {
    navbar.classList.add("is-visible");
    let previousScrollPos = window.pageYOffset;

    window.addEventListener("scroll", () => {
    const currentScrollPos = window.pageYOffset;
    navbar.classList.toggle("is-visible", previousScrollPos > currentScrollPos);
    previousScrollPos = currentScrollPos;
  }, { passive: true });
}
});



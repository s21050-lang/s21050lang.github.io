document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu-list");
  const links = document.querySelectorAll(".menu-list a");
  const sections = [...document.querySelectorAll("main section[id]")];

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "關閉選單" : "打開選單");
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menu?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("scroll", () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  const updateActiveLink = () => {
    const y = window.scrollY + 120;
    let currentId = "hero";
    sections.forEach((section) => {
      if (y >= section.offsetTop) currentId = section.id;
    });
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();
});

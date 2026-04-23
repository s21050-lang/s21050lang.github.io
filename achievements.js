document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll("#achievements .timeline article");
  items.forEach((item, idx) => {
    item.style.transitionDelay = `${idx * 120}ms`;
  });
});

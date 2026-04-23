document.addEventListener("DOMContentLoaded", () => {
  const chips = document.querySelectorAll("#projects .chip");
  const items = document.querySelectorAll("#projects .project-item");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((el) => el.classList.remove("active"));
      chip.classList.add("active");
      const type = chip.dataset.filter;
      items.forEach((item) => {
        item.style.display = type === "all" || item.dataset.type === type ? "block" : "none";
      });
    });
  });

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "translateY(-4px)";
    });
    item.addEventListener("mouseleave", () => {
      item.style.transform = "translateY(0)";
    });
  });
});

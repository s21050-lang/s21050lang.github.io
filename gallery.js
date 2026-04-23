document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".gallery-item img");
  items.forEach((img) => {
    img.loading = "lazy";
  });
});

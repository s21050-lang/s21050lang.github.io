document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("#activities .card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("selected");
    });
  });
});

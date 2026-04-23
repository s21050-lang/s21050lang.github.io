document.addEventListener("DOMContentLoaded", () => {
  const tagline = document.getElementById("hero-tagline");
  if (!tagline) return;

  tagline.addEventListener("mouseenter", () => {
    tagline.textContent = "把想法變成作品";
  });
  tagline.addEventListener("mouseleave", () => {
    tagline.textContent = "未來工程師";
  });
});

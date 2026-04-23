document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.getElementById("about");
  const quickFacts = document.querySelectorAll("#highlights .card p");
  if (!aboutSection) return;
  aboutSection.setAttribute("data-ready", "true");

  // 由 about.js 同步處理 highlights 的數值顯示動畫（對應固定檔案清單）
  quickFacts.forEach((fact) => {
    fact.style.opacity = "0";
    setTimeout(() => {
      fact.style.opacity = "1";
    }, 180);
  });
});

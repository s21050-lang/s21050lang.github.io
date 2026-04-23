document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("contact");
  if (!section) return;

  const downloadBtn = section.querySelector("a[download]");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      downloadBtn.textContent = "已開始下載（示例）";
    });
  }
});

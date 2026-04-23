document.addEventListener("DOMContentLoaded", () => {
  const skillData = {
    academic: ["數學思維", "物理分析", "問題拆解"],
    tech: ["資料整理", "簡報設計", "基礎前端"],
    creative: ["插畫創作", "版面設計", "色彩搭配"],
    personal: ["領導協作", "責任感", "持續學習"]
  };

  Object.entries(skillData).forEach(([group, tags]) => {
    const container = document.querySelector(`[data-skill-group="${group}"]`);
    if (!container) return;
    tags.forEach((tagText) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = tagText;
      container.appendChild(tag);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("game-board");
  const scoreEl = document.getElementById("game-score");
  const messageEl = document.getElementById("game-message");
  const restartBtn = document.getElementById("game-restart");
  const pad = document.querySelector(".mobile-pad");
  if (!board || !scoreEl || !messageEl || !restartBtn || !pad) return;

  const icons = ["🐟", "🐬", "🐙", "🦀", "🐚", "🌊", "⚓", "🪸"];
  let deck = [];
  let opened = [];
  let lock = false;
  let score = 0;
  let matchedCount = 0;
  let cursor = 0;
  let tries = 18;
  let gameActive = false;

  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const updateHud = () => {
    scoreEl.textContent = `分數：${score}｜剩餘嘗試：${tries}`;
  };

  const setCursor = (idx) => {
    const cards = board.querySelectorAll(".game-card");
    cards.forEach((card) => card.classList.remove("selected"));
    cards[idx]?.classList.add("selected");
    cursor = idx;
  };

  const reveal = (index) => {
    if (lock || opened.includes(index) || deck[index].matched) return;
    const card = board.children[index];
    card.classList.add("revealed");
    card.textContent = deck[index].icon;
    opened.push(index);

    if (opened.length < 2) return;
    lock = true;
    tries -= 1;
    const [a, b] = opened;
    if (deck[a].icon === deck[b].icon) {
      deck[a].matched = true;
      deck[b].matched = true;
      board.children[a].classList.add("matched");
      board.children[b].classList.add("matched");
      score += 10;
      matchedCount += 2;
      opened = [];
      lock = false;
      messageEl.textContent = "配對成功！";
      if (matchedCount === deck.length) {
        messageEl.textContent = `恭喜通關遊戲！最終分數：${score}`;
        gameActive = false;
      }
    } else {
      setTimeout(() => {
        [a, b].forEach((idx) => {
          board.children[idx].classList.remove("revealed");
          board.children[idx].textContent = "?";
        });
        opened = [];
        lock = false;
      }, 600);
    }

    if (tries <= 0 && matchedCount < deck.length) {
      lock = true;
      gameActive = false;
      messageEl.textContent = `遊戲結束，失敗。最終分數：${score}`;
    }
    updateHud();
  };

  const renderBoard = () => {
    board.innerHTML = "";
    deck.forEach((_, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "game-card";
      card.textContent = "?";
      card.setAttribute("aria-label", `第 ${idx + 1} 張卡片`);
      card.addEventListener("click", () => {
        setCursor(idx);
        reveal(idx);
      });
      board.appendChild(card);
    });
    setCursor(0);
    updateHud();
  };

  const init = () => {
    deck = shuffle([...icons, ...icons]).map((icon) => ({ icon, matched: false }));
    opened = [];
    lock = false;
    score = 0;
    matchedCount = 0;
    tries = 18;
    gameActive = true;
    messageEl.textContent = "開始挑戰吧！";
    renderBoard();
  };

  const moveCursor = (dir) => {
    const cols = 4;
    let next = cursor;
    if (dir === "left") next = Math.max(0, cursor - 1);
    if (dir === "right") next = Math.min(deck.length - 1, cursor + 1);
    if (dir === "up") next = Math.max(0, cursor - cols);
    if (dir === "down") next = Math.min(deck.length - 1, cursor + cols);
    setCursor(next);
  };

  document.addEventListener("keydown", (event) => {
    if (!gameActive) return;
    if (event.key === "ArrowLeft") moveCursor("left");
    if (event.key === "ArrowRight") moveCursor("right");
    if (event.key === "ArrowUp") moveCursor("up");
    if (event.key === "ArrowDown") moveCursor("down");
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reveal(cursor);
    }
  });

  pad.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    const move = target.dataset.move;
    const action = target.dataset.action;
    if (move) moveCursor(move);
    if (action === "flip") reveal(cursor);
  });

  restartBtn.addEventListener("click", init);
  init();
});

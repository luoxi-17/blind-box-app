(() => {
  const { blindBoxes, categoryConfig } = window.BLIND_BOX_DATA;
  const state = { filter: "all", current: null, drawing: false };
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const homeView = $("#homeView");
  const resultView = $("#resultView");
  const giftBox = $("#giftBox");
  const drawButton = $("#drawButton");
  const againButton = $("#againButton");
  const backButton = $("#backButton");
  const posterButton = $("#posterButton");
  const resultCard = $("#resultCard");
  const posterDrawer = $("#posterDrawer");
  const closePoster = $("#closePoster");
  const downloadPoster = $("#downloadPoster");
  const copyText = $("#copyText");
  const posterCanvas = $("#posterCanvas");
  const referenceToggle = $("#referenceToggle");
  const referenceGrid = $("#referenceGrid");

  function pickWeighted(items) {
    const total = items.reduce((sum, item) => sum + Number(item.weight || 0), 0);
    let threshold = Math.random() * total;
    for (const item of items) {
      threshold -= Number(item.weight || 0);
      if (threshold <= 0) return item;
    }
    return items[items.length - 1];
  }

  function getPool() {
    if (state.filter === "all") return blindBoxes;
    return blindBoxes.filter((item) => item.type === state.filter);
  }

  function playTone(kind = "normal") {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(kind === "sss" ? 0.18 : 0.11, now + 0.02);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
    master.connect(ctx.destination);
    const notes = kind === "sss" ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.28, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.28);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.35);
    });
  }

  function vibrate(pattern) {
    if ("vibrate" in navigator) navigator.vibrate(pattern);
  }

  function createParticles(mode = "normal") {
    const count = mode === "sss" ? 86 : 45;
    const root = $(".phone-frame");
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      particle.className = `particle ${mode === "sss" ? "gold" : ""}`;
      particle.textContent = mode === "sss" && Math.random() > 0.5 ? "✦" : ["♡", "✧", "✦", "❀"][Math.floor(Math.random() * 4)];
      particle.style.left = `${15 + Math.random() * 70}%`;
      particle.style.top = `${36 + Math.random() * 28}%`;
      particle.style.setProperty("--dx", `${(Math.random() - 0.5) * 320}px`);
      particle.style.setProperty("--dy", `${-160 - Math.random() * 280}px`);
      particle.style.animationDelay = `${Math.random() * 0.18}s`;
      root.appendChild(particle);
      setTimeout(() => particle.remove(), 1500);
    }
  }

  function renderResult(item) {
    state.current = item;
    const isSSS = item.rarity === "SSS";
    const isPlay = item.type === "play";
    $("#resultKicker").textContent = isSSS ? "隐藏惊喜已解锁" : isPlay ? "今日幸运掉落" : "恭喜抽中";
    $("#resultHeadline").textContent = isSSS ? "恭喜你获得稀有隐藏款！" : isPlay ? "好心情已就位，出发去遇见美好吧 ✨" : "好运降临，惊喜属于你 💗";
    $("#resultType").textContent = item.typeLabel;
    $("#resultRarity").textContent = item.rarity;
    $("#resultTitle").textContent = item.title;
    $("#resultDescription").textContent = item.description;
    $("#resultEmoji").textContent = item.emoji;
    $("#prizeIcon").textContent = item.emoji;
    $("#microSuggestions").innerHTML = item.suggestions.map((text) => `<span>${text}</span>`).join("");
    resultCard.className = `result-card ${item.type} rarity-${item.rarity.toLowerCase()}`;
    resultView.className = `result ${isSSS ? "sss-mode" : item.type + "-mode"}`;
    homeView.classList.add("hidden");
    resultView.classList.remove("hidden");
    createParticles(isSSS ? "sss" : "normal");
    playTone(isSSS ? "sss" : "normal");
    vibrate(isSSS ? [60, 40, 80, 40, 140] : [25, 40, 25]);
    setTimeout(() => drawPoster(item), 60);
  }

  function draw() {
    if (state.drawing) return;
    state.drawing = true;
    posterDrawer.classList.add("hidden");
    drawButton.disabled = true;
    giftBox.classList.add("shake");
    createParticles("normal");
    playTone("normal");
    vibrate([20, 35, 20]);
    setTimeout(() => {
      const item = pickWeighted(getPool());
      giftBox.classList.remove("shake");
      renderResult(item);
      drawButton.disabled = false;
      state.drawing = false;
    }, 920);
  }

  function goHome() {
    resultView.classList.add("hidden");
    posterDrawer.classList.add("hidden");
    homeView.classList.remove("hidden");
  }

  function applyFilter(filter) {
    state.filter = filter;
    const config = categoryConfig[filter];
    $(".hero h1").textContent = config.headline;
    $(".hero .subtitle").textContent = config.subtitle;
    $$(".pill").forEach((pill) => pill.classList.toggle("active", pill.dataset.filter === filter));
  }

  function rarityColor(rarity) {
    return { R: "#9E7CF4", SR: "#B56DFF", SSR: "#FF8E55", SSS: "#D99B2B" }[rarity] || "#9E7CF4";
  }

  function roundRect(ctx, x, y, width, height, radius, fillStyle) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = [...text];
    let line = "";
    let lineCount = 0;
    for (const char of chars) {
      const testLine = line + char;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, y + lineCount * lineHeight);
        line = char;
        lineCount += 1;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y + lineCount * lineHeight);
  }

  function drawPoster(item) {
    const canvas = posterCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (item.rarity === "SSS") {
      grad.addColorStop(0, "#FFECC7"); grad.addColorStop(0.48, "#FFF7E9"); grad.addColorStop(1, "#FFD2BD");
    } else if (item.type === "play") {
      grad.addColorStop(0, "#FFF2E5"); grad.addColorStop(0.5, "#FFF8EB"); grad.addColorStop(1, "#F2E3FF");
    } else {
      grad.addColorStop(0, "#FFF0E6"); grad.addColorStop(0.5, "#FFF8EF"); grad.addColorStop(1, "#FFDDE3");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 44; i += 1) {
      const x = Math.random() * w, y = Math.random() * h, r = 8 + Math.random() * 46;
      ctx.globalAlpha = 0.1 + Math.random() * 0.18;
      ctx.fillStyle = item.rarity === "SSS" ? "#E0A62F" : "#FF8790";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = "#7B442A";
    ctx.font = "800 84px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText("今日盲盒惊喜", w / 2, 185);
    ctx.font = "400 36px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText("好运降临，惊喜属于你", w / 2, 250);

    ctx.shadowColor = "rgba(123, 68, 42, .16)";
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 22;
    roundRect(ctx, 120, 350, 840, 1040, 58, "#FFFDF7");
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    roundRect(ctx, 180, 420, 270, 86, 43, "#FFE9E3");
    ctx.fillStyle = "#8A4D34";
    ctx.font = "700 34px system-ui";
    ctx.fillText(item.typeLabel, 315, 475);
    roundRect(ctx, 760, 420, 130, 86, 43, rarityColor(item.rarity));
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 42px system-ui";
    ctx.fillText(item.rarity, 825, 477);

    ctx.font = "126px serif";
    ctx.fillText(item.emoji, w / 2, 705);
    ctx.fillStyle = "#5F321E";
    ctx.font = "800 78px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    wrapText(ctx, item.title, w / 2, 850, 720, 92);

    ctx.strokeStyle = item.rarity === "SSS" ? "#E7B955" : "#FFB0A6";
    ctx.setLineDash([16, 14]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(220, 960); ctx.lineTo(860, 960); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#805039";
    ctx.font = "400 42px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    wrapText(ctx, item.description, w / 2, 1045, 690, 62);

    roundRect(ctx, 190, 1255, 700, 92, 46, "rgba(255,255,255,.75)");
    ctx.fillStyle = "#9B6046";
    ctx.font = "400 31px system-ui";
    ctx.fillText(item.posterHint, w / 2, 1314);
    roundRect(ctx, 190, 1480, 700, 126, 63, item.rarity === "SSS" ? "#F3B94E" : "#FF8F86");
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 54px system-ui";
    ctx.fillText(item.rarity === "SSS" ? "隐藏惊喜已解锁" : "收下今日惊喜", w / 2, 1560);
    ctx.fillStyle = "#9B6046";
    ctx.font = "400 30px system-ui";
    ctx.fillText("♡ 每一次拆开都是心动瞬间 ♡", w / 2, 1740);
  }

  function showPoster() {
    if (!state.current) return;
    drawPoster(state.current);
    posterDrawer.classList.remove("hidden");
  }

  function downloadCanvas() {
    const link = document.createElement("a");
    const safeTitle = (state.current?.title || "blind-box").replace(/[\\/:*?"<>|]/g, "_");
    link.download = `今日盲盒惊喜_${safeTitle}.png`;
    link.href = posterCanvas.toDataURL("image/png");
    link.click();
  }

  async function copyShareText() {
    if (!state.current) return;
    const text = `我在今日盲盒惊喜抽中了「${state.current.title}」！${state.current.description}`;
    try {
      await navigator.clipboard.writeText(text);
      copyText.textContent = "已复制";
      setTimeout(() => (copyText.textContent = "复制文案"), 1200);
    } catch {
      alert(text);
    }
  }

  drawButton.addEventListener("click", draw);
  againButton.addEventListener("click", draw);
  backButton.addEventListener("click", goHome);
  posterButton.addEventListener("click", showPoster);
  closePoster.addEventListener("click", () => posterDrawer.classList.add("hidden"));
  downloadPoster.addEventListener("click", downloadCanvas);
  copyText.addEventListener("click", copyShareText);
  referenceToggle.addEventListener("click", () => referenceGrid.classList.toggle("hidden"));
  $$(".pill").forEach((pill) => pill.addEventListener("click", () => applyFilter(pill.dataset.filter)));
  drawPoster(blindBoxes.find((item) => item.id === "hidden_01"));
})();

const STORAGE_KEYS = {
  history: 'blind_box_history_v1',
  favorites: 'blind_box_favorites_v1'
};

const ITEMS = [
  {
    id: 'food_01',
    type: 'food',
    title: '熏烤猪肘',
    description: '今天的美食惊喜是香气十足的熏烤猪肘，满足感拉满。',
    rarity: 'R',
    weight: 6,
    tags: ['香气满满', '适合认真吃一顿']
  },
  {
    id: 'food_02',
    type: 'food',
    title: 'L93蛋糕',
    description: '今日甜点奖励已送达，来一份精致蛋糕治愈心情。',
    rarity: 'R',
    weight: 6,
    tags: ['甜点奖励', '治愈时刻']
  },
  {
    id: 'food_03',
    type: 'food',
    title: '深海三文鱼 + 飞鱼籽',
    description: '这一口是鲜美与满足的组合，今天值得被认真奖励。',
    rarity: 'R',
    weight: 6,
    tags: ['鲜美组合', '幸福感提升']
  },
  {
    id: 'food_04',
    type: 'food',
    title: '花雕醉鸡',
    description: '今日盲盒开出风味美食一份，仪式感和幸福感同时上线。',
    rarity: 'R',
    weight: 6,
    tags: ['风味美食', '仪式感拉满']
  },
  {
    id: 'food_05',
    type: 'food',
    title: '李浩轩食府',
    description: '恭喜抽中美食目的地，今天去认真吃一顿吧。',
    rarity: 'SR',
    weight: 6,
    tags: ['餐厅目的地', '认真吃饭']
  },
  {
    id: 'food_06',
    type: 'food',
    title: '姜二狗烧鸟',
    description: '今日夜晚的快乐已安排，烧鸟香气正在向你招手。',
    rarity: 'SR',
    weight: 6,
    tags: ['夜晚快乐', '烧鸟局']
  },
  {
    id: 'food_07',
    type: 'food',
    title: '李若桃',
    description: '抽中了奶茶惊喜，来一杯香香甜甜的小满足吧。',
    rarity: 'SR',
    weight: 6,
    tags: ['奶茶', '轻松小奖励']
  },
  {
    id: 'food_08',
    type: 'food',
    title: '夜烧烤 + 酒',
    description: '夜晚限定快乐组合已掉落，氛围感直接拉满。',
    rarity: 'SR',
    weight: 6,
    tags: ['夜宵氛围', '快乐组合']
  },
  {
    id: 'food_09',
    type: 'food',
    title: '爷爷不泡茶',
    description: '今日抽中香香甜甜的奶茶奖励，去喝一杯喜欢的吧。',
    rarity: 'SR',
    weight: 6,
    tags: ['奶茶奖励', '补充元气']
  },
  {
    id: 'food_10',
    type: 'food',
    title: '奶茶加码小确幸',
    description: '今天适合慢下来，带着好心情去喝一杯喜欢的饮品。',
    rarity: 'R',
    weight: 6,
    tags: ['慢下来', '轻轻治愈']
  },
  {
    id: 'play_01',
    type: 'play',
    title: '金刚碑 / 缙云山',
    description: '今天适合出去走走，去感受山风、街景和轻松的好心情。',
    rarity: 'R',
    weight: 8.75,
    tags: ['散步出游', '风景很治愈']
  },
  {
    id: 'play_02',
    type: 'play',
    title: '双影奇境',
    description: '今日游玩惊喜解锁，来一次沉浸式的小冒险吧。',
    rarity: 'SR',
    weight: 8.75,
    tags: ['沉浸体验', '小冒险']
  },
  {
    id: 'play_03',
    type: 'play',
    title: '汪家堡赶集',
    description: '生活感满满的小惊喜，去赶一场热闹有趣的集市。',
    rarity: 'SR',
    weight: 8.75,
    tags: ['赶集时光', '烟火气十足']
  },
  {
    id: 'play_04',
    type: 'play',
    title: '小红书电影',
    description: '今天适合挑一部小红书上收集的电影，享受轻松惬意的观影时光。',
    rarity: 'R',
    weight: 8.75,
    tags: ['电影时光', '轻松安排']
  },
  {
    id: 'sss_01',
    type: 'hidden',
    title: '神秘礼物',
    description: '恭喜你抽中了隐藏惊喜！这是一份特别准备的神秘礼物。',
    rarity: 'SSS',
    weight: 5,
    tags: ['隐藏款', '特别准备', '稀有掉落']
  }
];

const TYPE_META = {
  food: {
    label: '美食盲盒',
    chipClass: '',
    image: './assets/food-ui.png',
    saveLabel: '收下惊喜'
  },
  play: {
    label: '游玩盲盒',
    chipClass: 'inline-chip--play',
    image: './assets/play-ui.png',
    saveLabel: '安排出发'
  },
  hidden: {
    label: 'SSS隐藏款',
    chipClass: 'inline-chip--sss',
    image: './assets/sss-ui.png',
    saveLabel: '立即查看'
  }
};

const state = {
  history: loadStorage(STORAGE_KEYS.history),
  favorites: loadStorage(STORAGE_KEYS.favorites),
  current: null
};

const screens = [...document.querySelectorAll('.screen')];
const navItems = [...document.querySelectorAll('.nav-item')];
const drawBtn = document.getElementById('drawBtn');
const drawAgainBtn = document.getElementById('drawAgainBtn');
const saveFavoriteBtn = document.getElementById('saveFavoriteBtn');
const drawOverlay = document.getElementById('drawOverlay');
const resultSheet = document.getElementById('resultSheet');
const resultHero = document.getElementById('resultHero');
const resultTypeTag = document.getElementById('resultTypeTag');
const resultRarityTag = document.getElementById('resultRarityTag');
const resultTitle = document.getElementById('resultTitle');
const resultDescription = document.getElementById('resultDescription');
const resultExtra = document.getElementById('resultExtra');
const historyList = document.getElementById('historyList');
const favoritesList = document.getElementById('favoritesList');
const boxCard = document.getElementById('boxCard');
const closeResultSheet = document.getElementById('closeResultSheet');
const closeResultBtn = document.getElementById('closeResultBtn');
const resetBtn = document.getElementById('resetBtn');

navItems.forEach((button) => {
  button.addEventListener('click', () => switchScreen(button.dataset.target));
});

drawBtn.addEventListener('click', startDraw);
drawAgainBtn.addEventListener('click', () => {
  hideResultSheet();
  setTimeout(startDraw, 150);
});
saveFavoriteBtn.addEventListener('click', saveCurrentToFavorites);
closeResultSheet.addEventListener('click', hideResultSheet);
closeResultBtn.addEventListener('click', hideResultSheet);
resetBtn.addEventListener('click', resetAllData);

document.getElementById('surpriseTip').addEventListener('click', () => {
  switchScreen('profile');
});

renderAll();

function switchScreen(target) {
  screens.forEach(screen => screen.classList.toggle('screen--active', screen.dataset.screen === target));
  navItems.forEach(item => item.classList.toggle('nav-item--active', item.dataset.target === target));
}

function startDraw() {
  boxCard.classList.add('is-shaking', 'is-highlighted');
  drawOverlay.classList.add('draw-overlay--active');
  drawOverlay.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    const item = drawWeightedItem(ITEMS);
    const record = {
      ...item,
      drawId: `${item.id}_${Date.now()}`,
      drawTime: new Date().toISOString()
    };
    state.current = record;
    state.history.unshift(record);
    persistStorage(STORAGE_KEYS.history, state.history);
    renderAll();
    populateResult(record);
    drawOverlay.classList.remove('draw-overlay--active');
    drawOverlay.setAttribute('aria-hidden', 'true');
    showResultSheet();
    boxCard.classList.remove('is-shaking', 'is-highlighted');
  }, 1200);
}

function populateResult(record) {
  const meta = TYPE_META[record.type];
  resultHero.src = meta.image;
  resultHero.alt = `${record.title} 结果示意图`;
  resultTypeTag.textContent = meta.label;
  resultRarityTag.textContent = `${record.rarity} 稀有度`;
  resultTitle.textContent = record.title;
  resultDescription.textContent = record.description;
  resultExtra.innerHTML = '';
  record.tags.forEach(tag => {
    const node = document.createElement('span');
    node.textContent = tag;
    resultExtra.appendChild(node);
  });
  saveFavoriteBtn.textContent = meta.saveLabel;
  if (record.type === 'hidden') {
    document.getElementById('resultPanel').style.boxShadow = '0 24px 54px rgba(241, 200, 94, 0.26)';
  } else {
    document.getElementById('resultPanel').style.boxShadow = '';
  }
}

function showResultSheet() {
  resultSheet.classList.add('result-sheet--active');
  resultSheet.setAttribute('aria-hidden', 'false');
}

function hideResultSheet() {
  resultSheet.classList.remove('result-sheet--active');
  resultSheet.setAttribute('aria-hidden', 'true');
}

function saveCurrentToFavorites() {
  if (!state.current) return;
  const exists = state.favorites.some(item => item.drawId === state.current.drawId);
  if (!exists) {
    state.favorites.unshift(state.current);
    persistStorage(STORAGE_KEYS.favorites, state.favorites);
    renderAll();
  }
  hideResultSheet();
  switchScreen('favorites');
}

function renderAll() {
  renderRecordList(historyList, state.history, { emptyText: '还没有拆盒记录' });
  renderRecordList(favoritesList, state.favorites, { emptyText: '还没有收藏内容' });
  updateStats();
}

function renderRecordList(container, list, options = {}) {
  container.innerHTML = '';
  if (!list.length) {
    const tpl = document.getElementById('emptyStateTpl');
    const clone = tpl.content.cloneNode(true);
    clone.querySelector('strong').textContent = options.emptyText || '还没有内容';
    container.appendChild(clone);
    return;
  }
  list.forEach((item) => {
    const meta = TYPE_META[item.type];
    const card = document.createElement('article');
    card.className = 'record-card';
    card.innerHTML = `
      <img src="${meta.image}" alt="${item.title}" />
      <div>
        <h4>${item.title}</h4>
        <p>${item.description}</p>
        <small>${formatTime(item.drawTime)}</small>
      </div>
      <div class="record-card__right">
        <span class="inline-chip ${meta.chipClass}">${item.rarity}</span>
        <button class="secondary-btn" type="button" data-view-id="${item.drawId}">查看</button>
      </div>
    `;
    card.querySelector('[data-view-id]').addEventListener('click', () => {
      state.current = item;
      populateResult(item);
      showResultSheet();
    });
    container.appendChild(card);
  });
}

function updateStats() {
  document.getElementById('statTotal').textContent = state.history.length;
  document.getElementById('statFavorites').textContent = state.favorites.length;
  document.getElementById('statSSS').textContent = state.history.filter(item => item.rarity === 'SSS').length;
}

function drawWeightedItem(items) {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let threshold = Math.random() * total;
  for (const item of items) {
    threshold -= item.weight;
    if (threshold <= 0) return item;
  }
  return items[items.length - 1];
}

function loadStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function persistStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function resetAllData() {
  if (!window.confirm('确定清空本地拆盒记录与收藏吗？')) return;
  state.history = [];
  state.favorites = [];
  state.current = null;
  persistStorage(STORAGE_KEYS.history, []);
  persistStorage(STORAGE_KEYS.favorites, []);
  renderAll();
  switchScreen('home');
}

function formatTime(isoTime) {
  const date = new Date(isoTime);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

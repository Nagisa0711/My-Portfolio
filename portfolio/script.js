const audioData = [
  {
    title: "ページを捲る",
    description: "紙をめくる音",
    file: "audio/筆記用具/紙/ページを捲る.wav",
    tags: ["#紙", "#ページ", "#捲る", "#paper"],
    category: "紙"
  },
  {
    title: "ページを捲る 2",
    description: "紙をめくる音の別テイク",
    file: "audio/筆記用具/紙/ページを捲る２.wav",
    tags: ["#紙", "#ページ", "#捲る", "#paper"],
    category: "紙"
  },
  {
    title: "紙を丸める",
    description: "紙を丸める音",
    file: "audio/筆記用具/紙/紙を丸める.wav",
    tags: ["#紙", "#丸める", "#くしゃ", "#paper"],
    category: "紙"
  },
  {
    title: "紙を破る",
    description: "紙を破る音",
    file: "audio/筆記用具/紙/紙を破る.wav",
    tags: ["#紙", "#破る", "#tear", "#paper"],
    category: "紙"
  },
  {
    title: "紙を破る 2",
    description: "紙を破る音のテイク２",
    file: "audio/筆記用具/紙/紙を破る２.wav",
    tags: ["#紙", "#破る", "#tear", "#paper"],
    category: "紙"
  },
  {
    title: "紙を破る 3",
    description: "紙を破る音のテイク３",
    file: "audio/筆記用具/紙/紙を破る３.wav",
    tags: ["#紙", "#破る", "#tear", "#paper"],
    category: "紙"
  },
  {
    title: "ペンで書く",
    description: "紙に字を書く音",
    file: "audio/筆記用具/ペン/ペンで書く.wav",
    tags: ["#紙", "#書く", "ペン", "write", "#paper","pen"],
    category: "ペン"
  },
  {
    title: "ペンで書く２",
    description: "紙に字を書く音のテイク２",
    file: "audio/筆記用具/ペン/ペンで書く２.wav",
    tags: ["#紙", "#書く", "ペン", "write", "#paper", "pen"],
    category: "ペン"
  },
  {
    title: "ペン先を出す",
    description: "ボールペンのノッキング音",
    file: "audio/筆記用具/ペン/ペン先を出す.wav",
    tags: ["#紙", "#書く", "ペン", "write", "#paper", "pen"],
    category: "ペン"
  },
  {
    title: "ペン先を出す２",
    description: "ボールペンのノッキング音のテイク２",
    file: "audio/筆記用具/ペン/ペン先を出す２.wav",
    tags: ["#紙", "#書く", "ペン", "write", "#paper", "pen"],
    category: "ペン"
  }
];

const searchInput = document.getElementById("searchInput");
const latestList = document.getElementById("latestList");
const categorySections = document.getElementById("categorySections");

function normalize(text) {
  if (!text) return "";
  return String(text).toLowerCase().trim();
}

function matchesSearch(item, query) {
  if (!query) return true;

  const q = normalize(query);

  const inTags = item.tags.some(tag => normalize(tag).includes(q));
  const inTitle = normalize(item.title).includes(q);
  const inDesc = normalize(item.description).includes(q);
  const inCategory = normalize(item.category).includes(q);

  return inTags || inTitle || inDesc || inCategory;
}

function createCard(item) {
  const card = document.createElement("div");
  card.className = "sound-card";

  const tagsHtml = item.tags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join("");

  card.innerHTML = `
    <h4 class="sound-title">${item.title}</h4>
    <p class="sound-desc">${item.description}</p>
    <div class="tags">${tagsHtml}</div>
    <audio controls preload="none">
      <source src="${item.file}" type="audio/wav">
      お使いのブラウザは audio に対応していません。
    </audio>
    <a class="download-btn" href="${item.file}" download>ダウンロード</a>
  `;

  return card;
}

function render(query = "") {
  latestList.innerHTML = "";
  categorySections.innerHTML = "";

  const filtered = audioData.filter(item => matchesSearch(item, query));

  const latestItems = filtered.filter(item => !item.category || item.category.trim() === "");
  const categoryItems = filtered.filter(item => item.category && item.category.trim() !== "");

  if (latestItems.length === 0) {
    latestList.innerHTML = `<div class="empty-message">未分類の音源はありません。</div>`;
  } else {
    latestItems.forEach(item => {
      latestList.appendChild(createCard(item));
    });
  }

  const grouped = {};
  categoryItems.forEach(item => {
    if (!grouped[item.category]) {
      grouped[item.category] = [];
    }
    grouped[item.category].push(item);
  });

  const categoryNames = Object.keys(grouped);

  if (categoryNames.length === 0) {
    categorySections.innerHTML = `<div class="empty-message">カテゴリ音源はありません。</div>`;
    return;
  }

  categoryNames.forEach(categoryName => {
    const wrapper = document.createElement("div");
    wrapper.className = "category-group";

    const title = document.createElement("h3");
    title.textContent = categoryName;

    const grid = document.createElement("div");
    grid.className = "card-grid";

    grouped[categoryName].forEach(item => {
      grid.appendChild(createCard(item));
    });

    wrapper.appendChild(title);
    wrapper.appendChild(grid);
    categorySections.appendChild(wrapper);
  });
}

searchInput.addEventListener("input", e => {
  render(e.target.value);
});

render();
/* ========================================
   占卜結果資料
   ----------------------------------------
   修改說明：
   - 每筆結果包含 name（名稱）、badge（代表 emoji）、
     desc（總體說明）、quote（結語）
   - aspects 包含 work / study / love / money
     各面向的 stars（1-5）和 text（說明文字）
   - 欲更換主題時，直接修改此陣列即可
   ======================================== */

const FORTUNES = [
  {
    name: "大吉 — 鴻運當頭",
    badge: "🌟",
    desc: "恭喜！你抽到了最頂尖的運勢。今天的你被金色的幸運光環包圍，一切都會順心如意，放手去做吧！",
    aspects: {
      work:  { stars: 5, text: "事業運極佳，大膽提出想法，上級會大力支持。" },
      study: { stars: 5, text: "學習效率倍增，考試有望超水準發揮。" },
      love:  { stars: 5, text: "桃花朵朵開，單身者今天可能遇到命定之人。" },
      money: { stars: 5, text: "財運滿滿，可能會有意外之財降臨。" }
    },
    quote: "宇宙都在為你鋪路，大步向前走吧！✨"
  },
  {
    name: "上吉 — 福星高照",
    badge: "⭐",
    desc: "運勢相當不錯！福星正在照耀著你，把握機會，好事自然來。",
    aspects: {
      work:  { stars: 5, text: "工作順利推進，同事間的合作會帶來好成果。" },
      study: { stars: 4, text: "適合深入研究新知識，靈感源源不絕。" },
      love:  { stars: 4, text: "感情甜蜜，與另一半互動會更加親密。" },
      money: { stars: 4, text: "理財運佳，適合檢視投資規劃。" }
    },
    quote: "幸運女神正對你微笑，記得回以微笑！🌈"
  },
  {
    name: "中吉 — 穩步前行",
    badge: "🌙",
    desc: "運勢穩定向上，雖然沒有爆發性的好運，但每一步都走得很扎實。",
    aspects: {
      work:  { stars: 4, text: "工作穩定推進中，按部就班就能達成目標。" },
      study: { stars: 4, text: "學習成效穩定，適合複習和整理筆記。" },
      love:  { stars: 3, text: "感情平穩，適合與伴侶進行深度對話。" },
      money: { stars: 3, text: "收支平衡，適合做長期規劃。" }
    },
    quote: "穩扎穩打才是最強的魔法！🐢💨"
  },
  {
    name: "小吉 — 微風拂面",
    badge: "🍀",
    desc: "小幸運正悄悄降臨，雖然不顯眼，但留心身邊的小確幸吧。",
    aspects: {
      work:  { stars: 3, text: "工作中可能出現小驚喜，留意主管的暗示。" },
      study: { stars: 4, text: "學習動力不錯，嘗試新方法會有收穫。" },
      love:  { stars: 3, text: "可能收到暖心的訊息，好好珍惜身邊人。" },
      money: { stars: 3, text: "財運平穩，小額消費能帶來好心情。" }
    },
    quote: "幸福往往藏在不經意的角落裡！🌸"
  },
  {
    name: "吉 — 雲開見月",
    badge: "☁️",
    desc: "烏雲漸漸散去，運勢正在轉好。耐心等待，好運就在轉角。",
    aspects: {
      work:  { stars: 3, text: "之前的努力開始有回報了，繼續保持。" },
      study: { stars: 3, text: "學習進度逐漸跟上，不要放棄就好。" },
      love:  { stars: 4, text: "曖昧關係可能會有進展，勇敢表達心意。" },
      money: { stars: 3, text: "財務狀況好轉，節省下來的錢會派上用場。" }
    },
    quote: "撥開雲霧之後，月光會格外明亮！🌕"
  },
  {
    name: "末吉 — 否極泰來",
    badge: "🌅",
    desc: "看似平凡的一天，卻暗藏轉機。不要忽略任何微小的改變。",
    aspects: {
      work:  { stars: 3, text: "遇到瓶頸時，換個角度思考會有突破。" },
      study: { stars: 3, text: "雖然進度稍慢，但理解力正在提升。" },
      love:  { stars: 2, text: "感情需要多點耐心，給彼此一些空間。" },
      money: { stars: 2, text: "減少不必要開支，為未來做準備。" }
    },
    quote: "黎明前的黑暗最深，但陽光一定會來！🌅"
  },
  {
    name: "平 — 心如止水",
    badge: "🧘",
    desc: "運勢平穩無波瀾，適合沉澱自己，好好休息充電。",
    aspects: {
      work:  { stars: 3, text: "維持現狀即可，不適合做重大決定。" },
      study: { stars: 3, text: "適合回顧與整理，不急於學新內容。" },
      love:  { stars: 3, text: "感情狀態穩定，享受平淡中的幸福。" },
      money: { stars: 3, text: "財運普通，守住荷包最重要。" }
    },
    quote: "靜水流深，最平靜的湖面下蘊藏最大的力量！🌊"
  },
  {
    name: "小凶 — 荊棘之路",
    badge: "🌵",
    desc: "今天可能會遇到一些小挫折，但別擔心，這些都是成長的養分。",
    aspects: {
      work:  { stars: 2, text: "小心溝通誤會，重要事項最好書面確認。" },
      study: { stars: 2, text: "注意力較難集中，可以嘗試短時間衝刺法。" },
      love:  { stars: 2, text: "容易因小事發生摩擦，深呼吸再回應。" },
      money: { stars: 2, text: "避免衝動消費，三思而後買。" }
    },
    quote: "荊棘叢中也會開出最美的玫瑰！🌹"
  },
  {
    name: "凶 — 風雨欲來",
    badge: "🌧️",
    desc: "今天的運勢不太順利，凡事多留個心眼，小心駛得萬年船。",
    aspects: {
      work:  { stars: 2, text: "可能遇到突發狀況，提前準備備案。" },
      study: { stars: 2, text: "學習狀態低迷，適當休息比硬撐有效。" },
      love:  { stars: 1, text: "感情上宜靜不宜動，避免挑起敏感話題。" },
      money: { stars: 1, text: "財務要特別小心，不適合大筆交易。" }
    },
    quote: "暴風雨終會過去，而你會變得更強大！💪"
  },
  {
    name: "大凶 — 蟄伏養晦",
    badge: "🌑",
    desc: "今日運勢低迷，但記住——這只是暫時的！蟄伏是為了更好的起飛。",
    aspects: {
      work:  { stars: 1, text: "保持低調，不要在今天做重大提案。" },
      study: { stars: 1, text: "學習效果不佳，不如好好休息明天再戰。" },
      love:  { stars: 1, text: "容易產生誤解，今天多聽少說為妙。" },
      money: { stars: 1, text: "財運極低，捂緊錢包，拒絕一切慫恿。" }
    },
    quote: "就算是最暗的夜空，也藏著無數星星等著發光！🌌"
  },
  {
    name: "奇運 — 命運轉盤",
    badge: "🎡",
    desc: "一種罕見的神秘運勢！命運的齒輪正在瘋狂轉動，驚喜與驚嚇都有可能出現。",
    aspects: {
      work:  { stars: 4, text: "可能會接到出乎意料的任務，反而是表現機會。" },
      study: { stars: 3, text: "隨機的靈感會迸發，記得隨時記錄想法。" },
      love:  { stars: 4, text: "可能遇到非常有趣的人，保持開放的心態。" },
      money: { stars: 2, text: "財運不穩定，可能大起大落，保守為上。" }
    },
    quote: "生命中最精彩的篇章，往往來自最意想不到的劇情！🎭"
  },
  {
    name: "隱吉 — 暗中守護",
    badge: "🛡️",
    desc: "表面平靜，但其實有股看不見的幸運力量在暗中守護著你。",
    aspects: {
      work:  { stars: 3, text: "貴人暗中相助，之前的人脈會帶來機會。" },
      study: { stars: 4, text: "用過的學習方法會在意想不到時發揮作用。" },
      love:  { stars: 3, text: "有人默默關注著你，留心身邊的訊號。" },
      money: { stars: 4, text: "之前的理財決定即將帶來回報。" }
    },
    quote: "最好的守護是你看不到，但它一直都在！🌿"
  }
];

/* ========================================
   水晶按鈕資料
   ======================================== */
const CRYSTALS = [
  { emoji: "💎", label: "鑽石" },
  { emoji: "🔮", label: "水晶球" },
  { emoji: "💜", label: "紫水晶" },
  { emoji: "🌙", label: "月亮石" },
  { emoji: "⭐", label: "星之石" },
  { emoji: "🪨", label: "黑曜石" },
  { emoji: "❤️‍🔥", label: "火瑪瑙" },
  { emoji: "🧿", label: "護身符" },
  { emoji: "✨", label: "星塵" }
];

/* ========================================
   DOM 元素
   ======================================== */
const $ = (id) => document.getElementById(id);

const heroEl       = $("hero");
const divinationEl = $("divination");
const loadingEl    = $("loading");
const resultEl     = $("result");
const crystalGrid  = $("crystalGrid");
const startBtn     = $("startBtn");
const retryBtn     = $("retryBtn");

/* ========================================
   星空背景
   ======================================== */
function initStars() {
  const canvas = $("starsCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 6000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.002,
        dir: Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1) { s.alpha = 1; s.dir = -1; }
      if (s.alpha <= 0.1) { s.alpha = 0.1; s.dir = 1; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 210, 255, ${s.alpha})`;
      ctx.fill();
    }
    animId = requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createStars();
  });
}

/* ========================================
   顯示 / 隱藏區塊
   ======================================== */
function showSection(section) {
  [heroEl, divinationEl, loadingEl, resultEl].forEach(el => el.classList.add("hidden"));
  section.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ========================================
   生成星星評分
   ======================================== */
function renderStars(count) {
  return "⭐".repeat(count) + "☆".repeat(5 - count);
}

/* ========================================
   渲染水晶按鈕
   ======================================== */
function renderCrystals() {
  crystalGrid.innerHTML = "";
  CRYSTALS.forEach((crystal, idx) => {
    const btn = document.createElement("button");
    btn.className = "crystal-btn";
    btn.innerHTML = `
      <span>${crystal.emoji}</span>
      <span class="crystal-label">${crystal.label}</span>
    `;
    btn.addEventListener("click", () => onCrystalSelect(btn));
    crystalGrid.appendChild(btn);
  });
}

/* ========================================
   水晶選擇處理
   ======================================== */
function onCrystalSelect(btn) {
  // 加上 selected 動畫
  document.querySelectorAll(".crystal-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");

  // 短暫延遲後進入載入
  setTimeout(() => {
    showSection(loadingEl);

    // 模擬占卜過程
    const loadTime = 1500 + Math.random() * 1000;
    setTimeout(() => {
      displayResult();
    }, loadTime);
  }, 600);
}

/* ========================================
   顯示占卜結果
   ======================================== */
function displayResult() {
  const fortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];

  $("resultBadge").textContent = fortune.badge;
  $("resultTitle").textContent = fortune.name;
  $("resultDesc").textContent  = fortune.desc;

  $("workStars").textContent  = renderStars(fortune.aspects.work.stars);
  $("workText").textContent   = fortune.aspects.work.text;
  $("studyStars").textContent = renderStars(fortune.aspects.study.stars);
  $("studyText").textContent  = fortune.aspects.study.text;
  $("loveStars").textContent  = renderStars(fortune.aspects.love.stars);
  $("loveText").textContent   = fortune.aspects.love.text;
  $("moneyStars").textContent = renderStars(fortune.aspects.money.stars);
  $("moneyText").textContent  = fortune.aspects.money.text;

  $("quoteText").textContent = fortune.quote;

  showSection(resultEl);
}

/* ========================================
   事件綁定
   ======================================== */
startBtn.addEventListener("click", () => {
  showSection(divinationEl);
});

retryBtn.addEventListener("click", () => {
  showSection(divinationEl);
});

/* ========================================
   初始化
   ======================================== */
renderCrystals();
initStars();

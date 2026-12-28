/**
 * 游戏中心入口页
 * 路由：#/ 为门户首页；#/game/<id> 跳转到对应游戏（浏览器后退可回到本页）。
 */

/** 游戏清单：status = "ready"（可点击进入） | "soon"（即将上线，禁用） */
const GAMES = [
  {
    id: "pvz",
    name: "植物大战僵尸 Web",
    desc: "50 关冒险模式与五种场景无尽生存，经典塔防玩法，支持离线游玩。",
    status: "ready",
    category: "塔防",
    url: "/games/pvz-web/",
    cover: "/games/pvz-web/icons/icon-512.png",
    emoji: "🌻",
    colors: ["#1e3b2a", "#3f6b45"],
    meta: "已上线 · v0.1",
  },
  {
    id: "nova-sunchase",
    name: "星穹战机",
    desc: "驾驶战机闯关射击，强化火力击退敌机，在星穹战场一路突进。",
    status: "ready",
    category: "射击",
    url: "/games/nova-sunchase/",
    cover: "/games/nova-sunchase/assets/pilot-0.webp",
    emoji: "🚀",
    colors: ["#1a2440", "#3a4f8a"],
    meta: "已上线 · v1.0",
  },
  {
    id: "tangmao-lab",
    name: "爪爪岛",
    desc: "3D 海岛亲子探险，和宠物一起钓鱼闯关。",
    status: "ready",
    category: "益智",
    url: "/games/tangmao-lab/",
    cover: "/games/tangmao-lab/paw-512.png",
    emoji: "🐾",
    colors: ["#123f3b", "#2b8a7e"],
    meta: "已上线 · v0.11",
  },
  {
    id: "qimo-monopoly",
    name: "大富翁",
    desc: "全学科期末真题大富翁：选教材或我的题库出题，掷骰子答题抢地、挑战小游戏、生成红笔批改卷。",
    status: "ready",
    category: "益智",
    url: "/games/qimo-monopoly/",
    cover: null,
    emoji: "🎲",
    colors: ["#1a2a44", "#b45309"],
    meta: "已上线 · v1.0",
  },
  {
    id: "mine-monopoly",
    name: "MineMonopoly 大富翁",
    desc: "支持自定义地图的多人在线大富翁，内置本地派对模式与可编程地图编辑器。",
    status: "ready",
    category: "益智",
    url: "/games/mine-monopoly/",
    cover: null,
    emoji: "🎩",
    colors: ["#1f2937", "#a16207"],
    meta: "已上线 · v1.3.5",
  },
  {
    id: "flyer",
    name: "云端飞行",
    desc: "横版飞行闯关游戏，穿越浮空群岛，躲避障碍收集金币。",
    status: "soon",
    category: "飞行",
    url: null,
    cover: null,
    emoji: "✈️",
    colors: ["#123047", "#2a6f8f"],
    meta: "策划中 · 敬请期待",
  },
  {
    id: "puzzle",
    name: "数字迷宫",
    desc: "益智解谜类小游戏，锻炼逻辑思维，适合全家一起挑战。",
    status: "soon",
    category: "益智",
    url: null,
    cover: null,
    emoji: "🧩",
    colors: ["#2d1f47", "#5a3f8f"],
    meta: "创意阶段",
  },
];

const CHANGELOG = [
  { tag: "NEW", text: "2026-12 MineMonopoly 大富翁正式接入游戏中心" },
  { tag: "NEW", text: "2026-12 期末大富翁（我的题库版）正式接入游戏中心" },
  { tag: "NEW", text: "2026-12 爪爪岛正式接入游戏中心（支持按年级出题）" },
  { tag: "NEW", text: "2026-12 星穹战机正式接入游戏中心" },
  { tag: "NEW", text: "2026-12 植物大战僵尸 Web 正式接入游戏中心" },
  { tag: "DEV", text: "2026-12 云端飞行立项开发中" },
  { tag: "PLAN", text: "规划中：竞速、跑酷等更多品类陆续上线" },
];

/* ============ 状态 ============ */
const state = {
  keyword: "",
  status: "all",
  category: "all",
};

const categories = [...new Set(GAMES.map((g) => g.category))];

/* ============ DOM ============ */
const grid = document.getElementById("grid");
const cardTpl = document.getElementById("card-tpl");
const emptyTip = document.getElementById("empty-tip");
const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("status-filter");
const categoryFilter = document.getElementById("category-filter");
const changelogEl = document.getElementById("changelog");

/* ============ 路由 ============ */
function router() {
  const hash = location.hash;

  if (!hash.startsWith("#/game/")) return;

  const id = decodeURIComponent(hash.slice("#/game/".length));
  const game = GAMES.find((g) => g.id === id);

  if (game && game.status === "ready" && game.url) {
    location.replace(game.url);
    return;
  }

  // 未知或未上线：回到首页
  location.replace("#/");
}

/* ============ 渲染 ============ */
function buildCategoryChips() {
  const frag = document.createDocumentFragment();
  const make = (value, label) => {
    const btn = document.createElement("button");
    btn.className = "chip" + (value === "all" ? " is-active" : "");
    btn.dataset.category = value;
    btn.textContent = label;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(value === "all"));
    return btn;
  };
  frag.appendChild(make("all", "全部类型"));
  categories.forEach((c) => frag.appendChild(make(c, c)));
  categoryFilter.replaceChildren(frag);
}

function buildChangelog() {
  changelogEl.replaceChildren(
    ...CHANGELOG.map((item) => {
      const li = document.createElement("li");
      const tag = document.createElement("span");
      tag.className = "log-tag";
      tag.textContent = `[${item.tag}]`;
      li.append(tag, item.text);
      return li;
    })
  );
}

function matches(game) {
  const kw = state.keyword.trim().toLowerCase();
  const hitKw =
    !kw ||
    game.name.toLowerCase().includes(kw) ||
    game.desc.toLowerCase().includes(kw) ||
    game.category.toLowerCase().includes(kw);
  const hitStatus = state.status === "all" || game.status === state.status;
  const hitCat = state.category === "all" || game.category === state.category;
  return hitKw && hitStatus && hitCat;
}

function render() {
  const list = GAMES.filter(matches);

  grid.replaceChildren(
    ...list.map((game) => {
      const node = cardTpl.content.firstElementChild.cloneNode(true);
      const isReady = game.status === "ready";

      node.classList.add(isReady ? "is-ready" : "is-soon");
      node.dataset.gameId = game.id;

      // 封面
      const coverEl = node.querySelector(".cover");
      coverEl.style.setProperty("--cover-c1", game.colors[0]);
      coverEl.style.setProperty("--cover-c2", game.colors[1]);

      const img = node.querySelector(".cover-img");
      if (game.cover) {
        img.src = game.cover;
        img.alt = `${game.name} 封面`;
        // 图片加载失败时回退到 emoji 封面
        img.addEventListener("error", () => (img.style.display = "none"), { once: true });
      } else {
        img.style.display = "none";
      }
      node.querySelector(".cover-emoji").textContent = game.emoji;

      // 徽标
      const statusBadge = node.querySelector(".status-badge");
      statusBadge.textContent = isReady ? "可游玩" : "即将上线";
      statusBadge.classList.add(game.status);

      const catBadge = node.querySelector(".cat-badge");
      catBadge.textContent = game.category;

      // 文案
      node.querySelector(".card-title").textContent = game.name;
      node.querySelector(".card-desc").textContent = game.desc;
      node.querySelector(".meta-line").textContent = game.meta;

      // 按状态只显示对应按钮
      node.querySelector(".play-btn").style.display = isReady ? "" : "none";
      node.querySelector(".soon-btn").style.display = isReady ? "none" : "";

      // 可点击进入 / 禁用态
      if (isReady) {
        node.setAttribute("role", "link");
        node.tabIndex = 0;
        node.setAttribute("aria-label", `进入游戏：${game.name}`);
        node.addEventListener("click", () => (location.hash = `#/game/${game.id}`));
        node.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            location.hash = `#/game/${game.id}`;
          }
        });
      } else {
        node.setAttribute("aria-disabled", "true");
      }

      return node;
    })
  );

  emptyTip.hidden = list.length > 0;
}

/* ============ 事件 ============ */
searchInput.addEventListener("input", () => {
  state.keyword = searchInput.value;
  render();
});

statusFilter.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip[data-status]");
  if (!chip) return;
  state.status = chip.dataset.status;
  statusFilter.querySelectorAll(".chip").forEach((c) => {
    const active = c === chip;
    c.classList.toggle("is-active", active);
    c.setAttribute("aria-selected", String(active));
  });
  render();
});

categoryFilter.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip[data-category]");
  if (!chip) return;
  state.category = chip.dataset.category;
  categoryFilter.querySelectorAll(".chip").forEach((c) => {
    const active = c === chip;
    c.classList.toggle("is-active", active);
    c.setAttribute("aria-selected", String(active));
  });
  render();
});

window.addEventListener("hashchange", router);

/* ============ 启动 ============ */
buildCategoryChips();
buildChangelog();
render();
router();

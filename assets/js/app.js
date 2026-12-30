(function () {
  "use strict";

  const STORAGE_KEY = "zhuhai_anniversary_selection_v2";

  const HOTELS = [
    {
      id: "rose-candle",
      num: "01",
      name: "玫瑰烛海 · 浪漫夜",
      tag: "红玫瑰 · 暖金烛光",
      shortDesc: "满床红玫瑰花瓣配暖光烛路，落地窗外海湾夜色，仪式感拉满。",
      fullDesc:
        "以深红玫瑰花瓣点缀大床与地面，配柔和暖金色电子蜡烛光路与海景落地窗暮色。推门瞬间便是电影里最经典的心动纪念日场景。",
      img: "assets/images/hotel-rose-candle.jpg",
    },
    {
      id: "cream-balloon",
      num: "02",
      name: "奶白气球 · 法式风",
      tag: "奶白香槟 · 温柔治愈",
      shortDesc: "奶白与香槟金飘空气球缀满屋顶，垂落丝带与白玫瑰，静谧出片。",
      fullDesc:
        "奶油白、珍珠白与香槟金氦气球轻盈飘满天花板，丝带随光轻垂，搭配床头微光串灯与白玫瑰花束，明亮温柔又自带法式电影滤镜。",
      img: "assets/images/hotel-cream-balloon.jpg",
    },
    {
      id: "starry-canopy",
      num: "03",
      name: "星河纱幔 · 梦幻夜",
      tag: "星光纱幔 · 蓝调海景",
      shortDesc: "轻盈白纱床幔缠绕星光串灯，蓝调海景配香槟，如坠柔光梦境。",
      fullDesc:
        "轻透白纱床幔缠绕点点暖色星光灯串，床畔备好冰镇香槟双杯，窗外是静谧蓝调海天一色，把一整片私藏星空搬进宿夜套房。",
      img: "assets/images/hotel-starry-canopy.jpg",
    },
    {
      id: "pink-tulip",
      num: "04",
      name: "粉郁花境 · 花园梦",
      tag: "粉郁金香 · 奶油蛋糕",
      shortDesc: "浅粉郁金香与玫瑰花艺簇拥，丝绒蝴蝶结配定制奶油小蛋糕。",
      fullDesc:
        "盛放的浅粉郁金香、浅粉玫瑰与白洋桔梗环绕床畔，点缀烟粉色丝绒蝴蝶结与定制奶油小蛋糕，温柔馥郁又充满鲜花气息。",
      img: "assets/images/hotel-pink-tulip.jpg",
    },
    {
      id: "sunset-balcony",
      num: "05",
      name: "落日橘海 · 微醺夜",
      tag: "露台烛光 · 落日度假",
      shortDesc: "琥珀色落日余晖洒进海景套房，露台双人烛光香槟缓缓微醺。",
      fullDesc:
        "通透海景露台摆好双人烛光小桌与冰桶香槟，晚风轻拂白纱帘，在橘子海日落余晖中慢慢举杯，享受松弛又私密的海滨假期。",
      img: "assets/images/hotel-sunset-balcony.jpg",
    },
    {
      id: "champagne-gold",
      num: "06",
      name: "暗夜鎏金 · 高定风",
      tag: "高空夜景 · 香槟玫瑰",
      shortDesc: "高空海湾夜景配香槟玫瑰与哑光鎏金气球，克制而隽永的高级感。",
      fullDesc:
        "高楼层海湾璀璨夜景作幕布，搭配暖琥珀氛围灯、水晶瓶香槟玫瑰花海与香槟金哑光气球，低调奢华中透出克制而隽永的心动仪式感。",
      img: "assets/images/hotel-champagne-gold.jpg",
    },
  ];

  const SPOTS = [
    {
      id: "love-post",
      num: "01",
      name: "爱情邮局 & 白灯塔",
      category: "海滨地标",
      bestTime: "傍晚日落",
      vibe: "寄明信片 · 情侣路灵魂地标",
      desc: "情侣路最经典的纯白灯塔，牵手吹海风，一起给未来的我们寄一封纪念日明信片。",
      img: "assets/images/zh-love-post.jpg",
    },
    {
      id: "opera-house",
      num: "02",
      name: "日月贝 · 大剧院",
      category: "夜景氛围",
      bestTime: "夜晚蓝调",
      vibe: "海岛歌剧院 · 绝美夜景",
      desc: "漫步野狸岛海滨栈道，看海岛上的珍珠贝壳在夜色与海面间流光溢彩，浪漫加倍。",
      img: "assets/images/zh-opera-house.jpg",
    },
    {
      id: "city-balcony",
      num: "03",
      name: "城市阳台 · 香炉湾",
      category: "海滨地标",
      bestTime: "午后日落",
      vibe: "山海栈道 · 橘子海晚霞",
      desc: "椰林、沙滩与临海木栈道同框，靠在观景平台看一场温柔的海上橘子日落。",
      img: "assets/images/zh-city-balcony.jpg",
    },
    {
      id: "shalan-camp",
      num: "04",
      name: "沙拦落日 · 旅拍营",
      category: "落日出片",
      bestTime: "黄昏 17:30",
      vibe: "珠海小阿那亚 · 电影感大片",
      desc: "孤独的树、纯白小屋、海边草坪与暖色串灯，随手定格宿命感满满的纪念日写真。",
      img: "assets/images/zh-shalan-camp.jpg",
    },
    {
      id: "guishan-island",
      num: "05",
      name: "桂山岛 · 蓝海度假",
      category: "海岛慢游",
      bestTime: "半日 / 过夜",
      vibe: "玻璃海 · 悬崖白房子",
      desc: "乘船逃离城市喧嚣，看湛蓝海面与白色海岛民宿，傍晚吃海鲜吹海风静静发呆。",
      img: "assets/images/zh-guishan-island.jpg",
    },
    {
      id: "jingshan-park",
      num: "06",
      name: "景山公园 · 缆车滑道",
      category: "海滨地标",
      bestTime: "晴朗午后",
      vibe: "俯瞰海岸线 · 轻松趣味",
      desc: "乘高空缆车将整条情侣路海岸线尽收眼底，再坐冲天滑道欢笑着掠过山风。",
      img: "assets/images/zh-jingshan-park.jpg",
    },
    {
      id: "chimelong-fireworks",
      num: "07",
      name: "长隆海洋 · 烟花秀",
      category: "夜景氛围",
      bestTime: "晚间 20:00",
      vibe: "鲸鲨馆牵手 · 海上烟花",
      desc: "白天在深海蓝色鲸鲨馆里依偎漫步，入夜于璀璨海上烟花盛放时许下纪念日心愿。",
      img: "assets/images/zh-chimelong-fireworks.jpg",
    },
    {
      id: "tangjiawan",
      num: "08",
      name: "唐家湾古镇 · 慢游",
      category: "落日出片",
      bestTime: "午后黄昏",
      vibe: "青石板老巷 · 院落咖啡",
      desc: "避开人潮逛青砖老巷与三角梅花墙，择一间安静的岭南院落咖啡馆慢慢聊聊天。",
      img: "assets/images/zh-tangjiawan.jpg",
    },
  ];

  const SPOT_CATEGORIES = ["全部", "海滨地标", "落日出片", "夜景氛围", "海岛慢游"];
  const WISH_CHIPS = [
    "拍很多好看合照",
    "海边烛光晚餐",
    "睡到自然醒不赶行程",
    "晚风里小酌微醺",
    "提前准备一束鲜花",
  ];

  const state = {
    hotelId: null,
    spotIds: [],
    note: "",
    activeCategory: "全部",
    orderCode: "",
    submittedAt: "",
    lightboxHotelId: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
  }

  function getBaseUrl() {
    const { origin, pathname } = window.location;
    if (origin && origin !== "null") {
      return `${origin}${pathname}`;
    }
    return window.location.href.split("?")[0].split("#")[0];
  }

  function getPickUrl() {
    const params = new URLSearchParams(window.location.search);
    const override = params.get("qrTarget");
    if (override && /^https?:\/\//i.test(override)) {
      return override;
    }
    return `${getBaseUrl()}?mode=pick`;
  }

  function getReceiptUrl() {
    const params = new URLSearchParams();
    params.set("mode", "receipt");
    if (state.hotelId) params.set("h", state.hotelId);
    if (state.spotIds.length) params.set("s", state.spotIds.join(","));
    if (state.note.trim()) params.set("n", state.note.trim());
    if (state.orderCode) params.set("c", state.orderCode);
    if (state.submittedAt) params.set("t", state.submittedAt);
    return `${getBaseUrl()}?${params.toString()}`;
  }

  function saveDraft() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          hotelId: state.hotelId,
          spotIds: state.spotIds,
          note: state.note,
          orderCode: state.orderCode,
          submittedAt: state.submittedAt,
        })
      );
    } catch (_) {}
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("zhuhai_anniversary_selection_v1");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.hotelId && HOTELS.some((h) => h.id === parsed.hotelId)) {
        state.hotelId = parsed.hotelId;
      }
      if (Array.isArray(parsed.spotIds)) {
        state.spotIds = parsed.spotIds.filter((id) => SPOTS.some((s) => s.id === id));
      }
      if (typeof parsed.note === "string") state.note = parsed.note;
      if (typeof parsed.orderCode === "string") state.orderCode = parsed.orderCode;
      if (typeof parsed.submittedAt === "string") state.submittedAt = parsed.submittedAt;
    } catch (_) {}
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function makeOrderCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `NO.${num}`;
  }

  // ==================== QR CODE RENDERING (HIGH CONTRAST PEARL & ESPRESSO) ====================
  function buildQrDataUrl(text, size) {
    const qr = window.qrcode(0, "H");
    qr.addData(text);
    qr.make();

    const count = qr.getModuleCount();
    const quiet = 4;
    const total = count + quiet * 2;
    const scale = Math.floor(size / total);
    const canvasSize = scale * total;

    const canvas = document.createElement("canvas");
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#FCF9F3";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Crisp espresso-obsidian modules for instant WeChat scanning
    ctx.fillStyle = "#1E1612";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          const x = (c + quiet) * scale;
          const y = (r + quiet) * scale;
          ctx.fillRect(x, y, scale, scale);
        }
      }
    }

    // Minimalist brushed-gold center heart seal (<6% area, well within H-level 30% ECC)
    const center = canvasSize / 2;
    const badgeR = Math.round(canvasSize * 0.102);

    ctx.fillStyle = "#FCF9F3";
    ctx.beginPath();
    ctx.arc(center, center, badgeR + 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#B8915E";
    ctx.lineWidth = Math.max(2, Math.round(canvasSize * 0.006));
    ctx.beginPath();
    ctx.arc(center, center, badgeR + 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#1E1612";
    ctx.beginPath();
    ctx.arc(center, center, badgeR - 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#E5C898";
    const s = badgeR * 0.5;
    ctx.save();
    ctx.translate(center, center + s * 0.1);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.65);
    ctx.bezierCurveTo(-s * 1.15, -s * 0.05, -s * 0.95, -s * 1.0, 0, -s * 0.32);
    ctx.bezierCurveTo(s * 0.95, -s * 1.0, s * 1.15, -s * 0.05, 0, s * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    return canvas.toDataURL("image/png");
  }

  function renderCoverQr() {
    const img = $("#qr-img");
    if (!img) return;
    img.src = buildQrDataUrl(getPickUrl(), 560);
  }

  // ==================== VIEW SWITCHING ====================
  function showView(viewId, updateUrlMode) {
    $$(".view").forEach((v) => v.classList.remove("is-active"));
    const target = $(`#${viewId}`);
    if (target) target.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (updateUrlMode === "cover") {
      try {
        window.history.replaceState({}, "", getBaseUrl());
      } catch (_) {}
    } else if (updateUrlMode === "pick") {
      try {
        window.history.replaceState({}, "", getPickUrl());
      } catch (_) {}
    } else if (updateUrlMode === "receipt") {
      try {
        window.history.replaceState({}, "", getReceiptUrl());
      } catch (_) {}
    }
  }

  // ==================== RENDER PICKER ====================
  function renderHotels() {
    const grid = $("#hotel-grid");
    grid.innerHTML = HOTELS.map((h) => {
      const selected = state.hotelId === h.id;
      return `
        <article
          class="hotel-card ${selected ? "is-selected" : ""}"
          data-hotel-id="${h.id}"
          role="radio"
          aria-checked="${selected}"
          tabindex="0"
        >
          <div class="hotel-media">
            <img src="${h.img}" alt="${h.name}" loading="eager" />
            <span class="hotel-index">${h.num}</span>
            <div class="hotel-check" aria-hidden="true">✓</div>
            <button class="hotel-zoom-btn" type="button" data-zoom-hotel="${h.id}">赏大图</button>
          </div>
          <div class="hotel-body">
            <div class="hotel-tag">${h.tag}</div>
            <h3 class="hotel-name">${h.name}</h3>
            <p class="hotel-desc">${h.shortDesc}</p>
          </div>
        </article>
      `;
    }).join("");

    const banner = $("#hotel-selected-banner");
    const chosen = HOTELS.find((h) => h.id === state.hotelId);
    if (chosen) {
      $("#hotel-selected-text").textContent = `已选宿夜布景 · ${chosen.name}`;
      banner.classList.add("is-visible");
    } else {
      banner.classList.remove("is-visible");
    }
  }

  function renderSpotFilters() {
    const container = $("#spot-filters");
    container.innerHTML = SPOT_CATEGORIES.map((cat) => {
      const count = cat === "全部" ? SPOTS.length : SPOTS.filter((s) => s.category === cat).length;
      const active = state.activeCategory === cat;
      return `
        <button
          class="filter-pill ${active ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${active}"
          data-cat="${cat}"
        >${cat} · ${count}</button>
      `;
    }).join("");
  }

  function renderSpots() {
    const list = $("#spot-list");
    const visible =
      state.activeCategory === "全部"
        ? SPOTS
        : SPOTS.filter((s) => s.category === state.activeCategory);

    list.innerHTML = visible
      .map((s) => {
        const selected = state.spotIds.includes(s.id);
        return `
          <article
            class="spot-card ${selected ? "is-selected" : ""}"
            data-spot-id="${s.id}"
            role="checkbox"
            aria-checked="${selected}"
            tabindex="0"
          >
            <div class="spot-thumb">
              <img src="${s.img}" alt="${s.name}" loading="eager" />
              <span class="spot-index">${s.num}</span>
              <span class="spot-cat-badge">${s.category}</span>
            </div>
            <div class="spot-content">
              <div>
                <div class="spot-top">
                  <h3 class="spot-name">${s.name}</h3>
                  <span class="spot-time">${s.bestTime}</span>
                </div>
                <p class="spot-desc">${s.desc}</p>
              </div>
              <div class="spot-bottom">
                <span class="spot-vibe">${s.vibe}</span>
                <span class="spot-toggle">${selected ? "✓ 已入单" : "+ 点选"}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const allSelected = state.spotIds.length === SPOTS.length;
    $("#btn-toggle-all-spots").textContent = allSelected ? "清空" : "全选";
  }

  function renderNoteChips() {
    $("#note-chips").innerHTML = WISH_CHIPS.map(
      (chip) => `<button class="note-chip" type="button" data-chip="${chip}">+ ${chip}</button>`
    ).join("");
    $("#wish-note").value = state.note;
  }

  function updateSummaryUI() {
    const hasHotel = Boolean(state.hotelId);
    const spotCount = state.spotIds.length;
    const hasNote = Boolean(state.note.trim());
    const chosenHotel = HOTELS.find((h) => h.id === state.hotelId);

    const tabHotel = $("#tab-hotel");
    const tabSpots = $("#tab-spots");
    const tabNote = $("#tab-note");
    $("#badge-hotel").textContent = hasHotel ? "已选" : "未选";
    $("#badge-spots").textContent = `${spotCount}处`;
    $("#badge-note").textContent = hasNote ? "已写" : "选填";

    tabHotel.classList.toggle("is-done", hasHotel);
    tabSpots.classList.toggle("is-done", spotCount > 0);
    tabNote.classList.toggle("is-done", hasNote);

    tabHotel.classList.toggle("is-current", !hasHotel);
    tabSpots.classList.toggle("is-current", hasHotel && spotCount === 0);
    tabNote.classList.toggle("is-current", hasHotel && spotCount > 0);

    $("#dock-counts").textContent = `布景 ${hasHotel ? 1 : 0}/1 · 漫游 ${spotCount} 处`;
    if (hasHotel && spotCount > 0) {
      $("#dock-sub").textContent = `已点「${chosenHotel.name.split(" · ")[0]}」与 ${spotCount} 处浪漫行程`;
    } else if (!hasHotel) {
      $("#dock-sub").textContent = "先择一款心仪宿夜布景";
    } else {
      $("#dock-sub").textContent = "再勾选想一起去的珠海地点";
    }
  }

  // ==================== RENDER RECEIPT ====================
  function renderReceipt() {
    const hotel = HOTELS.find((h) => h.id === state.hotelId) || HOTELS[0];
    const selectedSpots = state.spotIds
      .map((id) => SPOTS.find((s) => s.id === id))
      .filter(Boolean);

    if (!state.orderCode) state.orderCode = makeOrderCode();
    if (!state.submittedAt) state.submittedAt = formatNow();

    $("#receipt-meta").textContent = `${state.orderCode}  ·  ${state.submittedAt}`;

    $("#receipt-hotel").innerHTML = `
      <div class="receipt-hotel-media">
        <img class="receipt-hotel-img" src="${hotel.img}" alt="${hotel.name}" />
      </div>
      <div class="receipt-hotel-info">
        <div class="hotel-tag">${hotel.tag}</div>
        <h3 class="receipt-hotel-name">${hotel.name}</h3>
        <p class="receipt-hotel-desc">${hotel.fullDesc}</p>
      </div>
    `;

    $("#receipt-spot-count").textContent = String(selectedSpots.length);
    $("#receipt-spots").innerHTML = selectedSpots
      .map(
        (s, idx) => `
          <div class="receipt-spot-item">
            <span class="receipt-spot-num">${String(idx + 1).padStart(2, "0")}</span>
            <img class="receipt-spot-img" src="${s.img}" alt="${s.name}" />
            <div class="receipt-spot-info">
              <div class="receipt-spot-name">${s.name}</div>
              <div class="receipt-spot-sub">${s.category} · 建议时段 ${s.bestTime}</div>
            </div>
          </div>
        `
      )
      .join("");

    const noteClean = state.note.trim();
    if (noteClean) {
      $("#receipt-note-wrap").style.display = "block";
      $("#receipt-note").textContent = `“${noteClean}”`;
    } else {
      $("#receipt-note-wrap").style.display = "none";
    }
  }

  // ==================== CLIPBOARD HELPERS ====================
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch (_) {}

    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);

    if (ok) {
      showToast(successMsg);
    } else {
      $("#copy-fallback-text").value = text;
      $("#modal-copy").classList.add("is-open");
    }
  }

  function buildShareSummaryText() {
    const hotel = HOTELS.find((h) => h.id === state.hotelId);
    const spots = state.spotIds.map((id) => SPOTS.find((s) => s.id === id)).filter(Boolean);
    const lines = [
      "✦ 我们的珠海纪念日私享菜单 · 已落款",
      "",
      `Course I · 宿夜酒店布置（已锁定）：`,
      `· ${hotel ? hotel.name : "待定"}`,
      "",
      `Course II · 珠海浪漫漫游（共 ${spots.length} 处）：`,
      ...spots.map((s, i) => `${String(i + 1).padStart(2, "0")}. ${s.name}（${s.bestTime}）`),
    ];
    if (state.note.trim()) {
      lines.push("", `Course III · 私语小心愿：${state.note.trim()}`);
    }
    lines.push("", `查看完整图文典藏回执：`, getReceiptUrl());
    return lines.join("\n");
  }

  // ==================== LUXURY SHADOW POSTER GENERATORS ====================
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCornerBrackets(ctx, x, y, w, h, len, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
    ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
    ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
    ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
    ctx.restore();
  }

  async function openQrPosterModal() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const W = 900;
    const H = 1360;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Deep obsidian chiaroscuro background
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.14, 30, W * 0.5, H * 0.5, H * 0.85);
    bg.addColorStop(0, "#231B15");
    bg.addColorStop(0.55, "#120E0B");
    bg.addColorStop(1, "#090706");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle diagonal chiaroscuro shadow slats
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.46);
    for (let x = -900; x < 900; x += 170) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
      ctx.fillRect(x, -1000, 68, 2000);
      ctx.fillStyle = "rgba(225, 194, 145, 0.02)";
      ctx.fillRect(x + 76, -1000, 28, 2000);
    }
    ctx.restore();

    // Inner luxury dark-velvet card with shadow
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.78)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 20;
    roundRect(ctx, 56, 56, W - 112, H - 112, 34);
    const cardGrad = ctx.createLinearGradient(56, 56, 56, H - 56);
    cardGrad.addColorStop(0, "#1D1713");
    cardGrad.addColorStop(0.6, "#14100D");
    cardGrad.addColorStop(1, "#0F0C0A");
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.restore();

    // Outer & inner hairline champagne-gold frames
    ctx.save();
    roundRect(ctx, 56, 56, W - 112, H - 112, 34);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(215, 183, 133, 0.34)";
    ctx.stroke();

    roundRect(ctx, 78, 78, W - 156, H - 156, 22);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(215, 183, 133, 0.16)";
    ctx.stroke();
    ctx.restore();

    drawCornerBrackets(ctx, 94, 94, W - 188, H - 188, 28, "rgba(215, 183, 133, 0.52)", 1.5);

    ctx.textAlign = "center";

    // Italic English display header
    ctx.fillStyle = "#EBD2A7";
    ctx.font = 'italic 300 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Private Invitation", W / 2, 190);

    // Tracked English kicker
    ctx.fillStyle = "#C9A574";
    ctx.font = '400 20px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Z H U H A I   ·   A N N I V E R S A R Y   M E N U", W / 2, 236);

    // Delicate thin-serif Chinese title
    ctx.fillStyle = "#F3EADC";
    ctx.font = '300 48px "Noto Serif SC", "Songti SC", "STSong", serif';
    ctx.fillText("致 我 最 爱 的 人", W / 2, 326);
    ctx.fillText("珠 海 纪 念 日 私 享 菜 单", W / 2, 396);

    // Poetic subtitle
    ctx.fillStyle = "#9B8D7E";
    ctx.font = '300 24px "Noto Serif SC", "PingFang SC", serif';
    ctx.fillText("将纪念日的宿夜布景与海风行程，悉数交予你亲手点单", W / 2, 462);

    // Ambient warm spotlight behind QR sanctuary
    const halo = ctx.createRadialGradient(W / 2, 748, 40, W / 2, 748, 300);
    halo.addColorStop(0, "rgba(215, 183, 133, 0.18)");
    halo.addColorStop(1, "rgba(215, 183, 133, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(140, 480, 620, 540);

    // Pearl-ivory QR sanctuary with deep velvet shadow
    const qrDataUrl = buildQrDataUrl(getPickUrl(), 520);
    const qrImg = await loadImage(qrDataUrl);
    const boxSize = 448;
    const boxX = (W - boxSize) / 2;
    const boxY = 524;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 18;
    roundRect(ctx, boxX, boxY, boxSize, boxSize, 26);
    ctx.fillStyle = "#FCF9F3";
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRect(ctx, boxX, boxY, boxSize, boxSize, 26);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(215, 183, 133, 0.65)";
    ctx.stroke();
    ctx.restore();

    drawCornerBrackets(ctx, boxX + 12, boxY + 12, boxSize - 24, boxSize - 24, 20, "#A98657", 2);
    ctx.drawImage(qrImg, boxX + 26, boxY + 26, boxSize - 52, boxSize - 52);

    // Scan prompt
    ctx.fillStyle = "#EBD2A7";
    ctx.font = '300 26px "Noto Serif SC", "Songti SC", serif';
    ctx.fillText("微信长按识别二维码 · 翻开专属菜单", W / 2, 1044);

    // Fine-dining two-course hairline summary
    ctx.strokeStyle = "rgba(215, 183, 133, 0.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(136, 1094); ctx.lineTo(W - 136, 1094);
    ctx.moveTo(136, 1196); ctx.lineTo(W - 136, 1196);
    ctx.moveTo(W / 2, 1114); ctx.lineTo(W / 2, 1176);
    ctx.stroke();

    ctx.fillStyle = "#D7B785";
    ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Course I", W * 0.31, 1134);
    ctx.fillText("Course II", W * 0.69, 1134);

    ctx.fillStyle = "#D5C7B5";
    ctx.font = '300 23px "Noto Serif SC", "Songti SC", serif';
    ctx.fillText("宿夜布景 · 六选一", W * 0.31, 1172);
    ctx.fillText("珠海漫游 · 八处多选", W * 0.69, 1172);

    ctx.fillStyle = "#6E6155";
    ctx.font = '400 17px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("✦   R E S E R V E D   E X C L U S I V E L Y   F O R   Y O U   ✦", W / 2, 1252);

    showPosterModal(canvas.toDataURL("image/png"), "私享邀请卡海报已生成", "zhuhai-anniversary-qr.png");
  }

  async function openReceiptPosterModal() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const hotel = HOTELS.find((h) => h.id === state.hotelId) || HOTELS[0];
    const spots = state.spotIds.map((id) => SPOTS.find((s) => s.id === id)).filter(Boolean);
    const hasNote = Boolean(state.note.trim());

    const W = 900;
    const spotRowH = 66;
    const H = 860 + spots.length * spotRowH + (hasNote ? 136 : 0) + 120;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0D0B09";
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.78)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 16;
    roundRect(ctx, 44, 44, W - 88, H - 88, 32);
    const cardGrad = ctx.createLinearGradient(44, 44, 44, H - 44);
    cardGrad.addColorStop(0, "#1E1814");
    cardGrad.addColorStop(1, "#120E0B");
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRect(ctx, 44, 44, W - 88, H - 88, 32);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(215, 183, 133, 0.4)";
    ctx.stroke();
    roundRect(ctx, 64, 64, W - 128, H - 128, 22);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(215, 183, 133, 0.14)";
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = "center";
    ctx.fillStyle = "#EBD2A7";
    ctx.font = 'italic 300 50px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Confirmed", W / 2, 130);

    ctx.fillStyle = "#F3EADC";
    ctx.font = '300 40px "Noto Serif SC", "Songti SC", serif';
    ctx.fillText("珠 海 纪 念 日 典 藏 约 定", W / 2, 194);

    ctx.fillStyle = "#9B8D7E";
    ctx.font = '400 20px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`${state.orderCode}   ·   ${state.submittedAt}`, W / 2, 236);

    // Dashed gold divider
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(215, 183, 133, 0.34)";
    ctx.beginPath();
    ctx.moveTo(86, 268);
    ctx.lineTo(W - 86, 268);
    ctx.stroke();
    ctx.restore();

    // Course I
    let y = 318;
    ctx.textAlign = "left";
    ctx.fillStyle = "#D7B785";
    ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Course I", 88, y);
    ctx.fillStyle = "#C8B9A6";
    ctx.font = '300 22px "Noto Serif SC", serif';
    ctx.fillText("·  宿夜布景（已预留）", 184, y);
    y += 24;

    try {
      const hotelImg = await loadImage(hotel.img);
      const imgW = W - 176;
      const imgH = 340;
      ctx.save();
      roundRect(ctx, 88, y, imgW, imgH, 20);
      ctx.clip();
      const imgRatio = hotelImg.width / hotelImg.height;
      const boxRatio = imgW / imgH;
      let sx = 0, sy = 0, sw = hotelImg.width, sh = hotelImg.height;
      if (imgRatio > boxRatio) {
        sw = hotelImg.height * boxRatio;
        sx = (hotelImg.width - sw) / 2;
      } else {
        sh = hotelImg.width / boxRatio;
        sy = (hotelImg.height - sh) / 2;
      }
      ctx.drawImage(hotelImg, sx, sy, sw, sh, 88, y, imgW, imgH);
      const fade = ctx.createLinearGradient(0, y + imgH * 0.45, 0, y + imgH);
      fade.addColorStop(0, "rgba(18, 14, 11, 0)");
      fade.addColorStop(1, "rgba(18, 14, 11, 0.88)");
      ctx.fillStyle = fade;
      ctx.fillRect(88, y, imgW, imgH);
      ctx.restore();
      y += imgH + 34;
    } catch (_) {
      y += 20;
    }

    ctx.fillStyle = "#F3EADC";
    ctx.font = '400 30px "Noto Serif SC", "Songti SC", serif';
    ctx.fillText(hotel.name, 88, y);
    y += 34;
    ctx.fillStyle = "#9B8D7E";
    ctx.font = '300 21px "Noto Serif SC", "PingFang SC", serif';
    ctx.fillText(hotel.shortDesc, 88, y);

    // Course II
    y += 60;
    ctx.fillStyle = "#D7B785";
    ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Course II", 88, y);
    ctx.fillStyle = "#C8B9A6";
    ctx.font = '300 22px "Noto Serif SC", serif';
    ctx.fillText(`·  珠海漫游清单（共 ${spots.length} 处）`, 194, y);
    y += 24;

    spots.forEach((s, i) => {
      ctx.save();
      roundRect(ctx, 88, y, W - 176, 54, 12);
      ctx.fillStyle = "rgba(255, 246, 232, 0.035)";
      ctx.fill();
      ctx.strokeStyle = "rgba(215, 183, 133, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#D7B785";
      ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(String(i + 1).padStart(2, "0"), 112, y + 35);

      ctx.fillStyle = "#F3EADC";
      ctx.font = '300 23px "Noto Serif SC", "Songti SC", serif';
      ctx.fillText(s.name, 160, y + 35);

      ctx.textAlign = "right";
      ctx.fillStyle = "#9B8D7E";
      ctx.font = '300 19px "Noto Serif SC", "PingFang SC", serif';
      ctx.fillText(`${s.category} · ${s.bestTime}`, W - 110, y + 35);
      ctx.textAlign = "left";

      y += spotRowH;
    });

    if (hasNote) {
      y += 28;
      ctx.fillStyle = "#D7B785";
      ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText("Course III", 88, y);
      ctx.fillStyle = "#C8B9A6";
      ctx.font = '300 22px "Noto Serif SC", serif';
      ctx.fillText("·  私语小心愿", 204, y);
      y += 20;

      ctx.save();
      roundRect(ctx, 88, y, W - 176, 78, 14);
      ctx.fillStyle = "rgba(215, 183, 133, 0.06)";
      ctx.fill();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(215, 183, 133, 0.34)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#EBD2A7";
      ctx.font = '300 22px "Noto Serif SC", serif';
      const noteText = state.note.trim().slice(0, 34);
      ctx.fillText(`“${noteText}${state.note.trim().length > 34 ? "…" : ""}”`, 112, y + 48);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#6E6155";
    ctx.font = '300 19px "Noto Serif SC", serif';
    ctx.fillText("✦  期待与你共赴这场山海浪漫纪念日  ✦", W / 2, H - 84);

    showPosterModal(canvas.toDataURL("image/png"), "典藏行程海报已生成", `zhuhai-anniversary-${state.orderCode}.png`);
  }

  function showPosterModal(dataUrl, title, filename) {
    $("#poster-modal-title").textContent = title;
    $("#poster-preview-img").src = dataUrl;
    const dl = $("#poster-download");
    dl.href = dataUrl;
    dl.download = filename;
    $("#modal-poster").classList.add("is-open");
  }

  // ==================== SOFT GOLD PETAL CELEBRATION ====================
  function launchConfetti() {
    const canvas = $("#confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#EBD2A7", "#C8A16B", "#CF908D", "#F3EADC", "#9E7A4B"];
    const pieces = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 4 + Math.random() * 5,
      h: 7 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 2.0 + Math.random() * 2.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.12,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.9,
    }));

    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (frames > 80) p.alpha = Math.max(0, p.alpha - 0.02);
        if (p.alpha > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive && frames < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(hotelId) {
    const h = HOTELS.find((item) => item.id === hotelId);
    if (!h) return;
    state.lightboxHotelId = h.id;
    $("#lb-img").src = h.img;
    $("#lb-img").alt = h.name;
    $("#lb-tag").textContent = `${h.num} · ${h.tag}`;
    $("#lb-title").textContent = h.name;
    $("#lb-desc").textContent = h.fullDesc;
    $("#lb-pick").textContent = state.hotelId === h.id ? "✓ 已选此款布景" : "选定此款布景";
    $("#modal-lightbox").classList.add("is-open");
  }

  function closeModals() {
    $$(".modal-backdrop").forEach((m) => m.classList.remove("is-open"));
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    $("#btn-enter-pick").addEventListener("click", () => {
      showView("view-picker", "pick");
    });

    $("#btn-qr-poster").addEventListener("click", () => {
      openQrPosterModal().catch(() => showToast("海报生成失败，请重试"));
    });

    $("#btn-copy-cover").addEventListener("click", () => {
      copyText(
        `致我最爱的人 · 珠海纪念日私享菜单已备好，点开择一款心仪布景与浪漫行程：\n${getBaseUrl()}`,
        "已复制邀请链接，去微信发给她吧"
      );
    });

    $("#btn-back-cover").addEventListener("click", () => {
      renderCoverQr();
      showView("view-cover", "cover");
    });

    $("#btn-reset-pick").addEventListener("click", () => {
      state.hotelId = null;
      state.spotIds = [];
      state.note = "";
      state.orderCode = "";
      state.submittedAt = "";
      $("#wish-note").value = "";
      saveDraft();
      renderHotels();
      renderSpots();
      updateSummaryUI();
      showToast("已清空当前菜单选择");
    });

    $$(".step-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".step-tab").forEach((t) => t.classList.remove("is-current"));
        btn.classList.add("is-current");
        const target = $(btn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    $("#hotel-grid").addEventListener("click", (e) => {
      const zoomBtn = e.target.closest("[data-zoom-hotel]");
      if (zoomBtn) {
        e.stopPropagation();
        openLightbox(zoomBtn.dataset.zoomHotel);
        return;
      }
      const card = e.target.closest("[data-hotel-id]");
      if (!card) return;
      state.hotelId = card.dataset.hotelId;
      saveDraft();
      renderHotels();
      updateSummaryUI();
      const chosen = HOTELS.find((h) => h.id === state.hotelId);
      if (chosen) showToast(`已选宿夜布景 · ${chosen.name.split(" · ")[0]}`);
    });

    $("#spot-filters").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-cat]");
      if (!pill) return;
      state.activeCategory = pill.dataset.cat;
      renderSpotFilters();
      renderSpots();
    });

    $("#btn-toggle-all-spots").addEventListener("click", () => {
      if (state.spotIds.length === SPOTS.length) {
        state.spotIds = [];
        showToast("已清空珠海漫游地点");
      } else {
        state.spotIds = SPOTS.map((s) => s.id);
        showToast(`已将全部 ${SPOTS.length} 处浪漫去处加入菜单`);
      }
      saveDraft();
      renderSpots();
      updateSummaryUI();
    });

    $("#spot-list").addEventListener("click", (e) => {
      const card = e.target.closest("[data-spot-id]");
      if (!card) return;
      const id = card.dataset.spotId;
      const idx = state.spotIds.indexOf(id);
      if (idx >= 0) {
        state.spotIds.splice(idx, 1);
      } else {
        state.spotIds.push(id);
      }
      saveDraft();
      renderSpots();
      updateSummaryUI();
    });

    $("#note-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (!chip) return;
      const text = chip.dataset.chip;
      const current = $("#wish-note").value.trim();
      if (!current.includes(text)) {
        const next = current ? `${current}、${text}` : text;
        $("#wish-note").value = next.slice(0, 120);
        state.note = $("#wish-note").value;
        saveDraft();
        updateSummaryUI();
      }
    });

    $("#wish-note").addEventListener("input", (e) => {
      state.note = e.target.value;
      saveDraft();
      updateSummaryUI();
    });

    $("#btn-submit").addEventListener("click", () => {
      if (!state.hotelId) {
        $("#section-hotel").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast("请先择一款心仪的宿夜布景");
        return;
      }
      if (state.spotIds.length === 0) {
        $("#section-spots").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast("请至少勾选一处想去的珠海地点");
        return;
      }
      state.orderCode = makeOrderCode();
      state.submittedAt = formatNow();
      saveDraft();
      renderReceipt();
      showView("view-receipt", "receipt");
      launchConfetti();
      showToast("纪念日私享约定已落款");
    });

    $("#btn-copy-result").addEventListener("click", () => {
      copyText(buildShareSummaryText(), "已复制菜单结果，去微信发给老公吧");
    });

    $("#btn-copy-result-link").addEventListener("click", () => {
      copyText(getReceiptUrl(), "已复制典藏回执链接");
    });

    $("#btn-save-receipt-poster").addEventListener("click", () => {
      openReceiptPosterModal().catch(() => showToast("海报生成失败，请重试"));
    });

    $("#btn-edit-choice").addEventListener("click", () => {
      renderHotels();
      renderSpots();
      updateSummaryUI();
      showView("view-picker", "pick");
    });

    $("#btn-receipt-to-cover").addEventListener("click", () => {
      renderCoverQr();
      showView("view-cover", "cover");
    });

    $("#lb-close").addEventListener("click", closeModals);
    $("#lb-pick").addEventListener("click", () => {
      if (state.lightboxHotelId) {
        state.hotelId = state.lightboxHotelId;
        saveDraft();
        renderHotels();
        updateSummaryUI();
        closeModals();
        const chosen = HOTELS.find((h) => h.id === state.hotelId);
        if (chosen) showToast(`已选定宿夜布景 · ${chosen.name.split(" · ")[0]}`);
      }
    });

    $("#poster-close").addEventListener("click", closeModals);
    $("#copy-modal-close").addEventListener("click", closeModals);

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModals();
      });
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    loadDraft();

    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    const hash = window.location.hash.replace("#", "");

    if (mode === "poster-card") {
      document.body.classList.add("poster-card-mode");
    }

    if (mode === "receipt") {
      const h = params.get("h");
      const s = params.get("s");
      const n = params.get("n");
      const c = params.get("c");
      const t = params.get("t");
      if (h && HOTELS.some((item) => item.id === h)) {
        state.hotelId = h;
      }
      if (s) {
        const parsedSpots = s.split(",").filter((id) => SPOTS.some((item) => item.id === id));
        if (parsedSpots.length) state.spotIds = parsedSpots;
      }
      if (n !== null) state.note = n;
      if (c) state.orderCode = c;
      if (t) state.submittedAt = t;
    }

    renderCoverQr();
    renderHotels();
    renderSpotFilters();
    renderSpots();
    renderNoteChips();
    updateSummaryUI();
    bindEvents();

    if (mode === "receipt" && state.hotelId && state.spotIds.length > 0) {
      renderReceipt();
      showView("view-receipt");
    } else if (mode === "pick" || hash === "pick") {
      showView("view-picker");
    } else {
      showView("view-cover");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

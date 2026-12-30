(function () {
  "use strict";

  const STORAGE_KEY = "zhuhai_anniversary_selection_v1";

  const HOTELS = [
    {
      id: "rose-candle",
      name: "玫瑰烛海 · 浪漫夜",
      tag: "红玫瑰 · 暖金烛光",
      shortDesc: "满床红玫瑰花瓣配暖光烛路，落地窗外海湾夜色，仪式感拉满。",
      fullDesc:
        "以深红玫瑰花瓣点缀大床与地面，配柔和暖金色电子蜡烛光路与海景落地窗暮色。推门瞬间就是电影里最经典的心动纪念日场景。",
      img: "assets/images/hotel-rose-candle.jpg",
    },
    {
      id: "cream-balloon",
      name: "奶白气球 · 法式风",
      tag: "奶白香槟 · 温柔治愈",
      shortDesc: "奶白与香槟金飘空气球缀满屋顶，垂落丝带与白玫瑰，超好拍。",
      fullDesc:
        "奶油白、珍珠白与香槟金氦气球轻盈飘满天花板，丝带随光轻垂，搭配床头微光串灯与白玫瑰花束，明亮温柔又高级出片。",
      img: "assets/images/hotel-cream-balloon.jpg",
    },
    {
      id: "starry-canopy",
      name: "星河纱幔 · 梦幻夜",
      tag: "星光纱幔 · 蓝调海景",
      shortDesc: "轻盈白纱床幔缠绕星光串灯，蓝调海景配香槟，童话般温柔。",
      fullDesc:
        "轻透白纱床幔缠绕点点暖色星光灯串，床畔备好冰镇香槟双杯，窗外是静谧蓝调海天一色，把一整片星空搬进房间。",
      img: "assets/images/hotel-starry-canopy.jpg",
    },
    {
      id: "pink-tulip",
      name: "粉郁花境 · 花园梦",
      tag: "粉郁金香 · 奶油蛋糕",
      shortDesc: "浅粉郁金香与玫瑰花艺簇拥，丝绒蝴蝶结配精致小蛋糕。",
      fullDesc:
        "盛放的浅粉郁金香、浅粉玫瑰与白洋桔梗环绕床畔，点缀烟粉色丝绒蝴蝶结与定制奶油小蛋糕，甜美浪漫又充满鲜花清香。",
      img: "assets/images/hotel-pink-tulip.jpg",
    },
    {
      id: "sunset-balcony",
      name: "落日橘海 · 微醺夜",
      tag: "阳台烛光 · 落日度假",
      shortDesc: "琥珀色落日余晖洒进海景套房，露台双人烛光香槟微醺。",
      fullDesc:
        "通透海景露台摆好双人烛光小桌与冰桶香槟，微风拂动白纱帘，在橘子海日落余晖中慢慢举杯，享受松弛又浪漫的海滨假期。",
      img: "assets/images/hotel-sunset-balcony.jpg",
    },
    {
      id: "champagne-gold",
      name: "暗夜鎏金 · 高定风",
      tag: "高空夜景 · 香槟玫瑰",
      shortDesc: "高空海湾夜景配香槟玫瑰与质感金白气球，低调奢华质感。",
      fullDesc:
        "高楼层海湾璀璨夜景作幕布，搭配暖琥珀氛围灯、水晶瓶香槟玫瑰花海与香槟金哑光气球，高级克制又不失心动纪念日仪式感。",
      img: "assets/images/hotel-champagne-gold.jpg",
    },
  ];

  const SPOTS = [
    {
      id: "love-post",
      name: "爱情邮局 & 白灯塔",
      category: "海滨地标",
      bestTime: "傍晚日落",
      vibe: "寄明信片 · 情侣路灵魂地标",
      desc: "情侣路最经典的纯白灯塔，牵手吹海风，一起给未来的我们寄一封纪念日明信片。",
      img: "assets/images/zh-love-post.jpg",
    },
    {
      id: "opera-house",
      name: "日月贝 · 大剧院",
      category: "夜景氛围",
      bestTime: "夜晚蓝调",
      vibe: "海岛歌剧院 · 绝美夜景",
      desc: "漫步野狸岛海滨栈道，看海岛上的珍珠贝壳在夜色与海面间流光溢彩，浪漫加倍。",
      img: "assets/images/zh-opera-house.jpg",
    },
    {
      id: "city-balcony",
      name: "城市阳台 · 香炉湾",
      category: "海滨地标",
      bestTime: "午后日落",
      vibe: "山海栈道 · 橘子海晚霞",
      desc: "椰林、沙滩与临海木栈道同框，靠在观景平台看一场温柔的海上橘子日落。",
      img: "assets/images/zh-city-balcony.jpg",
    },
    {
      id: "shalan-camp",
      name: "沙拦落日 · 旅拍营",
      category: "落日出片",
      bestTime: "黄昏17:30",
      vibe: "珠海小阿那亚 · 电影感大片",
      desc: "孤独的树、纯白小屋、海边草坪与暖色串灯，随手一拍都是宿命感满满的纪念日写真。",
      img: "assets/images/zh-shalan-camp.jpg",
    },
    {
      id: "guishan-island",
      name: "桂山岛 · 蓝海度假",
      category: "海岛慢游",
      bestTime: "半日/过夜",
      vibe: "玻璃海 · 悬崖白房子",
      desc: "乘船逃离城市喧嚣，看湛蓝海面与白色海岛民宿，傍晚吃海鲜吹海风发呆。",
      img: "assets/images/zh-guishan-island.jpg",
    },
    {
      id: "jingshan-park",
      name: "景山公园 · 缆车滑道",
      category: "海滨地标",
      bestTime: "晴朗午后",
      vibe: "俯瞰海岸线 · 双倍开心",
      desc: "坐高空缆车把整条情侣路海岸线尽收眼底，再坐冲天滑道欢笑着冲下山坡。",
      img: "assets/images/zh-jingshan-park.jpg",
    },
    {
      id: "chimelong-fireworks",
      name: "长隆海洋 · 烟花秀",
      category: "夜景氛围",
      bestTime: "晚间20:00",
      vibe: "鲸鲨馆牵手 · 海上烟花",
      desc: "白天在深海蓝色鲸鲨馆里依偎漫步，晚上在璀璨烟花盛放时许下纪念日愿望。",
      img: "assets/images/zh-chimelong-fireworks.jpg",
    },
    {
      id: "tangjiawan",
      name: "唐家湾古镇 · 慢游",
      category: "落日出片",
      bestTime: "午后黄昏",
      vibe: "青石板老巷 · 院落咖啡",
      desc: "避开人潮逛青砖老巷与三角梅花墙，找一家安静的岭南院落咖啡馆慢慢聊聊天。",
      img: "assets/images/zh-tangjiawan.jpg",
    },
  ];

  const SPOT_CATEGORIES = ["全部", "海滨地标", "落日出片", "夜景氛围", "海岛慢游"];
  const WISH_CHIPS = [
    "拍很多好看合照",
    "海边烛光晚餐",
    "睡到自然醒不赶行程",
    "想喝微醺小酒",
    "提前准备一束花",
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

  // DOM helpers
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
      const raw = localStorage.getItem(STORAGE_KEY);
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
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function makeOrderCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `ZH-LOVE-${num}`;
  }

  // ==================== QR CODE RENDERING ====================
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

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw modules with subtle rounded feel for crisp scanability
    ctx.fillStyle = "#2C211E";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          const x = (c + quiet) * scale;
          const y = (r + quiet) * scale;
          ctx.fillRect(x, y, scale, scale);
        }
      }
    }

    // Tasteful small heart seal in center (<6% area, well within H-level 30% ECC)
    const center = canvasSize / 2;
    const badgeR = Math.round(canvasSize * 0.105);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(center, center, badgeR + 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#D56E75";
    ctx.beginPath();
    ctx.arc(center, center, badgeR, 0, Math.PI * 2);
    ctx.fill();

    // Draw crisp white heart vector
    ctx.fillStyle = "#FFFFFF";
    const s = badgeR * 0.56;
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
    img.src = buildQrDataUrl(getPickUrl(), 520);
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
            <div class="hotel-check" aria-hidden="true">✓</div>
            <button class="hotel-zoom-btn" type="button" data-zoom-hotel="${h.id}">🔍 大图</button>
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
      $("#hotel-selected-text").textContent = `已选布置：「${chosen.name}」`;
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
        >${cat} (${count})</button>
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
                <span class="spot-toggle">${selected ? "✓ 已加入" : "+ 想去"}</span>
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
    const chosenHotel = HOTELS.find((h) => h.id === state.hotelId);

    const tabHotel = $("#tab-hotel");
    const tabSpots = $("#tab-spots");
    $("#badge-hotel").textContent = hasHotel ? "已选 1/1" : "未选";
    $("#badge-spots").textContent = `${spotCount} 处`;
    tabHotel.classList.toggle("is-done", hasHotel);
    tabSpots.classList.toggle("is-done", spotCount > 0);
    tabHotel.classList.toggle("is-current", !hasHotel);
    tabSpots.classList.toggle("is-current", hasHotel);

    $("#dock-counts").textContent = `布置 ${hasHotel ? 1 : 0}/1 · 珠海 ${spotCount} 处`;
    if (hasHotel && spotCount > 0) {
      $("#dock-sub").textContent = `已选「${chosenHotel.name.split(" · ")[0]}」等 ${spotCount} 处行程`;
    } else if (!hasHotel) {
      $("#dock-sub").textContent = "先选 1 款纪念日酒店布置哦";
    } else {
      $("#dock-sub").textContent = "再挑几个想一起去的珠海地点吧";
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

    $("#receipt-meta").textContent = `约定编号 ${state.orderCode} · ${state.submittedAt}`;

    $("#receipt-hotel").innerHTML = `
      <img class="receipt-hotel-img" src="${hotel.img}" alt="${hotel.name}" />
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
            <span class="receipt-spot-num">${idx + 1}</span>
            <img class="receipt-spot-img" src="${s.img}" alt="${s.name}" />
            <div class="receipt-spot-info">
              <div class="receipt-spot-name">${s.name}</div>
              <div class="receipt-spot-sub">${s.category} · 推荐时段：${s.bestTime}</div>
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

    // Legacy execCommand fallback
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
      "💌 我们的珠海纪念日点单结果来啦！",
      "",
      `🕯️ 纪念日酒店布置（多选一）：`,
      `· ${hotel ? hotel.name : "待定"}`,
      "",
      `🌊 珠海想去打卡的地方（共 ${spots.length} 处）：`,
      ...spots.map((s, i) => `${i + 1}. ${s.name}（${s.bestTime}）`),
    ];
    if (state.note.trim()) {
      lines.push("", `✨ 给老公的小心愿：${state.note.trim()}`);
    }
    lines.push("", `🔗 点击查看我的完整图文回执：`, getReceiptUrl());
    return lines.join("\n");
  }

  // ==================== POSTER GENERATORS ====================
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

  async function openQrPosterModal() {
    const W = 900;
    const H = 1280;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Warm ivory background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#FCF8F2");
    bg.addColorStop(1, "#F5ECE2");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Inner card
    ctx.save();
    roundRect(ctx, 56, 56, W - 112, H - 112, 42);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(196, 149, 106, 0.38)";
    ctx.stroke();
    ctx.restore();

    // Inner hairline frame
    ctx.save();
    roundRect(ctx, 80, 80, W - 160, H - 160, 30);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(196, 149, 106, 0.22)";
    ctx.stroke();
    ctx.restore();

    // Header kicker
    ctx.fillStyle = "#A5774D";
    ctx.font = '600 22px "PingFang SC", -apple-system, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("OUR ANNIVERSARY · ZHUHAI", W / 2, 165);

    // Main title
    ctx.fillStyle = "#2C211E";
    ctx.font = '700 54px "Songti SC", "STSong", Georgia, serif';
    ctx.fillText("亲爱的，扫一扫开启", W / 2, 260);
    ctx.fillText("我们的珠海纪念日", W / 2, 334);

    // Subtitle
    ctx.fillStyle = "#76645E";
    ctx.font = '400 26px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText("把纪念日房间布置和珠海浪漫行程，交给你来点单", W / 2, 405);

    // QR frame
    const qrDataUrl = buildQrDataUrl(getPickUrl(), 480);
    const qrImg = await loadImage(qrDataUrl);
    const boxSize = 460;
    const boxX = (W - boxSize) / 2;
    const boxY = 470;

    ctx.save();
    roundRect(ctx, boxX, boxY, boxSize, boxSize, 32);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(196, 149, 106, 0.45)";
    ctx.stroke();
    ctx.restore();

    ctx.drawImage(qrImg, boxX + 26, boxY + 26, boxSize - 52, boxSize - 52);

    // Bottom hints
    ctx.fillStyle = "#BE545C";
    ctx.font = '600 27px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText("微信长按识别二维码 · 立即开启点单", W / 2, 1005);

    // Feature pills
    ctx.fillStyle = "#5F4D47";
    ctx.font = '500 24px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText("① 纪念日酒店布置 6 选 1     ·     ② 珠海浪漫地点 8 处多选", W / 2, 1078);

    ctx.fillStyle = "#A29089";
    ctx.font = '500 18px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText("RESERVED EXCLUSIVELY FOR MY FAVORITE PERSON", W / 2, 1152);

    showPosterModal(canvas.toDataURL("image/png"), "纪念日扫码海报已生成", "zhuhai-anniversary-qr.png");
  }

  async function openReceiptPosterModal() {
    const hotel = HOTELS.find((h) => h.id === state.hotelId) || HOTELS[0];
    const spots = state.spotIds.map((id) => SPOTS.find((s) => s.id === id)).filter(Boolean);
    const hasNote = Boolean(state.note.trim());

    const W = 900;
    const spotRowH = 66;
    const H = 820 + spots.length * spotRowH + (hasNote ? 130 : 0) + 120;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#FBF7F2";
    ctx.fillRect(0, 0, W, H);

    // Main ticket card
    ctx.save();
    roundRect(ctx, 44, 44, W - 88, H - 88, 36);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(196, 149, 106, 0.42)";
    ctx.stroke();
    ctx.restore();

    // Header gradient bar
    ctx.save();
    roundRect(ctx, 44, 44, W - 88, 200, 36);
    ctx.clip();
    const g = ctx.createLinearGradient(44, 44, W - 44, 244);
    g.addColorStop(0, "#3C2925");
    g.addColorStop(1, "#8A5649");
    ctx.fillStyle = g;
    ctx.fillRect(44, 44, W - 88, 200);
    ctx.restore();

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(253, 246, 238, 0.85)";
    ctx.font = '600 20px "PingFang SC", sans-serif';
    ctx.fillText("✦ ANNIVERSARY CONFIRMED · 珠海纪念日约定 ✦", W / 2, 112);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 44px "Songti SC", "STSong", Georgia, serif';
    ctx.fillText("我们的纪念日专属行程单", W / 2, 174);

    ctx.fillStyle = "rgba(253, 246, 238, 0.78)";
    ctx.font = '400 20px "PingFang SC", sans-serif';
    ctx.fillText(`约定编号 ${state.orderCode}  ·  ${state.submittedAt}`, W / 2, 218);

    // Section 1: Hotel
    let y = 292;
    ctx.textAlign = "left";
    ctx.fillStyle = "#A5774D";
    ctx.font = '700 22px "PingFang SC", sans-serif';
    ctx.fillText("01 · 纪念日酒店布置（已锁定）", 84, y);
    y += 24;

    try {
      const hotelImg = await loadImage(hotel.img);
      const imgW = W - 168;
      const imgH = 340;
      ctx.save();
      roundRect(ctx, 84, y, imgW, imgH, 24);
      ctx.clip();
      // Center-crop draw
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
      ctx.drawImage(hotelImg, sx, sy, sw, sh, 84, y, imgW, imgH);
      ctx.restore();
      y += imgH + 34;
    } catch (_) {
      y += 20;
    }

    ctx.fillStyle = "#2C211E";
    ctx.font = '700 32px "Songti SC", "STSong", Georgia, serif';
    ctx.fillText(hotel.name, 84, y);
    y += 32;
    ctx.fillStyle = "#76645E";
    ctx.font = '400 22px "PingFang SC", sans-serif';
    ctx.fillText(hotel.shortDesc, 84, y);

    // Section 2: Spots
    y += 58;
    ctx.fillStyle = "#A5774D";
    ctx.font = '700 22px "PingFang SC", sans-serif';
    ctx.fillText(`02 · 珠海浪漫打卡清单（共 ${spots.length} 处）`, 84, y);
    y += 22;

    spots.forEach((s, i) => {
      ctx.save();
      roundRect(ctx, 84, y, W - 168, 54, 14);
      ctx.fillStyle = "#FAF5EF";
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#BE545C";
      ctx.font = '700 22px "PingFang SC", sans-serif';
      ctx.fillText(`${String(i + 1).padStart(2, "0")}`, 106, y + 35);

      ctx.fillStyle = "#2C211E";
      ctx.font = '600 24px "PingFang SC", sans-serif';
      ctx.fillText(s.name, 154, y + 35);

      ctx.textAlign = "right";
      ctx.fillStyle = "#8C766E";
      ctx.font = '500 20px "PingFang SC", sans-serif';
      ctx.fillText(`${s.category} · ${s.bestTime}`, W - 106, y + 35);
      ctx.textAlign = "left";

      y += spotRowH;
    });

    if (hasNote) {
      y += 26;
      ctx.fillStyle = "#A5774D";
      ctx.font = '700 22px "PingFang SC", sans-serif';
      ctx.fillText("03 · 给老公的小心愿", 84, y);
      y += 18;

      ctx.save();
      roundRect(ctx, 84, y, W - 168, 76, 16);
      ctx.fillStyle = "#FFF8F6";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(213, 110, 117, 0.35)";
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#2C211E";
      ctx.font = '500 23px "PingFang SC", sans-serif';
      const noteText = state.note.trim().slice(0, 34);
      ctx.fillText(`“${noteText}${state.note.trim().length > 34 ? "…" : ""}”`, 108, y + 46);
      y += 96;
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#A29089";
    ctx.font = '500 20px "PingFang SC", sans-serif';
    ctx.fillText("期待和你一起奔赴这场珠海浪漫纪念日 ♥", W / 2, H - 82);

    showPosterModal(canvas.toDataURL("image/png"), "纪念日行程海报已生成", `zhuhai-anniversary-${state.orderCode}.png`);
  }

  function showPosterModal(dataUrl, title, filename) {
    $("#poster-modal-title").textContent = title;
    $("#poster-preview-img").src = dataUrl;
    const dl = $("#poster-download");
    dl.href = dataUrl;
    dl.download = filename;
    $("#modal-poster").classList.add("is-open");
  }

  // ==================== CONFETTI CELEBRATION ====================
  function launchConfetti() {
    const canvas = $("#confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#D56E75", "#C4956A", "#F2C6C2", "#E8C39E", "#6F9A8D"];
    const pieces = Array.from({ length: 56 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 9 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.6 + Math.random() * 3.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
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
        if (frames > 75) p.alpha = Math.max(0, p.alpha - 0.025);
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
      if (alive && frames < 140) {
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
    $("#lb-tag").textContent = h.tag;
    $("#lb-title").textContent = h.name;
    $("#lb-desc").textContent = h.fullDesc;
    $("#lb-pick").textContent = state.hotelId === h.id ? "✓ 已选这款布置" : "就选这款布置";
    $("#modal-lightbox").classList.add("is-open");
  }

  function closeModals() {
    $$(".modal-backdrop").forEach((m) => m.classList.remove("is-open"));
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Cover actions
    $("#btn-enter-pick").addEventListener("click", () => {
      showView("view-picker", "pick");
    });

    $("#btn-qr-poster").addEventListener("click", () => {
      openQrPosterModal().catch(() => showToast("海报生成失败，请重试"));
    });

    $("#btn-copy-cover").addEventListener("click", () => {
      copyText(
        `💌 给你的珠海纪念日专属邀请函，点开选喜欢的酒店布置和想去的地方：\n${getBaseUrl()}`,
        "已复制网页链接，直接发微信吧 💌"
      );
    });

    // Picker header actions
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
      showToast("已清空当前选择");
    });

    // Step tab smooth scrolling
    $$(".step-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Hotel single-select & zoom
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
      if (chosen) showToast(`已选：${chosen.name.split(" · ")[0]} ✨`);
    });

    // Spot category filter
    $("#spot-filters").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-cat]");
      if (!pill) return;
      state.activeCategory = pill.dataset.cat;
      renderSpotFilters();
      renderSpots();
    });

    // Spot select-all / clear toggle
    $("#btn-toggle-all-spots").addEventListener("click", () => {
      if (state.spotIds.length === SPOTS.length) {
        state.spotIds = [];
        showToast("已清空珠海地点");
      } else {
        state.spotIds = SPOTS.map((s) => s.id);
        showToast(`已全选 ${SPOTS.length} 处珠海浪漫地点 🌊`);
      }
      saveDraft();
      renderSpots();
      updateSummaryUI();
    });

    // Spot multi-select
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

    // Wish chips & textarea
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
      }
    });

    $("#wish-note").addEventListener("input", (e) => {
      state.note = e.target.value;
      saveDraft();
    });

    // Submit choice
    $("#btn-submit").addEventListener("click", () => {
      if (!state.hotelId) {
        $("#section-hotel").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast("先选 1 款喜欢的纪念日酒店布置哦 ✨");
        return;
      }
      if (state.spotIds.length === 0) {
        $("#section-spots").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast("至少选 1 个想去的珠海浪漫地点吧 🌊");
        return;
      }
      state.orderCode = makeOrderCode();
      state.submittedAt = formatNow();
      saveDraft();
      renderReceipt();
      showView("view-receipt", "receipt");
      launchConfetti();
      showToast("纪念日专属约定已生成 💌");
    });

    // Receipt actions
    $("#btn-copy-result").addEventListener("click", () => {
      copyText(buildShareSummaryText(), "已复制结果清单，快去微信发给老公吧 💌");
    });

    $("#btn-copy-result-link").addEventListener("click", () => {
      copyText(getReceiptUrl(), "已复制专属结果链接 ✨");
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

    // Modal controls
    $("#lb-close").addEventListener("click", closeModals);
    $("#lb-pick").addEventListener("click", () => {
      if (state.lightboxHotelId) {
        state.hotelId = state.lightboxHotelId;
        saveDraft();
        renderHotels();
        updateSummaryUI();
        closeModals();
        const chosen = HOTELS.find((h) => h.id === state.hotelId);
        if (chosen) showToast(`已锁定布置：${chosen.name.split(" · ")[0]} ✓`);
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

    // Parse shared receipt params if present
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

/* =========================================================
   Multi-Holiday Greeting Web App — 60fps Canvas & Logic
   ========================================================= */

const HOLIDAYS = {
  tet: {
    icon: "🏮",
    badge: "Chúc Mừng Năm Mới",
    emoji: "🧧",
    title: "An Khang Thịnh Vượng",
    date: "Xuân Đinh Mùi 2027",
    seal: "福",
    particleType: "blossom",
    wishes: [
      "Chúc bạn một năm mới tràn đầy sức khỏe, niềm vui, vạn sự như ý và gặt hái thật nhiều thành công rực rỡ!",
      "Tết đến xuân về, chúc gia đình bạn luôn sum vầy, bình an, tài lộc dồi dào và hạnh phúc ngập tràn!",
      "Năm mới chúc bạn công việc thuận buồm xuôi gió, tiền vào như nước, tình cảm thăng hoa!"
    ]
  },
  christmas: {
    icon: "🎄",
    badge: "Merry Christmas",
    emoji: "🎅",
    title: "Giáng Sinh An Lành",
    date: "25 Tháng 12",
    seal: "❄️",
    particleType: "snow",
    wishes: [
      "Chúc bạn một mùa Giáng Sinh ấm áp bên gia đình và những người thương yêu. Mong mọi điều ước của bạn đều thành hiện thực!",
      "Trong ánh đèn lung linh của đêm Noel, chúc bạn luôn bình an, hạnh phúc và tràn ngập tiếng cười!",
      "Merry Christmas! Chúc bạn một mùa đông không lạnh và một trái tim luôn rộn ràng niềm vui."
    ]
  },
  newyear: {
    icon: "🎆",
    badge: "Happy New Year",
    emoji: "🥂",
    title: "Chào Năm Mới Rực Rỡ",
    date: "01 Tháng 01",
    seal: "✨",
    particleType: "fireworks",
    wishes: [
      "Khép lại năm cũ với thật nhiều kỷ niệm đẹp, chúc bạn bước sang năm mới với năng lượng bùng nổ và những cột mốc rực rỡ!",
      "Chúc mừng năm mới! Mong rằng 365 ngày sắp tới sẽ mang đến cho bạn thật nhiều cơ hội, sức khỏe và bình an.",
      "Happy New Year! Chúc bạn luôn giữ vững đam mê, tự tin tỏa sáng và đạt được mọi mục tiêu đã đặt ra."
    ]
  },
  valentine: {
    icon: "💖",
    badge: "Happy Valentine's Day",
    emoji: "🌹",
    title: "Ngọt Ngào & Yêu Thương",
    date: "14 Tháng 02",
    seal: "❤️",
    particleType: "hearts",
    wishes: [
      "Chúc bạn một ngày Valentine thật ngọt ngào, luôn được yêu thương, trân trọng và hạnh phúc mỗi ngày!",
      "Cảm ơn vì đã xuất hiện và làm cuộc sống này trở nên rực rỡ hơn. Chúc chúng ta luôn đồng hành thật lâu nhé!",
      "Gửi đến bạn ngàn lời yêu thương trong ngày lễ tình nhân. Mong nụ cười luôn nở trên môi bạn!"
    ]
  },
  birthday: {
    icon: "🎂",
    badge: "Happy Birthday",
    emoji: "🎉",
    title: "Chúc Mừng Sinh Nhật",
    date: "Tuổi Mới Rực Rỡ",
    seal: "🎁",
    particleType: "confetti",
    wishes: [
      "Chúc mừng sinh nhật! Chúc bạn tuổi mới thật nhiều sức khỏe, luôn trẻ trung, vui vẻ và thành công vượt mong đợi!",
      "Happy Birthday! Mong mọi điều tốt đẹp nhất sẽ đến với bạn trong tuổi mới đầy hứa hẹn này.",
      "Thêm một tuổi mới, chúc bạn luôn giữ được sự nhiệt huyết, bình an trong tâm hồn và rực rỡ theo cách riêng của mình!"
    ]
  },
  midautumn: {
    icon: "🌕",
    badge: "Tết Trung Thu",
    emoji: "🏮",
    title: "Trăng Rằm Đoàn Viên",
    date: "Rằm Tháng Tám",
    seal: "🥮",
    particleType: "lanterns",
    wishes: [
      "Chúc bạn và gia đình một mùa Trung Thu thật ấm áp, trăng tròn sum vầy, bình an và ngập tràn tiếng cười!",
      "Ánh trăng rằm soi sáng niềm vui, chúc bạn luôn giữ được sự an yên và ngọt ngào như hương vị bánh Trung Thu.",
      "Trung Thu đoàn viên, chúc mọi ước mơ của bạn sẽ bay cao và tỏa sáng như những chiếc đèn lồng lung linh!"
    ]
  },
  womensday: {
    icon: "🌸",
    badge: "Ngày Quốc Tế Phụ Nữ",
    emoji: "💐",
    title: "Tỏa Sáng & Hạnh Phúc",
    date: "8/3",
    seal: "🌷",
    particleType: "petals",
    wishes: [
      "Chúc bạn luôn xinh đẹp, rạng rỡ, tự tin và hạnh phúc không chỉ hôm nay mà là tất cả 365 ngày trong năm!",
      "Gửi tặng bạn những đóa hoa tươi thắm nhất. Chúc bạn luôn mạnh mẽ, bình an và được yêu thương hết mực!",
      "Chúc một nửa thế giới luôn tỏa sáng theo cách riêng của mình, gặt hái thật nhiều thành công và niềm vui."
    ]
  }
};

// State
let currentHoliday = "tet";
let wishIndex = 0;
let isCardOpen = false;
let soundEnabled = true;
let isRecipientMode = false;
let customData = {
  cards: [{ to: "Bạn thân mến", from: "Người gửi", msg: "" }],
  bg: "1",
  music: "",
  musicStart: 0,
  musicEnd: 0,
  lixi: { enabled: false, amount: "", msg: "" }
};
let currentCardIdx = 0;
let editorCards = [{ to: "Bạn thân mến", from: "Người gửi", msg: "" }];
let editorTabIdx = 0;

// DOM Elements
const body = document.body;
const envelopeWrapper = document.getElementById("envelope-wrapper");
const holidayPills = document.querySelectorAll(".holiday-pill");
const brandIcon = document.getElementById("brand-icon");
const holidayBadge = document.getElementById("holiday-badge");
const cardEmoji = document.getElementById("card-emoji");
const cardTitle = document.getElementById("card-title");
const cardDate = document.getElementById("card-date");
const sealIcon = document.getElementById("seal-icon");
const displayTo = document.getElementById("display-to");
const displayFrom = document.getElementById("display-from");
const displayMsg = document.getElementById("display-msg");
const tapHint = document.getElementById("tap-hint");
const toastEl = document.getElementById("toast");

// Modal Elements
const modalBackdrop = document.getElementById("modal-backdrop");
const customForm = document.getElementById("custom-form");
const greetingCard = document.getElementById("greeting-card");
const cardPager = document.getElementById("card-pager");
const pagerInfo = document.getElementById("pager-info");
const btnPrevPage = document.getElementById("btn-prev-page");
const btnNextPage = document.getElementById("btn-next-page");
const inputCardCount = document.getElementById("input-card-count");
const lockedFields = document.getElementById("locked-fields");
const cardEditorTabs = document.getElementById("card-editor-tabs");
const inputTo = document.getElementById("input-to");
const inputFrom = document.getElementById("input-from");
const inputMsg = document.getElementById("input-msg");
const bgPicker = document.getElementById("bg-picker");
const bgThumbs = document.querySelectorAll(".bg-thumb");
const cardLixiBtn = document.getElementById("card-lixi-btn");
const lixiPopup = document.getElementById("lixi-popup");
const lixiDisplayAmount = document.getElementById("lixi-display-amount");
const lixiDisplayMsg = document.getElementById("lixi-display-msg");
const tetLixiSection = document.getElementById("tet-lixi-section");
const inputLixiEnabled = document.getElementById("input-lixi-enabled");
const lixiFields = document.getElementById("lixi-fields");
const lixiArtThumbs = document.querySelectorAll(".lixi-art-thumb");
const lixiEnvelopeStage = document.getElementById("lixi-envelope-stage");
const lixiArtImg = document.getElementById("lixi-art-img");
const inputLixiAmount = document.getElementById("input-lixi-amount");
const inputLixiMsg = document.getElementById("input-lixi-msg");
const inputQuizEnabled = document.getElementById("input-quiz-enabled");
const quizBuilder = document.getElementById("quiz-builder");
const inputQuizCount = document.getElementById("input-quiz-count");
const quizQuestionsList = document.getElementById("quiz-questions-list");
const lixiQuizView = document.getElementById("lixi-quiz-view");
const lixiRewardView = document.getElementById("lixi-reward-view");
const recipientQuizList = document.getElementById("recipient-quiz-list");
const quizErrorMsg = document.getElementById("quiz-error-msg");
const btnSubmitQuiz = document.getElementById("btn-submit-quiz");
const inputMusic = document.getElementById("input-music");
const inputMusicStart = document.getElementById("input-music-start");
const inputMusicEnd = document.getElementById("input-music-end");
const bgAudio = document.getElementById("bg-audio");

// =========================================================
// 1. Holiday Switching & UI Updates
// =========================================================
function applyHoliday(key, keepCustomMsg = false) {
  if (!HOLIDAYS[key]) key = "tet";
  currentHoliday = key;
  const data = HOLIDAYS[key];

  body.setAttribute("data-holiday", key);
  body.setAttribute("data-bg", customData.bg || "1");
  const bgLabel = document.getElementById("bg-label");
  if (bgLabel) bgLabel.textContent = `Nền ${customData.bg || "1"}`;
  holidayPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.holiday === key);
  });

  brandIcon.textContent = data.icon;
  holidayBadge.textContent = data.badge;
  cardEmoji.textContent = data.emoji;
  cardTitle.textContent = data.title;
  cardDate.textContent = customData.cardNo ? `${data.date} • ${customData.cardNo}` : data.date;
  sealIcon.textContent = data.seal;

  if (!keepCustomMsg) {
    customData.msg = "";
    wishIndex = 0;
  }

  renderCardText();
  if (data.particleType !== activeType) {
    resetParticlesForHoliday(data.particleType);
  }
}

let typewriterTimer = null;

function typeWriteMessage(text) {
  if (typewriterTimer) clearInterval(typewriterTimer);
  const full = String(text || "");
  displayMsg.textContent = "";
  let i = 0;
  typewriterTimer = setInterval(() => {
    i++;
    displayMsg.textContent = full.slice(0, i) + (i < full.length ? " |" : "");
    if (i >= full.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
      displayMsg.textContent = full;
    }
  }, 24);
}

function renderCardText(useTypewriter = false) {
  const data = HOLIDAYS[currentHoliday];
  const firstCard = customData.cards[0] || { to: "Bạn thân mến", from: "Người gửi" };
  const card = customData.cards[currentCardIdx] || firstCard;
  cardDate.textContent = customData.cards.length > 1 ? `${data.date} • Trang ${currentCardIdx + 1}` : data.date;
  displayTo.textContent = firstCard.to || "Bạn thân mến";
  displayFrom.textContent = firstCard.from || "Người gửi";
  const msgText = card.msg || data.wishes[(wishIndex + currentCardIdx) % data.wishes.length];
  if (useTypewriter) {
    typeWriteMessage(msgText);
  } else {
    if (typewriterTimer) clearInterval(typewriterTimer);
    displayMsg.textContent = msgText;
  }

  if (cardPager) {
    const total = customData.cards.length;
    cardPager.hidden = total <= 1;
    if (total > 1) {
      pagerInfo.textContent = `${currentCardIdx + 1} / ${total}`;
      btnPrevPage.disabled = currentCardIdx === 0;
      btnNextPage.disabled = currentCardIdx === total - 1;
    }
  }

  if (cardLixiBtn) {
    cardLixiBtn.hidden = !(currentHoliday === "tet" && customData.lixi && customData.lixi.enabled);
  }
}

function flipToCard(nextIdx) {
  if (nextIdx < 0 || nextIdx >= customData.cards.length || nextIdx === currentCardIdx) return;
  greetingCard.classList.remove("flipping");
  void greetingCard.offsetWidth;
  greetingCard.classList.add("flipping");
  setTimeout(() => {
    currentCardIdx = nextIdx;
    renderCardText(true);
  }, 240);
  setTimeout(() => {
    greetingCard.classList.remove("flipping");
  }, 560);
}

if (greetingCard) {
  greetingCard.addEventListener("click", (e) => {
    if (!isCardOpen || customData.cards.length <= 1) return;
    if (e.target.closest("#btn-close-card")) return;
    e.stopPropagation();
    const nextIdx = (currentCardIdx + 1) % customData.cards.length;
    flipToCard(nextIdx);
  });
}

function openCard() {
  if (isCardOpen) return;
  isCardOpen = true;
  envelopeWrapper.classList.add("open");
  triggerCelebrationBurst();
  setTimeout(() => renderCardText(true), 450);
  if (soundEnabled || isRecipientMode) playCardMusic();
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// =========================================================
// 2. URL Query Parameters (Shareable Personalized Card)
// =========================================================
function encodePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(str) {
  try {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get("d");
  if (encoded) {
    const data = decodePayload(encoded);
    if (data) {
      isRecipientMode = true;
      document.body.classList.add("recipient-mode");
      if (Array.isArray(data.cards) && data.cards.length > 0) {
        customData.cards = data.cards;
      } else {
        customData.cards = [{
          to: data.to || "Bạn thân mến",
          from: data.from || "Người gửi",
          msg: data.msg || ""
        }];
      }
      currentCardIdx = 0;
      if (data.bg) customData.bg = String(data.bg);
      if (data.lixi) customData.lixi = data.lixi;
      if (data.music) customData.music = data.music;
      if (data.ms) customData.musicStart = Math.max(0, Number(data.ms) || 0);
      if (data.me) customData.musicEnd = Math.max(0, Number(data.me) || 0);
      applyHoliday(data.h && HOLIDAYS[data.h] ? data.h : "tet", Boolean(customData.cards[0].msg));
      tryAutoPlayRecipientMusic();
      return;
    }
  }

  const h = params.get("h");
  const to = params.get("to");
  const from = params.get("from");
  const msg = params.get("msg");
  const view = params.get("view");

  if (view === "1") {
    isRecipientMode = true;
    document.body.classList.add("recipient-mode");
  }

  if (to) customData.to = to;
  if (from) customData.from = from;
  if (msg) customData.msg = msg;
  if (params.get("no")) customData.cardNo = params.get("no");
  if (params.get("music")) customData.music = params.get("music");
  if (params.get("ms")) customData.musicStart = Math.max(0, Number(params.get("ms")) || 0);
  if (params.get("me")) customData.musicEnd = Math.max(0, Number(params.get("me")) || 0);

  const pathHoliday = window.location.pathname.replace(/^\/|\/$/g, "");
  const hashHoliday = window.location.hash.replace("#", "");
  const initialHoliday = (h && HOLIDAYS[h]) ? h : (pathHoliday && HOLIDAYS[pathHoliday] ? pathHoliday : (hashHoliday && HOLIDAYS[hashHoliday] ? hashHoliday : "tet"));
  applyHoliday(initialHoliday, Boolean(msg));
}

function buildShareURL() {
  const defaultWish = HOLIDAYS[currentHoliday].wishes[wishIndex % HOLIDAYS[currentHoliday].wishes.length];
  const cardsPayload = customData.cards.map((c, idx) => ({
    to: c.to || "Bạn thân mến",
    from: c.from || "Người gửi",
    msg: c.msg || HOLIDAYS[currentHoliday].wishes[(wishIndex + idx) % HOLIDAYS[currentHoliday].wishes.length] || defaultWish
  }));
  const payload = {
    h: currentHoliday,
    cards: cardsPayload
  };
  if (customData.bg && customData.bg !== "1") payload.bg = customData.bg;
  if (currentHoliday === "tet" && customData.lixi && customData.lixi.enabled) {
    payload.lixi = customData.lixi;
  }
  if (customData.music) {
    payload.music = customData.music;
    if (customData.musicStart > 0) payload.ms = customData.musicStart;
    if (customData.musicEnd > 0) payload.me = customData.musicEnd;
  }

  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("d", encodePayload(payload));
  return url.toString();
}

function copyShareLink() {
  navigator.clipboard.writeText(buildShareURL()).then(
    () => showToast("🔗 Đã sao chép link thiệp! Gửi ngay cho người thương nhé."),
    () => showToast("⚠️ Không thể tự động sao chép, hãy copy URL trên thanh địa chỉ.")
  );
}

// =========================================================
// 3. Gentle Web Audio API Chimes (Zero External Files)
// =========================================================
let ytPlayer = null;
let ytReady = false;
let ytPending = null;

function extractYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function ensureYouTubePlayer(videoId, startSec) {
  if (!window.YT || !window.YT.Player) {
    ytPending = { videoId, startSec };
    if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    return;
  }
  if (!ytPlayer) {
    const host = document.createElement("div");
    host.id = "yt-hidden-player";
    host.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0;left:0;";
    document.body.appendChild(host);
    ytPlayer = new YT.Player("yt-hidden-player", {
      height: "1",
      width: "1",
      videoId,
      playerVars: { autoplay: 1, controls: 0, start: startSec || 0 },
      events: {
        onReady: (e) => {
          ytReady = true;
          e.target.seekTo(startSec || 0, true);
          e.target.playVideo();
        }
      }
    });
  } else if (ytReady) {
    ytPlayer.loadVideoById({ videoId, startSeconds: startSec || 0 });
  }
}

window.onYouTubeIframeAPIReady = function () {
  if (ytPending) {
    const { videoId, startSec } = ytPending;
    ytPending = null;
    ensureYouTubePlayer(videoId, startSec);
  }
};

let isMusicPlaying = false;

function tryAutoPlayRecipientMusic() {
  if (!soundEnabled && !isRecipientMode) return;
  playCardMusic();
  const unlock = () => {
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        isMusicPlaying = false;
        playCardMusic();
      });
    } else if (!isMusicPlaying || (customData.music && !extractYouTubeId(customData.music) && bgAudio.paused)) {
      isMusicPlaying = false;
      playCardMusic();
    }
    document.removeEventListener("pointerdown", unlock);
  };
  document.addEventListener("pointerdown", unlock, { once: true });
}

function isActuallyPlaying() {
  const ytId = extractYouTubeId(customData.music);
  if (ytId) return Boolean(ytPlayer && ytReady && ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1);
  if (customData.music) return !bgAudio.paused;
  return Boolean(melodyTimer && audioCtx && audioCtx.state === "running");
}

function playCardMusic() {
  if (isActuallyPlaying()) return;
  isMusicPlaying = true;
  const ytId = extractYouTubeId(customData.music);
  if (ytId) {
    ensureYouTubePlayer(ytId, customData.musicStart || 0);
    return;
  }
  if (customData.music) {
    if (bgAudio.src !== customData.music) {
      bgAudio.src = customData.music;
    }
    bgAudio.currentTime = customData.musicStart || 0;
    bgAudio.play().catch(() => {
      isMusicPlaying = false;
      playChimeMelody();
    });
  } else {
    playChimeMelody();
  }
}

function setMusicMuted(muted) {
  bgAudio.muted = muted;
  if (ytPlayer && ytReady) {
    if (muted && typeof ytPlayer.mute === "function") ytPlayer.mute();
    else if (!muted && typeof ytPlayer.unMute === "function") ytPlayer.unMute();
  }
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(muted ? 0 : 1, audioCtx.currentTime);
  }
}

function stopCardMusic() {
  isMusicPlaying = false;
  if (!bgAudio.paused) {
    bgAudio.pause();
  }
  if (ytPlayer && ytReady && typeof ytPlayer.pauseVideo === "function") {
    ytPlayer.pauseVideo();
  }
  stopDefaultMelody();
}

setInterval(() => {
  if (ytPlayer && ytReady && customData.musicEnd > customData.musicStart && typeof ytPlayer.getCurrentTime === "function") {
    if (ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1 && ytPlayer.getCurrentTime() >= customData.musicEnd) {
      ytPlayer.seekTo(customData.musicStart || 0, true);
    }
  }
}, 500);

bgAudio.addEventListener("timeupdate", () => {
  if (customData.musicEnd > customData.musicStart && bgAudio.currentTime >= customData.musicEnd) {
    bgAudio.currentTime = customData.musicStart || 0;
  }
});

const HOLIDAY_MELODIES = {
  tet: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5],
  christmas: [659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25],
  newyear: [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1174.66, 1046.5],
  valentine: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25],
  birthday: [523.25, 523.25, 587.33, 523.25, 698.46, 659.25, 523.25, 523.25, 587.33, 523.25, 783.99, 698.46],
  midautumn: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0],
  womensday: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 659.25]
};

let audioCtx = null;
let masterGain = null;
let melodyTimer = null;

function stopDefaultMelody() {
  if (melodyTimer) {
    clearInterval(melodyTimer);
    melodyTimer = null;
  }
}

function playChimeMelody() {
  try {
    stopDefaultMelody();
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = soundEnabled ? 1 : 0;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    if (audioCtx.state === "suspended") {
      isMusicPlaying = false;
      return;
    }

    const playOnce = () => {
      if (!soundEnabled && !isRecipientMode) return;
      const notes = HOLIDAY_MELODIES[currentHoliday] || HOLIDAY_MELODIES.tet;
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;

        const start = audioCtx.currentTime + idx * 0.28;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.28, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);

        osc.connect(gain);
        gain.connect(masterGain || audioCtx.destination);
        osc.start(start);
        osc.stop(start + 1.0);
      });
    };

    playOnce();
    const notesLen = (HOLIDAY_MELODIES[currentHoliday] || HOLIDAY_MELODIES.tet).length;
    melodyTimer = setInterval(playOnce, notesLen * 280 + 900);
  } catch {
    // Ignore audio errors on restricted browsers
  }
}

// =========================================================
// 4. 60fps HTML5 Canvas Particle Engine
// =========================================================
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

let particles = [];
let bursts = [];
let activeType = "blossom";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticle(type, spawnAtTop = false) {
  const y = spawnAtTop ? rand(-40, -10) : rand(0, height);
  if (type === "snow") {
    return {
      x: rand(0, width), y,
      r: rand(1.5, 4.2),
      vx: rand(-0.4, 0.4),
      vy: rand(0.7, 2.0),
      alpha: rand(0.4, 0.95),
      swing: rand(0, Math.PI * 2)
    };
  }
  if (type === "blossom" || type === "petals") {
    const colors = type === "blossom"
      ? ["#fda4af", "#fb7185", "#fde047", "#fef08a"]
      : ["#f9a8d4", "#f472b6", "#fbcfe8", "#e879f9"];
    return {
      x: rand(0, width), y,
      size: rand(6, 12),
      vx: rand(-0.6, 0.8),
      vy: rand(0.9, 2.1),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-0.03, 0.03),
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: rand(0.65, 0.95)
    };
  }
  if (type === "hearts") {
    return {
      x: rand(0, width), y: spawnAtTop ? height + 20 : rand(0, height),
      size: rand(10, 20),
      vx: rand(-0.4, 0.4),
      vy: rand(-1.6, -0.7),
      alpha: rand(0.45, 0.9),
      color: Math.random() > 0.4 ? "#fb7185" : "#fda4af"
    };
  }
  if (type === "lanterns") {
    return {
      x: rand(0, width), y: spawnAtTop ? height + 30 : rand(0, height),
      w: rand(16, 26),
      h: rand(22, 34),
      vx: rand(-0.25, 0.25),
      vy: rand(-1.1, -0.45),
      alpha: rand(0.65, 0.95)
    };
  }
  if (type === "confetti") {
    const colors = ["#f472b6", "#38bdf8", "#facc15", "#4ade80", "#c084fc"];
    return {
      x: rand(0, width), y,
      w: rand(6, 11), h: rand(4, 8),
      vx: rand(-0.8, 0.8),
      vy: rand(1.4, 3.0),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-0.08, 0.08),
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }
  // fireworks ambient stars
  return {
    x: rand(0, width), y: rand(0, height),
    r: rand(1, 2.4),
    alpha: rand(0.2, 0.9),
    twinkle: rand(0.01, 0.04)
  };
}

function resetParticlesForHoliday(type) {
  activeType = type;
  const count = type === "lanterns" ? 26 : type === "fireworks" ? 70 : 65;
  particles = Array.from({ length: count }, () => createParticle(type, false));
}

function triggerCelebrationBurst() {
  const cx = width / 2;
  const cy = height / 2 - 40;
  const colors = ["#fbbf24", "#fb7185", "#38bdf8", "#4ade80", "#f472b6", "#ffffff"];
  for (let i = 0; i < 48; i++) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(2.5, 8.5);
    bursts.push({
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      r: rand(2.2, 4.8),
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
}

let fireworkTimer = 0;
function animate() {
  ctx.clearRect(0, 0, width, height);

  if (activeType === "fireworks" || activeType === "blossom") {
    fireworkTimer++;
    if (fireworkTimer % 55 === 0) {
      const fx = rand(width * 0.15, width * 0.85);
      const fy = rand(height * 0.12, height * 0.45);
      const colors = activeType === "blossom"
        ? ["#fbbf24", "#fde047", "#fb7185", "#f87171", "#ffffff"]
        : ["#38bdf8", "#facc15", "#f472b6", "#a78bfa", "#34d399"];
      const c = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 32; i++) {
        const a = (Math.PI * 2 * i) / 32;
        const s = rand(1.8, 5.2);
        bursts.push({ x: fx, y: fy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rand(1.8, 3.2), color: c, life: 1 });
      }
    }
  }

  // Update & draw ambient particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    if (activeType === "snow") {
      p.swing += 0.02;
      p.x += p.vx + Math.sin(p.swing) * 0.4;
      p.y += p.vy;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
      ctx.fill();
      if (p.y > height + 10) particles[i] = createParticle("snow", true);
    } else if (activeType === "blossom" || activeType === "petals") {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.65, p.size * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (p.y > height + 20) particles[i] = createParticle(activeType, true);
    } else if (activeType === "hearts") {
      p.x += p.vx;
      p.y += p.vy;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.font = `${p.size}px serif`;
      ctx.fillText("❤", p.x, p.y);
      ctx.restore();
      if (p.y < -30) particles[i] = createParticle("hearts", true);
    } else if (activeType === "lanterns") {
      p.x += p.vx;
      p.y += p.vy;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.h);
      grad.addColorStop(0, "#fef08a");
      grad.addColorStop(0.6, "#f59e0b");
      grad.addColorStop(1, "rgba(180,83,9,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 6);
      ctx.fill();
      ctx.restore();
      if (p.y < -50) particles[i] = createParticle("lanterns", true);
    } else if (activeType === "confetti") {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      if (p.y > height + 20) particles[i] = createParticle("confetti", true);
    } else if (activeType === "fireworks") {
      p.alpha += p.twinkle;
      if (p.alpha > 1 || p.alpha < 0.15) p.twinkle *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0.1, p.alpha)})`;
      ctx.fill();
    }
  }

  // Update & draw celebration bursts
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.12; // gravity
    b.life -= 0.018;
    if (b.life <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = b.life;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animate);
}

// =========================================================
// 5. Event Listeners
// =========================================================
holidayPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const key = pill.dataset.holiday;
    if (!isRecipientMode) {
      history.replaceState(null, "", `/${key}`);
    }
    applyHoliday(key);
  });
});

const mobileLetterOrb = document.getElementById("mobile-letter-orb");
if (mobileLetterOrb) {
  mobileLetterOrb.addEventListener("click", () => {
    document.body.classList.add("mobile-orb-opened");
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    if (soundEnabled || isRecipientMode) playCardMusic();
  });
}

const btnCloseCard = document.getElementById("btn-close-card");
if (btnCloseCard) {
  btnCloseCard.addEventListener("click", (e) => {
    e.stopPropagation();
    isCardOpen = false;
    envelopeWrapper.classList.remove("open");
    document.body.classList.remove("mobile-orb-opened");
    stopCardMusic();
  });
}

envelopeWrapper.addEventListener("click", () => openCard());
envelopeWrapper.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openCard();
  }
});

document.getElementById("btn-toggle-card").addEventListener("click", () => openCard());
document.getElementById("btn-random-wish").addEventListener("click", () => {
  customData.msg = "";
  wishIndex++;
  renderCardText();
  triggerCelebrationBurst();
});
document.getElementById("btn-burst").addEventListener("click", () => triggerCelebrationBurst());
document.getElementById("btn-send-heart").addEventListener("click", () => {
  triggerCelebrationBurst();
  playChimeMelody();
  showToast(`💖 Đã gửi trái tim cảm ơn đến ${customData.from || "người gửi"}!`);
});
document.getElementById("btn-share").addEventListener("click", copyShareLink);
const btnPreviewRecipient = document.getElementById("btn-preview-recipient");
let isPreviewing = false;
if (btnPreviewRecipient) {
  btnPreviewRecipient.addEventListener("click", () => {
    isPreviewing = !isPreviewing;
    document.body.classList.toggle("recipient-mode", isPreviewing);
    document.body.classList.toggle("preview-active", isPreviewing);
    btnPreviewRecipient.innerHTML = isPreviewing
      ? "🙈 <span>Thoát xem thử</span>"
      : "👁️ <span>Xem thử</span>";
  });
}

document.getElementById("btn-cycle-bg").addEventListener("click", () => {
  const next = String((Number(customData.bg || 1) % 3) + 1);
  customData.bg = next;
  body.setAttribute("data-bg", next);
  const bgLabel = document.getElementById("bg-label");
  if (bgLabel) bgLabel.textContent = `Nền ${next}`;
  if (inputBg) inputBg.value = next;
});

document.getElementById("btn-sound").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  document.getElementById("sound-icon").textContent = soundEnabled ? "🔊" : "🔇";
  setMusicMuted(!soundEnabled);
  if (soundEnabled && !isActuallyPlaying()) {
    playCardMusic();
  }
  showToast(soundEnabled ? "🔊 Đã bật âm thanh" : "🔇 Đã tắt tiếng");
});

function saveCurrentEditorTab() {
  if (!editorCards[editorTabIdx]) return;
  editorCards[editorTabIdx] = {
    to: inputTo.value.trim() || "Bạn thân mến",
    from: inputFrom.value.trim() || "Người gửi",
    msg: inputMsg.value.trim()
  };
}

const senderRecipientRow = document.getElementById("sender-recipient-row");

function loadEditorTab(idx) {
  editorTabIdx = idx;
  const c = editorCards[idx] || { to: "", from: "", msg: "" };
  if (senderRecipientRow) senderRecipientRow.hidden = idx > 0;
  inputTo.value = c.to === "Bạn thân mến" ? "" : c.to;
  inputFrom.value = c.from === "Người gửi" ? "" : c.from;
  inputMsg.value = c.msg || "";
  renderEditorTabs();
  refreshCharCounters();
}

function renderEditorTabs() {
  cardEditorTabs.innerHTML = "";
  if (editorCards.length <= 1) return;
  editorCards.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `card-tab${idx === editorTabIdx ? " active" : ""}`;
    btn.textContent = `Thiệp ${idx + 1}`;
    btn.addEventListener("click", () => {
      saveCurrentEditorTab();
      loadEditorTab(idx);
    });
    cardEditorTabs.appendChild(btn);
  });
}

inputCardCount.addEventListener("input", () => {
  const count = parseInt(inputCardCount.value, 10);
  if (!count || count < 1) {
    lockedFields.classList.add("is-locked");
    return;
  }
  const clamped = Math.min(10, count);
  lockedFields.classList.remove("is-locked");
  saveCurrentEditorTab();
  while (editorCards.length < clamped) {
    editorCards.push({ to: "Bạn thân mến", from: "Người gửi", msg: "" });
  }
  if (editorCards.length > clamped) {
    editorCards = editorCards.slice(0, clamped);
  }
  if (editorTabIdx >= editorCards.length) editorTabIdx = editorCards.length - 1;
  loadEditorTab(editorTabIdx);
});

const BG_PREFIXES = {
  tet: "Tet",
  christmas: "Noel",
  newyear: "Newyear",
  valentine: "valentine",
  birthday: "Birthday",
  midautumn: "Trungthu",
  womensday: "8.3"
};

function updateBgPickerThumbs(selectedBg) {
  const prefix = BG_PREFIXES[currentHoliday] || "Tet";
  bgThumbs.forEach((btn) => {
    const idx = btn.dataset.bg;
    const img = btn.querySelector("img");
    if (img) img.src = `./background/${prefix}_desktop_${idx}.jpeg`;
    btn.classList.toggle("active", idx === String(selectedBg || "1"));
  });
}

bgThumbs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.dataset.bg || "1";
    customData.bg = next;
    body.setAttribute("data-bg", next);
    const bgLabel = document.getElementById("bg-label");
    if (bgLabel) bgLabel.textContent = `Nền ${next}`;
    updateBgPickerThumbs(next);
  });
});

function renderQuizBuilder(count, existingQuiz = []) {
  quizQuestionsList.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const qData = existingQuiz[i] || { q: "", opts: ["", "", ""], ans: 0 };
    const box = document.createElement("div");
    box.className = "quiz-item-box";
    box.innerHTML = `
      <div class="quiz-item-title">Câu hỏi ${i + 1}</div>
      <input type="text" class="quiz-q-text" value="${(qData.q || "").replace(/"/g, "&quot;")}" maxlength="120" />
      <div class="quiz-opts-grid">
        <input type="text" class="quiz-opt-0" value="${(qData.opts?.[0] || "").replace(/"/g, "&quot;")}" maxlength="40" />
        <input type="text" class="quiz-opt-1" value="${(qData.opts?.[1] || "").replace(/"/g, "&quot;")}" maxlength="40" />
        <input type="text" class="quiz-opt-2" value="${(qData.opts?.[2] || "").replace(/"/g, "&quot;")}" maxlength="40" />
      </div>
      <div class="quiz-correct-pills" data-ans="${Number(qData.ans) || 0}">
        <button type="button" class="quiz-ans-pill ${Number(qData.ans) === 0 ? "active" : ""}" data-val="0">✓ Đúng: Ô 1</button>
        <button type="button" class="quiz-ans-pill ${Number(qData.ans) === 1 ? "active" : ""}" data-val="1">✓ Đúng: Ô 2</button>
        <button type="button" class="quiz-ans-pill ${Number(qData.ans) === 2 ? "active" : ""}" data-val="2">✓ Đúng: Ô 3</button>
      </div>
    `;
    const pillsWrap = box.querySelector(".quiz-correct-pills");
    pillsWrap.querySelectorAll(".quiz-ans-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        pillsWrap.dataset.ans = pill.dataset.val;
        pillsWrap.querySelectorAll(".quiz-ans-pill").forEach((p) => p.classList.toggle("active", p === pill));
      });
    });
    quizQuestionsList.appendChild(box);
  }
}

function collectQuizFromBuilder() {
  if (!inputQuizEnabled.checked) return [];
  const boxes = quizQuestionsList.querySelectorAll(".quiz-item-box");
  const list = [];
  boxes.forEach((box, idx) => {
    const q = box.querySelector(".quiz-q-text").value.trim() || `Câu hỏi ${idx + 1}`;
    const opts = [
      box.querySelector(".quiz-opt-0").value.trim() || "Đáp án A",
      box.querySelector(".quiz-opt-1").value.trim() || "Đáp án B",
      box.querySelector(".quiz-opt-2").value.trim() || "Đáp án C"
    ];
    const ans = Number(box.querySelector(".quiz-correct-pills")?.dataset.ans) || 0;
    list.push({ q, opts, ans });
  });
  return list;
}

inputQuizEnabled.addEventListener("change", () => {
  quizBuilder.hidden = !inputQuizEnabled.checked;
  if (inputQuizEnabled.checked && quizQuestionsList.children.length === 0) {
    renderQuizBuilder(Math.max(1, Math.min(5, Number(inputQuizCount.value) || 1)));
  }
});

inputQuizCount.addEventListener("input", () => {
  const count = Math.max(1, Math.min(5, parseInt(inputQuizCount.value, 10) || 1));
  const current = collectQuizFromBuilder();
  renderQuizBuilder(count, current);
});

let selectedLixiArt = "hoamai.jpeg";
lixiArtThumbs.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedLixiArt = btn.dataset.art || "hoamai.jpeg";
    lixiArtThumbs.forEach((b) => b.classList.toggle("active", b === btn));
  });
});

if (lixiEnvelopeStage) {
  lixiEnvelopeStage.addEventListener("click", () => {
    if (lixiEnvelopeStage.classList.contains("pulled")) return;
    lixiEnvelopeStage.classList.add("pulled");
    triggerCelebrationBurst();
  });
}

function formatVND(val) {
  const digits = String(val || "").replace(/\D/g, "");
  if (!digits) return val || "68.000 VNĐ";
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " VNĐ";
}

if (cardLixiBtn) {
  cardLixiBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    lixiDisplayAmount.textContent = formatVND(customData.lixi.amount);
    lixiDisplayMsg.textContent = customData.lixi.msg || "Chúc bạn năm mới phát tài phát lộc!";
    const art = customData.lixi.art || "hoamai.jpeg";
    if (lixiArtImg) lixiArtImg.src = `./phongbao/${art}`;
    const slip = document.getElementById("lixi-money-slip");
    if (slip) {
      const slipMap = { "hoamai.jpeg": "lixi_1.jpeg", "lan.jpeg": "lixi_2.jpeg", "songngu.jpeg": "lixi_3.jpeg" };
      slip.style.backgroundImage = `url("./lixi/${slipMap[art] || "lixi_1.jpeg"}")`;
    }
    if (lixiEnvelopeStage) lixiEnvelopeStage.classList.remove("pulled");
    const quiz = Array.isArray(customData.lixi.quiz) ? customData.lixi.quiz : [];
    if (quiz.length > 0) {
      lixiQuizView.hidden = false;
      lixiRewardView.hidden = true;
      quizErrorMsg.hidden = true;
      recipientQuizList.innerHTML = "";
      quiz.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = "recipient-quiz-item";
        div.innerHTML = `
          <label>${idx + 1}. ${item.q}</label>
          <select class="recipient-quiz-select" data-idx="${idx}">
            ${item.opts.map((opt, oIdx) => `<option value="${oIdx}">${opt}</option>`).join("")}
          </select>
        `;
        recipientQuizList.appendChild(div);
      });
    } else {
      lixiQuizView.hidden = true;
      lixiRewardView.hidden = false;
      triggerCelebrationBurst();
    }
    document.body.classList.add("lixi-open");
    lixiPopup.classList.add("show");
    lixiPopup.setAttribute("aria-hidden", "false");
  });
}

if (btnSubmitQuiz) {
  btnSubmitQuiz.addEventListener("click", () => {
    const quiz = customData.lixi.quiz || [];
    const selects = recipientQuizList.querySelectorAll(".recipient-quiz-select");
    let allCorrect = true;
    selects.forEach((sel, idx) => {
      if (Number(sel.value) !== Number(quiz[idx]?.ans)) allCorrect = false;
    });
    if (allCorrect) {
      lixiQuizView.hidden = true;
      lixiRewardView.hidden = false;
      quizErrorMsg.hidden = true;
      triggerCelebrationBurst();
    } else {
      quizErrorMsg.hidden = false;
    }
  });
}

document.getElementById("btn-close-lixi").addEventListener("click", () => {
  document.body.classList.remove("lixi-open");
  lixiPopup.classList.remove("show");
  lixiPopup.setAttribute("aria-hidden", "true");
});

lixiPopup.addEventListener("click", (e) => {
  if (e.target === lixiPopup) {
    document.body.classList.remove("lixi-open");
    lixiPopup.classList.remove("show");
    lixiPopup.setAttribute("aria-hidden", "true");
  }
});

inputLixiEnabled.addEventListener("change", () => {
  lixiFields.hidden = !inputLixiEnabled.checked;
});

// Modal controls
document.getElementById("btn-customize").addEventListener("click", () => {
  editorCards = customData.cards.map((c) => ({ ...c }));
  inputCardCount.value = editorCards.length;
  lockedFields.classList.remove("is-locked");
  loadEditorTab(0);
  updateBgPickerThumbs(customData.bg || "1");
  tetLixiSection.hidden = currentHoliday !== "tet";
  inputLixiEnabled.checked = Boolean(customData.lixi && customData.lixi.enabled);
  lixiFields.hidden = !inputLixiEnabled.checked;
  inputLixiAmount.value = (customData.lixi && customData.lixi.amount) || "";
  inputLixiMsg.value = (customData.lixi && customData.lixi.msg) || "";
  selectedLixiArt = (customData.lixi && customData.lixi.art) || "hoamai.jpeg";
  lixiArtThumbs.forEach((b) => b.classList.toggle("active", b.dataset.art === selectedLixiArt));
  const existingQuiz = (customData.lixi && customData.lixi.quiz) || [];
  inputQuizEnabled.checked = existingQuiz.length > 0;
  quizBuilder.hidden = existingQuiz.length === 0;
  inputQuizCount.value = existingQuiz.length || 1;
  if (existingQuiz.length > 0) renderQuizBuilder(existingQuiz.length, existingQuiz);
  inputMusic.value = customData.music;
  inputMusicStart.value = customData.musicStart || 0;
  inputMusicEnd.value = customData.musicEnd || 0;
  modalBackdrop.classList.add("show");
  modalBackdrop.setAttribute("aria-hidden", "false");
});

function closeModal() {
  modalBackdrop.classList.remove("show");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-close-modal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

document.getElementById("btn-reset-wish").addEventListener("click", () => {
  customData = {
    cards: [{ to: "Bạn thân mến", from: "Người gửi", msg: "" }],
    bg: "1",
    music: "",
    musicStart: 0,
    musicEnd: 0,
    lixi: { enabled: false, amount: "", msg: "" }
  };
  currentCardIdx = 0;
  stopCardMusic();
  renderCardText();
  closeModal();
  showToast("✨ Đã khôi phục lời chúc mẫu");
});

customForm.addEventListener("submit", (e) => {
  e.preventDefault();
  saveCurrentEditorTab();
  customData.cards = editorCards.map((c) => ({ ...c }));
  currentCardIdx = 0;
  body.setAttribute("data-bg", customData.bg || "1");
  customData.music = inputMusic.value.trim();
  customData.musicStart = Math.max(0, Number(inputMusicStart.value) || 0);
  customData.musicEnd = Math.max(0, Number(inputMusicEnd.value) || 0);
  customData.lixi = {
    enabled: currentHoliday === "tet" && inputLixiEnabled.checked,
    art: selectedLixiArt,
    amount: inputLixiAmount.value.trim(),
    msg: inputLixiMsg.value.trim(),
    quiz: currentHoliday === "tet" && inputLixiEnabled.checked ? collectQuizFromBuilder() : []
  };
  renderCardText();
  closeModal();
  if (!isCardOpen) openCard();
  else {
    triggerCelebrationBurst();
    if (soundEnabled || customData.music) playCardMusic();
  }
  showToast("✅ Đã cập nhật thiệp chúc mừng!");
});

function refreshCharCounters() {
  document.querySelectorAll("#custom-form [maxlength]").forEach((el) => {
    let counter = el.parentElement.querySelector(".char-count");
    if (!counter) {
      counter = document.createElement("span");
      counter.className = "char-count";
      el.insertAdjacentElement("afterend", counter);
      el.addEventListener("input", () => {
        counter.textContent = `${el.value.length} / ${el.getAttribute("maxlength")}`;
      });
    }
    counter.textContent = `${el.value.length} / ${el.getAttribute("maxlength")}`;
  });
}

function preloadBackgrounds() {
  const isMobile = window.innerWidth <= 768;
  const device = isMobile ? "mobile" : "desktop";
  const urls = [];
  Object.values(BG_PREFIXES).forEach((prefix) => {
    for (let i = 1; i <= 3; i++) {
      urls.push(`./background/${prefix}_${device}_${i}.jpeg`);
    }
  });
  let idx = 0;
  function loadNext() {
    if (idx >= urls.length) return;
    const img = new Image();
    img.src = urls[idx++];
    img.onload = img.onerror = () => {
      if (typeof img.decode === "function") img.decode().catch(() => {});
      setTimeout(loadNext, 60);
    };
  }
  setTimeout(loadNext, 600);
}

// Init
loadFromURL();
refreshCharCounters();
animate();
preloadBackgrounds();

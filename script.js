// 1. 手機端導航選單切換
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks) navLinks.classList.remove("active");
  });
});

// 2. 動態生成 360° 黑膠唱片式環繞音頻線條
const visualizerCircle = document.getElementById("visualizerCircle");
const totalBars = 60;
const barElements = [];

if (visualizerCircle) {
  for (let i = 0; i < totalBars; i++) {
    const bar = document.createElement("div");
    bar.classList.add("visualizer-bar");

    // 計算角度將線條均勻排成圓形
    const rotationAngle = (i * 360) / totalBars;
    bar.style.transform = `rotate(${rotationAngle}deg) translateY(-85px)`;

    // 讓跳動的音頻線顏色交替
    if (i % 2 === 0) bar.style.backgroundColor = "#A78BFA";
    if (i % 3 === 0) bar.style.backgroundColor = "#DDD6FE";
    if (i % 5 === 0) bar.style.backgroundColor = "#F472B6";

    visualizerCircle.appendChild(bar);
    barElements.push(bar);
  }
}

// 3. 背景音樂控制與 360° 起伏動畫聯動
const bgMusic = document.getElementById("bgMusic");
const musicNavBtn = document.getElementById("musicNavBtn");
const musicStatusText = document.getElementById("musicStatusText");
let animationFrameId = null;
let isPlaying = false;

bgMusic.volume = 0.2;

function updateVisualizer() {
  if (!isPlaying) return;

  barElements.forEach((bar, index) => {
    const time = Date.now() * 0.004;
    const waveFormula =
      Math.sin(index * 0.3 + time) * Math.cos(index * 0.1 + time);
    const baseScale = Math.abs(waveFormula) * 3.5 + 0.3;
    const randomSpike = Math.random() > 0.85 ? Math.random() * 2.0 : 0;

    const finalScaleY = baseScale + randomSpike;
    const rotationAngle = (index * 360) / totalBars;

    bar.style.transform = `rotate(${rotationAngle}deg) translateY(-85px) scaleY(${finalScaleY})`;
  });

  animationFrameId = requestAnimationFrame(updateVisualizer);
}

function playMusicEffects() {
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicStatusText.innerText = "音樂：播放中";
      updateVisualizer();

      document.removeEventListener("click", playMusicEffects);
      document.removeEventListener("touchstart", playMusicEffects);
    })
    .catch((err) => console.log("等待手動點擊解鎖", err));
}

document.addEventListener("click", playMusicEffects);
document.addEventListener("touchstart", playMusicEffects);

function toggleMusic() {
  if (bgMusic.paused) {
    isPlaying = true;
    bgMusic.play();
    musicStatusText.innerText = "音樂：播放中";
    updateVisualizer();
  } else {
    isPlaying = false;
    bgMusic.pause();
    musicStatusText.innerText = "音樂：已暫停";
    cancelAnimationFrame(animationFrameId);
    barElements.forEach((bar, i) => {
      const rotationAngle = (i * 360) / totalBars;
      bar.style.transform = `rotate(${rotationAngle}deg) translateY(-85px) scaleY(1)`;
    });
  }
}

if (musicNavBtn) {
  musicNavBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMusic();
  });
}

const avatarWrapper = document.querySelector(".avatar-wrapper");
if (avatarWrapper) {
  avatarWrapper.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMusic();
  });
}

// 4. 控制硬筆書法卡片內馬卡龍按鈕彈窗邏輯
const popup = document.getElementById("artworkPopup");
const popupImg = document.getElementById("popupImg");
const popupTitle = document.getElementById("popupTitle");

function openArtwork(url, title) {
  if (popup && popupImg && popupTitle) {
    popupImg.src = url;
    popupTitle.innerText = title;
    popup.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeArtwork() {
  if (popup) {
    popup.classList.remove("active");
    document.body.style.overflow = "";
  }
}
// 01: ローディング画面の制御
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hide");
  }, 1000); // 1秒表示してからフェードアウト
});

// 02: スクロールアニメーション (Intersection Observer)
const observerOptions = {
  threshold: 0.2 // 20%見えたら発動
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, observerOptions);

// 監視対象を登録
document.querySelectorAll(".animate-scroll").forEach((el) => {
  observer.observe(el);
});

// 03: スライドショーの制御
const slideImages = [
  "images/band1.webp",
  "images/band2.webp",
  "images/band3.webp",
  "images/band4.webp",
];

let currentIndex = 0;
const slideElement = document.getElementById("slide-img");

function updateSlide() {
  if (!slideElement) return;

  // 一旦透明にする
  slideElement.style.opacity = 0;

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % slideImages.length;
    slideElement.src = slideImages[currentIndex];
    slideElement.style.opacity = 1;
  }, 1000); // フェードアウトを待ってから切り替え
}

// 初回表示
if (slideElement) {
  slideElement.style.opacity = 1;
  setInterval(updateSlide, 4000); // 4秒ごとに切り替え
}
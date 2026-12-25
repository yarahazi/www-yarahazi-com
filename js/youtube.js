// おすすめ動画一覧
const videoIds = [
  "GRDoSVlQ9C0",//黒歴史
  "dQ-CHzGpGj0",//デイトナ
  "ieL2utLdVZ8",//鈴鹿
  "eo1fWn6FY00",//グランバレー
  "payaSNRpDKg",//ブランズハッチ（優勝）
];

// ランダムに選択
function getRandomVideo() {
  const randomIndex = Math.floor(Math.random() * videoIds.length);
  return videoIds[randomIndex];
}

window.addEventListener("DOMContentLoaded", () => {
  const iframe = document.getElementById("random-video");

  if (iframe) {
    iframe.src = `https://www.youtube.com/embed/${getRandomVideo()}`;
  }
});

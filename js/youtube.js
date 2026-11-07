// おすすめ動画一覧
const videoIds = [
  "GRDoSVlQ9C0",//黒歴史
  "dQ-CHzGpGj0",//デイトナ
  "ieL2utLdVZ8",//鈴鹿
  "eg76IPh7VUk"//SUGO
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

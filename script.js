// ビデオファイルのリストを定義
const videos = [
    'video1.mp4',   // 向日葵
    'video2.mp4',   // 唱
    'video3.mp4',   // クラクラ
    'video4.mp4',   // 踊
    'video5.mp4',   // 夜のピエロ
    'video6.mp4',   // 心という名の不可解
    'video7.mp4',   // 逆光
    'video8.mp4',   // 阿修羅ちゃん
    'video9.mp4',   // レディメイド
    'video10.mp4',  // リベリオン
    'video11.mp4',  // マザーランド
    'video12.mp4',  // ドメスティックでバイオレンス
    'video13.mp4',  // ギラギラ
    'video14.mp4',  // ウタカタララバイ
    'video15.mp4',  // 新時代
    'video16.mp4',  // 会いたくて
    'video17.mp4',  // オールナイトレディオ
    'video18.mp4',  // 神っぽいな
    'video19.mp4',  // Blue Flame
    'video20.mp4',  // FREEDOM
    'video21.mp4',  // unravel
    'video22.mp4',  // ブリキノダンス
    'video23.mp4',  // ラッキー・ブルート
    'video24.mp4',  // 永遠のあくる日
    'video25.mp4'   // 会いたくて
];

// ビデオ要素を取得
const videoElement = document.getElementById("videoPlayer");

// 現在再生中のビデオのインデックス
let currentVideoIndex = 0;

// ビデオをランダムに選択
function getRandomVideo() {
    const randomIndex = Math.floor(Math.random() * videos.length);
    return videos[randomIndex];
}

// ビデオを変更して再生
function changeVideoAndPlay() {
    const randomVideo = getRandomVideo();
    videoElement.src = randomVideo;
    videoElement.load();
    videoElement.play();
    currentVideoIndex = videos.indexOf(randomVideo);
}

// 最初のビデオを再生
changeVideoAndPlay();

// ビデオが終了したときに次のビデオを再生
videoElement.addEventListener('ended', () => {
    currentVideoIndex = (currentVideoIndex + 1) % videos.length;
    const nextVideo = videos[currentVideoIndex];
    videoElement.src = nextVideo;
    videoElement.load();
    videoElement.play();
});



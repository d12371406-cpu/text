var player;

// 1. 載入 YouTube IFrame Player API
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// 2. 當 API 準備好後，建立播放器
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'jYSlpC6Ud2A', // 這裡換成你要的 SKZ 歌曲 ID (例如 Divine 的影片 ID)
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'jYSlpC6Ud2A' // 若要循環播放，需重複影片 ID
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    console.log("YouTube 播放器已就緒");
}

// 3. 點擊按鈕時播放音樂並切換頁面
document.getElementById('start-btn').addEventListener('click', function() {
    if (player && player.playVideo) {
        player.playVideo(); // 啟動 YouTube 音樂
    }

    // 轉場動畫
    const overlay = document.getElementById('overlay');
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
        document.getElementById('main-site').style.display = 'block';
    }, 1000);
});
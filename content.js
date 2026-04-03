(() => {
  let currentRotation = 0;
  let button = null;

  function createRotateButton() {
    if (document.getElementById('yt-rotate-btn')) return;

    button = document.createElement('button');
    button.id = 'yt-rotate-btn';
    button.title = 'Xoay video';
    button.innerHTML = '↻';
    button.addEventListener('click', rotateVideo);
    document.body.appendChild(button);
  }

  function rotateVideo() {
    const video = document.querySelector('video');
    if (!video) return;

    const container = document.querySelector('#movie_player .html5-video-container');
    if (!container) return;

    currentRotation = (currentRotation + 90) % 360;

    if (currentRotation === 0) {
      video.style.transform = '';
      video.style.transformOrigin = '';
      button.innerHTML = '↻';
      button.title = 'Xoay video';
    } else {
      const player = document.querySelector('#movie_player');
      const playerW = player.clientWidth;
      const playerH = player.clientHeight;

      if (currentRotation === 90 || currentRotation === 270) {
        // After rotating 90/270, the video's width becomes its height
        // Scale down so it fits within the player bounds
        const scale = playerH / playerW;
        video.style.transform = `rotate(${currentRotation}deg) scale(${scale})`;
      } else {
        video.style.transform = `rotate(${currentRotation}deg)`;
      }

      video.style.transformOrigin = 'center center';
      button.innerHTML = `${currentRotation}°`;
      button.title = `Đã xoay ${currentRotation}° - Click để xoay tiếp`;
    }
  }

  function init() {
    createRotateButton();
  }

  // YouTube is SPA, watch for navigation
  const observer = new MutationObserver(() => {
    if (location.pathname === '/watch') {
      init();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  if (location.pathname === '/watch') {
    init();
  }
})();

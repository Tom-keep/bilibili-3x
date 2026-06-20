(function () {
  const TARGET_RATE = 3;
  const HOTKEY_CODE = "Digit3";
  const NOTICE_ID = "bilibili-3x-shortcut-notice";
  let savedRate = null;

  function findVideo() {
    const videos = Array.from(document.querySelectorAll("video"));
    return videos.find((video) => !video.paused) || videos[0] || null;
  }

  function showNotice(message) {
    let notice = document.getElementById(NOTICE_ID);

    if (!notice) {
      notice = document.createElement("div");
      notice.id = NOTICE_ID;
      Object.assign(notice.style, {
        position: "fixed",
        top: "72px",
        right: "24px",
        zIndex: "2147483647",
        padding: "10px 14px",
        borderRadius: "8px",
        background: "rgba(20, 20, 24, 0.9)",
        color: "#fff",
        fontSize: "14px",
        lineHeight: "20px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.22)",
        opacity: "0",
        transform: "translateY(-6px)",
        transition: "opacity 160ms ease, transform 160ms ease",
        pointerEvents: "none"
      });
      document.documentElement.appendChild(notice);
    }

    notice.textContent = message;
    requestAnimationFrame(() => {
      notice.style.opacity = "1";
      notice.style.transform = "translateY(0)";
    });

    clearTimeout(showNotice.timer);
    showNotice.timer = setTimeout(() => {
      notice.style.opacity = "0";
      notice.style.transform = "translateY(-6px)";
    }, 1200);
  }

  function togglePlaybackRate() {
    const video = findVideo();

    if (!video) {
      showNotice("\u6ca1\u6709\u627e\u5230\u89c6\u9891");
      return;
    }

    if (video.playbackRate === TARGET_RATE && savedRate !== null) {
      video.playbackRate = savedRate;
      video.defaultPlaybackRate = savedRate;
      showNotice("\u5df2\u6062\u590d\u5230 " + savedRate + "x \u901f\u5ea6");
      savedRate = null;
      return;
    }

    savedRate = video.playbackRate || 1;
    video.playbackRate = TARGET_RATE;
    video.defaultPlaybackRate = TARGET_RATE;
    showNotice("\u5df2\u5207\u6362\u5230 3x \u901f\u5ea6");
  }

  window.addEventListener(
    "keydown",
    (event) => {
      const isHotkey = event.altKey && event.code === HOTKEY_CODE && !event.ctrlKey && !event.metaKey;

      if (!isHotkey || event.repeat) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      togglePlaybackRate();
    },
    true
  );
})();

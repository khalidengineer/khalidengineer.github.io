(() => {
  const AUTO_FULLSCREEN_DELAY_MS = 5000;
  const stage = document.getElementById("menuContainer");

  function getFullscreenElement() {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null
    );
  }

  async function enterFullscreen() {
    if (getFullscreenElement()) {
      return;
    }

    const target = document.documentElement;
    const requestMethod =
      target.requestFullscreen ||
      target.webkitRequestFullscreen ||
      target.mozRequestFullScreen ||
      target.msRequestFullscreen;

    if (!requestMethod) {
      return;
    }

    try {
      const result = requestMethod.call(target);
      if (result && typeof result.then === "function") {
        await result;
      }
    } catch (_err) {
      // Modern browsers block automatic fullscreen without a user gesture;
      // clicking or tapping anywhere on the page will enter fullscreen immediately.
    }
  }

  // Attempt automatic fullscreen 5 seconds after load
  const autoTimer = window.setTimeout(() => {
    enterFullscreen();
  }, AUTO_FULLSCREEN_DELAY_MS);

  // Enter fullscreen immediately on any light click / tap / key press
  function handleUserTrigger() {
    window.clearTimeout(autoTimer);
    enterFullscreen();
  }

  stage.addEventListener("click", handleUserTrigger);
  stage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " " || event.key.toLowerCase() === "f") {
      event.preventDefault();
      handleUserTrigger();
    }
  });
})();

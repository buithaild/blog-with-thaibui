(() => {
  const comments = document.querySelector(".post-comments");

  if (!comments) {
    return;
  }

  let syncedFrame;
  let syncedTheme;

  const syncTheme = () => {
    const frame = comments.querySelector("iframe.giscus-frame");
    const theme = document.body.dataset.mdColorScheme === "slate" ? "dark" : "light";

    if (!frame?.contentWindow || (frame === syncedFrame && theme === syncedTheme)) {
      return;
    }

    frame.contentWindow.postMessage(
      { giscus: { setConfig: { theme } } },
      "https://giscus.app"
    );

    syncedFrame = frame;
    syncedTheme = theme;
  };

  const observer = new MutationObserver(syncTheme);
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["data-md-color-scheme"]
  });
  observer.observe(comments, { childList: true, subtree: true });

  syncTheme();
})();

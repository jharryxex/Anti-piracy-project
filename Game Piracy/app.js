chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    // Only act on main page navigations (ignores iframes/ads)
    if (details.frameId !== 0) return;
// views the details of the new url
    const url = new URL(details.url);

  // if people access these domains it will view these details
    if (
        url.hostname === "steamunlocked.net" ||
        url.hostname === "www.steamunlocked.net" ||
        url.hostname === "steamunlocked.org" ||
        url.hostname === "www.steamunlocked.org"
    ) {
      // Then if urls match in the if statement.
      // Then it will block and redirect them to another site.
        chrome.tabs.update(details.tabId, {
            url: "https://example.com/blocked.html"
        });
    }
});

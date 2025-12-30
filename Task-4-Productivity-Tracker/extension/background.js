let activeTab = null;
let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (info) => {
  const tab = await chrome.tabs.get(info.tabId);
  trackTime(tab.url);
});

chrome.tabs.onUpdated.addListener((id, change, tab) => {
  if (change.status === "complete") {
    trackTime(tab.url);
  }
});

function trackTime(url) {
  if (!url) return;

  const now = Date.now();
  const elapsed = Math.floor((now - startTime) / 1000);

  if (activeTab) {
    chrome.storage.local.get("timeData", (res) => {
      const data = res.timeData || {};
      data[activeTab] = (data[activeTab] || 0) + elapsed;
      chrome.storage.local.set({ timeData: data });
    });
  }

  try {
    activeTab = new URL(url).hostname;
  } catch {
    activeTab = "unknown";
  }

  startTime = now;
}

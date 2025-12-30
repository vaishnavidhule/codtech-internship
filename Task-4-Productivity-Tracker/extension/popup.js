document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get("timeData", (res) => {
    const data = res.timeData || {};

    let productiveTime = 0;
    let unproductiveTime = 0;

    const productiveSites = ["github.com", "leetcode.com", "stackoverflow.com"];
    const unproductiveSites = ["youtube.com", "facebook.com", "instagram.com"];

    for (let site in data) {
      if (productiveSites.some(p => site.includes(p))) {
        productiveTime += data[site];
      }
      if (unproductiveSites.some(u => site.includes(u))) {
        unproductiveTime += data[site];
      }
    }

    document.getElementById("productive").innerText =
      "Productive: " + productiveTime + " sec";

    document.getElementById("unproductive").innerText =
      "Unproductive: " + unproductiveTime + " sec";
  });
});

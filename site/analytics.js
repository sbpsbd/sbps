/* SBPS public-site analytics: Cloudflare Web Analytics only. */
(() => {
  "use strict";
  const token = String((window.SBPS_ANALYTICS_CONFIG || {}).cloudflareToken || "").trim();
  if (!token || window.__sbpsCloudflareLoaded) return;
  window.__sbpsCloudflareLoaded = true;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
  document.head.appendChild(script);
})();

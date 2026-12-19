/* SBPS public-site analytics. GA4 is enabled; Cloudflare is enabled after its token is added. */
(() => {
  "use strict";
  const config = window.SBPS_ANALYTICS_CONFIG || {};
  const gaId = String(config.ga4MeasurementId || "").trim();
  const cfToken = String(config.cloudflareToken || "").trim();

  if (gaId && /^G-[A-Z0-9]+$/.test(gaId) && !window.__sbpsGa4Loaded) {
    window.__sbpsGa4Loaded = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { send_page_view: true });
  }

  if (cfToken && !window.__sbpsCloudflareLoaded) {
    window.__sbpsCloudflareLoaded = true;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({ token: cfToken }));
    document.head.appendChild(script);
  }
})();

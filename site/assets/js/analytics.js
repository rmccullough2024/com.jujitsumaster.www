// Optional GTM adapter. This module is not loaded by the review page.
// Call only after an approved consent interface returns an analytics grant.
// Review the container (including built-in/additional consent checks) before enabling.
let started = false;
export function activateAnalytics({containerId, analyticsConsent} = {}) {
  if (started || analyticsConsent !== true || !/^GTM-[A-Z0-9]+$/.test(containerId ?? "")) return false;
  started = true;
  const dataLayer = window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied"
  });
  gtag("consent", "update", {analytics_storage: "granted"});
  dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(containerId);
  document.head.append(script);
  return true;
}
export function revokeAnalytics() {
  if (!started) return false;
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "update", {analytics_storage: "denied"});
  // Clear analytics cookies via the approved consent integration and reload
  // without activation if the selected tags require that lifecycle.
  return true;
}

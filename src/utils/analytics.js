// Safe Google Analytics 4 helper (Measurement ID: G-ZM9DDPD0F9)
// Never sends PII, search text, Local Storage state, or backup file contents.

export function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackPageView(pageTitle) {
  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_title: pageTitle || document.title,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.hash,
    });
  }
}

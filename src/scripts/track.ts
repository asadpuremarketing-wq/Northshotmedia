/** Sends an event to Google Tag Manager, or straight to Google Analytics when only that is set up. */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (window.gtag) window.gtag('event', event, params);
  else (window.dataLayer ??= []).push({ event, ...params });
}

/**
 * Pushes a conversion event to the dataLayer. Works with Google Tag Manager, and with GA4
 * (gtag) when it is configured. Safe to call when no analytics is installed.
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag === 'function') w.gtag('event', event, params);
  else w.dataLayer.push({ event, ...params });
}

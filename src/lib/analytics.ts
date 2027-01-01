export const CONSENT_STORAGE_KEY = 'spiritual_meaning_storage_consent_v1';

export type ConsentChoice = 'accepted' | 'essential';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA4_ID = (import.meta.env?.VITE_GA4_MEASUREMENT_ID || '').trim();
let gaScriptInjected = false;
let gaConfigured = false;

function ensureGtagStub() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

export function getSavedConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { choice?: string };
    if (parsed.choice === 'accepted' || parsed.choice === 'essential') {
      return parsed.choice;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ choice, savedAt: new Date().toISOString() })
    );
  } catch {
    // ignore storage errors
  }
  applyAnalyticsConsent(choice, true);
}

export function applyAnalyticsConsent(choice: ConsentChoice | null, emitPageView = false): void {
  if (typeof window === 'undefined') return;

  ensureGtagStub();

  const analyticsGranted = choice === 'accepted';

  // Always update Google Consent Mode v2 so GTM (GTM-W5VXD5QP) and any direct GA4 tag stay in sync.
  window.gtag?.('consent', 'update', {
    analytics_storage: analyticsGranted ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  window.dataLayer?.push({
    event: 'consent_update',
    analytics_consent: analyticsGranted ? 'granted' : 'denied',
  });

  if (!analyticsGranted) return;

  if (emitPageView) {
    // Send an immediate page_view into GTM dataLayer when the visitor grants consent.
    window.dataLayer?.push({
      event: 'page_view',
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }

  // Optional direct GA4 Measurement ID fallback (only used if VITE_GA4_MEASUREMENT_ID is set).
  if (GA4_ID) {
    if (!gaScriptInjected) {
      gaScriptInjected = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
      document.head.appendChild(script);
    }

    if (!gaConfigured) {
      gaConfigured = true;
      window.gtag?.('js', new Date());
      window.gtag?.('config', GA4_ID, {
        send_page_view: false,
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }

    window.gtag?.('event', 'page_view', {
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }
}

export function trackPageView(pagePath: string, pageTitle?: string): void {
  if (typeof window === 'undefined') return;
  if (getSavedConsent() !== 'accepted') return;

  const title = pageTitle || document.title;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_view',
    page_path: pagePath,
    page_location: window.location.href,
    page_title: title,
  });

  if (GA4_ID && gaConfigured) {
    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: title,
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (getSavedConsent() !== 'accepted') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...(params || {}),
  });

  if (GA4_ID && gaConfigured) {
    window.gtag?.('event', eventName, params);
  }
}

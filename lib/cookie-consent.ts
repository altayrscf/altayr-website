export const cookiePolicyPath = "/cookie-policy";
export const preferenceCookie = "altayr_cookie_preferences";

const analyticsId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export const ga4Id = analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) ? analyticsId : undefined;
export const metaPixelId = pixelId && /^\d+$/.test(pixelId) ? pixelId : undefined;

// Changing the configured tools requires a new choice, including when a
// vendor is first added to a category the visitor previously accepted.
const version = "1:" + (ga4Id || "-") + ":" + (metaPixelId || "-");

export type OptionalConsent = { statistics: boolean; advertising: boolean };
export const necessaryOnly: OptionalConsent = { statistics: false, advertising: false };

export function preferenceValue(cookies: string): string | null {
  const prefix = preferenceCookie + "=";
  const entry = cookies.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : null;
}

export function parsePreferences(value: string | null): OptionalConsent | null {
  if (!value) return null;
  try {
    const data = JSON.parse(decodeURIComponent(value));
    if (data?.version !== version || typeof data.expires !== "number" ||
        !Number.isFinite(data.expires) || data.expires <= Date.now() ||
        typeof data.statistics !== "boolean" || typeof data.advertising !== "boolean") {
      return null;
    }
    return { statistics: data.statistics, advertising: data.advertising };
  } catch {
    return null;
  }
}

export function readPreferences(cookies: string): OptionalConsent | null {
  return parsePreferences(preferenceValue(cookies));
}

export function storePreferences(consent: OptionalConsent) {
  const expiry = new Date();
  expiry.setUTCFullYear(expiry.getUTCFullYear() + 1);
  const value = encodeURIComponent(JSON.stringify({
    statistics: consent.statistics,
    advertising: consent.advertising,
    expires: expiry.getTime(),
    version,
  }));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = preferenceCookie + "=" + value + "; Path=/; SameSite=Lax; Expires=" + expiry.toUTCString() + secure;
  return preferenceValue(document.cookie) === value;
}

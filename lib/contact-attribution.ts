import { readPreferences } from "./cookie-consent";

const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
let captured: Record<string, string> = {};

export function readContactAttribution() {
  if (!readPreferences(document.cookie)?.advertising) {
    captured = {};
    return captured;
  }

  const page = new URL(window.location.href);
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const parse = (url: URL) => {
    const values: Record<string, string> = {};
    for (const key of attributionKeys) {
      const value = url.searchParams.get(key)?.trim().slice(0, 250);
      if (value) values[key] = value;
    }
    return values;
  };

  const current = parse(page);
  if (Object.keys(current).length) captured = current;
  if (!Object.keys(captured).length && referrer?.origin === page.origin) captured = parse(referrer);
  return captured;
}

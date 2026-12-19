import { ga4Id, metaPixelId, readPreferences } from "./cookie-consent";
import { readContactAttribution } from "./contact-attribution";

type MetaPixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  push: (...args: unknown[]) => void;
  queue: IArguments[];
  loaded: boolean;
  version: string;
};

type TrackingWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  fbq?: MetaPixel;
  _fbq?: MetaPixel;
};

let analyticsLoaded = false;
let analyticsInitialized = false;
let pixelLoaded = false;
let pixelInitialized = false;
let pixelConsentGranted = false;
let lastPixelPath: string | undefined;

function loadScript(id: string, src: string, onLoad: () => void) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  script.onload = onLoad;
  script.onerror = () => script.remove();
  document.head.append(script);
}

function syncAnalytics(tracking: TrackingWindow, id: string, allowed: boolean) {
  Reflect.set(tracking, "ga-disable-" + id, !allowed);
  if (!allowed || analyticsInitialized) return;

  if (analyticsLoaded) {
    initializeAnalytics(tracking, id);
    return;
  }
  loadScript("altayr-ga4", "https://www.googletagmanager.com/gtag/js?id=" + id, () => {
    analyticsLoaded = true;
    if (!readPreferences(document.cookie)?.statistics) return;
    initializeAnalytics(tracking, id);
  });
}

function initializeAnalytics(tracking: TrackingWindow, id: string) {
  if (analyticsInitialized) return;
  analyticsInitialized = true;
  tracking.gtag?.("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  tracking.gtag?.("js", new Date());
  tracking.gtag?.("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

function syncPixel(tracking: TrackingWindow, id: string, allowed: boolean, pathname: string) {
  const fbq = tracking.fbq;
  if (!fbq) return;
  if (!allowed) {
    if (pixelConsentGranted) fbq("consent", "revoke");
    pixelConsentGranted = false;
    lastPixelPath = undefined;
    return;
  }

  if (!pixelLoaded) {
    loadScript("altayr-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js", () => {
      pixelLoaded = true;
      syncTracking(window.location.pathname);
    });
    return;
  }
  if (!pixelConsentGranted) fbq("consent", "grant");
  pixelConsentGranted = true;
  if (!pixelInitialized) {
    fbq("set", "autoConfig", false, id);
    fbq("init", id);
    pixelInitialized = true;
  }
  if (lastPixelPath !== pathname) {
    fbq("track", "PageView");
    lastPixelPath = pathname;
  }
}

function deleteOptionalCookies(statistics: boolean, advertising: boolean) {
  if (statistics && advertising) return;
  const domains = [""];
  const hostname = window.location.hostname;
  if (hostname.includes(".")) domains.push("; Domain=" + hostname);
  if (hostname.endsWith(".altayr.it")) domains.push("; Domain=altayr.it");

  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=", 1)[0];
    const isAnalytics = /^_ga(?:_[A-Z0-9]+)?$/i.test(name);
    const isPixel = name === "_fbp" || name === "_fbc";
    if ((!statistics && isAnalytics) || (!advertising && isPixel)) {
      for (const domain of domains) {
        document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + domain;
      }
    }
  }
}

export function syncTracking(pathname: string) {
  const choice = readPreferences(document.cookie);
  const statistics = Boolean(ga4Id) && choice?.statistics === true;
  const advertising = Boolean(metaPixelId) && choice?.advertising === true;
  const tracking: TrackingWindow = window;

  if (ga4Id) {
    if (statistics && !tracking.gtag) {
      tracking.dataLayer ||= [];
      tracking.gtag = function () {
        // The vendor's command queue uses Arguments objects.
        // eslint-disable-next-line prefer-rest-params
        tracking.dataLayer?.push(arguments);
      };
    }
    syncAnalytics(tracking, ga4Id, statistics);
  }

  if (metaPixelId) {
    if (advertising && !tracking.fbq) {
      const pixel = function (...args: unknown[]) {
        if (pixel.callMethod) pixel.callMethod(...args);
        // eslint-disable-next-line prefer-rest-params
        else pixel.queue.push(arguments);
      } as MetaPixel;
      pixel.push = pixel;
      pixel.queue = [];
      pixel.loaded = true;
      pixel.version = "2.0";
      tracking.fbq = tracking._fbq = pixel;
    }
    syncPixel(tracking, metaPixelId, advertising, pathname);
  }

  deleteOptionalCookies(statistics, advertising);
  readContactAttribution();
}

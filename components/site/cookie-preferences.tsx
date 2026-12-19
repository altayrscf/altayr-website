"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode,
} from "react";
import {
  cookiePolicyPath, ga4Id, metaPixelId, necessaryOnly, parsePreferences, preferenceValue,
  storePreferences, type OptionalConsent,
} from "@/lib/cookie-consent";
import { syncTracking } from "@/lib/optional-tracking";

const preferencesChanged = "altayr-cookie-preferences-changed";
const OpenPreferences = createContext<(() => void) | null>(null);

function subscribe(onChange: () => void) {
  const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(preferencesChanged) : null;
  channel?.addEventListener("message", onChange);
  window.addEventListener(preferencesChanged, onChange);
  window.addEventListener("pageshow", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    channel?.close();
    window.removeEventListener(preferencesChanged, onChange);
    window.removeEventListener("pageshow", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const getPreference = () => preferenceValue(document.cookie);
const getServerPreference = () => undefined;

function announceChange() {
  window.dispatchEvent(new Event(preferencesChanged));
  if (typeof BroadcastChannel === "function") {
    const channel = new BroadcastChannel(preferencesChanged);
    channel.postMessage(null);
    channel.close();
  }
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  const open = useContext(OpenPreferences);
  return (
    <button className={"cookie-settings-link " + className} type="button" aria-haspopup="dialog"
      onClick={open ?? undefined}>
      Preferenze cookie
    </button>
  );
}

function CookiePolicyLink({ onNavigate }: { onNavigate?: () => void }) {
  return <Link href={cookiePolicyPath} onNavigate={onNavigate}>Cookie policy</Link>;
}

export function CookiePreferences({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const saved = useSyncExternalStore(subscribe, getPreference, getServerPreference);
  const consent = saved === undefined ? null : parsePreferences(saved);
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<OptionalConsent>(necessaryOnly);
  const [dismissedWithoutStorage, setDismissedWithoutStorage] = useState(false);
  const [storageError, setStorageError] = useState<"banner" | "dialog" | null>(null);

  useEffect(() => {
    if (saved !== undefined) syncTracking(pathname);
  }, [pathname, saved]);

  function openSettings() {
    setDraft(consent ?? necessaryOnly);
    setStorageError(null);
    dialog.current?.showModal();
  }

  function save(choice: OptionalConsent) {
    const persisted = storePreferences(choice);
    if (!persisted && (choice.statistics || choice.advertising)) {
      setStorageError(dialog.current?.open ? "dialog" : "banner");
      return;
    }

    syncTracking(pathname);
    announceChange();
    setDismissedWithoutStorage(!persisted);
    setStorageError(null);
    dialog.current?.close();
  }

  return (
    <OpenPreferences.Provider value={openSettings}>
      {children}
      {saved !== undefined && !consent && !dismissedWithoutStorage && (
        <aside className="cookie-banner" aria-labelledby="cookie-banner-title">
          <button type="button" className="cookie-close" aria-label="Chiudi e usa solo i cookie necessari"
            onClick={() => save(necessaryOnly)}>×</button>
          <h2 id="cookie-banner-title">Le tue preferenze cookie</h2>
          <p>
            Usiamo strumenti necessari per il funzionamento del sito e, con il tuo consenso, strumenti
            facoltativi per statistiche e pubblicità. Puoi cambiare scelta in qualsiasi momento. <CookiePolicyLink />.
          </p>
          <div className="cookie-actions">
            <button type="button" onClick={() => save(necessaryOnly)}>Solo necessari</button>
            <button type="button" onClick={openSettings} aria-haspopup="dialog">Personalizza</button>
            <button type="button" onClick={() => save({ statistics: true, advertising: true })}>
              Accetta tutti
            </button>
          </div>
          {storageError === "banner" && <p role="alert">Il browser non ha salvato le preferenze.</p>}
        </aside>
      )}
      <dialog ref={dialog} className="cookie-dialog" aria-labelledby="cookie-dialog-title"
        onClose={() => setStorageError(null)}>
        <button type="button" className="cookie-close" aria-label="Chiudi le preferenze"
          onClick={() => dialog.current?.close()}>×</button>
        <h2 id="cookie-dialog-title">Preferenze cookie</h2>
        <p>Scegli quali strumenti facoltativi consentire. Per i dettagli consulta la{" "}
          <CookiePolicyLink onNavigate={() => dialog.current?.close()} />.</p>
        <fieldset className="cookie-categories">
          <legend className="cookie-sr-only">Categorie di cookie</legend>
          <div className="cookie-category">
            <div><strong>Necessari</strong><small>Ricordano la scelta espressa in questo pannello.</small></div>
            <span>Sempre attivi</span>
          </div>
          <label className="cookie-category">
            <span>
              <strong>Statistiche</strong>
              <small>{ga4Id ? "Google Analytics 4 misura le visite e le interazioni." : "Google Analytics 4 non è attivo."}</small>
            </span>
            <input type="checkbox" checked={draft.statistics} aria-label="Statistiche"
              onChange={(event) => setDraft({ ...draft, statistics: event.target.checked })} />
          </label>
          <label className="cookie-category">
            <span>
              <strong>Pubblicità</strong>
              <small>
                Misura la provenienza delle richieste di contatto.
                {metaPixelId && " Il Meta Pixel misura anche le interazioni sul sito."}
              </small>
            </span>
            <input type="checkbox" checked={draft.advertising} aria-label="Pubblicità"
              onChange={(event) => setDraft({ ...draft, advertising: event.target.checked })} />
          </label>
        </fieldset>
        <div className="cookie-actions">
          <button type="button" onClick={() => save(necessaryOnly)}>Solo necessari</button>
          <button type="button" onClick={() => save(draft)}>Salva preferenze</button>
        </div>
        {storageError === "dialog" && <p role="alert">Il browser non ha salvato le preferenze.</p>}
      </dialog>
    </OpenPreferences.Provider>
  );
}

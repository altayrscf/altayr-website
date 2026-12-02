"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { readContactAttribution } from "@/lib/contact-attribution";

export function CaptureContactAttribution() {
  const pathname = usePathname();
  useEffect(() => { readContactAttribution(); }, [pathname]);
  return null;
}

const weekdays = [
  ["Lun", "Lunedì"],
  ["Mar", "Martedì"],
  ["Mer", "Mercoledì"],
  ["Gio", "Giovedì"],
  ["Ven", "Venerdì"],
];

export function ContactPreferences({ id, methods, timeSlots }: {
  id: string;
  methods: string[];
  timeSlots: string[];
}) {
  const [method, setMethod] = useState("");
  const [days, setDays] = useState<string[]>([]);

  return (
    <>
      <label htmlFor={id + "-modalita"}>Modalità di contatto preferita</label>
      <select id={id + "-modalita"} name="modalita" value={method} onChange={(event) => {
        setMethod(event.target.value);
        if (event.target.value !== "Telefonata") setDays([]);
      }}>
        <option value="">Scegli una modalità…</option>
        {methods.map((value) => <option key={value}>{value}</option>)}
      </select>
      {method === "Telefonata" && (
        <fieldset className="callback-preferences">
          <legend>Preferenze di richiamata</legend>
          <small>Facoltative. Puoi scegliere più giorni e fasce orarie.</small>
          <fieldset>
            <legend>Giorni preferiti</legend>
            <div className="callback-options">
              {weekdays.map(([short, day]) => (
                <label key={day} className="callback-option">
                  <input type="checkbox" name="giorni" value={day} aria-label={day} checked={days.includes(day)}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setDays((current) => checked ? [...current, day] : current.filter((value) => value !== day));
                    }} />
                  {short}
                </label>
              ))}
              <button type="button" className="callback-option" aria-pressed={!days.length} onClick={() => setDays([])}>
                Nessuna preferenza
              </button>
            </div>
          </fieldset>
          <fieldset>
            <legend>Fasce orarie preferite</legend>
            <div className="callback-options">
              {timeSlots.map((slot) => (
                <label key={slot} className="callback-option">
                  <input type="checkbox" name="quando" value={slot} />
                  {slot}
                </label>
              ))}
            </div>
          </fieldset>
        </fieldset>
      )}
    </>
  );
}

export function ContactSubmission({ children }: { children: ReactNode }) {
  const retry = useRef<{ payload: string; id: string } | null>(null);
  const inFlight = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("sending");
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      firstName: fields.get("nome"),
      lastName: fields.get("cognome"),
      email: fields.get("email"),
      phone: fields.get("telefono"),
      privacyAcknowledged: fields.get("privacy") === "on",
      marketingConsent: fields.get("marketingConsent") === "on",
      answers: {
        contactMethod: fields.get("modalita"),
        contactWindow: fields.getAll("quando").join(", ") || null,
        preferredDays: fields.getAll("giorni"),
        topic: fields.get("ambito"),
        declaredSource: fields.get("provenienza"),
      },
      website: fields.get("website"),
      pageUrl: window.location.origin + window.location.pathname,
      attribution: readContactAttribution(),
    };
    const requestBody = JSON.stringify(payload);
    try {
      if (retry.current?.payload !== requestBody) {
        retry.current = { payload: requestBody, id: crypto.randomUUID() };
      }
      const response = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, submissionId: retry.current.id }),
      });
      if (!response.ok) throw new Error("Contact request failed");
      retry.current = null;
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form method="post" action="/api/contatti" onSubmit={submit}>
      <fieldset key={status === "success" ? "submitted" : "editing"} disabled={status === "sending" || status === "success"}>
        {children}
        <div hidden aria-hidden="true">
          <label>Lascia vuoto questo campo<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      <div className={status === "idle" ? "draft-status" : "grazie"} role="status">
        {status === "sending" && "Invio della richiesta…"}
        {status === "success" && "Grazie. La tua richiesta è stata ricevuta. Un Partner di Altayr ti contatterà personalmente."}
        {status === "error" && "Non siamo riusciti a inviare la richiesta. Controlla i dati e riprova."}
      </div>
    </form>
  );
}

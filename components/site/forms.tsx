import { csv, type Section } from "@/lib/content";
import { emailMarketingConsent } from "@/lib/contact-consent";
import { ContactPreferences, ContactSubmission } from "./contact-submission";
import { DraftForm } from "./interactions";
import { Asset, Copy } from "./primitives";

export function Faces({ section }: { section: Section }) {
  const images = csv(section.volti);
  if (!images.length && !section.voltiTesto) return null;
  return (
    <div className="volti">
      {images.map((src, index) => <Asset key={index} src={src} alt="" sizes="54px" />)}
      <Copy as="span" value={section.voltiTesto} />
    </div>
  );
}

function SelectField({ id, name, label, values, placeholder }: {
  id: string; name: string; label: string; values?: string; placeholder?: string;
}) {
  if (!values) return null;
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name}>
        {placeholder && <option value="">{placeholder}</option>}
        {csv(values).map((option) => <option key={option}>{option}</option>)}
      </select>
    </>
  );
}

function FormCard({ section, id, connected = false }: { section: Section; id: string; connected?: boolean }) {
  const contactFields = csv(section.campi).map((label, index) => {
    const fieldId = id + "-field-" + index;
    const name = label.toLowerCase();
    const isEmail = /e-?mail/i.test(label);
    const isTelephone = /telefono|numero/i.test(label) && !isEmail;
    const type = isEmail ? "email" : isTelephone ? "tel" : "text";
    const autoComplete = isEmail || isTelephone ? type
      : name === "nome" ? "given-name" : name === "cognome" ? "family-name" : "on";

    return (
      <div key={fieldId}>
        <label htmlFor={fieldId}>{label}{connected && <span aria-hidden="true"> *</span>}</label>
        <input id={fieldId} name={name} type={type} autoComplete={autoComplete} required />
      </div>
    );
  });

  const fields = (
    <>
      {connected ? (
        <>
          <small>I campi con * sono obbligatori.</small>
          <div className="contact-fields">{contactFields}</div>
          <ContactPreferences id={id} methods={csv(section.modalita)} timeSlots={csv(section.quando)} />
        </>
      ) : (
        <>
          {contactFields}
          <SelectField id={id + "-modalita"} name="modalita" label="Modalità di contatto preferita" values={section.modalita} />
          <SelectField id={id + "-quando"} name="quando" label="Quando preferisci essere richiamato" values={section.quando} />
        </>
      )}
      <SelectField id={id + "-ambito"} name="ambito" label="Qual è l’ambito principale di confronto? (facoltativo)"
        values={section.ambito} placeholder="Scegli un ambito…" />
      <SelectField id={id + "-provenienza"} name="provenienza" label="Come ci hai trovato?"
        values={section.provenienza} placeholder="Scegli…" />
      {connected && (
        <div>
          <Copy as="small" value={section.nota} />
          <label className="contact-privacy">
            <input type="checkbox" name="privacy" required />
            <span>Ho letto l’informativa privacy.<span aria-hidden="true"> *</span></span>
          </label>
          <label className="contact-privacy">
            <input type="checkbox" name="marketingConsent" />
            <span>{emailMarketingConsent.wording}</span>
          </label>
        </div>
      )}
      <button className="button" type="submit">{section.bottone || "Invia"}</button>
    </>
  );
  return (
    <div className="form-card">
      <Faces section={section} />
      <Copy as="h3" value={section.moduloTitolo} />
      <Copy as="p" value={section.moduloTesto} />
      {connected ? <ContactSubmission>{fields}</ContactSubmission> : <DraftForm reply={section.grazie || "Grazie."}>{fields}</DraftForm>}
      {!connected && <Copy as="small" value={section.nota} />}
    </div>
  );
}

export function Contact({ section, index }: { section: Section; index: number }) {
  return (
    <div className="wrap form-grid">
      <div>
        <Copy as="span" className="eyebrow" value={section.eyebrow} />
        <Copy as={index === 0 ? "h1" : "h2"} value={section.titolo} />
        <Copy as="div" className="rich" value={section.testo} />
        <Asset src={section.immagine} className="luogo" alt="Sede di Altayr" sizes="(max-width: 860px) 100vw, 55vw" />
        <Copy as="p" className="indirizzi" value={section.indirizzi} />
      </div>
      <FormCard section={section} id={"contatto-" + index} connected />
    </div>
  );
}

export function Campaign({ section }: { section: Section }) {
  return (
    <div className="wrap form-grid camp">
      <div>
        <Copy as="h1" value={section.titolo} />
        <Copy as="p" className="mut" value={section.testo} />
        <ul>{csv(section.punti).map((point) => <li key={point}>{point}</li>)}</ul>
        <Copy as="div" className="video" value={section.video} />
      </div>
      <FormCard section={section} id="campagna" />
    </div>
  );
}

export function Newsletter({ section }: { section: Section }) {
  return (
    <div className="wrap" id="lettera">
      <div className="news">
        <div>
          <Copy as="h2" value={section.titolo} />
          <Copy as="p" className="mut" value={section.testo} />
        </div>
        <div>
          <DraftForm reply="Grazie. Bozza: l’iscrizione non è ancora attiva.">
            <input type="email" name="email" autoComplete="email" required placeholder="La tua email" aria-label="La tua email" />
            <button className="button" type="submit">{section.bottone}</button>
          </DraftForm>
          <Copy as="small" value={section.nota} />
        </div>
      </div>
    </div>
  );
}

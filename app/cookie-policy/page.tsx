import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/site/cookie-preferences";
import { Site } from "@/components/site/site";
import { site, type SitePage } from "@/lib/content";
import { cookiePolicyPath, preferenceCookie } from "@/lib/cookie-consent";

const page: SitePage = { id: "cookie-policy", titolo: "Cookie policy", menu: false, sezioni: [] };
const privacyUrl = site.linkLegali.find(({ testo }) => testo === "Privacy")?.link;

export const metadata: Metadata = {
  title: "Cookie policy — Altayr",
  description: "Gli strumenti usati da altayr.it, le loro finalità e come gestire le preferenze cookie.",
  alternates: { canonical: cookiePolicyPath },
};

export default function CookiePolicyPage() {
  return (
    <Site page={page}>
      <article className="sec bg-chiaro">
        <div className="wrap cookie-policy">
          <h1>Cookie policy di altayr.it</h1>
          <p>Ultimo aggiornamento <strong><time dateTime="2026-12-23">23 dicembre 2026</time></strong></p>

          <h2>Chi gestisce il sito</h2>
          <p>
            Il sito è gestito da <strong>Altayr SCF S.r.l. Società Benefit</strong>, P. IVA IT14406860966.
            Per i recapiti del titolare, il trattamento dei dati raccolti, la loro conservazione
            e i tuoi diritti, consulta l’<a href={privacyUrl}>Informativa privacy</a>.
          </p>

          <h2>Quali strumenti usa il sito</h2>
          <p>
            I cookie sono piccoli file che un sito può salvare nel browser. Il sito può anche usare altri
            strumenti, come script di misurazione e pixel pubblicitari. Le durate indicate qui riguardano
            i cookie o gli identificatori sul dispositivo. Il browser può applicare scadenze più brevi.
            I periodi di conservazione dei dati già raccolti sono descritti nell’<a href={privacyUrl}>Informativa privacy</a>.
          </p>

          <div className="cookie-policy-table">
            <table aria-label="Categorie e durata degli strumenti">
              <thead>
                <tr>
                  <th scope="col">Categoria</th>
                  <th scope="col">Strumento e fornitore</th>
                  <th scope="col">A cosa serve</th>
                  <th scope="col">Cookie o identificatore e durata</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Necessari</th>
                  <td>Banner gestito da Altayr</td>
                  <td>Ricorda la scelta espressa nel banner, compreso il rifiuto. Opera senza richiedere un ulteriore consenso.</td>
                  <td><code>{preferenceCookie}</code>, cookie tecnico di prima parte. Durata prevista 12 mesi dalla registrazione della scelta.</td>
                </tr>
                <tr>
                  <th scope="row">Statistiche</th>
                  <td>Google Analytics 4 · Google Ireland Limited</td>
                  <td>Misura le visite e le interazioni per capire come viene usato il sito. Si attiva solo se acconsenti alla categoria <strong>Statistiche</strong>.</td>
                  <td><code>_ga</code> distingue i visitatori. <code>_ga_&lt;ID&gt;</code> conserva lo stato della sessione. Durata predefinita 2 anni ciascuno.</td>
                </tr>
                <tr>
                  <th scope="row">Pubblicità</th>
                  <td>Meta Pixel · Meta Platforms Ireland Limited</td>
                  <td>Misura le interazioni sul sito e l’efficacia delle campagne Meta. Si attiva solo se acconsenti alla categoria <strong>Pubblicità</strong>.</td>
                  <td>Con i cookie di prima parte attivi, dopo il consenso il Pixel crea automaticamente <code>_fbp</code> (ID del browser) se manca e imposta <code>_fbc</code> (ID del clic) solo se trova il parametro <code>fbclid</code> nell’URL. Entrambi durano in genere 90 giorni.</td>
                </tr>
                <tr>
                  <th scope="row">Pubblicità</th>
                  <td>Attribuzione delle richieste di contatto · Altayr</td>
                  <td>
                    Con il tuo consenso alla categoria Pubblicità, il sito usa i parametri della
                    campagna presenti nei link, come i parametri UTM e gli identificativi di clic{" "}
                    <code>gclid</code> e <code>fbclid</code>, per capire da quale campagna proviene
                    una richiesta di incontro. Se invii il modulo, vengono associati alla richiesta
                    in Plios. Puoi inviare il modulo anche se rifiuti o revochi questo consenso.
                  </td>
                  <td>I valori sono mantenuti temporaneamente in memoria nel browser, senza un cookie dedicato.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <a href="https://support.google.com/analytics/answer/11397207?hl=it">Informazioni sui cookie di GA4</a>
            {" · "}
            <a href="https://www.facebook.com/privacy/policies/cookies/">Informativa sui cookie di Meta</a>
          </p>

          <h2>Come scegliere e modificare le preferenze</h2>
          <p>
            Al primo accesso puoi accettare gli strumenti facoltativi, rifiutarli oppure scegliere le categorie
            che desideri attivare. Se chiudi il banner senza accettare, restano attivi solo gli strumenti necessari.
            Puoi navigare e inviare il modulo per richiedere un incontro anche se rifiuti Statistiche e Pubblicità.
          </p>
          <p>
            Il sito ricorda la tua scelta per 12 mesi. Alla prima visita dopo la scadenza, il banner ti chiederà
            di esprimere nuovamente le tue preferenze. Nel frattempo puoi modificarle in qualsiasi momento
            tramite «Preferenze cookie».
          </p>
          <p>
            Dallo stesso comando nel footer puoi anche revocare il consenso. Dalla revoca, gli strumenti della categoria
            disattivata cessano di raccogliere nuovi dati tramite il sito. Se revochi il consenso alla pubblicità,
            il banner blocca il Meta Pixel e cancella i cookie <code>_fbp</code> e <code>_fbc</code> impostati
            dal sito, se presenti. Puoi anche eliminare i cookie già presenti nelle impostazioni del browser.
          </p>
          <CookieSettingsButton className="cookie-policy-settings" />
        </div>
      </article>
    </Site>
  );
}

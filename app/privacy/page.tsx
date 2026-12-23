import type { Metadata } from "next";
import Link from "next/link";
import { Site } from "@/components/site/site";
import { cookiePolicyPath } from "@/lib/cookie-consent";
import type { SitePage } from "@/lib/content";

const page: SitePage = {
  id: "privacy",
  titolo: "Informativa privacy",
  menu: false,
  sezioni: [],
};

export const metadata: Metadata = {
  title: "Informativa privacy — Altayr",
  description: "Informativa sul trattamento dei dati personali di altayr.it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Site page={page}>
      <article className="sec bg-chiaro">
        <div className="wrap privacy-policy">
          <h1>Informativa sul trattamento dei dati personali di altayr.it</h1>
          <p>Ultimo aggiornamento <time dateTime="2026-12-23">23 dicembre 2026</time></p>

          <section id="titolare">
            <h2>1. Chi tratta i tuoi dati</h2>
            <p>
              Il titolare del trattamento è Altayr Società di Consulenza Finanziaria S.r.l.
              Società Benefit (di seguito «Altayr»), P. IVA 14406860966, con sede legale in Via
              Pastrengo 14, 20159 Milano. Puoi contattare Altayr all’indirizzo{" "}
              <a href="mailto:info@altayr.it">info@altayr.it</a> o via PEC a{" "}
              <a href="mailto:altayr@pec.it">altayr@pec.it</a>.
            </p>
            <p>
              Questa informativa, resa ai sensi dell’art. 13 del Regolamento (UE) 2016/679
              («GDPR»), riguarda la navigazione su altayr.it, le richieste di incontro inviate
              tramite il sito e l’eventuale iscrizione alle comunicazioni promozionali via
              email tramite il modulo.
            </p>
          </section>

          <section>
            <h2>2. Quali dati trattiamo, perché e per quanto tempo</h2>
            <h3>Funzionamento e sicurezza del sito</h3>
            <p>
              Il sito è ospitato su Vercel. Quando accedi al sito, l’infrastruttura di
              hosting tratta dati tecnici come l’indirizzo IP, la data e l’ora, la risorsa
              richiesta e le informazioni trasmesse dal browser. Questi dati servono a rendere
              disponibili le pagine, individuare malfunzionamenti e proteggere il sito da abusi.
              Il trattamento si basa sul legittimo interesse di Altayr al funzionamento e alla
              sicurezza del sito (art. 6, par. 1, lett. f, GDPR). Vercel conserva i log applicativi
              del progetto (Runtime Logs) per 24 ore con la configurazione standard del piano Pro.
            </p>

            <h3>Richiesta di un incontro</h3>
            <p>
              Se invii il modulo, trattiamo nome, cognome, email, telefono e, se li indichi,
              il canale di contatto preferito e l’ambito del confronto. Usiamo questi dati
              per rispondere alla richiesta, ricontattarti e organizzare l’incontro. Se scegli
              WhatsApp, Altayr può scriverti al numero che hai indicato per gestire l’appuntamento.
              Il trattamento si basa sulle misure precontrattuali che ci hai chiesto di adottare
              (art. 6, par. 1, lett. b, GDPR).
            </p>
            <p>
              I campi contrassegnati con un asterisco sono necessari per inviare la richiesta.
              Gli altri campi sono facoltativi. Se rispondi alla domanda «Come ci hai trovato?»,
              useremo la risposta per capire attraverso quali canali le persone arrivano al sito.
            </p>
            <p>
              Le richieste sono registrate nel gestionale Plios. Se la richiesta si conclude senza
              un incarico, conserviamo i dati per un massimo ordinario di 90 giorni dall’ultima
              interazione effettiva con te relativa alla richiesta. Se all’invio del modulo non
              segue uno scambio, i 90 giorni decorrono dalla data di invio. Se comunichi che non
              desideri proseguire, cancelliamo prima i dati che non servono più. Se conferisci un
              incarico, ti forniamo l’informativa relativa al rapporto di consulenza.
            </p>

            <h3>Newsletter e inviti agli eventi via email</h3>
            <p>
              La base giuridica per l’invio della newsletter e degli inviti agli eventi è il
              tuo consenso (art. 6, par. 1, lett. a, GDPR e art. 130 del Codice privacy).
              Puoi inviare la richiesta di incontro anche lasciando vuota la casella facoltativa.
            </p>
            <p>
              Se presti il consenso, conserviamo il tuo indirizzo email per inviarti la newsletter
              e gli inviti agli eventi di Altayr finché la tua iscrizione è attiva e Altayr continua
              a inviare queste comunicazioni. Puoi disiscriverti in qualsiasi momento tramite il
              link presente nelle email. Registriamo in Plios la data, l’origine e la versione del
              testo del consenso. La revoca non incide sulla liceità del trattamento precedente.
            </p>

            <h3>Statistiche di navigazione e pubblicità</h3>
            <p>
              Con il tuo consenso, Altayr tratta dati di navigazione per misurare l’uso del sito e
              l’efficacia delle campagne pubblicitarie. I dati possono includere identificatori
              online, informazioni sul browser e sul dispositivo, pagine visitate ed eventi di
              navigazione. Puoi scegliere separatamente le finalità Statistiche e Pubblicità
              (art. 6, par. 1, lett. a, GDPR e art. 122 del Codice privacy).
            </p>
            <ul>
              <li>
                <strong>Statistiche.</strong> Google Ireland Limited tratta i dati di navigazione
                per fornire ad Altayr il servizio di misurazione Google Analytics 4. I dati sugli
                eventi sono conservati per 2 mesi e i dati a livello di utente per 14 mesi. Per i
                dati utente, il termine riparte a ogni nuova sessione associata allo stesso
                identificatore.{" "}
                <a href="https://policies.google.com/privacy?hl=it">Informativa privacy di Google</a>
              </li>
              <li>
                <strong>Pubblicità.</strong> Altayr usa Meta Pixel per misurare le interazioni sul
                sito e valutare e ottimizzare l’efficacia delle campagne su Facebook e Instagram.
                Quando è disponibile, l’identificativo del clic sull’annuncio può essere usato
                per collegare il clic alle interazioni successive sul sito. Secondo i Termini degli
                strumenti di business, Meta può conservare i dati sugli eventi ricevuti tramite il
                Pixel per un massimo di due anni. Altayr e Meta Platforms Ireland Limited operano
                come contitolari per la raccolta e la trasmissione dei dati coperte dall’accordo di
                contitolarità. Altayr fornisce questa informativa e raccoglie le preferenze sul sito.
                Meta gestisce i diritti relativi ai dati trattati congiuntamente secondo l’accordo.
                Puoi esercitare tali diritti presso Altayr o Meta. Meta è titolare autonomo per i
                trattamenti successivi che svolge per proprie finalità.{" "}
                <a href="https://www.facebook.com/legal/controller_addendum">Accordo di contitolarità</a>
                {" · "}
                <a href="https://www.facebook.com/privacy/policy/">Informativa privacy di Meta</a>
              </li>
            </ul>
            <p>
              Se acconsenti alla categoria Pubblicità e invii una richiesta di incontro, Altayr
              associa alla richiesta in Plios i parametri della campagna e gli eventuali
              identificativi di clic disponibili, per misurare da quali campagne provengono le
              richieste. Il trattamento si basa sul tuo consenso (art. 6, par. 1, lett. a, GDPR).
              Puoi revocarlo in qualsiasi momento tramite «Preferenze cookie». La revoca
              interrompe l’invio di questi dati per le richieste successive.
            </p>
            <p>
              Puoi modificare o revocare il consenso tramite «Preferenze cookie» nel footer.
              La <Link href={cookiePolicyPath}>Cookie policy</Link> descrive gli strumenti attivi,
              i loro tempi di durata sul dispositivo e come gestire le preferenze.
            </p>
          </section>

          <section>
            <h2>3. Chi può accedere ai dati</h2>
            <p>
              Possono accedere ai dati le persone autorizzate da Altayr e, per i servizi che prestano,
              Vercel per l’hosting, il fornitore di Plios e gli eventuali fornitori degli invii
              promozionali via email. I fornitori che trattano dati per conto di Altayr operano come
              responsabili ai sensi dell’art. 28 GDPR. Se scegli WhatsApp, il ricontatto avviene mediante
              il relativo servizio di messaggistica. Per gli strumenti attivati tramite il banner
              valgono i ruoli di Google e Meta descritti sopra.
            </p>
            <p>
              Altayr usa Resend per avvisare il consulente incaricato che è arrivata una nuova richiesta.
              La notifica contiene un avviso generico e un link a Plios. Nel messaggio non compaiono dati
              del contatto. Le persone autorizzate possono consultare i dettagli della richiesta dopo
              aver effettuato l’accesso a Plios.
            </p>
            <p>
              I dati possono inoltre essere comunicati alle autorità quando lo richiede la legge. In caso
              di obblighi specifici o di necessità di accertare, esercitare o difendere un diritto, Altayr
              può conservare i soli dati pertinenti per il tempo necessario, sulla base dell’obbligo
              applicabile o del proprio legittimo interesse alla difesa (art. 6, par. 1, lett. c o f, GDPR).
            </p>
          </section>

          <section>
            <h2>4. Trasferimenti fuori dallo Spazio economico europeo</h2>
            <p>
              Le funzioni che ricevono le richieste dal modulo e l’endpoint di Plios che le riceve
              sono eseguiti a Francoforte, in Germania. Per erogare il servizio di hosting, Vercel
              può trattare dati personali anche negli Stati Uniti. Per i trasferimenti coperti dalla
              certificazione di Vercel si applica la decisione di adeguatezza della Commissione
              europea relativa al quadro UE–USA per la protezione dei dati (EU–US Data Privacy
              Framework). Ove applicabili, i trasferimenti sono disciplinati dalle clausole
              contrattuali standard previste nell’accordo sul trattamento dei dati (DPA) di Vercel.
            </p>
            <p>
              <strong>Google Analytics 4.</strong> Google può trattare i dati di misurazione fuori
              dallo Spazio economico europeo. Per i trasferimenti verso Google LLC negli Stati Uniti
              coperti dalla sua certificazione si applica la decisione di adeguatezza della Commissione
              europea relativa al quadro UE–USA per la protezione dei dati. Per i trasferimenti a cui
              non si applica un altro meccanismo valido, i termini Google prevedono, ove applicabili,
              le clausole contrattuali standard approvate dalla Commissione europea.{" "}
              <a href="https://business.safety.google/adsdatatransfers/">Informazioni di Google sui trasferimenti</a>
            </p>
            <p>
              <strong>Meta Pixel.</strong> I dati raccolti tramite il Pixel possono essere trasferiti
              da Meta Platforms Ireland Limited a Meta Platforms, Inc. negli Stati Uniti. Meta dichiara
              di utilizzare il quadro UE–USA per la protezione dei dati per i trasferimenti coperti
              relativi ai suoi strumenti per le aziende. Per tali trasferimenti si applica la decisione
              di adeguatezza della Commissione europea.{" "}
              <a href="https://about.fb.com/news/2023/05/our-response-to-the-decision-on-facebooks-eu-us-data-transfers/">
                Informazioni di Meta sui trasferimenti
              </a>
            </p>
            <p>
              L’utilizzo di fornitori tecnologici può comportare trasferimenti o accessi da Paesi
              fuori dallo Spazio economico europeo.
              Puoi chiedere informazioni o una copia delle garanzie applicabili scrivendo all’indirizzo
              indicato nella <a href="#titolare">sezione 1</a>.
            </p>
          </section>

          <section>
            <h2>5. I tuoi diritti</h2>
            <p>
              Nei casi previsti dal GDPR puoi chiedere accesso, rettifica, cancellazione e limitazione
              del trattamento, ricevere i dati in formato portabile e opporti ai trattamenti basati sul
              legittimo interesse. Puoi opporti in qualsiasi momento al marketing diretto e revocare i
              consensi prestati. Per esercitare i tuoi diritti puoi scrivere ai recapiti indicati nella{" "}
              <a href="#titolare">sezione 1</a>. Hai inoltre il diritto di presentare un reclamo al{" "}
              <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.
            </p>
          </section>
        </div>
      </article>
    </Site>
  );
}

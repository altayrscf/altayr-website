import {
  assetPath,
  csv,
  plainText,
  type ContentItem,
  type Section,
} from '@/lib/content';
import { Constellation, Convergence } from './diagrams';
import { Campaign, Contact, Faces, Newsletter } from './forms';
import {
  Action,
  Asset,
  Copy,
  ExternalBadge,
  MoreLink,
  SectionHead,
  SiteLink,
} from './primitives';

const symbols = { badge: '{badge}', logos: '{loghi}' };

function Heading({ section }: { section: Section }) {
  return (
    <SectionHead
      eyebrow={section.eyebrow}
      title={section.titolo}
      intro={section.intro}
    />
  );
}

function SectionLink({ section }: { section: Section }) {
  return <MoreLink label={section.linkTesto} href={section.link} />;
}

function HeroBadge({ section }: { section: Section }) {
  if (!section.badge) return null;
  return (
    <ExternalBadge href={section.badgeLink} className="hero-badge">
      <Asset src={section.badge} alt={section.badgeAlt || ''} sizes="136px" />
    </ExternalBadge>
  );
}

function HeroLogos({ section }: { section: Section }) {
  return (
    <span className="hb-loghi">
      {section.loghi?.map(({ nome, immagine, link }) => (
        <ExternalBadge
          key={immagine}
          href={link}
          className="hb-logo"
          title={nome}
        >
          <Asset src={immagine} alt={nome} sizes="150px" />
        </ExternalBadge>
      ))}
    </span>
  );
}

function Hero({ section: s }: { section: Section }) {
  const cells = (s.piedeSinistra || '')
    .split('|')
    .map((cell) => cell.trim())
    .filter(Boolean);
  return (
    <div className="wrap">
      <div className="hero-layout">
        <div>
          <Copy as="span" value={s.eyebrow} className="eyebrow" />
          <Copy as="h1" value={s.titolo} />
          <Copy as="p" value={s.testo} className="lead" />
          <Copy as="p" value={s.testoEsteso} className="lead-sub" />
          <div className="actions">
            <Action label={s.bottone} href={s.link} button />
            <Action label={s.link2Testo} href={s.link2} />
          </div>
          <Copy as="p" className="cta-note" value={s.notaBottone} />
        </div>
        <div className="hero-side">
          {s.immagine && (
            <figure className="hero-plate">
              <Asset
                src={s.immagine}
                alt=""
                fetchPriority="high"
                loading="eager"
                sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1372px) 35vw, 420px"
              />
              {/* <figcaption>{s.didascalia || "Fig. 1 — Una stella, una direzione"}</figcaption> */}
            </figure>
          )}
          {!s.piedeSinistra?.includes(symbols.badge) && (
            <HeroBadge section={s} />
          )}
          {s.riquadro && (
            <aside className="editorial">
              <div className="rule" />
              <Copy as="p" value={s.riquadro} />
              <Copy as="small" value={s.riquadroFirma} />
            </aside>
          )}
        </div>
      </div>
      <div className="hero-bottom hb-grid">
        {cells.map((cell) => (
          <div className="hb-cell" key={cell}>
            {cell.split(/(\{badge\}|\{loghi\})/).map((part, index) => {
              if (part === symbols.badge)
                return <HeroBadge key={index} section={s} />;
              if (part === symbols.logos)
                return <HeroLogos key={index} section={s} />;
              return (
                <Copy key={index} as="span" value={part} className="hb-copy" />
              );
            })}
          </div>
        ))}
        <Copy as="div" className="hb-cell hb-right" value={s.piedeDestra} />
      </div>
    </div>
  );
}

function Proof({ section }: { section: Section }) {
  return (
    <div className="wrap">
      <div className={'prove-grid n' + (section.items?.length || 0)}>
        {section.items?.map((item, index) => (
          <div className="prova" key={index}>
            <Copy as="strong" value={item.titolo} />
            <Copy as="span" value={item.testo} />
          </div>
        ))}
      </div>
    </div>
  );
}

function TextSection({ section: s }: { section: Section }) {
  if (s.variante === 'manifesto') {
    const lines = (s.eyebrow || '')
      .split(/<br\s*\/?>/)
      .map((line) => line.trim())
      .filter(Boolean);
    return (
      <div className="wrap">
        <div className="mf-lines">
          {lines.map((line, index) => (
            <div className="mf-line" key={line}>
              <span className="mf-n">{String(index + 1).padStart(2, '0')}</span>
              <Copy as="p" value={line} />
            </div>
          ))}
        </div>
        <div className="mf-body">
          <Copy as="h2" value={s.titolo} />
          <div>
            <Copy as="div" className="mf-text" value={s.testo} />
            <Copy as="blockquote" className="mf-quote" value={s.citazione} />
            <Copy as="p" className="mf-close" value={s.chiusura} />
          </div>
        </div>
      </div>
    );
  }
  const withMedia = Boolean(s.immagine || s.costellazione);
  const title = (
    <>
      <Copy as="span" value={s.eyebrow} className="eyebrow" />
      <Copy as="h2" value={s.titolo} />
    </>
  );
  const body = (
    <>
      <Copy as="div" value={s.testo} />
      <Copy as="blockquote" className="cit" value={s.citazione} />
      <Copy as="p" className="chiusura" value={s.chiusura} />
      {!withMedia && s.linkTesto && (
        <p>
          <Action label={s.linkTesto} href={s.link} />
        </p>
      )}
    </>
  );
  if (!withMedia)
    return (
      <div className="wrap testo-solo">
        <div>{title}</div>
        <div className="rich">{body}</div>
      </div>
    );
  return (
    <div
      className={
        'wrap testo-grid' + (s.lato === 'sinistra' ? ' img-sinistra' : '')
      }
    >
      <div>
        {title}
        <div className="rich">{body}</div>
        {s.linkTesto && (
          <p>
            <Action label={s.linkTesto} href={s.link} />
          </p>
        )}
      </div>
      <div className={'testo-img' + (s.costellazione ? ' testo-cost' : '')}>
        {s.costellazione ? (
          <Constellation section={s} />
        ) : (
          <Asset
            src={s.immagine}
            alt={plainText(s.titolo)}
            sizes="(max-width: 860px) 100vw, 45vw"
          />
        )}
      </div>
    </div>
  );
}

function Card({ item }: { item: ContentItem }) {
  return (
    <article className="card">
      <Copy as="span" className="lab" value={item.etichetta} />
      <Copy as="h3" value={item.titolo} />
      <Copy as="p" value={item.testo} />
      {/* <Action label={item.linkTesto} href={item.link} /> */}
    </article>
  );
}

function Cards({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      <Heading section={s} />
      <div
        className={
          'cards cols-' + (s.colonne || 3) + ' st-' + (s.stile || 'riquadri')
        }
      >
        {s.items?.map((item, index) => (
          <Card key={index} item={item} />
        ))}
      </div>
      {(s.chiusuraTitolo || s.chiusura || s.linkTesto || s.bottone) && (
        <div className="sc-close">
          <Copy as="h3" value={s.chiusuraTitolo} />
          <Copy as="p" value={s.chiusura} />
          {s.bottone && (
            <div className="sc-az">
              <Action label={s.bottone} href={s.bottoneLink} button />
              <Copy as="p" className="cta-note" value={s.notaBottone} />
            </div>
          )}
          {s.linkTesto && (
            <p>
              <Action label={s.linkTesto} href={s.link} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Professionals({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      <SectionHead eyebrow={s.eyebrow} title={s.titolo} />
      {s.rete === false ? (
        <div className="chips">
          {csv(s.ruoli).map((role) => (
            <span className="chip" key={role}>
              {role}
            </span>
          ))}
        </div>
      ) : (
        <Convergence section={s} />
      )}
      {s.schemaAltayr ? (
        <div className="schema">
          <div className="linea" />
          <div className="box oro">
            <Copy as="strong" value={s.centro} />
            <Copy as="span" value={s.schemaAltayr} />
          </div>
          <div className="linea" />
          <div className="box tu">
            <Copy as="strong" value={s.schemaTu} />
          </div>
        </div>
      ) : (
        <>
          <Copy as="p" className="centro-intro" value={s.intro} />
          <Copy as="div" className="centro" value={s.centro} />
          {(s.colonnaSinistra || s.colonnaDestra) && (
            <div className="duo">
              <Copy as="p" value={s.colonnaSinistra} />
              <Copy as="p" value={s.colonnaDestra} />
            </div>
          )}
        </>
      )}
      {s.manifestoTitolo ? (
        <div className="mfi">
          <Copy as="h3" className="mfi-tit" value={s.manifestoTitolo} />
          <Copy as="p" className="mfi-lead" value={s.manifestoTesto} />
          <Copy as="div" className="mfi-anafore" value={s.manifestoAnafore} />
          <Copy as="p" className="mfi-chiusura" value={s.manifestoChiusura} />
        </div>
      ) : (
        Boolean(s.items?.length) && (
          <div className="pilastri">
            <Copy as="h3" className="pilastri-tit" value={s.pilastriTitolo} />
            <div className="cards cols-2 st-riquadri">
              {s.items?.map((item, i) => (
                <Card key={i} item={item} />
              ))}
            </div>
          </div>
        )
      )}
      <SectionLink section={s} />
    </div>
  );
}

function Vision({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      {(s.eyebrow || s.titolo || s.intro) && (
        <div className="vision-top">
          <div>
            <Copy as="span" className="eyebrow" value={s.eyebrow} />
            <Copy as="h2" value={s.titolo} />
          </div>
          <Copy as="p" value={s.intro} />
        </div>
      )}
      {s.immagine && (
        <div className="vision-img">
          <Asset
            src={s.immagine}
            alt="Human Money Vision"
            sizes="(max-width: 1372px) 100vw, 1260px"
          />
        </div>
      )}
      {s.bannerMotto && (
        <div className="vision-banner">
          <Copy
            as="span"
            className="vision-banner-motto"
            value={s.bannerMotto}
          />
          <span className="eyebrow">Human · Money · Vision</span>
        </div>
      )}
      <div className="vision-grid">
        {s.items?.map((item, index) => (
          <article key={index} className="vision-item">
            <Copy as="span" className="vision-word" value={item.parola} />
            <Copy as="h3" value={item.titolo} />
            <Copy as="p" value={item.testo} />
          </article>
        ))}
      </div>
      <Copy as="p" className="vision-close" value={s.chiusura} />
      <SectionLink section={s} />
    </div>
  );
}

function Steps({ section: s }: { section: Section }) {
  return (
    <div className="wrap method-grid">
      <div className="method-intro">
        <Copy as="span" className="eyebrow" value={s.eyebrow} />
        <Copy as="h2" value={s.titolo} />
        <Copy as="p" className="mut" value={s.testo} />
        <Copy as="p" className="tempi" value={s.tempi} />
        <Asset
          src={s.immagine}
          alt="P.C.P."
          sizes="(max-width: 860px) 100vw, 45vw"
        />
        {s.linkTesto && (
          <p style={{ marginTop: 26 }}>
            <Action label={s.linkTesto} href={s.link} />
          </p>
        )}
      </div>
      <ol className="steps">
        {s.items?.map((item, index) => (
          <li key={index}>
            <div>
              <Copy as="h3" value={item.titolo} />
              <Copy as="p" value={item.testo} />
              <Copy as="p" className="ottieni" value={item.ottieni} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Quotation({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      <div className="rule" />
      <Copy as="h2" value={s.titolo} />
      <Copy as="p" className="mut" value={s.testo} />
      <Copy as="p" className="sotto" value={s.sotto} />
    </div>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.83 0-2.14 1.44-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
      />
    </svg>
  );
}

function PersonLinks({ item }: { item: ContentItem }) {
  return (
    <>
      {item.linkedin !== undefined && (
        <ExternalBadge
          className="li-link"
          href={item.linkedin}
          label={'Profilo LinkedIn di ' + item.nome}
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
          {item.linkedin.startsWith('https:') ? (
            <span aria-hidden="true">↗</span>
          ) : (
            <span className="ph">[link da inserire]</span>
          )}
        </ExternalBadge>
      )}
      {item.credenziale !== undefined && (
        <ExternalBadge
          href={item.credenziale}
          className="li-link cred-link"
          title="Verifica la credenziale sul sito dell’ente"
        >
          <Asset
            src={item.credenzialeImmagine}
            alt={'Badge ufficiale: ' + (item.credenzialeTesto || '')}
            sizes="30px"
          />
          <Copy as="span" value={item.credenzialeTesto || 'Credenziale'} />
          {item.credenziale.startsWith('https:') ? (
            <span aria-hidden="true">↗</span>
          ) : (
            <span className="ph">[link da inserire]</span>
          )}
        </ExternalBadge>
      )}
    </>
  );
}

function People({ section: s }: { section: Section }) {
  const compact = s.variante === 'compatta';
  return (
    <div className="wrap">
      <Heading section={s} />
      <div className={compact ? 'people-grid compatta' : 'people-grid'}>
        {s.items?.map((item, index) => (
          <article className="person" key={index}>
            <div className="person-media">
              <Asset
                src={item.immagine}
                alt={item.nome || ''}
                className="portrait"
                sizes={
                  compact
                    ? '(max-width: 620px) 110px, 150px'
                    : '(max-width: 860px) 100vw, (max-width: 1100px) 50vw, 260px'
                }
              />
              {!compact && <PersonLinks item={item} />}
            </div>
            <div className="person-copy">
              <h3>
                <Copy as="span" value={item.nome} />{' '}
                <Copy as="span" value={item.titoli} className="credentials" />
              </h3>
              <Copy as="p" value={item.ruolo} className="role" />
              <Copy as="p" value={item.testo} className="bio" />
            </div>
          </article>
        ))}
      </div>
      <SectionLink section={s} />
    </div>
  );
}

function List({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      <Heading section={s} />
      <div className="list">
        {s.items?.map((item, index) => {
          if (s.apribile)
            return (
              <details key={index} open={item.aperta || undefined}>
                <summary>
                  <Copy as="span" value={item.titolo} />
                </summary>
                <Copy as="p" value={item.testo} />
              </details>
            );
          const row = (
            <>
              <Copy as="h3" value={item.titolo} />
              <Copy as="p" value={item.testo} />
            </>
          );
          const className = item.testo ? 'row' : 'row solo';
          return item.link ? (
            <SiteLink key={index} href={item.link} className={className}>
              {row}
            </SiteLink>
          ) : (
            <div key={index} className={className}>
              {row}
            </div>
          );
        })}
      </div>
      <SectionLink section={s} />
    </div>
  );
}

function Comparison({ section: s }: { section: Section }) {
  const hasLabels = s.righe?.some((row) => Boolean(row.voce));
  const [classA, classB] = s.evidenzia === 'b' ? ['b', 'a'] : ['a', 'b'];
  return (
    <div className="wrap">
      <Heading section={s} />
      <table className={hasLabels ? 'tbl' : 'tbl tbl-2'}>
        <thead>
          <tr>
            {hasLabels && <td />}
            <th scope="col" className={classA}>
              <Copy as="span" value={s.colonnaA} />
            </th>
            <th scope="col" className={classB}>
              <Copy as="span" value={s.colonnaB} />
            </th>
          </tr>
        </thead>
        <tbody>
          {s.righe?.map((row, index) => (
            <tr key={index}>
              {hasLabels && (
                <td className="v">
                  <Copy as="span" value={row.voce} />
                </td>
              )}
              <td className={classA} data-col={plainText(s.colonnaA)}>
                <Copy as="span" value={row.a} />
              </td>
              <td className={classB} data-col={plainText(s.colonnaB)}>
                <Copy as="span" value={row.b} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CallToAction({ section: s }: { section: Section }) {
  const boxed = Boolean(s.riquadroTitolo || s.riquadroTesto);
  return (
    <div className={boxed ? 'wrap contact-grid' : 'wrap cta-semplice'}>
      <div>
        <Copy as="span" className="eyebrow" value={s.eyebrow} />
        <Copy as="h2" value={s.titolo} />
        <div className="rich">
          <Copy as="div" value={s.testo} />
        </div>
      </div>
      <div className={boxed ? 'contact-side' : 'cta-az'}>
        <Faces section={s} />
        {boxed && (
          <>
            <Copy as="h3" value={s.riquadroTitolo} />
            <Copy as="p" value={s.riquadroTesto} />
          </>
        )}
        <Action label={s.bottone} href={s.link} button />
        {boxed && <Copy as="small" value={s.nota} />}
      </div>
    </div>
  );
}

function PageHeading({ section: s }: { section: Section }) {
  return (
    <div className="wrap">
      <Copy as="p" className="meta" value={s.meta} />
      <Copy as="span" className="eyebrow" value={s.eyebrow} />
      <Copy as="h1" value={s.titolo} />
      <Copy as="p" className="lead" value={s.testo} />
      {s.linkTesto && (
        <p className="intest-link">
          <Action label={s.linkTesto} href={s.link} />
        </p>
      )}
    </div>
  );
}

const renderers = {
  hero: Hero,
  prove: Proof,
  testo: TextSection,
  schede: Cards,
  professionisti: Professionals,
  visione: Vision,
  passi: Steps,
  citazione: Quotation,
  persone: People,
  elenco: List,
  confronto: Comparison,
  cta: CallToAction,
  intestazione: PageHeading,
  newsletter: Newsletter,
  modulo: Contact,
  campagna: Campaign,
} satisfies Record<
  Section['tipo'],
  React.ComponentType<{ section: Section; index: number }>
>;

export function SiteSection({
  section,
  index,
  editorial,
}: {
  section: Section;
  index: number;
  editorial: boolean;
}) {
  const Render = renderers[section.tipo];
  const classes = ['sec', section.tipo, 'bg-' + (section.sfondo || 'scuro')];
  if (section.tipo === 'intestazione') classes.push('intest');
  if (section.variante === 'manifesto') classes.push('manifesto');
  if (
    section.tipo === 'schede' &&
    !section.titolo &&
    !section.eyebrow &&
    !section.intro
  )
    classes.push('solo-cards');
  const background =
    section.immagine &&
    (section.tipo === 'citazione' || (section.tipo === 'hero' && !editorial))
      ? {
          backgroundImage:
            'linear-gradient(rgba(15,14,11,.86),rgba(15,14,11,.86)), url(' +
            assetPath(section.immagine) +
            ')',
        }
      : undefined;

  return (
    <section
      className={classes.join(' ')}
      id={section.ancora || undefined}
      style={background}
    >
      <Render section={section} index={index} />
    </section>
  );
}

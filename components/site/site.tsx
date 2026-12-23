import type { ReactNode } from 'react';
import {
  aliases,
  home,
  pagePath,
  pages,
  site,
  type SitePage,
} from '@/lib/content';
import { organizationData } from '@/lib/seo';
import { cookiePolicyPath } from '@/lib/cookie-consent';
import { CookieSettingsButton } from './cookie-preferences';
import { LegacyHashRedirect, MainNavigation } from './interactions';
import { Asset, Copy, SiteLink } from './primitives';
import { SiteSection } from './sections';

const legacyRoutes = Object.fromEntries([
  ...pages.map(({ id }) => [id, pagePath(id)]),
  ...Object.entries(aliases).map(([from, to]) => [from, pagePath(to)]),
]);

function Header({ page, homeHref }: { page: SitePage; homeHref: string }) {
  return (
    <header className="top">
      <div className="wrap header">
        <SiteLink href={homeHref} aria-label={site.nome + ', inizio'}>
          <Asset
            src={site.logo}
            className="official-logo"
            alt={site.nome}
            loading="eager"
          />
        </SiteLink>
        {!page.campagna && (
          <MainNavigation>
            {pages
              .filter((item) => item.menu)
              .map((item) => (
                <SiteLink
                  href={pagePath(item.id)}
                  key={item.id}
                  aria-current={item.id === page.id ? 'page' : undefined}
                >
                  {item.titolo}
                </SiteLink>
              ))}
            <SiteLink href={site.ctaLink} className="navcta">
              {site.ctaTesto} <span aria-hidden="true">↗</span>
            </SiteLink>
          </MainNavigation>
        )}
      </div>
    </header>
  );
}

function Footer({
  campaign,
  homeHref,
}: {
  campaign?: boolean;
  homeHref: string;
}) {
  if (campaign) {
    return (
      <footer>
        <div className="wrap">
          <div className="footer-bottom campaign-footer">
            <Copy as="span" value={site.notaLegale} />
            <div className="legal-links">
              <SiteLink href={cookiePolicyPath}>Cookie policy</SiteLink>
              <CookieSettingsButton />
            </div>
          </div>
        </div>
      </footer>
    );
  }
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <SiteLink href={homeHref}>
            <Asset
              src={site.logo}
              alt={site.nome}
              className="official-logo footer-logo"
            />
          </SiteLink>
          <div className="addresses">
            {site.sedi.map(({ citta, indirizzo }) => (
              <div key={citta}>
                <strong>{citta}</strong>
                <span>{indirizzo}</span>
              </div>
            ))}
            <div>
              <strong>Contatti</strong>
              <Copy as="span" value={site.contatti} />
            </div>
            {/* <div className="footlinks">
              {site.linkPiede
                .filter(({ visibile }) => visibile !== false)
                .map(({ testo, link }) => (
                  <SiteLink href={link} key={testo}>
                    {testo}
                  </SiteLink>
                ))}
            </div> */}
          </div>
        </div>
        <Copy as="p" className="frase" value={site.fraseFinale} />
        <div className="footer-bottom">
          <Copy as="span" value={site.notaLegale} />
          <div className="legal-links">
            {site.linkLegali.map(({ testo, link }) => link === cookiePolicyPath || link === '/privacy' ? (
              <SiteLink key={link} href={link}>{testo}</SiteLink>
            ) : (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {testo}
              </a>
            ))}
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Site({ page, children }: { page: SitePage; children?: ReactNode }) {
  // Use native anchor scrolling on the homepage, including repeat clicks on #top.
  const homeHref = page.id === home.id ? '#top' : '/#top';

  return (
    <>
      {page.id === home.id && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationData()).replace(
                /</g,
                '\\u003c',
              ),
            }}
          />
          <LegacyHashRedirect routes={legacyRoutes} />
        </>
      )}
      {/* small comment to test deploy with public repo */}
      <noscript>
        <style>
          {
            '.menu{display:none!important}.navigation-controls .mainnav{display:flex;position:static;flex-wrap:wrap;padding:8px 0;align-items:flex-start}'
          }
        </style>
      </noscript>
      <a className="skip" href="#contenuto">
        Vai al contenuto
      </a>
      <Header page={page} homeHref={homeHref} />
      <main id="contenuto">
        {children ?? page.sezioni.map(
          (section, index) =>
            section.visibile && (
              <SiteSection
                key={index}
                section={section}
                index={index}
                editorial={site.tema === 'editoriale'}
              />
            ),
        )}
      </main>
      <Footer campaign={page.campagna} homeHref={homeHref} />
    </>
  );
}

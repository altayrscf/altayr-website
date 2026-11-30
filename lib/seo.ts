import type { Metadata } from "next";
import { assetPath, home, pagePath, plainText, site, siteUrl, type SitePage } from "./content";

export function pageMetadata(page: SitePage): Metadata {
  const isHome = page.id === home.id;
  const heading = page.sezioni.find((section) => section.visibile);
  const pageTitle = page.campagna ? "I tuoi numeri" : page.titolo;
  const title = isHome ? site.titoloBrowser : `${pageTitle} — ${site.nome}`;
  const summary = plainText(page.campagna
    ? heading?.testo + " " + heading?.punti + "."
    : heading?.testo || heading?.titolo);
  const description = isHome ? site.descrizione : summary || site.descrizione;
  const url = pagePath(page.id);
  const image = assetPath(site.immagineSocial);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: site.nome,
      title,
      description,
      url,
      images: [{ url: image, width: 1324, height: 1188, alt: "Altair, una stella, una direzione" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function organizationData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": new URL("/#altayr", siteUrl).href,
    name: site.nome,
    legalName: "Altayr SCF S.r.l. Società Benefit",
    url: siteUrl.href,
    logo: new URL(assetPath(site.logo), siteUrl).href,
    description: site.descrizione,
    email: "info@altayr.it",
    telephone: "+39 02 211 198 08",
    vatID: "IT14406860966",
    address: site.sedi.map(({ citta, indirizzo }) => ({
      "@type": "PostalAddress",
      streetAddress: indirizzo,
      addressLocality: citta,
      addressCountry: "IT",
    })),
  };
}

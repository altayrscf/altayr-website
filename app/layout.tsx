import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";
import { site, siteUrl } from "@/lib/content";
import { CookiePreferences } from "@/components/site/cookie-preferences";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.titoloBrowser,
  description: site.descrizione,
};

export const viewport: Viewport = { themeColor: "#15120e" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${inter.variable} ${newsreader.variable} ${mono.variable} ${cormorant.variable}`}>
      <body className={`tema-${site.tema}`}><CookiePreferences>{children}</CookiePreferences></body>
    </html>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { assetPath, resolveHref } from "@/lib/content";

const imageSizes: Record<string, [number, number]> = {
  "immagini/badge-citywire-2026-luca.png": [1100, 403],
  "immagini/badge-citywire-2026.png": [1364, 500],
  "immagini/filo-a-piombo.jpg": [900, 1612],
  "immagini/hero-stella.jpg": [1324, 1188],
  "immagini/logo-altayr.svg": [2172, 724],
  "immagini/logo-cuore.png": [134, 140],
  "immagini/logo-fondazione-tutti-contiamo.png": [600, 115],
  "immagini/luca-zanata.jpg": [900, 1350],
  "immagini/marco-andolfo.jpg": [900, 1351],
  "immagini/oro-human-money-vision.jpg": [1320, 1024],
  "immagini/pcp-luca.jpg": [1000, 1500],
  "immagini/sede-treviso.jpg": [1600, 597],
  "immagini/tempo-anelli-hmv.jpg": [1200, 1200],
  "immagini/tempo-anelli.jpg": [1254, 1254],
  "https://api.accredible.com/v1/credentials/7z2vom3t/artifact/badge": [120, 120],
};

type AssetProps = Omit<ComponentProps<typeof Image>, "src" | "width" | "height"> & { src?: string };

export function Asset({ src, ...props }: AssetProps) {
  if (!src) return null;
  const size = imageSizes[src];
  if (!size) throw new Error("Missing image dimensions for " + src);
  return <Image src={assetPath(src)} width={size[0]} height={size[1]} {...props} />;
}

type CopyTag = "h1" | "h2" | "h3" | "p" | "div" | "span" | "small" | "strong" | "blockquote";

export function Copy({ as: Tag, value, className }: { as: CopyTag; value?: string; className?: string }) {
  if (!value) return null;
  // The checked-in preview content contains editorial HTML such as <em>,
  // paragraphs and lists. Only this repository-controlled content is rendered.
  const __html = value
    .split(/(<[^>]+>)/g)
    .map((part) => part.startsWith("<")
      ? part.replace(/href="(#[\w-]+)"/g, (_, href: string) => {
        const target = resolveHref(href);
        return target ? 'href="' + target + '"' : "";
      })
      : part.replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>'))
    .join("");
  return <Tag className={className} dangerouslySetInnerHTML={{ __html }} />;
}

export function SiteLink({ href, children, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const to = resolveHref(href);
  if (!to) return null;
  if (to.startsWith("/") && !to.startsWith("//")) {
    return <Link href={to} {...props}>{children}</Link>;
  }
  return <a href={to} {...props}>{children}</a>;
}

export function Action({ label, href, button = false }: { label?: string; href?: string; button?: boolean }) {
  if (!label || !href) return null;
  return (
    <SiteLink href={href} className={button ? "button" : "textlink"}>
      <Copy as="span" value={label} />
      {button && <span aria-hidden="true">↗</span>}
    </SiteLink>
  );
}

export function MoreLink({ label, href }: { label?: string; href?: string }) {
  return label && href && resolveHref(href)
    ? <p className="morelink"><Action label={label} href={href} /></p>
    : null;
}

export function SectionHead({ title, eyebrow, intro }: { title?: string; eyebrow?: string; intro?: string }) {
  if (!title && !eyebrow && !intro) return null;
  return (
    <div className={intro ? "head" : "head solo"}>
      <div>
        <Copy as="span" className="eyebrow" value={eyebrow} />
        <Copy as="h2" value={title} />
      </div>
      <Copy as="p" value={intro} />
    </div>
  );
}

export function ExternalBadge({
  href, className, children, title, label,
}: {
  href?: string; className: string; children: ReactNode; title?: string; label?: string;
}) {
  return href && /^https:\/\//.test(href)
    ? <a href={href} className={className} target="_blank" rel="noopener noreferrer" title={title} aria-label={label}>{children}</a>
    : <span className={className} title={title}>{children}</span>;
}

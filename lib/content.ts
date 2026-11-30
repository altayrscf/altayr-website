import content from "../content/altayr.json";

// JSON section objects have different fields. Keep their inferred field types
// while allowing shared renderers to read fields that may be absent.
type ModelPage = (typeof content.pagine)[number];
type ModelSection = ModelPage["sezioni"][number];
type Keys<T> = T extends unknown ? keyof T : never;
type Value<T, K extends PropertyKey> = T extends Record<K, infer V> ? V : never;
type Fields<T> = { [K in Keys<T>]?: Exclude<Value<T, K>, undefined> };
type ModelItems = NonNullable<Fields<ModelSection>["items"]>;

export type ContentItem = Fields<ModelItems[number]>;
export type Section = Omit<Fields<ModelSection>, "items" | "tipo" | "visibile"> & {
  tipo: "hero" | "prove" | "testo" | "schede" | "professionisti" | "visione"
    | "passi" | "citazione" | "persone" | "elenco" | "confronto" | "cta"
    | "intestazione" | "newsletter" | "modulo" | "campagna";
  visibile: boolean;
  items?: ContentItem[];
  rete?: boolean;
};
export type SitePage = Omit<ModelPage, "sezioni"> & { sezioni: Section[]; visibile?: boolean };

const allPages = content.pagine as SitePage[];
const hiddenPageIds = new Set(allPages.filter((page) => page.visibile === false).map(({ id }) => id));
export const pages = allPages.filter(({ id }) => !hiddenPageIds.has(id));
export const site = content.sito;
export const siteUrl = new URL(site.indirizzoWeb);
const allAliases: Record<string, string> = site.alias;
export const aliases = Object.fromEntries(
  Object.entries(allAliases).filter(([, target]) => !hiddenPageIds.has(target)),
);
export const home = pages[0];

export function pagePath(id: string) {
  return id === home.id ? "/" : `/${id}`;
}

export function resolveHref(href: string) {
  const internalId = href.match(/^[#/](?!\/)([^/?#]+)/)?.[1];
  const target = internalId && Object.hasOwn(allAliases, internalId) ? allAliases[internalId] : internalId;
  if (target && hiddenPageIds.has(target)) return undefined;
  if (!href.startsWith("#")) return href;
  return target && pages.some((page) => page.id === target) ? pagePath(target) : href;
}

export function assetPath(src: string) {
  return src.startsWith("immagini/") ? `/${src}` : src;
}

export function plainText(value = "") {
  return value.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

export function csv(value = "") {
  return value.split(",").map((part) => part.trim()).filter(Boolean);
}

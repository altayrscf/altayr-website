import { notFound } from "next/navigation";
import { Site } from "@/components/site/site";
import { home, pages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const innerPages = pages.filter(({ id }) => id !== home.id);

export const dynamicParams = false;

export function generateStaticParams() {
  return innerPages.map(({ id }) => ({ slug: id }));
}

async function getPage(params: PageProps<"/[slug]">["params"]) {
  const { slug } = await params;
  const page = innerPages.find(({ id }) => id === slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  return pageMetadata(await getPage(params));
}

export default async function InnerPage({ params }: PageProps<"/[slug]">) {
  return <Site page={await getPage(params)} />;
}

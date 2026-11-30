import { Site } from "@/components/site/site";
import { home } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(home);

export default function Home() {
  return <Site page={home} />;
}

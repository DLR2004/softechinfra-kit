import type { Metadata } from "next";
import { Routed } from "../../Routed";
import { DOC_SLUGS, docTitle } from "@samples/docs/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${docTitle(slug) ?? "Help centre"} (sample help centre)` };
}

export default function Page() {
  return <Routed sample="docs" />;
}

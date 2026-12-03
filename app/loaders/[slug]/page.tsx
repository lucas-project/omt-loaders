import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "../../../components/DetailView";
import { JsonLd } from "../../../components/JsonLd";
import { PageShell } from "../../../components/PageShell";
import { LOADERS, getLoader } from "../../../lib/registry";
import { detailJsonLd } from "../../../lib/jsonld";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOADERS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLoader(params.slug);
  if (!l) return {};
  return pageMeta("en", `/loaders/${l.slug}`, `${l.name.en} Loading Animation for React | Loaders`, `${l.blurb.en} Free React component for shadcn/ui, add it with one command. MIT.`, l.slug);
}

export default function Page({ params }: { params: { slug: string } }) {
  const l = getLoader(params.slug);
  if (!l) notFound();
  return (
    <PageShell locale="en">
      <JsonLd data={detailJsonLd("en", l)} />
      <DetailView locale="en" slug={params.slug} />
    </PageShell>
  );
}

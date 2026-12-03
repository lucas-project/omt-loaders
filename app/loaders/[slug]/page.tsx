import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "../../../components/DetailView";
import { PageShell } from "../../../components/PageShell";
import { LOADERS, getLoader } from "../../../lib/registry";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOADERS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLoader(params.slug);
  if (!l) return {};
  return pageMeta(
    "en",
    `/loaders/${l.slug}`,
    `${l.name.en} loading animation — free React / shadcn component`,
    `${l.blurb.en} Install with one shadcn command or copy the React component. MIT License.`,
  );
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!getLoader(params.slug)) notFound();
  return (
    <PageShell locale="en">
      <DetailView locale="en" slug={params.slug} />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "../../../../components/DetailView";
import { PageShell } from "../../../../components/PageShell";
import { LOADERS, getLoader } from "../../../../lib/registry";
import { pageMeta } from "../../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOADERS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLoader(params.slug);
  if (!l) return {};
  return pageMeta("zh", `/loaders/${l.slug}`, `${l.name.zh}加载动画：免费复制代码`, `${l.blurb.zh}免费 HTML 与 React 代码，CC BY 4.0。`);
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!getLoader(params.slug)) notFound();
  return (
    <PageShell locale="zh">
      <DetailView locale="zh" slug={params.slug} />
    </PageShell>
  );
}

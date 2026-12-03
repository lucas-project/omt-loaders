import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "../../../../components/DetailView";
import { JsonLd } from "../../../../components/JsonLd";
import { PageShell } from "../../../../components/PageShell";
import { LOADERS, getLoader } from "../../../../lib/registry";
import { detailJsonLd } from "../../../../lib/jsonld";
import { pageMeta } from "../../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOADERS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLoader(params.slug);
  if (!l) return {};
  return pageMeta("zh", `/loaders/${l.slug}`, `${l.name.zh}加载动画（React 组件）| Loaders`, `${l.blurb.zh}免费 React 组件，shadcn/ui 一条命令即可添加，MIT 许可。`, l.slug);
}

export default function Page({ params }: { params: { slug: string } }) {
  const l = getLoader(params.slug);
  if (!l) notFound();
  return (
    <PageShell locale="zh">
      <JsonLd data={detailJsonLd("zh", l)} />
      <DetailView locale="zh" slug={params.slug} />
    </PageShell>
  );
}

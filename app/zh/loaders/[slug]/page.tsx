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
  return pageMeta(
    "zh",
    `/loaders/${l.slug}`,
    `${l.name.zh}加载动画 — 免费 React / shadcn 组件`,
    `${l.blurb.zh}一条 shadcn 命令安装，或直接复制 React 组件。MIT 许可。`,
  );
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!getLoader(params.slug)) notFound();
  return (
    <PageShell locale="zh">
      <DetailView locale="zh" slug={params.slug} />
    </PageShell>
  );
}

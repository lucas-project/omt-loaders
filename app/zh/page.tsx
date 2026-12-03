import { HomeView } from "../../components/HomeView";
import { JsonLd } from "../../components/JsonLd";
import { PageShell } from "../../components/PageShell";
import { DICT } from "../../lib/i18n";
import { homeJsonLd } from "../../lib/jsonld";
import { pageMeta } from "../../lib/seo";

export const metadata = { ...pageMeta("zh", "/", DICT.zh.home.title, DICT.zh.home.description), title: { absolute: DICT.zh.home.title } };

export default function Page() {
  return (
    <PageShell locale="zh">
      <JsonLd data={homeJsonLd("zh")} />
      <HomeView locale="zh" />
    </PageShell>
  );
}

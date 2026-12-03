import { HomeView } from "../../components/HomeView";
import { PageShell } from "../../components/PageShell";
import { DICT } from "../../lib/i18n";
import { pageMeta } from "../../lib/seo";

export const metadata = { ...pageMeta("zh", "/", DICT.zh.home.title, DICT.zh.home.description), title: { absolute: DICT.zh.home.title } };

export default function Page() {
  return (
    <PageShell locale="zh">
      <HomeView locale="zh" />
    </PageShell>
  );
}

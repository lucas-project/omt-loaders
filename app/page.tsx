import { HomeView } from "../components/HomeView";
import { PageShell } from "../components/PageShell";
import { DICT } from "../lib/i18n";
import { pageMeta } from "../lib/seo";

export const metadata = { ...pageMeta("en", "/", DICT.en.home.title, DICT.en.home.description), title: { absolute: DICT.en.home.title } };

export default function Page() {
  return (
    <PageShell locale="en">
      <HomeView locale="en" />
    </PageShell>
  );
}

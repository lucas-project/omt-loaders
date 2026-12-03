import { HomeView } from "../components/HomeView";
import { JsonLd } from "../components/JsonLd";
import { PageShell } from "../components/PageShell";
import { DICT } from "../lib/i18n";
import { homeJsonLd } from "../lib/jsonld";
import { pageMeta } from "../lib/seo";

export const metadata = { ...pageMeta("en", "/", DICT.en.home.title, DICT.en.home.description), title: { absolute: DICT.en.home.title } };

export default function Page() {
  return (
    <PageShell locale="en">
      <JsonLd data={homeJsonLd("en")} />
      <HomeView locale="en" />
    </PageShell>
  );
}

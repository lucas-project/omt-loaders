import { LicenseView } from "../../components/LicenseView";
import { PageShell } from "../../components/PageShell";
import { DICT } from "../../lib/i18n";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta("en", "/license", DICT.en.license.title, DICT.en.license.description);

export default function Page() {
  return (
    <PageShell locale="en">
      <LicenseView locale="en" />
    </PageShell>
  );
}

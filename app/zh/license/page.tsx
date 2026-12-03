import { LicenseView } from "../../../components/LicenseView";
import { PageShell } from "../../../components/PageShell";
import { DICT } from "../../../lib/i18n";
import { pageMeta } from "../../../lib/seo";

export const metadata = pageMeta("zh", "/license", DICT.zh.license.title, DICT.zh.license.description);

export default function Page() {
  return (
    <PageShell locale="zh">
      <LicenseView locale="zh" />
    </PageShell>
  );
}

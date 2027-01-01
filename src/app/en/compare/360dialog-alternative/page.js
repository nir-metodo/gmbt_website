import ComparisonPage from '@/components/EnglishCompare/ComparisonPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { getComparison } from '@/lib/enSite/compare';

const comparison = getComparison('360dialog-alternative');

export const metadata = buildEnMetadata(comparison.path, {
  title: comparison.title,
  description: comparison.description,
  keywords: '360dialog alternative, Gambot vs 360dialog, 360dialog pricing, WhatsApp Business API provider comparison',
});

export default function English360dialogAlternativeRoute() {
  return <ComparisonPage comparison={comparison} />;
}

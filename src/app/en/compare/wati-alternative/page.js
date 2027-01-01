import ComparisonPage from '@/components/EnglishCompare/ComparisonPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { getComparison } from '@/lib/enSite/compare';

const comparison = getComparison('wati-alternative');

export const metadata = buildEnMetadata(comparison.path, {
  title: comparison.title,
  description: comparison.description,
  keywords: 'WATI alternative, Gambot vs WATI, WATI competitors, WhatsApp Business API platform comparison, WhatsApp Business platform',
});

export default function EnglishWatiAlternativeRoute() {
  return <ComparisonPage comparison={comparison} />;
}

import ComparisonPage from '@/components/EnglishCompare/ComparisonPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { getComparison } from '@/lib/enSite/compare';

const comparison = getComparison('respond-io-alternative');

export const metadata = buildEnMetadata(comparison.path, {
  title: comparison.title,
  description: comparison.description,
  keywords: 'respond.io alternative, Gambot vs respond.io, respond.io pricing, WhatsApp Business platform comparison',
});

export default function EnglishRespondIoAlternativeRoute() {
  return <ComparisonPage comparison={comparison} />;
}

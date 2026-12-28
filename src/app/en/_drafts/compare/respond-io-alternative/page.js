import ComparisonPage from '@/components/EnglishCompare/ComparisonPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { getComparison } from '@/lib/enSite/compare';

const comparison = getComparison('respond-io-alternative');

// DRAFT: this folder is private (underscore) so Next.js does not route it. scripts/regression/activate-en-page.js moves it to
// src/app/en/compare/respond-io-alternative/ and sets live:true in src/lib/enSite/pages.json.
export const metadata = buildEnMetadata(comparison.path, {
  title: comparison.title,
  description: comparison.description,
  keywords: 'respond.io alternative, Gambot vs respond.io, respond.io pricing, WhatsApp Business platform comparison',
});

export default function EnglishRespondIoAlternativeRoute() {
  return <ComparisonPage comparison={comparison} />;
}

import ComparisonPage from '@/components/EnglishCompare/ComparisonPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { getComparison } from '@/lib/enSite/compare';

const comparison = getComparison('aisensy-alternative');

// DRAFT: this folder is private (underscore) so Next.js does not route it. scripts/regression/activate-en-page.js moves it to
// src/app/en/compare/aisensy-alternative/ and sets live:true in src/lib/enSite/pages.json.
export const metadata = buildEnMetadata(comparison.path, {
  title: comparison.title,
  description: comparison.description,
  keywords: 'AiSensy alternative, Gambot vs AiSensy, AiSensy competitors, AiSensy pricing, WhatsApp Business API platform comparison, WhatsApp Business platform',
});

export default function EnglishAiSensyAlternativeRoute() {
  return <ComparisonPage comparison={comparison} />;
}

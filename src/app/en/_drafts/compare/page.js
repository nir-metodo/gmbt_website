import CompareHubPage from '@/components/EnglishCompare/CompareHubPage';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { COMPARE_HUB } from '@/lib/enSite/compare';

// DRAFT: this folder is private (underscore) so Next.js does not route it. scripts/regression/activate-en-page.js moves it to
// src/app/en/compare/ and sets live:true in src/lib/enSite/pages.json.
export const metadata = buildEnMetadata(COMPARE_HUB.path, {
  title: COMPARE_HUB.title,
  description: COMPARE_HUB.description,
  keywords: 'compare WhatsApp Business API platforms, WhatsApp Business platform comparison, WATI alternative, 360dialog alternative, respond.io alternative, Gambot',
});

export default function EnglishCompareHubRoute() {
  return <CompareHubPage />;
}

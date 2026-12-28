import HomePage, { HOME_TITLE, HOME_DESCRIPTION } from '@/components/EnglishHome/HomePage';
import { buildEnMetadata } from '@/lib/enSite/registry';

// /en/ - the English home page. Self-canonical; hreflang points only at itself (en + x-default): the Hebrew home page
// is a different, Israel-targeted page and does not link back, so a "he" alternate would be ignored by search engines.
export const metadata = buildEnMetadata('/en/', {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: 'WhatsApp Business platform, WhatsApp Business API, WhatsApp shared inbox, WhatsApp broadcast, WhatsApp bot builder, WhatsApp AI agent, WhatsApp MCP, WATI alternative, Gambot',
});

export default function EnglishHomeRoute() {
  return <HomePage />;
}

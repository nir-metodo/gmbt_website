import TemplatesPage, { TEMPLATES_TITLE, TEMPLATES_DESCRIPTION } from '@/components/EnglishTemplates/TemplatesPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/whatsapp-message-templates/', {
  title: TEMPLATES_TITLE,
  description: TEMPLATES_DESCRIPTION,
  keywords: 'WhatsApp message templates, WhatsApp template categories, WhatsApp template approval, WhatsApp template rejected, marketing utility authentication templates, Gambot',
});

export default function EnglishMessageTemplatesRoute() {
  return <TemplatesPage />;
}

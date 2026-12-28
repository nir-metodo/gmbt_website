import ContactPage, { CONTACT_TITLE, CONTACT_DESCRIPTION } from '@/components/EnglishContact/ContactPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/contact/', {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  keywords: 'contact Gambot, Gambot support, WhatsApp Business platform contact, Gambot sales',
});

export default function EnglishContactRoute() {
  return <ContactPage />;
}

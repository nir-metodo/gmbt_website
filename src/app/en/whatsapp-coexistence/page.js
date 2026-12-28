import CoexistencePage, { COEXISTENCE_TITLE, COEXISTENCE_DESCRIPTION } from '@/components/EnglishCoexistence/CoexistencePage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/whatsapp-coexistence/', {
  title: COEXISTENCE_TITLE,
  description: COEXISTENCE_DESCRIPTION,
  keywords: 'WhatsApp Coexistence, WhatsApp Business app and API on the same number, onboard WhatsApp Business app users, Embedded Signup, Gambot',
});

export default function EnglishCoexistenceRoute() {
  return <CoexistencePage />;
}

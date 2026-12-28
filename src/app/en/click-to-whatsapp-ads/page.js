import CtwaPage, { CTWA_TITLE, CTWA_DESCRIPTION } from '@/components/EnglishCtwa/CtwaPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/click-to-whatsapp-ads/', {
  title: CTWA_TITLE,
  description: CTWA_DESCRIPTION,
  keywords: 'Click-to-WhatsApp ads, CTWA ads, Facebook ads to WhatsApp, Instagram ads to WhatsApp, WhatsApp ad leads, ad attribution, Gambot',
});

export default function EnglishClickToWhatsappAdsRoute() {
  return <CtwaPage />;
}

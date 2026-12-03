// DISABLED for now (managed one-time broadcast): the page is not served. Original kept below for when we bring it back.
import { notFound } from 'next/navigation';

export default function ManagedBroadcastPage() {
  notFound();
}

/* ORIGINAL (restore when re-enabling):
import ManagedBroadcastContent from '@/components/Pricing/ManagedBroadcastContent';

export const metadata = {
  title: 'דיוור חד־פעמי בוואטסאפ API — שירות מנוהל',
  description:
    'שירות דיוור חד־פעמי מנוהל בוואטסאפ API: אתם שולחים לנו את מלל ההודעה ומתי, אנחנו שולחים מהמספר שלנו ומטפלים בהכול. המחיר כולל את עלויות השליחה של WhatsApp/Meta. תמחור לפי הודעה — החל מ־₪0.90. מינימום 500 הודעות.',
  alternates: { canonical: 'https://gambot.co.il/PriceList/ManagedBroadcast/' },
};

export default function ManagedBroadcastPage() {
  return <ManagedBroadcastContent />;
}
*/

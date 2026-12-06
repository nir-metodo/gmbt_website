import SocialProof from '@/components/SocialProof/SocialProof';
import { hasSocialProof } from '@/lib/customers';

const URL = 'https://gambot.co.il/customers/';
const populated = hasSocialProof();

// Stays out of Google until real customers / reviews are added to src/lib/customers.js (then it indexes automatically).
export const metadata = {
  title: 'לקוחות וביקורות | Gambot',
  description: 'עסקים שעובדים עם גמבוט ומה הם אומרים על המערכת — ביקורות אמיתיות עם קישור למקור.',
  alternates: { canonical: URL },
  robots: populated ? { index: true, follow: true } : { index: false, follow: true },
};

export default function CustomersPage() {
  return (
    <main dir="rtl" style={{ minHeight: '60vh', padding: '48px 0' }}>
      <h1 style={{ textAlign: 'center', fontSize: 36, margin: '0 0 8px' }}>לקוחות וביקורות</h1>
      <p style={{ textAlign: 'center', color: '#55656f', margin: '0 auto 24px', maxWidth: 640 }}>
        עסקים שעובדים עם גמבוט, וביקורות שפורסמו עליה.
      </p>
      <SocialProof isHe showHeading />
    </main>
  );
}

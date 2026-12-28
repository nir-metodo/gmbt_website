import TermOfPayments from '@/components/Legal/TermOfPayments';

export const metadata = {
  title: 'תנאי תשלום',
  description: 'תנאי התשלום של מערכת גמבוט לניהול וואטסאפ עסקי',
  alternates: {
    canonical: 'https://gambot.co.il/TermOfPayments/',
    languages: {
      he: 'https://gambot.co.il/TermOfPayments/',
      en: 'https://gambot.co.il/TermOfPayments/en/',
    },
  },
};

export default function TermOfPaymentsPage() {
  return <TermOfPayments />;
}

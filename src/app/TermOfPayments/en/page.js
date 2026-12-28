import TermOfPayments from '@/components/Legal/TermOfPayments';

export const metadata = {
  title: 'Terms of Payment',
  description: 'Terms of payment of the Gambot WhatsApp Business management platform',
  alternates: {
    canonical: 'https://gambot.co.il/TermOfPayments/en/',
    languages: {
      he: 'https://gambot.co.il/TermOfPayments/',
      en: 'https://gambot.co.il/TermOfPayments/en/',
    },
  },
};

export default function TermOfPaymentsPageEN() {
  return <TermOfPayments lang="en" />;
}

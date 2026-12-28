import TermOfUseEN from '@/components/Legal/TermOfUseEN';

export const metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use of the Gambot WhatsApp Business management platform',
  alternates: {
    canonical: 'https://gambot.co.il/TermOfUse/en/',
    languages: {
      he: 'https://gambot.co.il/TermOfUse/',
      en: 'https://gambot.co.il/TermOfUse/en/',
    },
  },
};

export default function TermOfUsePageEN() {
  return <TermOfUseEN paymentsHref="/TermOfPayments/en/" />;
}

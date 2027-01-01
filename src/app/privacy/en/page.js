import PrivacyPolicyEN from '@/components/Legal/PrivacyPolicyEN';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy of the Gambot WhatsApp Business management platform',
  alternates: {
    canonical: 'https://gambot.app/privacy/en/',
    languages: {
      he: 'https://gambot.co.il/privacy/',
      en: 'https://gambot.app/privacy/en/',
      'x-default': 'https://gambot.app/privacy/en/',
    },
  },
};

export default function PrivacyPageEN() {
  return <PrivacyPolicyEN />;
}

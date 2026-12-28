import PrivacyPolicy from '@/components/Legal/PrivacyPolicy';

export const metadata = {
  title: 'מדיניות פרטיות',
  description: 'מדיניות הפרטיות של מערכת גמבוט לניהול וואטסאפ עסקי',
  alternates: {
    canonical: 'https://gambot.co.il/privacy/',
    languages: {
      he: 'https://gambot.co.il/privacy/',
      en: 'https://gambot.co.il/privacy/en/',
    },
  },
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}

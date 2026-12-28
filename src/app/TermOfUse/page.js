import TermOfUse from '@/components/Legal/TermOfUse';

export const metadata = {
  title: 'תנאי שימוש',
  description: 'תנאי השימוש של מערכת גמבוט לניהול וואטסאפ עסקי',
  alternates: {
    canonical: 'https://gambot.co.il/TermOfUse/',
    languages: {
      he: 'https://gambot.co.il/TermOfUse/',
      en: 'https://gambot.co.il/TermOfUse/en/',
    },
  },
};

export default function TermOfUsePage() {
  return <TermOfUse />;
}

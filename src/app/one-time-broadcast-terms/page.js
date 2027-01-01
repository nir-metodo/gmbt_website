import OneTimeBroadcastTerms from '@/components/Legal/OneTimeBroadcastTerms';

export const metadata = {
  title: 'תנאי שימוש לדיוור חד פעמי',
  description: 'תנאי השימוש בשירות הדיוור החד פעמי של גמבוט: אחריות הלקוח, הסכמת נמענים (סעיף 30א), הגבלת אחריות ושיפוי',
  alternates: {
    canonical: 'https://gambot.co.il/one-time-broadcast-terms/',
    languages: {
      he: 'https://gambot.co.il/one-time-broadcast-terms/',
      en: 'https://gambot.app/one-time-broadcast-terms/en/',
      'x-default': 'https://gambot.app/one-time-broadcast-terms/en/',
    },
  },
};

export default function OneTimeBroadcastTermsPage() {
  return <OneTimeBroadcastTerms />;
}

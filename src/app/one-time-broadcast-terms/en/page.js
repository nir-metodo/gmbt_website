import OneTimeBroadcastTerms from '@/components/Legal/OneTimeBroadcastTerms';

export const metadata = {
  title: 'Terms of Use - One-Time Broadcast Service',
  description: "Terms of use of Gambot's one-time broadcast service: customer responsibility, recipient consent (Section 30A), limitation of liability and indemnification",
  alternates: {
    canonical: 'https://gambot.app/one-time-broadcast-terms/en/',
    languages: {
      he: 'https://gambot.co.il/one-time-broadcast-terms/',
      en: 'https://gambot.app/one-time-broadcast-terms/en/',
      'x-default': 'https://gambot.app/one-time-broadcast-terms/en/',
    },
  },
};

export default function OneTimeBroadcastTermsPageEN() {
  return <OneTimeBroadcastTerms lang="en" />;
}

import ConnectionHelp from '@/components/ConnectionHelp/ConnectionHelp';

// Private, link-only page (sent by the new-account WhatsApp nudge): not for search engines.
export const metadata = {
  title: 'ליווי אישי: חיבור והגדרות ראשוניות | Personal help: connection and initial setup',
  description: 'קביעת פגישה ותשלום - ליווי אישי של צוות גמבוט לחיבור לוואטסאפ ולהגדרות הראשוניות של החשבון.',
  robots: { index: false, follow: false },
};

export default function ConnectionHelpPage() {
  return <ConnectionHelp variant="connect" />;
}

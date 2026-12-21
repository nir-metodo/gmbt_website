import ConnectionHelp from '@/components/ConnectionHelp/ConnectionHelp';

// Private, link-only page (sent by WhatsApp / e-mail to an account that has not connected its Facebook after the connection reminders): not for search engines.
export const metadata = {
  title: 'ליווי אישי: חיבור, הגדרות והתחלה | Personal help: connection, settings and a good start',
  description: 'קביעת פגישה ותשלום - שעה או שעתיים של ליווי אישי עם צוות גמבוט: חיבור החשבון, הגדרות, בניית בוט והדרכה על הדיוורים, הצ׳אטים וה-CRM.',
  robots: { index: false, follow: false },
};

export default function ConnectionHelpPage() {
  return <ConnectionHelp variant="connect" />;
}

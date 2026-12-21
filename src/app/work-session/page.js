import ConnectionHelp from '@/components/ConnectionHelp/ConnectionHelp';

// Private, link-only page (sent to an account that was opened but has not built a bot or sent a broadcast yet): not for search engines.
// Same booking + payment flow as /connection-help, a different product: one or two working hours with the Gambot team.
export const metadata = {
  title: 'שעת עבודה אישית עם צוות גמבוט | Work session with the Gambot team',
  description: 'קביעת פגישה ותשלום - שעה או שעתיים של עבודה אישית עם צוות גמבוט: בונים יחד בוט, הדרכה, או מה שחשוב לכם.',
  robots: { index: false, follow: false },
};

export default function WorkSessionPage() {
  return <ConnectionHelp variant="session" />;
}

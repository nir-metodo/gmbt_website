import ConnectionHelp from '@/components/ConnectionHelp/ConnectionHelp';

// Private, link-only page (sent by WhatsApp / e-mail to an account that is connected but does not work in the system yet): not for search engines.
// Same booking + payment flow as /connection-help, a different product: one or two working hours with the Gambot team.
export const metadata = {
  title: 'שעת עבודה אישית עם צוות גמבוט | Work session with the Gambot team',
  description: 'קביעת פגישה ותשלום - שעה או שעתיים של עבודה אישית עם צוות גמבוט: בונים יחד בוט, הדרכה על הדיוורים, הצ׳אטים וה-CRM, או מה שחשוב לכם.',
  robots: { index: false, follow: false },
};

export default function WorkSessionPage() {
  return <ConnectionHelp variant="session" />;
}

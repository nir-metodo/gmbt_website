import DataDeletion from '@/components/Legal/DataDeletion';

export const metadata = {
  title: 'מחיקת מידע | Data Deletion Instructions',
  description: 'הוראות למחיקת מידע בגמבוט | How to delete your data from Gambot (Facebook, Instagram, Google, Microsoft, WhatsApp, email and phone data)',
  alternates: { canonical: 'https://gambot.co.il/data-deletion/' },
};

export default function DataDeletionPage() {
  return <DataDeletion />;
}

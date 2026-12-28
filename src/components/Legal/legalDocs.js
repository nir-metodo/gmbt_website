// The documents of the legal center, in the order of the tab row on top of every legal page (LegalPage.js).
// `he` / `en` = label + address of the document when the page is shown in that language. Every document has an English version:
// the Hebrew address follows the language of the site (it shows English to a visitor whose site is in English), and the /en/ address
// is the same document pinned to English - the one crawlers and links shared abroad land on. The data-deletion page holds both languages.
// gmbt_frontend has a copy of this file with the addresses of the app's own routes - keep the keys in step.
export const LEGAL_DOCS = [
  {
    key: 'terms',
    he: { label: 'תנאי שימוש', href: '/TermOfUse/' },
    en: { label: 'Terms of Use', href: '/TermOfUse/en/' },
  },
  {
    key: 'privacy',
    he: { label: 'מדיניות פרטיות', href: '/privacy/' },
    en: { label: 'Privacy Policy', href: '/privacy/en/' },
  },
  {
    key: 'payments',
    he: { label: 'תנאי תשלום', href: '/TermOfPayments/' },
    en: { label: 'Payment Terms', href: '/TermOfPayments/en/' },
  },
  {
    key: 'deletion',
    he: { label: 'מחיקת מידע', href: '/data-deletion/' },
    en: { label: 'Data Deletion', href: '/data-deletion/' },
  },
];

// Link-preview text (WhatsApp / SMS / email crawlers do not run JS, so this static head is what they show).
// Without it these pages inherited the site-wide marketing title + description of the Gambot home page.
const TITLE = 'טופס למילוי · Form';
const DESCRIPTION = 'למילוי הטופס לחצו על הקישור · Open the form to fill it in · Powered by Gambot';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  openGraph: { type: 'website', siteName: 'Gambot', title: TITLE, description: DESCRIPTION, images: [] },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

export default function Layout({ children }) {
  return children;
}


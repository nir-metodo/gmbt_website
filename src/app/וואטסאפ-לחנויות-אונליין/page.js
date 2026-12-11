import EcommerceBotPage from '@/components/EcommerceBotPage/EcommerceBotPage';

export const metadata = {
  title: 'וואטסאפ לחנויות אונליין | עדכוני הזמנה ובוט AI לשירות לקוחות',
  description:
    'עדכוני הזמנה אוטומטיים בוואטסאפ (התקבלה, בייצור, יצאה למשלוח, מוכנה לאיסוף) ובוט AI שמחובר למערכת של החנות ועונה ללקוחות על סטטוס הזמנה. הקמה ₪4,900, חיבור למערכת הארגונית והמשלוחים החל מ-₪2,200.',
  keywords:
    'וואטסאפ לחנויות אונליין, עדכוני הזמנה בוואטסאפ, בוט לחנות איקומרס, בוט AI לשירות לקוחות, מעקב הזמנה בוואטסאפ, וואטסאפ לאיקומרס, Gambot',
  alternates: { canonical: 'https://gambot.co.il/וואטסאפ-לחנויות-אונליין/' },
  robots: 'index, follow',
};

export default function EcommerceLandingPage() {
  return <EcommerceBotPage />;
}

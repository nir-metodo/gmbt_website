import OnboardingServicesContent from '@/components/Pricing/OnboardingServicesContent';

export const metadata = {
  title: 'הטמעה ושירותים מקצועיים',
  description: 'שירותי הטמעה מקצועיים לפלטפורמת גמבוט לוואטסאפ — בסיסית ₪2,400, מקצועית ₪4,900, מלאה (בוט + CRM) החל מ-₪6,900. תוספות: חיבור למערכת חיצונית החל מ-₪2,200, הקמת טלפוניה ₪975. שירותים נוספים בתעריף שעתי ₪700.',
  alternates: { canonical: 'https://gambot.co.il/PriceList/OnboardingServices/' },
};

export default function OnboardingServicesPage() {
  return <OnboardingServicesContent />;
}

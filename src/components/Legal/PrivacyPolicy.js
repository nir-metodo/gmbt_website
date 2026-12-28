'use client';
import { useLanguage } from '@/contexts/LanguageContext';
import LegalPage from './LegalPage';
import { HebrewContent, EnglishContent, POLICY_LAST_UPDATED } from './PrivacyPolicyContent';

const PrivacyPolicy = () => {
  const { currentLanguage } = useLanguage();
  const isHebrew = currentLanguage === 'he';

  return (
    <LegalPage
      lang={isHebrew ? 'he' : 'en'}
      doc="privacy"
      title={isHebrew ? 'מדיניות פרטיות' : 'Privacy Policy'}
      updated={isHebrew ? POLICY_LAST_UPDATED.he : POLICY_LAST_UPDATED.en}
    >
      {isHebrew ? <HebrewContent /> : <EnglishContent />}
    </LegalPage>
  );
};

export default PrivacyPolicy;

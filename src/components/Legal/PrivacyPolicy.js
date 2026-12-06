'use client';
import './TermOfUse.css';
import { useLanguage } from '@/contexts/LanguageContext';
import { HebrewContent, EnglishContent, POLICY_LAST_UPDATED } from './PrivacyPolicyContent';

const PrivacyPolicy = () => {
  const { currentLanguage } = useLanguage();
  const isHebrew = currentLanguage === 'he';
  
  return (
    <div className="TermOfUse-container" dir={isHebrew ? 'rtl' : 'ltr'}>
      <h1 className="TermOfUse-header">
        {isHebrew ? 'מדיניות פרטיות' : 'Privacy Policy'}
      </h1>
      
      <div style={{ textAlign: 'center', marginBottom: '30px', color: '#666', fontSize: '14px' }}>
        <p style={{ margin: '5px 0' }}>
          {isHebrew 
            ? `תאריך עדכון אחרון: ${POLICY_LAST_UPDATED.he}`
            : `Last Updated: ${POLICY_LAST_UPDATED.en}`
          }
        </p>
      </div>

      {isHebrew ? <HebrewContent /> : <EnglishContent />}
    </div>
  );
};

export default PrivacyPolicy;

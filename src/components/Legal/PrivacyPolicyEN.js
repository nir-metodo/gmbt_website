'use client';
import LegalPage from './LegalPage';
import { EnglishContent, POLICY_LAST_UPDATED } from './PrivacyPolicyContent';

const PrivacyPolicyEN = () => {
  return (
    <LegalPage lang="en" doc="privacy" title="Privacy Policy" updated={POLICY_LAST_UPDATED.en}>
      <EnglishContent />
    </LegalPage>
  );
};

export default PrivacyPolicyEN;

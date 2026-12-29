'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { cardErrorReason } from './cardErrors';
import useEnglishTitle from '@/lib/useEnglishTitle';
import './PaymentFailure.css';
import { trInline, isHebrewUi } from '@/i18n/inline';

const PaymentFailureInner = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const isRTL = language === 'he';
  useEnglishTitle(!isRTL, 'Payment failed | Gambot'); // the route's static title is Hebrew
  
  // Extract error message from URL if available
  const errorCode = searchParams.get('code');
  const errorMessage = searchParams.get('error');
  // The code in plain words (447 = wrong card number ...); the raw text Tranzila sends is English and only shown for a code without one.
  const errorReason = cardErrorReason(errorCode, isRTL);

  const handleRetry = () => {
    router.back();
  };

  const handleContactSupport = () => {
    window.location.href = 'mailto:info@gambot.co.il?subject=Payment%20Issue';
  };

  return (
    <div className="payment-failure-overlay">
      <div className="payment-failure-container" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Logo */}
        <div className="payment-failure-logo">
          <img src="/GamBot_Logo.png" alt="Gambot" />
        </div>

        {/* Error Icon */}
        <div className="payment-failure-icon-wrapper">
          <div className="payment-failure-icon">
            <svg className="error-cross" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="error-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="error-line error-line-1" fill="none" d="M16 16 L36 36"/>
              <path className="error-line error-line-2" fill="none" d="M36 16 L16 36"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="payment-failure-content">
          <h1 className="payment-failure-title">
            {(isRTL && isHebrewUi()) ? 'אימות נכשל' : trInline('Verification Failed')}
          </h1>
          
          <p className="payment-failure-message">
            {(isRTL && isHebrewUi()) 
              ? 'לצערנו, לא הצלחנו לאמת את פרטי הכרטיס' 
              : trInline('We were unable to verify your card details')}
          </p>

          {errorCode && (
            <div className="payment-failure-error-box">
              {errorReason && (
                <div className="error-reason">{errorReason}</div>
              )}
              <div className="error-code">
                {(isRTL && isHebrewUi()) ? 'קוד שגיאה' : trInline('Error Code')}: <strong>{errorCode}</strong>
              </div>
              {errorMessage && !errorReason && (
                <div className="error-description">
                  {errorMessage}
                </div>
              )}
            </div>
          )}

          <div className="payment-failure-reasons">
            <p className="reasons-title">
              {(isRTL && isHebrewUi()) ? 'סיבות אפשריות:' : trInline('Possible reasons:')}
            </p>
            <ul>
              <li>{(isRTL && isHebrewUi()) ? 'פרטי כרטיס שגויים' : trInline('Incorrect card details')}</li>
              <li>{(isRTL && isHebrewUi()) ? 'יתרה לא מספקת' : trInline('Insufficient funds')}</li>
              <li>{(isRTL && isHebrewUi()) ? 'הכרטיס חסום או לא פעיל' : trInline('Card blocked or inactive')}</li>
              <li>{(isRTL && isHebrewUi()) ? 'בעיה בקשר' : trInline('Connection issue')}</li>
            </ul>
          </div>

          <div className="payment-failure-actions">
            <button className="btn-retry" onClick={handleRetry}>
              <span className="btn-icon">↻</span>
              {(isRTL && isHebrewUi()) ? 'נסה שוב' : trInline('Try Again')}
            </button>
            <button className="btn-support" onClick={handleContactSupport}>
              <span className="btn-icon">✉</span>
              {(isRTL && isHebrewUi()) ? 'צור קשר עם התמיכה' : trInline('Contact Support')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PaymentFailure = () => (
  <Suspense fallback={<div />}>
    <PaymentFailureInner />
  </Suspense>
);

export default PaymentFailure;


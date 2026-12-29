'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import PlanOfferModal from './PlanOfferModal';
import useEnglishTitle from '@/lib/useEnglishTitle';
import { readPlanOfferSession, clearPlanOfferSession, fetchPlanOffer, answerPlanOffer } from './planOffer';
import './PaymentSuccess.css';
import { trInline, isHebrewUi } from '@/i18n/inline';

// The card notification from Tranzila reaches our server within a second or two of this page opening; wait for it that long (8 x 1.5s) before giving up on the plan offer.
const OFFER_POLL_MS = 1500;
const OFFER_MAX_POLLS = 8;

const PaymentSuccess = () => {
  const router = useRouter();
  const { language } = useLanguage();
  const [countdown, setCountdown] = useState(5);
  const isRTL = language === 'he';
  useEnglishTitle(!isRTL, 'Payment successful | Gambot'); // the route's static title is Hebrew

  // Plan offer (planOffer.js): after the card was entered, a trial customer whose pace of use makes a bigger plan cheaper is asked ONCE whether to upgrade.
  // idle | checking | offer | saving | accepted - while it is anything but idle the countdown must not take the customer away to the login page.
  const [offerPhase, setOfferPhase] = useState('idle');
  const [offer, setOffer] = useState(null);
  const [offerError, setOfferError] = useState(false);
  const [acceptedPlan, setAcceptedPlan] = useState('');
  const offerSessionRef = useRef(null);
  const holdRef = useRef(false);

  useEffect(() => {
    // Countdown timer
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Looking up / answering the plan offer: stay on this page - the timer keeps ticking and leaves as soon as the offer is done.
          if (holdRef.current) return 1;
          clearInterval(countdownInterval);
          router.push('/login');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, [router]);

  useEffect(() => {
    const session = readPlanOfferSession();
    if (!session) return undefined;
    offerSessionRef.current = session;
    holdRef.current = true;
    setOfferPhase('checking');

    let cancelled = false;
    let timer = null;
    let polls = 0;
    const poll = async () => {
      polls += 1;
      const res = await fetchPlanOffer(session);
      if (cancelled) return;
      if (res.status === 'offer' && res.offer) {
        setOffer(res.offer);
        setOfferPhase('offer');
        return;
      }
      if (res.status === 'pending' && polls < OFFER_MAX_POLLS) {
        timer = setTimeout(poll, OFFER_POLL_MS);
        return;
      }
      // none / already answered / the notification never came: no offer - carry on as before.
      clearPlanOfferSession();
      holdRef.current = false;
      setOfferPhase('idle');
    };
    poll();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const leaveOffer = () => {
    clearPlanOfferSession();
    holdRef.current = false;
    setOfferPhase('idle');
    setCountdown(2);
  };

  const acceptOffer = async () => {
    const session = offerSessionRef.current;
    if (!session) return;
    setOfferError(false);
    setOfferPhase('saving');
    const res = await answerPlanOffer(session, true);
    if (res.status === 'accepted') {
      setAcceptedPlan(res.plan || (offer && offer.bestPlan) || '');
      setOfferPhase('accepted');
    } else if (res.status === 'error') {
      setOfferError(true);
      setOfferPhase('offer');
    } else {
      leaveOffer(); // the offer is no longer valid (the account changed meanwhile) - carry on
    }
  };

  const declineOffer = () => {
    const session = offerSessionRef.current;
    if (session) answerPlanOffer(session, false);
    leaveOffer();
  };

  const continueToLogin = useCallback(() => {
    clearPlanOfferSession();
    holdRef.current = false;
    router.push('/login');
  }, [router]);

  // After the "plan updated" confirmation: on to the login page by itself.
  useEffect(() => {
    if (offerPhase !== 'accepted') return undefined;
    const t = setTimeout(continueToLogin, 5000);
    return () => clearTimeout(t);
  }, [offerPhase, continueToLogin]);

  const waitingForOffer = offerPhase === 'checking' || offerPhase === 'offer' || offerPhase === 'saving' || offerPhase === 'accepted';

  return (
    <div className="payment-success-overlay">
      <div className="payment-success-container" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Logo */}
        <div className="payment-success-logo">
          <img src="/GamBot_Logo.png" alt="Gambot" />
        </div>

        {/* Success Icon */}
        <div className="payment-success-icon-wrapper">
          <div className="payment-success-checkmark">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="payment-success-content">
          <h1 className="payment-success-title">
            {(isRTL && isHebrewUi()) ? 'תודה רבה!' : trInline('Thank You!')}
          </h1>
          
          <p className="payment-success-message">
            {(isRTL && isHebrewUi()) 
              ? 'פרטי התשלום נשמרו בהצלחה במערכת' 
              : trInline('Payment details saved successfully')}
          </p>

          <div className="payment-success-details">
            <div className="success-detail-item">
              <span className="detail-icon">✓</span>
              <span className="detail-text">
                {(isRTL && isHebrewUi()) ? 'כרטיס אומת' : trInline('Card Verified')}
              </span>
            </div>
            <div className="success-detail-item">
              <span className="detail-icon">✓</span>
              <span className="detail-text">
                {(isRTL && isHebrewUi()) ? 'טוקן נשמר בבטחה' : trInline('Token Saved Securely')}
              </span>
            </div>
            <div className="success-detail-item">
              <span className="detail-icon">✓</span>
              <span className="detail-text">
                {(isRTL && isHebrewUi()) ? 'החשבון שלך מוכן' : trInline('Your Account is Ready')}
              </span>
            </div>
          </div>

          <div className="payment-success-redirect">
            <div className="redirect-spinner"></div>
            <p>
              {waitingForOffer && countdown <= 1
                ? ((isRTL && isHebrewUi()) ? 'עוד רגע...' : trInline('One moment...'))
                : ((isRTL && isHebrewUi()) 
                  ? `מעביר אותך לדף ההתחברות בעוד ${countdown} שניות...` 
                  : trInline('Redirecting to login in {0} seconds...', [countdown]))}
            </p>
            <button 
              className="redirect-now-btn"
              onClick={() => router.push('/login')}
            >
              {(isRTL && isHebrewUi()) ? 'עבור עכשיו' : trInline('Go Now')}
            </button>
          </div>
        </div>
      </div>

      {/* Plan offer: shown only when the pace of use of the trial makes a bigger plan cheaper (the server decides - see planOffer.js) */}
      {offer && (offerPhase === 'offer' || offerPhase === 'saving' || offerPhase === 'accepted') && (
        <PlanOfferModal
          offer={offer}
          isRTL={isRTL}
          currency={offerSessionRef.current ? offerSessionRef.current.currency : 'ILS'}
          phase={offerPhase}
          error={offerError}
          acceptedPlan={acceptedPlan}
          onAccept={acceptOffer}
          onDecline={declineOffer}
          onContinue={continueToLogin}
        />
      )}
    </div>
  );
};

export default PaymentSuccess;

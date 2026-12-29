'use client';
  import React, { useEffect, useRef, useState } from 'react';
  import './FacebookLogin.css';
  import { useRouter } from 'next/navigation';
  import { FaFacebookF } from 'react-icons/fa';
  import { useLanguage } from '@/contexts/LanguageContext';
  import { TERMS_VERSION } from '@/components/Legal/termsVersion';
  import { WABA_CONNECT_NOTICE } from './wabaConnectNotice';
  import { reportConnectionStarted, reportConnectionResult } from '@/lib/intl/wizardFunnel';
import { trInline } from '@/i18n/inline';

  // Evidence that the risk notice was shown and accepted before the connection started (written by Gambot-BE WabaConnectAck).
  const RECORD_ACK_URL = 'https://gambot.azurewebsites.net/api/Webhooks/RecordWabaConnectAck';

  // `flow` says which entry point this is, for the acknowledgment record: 'onboarding' | 'wa-connect' | 'admin-reconnect'.
  const FacebookLogin = ({organization , buisnessEmail , organizationName, isCoexisting = false, coexistingPhoneNumber, onCodeReceived, flow = 'onboarding'}) => {
      const router = useRouter();
      const { currentLanguage } = useLanguage();
      const [isLoading, setIsLoading] = useState(false);
      const [isSDKLoaded, setIsSDKLoaded] = useState(false);
      // Meta can block or restrict a WhatsApp account while it is being connected, so nobody gets to Meta's popup without ticking the notice.
      const [ackChecked, setAckChecked] = useState(false);
      const notice = WABA_CONNECT_NOTICE[currentLanguage === 'en' ? 'en' : 'he'];
      // Meta reports a signup as FINISHed (asset ids) even when its window is closed on the last screen instead of clicking "Finish" - but the exchangeable code
      // (the only way to a business token) is returned only with "Finish". `incomplete` tells the customer that, instead of leaving the button as if nothing happened.
      const [incomplete, setIncomplete] = useState(false);
      const lastSignupEvent = useRef('');
    
    useEffect(() => {
      const onSignupMessage = (event) => {
        if (!event || typeof event.origin !== 'string' || !event.origin.endsWith('facebook.com')) return;
        try {
          const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
          if (data && data.type === 'WA_EMBEDDED_SIGNUP') lastSignupEvent.current = String(data.event || '');
        } catch (e) { /* not one of Meta's JSON messages */ }
      };
      window.addEventListener('message', onSignupMessage);
      return () => window.removeEventListener('message', onSignupMessage);
    }, []);

    useEffect(() => {
      // Load the Facebook SDK
      const loadFbSdk = () => {
        window.fbAsyncInit = function () {
          window.FB.init({
            appId: '655177883181597',
            autoLogAppEvents: true,
            xfbml: true,
            version: 'v22.0',
          });
          setIsSDKLoaded(true);
        };

        // Load the SDK asynchronously
        (function (d, s, id) {
          var js,
            fjs = d.getElementsByTagName(s)[0];
          if (d.getElementById(id)) {
            return;
          }
          js = d.createElement(s);
          js.id = id;
          js.src = 'https://connect.facebook.net/en_US/sdk.js';
          fjs.parentNode.insertBefore(js, fjs);
        })(document, 'script', 'facebook-jssdk');
      };

      loadFbSdk();
    }, []);
    const exchangeTokenForBusinessToken = async (code, organization, fbResponse) => {
      try {
        const response = await fetch('https://gambot.azurewebsites.net/api/Webhooks/exchangeTokenForBusinessToken', {              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({ 
                  code,               // Pass the code received from Facebook
                  organization,       // Pass the organization received as prop
                  isCoexisting,       // Pass whether this is a co-existing setup
                  wabaId: fbResponse?.setup_info?.waba_id,  // WABA ID for co-existing
                  phoneNumberId: fbResponse?.setup_info?.phone_number_id,  // Phone number ID
                  coexistingPhoneNumber: coexistingPhoneNumber  // The WhatsApp Business phone number
              })
          });

          const data = await response.json();
          if (data?.message?.includes('successfully')) {
              console.log('Business token received:', data.businessToken);
          } else {
              console.log('Error exchanging token');
          }
      } catch (error) {
          console.error('Error:', error);
      } finally {
          setIsLoading(false);
          // Always take the user off this (post-Meta) page once the exchange attempt is done.
          // Use a HARD redirect to the marketing login so a stuck/crashed onboarding page can't
          // trap them — this runs after both success and failure of the token exchange.
          try { localStorage.removeItem('gambot_onboarding_state'); } catch {}
          try {
              // A full page load: the site would pick the language afresh, so an English customer is sent on with ?lang=en (Hebrew stays exactly as before).
              window.location.href = 'https://gambot.co.il/login' + (currentLanguage === 'en' ? '?lang=en' : '');
          } catch (e) {
              router.push('/login');
          }
      }
  };

    // Fire-and-forget on purpose: Meta's popup has to open straight from the click, and a failed record must never block the connection.
    const recordAcknowledgment = () => {
      if (!organization) return;
      try {
        fetch(RECORD_ACK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            organization,
            email: buisnessEmail || '',
            isCoexisting: !!isCoexisting,
            flow,
            termsVersion: TERMS_VERSION,
            language: currentLanguage === 'en' ? 'en' : 'he',
          }),
        }).catch(() => {});
      } catch (e) {
        // never block the connection
      }
    };

    const launchWhatsAppSignup = (event) => {
      // Prevent any event bubbling or default behavior
      event.preventDefault();
      event.stopPropagation();
      
      // The button is disabled until the notice is ticked; this is the second lock.
      if (!ackChecked) return;

      // Check if SDK is loaded and not already loading
      if (!isSDKLoaded || isLoading || !window.FB) {
        console.log('Facebook SDK not ready or already processing');
        return;
      }

      recordAcknowledgment();
      setIsLoading(true);
      setIncomplete(false);
      lastSignupEvent.current = '';
      // GA4 funnel events (allow-listed, no PII, best-effort). Not for existing customers re-connecting from inside the app.
      const reportFunnel = flow !== 'admin-reconnect';
      if (reportFunnel) reportConnectionStarted(isCoexisting);
      
      window.FB.login(
        function (response) {
          if (reportFunnel) reportConnectionResult(response.authResponse ? 'success' : 'cancelled', isCoexisting);
          if (response.authResponse) {
            const accessToken = response.authResponse.accessToken;
            console.log('✅ [Facebook Login] Access Token:', accessToken);
            console.log('✅ [Facebook Login] Full Response:', response);
            
            // ✅ Check if user selected co-existing or new WABA
            if (response.setup_info) {
              console.log('📱 [WABA Setup Info]:', response.setup_info);
              console.log('🆔 [WABA ID]:', response.setup_info?.waba_id);
              console.log('📞 [Phone Number ID]:', response.setup_info?.phone_number_id);
              console.log('🔄 [Mode]:', response.setup_info?.shared ? 'CO-EXISTING' : 'NEW');
            }
            console.log('🎯 [isCoexisting Prop]:', isCoexisting);
            
            if (onCodeReceived) {
              onCodeReceived(response.authResponse.code, response).finally(() => setIsLoading(false));
            } else {
              exchangeTokenForBusinessToken(response.authResponse.code, organization, response);
            }
          } else {
            console.log('User cancelled login or did not fully authorize.');
            // Meta said FINISH but sent no code: the window was closed before "Finish" - the connection is not complete on Gambot's side.
            if (/^FINISH/.test(lastSignupEvent.current)) setIncomplete(true);
            setIsLoading(false);
          }
        },
        {
          ///config_id: '432095546293940', // configuration ID obtained in the previous step goes here
          ///config_id: '805398158064492', // configuration ID obtained in the previous step goes here
          config_id: '588741093999991', // configuration ID goes here
          response_type: 'code', // must be set to 'code' for System User access token
          override_default_response_type: true, // when true, any response types passed in the "response_type" will take precedence over the default types
          extras: {
            setup: {
              business: {
                email: buisnessEmail,
              },
              phone: {
                // Pre-filled into the business profile step of Meta's popup, in the language the customer is working in.
                description: (currentLanguage === 'en' ? trInline('This WhatsApp Business account is operated by Gambot for ') : "חשבון וואטסאפ עסקי זה מופעל על ידי גמבוט עבור ") + organizationName,
                ...(isCoexisting && coexistingPhoneNumber && { number: coexistingPhoneNumber.replace(/[^0-9]/g, '') }) // ✅ Pre-fill phone number for co-existing
              },
            },
            // featureType ONLY for coexistence (existing WhatsApp Business app number -> QR scan flow).
            // For a regular new-number signup it must be omitted (Meta: leave blank for the default onboarding flow).
            ...(isCoexisting ? { featureType: 'whatsapp_business_app_onboarding' } : {}),
            sessionInfoVersion: '3',
            
            // ✅ Force specific mode based on Step 2 selection
            ...(isCoexisting 
              ? { allow_existing: true }  // ✅ Force CO-EXISTING only (hide NEW option)
              : { allow_existing: false } // ✅ Force NEW only (hide CO-EXISTING option)
            )
          },
        }
      );
    };

    return (
      <div className="fb-login-block">
        <div className="fb-ack" dir={currentLanguage === 'en' ? 'ltr' : 'rtl'}>
          <h4 className="fb-ack-title">{notice.title}</h4>
          {notice.paragraphs.map((text) => (
            <p key={text} className="fb-ack-text">{text}</p>
          ))}
          <label className="fb-ack-label">
            <input
              type="checkbox"
              className="fb-ack-checkbox"
              checked={ackChecked}
              onChange={(e) => setAckChecked(e.target.checked)}
            />
            <span>
              {notice.checkboxBefore}
              <a href="/TermOfUse/" target="_blank" rel="noopener noreferrer" className="fb-ack-link">{notice.termsLink}</a>
              {notice.checkboxAfter}
            </span>
          </label>
        </div>
        {incomplete && (
          <div className="fb-incomplete" role="alert" dir={currentLanguage === 'en' ? 'ltr' : 'rtl'}>
            <h4 className="fb-incomplete-title">{currentLanguage === 'en' ? trInline('The connection is not finished yet') : 'החיבור עדיין לא הושלם'}</h4>
            <p className="fb-incomplete-text">
              {currentLanguage === 'en'
                ? trInline('Meta’s window closed without returning the final approval to Gambot (it is returned only when you click “Finish” on the last screen), so messages cannot be sent from this number yet. Click “Connect with Facebook” again, go through all the steps and, on the last screen, click “Finish” - do not close the window yourself. If this repeats, try from a computer with Chrome or contact us.')
                : 'חלון Meta נסגר בלי להחזיר לגמבוט את האישור הסופי (הוא מוחזר רק כשלוחצים על \u201Cסיום\u201D (Finish) במסך האחרון), ולכן עדיין אי אפשר לשלוח הודעות מהמספר. לחצו שוב על \u201Cהתחברות עם Facebook\u201D, עברו את כל השלבים, ובמסך האחרון לחצו \u201Cסיום\u201D - בלי לסגור את החלון בעצמכם. אם זה חוזר, נסו ממחשב עם Chrome או פנו אלינו.'}
            </p>
          </div>
        )}
        <button 
          className={`fb-login-button ${isLoading ? 'loading' : ''}`}
          onClick={launchWhatsAppSignup}
          disabled={!isSDKLoaded || isLoading || !ackChecked}
          title={ackChecked ? undefined : notice.required}
          type="button"
        >
          {isLoading ? (
            <>
              <div className="loading-spinner"></div>
              <span>{currentLanguage === 'en' ? trInline('Connecting to Facebook...') : 'מתחבר לפייסבוק...'}</span>
            </>
          ) : (
            <>
              <FaFacebookF className="fb-icon" />
              <span>{currentLanguage === 'en' ? trInline('Connect with Facebook') : 'התחברות עם Facebook'}</span>
            </>
          )}
        </button>
      </div>
    );
  };

  export default FacebookLogin;

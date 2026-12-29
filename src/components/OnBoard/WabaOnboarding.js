import React, { useState } from 'react';
import FacebookLogin from './FacebookLogin';
import TutorialVideoButton, { finalStepVideoUrl } from './TutorialVideoButton';
import './WabaConnect.css';
import { FaFacebookF, FaUser, FaCreditCard, FaPhoneAlt, FaCopy, FaCheck, FaShieldAlt, FaChevronDown, FaPlay, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { trInline } from '@/i18n/inline';

// Final onboarding step. Used by BOTH the sign-up wizard (/OnboardingProcess, step 5) and the
// post-payment page (/complete-waba), so it must look right on its own — all styling is in
// WabaConnect.css under the .wc prefix and does not depend on the wizard container.
const WabaOnboarding = ({ onPrevStep, organization, email, hasSim, useFreeNumber, useCoexisting, simPhoneNumber, contactPhoneNumber, organizationName, allowBuyNewNumber = false, wide = false }) => {
    const { currentLanguage, isRTL } = useLanguage();
    const he = currentLanguage !== 'en';
    const L = (heText, enText) => (he ? heText : enText);
    const [copied, setCopied] = useState(false);
    const [showVideo, setShowVideo] = useState(false);

    const handleCopy = () => {
        if (!simPhoneNumber) return;
        const done = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };
        navigator.clipboard.writeText(simPhoneNumber).then(done).catch(() => {});
    };

    // Which option the user must tap inside Meta's popup (it depends on the account type chosen in step 2).
    const metaChoice = useCoexisting
        ? 'Use an existing WhatsApp Business Account'
        : (!hasSim && !useFreeNumber ? 'Create a new WhatsApp Business Account' : null);

    const accountType = useCoexisting ? 'coexistence' : 'api';
    const videoSrc = finalStepVideoUrl(accountType, true);

    const verificationText = L(
        `קוד האימות יישלח ל-${contactPhoneNumber || ''} ול-${email || ''}`,
        trInline('The verification code will be sent to {0} and {1}', [contactPhoneNumber || '', email || ''])
    );

    const copyButton = (
        <button type="button" className={`wc-copy${copied ? ' is-copied' : ''}`} onClick={handleCopy}>
            {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
            {copied ? L('הועתק', trInline('Copied')) : L('העתקה', trInline('Copy'))}
        </button>
    );

    const BackIcon = isRTL ? FaArrowRight : FaArrowLeft;

    return (
        <div className={`wc ${isRTL ? 'rtl' : 'ltr'}${wide ? ' wc--wide' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
            <header className="wc-header">
                <div className="wc-header-text">
                    <h1 className="wc-title">{L('חיבור WhatsApp דרך Facebook', trInline('Connect WhatsApp through Facebook'))}</h1>
                    <p className="wc-subtitle">{L('הצעד האחרון: מחברים את מספר ה-WhatsApp העסקי שלכם למערכת.', trInline('Last step: connect your business WhatsApp number to Gambot.'))}</p>
                </div>
                <TutorialVideoButton step={5} accountType={accountType} />
            </header>

            {/* ── The one action that matters ─────────────────────────── */}
            <section className="wc-action" aria-labelledby="wc-action-title">
                <div className="wc-action-head">
                    <span className="wc-fb-badge" aria-hidden="true"><FaFacebookF /></span>
                    <div>
                        <h2 id="wc-action-title">{L('התחברו עם Facebook כדי להשלים', trInline('Connect with Facebook to finish'))}</h2>
                        <p>
                            {L(
                                'החיבור ל-WhatsApp Business מתבצע דרך Meta, ולכן חובה להתחבר עם חשבון Facebook. בלי זה החשבון לא יופעל.',
                                trInline('WhatsApp Business is connected through Meta, so signing in with Facebook is required. Without it your account cannot be activated.')
                            )}
                        </p>
                    </div>
                </div>

                {metaChoice && (
                    <div className="wc-choice">
                        <span className="wc-choice-label">{L('בחלון של Facebook שייפתח, בחרו:', trInline('In the Facebook window that opens, choose:'))}</span>
                        <strong className="wc-choice-value" dir="ltr">{metaChoice}</strong>
                    </div>
                )}

                <FacebookLogin
                    organization={organization}
                    buisnessEmail={email}
                    organizationName={organizationName}
                    isCoexisting={useCoexisting}
                    coexistingPhoneNumber={simPhoneNumber}
                />

                <p className="wc-secure">
                    <FaShieldAlt aria-hidden="true" />
                    {L('החיבור מאובטח דרך Facebook. בסיום תועברו למסך הכניסה של Gambot.', trInline('The connection is secured by Facebook. When you finish, you will be taken to the Gambot sign-in page.'))}
                </p>
            </section>

            {/* ── What to have ready ─────────────────────────────────── */}
            <section className="wc-block wc-ready-block" aria-labelledby="wc-ready-title">
                <h2 id="wc-ready-title" className="wc-block-title">{L('לפני שמתחילים — שלושה דברים שצריך', trInline('Before you start — three things you need'))}</h2>
                <ul className="wc-ready">
                    <li>
                        <span className="wc-ready-icon"><FaUser /></span>
                        <div>
                            <h3>{L('חשבון Facebook אישי', trInline('A personal Facebook account'))}</h3>
                            <p>{L(
                                'התחברו עם החשבון האישי שלכם, רצוי כזה שיש לו גישה לנכסי העסק. עדיין אין Business Portfolio ב-Meta? הוא ייווצר אוטומטית.',
                                trInline('Sign in with your own account, ideally one with access to your business assets. No Business Portfolio on Meta yet? One is created automatically.')
                            )}</p>
                        </div>
                    </li>
                    <li>
                        <span className="wc-ready-icon"><FaCreditCard /></span>
                        <div>
                            <h3>{L('אמצעי תשלום פעיל', trInline('An active payment method'))}</h3>
                            <p>{L(
                                'Meta דורשת אמצעי תשלום פעיל ומאומת בחשבון העסקי.',
                                trInline('Meta requires an active, verified payment method on the business account.')
                            )}</p>
                        </div>
                    </li>
                    <li>
                        <span className="wc-ready-icon"><FaPhoneAlt /></span>
                        <div>
                            <h3>{L('גישה למספר הטלפון', trInline('Access to the phone number'))}</h3>
                            {useCoexisting ? (
                                <>
                                    <p>{L('המספר שבחרתם:', trInline('The number you selected:'))}</p>
                                    <div className="wc-number">
                                        <span dir="ltr">{simPhoneNumber}</span>
                                        {copyButton}
                                    </div>
                                    <p>{L('ודאו שיש לכם גישה אליו כדי לקבל קוד אימות מ-Meta.', trInline('Make sure you can access it to receive a verification code from Meta.'))}</p>
                                </>
                            ) : !hasSim ? (
                                <>
                                    <p>{L('המספר שנרכש עבורכם:', trInline('The number purchased for you:'))}</p>
                                    <div className="wc-number">
                                        <span dir="ltr">{simPhoneNumber}</span>
                                        {copyButton}
                                    </div>
                                    <p>{verificationText}</p>
                                </>
                            ) : (
                                <>
                                    {simPhoneNumber && (
                                        <div className="wc-number">
                                            <span dir="ltr">{simPhoneNumber}</span>
                                            {copyButton}
                                        </div>
                                    )}
                                    <p>{L(
                                        'ודאו שיש לכם גישה למספר שבחרתם. לא מומלץ להשתמש במספר אישי פעיל, כדי למנוע אובדן מידע.',
                                        trInline('Make sure you have access to the number you selected. Using an active personal number is not recommended, to avoid losing data.')
                                    )}</p>
                                </>
                            )}
                        </div>
                    </li>
                </ul>
            </section>

            {/* ── What will happen ───────────────────────────────────── */}
            <section className="wc-block wc-how-block" aria-labelledby="wc-how-title">
                <h2 id="wc-how-title" className="wc-block-title">{L('איך זה עובד', trInline('How it works'))}</h2>
                <ol className="wc-steps">
                    <li><span className="wc-step-num">1</span><span>{L('לוחצים על "התחברות עם Facebook".', trInline('Click "Connect with Facebook".'))}</span></li>
                    <li><span className="wc-step-num">2</span><span>{L('בחלון של Meta מתחברים, מאשרים את פרטי העסק ומזינים את קוד האימות.', trInline('In the Meta window, sign in, confirm your business details and enter the verification code.'))}</span></li>
                    <li><span className="wc-step-num">3</span><span>{L('זהו — מועברים למסך הכניסה ומתחילים לעבוד.', trInline('That is it — you are taken to sign-in and can start working.'))}</span></li>
                </ol>

                {showVideo ? (
                    <div className="wc-video">
                        <iframe
                            src={videoSrc}
                            title={L('סרטון הדרכה', trInline('Tutorial video'))}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                ) : (
                    <button type="button" className="wc-video-toggle" onClick={() => setShowVideo(true)}>
                        <FaPlay aria-hidden="true" /> {L('צפו בהדרכה קצרה לפני שמתחילים', trInline('Watch a short walkthrough first'))} <FaChevronDown aria-hidden="true" />
                    </button>
                )}
            </section>

            {/* ── Switch to a different / brand-new Gambot number ─────────
                Only on the standalone /complete-waba page (the sign-up wizard already has a Back button).
                The number is bought in the sign-up wizard (steps 2–3) and saved on the account, and only
                THEN does the Facebook connection above use it — so the customer must go through the wizard
                first (account-update verification code → "buy a number"), then come back here. */}
            {allowBuyNewNumber && (
                <section className="wc-block wc-newnum-block" aria-labelledby="wc-newnum-title">
                    <h2 id="wc-newnum-title" className="wc-block-title">{L('רוצים מספר אחר?', trInline('Want a different number?'))}</h2>
                    <p>{L(
                        'אפשר לרכוש מספר חדש מ-Gambot ולחבר אותו במקום המספר הנוכחי. תתבקשו לאמת את החשבון בקוד שיישלח לטלפון שבחשבון, תבחרו "רכישת מספר", ובסיום תחזרו למסך הזה לחיבור עם Facebook.',
                        trInline('You can buy a new number from Gambot and connect it instead of the current one. You will verify the account with a code sent to the phone on the account, choose "Buy a number", and then come back to this screen to connect with Facebook.')
                    )}</p>
                    <button
                        type="button"
                        className="wc-back"
                        onClick={() => {
                            // Drop any stale wizard state (e.g. a saved "step 5") so the wizard starts clean at step 1.
                            try { localStorage.removeItem('gambot_onboarding_state'); } catch (e) { /* noop */ }
                            window.location.assign('/OnboardingProcess');
                        }}
                    >
                        <FaPhoneAlt aria-hidden="true" /> {L('רכישת מספר חדש', trInline('Buy a new number'))}
                    </button>
                </section>
            )}

            <footer className="wc-footer">
                <button type="button" className="wc-back" onClick={onPrevStep}>
                    <BackIcon aria-hidden="true" /> {L('חזרה', trInline('Back'))}
                </button>
            </footer>
        </div>
    );
};

export default WabaOnboarding;

'use client';
import { useState, useEffect } from 'react';
import { FaEye, FaEyeSlash, FaLock, FaUser, FaBuilding, FaArrowLeft, FaShieldAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { useLanguage } from '@/contexts/LanguageContext';
import LoginErrorModal from './LoginErrorModal';
import { readSsoCookie } from '@/lib/ssoCookie';
import useEnglishTitle from '@/lib/useEnglishTitle';
import './Login.css';
import './LoginClean.css';

const APP_URL = 'https://app.gambot.co.il';
const API_URL = 'https://gambot.azurewebsites.net';

export default function LoginPage() {
  const { t, isRTL, currentLanguage } = useLanguage();
  // The page after the payment / sign-up steps: its tab title is the site-wide Hebrew default, so an English visitor gets an English one.
  useEnglishTitle(currentLanguage === 'en', 'Log in | Gambot');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Organization ids never contain whitespace: strip ALL of it, whether typed or pasted.
  const [organization, setOrganizationRaw] = useState('');
  const setOrganization = (v) => setOrganizationRaw(String(v || '').replace(/[\s\u00A0\u200B-\u200F\u202A-\u202E\uFEFF]+/g, ''));
  const [adminMode, setAdminMode] = useState('org'); // 'org' | 'admin'
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecoveryLoading, setIsRecoveryLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  // Someone already signed in on the app (app.gambot.co.il)? A parent-domain cookie lets us offer
  // one-click "Continue as ..." - localStorage can't be shared between the two origins.
  const [sso, setSso] = useState(null);
  const [useAnotherAccount, setUseAnotherAccount] = useState(false);
  useEffect(() => {
    const hint = readSsoCookie();
    if (hint) { setSso(hint); setEmail(hint.e); }
  }, []);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalErrorType, setModalErrorType] = useState('general_error');
  // Real org id (ת.ז / ח.פ) returned by the backend on a blocked login. Used to build the
  // /complete-waba link with the CORRECT org instead of guessing from the email prefix — that
  // guess (email.split('@')[0]) was creating "ghost" organizations during the Meta token exchange.
  const [resolvedOrg, setResolvedOrg] = useState('');

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const resetFormStates = () => {
    setEmail(''); setPassword(''); setResetEmail('');
    setEmailError(''); setPasswordError(''); setResetMessage('');
  };

  const handleShowForgotPassword = () => { resetFormStates(); setShowForgotPassword(true); };
  const handleShowLoginForm = () => { resetFormStates(); setShowForgotPassword(false); };

  const isGambotAdmin = email.trim().toLowerCase().endsWith('@gambot.co.il');

  // Enter inside a text field submits the login (buttons already react to Enter themselves).
  const handleEnterKey = (e) => {
    if (e.key !== 'Enter' || e.nativeEvent?.isComposing) return;
    if (e.target?.tagName !== 'INPUT' || e.target.type === 'checkbox') return;
    e.preventDefault();
    if (!isLoading) signInWithEmailAndPassword();
  };

  const signInWithEmailAndPassword = async () => {
    setEmailError(''); setPasswordError('');

    if (!isValidEmail(email.trim())) { setEmailError(t('login.invalidEmail')); return; }
    // Same as the in-app login: a pasted/typed password never has leading/trailing spaces (the policy forbids whitespace),
    // but copying it from WhatsApp / e-mail on a phone often adds one - the website used to send it untrimmed and fail.
    const passwordTrimmed = password.trim();
    if (!passwordTrimmed) { setPasswordError(t('login.passwordRequired')); return; }
    if (isGambotAdmin && adminMode === 'org' && !organization) {
      setEmailError(t('login.organizationRequired')); return;
    }

    setIsLoading(true);

    try {
      const useOrgEndpoint = isGambotAdmin && adminMode === 'org' && organization;
      const endpoint = useOrgEndpoint
        ? '/api/Webhooks/authenticateInfoByOrg'
        : '/api/Webhooks/authenticate';

      const payload = useOrgEndpoint
        ? { username: email.trim().toLowerCase(), password: passwordTrimmed, organization }
        : { username: email.trim().toLowerCase(), password: passwordTrimmed };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data?.Success) throw Object.assign(new Error(data?.Message || 'Login failed'), { response: { data, status: res.status } });

      const user = data.userData;
      const token = data?.userCredential?.Credential?.IdToken;
      const refreshToken = data?.userCredential?.Credential?.RefreshToken;

      const rawLanguage = user?.Language || user?.language || 'hebrew';
      const normalizedLang = rawLanguage.toLowerCase();
      const userLanguage = (normalizedLang === 'english' || normalizedLang === 'en') ? 'en' : 'he';

      const newUser = {
        // Same shape as the in-app login (app.gambot.co.il/login), so both entrances end in the same session.
        fullname: user.FullName || user.fullName || user.UserName || user.userName || email,
        UserName: user.UserName || user.userName || user.FullName || user.fullName || '',
        email: user.UserEmail || user.userEmail || email,
        photoURL: data.userCredential?.photoURL || null,
        userId: data.userCredential?.Uid || user.uID,
        // Gambot staff entering "an organization" get the org they typed; info@ in admin mode has none (the app
        // substitutes its 'gambot-admin' placeholder); everyone else uses their own organization.
        organization: (isGambotAdmin && adminMode === 'org' && organization)
          ? organization
          : (email === 'info@gambot.co.il'
            ? (organization || user.Organization || user.organization || '')
            : (user.Organization || user.organization)),
        assignedWhatsAppNumbers: user?.assignedWhatsAppNumbers || [],
        wabaNumber: user.wabaNumber || null,
        timeZone: user?.timeZone || null,
        phoneNumber: user?.PhoneNumber || user?.phoneNumber || null,
        uID: user?.uID || null,
        Email: user?.Email || user?.email || email,
        PhoneNumber: user?.PhoneNumber || user?.phoneNumber || null,
        authToken: token,
        refreshToken: refreshToken || null,
        SecurityRole: user?.SecurityRole || user?.securityRole || 'Admin',
        Permissions: user?.Permissions || user?.permissions || null,
        DataVisibility: user?.DataVisibility || user?.dataVisibility || null,
        FullName: user?.FullName || user?.fullName || user?.UserName || user?.userName || email,
        hasItsOwnSim: user?.hasItsOwnSim || false,
        planName: user?.PlanName || user?.planName || null,
        language: userLanguage,
        Language: userLanguage,
      };

      // Encode user data for cross-domain handoff
      const encodedUser = btoa(encodeURIComponent(JSON.stringify(newUser)));

      // Admin mode → go to /admin, org mode → go to /auth
      const destination = (isGambotAdmin && adminMode === 'admin') ? '/admin' : '/auth';
      window.location.href = `${APP_URL}${destination}?user=${encodedUser}&token=${encodeURIComponent(token || '')}&remember=${rememberMe ? 1 : 0}`;

    } catch (error) {
      console.error('Login Error:', error);
      let errorType = 'general_error';

      // Capture the REAL organization id returned by the backend so we never fall back to the
      // email prefix when building the onboarding/payment links (the ghost-org root cause).
      setResolvedOrg(error.response?.data?.Organization || '');

      if (error.response?.data?.ErrorCode) {
        errorType = error.response.data.ErrorCode;
      } else {
        const msg = error.response?.data?.Message || error.message || '';
        if (error.response?.status === 401) errorType = 'invalid_credentials';
        else if (msg.includes('trial period has ended') || msg.includes('Trial period has expired')) errorType = 'trial_expired';
        else if (msg.includes('suspended')) errorType = 'suspended';
        else if (msg.includes('account setup is incomplete') || msg.includes('complete the onboarding process')) errorType = 'waiting_onboarding';
        else if (msg.includes('payment')) errorType = 'payment_failed';
        else if (error.response?.data?.error?.message) {
          const fb = error.response.data.error.message;
          if (fb.includes('INVALID_LOGIN_CREDENTIALS') || fb.includes('INVALID_PASSWORD')) errorType = 'invalid_credentials';
        }
      }

      setModalErrorType(errorType);
      setShowErrorModal(true);
      setPassword('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setResetMessage(''); setEmailError('');
    if (!isValidEmail(resetEmail)) { setEmailError(t('login.invalidEmail')); return; }

    setIsRecoveryLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/Webhooks/forgotPassword`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resetEmail }),
      });
      const data = await res.json();
      setResetMessage(data?.Success ? t('login.recoveryEmailSent') : t('login.emailNotFound'));
      setResetEmail('');
    } catch (error) {
      console.error('Forgot Password Error:', error);
      setResetMessage(error.response?.status === 404 ? t('login.userNotFound') : t('login.recoveryError'));
      setResetEmail('');
    } finally {
      setIsRecoveryLoading(false);
    }
  };

  const showWelcome = !!sso && !useAnotherAccount && !showForgotPassword;

  return (
    <div className={`login-page ${isRTL ? 'rtl' : 'ltr'}`} style={{ minHeight: '100vh', paddingTop: '68px' }}>
      <div className="login-container">
        <div className="login-header">
          <h1 className="login-title">
            {showForgotPassword ? t('login.passwordRecovery') : (showWelcome ? t('login.welcomeBack') : t('login.title'))}
          </h1>
          <div className="security-indicator">
            <FaLock className="security-icon" />
            <span>{t('login.sslSecure')}</span>
          </div>
        </div>

        {showWelcome ? (
          <div className="login-welcome">
            <div className="login-welcome-user">
              <div className="login-welcome-avatar">{(sso.n || sso.e).trim().charAt(0).toUpperCase()}</div>
              <div className="login-welcome-text">
                {sso.n && <strong>{sso.n}</strong>}
                <span dir="ltr">{sso.e}</span>
              </div>
            </div>
            <a className="login-btn login-welcome-btn" href={`${APP_URL}/Contacts`}>
              <FaUser className="btn-icon" />
              <span>{t('login.continueToApp')}</span>
            </a>
            <button type="button" className="login-welcome-other"
              onClick={() => { setUseAnotherAccount(true); setEmail(''); }}>
              {t('login.useAnotherAccount')}
            </button>
          </div>
        ) : !showForgotPassword ? (
          <div className="login-form" onKeyDown={handleEnterKey}>
            <div className="form-fields">
              <div className="input-group">
                <div className="input-wrapper">
                  <MdEmail className="login-input-icon" />
                  <input type="email" placeholder={t('login.emailPlaceholder')} value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={`form-input ${emailError ? 'error' : ''}`} disabled={isLoading} />
                </div>
                {emailError && <p className="error-message">{emailError}</p>}
              </div>

              <div className="input-group">
                <div className="input-wrapper">
                  {password ? (
                    <button type="button" className="login-input-icon login-password-toggle-icon"
                      onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  ) : (
                    <FaLock className="login-input-icon" />
                  )}
                  <input type={showPassword ? 'text' : 'password'}
                    placeholder={t('login.passwordPlaceholder')} value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={`form-input ${passwordError ? 'error' : ''}`} disabled={isLoading} />
                </div>
                {passwordError && <p className="error-message">{passwordError}</p>}
              </div>

              {/* Admin Mode Toggle — only for @gambot.co.il */}
              {isGambotAdmin && (
                <div className="admin-mode-toggle">
                  <button
                    type="button"
                    className={`admin-mode-btn ${adminMode === 'org' ? 'active' : ''}`}
                    onClick={() => { setAdminMode('org'); setOrganization(''); }}
                    disabled={isLoading}
                  >
                    <FaBuilding style={{ marginLeft: '6px' }} />
                    כניסה לארגון
                  </button>
                  <button
                    type="button"
                    className={`admin-mode-btn ${adminMode === 'admin' ? 'active' : ''}`}
                    onClick={() => { setAdminMode('admin'); setOrganization(''); }}
                    disabled={isLoading}
                  >
                    <FaShieldAlt style={{ marginLeft: '6px' }} />
                    Admin Panel
                  </button>
                </div>
              )}

              {isGambotAdmin && adminMode === 'org' && (
                <div className="input-group">
                  <div className="input-wrapper">
                    <FaBuilding className="login-input-icon" />
                    <input type="text" placeholder={t('login.organizationPlaceholder')} value={organization}
                      onChange={e => setOrganization(e.target.value)}
                      className="form-input" disabled={isLoading} />
                  </div>
                </div>
              )}

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)} disabled={isLoading} />
                  <span className="login-checkmark"></span>
                  {t('login.rememberMe')}
                </label>
                <button type="button" className="forgot-link" onClick={handleShowForgotPassword} disabled={isLoading}>
                  {t('login.forgotPassword')}
                </button>
              </div>
            </div>

            <button className={`login-btn ${isLoading ? 'loading' : ''}`}
              onClick={signInWithEmailAndPassword} disabled={isLoading}>
              {isLoading ? (
                <><span className="loading-spinner"></span><span>{t('login.loggingIn')}</span></>
              ) : (
                <><FaUser className="btn-icon" /><span>{t('login.loginButton')}</span></>
              )}
            </button>
          </div>
        ) : (
          <div className="recovery-form">
            <div className="recovery-info"><p>{t('login.recoveryInfo')}</p></div>
            <div className="form-fields">
              <div className="input-group">
                <div className="input-wrapper">
                  <MdEmail className="login-input-icon" />
                  <input type="email" placeholder={t('login.emailPlaceholder')} value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    className={`form-input ${emailError ? 'error' : ''}`} disabled={isRecoveryLoading} />
                </div>
                {emailError && <p className="error-message">{emailError}</p>}
              </div>
            </div>

            <button className={`recovery-btn ${isRecoveryLoading ? 'loading' : ''}`}
              onClick={handleForgotPassword} disabled={isRecoveryLoading}>
              {isRecoveryLoading ? (
                <><span className="loading-spinner"></span><span>{t('login.sending')}</span></>
              ) : (
                <><MdEmail className="btn-icon" /><span>{t('login.sendRecoveryLink')}</span></>
              )}
            </button>

            {resetMessage && (
              <div className={`message-banner ${resetMessage.includes('נשלח') ? 'success' : 'error'}`}>
                <span>{resetMessage}</span>
              </div>
            )}

            <button className="back-link" onClick={handleShowLoginForm} disabled={isRecoveryLoading}>
              <FaArrowLeft className="back-icon" />
              <span>{t('login.backToLogin')}</span>
            </button>
          </div>
        )}
      </div>

      <LoginErrorModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        errorType={modalErrorType}
        organizationName={organization || resolvedOrg}
        email={email}
      />
    </div>
  );
}

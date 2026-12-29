'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import FacebookLogin from '@/components/OnBoard/FacebookLogin';
import { useLanguage } from '@/contexts/LanguageContext';
import useEnglishTitle from '@/lib/useEnglishTitle';

const API_URL = 'https://gambot.azurewebsites.net';

// The popup the app opens to connect one more WhatsApp number. Hebrew for Israel, English for everyone else: the app adds ?lang= to the link,
// otherwise the site decides as everywhere (saved choice, then the visitor's location). The Hebrew is exactly what this page always said.
const TEXT = {
  he: {
    invalidLink: 'קישור לא תקין. אנא חזור להגדרות ונסה שוב.',
    expiredLink: 'הקישור פג תוקף או לא תקין. אנא חזור להגדרות ונסה שוב.',
    verifyFailed: 'שגיאה באימות הקישור.',
    done: 'החיבור הושלם בהצלחה! ניתן לסגור חלון זה.',
    verifying: 'מאמת הרשאות...',
    denied: 'גישה נדחתה',
    title: 'חיבור מספר WhatsApp נוסף',
    subtitle: 'לחץ על הכפתור למטה כדי להתחבר דרך Facebook',
    coexistTitle: '⚠️ חשוב! מסלול Coexistence',
    coexistBody: 'בחלון של Facebook שייפתח, בחר: ',
    loading: 'טוען...',
  },
  en: {
    invalidLink: 'This link is not valid. Please go back to Settings and try again.',
    expiredLink: 'This link has expired or is not valid. Please go back to Settings and try again.',
    verifyFailed: 'The link could not be verified.',
    done: 'Connected successfully! You can close this window.',
    verifying: 'Verifying permissions…',
    denied: 'Access denied',
    title: 'Connect another WhatsApp number',
    subtitle: 'Click the button below to connect through Facebook',
    coexistTitle: '⚠️ Important! Coexistence route',
    coexistBody: 'In the Facebook window that opens, choose: ',
    loading: 'Loading…',
  },
};

function WaConnectInner() {
  const searchParams = useSearchParams();
  const { currentLanguage } = useLanguage();
  const he = currentLanguage !== 'en';
  const T = he ? TEXT.he : TEXT.en;
  useEnglishTitle(!he, 'Connect another WhatsApp number | Gambot');

  const organization = searchParams.get('organization') || '';
  const email = searchParams.get('email') || '';
  const orgName = searchParams.get('orgName') || organization;
  const isCoexisting = searchParams.get('isCoexisting') === 'true';
  const coexistingPhone = searchParams.get('coexistingPhone') || '';
  const token = searchParams.get('token') || '';

  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(true);
  // 'invalidLink' | 'expiredLink' | 'verifyFailed' | '' - a key, not a sentence: the language can still change while the page loads (the site settles it after the first paint).
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token || !organization) {
      setError('invalidLink');
      setVerifying(false);
      return;
    }
    fetch(`${API_URL}/api/Webhooks/VerifyWaConnectToken?token=${encodeURIComponent(token)}&organization=${encodeURIComponent(organization)}`)
      .then(r => r.json())
      .then(data => {
        if (data?.Valid) {
          setVerified(true);
        } else {
          setError('expiredLink');
        }
      })
      .catch(() => setError('verifyFailed'))
      .finally(() => setVerifying(false));
  }, [token, organization]);

  const handleCodeReceived = async (code) => {
    if (window.opener) {
      window.opener.postMessage(
        { type: 'gambot-wa-connect-code', code },
        'https://app.gambot.co.il'
      );
      document.getElementById('wa-connect-status').textContent = T.done;
      setTimeout(() => window.close(), 2000);
    }
  };

  const container = containerStyle(he);

  if (verifying) {
    return (
      <div style={container}>
        <div style={cardStyle}>
          <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
          <p style={{ color: '#666' }}>{T.verifying}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={container}>
        <div style={cardStyle}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚫</div>
          <h2 style={{ margin: '0 0 8px', color: '#dc2626', fontSize: '20px' }}>{T.denied}</h2>
          <p style={{ color: '#666', fontSize: '14px' }}>{T[error]}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={container}>
      <div style={cardStyle}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📱</div>
        <h2 style={{ margin: '0 0 8px', color: '#1a1a1a', fontSize: '22px' }}>
          {T.title}
        </h2>
        <p style={{ color: '#666', fontSize: '14px', margin: '0 0 24px' }}>
          {T.subtitle}
        </p>

        {isCoexisting && (
          <div style={{
            background: '#d1fae5',
            border: '2px solid #10b981',
            borderRadius: '12px',
            padding: '12px 16px',
            marginBottom: '20px',
            textAlign: 'start',
            fontSize: '13px',
            color: '#065f46',
          }}>
            <strong>{T.coexistTitle}</strong><br />
            {T.coexistBody}<strong>&quot;Use an existing WhatsApp Business Account&quot;</strong>
          </div>
        )}

        {verified && (
          <FacebookLogin
            organization={organization}
            buisnessEmail={email}
            organizationName={orgName}
            isCoexisting={isCoexisting}
            coexistingPhoneNumber={coexistingPhone}
            onCodeReceived={handleCodeReceived}
            flow="wa-connect"
          />
        )}

        <p id="wa-connect-status" style={{ marginTop: '16px', color: '#2e6155', fontWeight: '600', minHeight: '24px' }}></p>
      </div>
    </div>
  );
}

const containerStyle = (he) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #1a73e8 0%, #2e6155 100%)',
  padding: '40px 20px',
  direction: he ? 'rtl' : 'ltr',
  fontFamily: 'system-ui, -apple-system, sans-serif',
});

const cardStyle = {
  background: 'white',
  borderRadius: '20px',
  padding: '40px',
  maxWidth: '440px',
  width: '100%',
  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  textAlign: 'center',
};

function WaConnectLoading() {
  const { currentLanguage } = useLanguage();
  const he = currentLanguage !== 'en';
  return (
    <div style={containerStyle(he)}>
      <div style={{ color: 'white', fontSize: '18px' }}>{(he ? TEXT.he : TEXT.en).loading}</div>
    </div>
  );
}

export default function WaConnectPage() {
  return (
    <Suspense fallback={<WaConnectLoading />}>
      <WaConnectInner />
    </Suspense>
  );
}

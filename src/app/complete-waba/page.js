'use client';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import useEnglishTitle from '@/lib/useEnglishTitle';

// Loading text follows the language LangSync resolved onto <html lang> (Hebrew for Israeli
// visitors, English otherwise). Falls back to English when the document isn't ready yet.
const loadingText = () =>
  (typeof document !== 'undefined' && document.documentElement.lang !== 'en') ? 'טוען...' : 'Loading…';

const WabaOnboardingWrapperNext = dynamic(
  () => import('@/components/OnBoard/WabaOnboardingWrapperNext'),
  { ssr: false, loading: () => <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px' }}>{loadingText()}</div> }
);

export default function CompleteWabaPage() {
  const { currentLanguage } = useLanguage();
  const he = currentLanguage !== 'en';
  useEnglishTitle(!he, 'Connect your WhatsApp | Gambot'); // the page has no title of its own - the site default carries the Hebrew brand name and "Israel"
  return (
    <>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 24px',
        background: '#fff',
        borderBottom: '1px solid #e2e8f0',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        direction: 'ltr'
      }}>
        {/* Top-left logo — always navigates to the marketing site home (gambot.co.il) */}
        <a href="https://gambot.co.il/" aria-label={he ? 'Gambot — חזרה לאתר' : 'Gambot — back to the website'} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', cursor: 'pointer' }}>
          <Image src="/apple-touch-icon.png" alt="Gambot" width={36} height={36} style={{ marginInlineEnd: '10px', borderRadius: '8px' }} />
          <span style={{ fontFamily: '"Varela Round", sans-serif', fontWeight: 700, fontSize: '20px', color: '#1e293b' }}>Gambot</span>
        </a>
      </div>
      <div style={{ paddingTop: '61px' }}>
        <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>{loadingText()}</div>}>
          <WabaOnboardingWrapperNext />
        </Suspense>
      </div>
    </>
  );
}

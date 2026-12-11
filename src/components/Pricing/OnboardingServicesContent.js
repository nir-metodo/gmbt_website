'use client';
import React from 'react';
import Link from 'next/link';
import { FaRocket, FaStar, FaCheck, FaClock, FaWhatsapp, FaRegCircle, FaArrowLeft, FaPlug, FaPhoneAlt } from 'react-icons/fa';
import { FiCheckCircle, FiInfo } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import './OnboardingServices.css';

const packages = [
  {
    id: 'basic',
    name: 'הטמעה בסיסית',
    price: 2400,
    icon: <FiCheckCircle />,
    color: '#2e6155',
    description: 'מיועד לעסקים שרוצים להתחיל בצורה מסודרת, עם ליווי ראשוני',
    features: [
      'יצירת חשבון Gambot',
      'חיבור ואימות WhatsApp Business API מול Meta',
      'הגדרת מספר וואטסאפ',
      'יצירת טמפלטים ראשונים (Templates)',
      'סיוע בטעינת אנשי קשר (טעינה מאקסל)',
      'הדרכה ראשונית על המערכת (שימוש יומיומי)',
    ],
    note: 'לא כולל בניית אוטומציות / בוטים',
    suitable: "מתאים למי שעובד בעיקר בצ'אט ידני או בקמפיינים",
  },
  {
    id: 'professional',
    name: 'הטמעה מקצועית',
    price: 4900,
    icon: <FaStar />,
    color: '#7c3aed',
    description: 'כולל כל מה שבמסלול הבסיסי, ובנוסף',
    features: [
      'כל מה שבהטמעה הבסיסית',
      'בניית תהליך אוטומציה אחד / בוט אחד',
      'לדוגמה: סינון לידים, זימון תורים, שאלות ותשובות, מענה ראשוני ללידים',
      'התאמת התהליך לצרכים העסקיים',
      'בדיקות + מעבר לאוויר',
    ],
    note: 'ללא אינטגרציות עם מערכות חיצוניות',
  },
  {
    id: 'advanced',
    name: 'הטמעה מלאה — Bot + CRM',
    price: 6900,
    from: true,
    icon: <FaRocket />,
    color: '#10b981',
    popular: true,
    description: 'כולל כל מה שבשני המסלולים הקודמים, ובנוסף הקמת CRM מלא',
    features: [
      'כל מה שבהטמעה המקצועית',
      'הגדרת CRM מלא — לידים, פניות, הצעות מחיר, קטלוג',
      'חיבור מקורות לידים — מוגבל ל: Facebook, Instagram, וובהוק ו/או ווידג׳ט באתר (וואטסאפ וחייגן)',
      'התאמת שדות מותאמים ללידים ולאנשי קשר',
      'הגדרת תהליך פניות (Cases) ותגובות מהירות',
      'הגדרת הצעות מחיר וקטלוג מוצרים / שירותים',
      'שילוב בין תהליכים (ליד ← סינון ← פגישה ← פולואפ)',
      'הדרכה ראשונית על כלל המערכת — WhatsApp + CRM',
    ],
    note: 'חיבור למערכת חיצונית וטלפוניה אינם כלולים — ראו "תוספות להטמעה" למטה',
    suitable: 'מתאים לעסקים שרוצים לנהל לקוחות, לידים ומכירות — הכל ממקום אחד',
  },
];

const addons = [
  {
    id: 'external',
    icon: <FaPlug />,
    name: 'חיבור למערכת חיצונית',
    desc: 'חיבור והזרמת נתונים בין Gambot למערכת חיצונית (מעבר למקורות הלידים הכלולים בהטמעה המלאה)',
    price: '2,200',
    from: true,
  },
  {
    id: 'telephony',
    icon: <FaPhoneAlt />,
    name: 'הקמת טלפוניה',
    desc: 'בתוספת להטמעה',
    price: '975',
  },
];

const ENTERPRISE_WA = 'https://wa.me/97233768997?text=%D7%90%D7%A0%D7%99%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%20%D7%91%D7%94%D7%98%D7%9E%D7%A2%D7%94%20Enterprise';

export default function OnboardingServicesContent() {
  return (
    <div className="os-page" dir="rtl">
      {/* Hero */}
      <header className="os-hero">
        <div className="os-hero-inner">
          <span className="os-eyebrow"><MdVerified /> שירותים מקצועיים</span>
          <h1 className="os-title">הטמעה והקמת <span className="os-title-accent">מערכת</span></h1>
          <p className="os-subtitle">תהליך חד־פעמי שמטרתו להביא את העסק למצב של מערכת עובדת מהיום הראשון</p>
        </div>
      </header>

      <main className="os-main">
        {/* Packages */}
        <section aria-labelledby="os-packages-title">
          <h2 id="os-packages-title" className="os-sr-only">מסלולי הטמעה</h2>
          <div className="os-plans">
            {packages.map((pkg) => (
              <article key={pkg.id} className={`os-plan ${pkg.popular ? 'is-recommended' : ''}`} style={{ '--plan-color': pkg.color }}>
                {pkg.popular && <span className="os-plan-badge"><FaStar /> המומלץ ביותר</span>}

                <div className="os-plan-head">
                  <span className="os-plan-icon">{pkg.icon}</span>
                  <div>
                    <h3 className="os-plan-name">{pkg.name}</h3>
                    <p className="os-plan-desc">{pkg.description}</p>
                  </div>
                </div>

                <div className="os-price">
                  {pkg.from && <span className="os-price-from">החל מ-</span>}
                  <span className="os-price-currency">₪</span>
                  <span className="os-price-amount">{pkg.price.toLocaleString('en-US')}</span>
                </div>
                <p className="os-price-meta">תשלום חד־פעמי · לא כולל מע״מ</p>

                <Link href="/ContactUs/" className="os-cta">צור קשר</Link>

                <ul className="os-features">
                  {pkg.features.map((f, i) => (
                    <li key={i}><FaCheck className="os-check" /><span>{f}</span></li>
                  ))}
                </ul>

                {pkg.note && (
                  <p className="os-plan-note"><FaRegCircle /> {pkg.note}</p>
                )}
                {pkg.suitable && (
                  <p className="os-plan-suitable"><FiInfo /> {pkg.suitable}</p>
                )}
              </article>
            ))}
          </div>

          <a className="os-banner" href={ENTERPRISE_WA} target="_blank" rel="noopener noreferrer">
            <span className="os-banner-text">
              <strong>Enterprise</strong>
              <span>צרכים מורכבים? אינטגרציות? מספר סניפים? נבנה תהליך הטמעה מותאם אישית</span>
            </span>
            <span className="os-banner-btn"><FaWhatsapp /> צרו איתנו קשר</span>
          </a>
        </section>

        {/* Add-ons */}
        <section className="os-section" aria-labelledby="os-addons-title">
          <div className="os-section-head">
            <span className="os-section-icon"><FaPlug /></span>
            <h2 id="os-addons-title">תוספות להטמעה</h2>
            <p>חיבורים ושירותים שאינם כלולים במסלולי ההטמעה</p>
          </div>

          <ul className="os-tiers os-addons">
            {addons.map((a) => (
              <li key={a.id} className="os-tier">
                <span className="os-addon-text">
                  <span className="os-tier-contacts">{a.icon} {a.name}</span>
                  <small className="os-addon-desc">{a.desc}</small>
                </span>
                <span className="os-tier-price">{a.from && <small className="os-addon-from">החל מ-</small>}<small>₪</small>{a.price}<small className="os-addon-vat">+ מע״מ</small></span>
              </li>
            ))}
          </ul>
        </section>

        {/* Additional services */}
        <section className="os-section" aria-labelledby="os-extra-title">
          <div className="os-hourly">
            <span className="os-section-icon"><FaClock /></span>
            <div className="os-hourly-text">
              <h2 id="os-extra-title">שירותים נוספים</h2>
              <p>כל שירות נוסף בתעריף שעתי</p>
            </div>
            <div className="os-hourly-rate">
              <span className="os-hourly-currency">₪</span>
              <span className="os-hourly-amount">700</span>
              <span className="os-hourly-period">/ לשעה</span>
            </div>
          </div>
          <p className="os-footnote">כל המחירים בעמוד אינם כוללים מע״מ</p>
        </section>

        {/* Final CTA */}
        <section className="os-final">
          <div>
            <h2>מוכנים להתחיל?</h2>
            <p>הצוות שלנו ילווה אותך בתהליך ויבטיח הקמה חלקה</p>
          </div>
          <div className="os-final-actions">
            <Link href="/ContactUs/" className="os-btn os-btn-green">צור קשר</Link>
            <Link href="/PriceList/" className="os-btn os-btn-ghost-light"><FaArrowLeft /> חזרה למחירון</Link>
          </div>
        </section>
      </main>
    </div>
  );
}

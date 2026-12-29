'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import styles from '@/components/EnglishSite/EnglishSite.module.css';
import { sendLeadWebhook } from '@/utils/sendLeadWebhook';
import { trackFunnel } from '@/lib/track';
import { CONTACT_EMAIL } from '@/lib/enSite/site';

/**
 * Contact form of the translated pages (/es, /pt, /ar). Same lead pipeline and the same rules as the English form
 * (src/components/EnglishContact/ContactForm.js): international phone number with country code, e-mail required, honeypot,
 * optional marketing consent. Leads are tagged `contact-<lang>` so they can be told apart from the English and Hebrew ones.
 */
const INTL_PHONE = /^\+[\d\s().-]{6,20}$/;

function validate(form, t) {
  const errors = {};
  if (!form.name.trim()) errors.name = t.errName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = t.errEmail;
  const phone = form.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!INTL_PHONE.test(phone) || digits.length < 8 || digits.length > 15) errors.phone = t.errPhone;
  if (form.message.trim().length < 5) errors.message = t.errMessage;
  return errors;
}

export default function ContactFormIntl({ lang, copy: t }) {
  const uid = useId();
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '', website: '' });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form, t);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    // Honeypot: a bot fills the hidden field. Pretend success, send nothing.
    if (!form.website) {
      await sendLeadWebhook({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        businessName: form.company.trim(),
        message: form.message.trim(),
        source: `contact-${lang}`,
        marketingConsent: consent,
        consentText: consent ? t.consentText : '',
        consentTimestamp: consent ? new Date().toISOString() : '',
      });
      trackFunnel('contact_submitted', { page_group: 'intl', page_id: `${lang}-contact`, source: 'contact_form' });
    }
    setStatus('done');
  };

  if (status === 'done') {
    return (
      <div className={styles.callout} role="status">
        <strong>{t.thanksTitle}</strong>
        <p>
          {t.thanksText.replace('{email}', form.email.trim() || t.thanksFallbackEmail)}{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>.
        </p>
      </div>
    );
  }

  const field = (key, label, props = {}) => (
    <div className={styles.field}>
      <label htmlFor={`${uid}-${key}`}>{label}{props.required ? ` ${t.required}` : ''}</label>
      {props.rows ? (
        <textarea
          id={`${uid}-${key}`}
          name={key}
          rows={props.rows}
          value={form[key]}
          onChange={set(key)}
          required={props.required}
          aria-invalid={errors[key] ? 'true' : undefined}
          aria-describedby={errors[key] ? `${uid}-${key}-err` : undefined}
        />
      ) : (
        <input
          id={`${uid}-${key}`}
          name={key}
          type={props.type || 'text'}
          autoComplete={props.autoComplete}
          inputMode={props.inputMode}
          placeholder={props.placeholder}
          dir={props.ltr ? 'ltr' : undefined}
          value={form[key]}
          onChange={set(key)}
          required={props.required}
          aria-invalid={errors[key] ? 'true' : undefined}
          aria-describedby={errors[key] ? `${uid}-${key}-err` : undefined}
        />
      )}
      {errors[key] && <span id={`${uid}-${key}-err`} className={`${styles.formStatus} ${styles.err}`}>{errors[key]}</span>}
    </div>
  );

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label={t.aria}>
      {field('name', t.name, { required: true, autoComplete: 'name' })}
      {field('email', t.email, { required: true, type: 'email', autoComplete: 'email', ltr: true })}
      {field('phone', t.phone, { required: true, type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: t.phonePh, ltr: true })}
      {field('company', t.company, { autoComplete: 'organization' })}
      {field('message', t.message, { required: true, rows: 5 })}

      <div className={styles.hp} aria-hidden="true">
        <label htmlFor={`${uid}-website`}>{t.honeypot}</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>

      <label className={styles.consentRow}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>{t.consent}</span>
      </label>

      <button type="submit" className={`${styles.btnPrimary} ${styles.btnSubmit}`} disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? t.sending : t.send}
      </button>

      <p className={styles.tableNote}>
        {t.privacyNote}{' '}
        <Link href="/privacy/en/">{t.privacy}</Link>
      </p>
    </form>
  );
}

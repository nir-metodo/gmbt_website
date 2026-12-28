'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import styles from '@/components/EnglishSite/EnglishSite.module.css';
import { sendLeadWebhook } from '@/utils/sendLeadWebhook';
import { trackFunnel } from '@/lib/track';
import { CONTACT_EMAIL } from '@/lib/enSite/site';

/**
 * Contact form of the English site. Same lead pipeline as the Hebrew forms (sendLeadWebhook -> Gambot CRM), tagged
 * `contact-en` so international enquiries can be told apart. Differences from the Hebrew form, on purpose:
 *   - the phone number must carry its country code ("+44 ..."): the pipeline normalises numbers that start with 0 as Israeli;
 *   - no thank-you e-mail (that template is not part of this project) and no Google Ads conversion (it is the Israeli campaign's);
 *   - an e-mail address is required, because replies go out by e-mail.
 */
const CONSENT_TEXT = 'I agree to receive marketing messages from Gambot (WhatsApp / SMS / email). I can unsubscribe at any time.';
const INTL_PHONE = /^\+[\d\s().-]{6,20}$/;

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  const phone = form.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!INTL_PHONE.test(phone) || digits.length < 8 || digits.length > 15) {
    errors.phone = 'Please enter your number with the country code, for example +44 7700 900123.';
  }
  if (form.message.trim().length < 5) errors.message = 'Please tell us how we can help.';
  return errors;
}

export default function ContactForm() {
  const uid = useId();
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '', website: '' });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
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
        source: 'contact-en',
        marketingConsent: consent,
        consentText: consent ? CONSENT_TEXT : '',
        consentTimestamp: consent ? new Date().toISOString() : '',
      });
      trackFunnel('contact_submitted', { page_group: 'en', page_id: 'contact', source: 'contact_form' });
    }
    setStatus('done');
  };

  if (status === 'done') {
    return (
      <div className={styles.callout} role="status">
        <strong>Thank you, we received your message.</strong>
        <p>
          We will reply to {form.email.trim() || 'your email address'}. If you do not hear from us, write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    );
  }

  const field = (key, label, props = {}) => (
    <div className={styles.field}>
      <label htmlFor={`${uid}-${key}`}>{label}{props.required ? ' *' : ''}</label>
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
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Contact form">
      {field('name', 'Full name', { required: true, autoComplete: 'name' })}
      {field('email', 'Work email', { required: true, type: 'email', autoComplete: 'email', ltr: true })}
      {field('phone', 'Phone number with country code', { required: true, type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+44 7700 900123', ltr: true })}
      {field('company', 'Company', { autoComplete: 'organization' })}
      {field('message', 'How can we help?', { required: true, rows: 5 })}

      <div className={styles.hp} aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>

      <label className={styles.consentRow}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>I agree to also receive updates and marketing messages from Gambot (WhatsApp / SMS / email). Optional: you can unsubscribe at any time.</span>
      </label>

      <button type="submit" className={`${styles.btnPrimary} ${styles.btnSubmit}`} disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>

      <p className={styles.tableNote}>
        Your details are used only to respond to your request.{' '}
        <Link href="/privacy/en/">Privacy Policy</Link>
      </p>
    </form>
  );
}

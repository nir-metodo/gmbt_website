'use client';
import Link from 'next/link';
import styles from './EnglishSite.module.css';
import { trackFunnel } from '@/lib/track';
import { signupHref, pageGroupFromPath, pageIdFromPath } from '@/lib/enSite/site';

/**
 * Call-to-action links of the English site. Every click fires one allow-listed `cta_click` funnel event
 * (no PII, no URL) before navigating. The sign-up link always goes through signupHref(): the same wizard,
 * opened in English, tagged with `cta=<placement>_<page>`.
 */
function fire(ctaId, placement, destination, path) {
  trackFunnel('cta_click', {
    cta_id: ctaId,
    placement,
    destination_group: destination,
    page_group: pageGroupFromPath(path),
    page_id: pageIdFromPath(path),
  });
}

/** Primary / secondary button that opens the sign-up wizard. */
export function SignupCta({ placement, path, variant = 'primary', children = 'Start free trial', plan }) {
  const href = signupHref(placement, path);
  return (
    <Link
      href={href}
      className={variant === 'primary' ? styles.btnPrimary : styles.btnSecondary}
      onClick={() => fire(`${placement}_signup${plan ? `_${plan}` : ''}`, placement, 'signup', path)}
    >
      {children}
    </Link>
  );
}

/** Button to another page (pricing, MCP docs, contact ...). `destination` is a short group name, e.g. "pricing". */
export function LinkCta({ href, placement, path, destination, variant = 'secondary', children }) {
  return (
    <Link
      href={href}
      className={variant === 'primary' ? styles.btnPrimary : styles.btnSecondary}
      onClick={() => fire(`${placement}_${destination}`, placement, destination, path)}
    >
      {children}
    </Link>
  );
}

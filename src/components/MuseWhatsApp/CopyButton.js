'use client';

import { useEffect, useRef, useState } from 'react';

/** Copy that also works on http / older browsers / in-app webviews where the async Clipboard API is missing. */
function legacyCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function copyText(text) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path (permissions policy, insecure context…) */
  }
  return legacyCopy(text);
}

const COPY_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
  </svg>
);
const CHECK_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * Small "copy" button. The visible label is the first word of the accessible name (WCAG 2.5.3), and a polite live region
 * announces "copied" to screen readers. `onCopied` fires only after a successful copy (used for the `prompt_copy` event).
 */
export default function CopyButton({ text, label, copiedLabel, ariaLabel, className, copiedClassName, onCopied }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = async () => {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    if (onCopied) onCopied();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <button
        type="button"
        className={copied && copiedClassName ? `${className} ${copiedClassName}` : className}
        onClick={handleClick}
        aria-label={ariaLabel}
      >
        {copied ? CHECK_ICON : COPY_ICON}
        <span>{copied ? copiedLabel : label}</span>
      </button>
      <span className="gb-sr-only" role="status" aria-live="polite">{copied ? copiedLabel : ''}</span>
    </>
  );
}

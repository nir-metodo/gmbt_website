'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import styles from './FooterEn.module.css';
import { buildFooterEn } from '../Navbar/navEn.data.js';
import { isEnPageLive } from '@/lib/enSite/registry';
import { signupHref, pageGroupFromPath, pageIdFromPath } from '@/lib/enSite/site';
import { trackFunnel } from '@/lib/track';

// English-only footer for the English marketing site (/en/**), the English alias pages and the /<section>/en/ documents.
// No Israeli phone number or WhatsApp number, no newsletter form (its consent flow is the Israeli one), only English pages.
// The Hebrew footer (Footer.js) is untouched and keeps serving every Hebrew page.
export default function FooterEn() {
  const pathname = usePathname() || '/';
  const columns = buildFooterEn(isEnPageLive);

  const onSignup = () => trackFunnel('cta_click', {
    cta_id: 'footer_signup',
    placement: 'footer',
    destination_group: 'signup',
    page_group: pageGroupFromPath(pathname),
    page_id: pageIdFromPath(pathname),
  });

  return (
    <footer className={styles.footer} dir="ltr" lang="en">
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <Image src="/apple-touch-icon.png" alt="Gambot" width={40} height={40} />
            <span className={styles.brandName}>Gambot</span>
          </div>
          <p className={styles.brandDesc}>
            The WhatsApp Business platform for teams and AI agents, built on the official WhatsApp Business API.
          </p>
          <div className={styles.metaBadge}>
            <FaWhatsapp aria-hidden="true" /> <span>Official Meta Partner</span>
          </div>
          <div>
            <Link href={signupHref('footer', pathname)} className={styles.cta} onClick={onSignup}>Start free trial</Link>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className={styles.col}>
            <h3>{col.title}</h3>
            <ul>
              {col.items.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              {col.title === 'Legal' && (
                <li>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => window.dispatchEvent(new Event('gambot:open-cookie-settings'))}
                  >
                    Cookie settings
                  </button>
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={styles.social}>
          <a href="https://www.linkedin.com/company/gambot-platform" target="_blank" rel="noopener noreferrer" aria-label="Gambot on LinkedIn">
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </div>
        <p className={styles.copy}>&copy; Gambot. All rights reserved.</p>
      </div>
    </footer>
  );
}

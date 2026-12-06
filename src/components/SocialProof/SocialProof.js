import { CUSTOMERS, REVIEWS } from '@/lib/customers';
import styles from './SocialProof.module.css';

/**
 * Customer logos + review cards, driven by src/lib/customers.js.
 * Renders NOTHING while both lists are empty, so it is safe to leave mounted on the home page.
 * Hebrew-first site: copy is Hebrew, `isHe` only switches the headings to English for the English UI.
 */
export default function SocialProof({ isHe = true, showHeading = true }) {
  if (CUSTOMERS.length === 0 && REVIEWS.length === 0) return null;
  const dir = isHe ? 'rtl' : 'ltr';

  return (
    <section className={styles.section} dir={dir}>
      <div className={styles.container}>
        {CUSTOMERS.length > 0 && (
          <>
            {showHeading && <h2 className={styles.title}>{isHe ? 'עסקים שעובדים עם גמבוט' : 'Businesses that use Gambot'}</h2>}
            <ul className={styles.logos}>
              {CUSTOMERS.map((c) => (
                <li key={c.name} className={styles.logoItem}>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer nofollow" aria-label={c.name}>
                      <img src={c.logo} alt={c.name} loading="lazy" />
                    </a>
                  ) : (
                    <img src={c.logo} alt={c.name} loading="lazy" />
                  )}
                </li>
              ))}
            </ul>
          </>
        )}

        {REVIEWS.length > 0 && (
          <>
            {showHeading && <h2 className={styles.title}>{isHe ? 'מה הלקוחות אומרים' : 'What customers say'}</h2>}
            <div className={styles.reviews}>
              {REVIEWS.map((r, i) => (
                <figure key={i} className={styles.card}>
                  <blockquote className={styles.quote}>“{r.text}”</blockquote>
                  <figcaption className={styles.caption}>
                    <strong>{r.author}</strong>
                    {(r.role || r.company) && <span> · {[r.role, r.company].filter(Boolean).join(', ')}</span>}
                    <div className={styles.source}>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noopener noreferrer nofollow">{isHe ? `ביקורת ב-${r.source}` : `Review on ${r.source}`}</a>
                      ) : (
                        <span>{isHe ? `ביקורת ב-${r.source}` : `Review on ${r.source}`}</span>
                      )}
                      {r.date && <span> · {new Date(r.date).toLocaleDateString(isHe ? 'he-IL' : 'en-US')}</span>}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

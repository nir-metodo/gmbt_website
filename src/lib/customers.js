/**
 * Real customers and reviews shown on the site (home page section + /customers).
 * Both lists are EMPTY on purpose: the sections render nothing until real entries are added here.
 * Never add invented names or quotes - only customers that approved being listed, and reviews that exist
 * on a public source (Google Business Profile, Facebook, Trustpilot, ...).
 *
 * Do not add AggregateRating / Review structured data for these: Google does not show review rich results
 * for an organization's reviews of itself (self-serving reviews), so it only adds risk.
 *
 * CUSTOMERS entry:  { name: 'שם העסק', logo: '/customers/acme.png', url: 'https://acme.co.il' }   // url optional
 *   - put the logo file in public/customers/
 *
 * REVIEWS entry:    {
 *   author: 'שם הממליץ', role: 'בעלים', company: 'שם העסק',   // role / company optional
 *   text: 'הטקסט המלא של הביקורת, כפי שפורסם.',
 *   source: 'Google', url: 'https://g.page/...',                // source required, url (link to the original) strongly recommended
 *   date: '2026-11-20',                                         // optional, ISO date
 * }
 */
export const CUSTOMERS = [];

export const REVIEWS = [];

export const hasSocialProof = () => CUSTOMERS.length > 0 || REVIEWS.length > 0;

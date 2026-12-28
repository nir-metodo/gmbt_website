// The plans have ONE name each, everywhere (site, app, invoices, e-mails, the database): Growth / Pro / Business.
// Older links, saved sessions and clients still carry the names the plans used to have (Basic / Premium / Enterprise, Starter, and the Hebrew בסיס / פרימיום / ארגונים);
// this maps any of them to the plan's one name so the page shows and prices the same plan. A text that is not a plan name comes back as it was.
// Same rule as the app's tierConfig.getCanonicalPlanName and the backend's PlanNames.Canonical.
export const PLAN_NAMES = ['Growth', 'Pro', 'Business'];

const HEBREW_NAMES = {
  'בסיס': 'Growth', 'בסיסי': 'Growth', 'בסיסית': 'Growth',
  'פרו': 'Pro', 'פרימיום': 'Pro', 'אמצעי': 'Pro',
  'עסקים': 'Business', 'עסקי': 'Business', 'ארגונים': 'Business', 'ארגוני': 'Business',
};

export const getCanonicalPlanName = (planName) => {
  const raw = String(planName ?? '').trim();
  if (!raw) return '';
  if (HEBREW_NAMES[raw]) return HEBREW_NAMES[raw];
  const name = raw.toLowerCase();
  if (name.includes('trial')) return raw;
  if (name.includes('business') || name.includes('enterprise')) return 'Business';
  if (name.includes('pro') || name.includes('premium')) return 'Pro';
  if (name.includes('growth') || name.includes('basic') || name.includes('starter')) return 'Growth';
  return raw;
};

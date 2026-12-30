/**
 * The texts built into LandingPageContent (the solution pages) that the translated versions (/es, /pt, /ar of /whatsapp-shared-inbox/ ...) need.
 * One list, two readers: scripts/translate-solution-pages.mjs (translates them into src/lib/intlSite/pages/<lang>.json) and the page routes
 * (server side, they pass the translated map to the client component as `intl.ui`). Placeholders: {name} = the page title.
 */
export const SOLUTION_UI_STRINGS = [
  '🚀 Start Free Trial — 1 Month',
  '📞 Book a Personal Demo',
  '🧩 Try the Drag-and-Drop Bot Builder',
  'A live mini demo — drag blocks onto the canvas and connect a flow, exactly like in Gambot.',
  '🌟 What You Get with {name}?',
  '⚡ How Does It Work?',
  'Simple start — immediate results',
  '🎬 Video Tutorials — Do It Yourself',
  'Open an account and get going — step by step.',
  '🏢 Who Uses {name}?',
  '💡 Want to See How It Works for You?',
  'Free demo within 24 hours — no commitment',
  '📞 Get a Demo Now',
  '❓ Frequently Asked Questions',
  '🔗 Related Solutions',
  '🚀 Create a Free Account',
  '🚀 Ready to Get Started?',
  'Free 1-month trial, no credit card required — set up in 5 minutes.',
  '📩 Contact us',
  'Hi, I am interested in a Gambot demo 🚀',
];

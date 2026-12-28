/**
 * Verified facts for /en/whatsapp-coexistence/.
 *
 * "Coexistence" is Meta's feature "Onboard WhatsApp Business app users": a business connects the number it already uses in
 * the WhatsApp Business app to the WhatsApp Business Platform and keeps using the app. Every value below comes from Meta's own
 * pages (COEXISTENCE_SOURCES), read on COEXISTENCE_VERIFIED_AT, or from Gambot's own sign-up flow. What those pages do not say
 * is not on the page: no promise for a single country beyond Meta's changelog, no fee amounts, no timings that Meta does not publish.
 *
 * Before changing a value, read the source again and move COEXISTENCE_VERIFIED_AT with it.
 * Pure data (no imports) so scripts/regression can load it directly.
 */
export const COEXISTENCE_VERIFIED_AT = '2026-12-28';
export const COEXISTENCE_VERIFIED_LABEL = '28 December 2026';

export const COEXISTENCE_SOURCES = [
  {
    label: 'Meta: Onboard WhatsApp Business app users',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users',
  },
  {
    label: 'Meta: WhatsApp Business Platform changelog',
    url: 'https://developers.facebook.com/docs/whatsapp/business-platform/changelog/',
  },
  {
    label: 'Meta: New API Solutions for WhatsApp Business Users (19 March 2025)',
    url: 'https://developers.facebook.com/blog/post/2025/03/19/introducing-api-solutions-for-whatsapp-business-users-launched/',
  },
  {
    label: 'Meta: Pricing on the WhatsApp Business Platform',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
  },
  {
    label: 'Meta: Embedded Signup flow errors (WhatsApp Business app user onboarding)',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors',
  },
];

export const META_PRICING_URL = COEXISTENCE_SOURCES[3].url;

/** Numbers Meta publishes (onboarding guide, feature comparison and account_update webhook reference). */
export const COEXISTENCE_FACTS = {
  minAppVersion: '2.24.17', // "The business customer must use WhatsApp Business app version 2.24.17 or higher."
  messagesPerSecond: 20, // "a fixed throughput of 20 mps"
  chatHistoryMonths: 6, // "All chat messages in the most recent 6 months can be synchronized."
  mediaHistoryDays: 14, // history webhooks carry media only "for media messages sent within 14 days of onboarding"
  linkedDevices: 4, // "link up to four WhatsApp companion clients"
  inactivityDays: 14, // account_update reason PRIMARY_INACTIVITY: "primary device inactive for approximately 14 days"
  historyLoadHours: 24, // Gambot sign-up flow: "Data loading takes up to 24 hours"; Meta: the partner has 24 hours to sync
};

/** Meta's feature comparison: [feature, in the WhatsApp Business app after connecting, through the API]. */
export const COEXISTENCE_FEATURE_ROWS = [
  ['One-to-one chats', 'Work as before. Editing and revoking messages is now supported.', `Supported. Chats from the last ${COEXISTENCE_FACTS.chatHistoryMonths} months can be synced, and messages are mirrored both ways.`],
  ['Contacts', 'No change.', 'Supported. Contacts with a WhatsApp number can be synced.'],
  ['Group chats', 'No change.', 'Not supported. Groups are not synced.'],
  ['Disappearing messages', 'Turned off for one-to-one chats.', 'Not supported.'],
  ['View-once messages', 'Disabled for one-to-one chats.', 'Not supported.'],
  ['Live location', 'Disabled for one-to-one chats.', 'Not supported.'],
  ['Broadcast lists', 'Disabled. You cannot create new lists, and existing lists become read-only.', 'Not supported.'],
  ['Voice and video calls', 'No change.', 'Not supported.'],
  ['Catalog, orders and status', 'No change.', 'Not supported.'],
  ['Greeting, away message, quick replies and labels', 'No change.', 'Not supported.'],
  ['Business profile', 'No change.', 'Not supported.'],
  ['Channels', 'No change.', 'Not supported.'],
];

/**
 * The refusals Meta documents for WhatsApp Business app numbers, with the fix Meta suggests: [codes, what it means, what Meta suggests].
 * Source: Meta's "Embedded Signup Flow Errors", section "WhatsApp Business app user onboarding" (partner-side codes are left out).
 */
export const COEXISTENCE_ERRORS = [
  ['3441042', 'Meta says the feature is unavailable for phone numbers from the region of that number.', 'Meta suggests entering a number from a different region.'],
  ['3441045', 'The number is not eligible to connect to the WhatsApp Business Platform.', 'More activity in the WhatsApp Business app is needed to help Meta determine eligibility.'],
  ['3441077', 'The number is not eligible yet.', 'Keep using it in the WhatsApp Business app and try again later.'],
  ['3441060', 'Meta Business Agent is connected to the number in the WhatsApp Business app.', 'In the app, open Meta Business Agent, go to Response settings and tap Disconnect AI.'],
  ['3441061, 3441106', 'The number is linked to Automatic Events.', 'In the app, go to Business Tools > Lists, turn off Auto lists, then try again.'],
  ['3441104', 'The number is used for business broadcasts in the WhatsApp Business app.', 'Meta suggests entering a different number.'],
  ['3441049, 3441079, 3441095', 'The number is already connected to another product or business platform.', 'In the app, open Settings > Account > Business Platform (or Business apps and services), tap the connected app and choose Disconnect, then try again. For 3441049 Meta asks you to wait 15 minutes first.'],
  ['3441091', 'The number\u2019s WhatsApp Business account is billed through another partner.', 'Meta suggests a different number, or its guide for switching partners and removing the previous line of credit.'],
  ['3441130', 'Meta could not find a WhatsApp Business app account for the number.', 'Check that the number is on the WhatsApp Business app, then try again.'],
];

/** Where Meta enabled Coexistence, in Meta's own words (changelog + launch announcement). */
export const COEXISTENCE_ROLLOUT = [
  ['11 February 2025', 'Meta lets solution providers onboard WhatsApp Business app users through Embedded Signup. This is the launch of Coexistence.'],
  ['19 March 2025', 'Launch announcement: a global rollout that leaves out India, the UK, the EEA, Turkey, Japan, Nigeria, Australia, the Philippines, South Korea, South Africa and Russia.'],
  ['5 May 2025', 'India is added: numbers with an India country dialing code.'],
  ['23 October 2025', 'Australia, Japan, the Philippines, Russia, South Korea, Turkey, the European Economic Area (EEA), the European Union (EU) and the United Kingdom are added.'],
  ['15 April 2026', 'Nigeria and South Africa are added.'],
];

/** The regions of the launch exclusion list, each matched by a later changelog entry (checked by scripts/regression/check-claims.js). */
export const COEXISTENCE_LAUNCH_EXCLUSIONS = [
  'India', 'UK', 'EEA', 'Turkey', 'Japan', 'Nigeria', 'Australia', 'Philippines', 'South Korea', 'South Africa', 'Russia',
];

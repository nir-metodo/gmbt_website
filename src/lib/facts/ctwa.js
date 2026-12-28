/**
 * Verified facts for /en/click-to-whatsapp-ads/.
 *
 * "Click-to-WhatsApp" (CTWA) ads are Meta ads whose button opens a WhatsApp chat with the business. Every Meta rule below comes
 * from Meta's own pages (CTWA_SOURCES), read on CTWA_VERIFIED_AT: the fields of the referral object that Meta adds to the first
 * message of such a conversation, and the free entry point window in Meta's pricing.
 *
 * What the page says Gambot does was checked in the product source on the same date: the referral fields saved on the contact and
 * on the first message (ad ID, type, link, headline, ad text, platform, click ID; the media type and thumbnail on the message), the
 * ready-made automation that opens a lead with those fields, the "Campaign filter" of the incoming-message trigger in automations
 * (platform: any / Facebook / Instagram; match: any campaign / list of ad IDs / one ID), the ad variables that automations can use
 * in a reply, and the CTWA lead counts in the daily, weekly and monthly reports (the monthly one ranks the top ads).
 *
 * Deliberately NOT on the page (see CTWA_UNVERIFIED): everything about sending conversions back to Meta or Google.
 *
 * Before changing a value, read the source again and move CTWA_VERIFIED_AT with it.
 * Pure data (no imports) so scripts/regression can load it directly.
 */
export const CTWA_VERIFIED_AT = '2026-12-28';
export const CTWA_VERIFIED_LABEL = '28 December 2026';

export const CTWA_SOURCES = [
  {
    label: 'Meta: Click to WhatsApp ads, the messages webhook with the referral object',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/ctwa/welcome-message-sequences',
  },
  {
    label: 'Meta: Pricing on the WhatsApp Business Platform (free entry point window)',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
  },
];

export const META_CTWA_PRICING_URL = CTWA_SOURCES[1].url;

/** Numbers Meta publishes. The quoted text is the sentence each value comes from. */
export const CTWA_FACTS = {
  fepDaysMax: 7, // "The FEP window may remain open for up to 7 days."
};

/**
 * The referral object Meta adds to the first message of a conversation that starts from an ad: [Meta field, what it tells you].
 * Meta's example payload lists: source_url, source_id, source_type ("ad or post"), headline, body, media_type, image_url,
 * video_url, thumbnail_url, ctwa_clid, ref.
 */
export const CTWA_REFERRAL_ROWS = [
  ['source_id', 'The ID of the ad the customer clicked.'],
  ['source_type', 'Whether the customer came from an ad or from a post.'],
  ['source_url', 'The link to the ad or post on Facebook or Instagram.'],
  ['headline', 'The title of the ad.'],
  ['body', 'The text of the ad.'],
  ['media_type, image_url, video_url, thumbnail_url', 'Whether the ad shows an image or a video, and where the media is.'],
  ['ctwa_clid', 'Meta\u2019s click ID for this ad click.'],
];

/** Claims the product supports but that the page does not make, with the reason. Never rendered. */
export const CTWA_UNVERIFIED = [
  {
    claim: 'Sending purchases or other conversions back to Meta or Google, and optimizing ads on them',
    why: 'The payload uses action_source "crm" and a Pixel endpoint, while Meta\u2019s Click-to-WhatsApp guidance documents "business_messaging" with a WhatsApp dataset. Attribution to Click-to-WhatsApp ads is not proven until it is tested in Events Manager.',
  },
  { claim: 'Which Gambot plans include the campaign filter and the CTWA report sections', why: 'Not confirmed per plan.' },
  { claim: 'A time to first reply, or a lift in conversion', why: 'No measured figure exists.' },
  { claim: 'Behaviour when a customer\u2019s phone number is hidden (BSUID, usernames)', why: 'Meta can omit wa_id and from for users who adopted a username; how every Gambot flow behaves then is not verified.' },
];

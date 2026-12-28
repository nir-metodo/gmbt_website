/**
 * Verified facts for /en/whatsapp-message-templates/.
 *
 * Every rule below comes from Meta's own template documentation (TEMPLATES_SOURCES), read on TEMPLATES_VERIFIED_AT: template
 * fundamentals, components, categorization, review, quality rating and pausing. What Meta's pages do not say is not on the page:
 * no per-message prices, no total-template caps, no promise that a template will be approved.
 *
 * What the page says Gambot does was checked in the product source on the same date (the template builder, the ready-made
 * library with 55 templates in six languages and nine topics, the AI draft generator, the category estimate that states
 * "Meta decides", the status and rejection reason shown from Meta, the variable suggestion inside automations, and the
 * REST API endpoints for templates in the public API reference).
 *
 * Before changing a value, read the source again and move TEMPLATES_VERIFIED_AT with it.
 * Pure data (no imports) so scripts/regression can load it directly.
 */
export const TEMPLATES_VERIFIED_AT = '2026-12-28';
export const TEMPLATES_VERIFIED_LABEL = '28 December 2026';

export const TEMPLATES_SOURCES = [
  {
    label: 'Meta: Template fundamentals',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview',
  },
  {
    label: 'Meta: Template components',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components',
  },
  {
    label: 'Meta: Template categorization',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization',
  },
  {
    label: 'Meta: Template review',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review',
  },
  {
    label: 'Meta: Template quality rating',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-quality',
  },
  {
    label: 'Meta: Template pausing',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pausing',
  },
  {
    label: 'Meta: Pricing on the WhatsApp Business Platform',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
  },
];

export const META_TEMPLATE_PRICING_URL = TEMPLATES_SOURCES[6].url;

/** Numbers Meta publishes. The quoted text is the sentence each value comes from. */
export const TEMPLATE_FACTS = {
  reviewHours: 24, // "It can take up to 24 hours for an approval decision to be made."
  appealHours: 24, // "The appeal will be reviewed and a decision made within 24 hours."
  createdPerHour: 100, // "You can create a maximum of 100 templates in a Messaging account per hour."
  nameMaxChars: 512, // "Template names are limited to a maximum of 512 characters, consisting of lowercase alphanumeric characters and underscores."
  headerTextMaxChars: 60, // "Maximum 60 characters." (text header, supports 1 parameter)
  bodyMaxChars: 1024, // "Maximum of 1024 characters."
  footerMaxChars: 60, // "60 characters maximum."
  buttonsMax: 10, // "Templates can have a combination of up to 10 button components in total"
  urlButtonsMax: 2, // "Templates are limited to two URL buttons."
  phoneButtonsMax: 1, // "Templates are limited to one phone number button."
  copyCodeButtonsMax: 1, // "Templates are limited to one copy code button."
  quickReplyButtonsMax: 10, // "Templates are limited to 10 quick reply buttons."
  buttonLabelMaxChars: 40, // "Button label text. 40 characters maximum."
  categoryReviewDays: 60, // "you can request a review up to 60 days from the date the category was updated"
  authParamMaxChars: 15, // "Parameters are also restricted to 15 characters." (authentication templates)
  firstPauseHours: 3, // "1st Instance: Paused for 3 hours"
  secondPauseHours: 6, // "2nd Instance: Paused for 6 hours" (3rd instance: disabled)
};

const F = TEMPLATE_FACTS;

/** Meta's three categories: [category, use it for, Meta's rule, an example in our own words]. */
export const TEMPLATE_CATEGORY_ROWS = [
  [
    'Marketing',
    'Promotions, offers, announcements, retargeting and messages that build the relationship.',
    'The most flexible category. Meta also treats a template as marketing when it mixes utility and marketing content, or when its content is unclear, for example a body that is only "{{1}}". Retargeting is marketing even when the customer asked for it.',
    'As a thank you for your last order, enjoy {{discount}} off your next one.',
  ],
  [
    'Utility',
    'Follow-ups to something the customer did or asked for: order and account updates, and feedback requests about a specific order.',
    'Must be non-promotional, and also specific to or requested by the customer, or essential to them. It must not promote, recommend, upsell or cross-sell. A generic survey is not utility.',
    'Your order {{order_number}} is confirmed. We will let you know when it ships.',
  ],
  [
    'Authentication',
    'One-time passcodes that verify a customer\u2019s identity.',
    `The most restrictive category. It needs Meta\u2019s authentication template format with a one-time-password button (copy code or one-tap). No URLs, media or emojis, and parameters up to ${F.authParamMaxChars} characters. Only authentication templates can send a one-time passcode.`,
    '{{code}} is your verification code.',
  ],
];

/** What happens to a template, step by step: [step, what happens]. */
export const TEMPLATE_APPROVAL_STEPS = [
  [
    'Write the template',
    'Choose the category and language, write the body with variables, and add a header, footer and buttons if you need them. Every variable needs a sample value.',
  ],
  [
    'Submit it to Meta',
    `Meta checks the template with automated systems and manual review. It can take up to ${F.reviewHours} hours to reach a decision.`,
  ],
  [
    'Read the decision',
    'Meta shows the result in WhatsApp Manager, emails the admins of the Meta Business account and sends a webhook. An approved template shows as Active, with the quality rating "pending", and can be sent straight away.',
  ],
  [
    'If it is rejected, fix it or appeal',
    `Edit the template and submit it again, or file an appeal with a sample. Meta decides an appeal within ${F.appealHours} hours.`,
  ],
  [
    'Watch the quality rating',
    'Once customers receive the template, Meta rates it from their feedback and read rates. A template that reaches low quality is paused, and later disabled.',
  ],
];

/** Template statuses: [status, what it means, what you can do]. */
export const TEMPLATE_STATUS_ROWS = [
  [
    'In review',
    `Meta is checking the template. This can take up to ${F.reviewHours} hours.`,
    'Wait for the decision. A template that is not approved cannot be sent.',
  ],
  [
    'Active',
    'Meta approved the template. Its quality rating starts as "pending" until Meta has feedback and read-rate data.',
    'Send it in campaigns, automations or through the API.',
  ],
  [
    'Rejected',
    'Meta refused the template, or disagreed with the category you chose.',
    'Edit it and submit it again, or file an appeal with a sample. For a category mismatch you can also create a new template, change the category, or request a review.',
  ],
  [
    'Paused',
    `The template reached low quality, so Meta paused it automatically: for ${F.firstPauseHours} hours the first time and ${F.secondPauseHours} hours the second time.`,
    'Wait. The template unpauses on its own. Stop campaigns that use it, because Meta rejects sends while it is paused.',
  ],
  [
    'Disabled',
    'The template reached low quality for the third time.',
    'Edit it and submit it for approval again, or create a new template.',
  ],
];

/** The quality rating Meta shows for an active template: [rating, what it means]. */
export const TEMPLATE_QUALITY_ROWS = [
  ['Quality pending', 'No customer feedback or read-rate data yet. Every new template starts here, and it can be sent.'],
  ['High quality', 'The template has received little or no negative feedback. It can be sent.'],
  ['Medium quality', 'Several customers gave negative feedback, or read rates are low. The template can still be sent, but it may soon be paused or disabled.'],
  [
    'Low quality',
    `Meta pauses the template automatically: ${F.firstPauseHours} hours the first time, ${F.secondPauseHours} hours the second time, and the third time it is disabled.`,
  ],
];

/** Meta's most common rejection reasons: [reason, what triggers it, how to fix it]. */
export const TEMPLATE_REJECTION_ROWS = [
  [
    'Variable formatting',
    'Curly braces that are missing or do not match, a special character such as #, $ or % inside a variable, variables that are not numbered in order, too many variables for the length of the message, or a message that starts or ends with a variable.',
    'Number variables in order ({{1}}, {{2}}, {{3}}) or use lowercase names with underscores. Keep each variable to a plain value, put words before and after it, and give every variable a sample value.',
  ],
  [
    'Wrong category',
    'The category you chose does not match what the template says.',
    'Choose the category that matches the content. Since 9 April 2025, a utility template that Meta judges to be marketing is approved as marketing instead of being rejected.',
  ],
  [
    'Commerce policy',
    'Descriptions, prices, fees, taxes or legal disclosures for goods or services you sell that do not follow the WhatsApp Commerce Policy.',
    'Read the WhatsApp Commerce Policy and bring the wording in line with it.',
  ],
  [
    'Sensitive identifiers',
    'Asking customers for full card numbers, financial account numbers, national ID numbers or other sensitive identifiers, or for documents that contain them.',
    'Do not ask for them. Asking for a partial identifier, such as the last 4 digits, is allowed.',
  ],
  [
    'Abusive or threatening content',
    'Threatening a customer with legal action or with public shaming.',
    'Rewrite the message in neutral language.',
  ],
  [
    'Duplicate',
    'A template whose body and footer repeat the wording of an existing template. This check does not apply to authentication templates.',
    'Use the existing template, or change the wording. Meta\u2019s Business Support Home names the template that yours duplicates.',
  ],
  [
    'Character limits',
    'A body longer than Meta allows for its format, or more emojis than Meta allows.',
    `Shorten the body, which can have at most ${F.bodyMaxChars.toLocaleString('en-US')} characters, and use fewer emojis.`,
  ],
];

/** The limits Meta publishes for each part of a template: [part, limit]. */
export const TEMPLATE_LIMIT_ROWS = [
  [
    'Name',
    `Lowercase letters, numbers and underscores, up to ${F.nameMaxChars} characters. Names are not unique: one name can exist in several languages, and each language counts toward your template limit.`,
  ],
  ['Language', 'You choose a language code for every template. Meta does not translate your text or your sample values.'],
  ['Header', `Optional. Text of up to ${F.headerTextMaxChars} characters with one variable, or an image, video, document or location.`],
  ['Body', `Required, one per template. Up to ${F.bodyMaxChars.toLocaleString('en-US')} characters, with as many variables as the length allows.`],
  ['Footer', `Optional. Up to ${F.footerMaxChars} characters, without variables.`],
  [
    'Buttons',
    `Up to ${F.buttonsMax} buttons in total. Limits per type: ${F.urlButtonsMax} link buttons, ${F.phoneButtonsMax} call button, ${F.copyCodeButtonsMax} copy-code button and ${F.quickReplyButtonsMax} quick replies. Labels up to ${F.buttonLabelMaxChars} characters. Quick replies and other buttons are grouped separately.`,
  ],
  ['Variables', 'Numbered ({{1}}) or named in lowercase with underscores ({{first_name}}). Each one needs a sample value when you submit the template.'],
  ['Creating templates', `Up to ${F.createdPerHour} new templates per hour in a WhatsApp Business account.`],
];

/** How a category can change after approval: [situation, what happens]. */
export const TEMPLATE_CATEGORY_CHANGE_ROWS = [
  [
    'You choose utility and Meta decides the content is marketing',
    `Since 9 April 2025, Meta approves the template as marketing. You can request a review within ${F.categoryReviewDays} days of the category update.`,
  ],
  [
    'An approved utility template turns out to be marketing',
    'Meta gives one day of notice and then changes the category to marketing. The template stays Active. Since 16 April 2025, Meta gives no notice to a business it has warned about misusing categories. You can request a review of the change.',
  ],
  [
    'An approved marketing or utility template turns out to be authentication',
    'Meta gives notice. Since 1 December 2026 the template is rejected one day later and can no longer be sent. You cannot request a review, so create a new authentication template.',
  ],
];

/** Claims the product supports but that the page does not make, with the reason. Never rendered. */
export const TEMPLATES_UNVERIFIED = [
  { claim: 'A template count or plan limit for Gambot plans', why: 'Not confirmed per plan; the page shows Meta\u2019s own limits instead.' },
  { claim: 'Approval rates, or approval faster than Meta\u2019s own review', why: 'Meta alone approves templates; no figure is published.' },
  { claim: 'Message prices per category and country', why: 'The rate card changes; the page links to Meta\u2019s pricing instead of quoting numbers.' },
];

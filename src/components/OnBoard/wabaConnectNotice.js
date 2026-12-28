// The notice shown before a WhatsApp account is connected through Meta's Embedded Signup. Every entry point (onboarding,
// Settings > WhatsApp numbers, the connect link of the API / MCP, admin reconnect) goes through the FacebookLogin button,
// which stays disabled until the user ticks the acknowledgment. The Hebrew wording is the owner's - keep it word for word.
// Two copies exist (gmbt_frontend and gmbt_website) and must stay identical - change both together.
export const WABA_CONNECT_NOTICE = {
  he: {
    title: 'חיבור חשבון WhatsApp Business',
    paragraphs: [
      'חיבור חשבון WhatsApp לתשתית הרשמית של Meta כפוף למדיניות ולבדיקות של Meta. במהלך החיבור או לאחריו עלולות לחול הגבלות או חסימות על החשבון, גם אם טרם נשלחו הודעות.',
      'גמבוט אינה שולטת בהחלטות Meta ואינה מתחייבת להסרת חסימות או לטיפול בפניות מולה.',
    ],
    checkboxBefore: 'קראתי והבנתי את הסיכונים ואת ',
    termsLink: 'תנאי השימוש',
    checkboxAfter: '.',
    required: 'יש לסמן את האישור כדי להמשיך',
  },
  en: {
    title: 'Connecting a WhatsApp Business account',
    paragraphs: [
      "Connecting a WhatsApp account to Meta's official infrastructure is subject to Meta's policies and reviews. During the connection or after it, restrictions or blocks may be applied to the account, even if no messages have been sent yet.",
      "Gambot does not control Meta's decisions and does not commit to removing blocks or to handling requests with Meta.",
    ],
    checkboxBefore: 'I have read and understood the risks and the ',
    termsLink: 'Terms of Use',
    checkboxAfter: '.',
    required: 'Tick the acknowledgment to continue',
  },
};

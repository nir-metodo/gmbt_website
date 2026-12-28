import {
  EnPage, Hero, Section, Grid, Card, Steps, DataTable, Faq, Callout, Sources, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import {
  TRIAL_TERMS, TRIAL_TERMS_SHORT, META_FEES_NOTE, API_INCLUDED_NOTE, OFFICIAL_PARTNER,
} from '@/lib/enSite/content';
import {
  TEMPLATE_FACTS as F, TEMPLATE_CATEGORY_ROWS, TEMPLATE_APPROVAL_STEPS, TEMPLATE_STATUS_ROWS, TEMPLATE_QUALITY_ROWS,
  TEMPLATE_REJECTION_ROWS, TEMPLATE_LIMIT_ROWS, TEMPLATE_CATEGORY_CHANGE_ROWS, TEMPLATES_SOURCES, TEMPLATES_VERIFIED_LABEL,
  META_TEMPLATE_PRICING_URL,
} from '@/lib/facts/templates';

const PATH = '/en/whatsapp-message-templates/';

export const TEMPLATES_TITLE = 'WhatsApp Message Templates: Approval and Categories | Gambot';
export const TEMPLATES_DESCRIPTION =
  'How WhatsApp message templates work: the three categories, how Meta reviews them, common rejection reasons and fixes. '
  + 'Build and send them with Gambot.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'WhatsApp message templates', path: PATH },
];

const STEPS = TEMPLATE_APPROVAL_STEPS.map(([title, text]) => ({ title, text }));

const FAQ = [
  {
    q: 'What is a WhatsApp message template?',
    a: 'A template is a message with fixed wording and optional variables that you submit to Meta for approval before you can send it. '
      + 'Outside a customer service window, a template is the one kind of message you can send to a customer, '
      + 'for example to start a conversation or to send a broadcast.',
  },
  {
    q: 'When do I need a template?',
    a: 'When a customer writes to you, a 24-hour customer service window opens, and every new message from the customer resets it. '
      + 'While the window is open you can reply with regular messages. When it is closed, you can only send an approved template. '
      + 'Customers must also have opted in to receive messages from you.',
  },
  {
    q: 'How long does template approval take?',
    a: `Meta says it can take up to ${F.reviewHours} hours. Meta shows the result in WhatsApp Manager, emails the admins of your Meta Business account and sends a webhook. `
      + 'Gambot shows the status next to the template.',
  },
  {
    q: 'Why was my template rejected?',
    a: 'The reasons Meta lists most often are variable formatting mistakes, a category that does not match the content, wording that breaks the Commerce Policy or the Business Policy, '
      + 'abusive or threatening wording, a duplicate of an existing template, and character limits. The table on this page gives each reason with the fix. '
      + 'Gambot shows the reason Meta gives next to a rejected template, so you can correct it and submit it again.',
  },
  {
    q: 'What is the difference between marketing and utility templates?',
    a: 'A utility template follows up on something the customer did or asked for, such as an order update, and must not promote anything. '
      + 'Promotions, retargeting, generic surveys and any template that mixes utility and marketing content are marketing. '
      + 'The category affects how Meta prices the message, so choose it carefully.',
  },
  {
    q: 'Can I send a one-time passcode with a utility template?',
    a: 'No. Only authentication templates can send a one-time passcode. They use Meta\u2019s authentication format with a one-time-password button, '
      + `and they cannot contain URLs, media or emojis. Their parameters are limited to ${F.authParamMaxChars} characters.`,
  },
  {
    q: 'How many templates can I create?',
    a: `Meta allows up to ${F.createdPerHour} new templates per hour in a WhatsApp Business account. A template that exists in several languages counts once for each language.`,
  },
  {
    q: 'Does Gambot approve my templates?',
    a: 'No. Meta reviews and approves every template. Gambot helps you write the template, estimates its category, submits it to Meta and shows you the status. '
      + 'It cannot speed up or override Meta\u2019s decision.',
  },
  {
    q: 'Can I create and send templates through an API?',
    a: `Yes. The Gambot REST API can list your templates, create new ones, read the variables each one needs and send them. ${API_INCLUDED_NOTE}`,
  },
  {
    q: 'Does it cost anything to send a template?',
    a: `Meta charges for template messages by category and by the customer\u2019s country. ${META_FEES_NOTE} See Meta\u2019s pricing page for the current rates.`,
  },
  {
    q: 'Is there a free trial?',
    a: `Yes. ${TRIAL_TERMS}`,
  },
];

const CHECKLIST = [
  'Choose the category that matches the content, not the one you hope for.',
  'Give every variable a sample value that shows what it will really contain.',
  'Keep variables to plain values, and do not start or end the message with a variable.',
  'Do not ask customers for full card, account or national ID numbers.',
  `Keep the body within ${F.bodyMaxChars.toLocaleString('en-US')} characters.`,
  'Use an authentication template for one-time passcodes. Marketing and utility templates cannot send them.',
];

export default function TemplatesPage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: TEMPLATES_TITLE, description: TEMPLATES_DESCRIPTION }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="WhatsApp message templates"
        title="WhatsApp message templates: categories, approval and how to get them accepted"
        lead="When no customer service window is open, a template is the one kind of WhatsApp message you can send to a customer. This guide explains Meta's three categories, how the review works, why templates are rejected and how to fix them. Gambot lets you build, submit and send templates from one place."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {pricingLive && <LinkCta href="/en/pricing/" placement="hero" path={PATH} destination="pricing">See pricing</LinkCta>}
          </>
        )}
        note={TRIAL_TERMS_SHORT}
        aside={(
          <>
            <h2>At a glance</h2>
            <ul>
              <li>Three categories: marketing, utility and authentication</li>
              <li>{`Meta reviews every template, in up to ${F.reviewHours} hours`}</li>
              <li>A rejected template can be edited, resubmitted or appealed</li>
              <li>The category affects the price Meta charges per message</li>
            </ul>
          </>
        )}
      />

      <Section title="What a template message is" narrow>
        <div className={enStyles.prose}>
          <p>
            A WhatsApp message template is a message with fixed wording and optional variables, such as the customer&rsquo;s name or an order
            number. You submit it to Meta, and Meta reviews it. Once it is approved you can send it again and again, filling in the variables each time.
          </p>
          <p>
            When no customer service window is open, a template is the one kind of message you can send to a customer. The window opens for 24 hours
            when the customer messages you and resets with every new customer message. While it is open you can reply with regular messages.
            Outside it, you can only send approved templates, to start a conversation, send a reminder or run a broadcast.
          </p>
          <p>
            Customers must have opted in to receive messages from you. Gambot is an {OFFICIAL_PARTNER}: it submits your templates to Meta through
            the official WhatsApp Business Platform, and it does not decide whether a template is approved.
          </p>
        </div>
      </Section>

      <Section
        id="categories"
        tone="tint"
        title="The three template categories"
        intro="Every template belongs to one category. Meta checks the category against the content, and the category affects the price of each message."
      >
        <DataTable
          caption="Marketing, utility and authentication templates"
          columns={['Category', 'Use it for', 'Meta\u2019s rule', 'Example in our words']}
          rows={TEMPLATE_CATEGORY_ROWS}
          note={`Source: Meta\u2019s template categorization guidelines, checked ${TEMPLATES_VERIFIED_LABEL}.`}
        />
        <Callout title="Message fees">
          <p>
            {`Meta prices template messages by category and by the customer\u2019s country. ${META_FEES_NOTE}`}
          </p>
          <p>
            <a href={META_TEMPLATE_PRICING_URL} rel="noopener noreferrer" target="_blank">Meta&rsquo;s WhatsApp Business Platform pricing</a>
          </p>
        </Callout>
      </Section>

      <Section id="approval" title="How template approval works" intro="From the first draft to a template you can send.">
        <Steps items={STEPS} />
      </Section>

      <Section
        id="statuses"
        tone="tint"
        title="Template statuses and quality ratings"
        intro="A template moves through these statuses. Gambot shows the status Meta reports next to each template."
      >
        <DataTable
          caption="WhatsApp template statuses"
          columns={['Status', 'What it means', 'What you can do']}
          rows={TEMPLATE_STATUS_ROWS}
          note={`Source: Meta\u2019s template review, quality rating and pausing pages, checked ${TEMPLATES_VERIFIED_LABEL}.`}
        />
        <DataTable
          caption="Quality rating of an active template"
          columns={['Quality rating', 'What it means']}
          rows={TEMPLATE_QUALITY_ROWS}
        />
      </Section>

      <Section
        id="rejections"
        title="Why templates get rejected, and how to fix them"
        intro="These are the reasons Meta lists most often. The fix column is what Meta&rsquo;s own pages recommend."
      >
        <DataTable
          caption="Common reasons Meta rejects a WhatsApp template"
          columns={['Reason', 'What triggers it', 'How to fix it']}
          rows={TEMPLATE_REJECTION_ROWS}
          note={`Source: Meta\u2019s template review and categorization pages, checked ${TEMPLATES_VERIFIED_LABEL}.`}
        />
        <Callout title="Before you submit">
          <ul className={enStyles.featureList}>
            {CHECKLIST.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Callout>
      </Section>

      <Section
        id="category-changes"
        tone="tint"
        title="When Meta changes a category"
        intro="Meta can change the category of a template, including after it was approved."
      >
        <DataTable
          caption="Category changes after you submit a template"
          columns={['Situation', 'What happens']}
          rows={TEMPLATE_CATEGORY_CHANGE_ROWS}
          note={`Source: Meta\u2019s template categorization page, checked ${TEMPLATES_VERIFIED_LABEL}.`}
        />
      </Section>

      <Section
        id="limits"
        title="Template rules and limits"
        intro="The limits Meta publishes for each part of a template."
      >
        <DataTable
          caption="WhatsApp template limits"
          columns={['Part', 'Limit']}
          rows={TEMPLATE_LIMIT_ROWS}
          note={`Source: Meta\u2019s template fundamentals and components pages, checked ${TEMPLATES_VERIFIED_LABEL}. Templates with four or more buttons, or a quick reply plus another button type, cannot be viewed on WhatsApp desktop: customers are asked to open the message on their phone.`}
        />
      </Section>

      <Section
        id="with-gambot"
        tone="tint"
        title="Build and send templates with Gambot"
        intro="Everything from the first draft to the send, in one place."
      >
        <Grid cols={3}>
          <Card title="One editor for every part">
            Write the header (text or media), the body with variables, the footer and the buttons: quick reply, link, call and copy code.
            A preview shows the message the way the customer will see it.
          </Card>
          <Card title="Start from a ready-made template">
            Choose from more than 50 templates in English, Hebrew, Spanish, French, Arabic and Russian, grouped by topic: welcome, appointments,
            e-commerce, promotions, feedback, support, finance, HR and healthcare.
          </Card>
          <Card title="Draft with AI">
            Describe what you want to send and Gambot&rsquo;s AI writes a first draft. You edit it before you submit it to Meta.
          </Card>
          <Card title="Check the category first">
            Gambot estimates whether the draft reads as utility or marketing and can suggest a rewrite. It is an estimate: Meta decides the category when it reviews the template.
          </Card>
          <Card title="Follow the status">
            Each template shows the status Meta reports. For a rejected template, Gambot shows the reason Meta gives, so you can fix it and submit it again.
          </Card>
          <Card title="Use templates everywhere">
            Send a template in a broadcast, inside an automation or through the REST API. In an automation, Gambot suggests the value for each variable,
            such as the customer&rsquo;s name, and you can change every value.
          </Card>
        </Grid>
        <Callout title="Free trial">
          <p>{TRIAL_TERMS}</p>
        </Callout>
      </Section>

      <Section id="faq" title="Message template questions" narrow>
        <Faq items={FAQ} />
      </Section>

      <Section tone="tint" title="Keep reading" narrow>
        <Grid cols={2}>
          <Card
            title="Utility or marketing: which fits?"
            href="/blog/50/whatsapp-utility-vs-marketing-templates-the-differences-and-how-to-get-a-template-approved-as-utility/"
            linkLabel="Read the guide"
          >
            How the two categories differ and how to get a template approved as utility.
          </Card>
          <Card
            title="Templates that drive results"
            href="/blog/26/whatsapp-message-templates-how-to-create-templates-that-drive-results/"
            linkLabel="Read the guide"
          >
            How to write templates that customers read and answer.
          </Card>
          <Card
            title="Broadcasts"
            href="/whatsapp-broadcast/"
            linkLabel="See broadcasts"
          >
            Send an approved template to a list of customers who opted in.
          </Card>
          <Card
            title="API documentation"
            href="/developers/?lang=en"
            linkLabel="Open the docs"
          >
            List, create and send templates from your own system.
          </Card>
        </Grid>
      </Section>

      <Section title="Sources" narrow>
        <Sources title="Meta pages this page is based on" items={TEMPLATES_SOURCES} />
        <p className={enStyles.verified}>
          {`Checked against Meta\u2019s documentation on ${TEMPLATES_VERIFIED_LABEL}. Meta can change these rules; WhatsApp Manager shows what applies to your account.`}
        </p>
      </Section>

      <CtaBand
        path={PATH}
        title="Write your first template"
        text="Start a 30-day free trial, build a template and submit it to Meta."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}

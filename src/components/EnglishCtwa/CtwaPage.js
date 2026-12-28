import {
  EnPage, Hero, Section, Grid, Card, Steps, DataTable, Faq, Callout, Sources, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import {
  TRIAL_TERMS, TRIAL_TERMS_SHORT, META_FEES_NOTE, OFFICIAL_PARTNER,
} from '@/lib/enSite/content';
import {
  CTWA_FACTS as F, CTWA_REFERRAL_ROWS, CTWA_SOURCES, CTWA_VERIFIED_LABEL, META_CTWA_PRICING_URL,
} from '@/lib/facts/ctwa';

const PATH = '/en/click-to-whatsapp-ads/';

export const CTWA_TITLE = 'Click-to-WhatsApp Ads: Track Leads and Automate Replies | Gambot';
export const CTWA_DESCRIPTION =
  'Run ads that open a WhatsApp chat and see which ad each lead came from. Gambot saves the ad details, starts the right bot and counts leads by ad.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Click-to-WhatsApp ads', path: PATH },
];

const FAQ = [
  {
    q: 'What is a Click-to-WhatsApp ad?',
    a: 'It is a Meta ad on Facebook or Instagram with a button that opens a WhatsApp chat with your business. '
      + 'The customer sends the first message, and the conversation starts on your WhatsApp Business number. Meta adds the details of the ad to that first message.',
  },
  {
    q: 'Which ad details does Gambot save?',
    a: 'The ad ID, whether the customer came from an ad or a post, the link, the headline, the ad text and Meta\u2019s click ID. '
      + 'Gambot also records whether the ad ran on Facebook or Instagram. These details are saved with the contact and with the first message.',
  },
  {
    q: 'Does Gambot open a lead for each ad conversation?',
    a: 'Yes. Gambot includes a ready-made automation that opens a lead for each conversation that starts from an ad and fills in the platform, ad ID, headline, link, ad text and click ID. '
      + 'It is an automation like any other, so you can edit it or switch it off.',
  },
  {
    q: 'Can I start a bot only for one ad?',
    a: 'Yes. The incoming-message trigger in an automation has a campaign filter. Choose any campaign, a list of ad IDs or one ad ID, '
      + 'and choose any platform, only Facebook or only Instagram.',
  },
  {
    q: 'Can a bot use the ad in its reply?',
    a: 'Yes. Automations can use the ad\u2019s headline, text and link in a message, so the first reply fits the ad the customer clicked.',
  },
  {
    q: 'Are replies to ad conversations free?',
    a: `Meta can make them free. If a customer messages you from a Click-to-WhatsApp ad on the WhatsApp app for Android or iOS and you reply within the customer service window, `
      + `Meta opens a free entry point window that can stay open for up to ${F.fepDaysMax} days. While it is open, Meta does not charge for marketing, utility, authentication or service messages. `
      + `${META_FEES_NOTE}`,
  },
  {
    q: 'How do I see which ads bring leads?',
    a: 'Gambot\u2019s daily, weekly and monthly reports count the leads that came from ads, and the monthly report ranks your top ads by the number of leads.',
  },
  {
    q: 'What do I need to get started?',
    a: 'A WhatsApp Business number connected to Gambot through the official WhatsApp Business Platform, and a Click-to-WhatsApp ad in Meta that sends customers to that number.',
  },
  {
    q: 'Is there a free trial?',
    a: `Yes. ${TRIAL_TERMS}`,
  },
];

const STEPS = [
  {
    title: 'You run the ad in Meta',
    text: 'Create a Click-to-WhatsApp ad with Meta\u2019s ad tools and choose your WhatsApp Business number as the destination.',
  },
  {
    title: 'A customer taps the ad and writes',
    text: 'WhatsApp opens a chat with your number. When the customer sends a message, the conversation starts, and Meta includes the details of the ad in the message it delivers to Gambot.',
  },
  {
    title: 'Gambot saves the ad details',
    text: 'The ad ID, headline, text, link and Meta\u2019s click ID are saved with the contact and with the first message. Gambot also records whether the ad ran on Facebook or Instagram.',
  },
  {
    title: 'The right automation starts',
    text: 'A ready-made automation opens a lead with the ad details. Bots and flows can start for every ad conversation, for one platform only, or only for the ad IDs you list.',
  },
  {
    title: 'You see the results by ad',
    text: 'Daily, weekly and monthly reports count the leads that came from ads, and the monthly report ranks your top ads by the number of leads.',
  },
];

export default function CtwaPage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: CTWA_TITLE, description: CTWA_DESCRIPTION }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Click-to-WhatsApp ads"
        title="Turn Click-to-WhatsApp ad clicks into tracked conversations"
        lead="When someone taps your Facebook or Instagram ad and writes to your WhatsApp number, Meta tells your platform which ad it was. Gambot saves the ad details with the contact, opens a lead, starts the right bot for that ad and counts your leads by ad."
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
              <li>For ads on Facebook and Instagram that open a WhatsApp chat</li>
              <li>The ad ID, headline, text and link are saved with the contact</li>
              <li>A bot can start for every ad, or only for the ads you choose</li>
              <li>{`Meta can make replies free for up to ${F.fepDaysMax} days`}</li>
            </ul>
          </>
        )}
      />

      <Section title="What a Click-to-WhatsApp ad is" narrow>
        <div className={enStyles.prose}>
          <p>
            A Click-to-WhatsApp ad is a Meta ad on Facebook or Instagram with a button that opens a WhatsApp chat with your business. The customer
            sends the first message, and the conversation starts on your WhatsApp Business number.
          </p>
          <p>
            Because the customer started the chat, a 24-hour customer service window opens and you can reply with regular messages. Meta also adds
            a referral object to that first message. It says which ad the customer clicked.
          </p>
          <p>
            Gambot is an {OFFICIAL_PARTNER}. It receives the referral object through the official WhatsApp Business Platform and uses it in
            your contacts, leads, automations and reports.
          </p>
        </div>
      </Section>

      <Section
        id="how-it-works"
        tone="tint"
        title="How it works with Gambot"
        intro="Five steps, from the ad to the report."
      >
        <Steps items={STEPS} />
      </Section>

      <Section
        id="ad-details"
        title="What Meta sends with every ad conversation"
        intro="Meta adds these fields to the first message of a conversation that starts from an ad."
      >
        <DataTable
          caption="The referral object in Meta&rsquo;s messages webhook"
          columns={['Meta field', 'What it tells you']}
          rows={CTWA_REFERRAL_ROWS}
          note={`Source: Meta\u2019s webhook reference for Click to WhatsApp ads, checked ${CTWA_VERIFIED_LABEL}. Gambot saves these details with the contact and with the first message. Of the media fields it keeps the media type and the thumbnail, with the first message.`}
        />
      </Section>

      <Section
        id="with-gambot"
        tone="tint"
        title="What you can do with the ad details"
        intro="The ad ID and the rest of the details are not only stored. They drive your leads, your bots and your reports."
      >
        <Grid cols={4}>
          <Card title="Capture ad leads automatically">
            A ready-made automation opens a lead for each ad conversation and fills in the platform, ad ID, headline, link, ad text and click ID.
          </Card>
          <Card title="Start the right bot">
            Use the campaign filter on the incoming-message trigger. Choose any campaign, a list of ad IDs or one ad ID, and any platform, Facebook or Instagram.
          </Card>
          <Card title="Reply with the ad in mind">
            Bots can use the ad&rsquo;s headline, text and link in their messages, so the first reply fits the ad the customer clicked.
          </Card>
          <Card title="See your leads by ad">
            Daily, weekly and monthly reports count the leads that came from ads. The monthly report ranks your top ads by the number of leads.
          </Card>
        </Grid>
      </Section>

      <Section
        id="free-entry-point"
        title="Replies to ad conversations and Meta&rsquo;s free entry point window"
        narrow
      >
        <div className={enStyles.prose}>
          <p>
            {`When a customer messages you from a Click-to-WhatsApp ad on the WhatsApp app for Android or iOS, a customer service window opens. If you reply within that window with a marketing, utility, authentication or service message, that message is not charged, and it opens a free entry point window that can stay open for up to ${F.fepDaysMax} days.`}
          </p>
          <p>
            While the free entry point window is open, Meta does not charge for marketing, utility, authentication or service messages. Meta Business Agent messages
            remain charged, and the WhatsApp desktop and web apps are not supported.
          </p>
          <p>
            A bot can send the first reply as soon as the message arrives, so the window opens even when nobody on your team is online.
          </p>
        </div>
        <Callout title="Who pays Meta">
          <p>{META_FEES_NOTE}</p>
          <p>
            <a href={META_CTWA_PRICING_URL} rel="noopener noreferrer" target="_blank">Meta&rsquo;s WhatsApp Business Platform pricing</a>
          </p>
        </Callout>
      </Section>

      <Section id="faq" tone="tint" title="Click-to-WhatsApp ads questions" narrow>
        <Faq items={FAQ} />
      </Section>

      <Section title="Keep reading" narrow>
        <Grid cols={2}>
          <Card
            title="Lead management"
            href="/whatsapp-lead-management/"
            linkLabel="See lead management"
          >
            Leads, pipeline stages and tasks, with every conversation in one place.
          </Card>
          <Card
            title="No-code bot builder"
            href="/whatsapp-bot-builder/"
            linkLabel="See the bot builder"
          >
            Build the bot that answers your ad conversations.
          </Card>
          <Card
            title="Marketing reports"
            href="/whatsapp-marketing-reports/"
            linkLabel="See the reports"
          >
            Reports on your campaigns and on the leads they bring.
          </Card>
          <Card
            title="Message templates"
            href="/en/whatsapp-message-templates/"
            linkLabel="Read the guide"
          >
            How template categories and approval work, for the messages you send after the window closes.
          </Card>
        </Grid>
      </Section>

      <Section tone="tint" title="Sources" narrow>
        <Sources title="Meta pages this page is based on" items={CTWA_SOURCES} />
        <p className={enStyles.verified}>
          {`Checked against Meta\u2019s documentation on ${CTWA_VERIFIED_LABEL}. Meta can change these rules; its pricing page shows what applies today.`}
        </p>
      </Section>

      <CtaBand
        path={PATH}
        title="Turn ad clicks into conversations you can track"
        text="Start a 30-day free trial and connect your WhatsApp Business number."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}

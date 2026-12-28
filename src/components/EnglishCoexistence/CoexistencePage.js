import {
  EnPage, Hero, Section, Grid, Card, Steps, DataTable, Faq, Callout, Sources, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import {
  TRIAL_TERMS, TRIAL_TERMS_SHORT, META_FEES_NOTE, NUMBER_NOTE, OFFICIAL_PARTNER,
} from '@/lib/enSite/content';
import {
  COEXISTENCE_FACTS as F, COEXISTENCE_FEATURE_ROWS, COEXISTENCE_ROLLOUT, COEXISTENCE_ERRORS, COEXISTENCE_SOURCES,
  COEXISTENCE_VERIFIED_LABEL, META_PRICING_URL,
} from '@/lib/facts/coexistence';

const PATH = '/en/whatsapp-coexistence/';

export const COEXISTENCE_TITLE = 'WhatsApp Coexistence: Business App + API on One Number | Gambot';
export const COEXISTENCE_DESCRIPTION =
  'Use the WhatsApp Business app and the official API on the same number. What syncs, what changes, the limits Meta sets, '
  + 'and how to connect with Gambot.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'WhatsApp Coexistence', path: PATH },
];

const FAQ = [
  {
    q: 'What is WhatsApp Coexistence?',
    a: 'Coexistence is Meta\u2019s way for a business to use the WhatsApp Business app and the WhatsApp Business Platform on the same phone number. '
      + 'The business connects the number it already uses in the app to the platform, keeps messaging customers one-to-one from the app, '
      + 'and WhatsApp keeps the message history in sync between both.',
  },
  {
    q: 'Can I use the WhatsApp Business app and the API on the same number?',
    a: 'Yes, with Coexistence. Connect the number through the Gambot sign-up flow and keep using the WhatsApp Business app on your phone. '
      + 'Your team, bots and automations use the same number through Gambot.',
  },
  {
    q: 'Which version of the WhatsApp Business app do I need?',
    a: `Meta requires WhatsApp Business app version ${F.minAppVersion} or higher.`,
  },
  {
    q: 'Does Coexistence work in my country?',
    a: 'Meta enabled Coexistence in stages. Its changelog lists India from 5 May 2025; Australia, Japan, the Philippines, Russia, South Korea, '
      + 'Turkey, the EEA, the EU and the United Kingdom from 23 October 2025; and Nigeria and South Africa from 15 April 2026. '
      + 'Every region that Meta left out of the first rollout has been added since. Meta still decides whether a specific number can be connected, '
      + 'in its own sign-up window.',
  },
  {
    q: 'Will my existing chats and contacts move to Gambot?',
    a: `If you approve it during the connection, Gambot receives your one-to-one chat history from the last ${F.chatHistoryMonths} months and your contacts. `
      + `Media is included for the last ${F.mediaHistoryDays} days. Group chats are not synced. Loading the history can take up to ${F.historyLoadHours} hours.`,
  },
  {
    q: 'What changes in the WhatsApp Business app after I connect?',
    a: 'Most of the app keeps working as before, including contacts, groups, calls, catalog, status, labels and the business profile. '
      + 'Disappearing messages, view-once messages and live location are turned off for one-to-one chats. '
      + 'Broadcast lists are disabled: you cannot create new ones, and existing lists become read-only.',
  },
  {
    q: 'Do I pay for messages sent from the WhatsApp Business app?',
    a: `No. Meta keeps messages sent from the WhatsApp Business app free. Messages sent through the API follow Meta\u2019s WhatsApp Business Platform pricing. ${META_FEES_NOTE}`,
  },
  {
    q: 'How many messages can I send per second?',
    a: `A number that is used with both the WhatsApp Business app and the API has a fixed throughput of ${F.messagesPerSecond} messages per second, set by Meta.`,
  },
  {
    q: 'Why does Meta refuse to connect my number?',
    a: 'Meta checks every number in its own sign-up window. The documented reasons include a region that is not supported, a number that is not eligible yet because it needs more activity in the WhatsApp Business app, '
      + 'Meta Business Agent or Auto lists being turned on in the app, and a number that is already connected to another platform. The troubleshooting table on this page lists each Meta error with the fix Meta suggests.',
  },
  {
    q: 'Can I keep my linked devices?',
    a: `Yes, with limits. A WhatsApp Business app account can have up to ${F.linkedDevices} linked devices, and every companion app is supported except `
      + 'WhatsApp for Windows and WhatsApp for WearOS. Connecting to the API unlinks your companion apps once, and you can then link the supported ones again.',
  },
  {
    q: 'What can disconnect my number from the API?',
    a: `Meta can disconnect a number when the phone that runs the WhatsApp Business app has been inactive for about ${F.inactivityDays} days. `
      + 'A number is also disconnected if you register it in the regular WhatsApp app, change the number, or re-register it on a new device. '
      + 'Open the WhatsApp Business app regularly to keep the connection.',
  },
  {
    q: 'Does Gambot use WhatsApp Web automation?',
    a: 'No. Gambot connects through Meta\u2019s official WhatsApp Business Platform. It does not automate WhatsApp Web or use unofficial sessions.',
  },
  {
    q: 'Is there a free trial for Coexistence?',
    a: `Yes. ${TRIAL_TERMS}`,
  },
];

const STEPS = [
  {
    title: 'Start your free trial',
    text: 'Open the Gambot sign-up and choose \u201CConnect Existing WhatsApp Business Account (Coexistence)\u201D. Enter the number you use in the WhatsApp Business app.',
  },
  {
    title: 'Confirm in the WhatsApp Business app',
    text: 'Meta\u2019s sign-up window guides you through a short confirmation. You receive a message from the official Facebook Business Account in the app. '
      + 'Tap Connect, choose whether to share your chat history, and enter the verification code.',
  },
  {
    title: 'Add your business details',
    text: 'Complete the business details in Meta\u2019s window and add a payment method in your Meta Business account. Meta bills WhatsApp message fees to that payment method.',
  },
  {
    title: 'Keep the app open while your history syncs',
    text: `Syncing takes from a few minutes up to ${F.historyLoadHours} hours, depending on how much history you have. Keep the WhatsApp Business app open until it finishes.`,
  },
  {
    title: 'Work from both',
    text: 'The WhatsApp Business app shows that your number is connected to the API. Answer from your phone, from Gambot, or let a bot handle the first reply.',
  },
];

export default function CoexistencePage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: COEXISTENCE_TITLE, description: COEXISTENCE_DESCRIPTION }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="WhatsApp Coexistence"
        title="Use the WhatsApp Business app and the API on the same number"
        lead="WhatsApp Coexistence connects the number you already use in the WhatsApp Business app to the official WhatsApp Business Platform. You keep the app on your phone. Your team, bots and AI agents work on the same number through Gambot."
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
              <li>One number in both the WhatsApp Business app and the API</li>
              <li>Chat history and contacts sync, with your approval</li>
              <li>Messages sent from the app stay free</li>
              <li>{`Needs WhatsApp Business app ${F.minAppVersion} or higher`}</li>
            </ul>
          </>
        )}
      />

      <Section title="What Coexistence is" narrow>
        <div className={enStyles.prose}>
          <p>
            Meta&rsquo;s name for the feature is &ldquo;onboarding WhatsApp Business app users&rdquo;. Partners and support teams call it
            Coexistence. A business that already uses the WhatsApp Business app can connect that same number to the WhatsApp Business
            Platform through Meta&rsquo;s Embedded Signup, without giving up the app.
          </p>
          <p>
            After the connection, the business can send messages at volume through the platform and still message customers one-to-one
            in the WhatsApp Business app. WhatsApp keeps the message history in sync between the two.
          </p>
          <p>
            Gambot is an {OFFICIAL_PARTNER} and offers Coexistence in its sign-up flow, with the free trial.
          </p>
        </div>
      </Section>

      <Section
        tone="tint"
        title="What you get with Gambot on top of the app"
        intro="The number and the customers stay the same. The tools around them change."
      >
        <Grid cols={4}>
          <Card title="Same number, same customers">
            Customers keep messaging the number they know. You keep answering from the WhatsApp Business app on your phone.
          </Card>
          <Card title="Team inbox and automation">
            Your team shares one inbox in Gambot. Bots, AI agents, broadcasts with approved templates and workflows run on the same number.
          </Card>
          <Card title="Messages stay in sync">
            Messages sent from the app appear in Gambot, and messages sent from Gambot appear in the app. The inbox shows which messages were sent from the phone.
          </Card>
          <Card title="Your history comes along">
            {`With your approval, up to ${F.chatHistoryMonths} months of one-to-one chats and your contacts are synced into Gambot.`}
          </Card>
        </Grid>
      </Section>

      <Section id="how-it-works" title="How to connect your number" intro="Five steps, from sign-up to a connected number.">
        <Steps items={STEPS} />
      </Section>

      <Section tone="tint" title="What you need" narrow>
        <ul className={enStyles.featureList}>
          <li>A phone number that is active in the WhatsApp Business app</li>
          <li>{`WhatsApp Business app version ${F.minAppVersion} or higher`}</li>
          <li>Your phone, to confirm the connection in the app</li>
          <li>A Meta Business account with a payment method for WhatsApp message fees</li>
          <li>A number that Meta accepts for Coexistence (see availability below)</li>
        </ul>
      </Section>

      <Section
        id="what-changes"
        title="What changes in the WhatsApp Business app"
        intro="Meta keeps most of the app as it is. A few features are switched off, and some features are not available through the API."
      >
        <DataTable
          caption="WhatsApp Business app features after connecting to the API"
          columns={['Feature', 'In the WhatsApp Business app', 'Through the API']}
          rows={COEXISTENCE_FEATURE_ROWS}
          note={`Source: Meta\u2019s feature comparison for onboarded WhatsApp Business app users, checked ${COEXISTENCE_VERIFIED_LABEL}.`}
        />
      </Section>

      <Section
        id="availability"
        tone="tint"
        title="Where Coexistence is available"
        intro="Meta added regions in stages. These are the dates in Meta&rsquo;s own changelog and launch announcement."
      >
        <DataTable
          caption="Coexistence rollout by Meta"
          columns={['Date', 'What Meta announced']}
          rows={COEXISTENCE_ROLLOUT}
          note={'Every region in the first rollout\u2019s exclusion list has since been added. Meta still decides whether a specific number can be connected, in its own sign-up window.'}
        />
      </Section>

      <Section id="limits" title="Limits and rules to know">
        <Grid cols={3}>
          <Card title="Speed">
            {`A number that is used with both the app and the API has a fixed throughput of ${F.messagesPerSecond} messages per second.`}
          </Card>
          <Card title="Customer service window">
            Replies sent through the API follow WhatsApp&rsquo;s 24-hour customer service window. Messages sent from the WhatsApp Business app
            are not subject to it. If a customer wrote just before you connected, your first reply through the API has to be a template message.
          </Card>
          <Card title="Message fees">
            <p>
              {`Messages sent from the WhatsApp Business app stay free. Messages sent through the API follow Meta\u2019s pricing. ${META_FEES_NOTE}`}
            </p>
            <p>
              <a href={META_PRICING_URL} rel="noopener noreferrer" target="_blank">Meta&rsquo;s WhatsApp Business Platform pricing</a>
            </p>
          </Card>
          <Card title="Linked devices">
            {`Up to ${F.linkedDevices} linked devices. WhatsApp for Windows and WhatsApp for WearOS are not supported. Connecting to the API unlinks your companion apps once, and you can link the supported ones again.`}
          </Card>
          <Card title="Staying connected">
            {`Meta can disconnect a number when the phone with the WhatsApp Business app has been inactive for about ${F.inactivityDays} days, or when the number is registered in the regular WhatsApp app, changed, or re-registered on a new device.`}
          </Card>
          <Card title="Groups">
            Group chats stay in the WhatsApp Business app. They are not synced and not available through the API.
          </Card>
        </Grid>
      </Section>

      <Section
        id="troubleshooting"
        tone="tint"
        title="If Meta does not accept your number"
        intro="Meta checks the number in its own sign-up window. These are the refusals Meta documents for WhatsApp Business app numbers, with the fix Meta suggests."
      >
        <DataTable
          caption="Meta errors when connecting a WhatsApp Business app number"
          columns={['Meta error', 'What it means', 'What Meta suggests']}
          rows={COEXISTENCE_ERRORS}
          note={`Source: Meta\u2019s Embedded Signup flow errors, checked ${COEXISTENCE_VERIFIED_LABEL}. Errors that only concern the platform provider are left out.`}
        />
      </Section>

      <Section
        title="Coexistence or another number option"
        intro="Gambot gives you three ways to bring a number. Pick the one that matches where your number lives today."
      >
        <Grid cols={3}>
          <Card tag="Keep your app" title="Coexistence">
            Your number is active in the WhatsApp Business app and you want to keep using it. Connect it and work from the app and from Gambot. 30-day free trial.
          </Card>
          <Card title="Your own number, API only">
            A business number you own that is not registered with WhatsApp. If the number is in the WhatsApp Business app today, choose Coexistence instead. 30-day free trial.
          </Card>
          <Card title="A new number from Gambot">
            {NUMBER_NOTE}
          </Card>
        </Grid>
        <Callout title="Free trial">
          <p>{TRIAL_TERMS}</p>
        </Callout>
      </Section>

      <Section id="faq" tone="tint" title="Coexistence questions" narrow>
        <Faq items={FAQ} />
      </Section>

      <Section title="Keep reading" narrow>
        <Grid cols={2}>
          <Card
            title="Coexistence, explained step by step"
            href="/blog/17/whatsapp-coexistence-what-it-is-and-what-to-know-before-choosing/"
            linkLabel="Read the guide"
          >
            What changes, what stays and what to check before you choose, with a video.
          </Card>
          <Card
            title="The official WhatsApp Business API"
            href="/whatsapp-business/"
            linkLabel="See how it works"
          >
            What the official API is and how Gambot connects to it.
          </Card>
        </Grid>
      </Section>

      <Section tone="tint" title="Sources" narrow>
        <Sources title="Meta pages this page is based on" items={COEXISTENCE_SOURCES} />
        <p className={enStyles.verified}>
          {`Checked against Meta\u2019s documentation on ${COEXISTENCE_VERIFIED_LABEL}. Meta can change these rules; the sign-up window shows what applies to your number.`}
        </p>
      </Section>

      <CtaBand
        path={PATH}
        title="Connect the number you already use"
        text="Start a 30-day free trial with Coexistence and keep your WhatsApp Business app."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}

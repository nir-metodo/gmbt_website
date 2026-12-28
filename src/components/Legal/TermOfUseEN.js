import LegalPage from './LegalPage';
import { TERMS_LAST_UPDATED } from './termsVersion';

// The English translation of the Terms of Use (TermOfUse.js). The Hebrew document is the binding one ("Language" clause below) -
// whenever a clause of the Hebrew changes, change it here too, in the same place. Same sections, same order, same markup.
// gmbt_frontend has a copy of this file (the app's own /TermOfUse route shows it in English) - change both together.
// `paymentsHref`: where the "Payment Terms" links go. The default is the page that follows the language of the site; the website's own English
// route passes its English address so that a reader of the English terms never lands on the Hebrew payment terms.
const TermOfUseEN = ({ paymentsHref = '/TermOfPayments' }) => {
  return (
    <LegalPage lang="en" doc="terms" title="Terms of Use" updated={TERMS_LAST_UPDATED.en}>
      <div className="TermOfUse-subsection">
        <p className="TermOfUse-paragraph">
          This is an English translation of Gambot's Terms of Use, which are written in Hebrew. It is provided for convenience. If the two versions differ in any way, the Hebrew version prevails (see "Language" under "Extended Legal Provisions" below).
        </p>
      </div>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">End-User License Agreement</h2>
        <p className="TermOfUse-paragraph">
          Nir Segas is the developer and sole owner of the digital software "Gambot", which can be found at{' '}
          <a href="https://gambot.co.il" target="_blank" rel="noopener noreferrer" className="TermOfUse-link">
            https://gambot.co.il
          </a>, including all intellectual property rights contained in it.
        </p>
        <p className="TermOfUse-paragraph">
          This software enables businesses to manage their communication with their customers: the business WhatsApp account, through the WhatsApp API that is recognized and provided by Meta, as well as Facebook Messenger, Instagram messages and comments, email, telephony and SMS, together with a CRM, automations and artificial-intelligence tools.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Services Offered</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">Purchase of a virtual-number SIM</li>
          <li className="TermOfUse-list-item">Contact management</li>
          <li className="TermOfUse-list-item">Creating and managing WhatsApp templates on Meta</li>
          <li className="TermOfUse-list-item">Creating and managing broadcast campaigns for sending messages at maximum reach, subject to the volume approved by Meta.</li>
          <li className="TermOfUse-list-item">Managing WhatsApp API account settings on Meta</li>
          <li className="TermOfUse-list-item">Managing forms in WhatsApp ("WhatsApp Flows")</li>
          <li className="TermOfUse-list-item">Creating a link to an external website ("widget") to connect the visitors of your website to your Gambot account.</li>
          <li className="TermOfUse-list-item">Creating automations and connecting to external systems using HTTP requests</li>
          <li className="TermOfUse-list-item">Managing conversations and comments on Facebook Messenger and Instagram, and receiving leads from Facebook and TikTok Lead Ads</li>
          <li className="TermOfUse-list-item">Shared mailbox and Gmail / Outlook / calendar integration</li>
          <li className="TermOfUse-list-item">Telephony: phone numbers, PBX, call recording, voice messages and SMS</li>
          <li className="TermOfUse-list-item">Bot and Gambot AI, and an AI-based voice agent and meeting agent</li>
          <li className="TermOfUse-list-item">Lead and contact management (CRM), tasks and employee time reporting</li>
          <li className="TermOfUse-list-item">And more</li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">General Terms</h2>
        <p className="TermOfUse-paragraph">
          The Company reserves the right to make changes to any of the services listed.
          This Agreement governs the terms of use of Gambot and is in effect from the moment the platform is used.
        </p>
        <p className="TermOfUse-paragraph">
          If you do not agree to all of the terms of the Agreement, you must stop using Gambot immediately.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Additional Clarifications</h2>
        <p className="TermOfUse-paragraph">
          * "On Meta" means that it is carried out through us and also passes to Meta, and is therefore also subject to Meta's terms and agreements.
        </p>
        <p className="TermOfUse-paragraph">
          The Company may make any change it wishes regarding any of the services listed.
        </p>
        <p className="TermOfUse-paragraph">
          This license agreement is between the "User" / "Subscriber" - that is, the company / organization using Gambot - and Nir Segas ("Gambot").
        </p>
        <p className="TermOfUse-paragraph">
          This Agreement governs the terms of use of Gambot. By accessing the platform or using it, in whole or in part, you accept and agree to be bound by this Agreement, from the date on which your access to or use of the platform began (the "Effective Date").
        </p>
        <p className="TermOfUse-paragraph">
          If you do not agree to or accept all of the terms of the Agreement, you must immediately stop accessing and using Gambot.
        </p>
        <p className="TermOfUse-paragraph">
          If you breach the Agreement, in our discretion, we reserve the right to cancel your account and/or block access to your account without notice and/or liability toward you.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">End-User Responsibility</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            The User undertakes that it is a respectable business / organization operating for legitimate purposes and does not violate the law.
          </li>
          <li className="TermOfUse-list-item">
            The User must make fair use of the services we offer, through all channels and devices, including the API.
          </li>
          <li className="TermOfUse-list-item">
            The User undertakes to maintain a spam-management setup with respect to its customers, for example a Botomation whose trigger is an incoming message == '0', which adds an action that updates that phone number as spam in the database.
          </li>
          <li className="TermOfUse-list-item">
            No further messages can be sent to a number that is defined as spam, including when a broadcast campaign is sent to all contacts; this message will not be sent to contacts defined as spam.
          </li>
          <li className="TermOfUse-list-item">
            To comply with any change in the policy and/or terms of service of the tools and/or services provided by Gambot, including any change in the policy and/or terms of service of third parties such as WhatsApp and/or virtual-number providers.
          </li>
          <li className="TermOfUse-list-item">
            Gambot grants you a limited, revocable, non-exclusive and non-transferable license to access and use the platform in order to use the services offered by Gambot from time to time.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Communication Channels and Connecting Third-Party Services</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            The User connects channels and accounts (WhatsApp, Facebook, Instagram, Gmail, Outlook, TikTok, telephony providers and more) at its own responsibility. It declares that it is the owner or authorized representative of the page, account or mailbox it connected, and that it obtained the consent of its employees and the mailbox owners to the connection.
          </li>
          <li className="TermOfUse-list-item">
            The User undertakes to comply with the terms and policies of the platforms: the Meta Platform Terms, the WhatsApp Business and Commerce policies, the Facebook Messenger and Instagram rules (including the 24-hour messaging window, the prohibition on unsolicited contact without consent, and the content restrictions), the Google API Services User Data Policy, the Microsoft and TikTok terms, and the terms of the telephony and cellular providers.
          </li>
          <li className="TermOfUse-list-item">
            Gambot is not responsible for any blocking, restriction, disconnection, change of permissions or change of policy carried out by a third-party platform, or for their consequences for the service.
          </li>
          <li className="TermOfUse-list-item">
            Gambot may disconnect a connection or suspend a channel that violates the platform's terms, or that endangers Gambot's accounts or other customers.
          </li>
          <li className="TermOfUse-list-item">
            Data received from Google, Microsoft and Meta through the connections will be used solely to provide the service to the customer, as detailed in the Privacy Policy.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Recording of Calls, Meetings and Employee Tracking</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            Recording, transcription and summarization of phone calls, in-app calls and video meetings (the meeting agent) are activated according to the User's settings and at the User's full responsibility.
          </li>
          <li className="TermOfUse-list-item">
            The User is responsible for complying with all applicable law, including the Secret Monitoring Law, 5739-1979 (Israel's wiretapping law), the Protection of Privacy Law and labor law: informing callers and participants, obtaining consent as required, enabling a recording announcement on calls, and notifying its employees of location tracking, call reporting and recordings.
          </li>
          <li className="TermOfUse-list-item">
            The meeting agent joins under a name that is visible to all participants. It, and the recordings, may not be used for covert monitoring or for any unlawful purpose.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Artificial Intelligence (AI) Services</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            The platform includes AI features that rely on third-party providers. AI outputs may be wrong, partial or inappropriate, and are not legal, medical, financial or other professional advice.
          </li>
          <li className="TermOfUse-list-item">
            The User is responsible for defining instructions and a knowledge base, supervising the AI's activity, and pausing it or taking over a conversation at any time.
          </li>
          <li className="TermOfUse-list-item">
            The User is responsible for informing end customers that they are talking to an automated system or AI, as required by law or platform policy, and for not presenting the AI as a human.
          </li>
          <li className="TermOfUse-list-item">
            AI must not be used to make decisions with legal effect on a person without human involvement, nor for fraud, impersonation or the creation of prohibited content.
          </li>
          <li className="TermOfUse-list-item">
            Use of AI is subject to quotas, credits and rates. Gambot is not responsible for damage caused by content generated by AI. Gambot does not train models on User content (see the Privacy Policy).
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Processing of Personal Data - Roles of the Parties</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            With respect to information about contacts, end customers and leads that the User enters or receives through the channels ("Customer Data"): the User is the database owner (Controller) and Gambot is a processor / holder of the database on its behalf (Processor).
          </li>
          <li className="TermOfUse-list-item">
            The User is responsible for the legal basis for processing, for informing data subjects, for obtaining consents (including marketing mailings under Section 30A of the Communications Law), for meeting database-registration obligations and appointing a privacy protection officer where required, for the accuracy of the information, and for responding to requests for access, correction and deletion.
          </li>
          <li className="TermOfUse-list-item">
            Gambot will process Customer Data only for the purpose of providing the service and in accordance with the User's instructions (including the system settings), will keep it confidential, will take reasonable security measures, will reasonably assist in handling data-subject requests, and will notify the User without undue delay of a severe security incident concerning the Customer Data.
          </li>
          <li className="TermOfUse-list-item">
            At the end of the service, Gambot will delete the Customer Data within 30 days, except for information that must be retained by law.
          </li>
          <li className="TermOfUse-list-item">
            The User approves the use of the sub-processors listed in the Privacy Policy and the transfer of information outside Israel for the purpose of providing the service. Updates to the list will be published in the Privacy Policy. At the User's request, signing a data processing agreement (DPA) can be discussed via info@gambot.co.il.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Subscription</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            <strong>Trial subscription</strong> - if Gambot offers the User, upon joining, a temporary plan for a short trial period that cannot be renewed (in which some of the functionality may not be supported), that plan is subject to the usage limits detailed in the section "Free Trial Period" below.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Paid subscription</strong> – the plan prices, the plan descriptions and functionality, as well as the number of limits supported in each plan, can be found at{' '}
            <a href="https://www.gambot.co.il/PriceList" target="_blank" rel="noopener noreferrer" className="TermOfUse-link">
              https://www.gambot.co.il/PriceList
            </a>, and are subject to change without prior notice.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Subscription fees</strong> - information about all applicable fees, taxes and costs payable by you when purchasing the subscription plan, in the purchase and/or joining process.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Payment at the time of joining</strong> - you will provide a payment method. The payment method can be changed later.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Automatic renewal</strong> - all subscriptions renew automatically according to the selected plan – monthly / annual.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Ending a subscription</strong> – a paid subscription can be ended at any time during the subscription period, <strong>only through the personal area</strong> of the system: Settings → Plan Settings → "Cancel subscription".
            A cancellation request sent in any other way (email, WhatsApp, phone, a message to support, etc.) is not considered a subscription cancellation and will not stop billing. For full details of the cancellation terms (monthly vs. annual subscription, the no-refund policy and more),
            see the
            <a href={paymentsHref} target="_blank" rel="noopener noreferrer" className="TermOfUse-link"> Payment Terms</a>.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Marketing and Publicity Rights - Use of Logo and Customer Information</h2>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Consent to Marketing Use</h3>
          <p className="TermOfUse-paragraph">
            <strong>By joining Gambot's services, the User/Customer grants Gambot an unlimited, worldwide, royalty-free, irrevocable and transferable license</strong> to use the company name, the logo, the trademarks, the service marks, the brand name, and business information about the Customer (hereinafter: <strong>"Marketing Materials"</strong>) for any marketing, advertising, image or commercial purpose that Gambot deems appropriate.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>This use includes, but is not limited to:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Publishing the Customer's logo on Gambot's website (gambot.co.il) on the "Our Customers", "Who Trusts Us" or "Case Studies" page, or anywhere else on the site.</li>
            <li className="TermOfUse-list-item">Use of the Customer's logo and name in business presentations, sales presentations, demos and conferences.</li>
            <li className="TermOfUse-list-item">Publication in digital and printed marketing materials: flyers, brochures, ads, banners, and paid campaigns on social networks (Facebook, LinkedIn, Instagram, TikTok, etc.).</li>
            <li className="TermOfUse-list-item">Publication of case studies and success stories describing the Customer's use of Gambot, including business results, statistical data (in general terms, without disclosing sensitive information), and quotations.</li>
            <li className="TermOfUse-list-item">Publication in newsletters, blogs, articles, social networks, YouTube channels, podcasts and any digital or traditional media.</li>
            <li className="TermOfUse-list-item">Use in presentations to investors, business partners, prospective customers and the media.</li>
            <li className="TermOfUse-list-item">A public statement that the Customer is a "Gambot customer", "uses Gambot", "is a Gambot partner" or similar wording.</li>
            <li className="TermOfUse-list-item">Use of screenshots, videos or images of the Customer's interface in Gambot (without disclosing sensitive or personal information of end customers).</li>
            <li className="TermOfUse-list-item">Use of the Marketing Materials in any format, medium, platform or marketing channel, existing or future.</li>
            <li className="TermOfUse-list-item">Allowing prospective customers to contact the Customer for a reference, subject to the Customer's prior approval for that specific case.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>This license takes effect from the moment of joining the service and will remain valid even after use of the service has ended</strong>, unless the Customer sent an explicit written request to info@gambot.co.il to remove its Marketing Materials, in which case Gambot will remove the materials within 30 business days of receiving the request (but may keep internal archival copies).
          </p>
          <p className="TermOfUse-paragraph">
            The User declares and undertakes that it has full rights and authority to grant this license, and that Gambot's use of the Marketing Materials will not infringe any third-party rights.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>User's responsibility:</strong> The User undertakes to indemnify and compensate Gambot for any claim, demand, legal proceeding, damage or expense (including attorney's fees) caused to Gambot as a result of the use of the Customer's Marketing Materials, including claims of infringement of intellectual property rights, trademarks or other rights.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Content and Testimonials</h3>
          <p className="TermOfUse-paragraph">
            The Customer agrees that Gambot may create, publish and share content describing the Customer's use of the platform, including:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Success stories based on the Customer's data and usage.</li>
            <li className="TermOfUse-list-item">Quotations, testimonials and reviews from the Customer's representatives (subject to prior approval of a specific quotation).</li>
            <li className="TermOfUse-list-item">General and anonymous statistical data on business improvements achieved through Gambot.</li>
            <li className="TermOfUse-list-item">Links to the Customer's website, its social media pages, and any public content related to the Customer's business.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            Gambot will act in good faith and refrain from publishing information that is sensitive, confidential or harmful to the Customer's reputation. However, Gambot is not responsible for damages caused by such publication, and the User waives in advance any claim in this regard.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Service Delivery, Availability and Credits Policy</h2>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Service Delivery Policy</h3>
          <p className="TermOfUse-paragraph">
            Services are delivered immediately from the moment a trial account is opened, and for as long as the trial account is active / after the trial period, for as long as the Customer pays, the Customer will be entitled to use the system.
          </p>
          <p className="TermOfUse-paragraph">
            The service is provided "AS-IS" and "AS-AVAILABLE" without any express or implied warranty of any kind. Gambot strives to provide an available and stable service but does not guarantee absolute, uninterrupted availability.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot reserves the right to change, add, remove or suspend any feature or service at any time, without prior notice and without liability toward the User. Such changes may include: removal of features, price changes, changes to usage limits, changes to the user interface, and other technological changes.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Liability</h3>
          <p className="TermOfUse-paragraph">
            Gambot is not responsible for any improper use of the system by a User. In cases where the cloud providers or third parties that we use fail or encounter a malfunction, Gambot has no liability, because we depend on a third party for the information and for hosting the activity.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot is not responsible for the content of messages sent by the User, for the accuracy of information entered by the User, or for any damage caused as a result of improper use or misuse of the services. Full responsibility for the content, for proper use, and for compliance with all applicable law rests solely with the User.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot is not responsible for the suitability of the service to the User's specific needs, and the User must verify that the service suits its purposes before making a purchase. Use of the service is at the User's sole responsibility.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot does not provide legal, business or professional advice of any kind. Any decision the User makes based on use of the service is at its sole responsibility, and it should consult professional advisors as needed.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Connecting to Third-Party Platforms, Blocks and Account Restrictions</h3>
          <p className="TermOfUse-paragraph">
            Gambot provides a technological infrastructure that enables connecting to and using the services of Meta, WhatsApp and other third-party platforms. These services are managed by the platform providers and are subject to their terms, policies and enforcement mechanisms.
          </p>
          <p className="TermOfUse-paragraph">
            The User is aware and agrees that:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">
              Connecting a new or existing phone number, including connection using the Coexistence method, moving between providers, registering a number or changing settings in the business account, may be accompanied by checks, restrictions, suspensions or blocks by Meta.
            </li>
            <li className="TermOfUse-list-item">
              Blocks and restrictions may occur during the connection process, immediately after it, before the first message has been sent through Gambot, and even when the User believes it acted in accordance with Meta's policy.
            </li>
            <li className="TermOfUse-list-item">
              Gambot does not control Meta's decisions and does not guarantee approval of a business account, business verification, approval of a phone number, approval of templates, removal of blocks, or the continued availability of a WhatsApp account.
            </li>
            <li className="TermOfUse-list-item">
              Gambot's status as a Meta technology partner does not grant the User a right to preferential treatment, to the opening of service tickets, to the escalation of inquiries, or to a change of Meta's decisions.
            </li>
            <li className="TermOfUse-list-item">
              Gambot does not undertake to submit verification requests, appeals, support requests or requests to remove blocks on the User's behalf.
            </li>
            <li className="TermOfUse-list-item">
              To the maximum extent permitted by law, Gambot will not be liable for damage arising from a block, restriction, suspension or disconnection carried out by Meta or a third-party provider that does not result from a breach of duty by Gambot, including loss of revenue, loss of customers, loss of data, damage to reputation, shutdown of business activity, loss of access to the phone number, or the costs of moving to an alternative solution.
            </li>
            <li className="TermOfUse-list-item">
              It is the User's responsibility to assess the risks involved in connecting its business accounts, to keep appropriate backups, and to maintain alternative means of communication in accordance with the needs of the business.
            </li>
          </ul>
          <p className="TermOfUse-paragraph">
            The provisions of this section apply to all Users, including Users in a trial period, Users who connect independently, and Users who purchase guidance and onboarding services.
          </p>
          <p className="TermOfUse-paragraph">
            Nothing in the foregoing derogates from liability that cannot be limited or excluded by law.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Scope of Support Services</h3>
          <p className="TermOfUse-paragraph">
            Gambot's support services relate to the use of the Gambot system and to technical faults related to its operation, in accordance with the service plan purchased by the User.
          </p>
          <p className="TermOfUse-paragraph">
            Support services do not include ongoing handling of the User's Meta accounts, submitting business verification requests, handling blocks, filing appeals, recovering accounts, or managing correspondence with third-party providers.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot may, at its discretion and according to its capabilities, provide general guidance or offer paid guidance services, with no commitment to obtain a response or achieve a result from third-party providers.
          </p>
          <p className="TermOfUse-paragraph">
            Even the purchase of a plan that includes support or onboarding services does not grant the User a right to escalation of inquiries with Meta or a commitment to deal with its decisions.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Free Trial Period</h3>
          <p className="TermOfUse-paragraph">
            The free trial period will be one month (30 days).
          </p>
          <p className="TermOfUse-paragraph">
            The trial period is provided without a credit card, and in addition to its duration it is limited in total usage for the entire trial period (not per month), as detailed below:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Up to 100 responses by the AI bot to the Customer's end customers.</li>
            <li className="TermOfUse-list-item">Up to 150 new bot conversations (a bot run = one conversation; regular automations are not counted).</li>
            <li className="TermOfUse-list-item">Up to 300 broadcast (campaign) messages on WhatsApp.</li>
            <li className="TermOfUse-list-item">Up to 300 marketing broadcast messages by email.</li>
            <li className="TermOfUse-list-item">
              Up to 300 API / MCP credits (connecting external systems and AI agents). Credits are counted by messages only: a message sent through the API or MCP (text, template, or a link to a signature / form / document sent on WhatsApp) – one credit; an incoming message that Gambot forwards to the Customer's webhook address – a quarter of a credit; a message sent from the WhatsApp Business app that Gambot forwards to the Customer's webhook address (according to the events the Customer chose to receive) – a quarter of a credit; each recipient in a campaign triggered through the API – one credit. Reading data and changing settings (including AI settings, bots and templates) are not counted.
            </li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>Reaching a limit:</strong> When a limit is used up, the relevant feature stops until a payment method is added and a paid plan begins. In particular, once the 100 AI responses are used up, the AI bot stops answering the Customer's end customers (without any message to the end customers), and once the 150 bot conversations are used up, no new bot conversation will start (open conversations continue); a broadcast campaign will be cut to the remaining quantity and then blocked; and API / MCP calls that consume credits will be rejected until a payment method is arranged. Notifications sent to the account administrators by email and/or WhatsApp (for example at half of the AI-response quota and when it is exhausted) are provided as an additional service, and not receiving them does not release the Customer from the limits.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>Removal of the limits:</strong> Adding a payment method and starting a paid plan removes all trial limits at once, and the first charge will be made the next day. If a payment method is already saved on the account, using up the quota of AI responses, bot conversations or API / MCP credits will automatically move the account to a paid plan, and the payment method will be charged at that moment; the next charge date will be the same day of the following month. The same applies when a payment method is added after the quota has already been used up - it will be charged immediately and the account will be activated. If the credit card company declined the charge, the limit remains in effect until a valid payment method is added.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>First charge and no refund:</strong> A User who entered a payment method during the trial period will be charged automatically on the first charge date shown in the system (usually at the end of the trial period, or, as stated above, the day after starting a paid plan or at the moment the trial quota is used up). Anyone who does not wish to continue must cancel the subscription in the personal area before that date. A charge that has been made, including the first charge after the trial period, is non-refundable - for details see the
            <a href={paymentsHref} target="_blank" rel="noopener noreferrer" className="TermOfUse-link"> Payment Terms</a>.
          </p>
          <p className="TermOfUse-paragraph">
            A phone number or SIM purchased from Gambot is prepaid and has no trial period. Gambot may update the trial-period limits from time to time, in accordance with the section on changes to the Terms of Use.
          </p>
          <p className="TermOfUse-paragraph">
            After 21 days, the Customer will receive a daily notice that a payment method must be completed.
          </p>
          <p className="TermOfUse-paragraph">
            If 30 days have passed and no payment method has been completed, access to the system will be blocked.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">What Happens After the Trial Period?</h3>
          <p className="TermOfUse-paragraph">
            After the trial period, if the Customer has not completed a payment method, its access will be blocked and it will lose its data.
          </p>
          <p className="TermOfUse-paragraph">
            If the Customer has completed a payment method, it becomes a paying customer in accordance with the plan and usage selected.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Credit Policy for Significant Outages - SLA (Service Level Agreement)</h3>
          <p className="TermOfUse-paragraph">
            <strong>General principle:</strong> Gambot strives to provide a stable and available service to its Users. However, the User understands and agrees that the service is provided without a commitment to 100% availability, and that faults, disruptions, maintenance, upgrades and technical failures that may affect availability may occur.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>Definition of a "significant outage":</strong> A significant outage is defined as a continuous and complete service interruption (Downtime) of <strong>more than 24 consecutive hours</strong>, during which the User is entirely unable to access the system or use the core functions of the service (sending messages, managing campaigns, managing contacts). A significant outage does not include: partial faults, system slowdowns, unavailability of secondary features, planned maintenance, or faults caused by a third party (Meta, cloud providers, internet providers).
          </p>
          <p className="TermOfUse-paragraph">
            <strong>Eligibility for a credit:</strong> In the event of a significant outage that meets the definition above, and as a direct result of a fault that is solely Gambot's responsibility (and not force majeure, a third-party fault, or the User's action), the User will be entitled to a proportional credit according to the following table:
          </p>

          <table className="TermOfUse-table">
            <thead>
              <tr>
                <th>Outage duration (consecutive hours)</th>
                <th>Credit as a percentage of the monthly subscription fee</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to 24 hours</td>
                <td>0% (no credit)</td>
              </tr>
              <tr>
                <td>24.01 - 48 hours</td>
                <td>10%</td>
              </tr>
              <tr>
                <td>48.01 - 72 hours</td>
                <td>25%</td>
              </tr>
              <tr>
                <td>72.01 - 96 hours</td>
                <td>50%</td>
              </tr>
              <tr>
                <td>96.01 hours and above</td>
                <td>100% (full credit for the month of the outage)</td>
              </tr>
            </tbody>
          </table>

          <p className="TermOfUse-paragraph">
            <strong>Process for receiving a credit:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">The User must report the outage immediately to info@gambot.co.il, with a detailed description of the outage, the time it started, and relevant screenshots.</li>
            <li className="TermOfUse-list-item">Gambot will examine the report, verify the time of the outage in its logs, and determine whether the outage meets the criteria for a credit.</li>
            <li className="TermOfUse-list-item">Gambot's decision on eligibility for a credit, the amount of the credit, and the classification of the outage will be final and exclusive and is not subject to appeal.</li>
            <li className="TermOfUse-list-item">A credit, if approved, will be given in the form of a credit to the User's account or a reduction from future subscription fees, and no direct monetary refund will be given except in exceptional cases at Gambot's discretion.</li>
            <li className="TermOfUse-list-item">A request for a credit must be received within 7 business days of the end of the outage. Requests submitted later will not be handled.</li>
          </ul>

          <p className="TermOfUse-paragraph">
            <strong>Cases not eligible for a credit:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Faults caused by third parties: Meta, WhatsApp, cloud providers (Azure, AWS, Google Cloud), virtual-SIM providers, internet providers, DNS providers, CDN providers, or any other third party.</li>
            <li className="TermOfUse-list-item">Faults caused by force majeure: wars, terror attacks, natural disasters, external cyberattacks, strikes, epidemics, nationwide power/internet disruptions, or any event beyond Gambot's control.</li>
            <li className="TermOfUse-list-item">Planned maintenance or system updates of which advance notice was given (even if the notice was given at short notice).</li>
            <li className="TermOfUse-list-item">Faults caused by improper use by the User, breach of the Terms of Use, misuse, or an attack from an external source on the User's account.</li>
            <li className="TermOfUse-list-item">Partial faults in which some of the functions work and the User can continue to work partially.</li>
            <li className="TermOfUse-list-item">Slowdowns, poor performance, or service-quality faults that do not constitute a complete service interruption.</li>
            <li className="TermOfUse-list-item">Unavailability of secondary features, experimental (Beta) applications, or functions marked as "under development".</li>
            <li className="TermOfUse-list-item">Faults that the User did not report on time or did not cooperate in the investigation process.</li>
          </ul>

          <p className="TermOfUse-paragraph">
            <strong>Liability cap:</strong> The maximum credit a User may receive for outages in any calendar year (January-December) will not exceed an amount equal to <strong>3 months of subscription</strong> of the User. Any additional credit beyond that will be at Gambot's sole discretion.
          </p>

          <p className="TermOfUse-paragraph">
            <strong>Historical data:</strong> Gambot undertakes to keep historical data on service availability and to provide this information at the User's request (subject to identity verification). This data will serve as the basis for calculating credits.
          </p>

          <p className="TermOfUse-paragraph">
            <strong>Waiver of further claims:</strong> The User agrees that the credit under this policy is its sole and complete remedy for outages, and that it waives any further claim, demand or argument against Gambot for outages, including claims for compensation for indirect damages, loss of profits, loss of reputation, or any other damage.
          </p>
        </div>

      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Prohibited Uses and Usage Limits</h2>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Prohibited Uses</h3>
          <p className="TermOfUse-paragraph">
            The User undertakes not to use Gambot's services for any of the following purposes:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Unlawful activity: any use that violates a law, regulation or agreement, including sending content that infringes copyrights, trademarks, patents, trade secrets or other intellectual property rights.</li>
            <li className="TermOfUse-list-item">Spam and junk mail: sending unsolicited messages, mass mailing without consent, phishing, or any unlawful marketing activity.</li>
            <li className="TermOfUse-list-item">Fraud and deception: using the service to defraud consumers, sell counterfeit products, make misrepresentations, or engage in any misleading activity.</li>
            <li className="TermOfUse-list-item">Offensive content: sending content that is racist, insulting, threatening, pornographic, violent, or that encourages hatred, discrimination or harm to others.</li>
            <li className="TermOfUse-list-item">Cyberattacks: attempting to break into, damage or disrupt the system, extract information without authorization, upload malware, or perform reverse engineering, decompiling or disassembly of the code.</li>
            <li className="TermOfUse-list-item">Automated use: using bots, scripts or automated tools not expressly approved by Gambot (other than the Botomations built into the platform).</li>
            <li className="TermOfUse-list-item">Copying the service: creating a competing service, copying functionality, "stealing" ideas, or any attempt to replicate the platform.</li>
            <li className="TermOfUse-list-item">Use that violates platform terms: any use that violates the terms of use and policies of WhatsApp Business, Facebook Messenger, Instagram, TikTok, Google or Microsoft, Meta's commerce policy, or other guidelines of third parties.</li>
            <li className="TermOfUse-list-item">Covert recording or eavesdropping, tracking a person without their knowledge, or using artificial intelligence to impersonate a person, to mislead, or for unlawful activity.</li>
            <li className="TermOfUse-list-item">Abuse: deliberately overloading the servers, attempting to "break" the system, exploiting bugs for one's own benefit, or any activity that harms the service or other Users.</li>
            <li className="TermOfUse-list-item">Selling access: selling, renting or transferring account access to other Users without Gambot's express approval.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>A breach of this section may lead to immediate blocking of the account without a refund, and to legal action.</strong>
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Usage Limits and Quantities</h3>
          <p className="TermOfUse-paragraph">
            Each subscription plan includes specific usage limits (number of messages, number of contacts, number of system users, storage volume, etc.). These limits are detailed on the pricing page of the website and may change from time to time.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot may limit, slow down or suspend the service if the User exceeds the limits, if its use harms the performance of the service for other Users, or if the User engages in "excessive use" (Abuse) that is not consistent with the fair-use policy.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot reserves the right to change the limits at any time, including reducing limits in existing plans, subject to 30 days' prior notice (except in urgent cases of abuse).
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Monitoring and Enforcement</h3>
          <p className="TermOfUse-paragraph">
            Gambot may monitor use of the service, review content, messages and APIs, and take enforcement action (including blocking Users, deleting content, restricting access) in the event of a breach of these Terms of Use.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot is not obligated to monitor content, but may do so at its sole discretion. Gambot is not responsible for content that Users upload or send through the platform.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Account Cancellation and Service Suspension</h2>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Gambot's Right to Cancel or Suspend</h3>
          <p className="TermOfUse-paragraph">
            Gambot may cancel, suspend, restrict or block access to the User's account in any of the following cases, without prior notice and without a refund:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Breach of these Terms of Use or of any other agreement with Gambot.</li>
            <li className="TermOfUse-list-item">Abuse, unlawful use, or use that infringes the rights of third parties.</li>
            <li className="TermOfUse-list-item">Failure to pay the subscription fees on time, or a failed charge for more than 14 days.</li>
            <li className="TermOfUse-list-item">Reasonable suspicion of fraud, a false identity, or suspicious activity.</li>
            <li className="TermOfUse-list-item">A request or order from a competent authority (police, court, government authority).</li>
            <li className="TermOfUse-list-item">A breach of Meta/WhatsApp policy that causes the User's phone number to be blocked or damages Gambot's reputation.</li>
            <li className="TermOfUse-list-item">A risk to the security of the system, other Users, or the data.</li>
            <li className="TermOfUse-list-item">Any other case that, in Gambot's sole discretion, justifies cancellation or suspension.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            In the event of account cancellation, the User will not be entitled to a refund for the remaining subscription period, unless Gambot decides otherwise at its sole discretion.
          </p>
          <p className="TermOfUse-paragraph">
            Gambot may delete all of the User's data, messages, contacts and files 30 days after the account is cancelled, and will not be responsible for the loss of the data.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Cancellation by the User</h3>
          <p className="TermOfUse-paragraph">
            The User may cancel the subscription at any time, <strong>only through the personal area</strong> of the system: Settings → Plan Settings → "Cancel subscription". A cancellation request sent in any other way (email, WhatsApp, phone, a message to support, etc.) is not considered a subscription cancellation and will not stop billing. The cancellation will take effect at the end of the current billing period (the end of the month or the end of the year, depending on the subscription type), and until then the cancellation can be reversed from the same place.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>Account disconnection:</strong> At the end of the subscription period, and upon cancellation or suspension of the account by Gambot, the account is disconnected. From the moment of disconnection, no further messages will be sent from the account (WhatsApp, SMS and email, including bots, automations, campaigns and AI replies), the API and MCP will stop working, no events will be forwarded to the User's webhook address, and login to the system (website and app) will be blocked.
          </p>
          <p className="TermOfUse-paragraph">
            No refund will be given for a subscription period that has already been paid, even if the User stops using the service before the end of the period.
          </p>
          <p className="TermOfUse-paragraph">
            After cancellation, the User will be responsible for downloading and backing up all of its data before it is deleted. Gambot is not obligated to retain data after the subscription is cancelled.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Data Deletion Requests</h3>
          <p className="TermOfUse-paragraph">
            Each business account is entitled to one request for a bulk deletion of the account data at no additional charge during the entire period of the engagement with Gambot, regardless of the number of users, connected numbers or changes of subscription plan.
          </p>
          <p className="TermOfUse-paragraph">
            The service does not include ongoing or individual manual deletion of messages, conversations, contacts, files or records on demand.
          </p>
          <p className="TermOfUse-paragraph">
            Additional requests for operational deletion will be reviewed according to technical feasibility and Gambot's discretion, and may involve an additional charge.
          </p>
          <p className="TermOfUse-paragraph">
            Deleting data from the Gambot system does not guarantee its deletion from Meta's systems, from the User's devices or from third-party systems.
          </p>
          <p className="TermOfUse-paragraph">
            Nothing in the foregoing limits deletion rights or obligations that apply to Gambot under the provisions of law.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Changes to Prices, the Service and the Terms of Use</h2>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Price Changes</h3>
          <p className="TermOfUse-paragraph">
            Gambot may change subscription prices at any time. Price changes will take effect at the start of the next billing period for existing Users (after the end of the current subscription - monthly or annual).
          </p>
          <p className="TermOfUse-paragraph">
            Gambot will send notice of a price change at least 30 days in advance to the User's registered email address. If the User does not agree to the price change, it may cancel the subscription before the new billing period begins.
          </p>
          <p className="TermOfUse-paragraph">
            Continued use of the service after the price change takes effect constitutes agreement to the new rate.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Service Changes</h3>
          <p className="TermOfUse-paragraph">
            Gambot may change, add, remove or upgrade any feature, function or option in the service at any time without prior notice. These changes may include:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">Removal of existing features that were not found useful or that caused load on the system.</li>
            <li className="TermOfUse-list-item">Changes to the user interface, design or user experience.</li>
            <li className="TermOfUse-list-item">Changes to the pricing structure or the plans, or the inclusion / removal of features in certain plans.</li>
            <li className="TermOfUse-list-item">Changes to the technology, cloud providers or infrastructure of the platform.</li>
            <li className="TermOfUse-list-item">Changes to usage limits, quantities or terms of use.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            Gambot will make reasonable efforts to give advance notice of significant changes, but is not obligated to do so. The User agrees that use of the service is subject to these changes.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">Changes to the Terms of Use</h3>
          <p className="TermOfUse-paragraph">
            Gambot may update and change these Terms of Use at any time. An updated version of the Terms of Use will be published on the website, and the date of the last update will be stated at the top of the document.
          </p>
          <p className="TermOfUse-paragraph">
            Continued use of the service after updated Terms of Use are published constitutes agreement to the new terms. If the User does not agree to the changes, it must stop using the service and cancel the subscription.
          </p>
          <p className="TermOfUse-paragraph">
            It is the User's responsibility to review the Terms of Use from time to time and keep up to date with changes.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">Extended Legal Provisions</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            <strong>Full indemnification</strong> – The User undertakes to indemnify, defend and compensate Gambot, its owner, managers, employees, representatives, business partners, and anyone acting on its behalf (hereinafter: <strong>"the Indemnified Parties"</strong>) against any claim, demand, legal proceeding, judgment, damage, loss, fine, penalty, cost and expense (including attorney's fees and court costs) caused to the Indemnified Parties as a result of: (a) the User's use of the service; (b) breach of these Terms of Use; (c) infringement of third-party rights; (d) content that the User sent, uploaded or published; (e) unlawful or harmful activity of the User; (f) any third-party claim against Gambot arising from the User's actions.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Absolute limitation of liability</strong> – To the maximum extent permitted by law, Gambot and all of the Indemnified Parties will not bear any liability for any direct, indirect, incidental, consequential, special, punitive or exemplary damages, including (but not limited to): loss of profits, loss of revenue, loss of goodwill, loss of data, loss of business opportunity, costs of purchasing substitute products or services, business interruption, disruption of computer systems, cyber damages, damages arising from hackers or malicious attacks, damages arising from bugs, glitches or technical faults, damages arising from third parties, damages caused to the User's customers, and general damages of any kind - and all of the above whether or not Gambot was warned of the possibility of such damages.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Overall liability cap</strong> – In the event that a court determines that Gambot is liable for any damage, Gambot's total aggregate liability, under any cause of action and any legal theory (contract, tort, negligence, strict liability, or otherwise), will not exceed <strong>the amount the User paid to Gambot during the 3 months preceding the event that gave rise to the claim, or NIS 1,000, whichever is lower</strong>.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Intellectual property rights - full ownership</strong> – All intellectual property rights in the platform, the service, the source code, the design, the logos, the trademarks, the databases, the content, the documentation, the guides, the images, the graphics, and any other material related to Gambot are the exclusive property of Gambot (or of its licensors). The User does not acquire any ownership right in the system, only a limited license of use as set out in this Agreement. Any use of these materials without Gambot's express written approval is strictly prohibited. The User may not: copy, duplicate, distribute, sell, lease, transfer, modify, create derivative works, reverse engineer, disassemble, or attempt to extract source code from the platform.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Rights in User data</strong> – The User retains ownership of the data it uploads to the platform (contacts, messages, files). However, by uploading this data, the User grants Gambot a worldwide, unlimited, royalty-free, irrevocable and transferable license to use this data for the purposes of: providing the service, improving the service, analytics and statistical data, security and fraud prevention, compliance with legal requirements, and general use of anonymous and aggregated (non-identified) data for research, development and marketing purposes. Notwithstanding the foregoing, this license does not apply to the content of messages, conversations and recordings, contacts, or data received from Google, Microsoft or Meta: these will be used solely to provide the service to the customer as detailed in the Privacy Policy, and not for advertising, marketing, or training artificial-intelligence or machine-learning models.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Data backup</strong> – Gambot performs periodic backups of the data in the system for recovery in the event of a fault. However, Gambot does not undertake to keep backups permanently, and is not responsible for loss of data for any reason (including technical faults, cyberattacks, or accidental deletion). The User must independently and regularly back up the data that is important to it by exporting to Excel files or by any other backup tool provided by Gambot or by a third party.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Governing law and jurisdiction</strong> – This Agreement is governed solely by the laws of the State of Israel, without application of international conflict-of-laws rules. Exclusive jurisdiction to decide any dispute relating to this Agreement will lie with the competent courts in the Sharon region, Israel (Central District). The User irrevocably agrees to this jurisdiction and waives any claim of an inconvenient forum (Forum Non Conveniens).
          </li>
          <li className="TermOfUse-list-item">
            <strong>Full compliance with laws and regulations</strong> – The User declares and undertakes that it, and every user on behalf of its organization, will comply with all relevant laws, statutes, regulations, orders and guidelines, including (but not limited to): privacy protection laws (GDPR, the Israeli Protection of Privacy Law), marketing communications laws, consumer protection laws, copyright and intellectual property laws, the Prohibition of Defamation Law, anti-fraud laws, and international export controls and sanctions regulations. The User undertakes not to take any action that would violate the laws of the State of Israel, not to send messages to countries with which Israel prohibits contact, and not to use the service for purposes that may harm national security, public order, or public safety.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Force Majeure</strong> – Neither party will be liable for a breach of, or a delay in performing, its obligations under this Agreement if the breach or delay was caused by "force majeure". Force majeure is defined as any event or circumstance beyond a party's reasonable control, including (but not limited to): wars, hostilities, terror attacks, natural disasters, earthquakes, floods, fires, epidemics, pandemics, viruses, orders of an authority, government orders, lockdowns, strikes, nationwide power outages, cyberattacks directed against national infrastructure, cyber warfare, outages of major internet providers, and outages of cloud services (AWS, Azure, Google Cloud). In the event of force majeure, the affected party will notify the other party as soon as possible and will make reasonable efforts to overcome the circumstances.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Severability</strong> – If a court or competent authority determines that any provision of this Agreement is invalid, unlawful or unenforceable, that provision will be deemed severed from the Agreement, and the remaining provisions will continue in full force and effect. The invalid provision will be replaced by a valid provision that is as close as possible to the original intent of the parties.
          </li>
          <li className="TermOfUse-list-item">
            <strong>No Waiver</strong> – Failure to enforce, or delay in enforcing, any right or provision of this Agreement will not constitute a waiver of that right or provision. A waiver of a particular breach will not constitute a waiver of future breaches. Any waiver must be made in writing and signed by an authorized representative of Gambot.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Assignment of rights</strong> – The User may not transfer, assign or convey its rights or obligations under this Agreement to a third party without Gambot's express written approval. Gambot may transfer, assign or convey its rights and obligations to any third party (including in the context of a merger, acquisition, sale of assets or reorganization) without the User's approval. In any such transfer, Gambot will notify the User by email or by a notice on the website.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Entire Agreement</strong> – This Agreement, together with the Privacy Policy, the Payment Terms, and additional documents expressly referred to in them, constitutes the entire and exclusive agreement between the User and Gambot regarding the service, and supersedes any prior agreement, understanding, representation or undertaking (whether oral or written). Any change or amendment to this Agreement will be valid only if made in writing and signed by an authorized representative of Gambot.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Shortened limitation period</strong> – Notwithstanding any law to the contrary, the User agrees that any claim or cause of action against Gambot arising from this Agreement or from use of the service must be filed within <strong>12 months</strong> of the date on which the event giving rise to the cause of action occurred, or within 12 months of the date on which the User knew or should have known of the event, whichever is earlier. After this period, any claim will be deemed time-barred and may not be filed.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Class Action Waiver</strong> – The User agrees that any legal proceeding will be conducted on an individual basis only, and waives the right to file or join a class action, a group action, or any consolidated legal proceeding on behalf of a group or the public. Any proceeding will be conducted individually between the specific User and Gambot only.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Arbitration</strong> – Any dispute arising from or relating to this Agreement will be resolved by binding arbitration under the arbitration rules of the Israel Bar Association, before a single arbitrator chosen with the agreement of both parties (and, absent agreement, appointed by the Chair of the Israel Bar Association). The arbitration will be held in Hebrew, in Israel, and the arbitrator's decision will be final and binding. This section does not prevent Gambot from seeking interim relief or an injunction in court in urgent cases.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Language</strong> – This Agreement was written in Hebrew. In the event of translation into other languages, the Hebrew version will prevail in any case of conflict or inconsistency.
          </li>
          <li className="TermOfUse-list-item">
            <strong>Contact with Gambot</strong> – Any official or legal notice to Gambot must be sent to: info@gambot.co.il, with a copy to the registered mailing address of the Company (if provided). Notices to the User will be sent to the email address registered on the account and will be deemed delivered within 24 hours of being sent.
          </li>
        </ul>
      </section>
      <section className="TermOfUse-privacy-section">
        <h2 className="TermOfUse-privacy-header">Privacy Terms</h2>

        <p className="TermOfUse-privacy-paragraph">
          Full details on the collection and use of information, sub-processors, retention and deletion appear in the <a href="https://gambot.co.il/privacy/en/" className="TermOfUse-link">Privacy Policy</a>, and deletion requests can be submitted through the <a href="https://gambot.co.il/data-deletion/" className="TermOfUse-link">Data Deletion</a> page. In the event of a conflict regarding the processing of personal data, the Privacy Policy and the section "Processing of Personal Data - Roles of the Parties" prevail.
        </p>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Collection and Use of Personal Data</h3>
          <p className="TermOfUse-privacy-paragraph">
            Nir Segas and Gambot collect personal data of Users for the purpose of providing the services. This data may include contact details, information about activities on the platform, and information about the use of the services (such as messages sent, payment information, and more).
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Use of Data</h3>
          <p className="TermOfUse-privacy-paragraph">
            This data may be used to improve the services, to update Users on changes to the services, for technical support, to optimize the services, and for general communication with Users.
            In addition, the data may be stored in the systems of third parties (such as cloud services), for which responsibility does not lie with Gambot.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Confidentiality</h3>
          <p className="TermOfUse-privacy-paragraph">
            Gambot undertakes to keep Users' personal data confidential and to take all required steps to protect it; however, absolute security of the data cannot be guaranteed.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Sharing with Third Parties</h3>
          <p className="TermOfUse-privacy-paragraph">
            In certain cases, Gambot may share data with third parties for the purpose of providing services (such as cloud service providers, technical support, virtual-SIM providers, and more).
            Sharing will be carried out in accordance with these terms and as needed to provide the services, and the data will not be handed over to third parties for marketing purposes.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Use of Cookies</h3>
          <p className="TermOfUse-privacy-paragraph">
            Gambot may use cookies to improve the user experience. Cookies are used to collect information about interaction with the platform and to improve the service.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">Changes to the Policy</h3>
          <p className="TermOfUse-privacy-paragraph">
            Gambot reserves the right to change the Terms of Use and the Privacy Policy at any time. Any change will take effect once the User continues to use the services after the changes are published.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">For More Information</h3>
          <p className="TermOfUse-privacy-paragraph">
            For more details about the use of data, or to exercise your rights under the Protection of Privacy Law, please contact Gambot by email:
            <a href="mailto:info@gambot.co.il" className="TermOfUse-link"> info@gambot.co.il</a>.
          </p>
        </div>
      </section>
    </LegalPage>
  );
};

export default TermOfUseEN;

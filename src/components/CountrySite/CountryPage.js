import {
  EnPage, Hero, Section, Grid, Card, Faq, DataTable, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { IntlPageView, IntlSignupCta, IntlLinkCta } from '@/components/IntlSite/IntlClient';
import { getContent, fill } from '@/lib/intlSite/content';
import { INTL_ORIGIN, SITE_ORIGIN, SITE_NAME, OG_IMAGE } from '@/lib/enSite/site';
import {
  USD_PLANS, INCLUDED_ROWS, SIM_MONTHLY_USD, formatUsd, annualMonthlyDisplayUsd,
} from '@/lib/pricing/usdPlans';
import { MARKETS, META_PRICING_URL, marketAlternates } from '@/lib/countries/markets';
import { COUNTRY_GUIDES } from '@/lib/countries/guides';
import { BROADCAST_CONTENT } from '@/lib/intlBroadcast/content';

/** Labels shared by the markets of one language. Country-specific copy lives in lib/countries/markets.js. */
const UI = {
  en: {
    ogLocale: 'en_US', home: 'Home', whyTitle: 'Why businesses choose Gambot', pricingPath: '/en/pricing/', seePricing: 'See pricing', trial: 'Start free trial', partner: 'Official Meta Partner',
    trialTerms: '30-day free trial with no credit card if you connect a number you already own or use WhatsApp Coexistence. A new number bought from Gambot is prepaid and has no trial.',
    metaFees: 'WhatsApp message fees are charged by Meta directly to the payment method you add in your own Meta Business account. They are separate from your Gambot plan.',
    usesTitle: 'What businesses use it for', plansTitle: 'Plans in US dollars', perMonth: 'per month', annual: 'About {amt} per month billed yearly',
    conversations: 'conversations per month', users: 'team users', approx: 'About {amt}', billed: 'Gambot charges in US dollars. Your card issuer may convert the amount and add fees.',
    ratesTitle: 'Meta message rates for {dial} numbers', category: 'Message category', perMessage: 'USD per delivered message', perThousand: 'USD per 1,000',
    marketing: 'Marketing', utility: 'Utility', changed: 'Changed on 1 January 2027: check Meta’s rate card',
    ratesNote: 'From Gambot’s copy of Meta’s rate card, updated 1 January 2027. Meta changes rates from time to time; confirm the current figure on Meta’s pricing page.',
    ratesLink: 'Meta’s pricing page', faqTitle: 'Common questions', ctaTitle: 'Try it with your own number',
    faq: [
      { q: 'Which languages are supported?', a: 'The AI replies in all languages. Human support is in English, and if needed we will try to translate for you.' },
      { q: 'Can I keep using the WhatsApp Business app?', a: 'With WhatsApp Coexistence the same number can work in the WhatsApp Business app and in Gambot. Meta decides availability, and it is confirmed when you connect your number.' },
      { q: 'What do I pay in total?', a: 'Your Gambot plan, plus Meta’s fee for the messages you send. {metaFees}' },
      { q: 'Is there a free trial?', a: '{trialTerms}' },
      { q: 'Can I get a new number?', a: 'You can buy one from Gambot for {sim} per month, prepaid. Availability for your country is shown during sign-up.' },
    ],
  },
  es: {
    ogLocale: 'es_ES', whyTitle: 'Por qué elegir Gambot', guidesTitle: 'Guías para México', usesTitle: 'Para qué lo usan las empresas', plansTitle: 'Planes en dólares estadounidenses', perMonth: 'al mes',
    annual: 'Unos {amt} al mes con facturación anual', conversations: 'conversaciones al mes', users: 'usuarios del equipo', approx: 'Aprox. {amt}',
    billed: 'Gambot cobra en dólares estadounidenses. El emisor de tu tarjeta puede convertir el importe y añadir comisiones.',
    ratesTitle: 'Tarifas de Meta para números {dial}', category: 'Categoría del mensaje', perMessage: 'USD por mensaje entregado', perThousand: 'USD por 1.000',
    marketing: 'Marketing', utility: 'Utilidad', changed: 'Cambió el 1 de enero de 2027: consulta la tarifa de Meta',
    ratesNote: 'Según la copia de Gambot de las tarifas de Meta, actualizada el 1 de enero de 2027. Meta cambia sus tarifas; confirma la cifra vigente en su página de precios.',
    ratesLink: 'Página de precios de Meta', ctaTitle: 'Pruébalo con tu propio número',
    faq: [
      { q: '¿Qué idiomas admite?', a: 'La IA responde en todos los idiomas. La atención humana es en inglés y, si hace falta, intentaremos traducirte.' },
      { q: '¿Puedo seguir usando la app WhatsApp Business?', a: 'Con WhatsApp Coexistence el mismo número puede funcionar en la app WhatsApp Business y en Gambot. La disponibilidad la decide Meta y se confirma al conectar tu número.' },
      { q: '¿Cuánto pago en total?', a: 'Tu plan de Gambot más la tarifa de Meta por los mensajes que envíes. {metaFees}' },
      { q: '¿Hay prueba gratuita?', a: '{trialTerms}' },
      { q: '¿Puedo obtener un número nuevo?', a: '{numberNote}' },
    ],
  },
  pt: {
    ogLocale: 'pt_BR', whyTitle: 'Por que escolher a Gambot', usesTitle: 'Para que as empresas usam', plansTitle: 'Planos em dólares americanos', perMonth: 'por mês',
    annual: 'Cerca de {amt} por mês no plano anual', conversations: 'conversas por mês', users: 'usuários da equipe', approx: 'Cerca de {amt}',
    billed: 'A Gambot cobra em dólares americanos. O emissor do seu cartão pode converter o valor e acrescentar impostos e tarifas.',
    ratesTitle: 'Tarifas da Meta para números {dial}', category: 'Categoria da mensagem', perMessage: 'USD por mensagem entregue', perThousand: 'USD por 1.000',
    marketing: 'Marketing', utility: 'Utilidade', changed: '',
    ratesNote: 'Segundo a cópia da Gambot da tabela da Meta, atualizada em 1º de janeiro de 2027. A Meta também publica uma tabela em reais e anunciou a migração da cobrança para BRL até 30 de junho de 2027; confirme a moeda e o valor na página de preços da Meta.',
    ratesLink: 'Página de preços da Meta', ctaTitle: 'Teste com o seu próprio número',
    faq: [
      { q: 'Quais idiomas são atendidos?', a: 'A IA responde em todos os idiomas. O atendimento humano é em inglês e, se necessário, tentaremos traduzir para você.' },
      { q: 'Posso continuar usando o app WhatsApp Business?', a: 'Com o WhatsApp Coexistence, o mesmo número pode funcionar no app WhatsApp Business e na Gambot. A disponibilidade é definida pela Meta e confirmada quando você conecta o número.' },
      { q: 'Quanto pago no total?', a: 'O seu plano da Gambot mais a tarifa da Meta pelas mensagens enviadas. {metaFees}' },
      { q: 'Existe teste gratuito?', a: '{trialTerms}' },
      { q: 'Posso ter um número novo?', a: '{numberNote}' },
    ],
  },
  ar: {
    ogLocale: 'ar_AR', whyTitle: 'لماذا تختار الشركات Gambot', usesTitle: 'فيم تستخدمه الشركات', plansTitle: 'الخطط بالدولار الأمريكي', perMonth: 'شهرياً',
    annual: 'نحو {amt} شهرياً عند الدفع السنوي', conversations: 'محادثة شهرياً', users: 'مستخدمين في الفريق', approx: 'نحو {amt}',
    billed: 'تحصّل Gambot المبلغ بالدولار الأمريكي. قد يحوّله مُصدر بطاقتك ويضيف رسوماً.',
    ratesTitle: 'أسعار Meta للأرقام {dial}', category: 'فئة الرسالة', perMessage: 'دولار لكل رسالة مسلَّمة', perThousand: 'دولار لكل 1,000',
    marketing: 'تسويق', utility: 'خدمية (Utility)', changed: '',
    ratesNote: 'وفق نسخة Gambot من جدول أسعار Meta المحدَّثة في 1 يناير 2027. تغيّر Meta أسعارها من وقت لآخر، فتأكد من السعر الحالي في صفحة أسعارها.',
    ratesLink: 'صفحة أسعار Meta', ctaTitle: 'جرّبه برقمك',
    faq: [
      { q: 'ما اللغات المدعومة؟', a: 'يرد الذكاء الاصطناعي بجميع اللغات. الدعم البشري باللغة الإنجليزية، وعند الحاجة سنحاول الترجمة لك.' },
      { q: 'هل يمكنني الاستمرار في استخدام تطبيق WhatsApp Business؟', a: 'مع WhatsApp Coexistence يمكن للرقم نفسه أن يعمل في تطبيق WhatsApp Business وفي Gambot. التوفر تحدده Meta ويتأكد عند ربط رقمك.' },
      { q: 'كم أدفع إجمالاً؟', a: 'خطة Gambot إضافةً إلى رسوم Meta على الرسائل التي ترسلها. {metaFees}' },
      { q: 'هل توجد فترة تجريبية مجانية؟', a: '{trialTerms}' },
      { q: 'هل يمكنني الحصول على رقم جديد؟', a: '{numberNote}' },
    ],
  },
};

/** es / pt / ar reuse the approved trial, Meta-fee and number texts of the translated site. */
function strings(lang) {
  if (lang === 'en') return UI.en;
  const c = getContent(lang);
  return {
    ...UI[lang],
    home: c.ui.home,
    trial: c.ui.trial,
    seePricing: c.home.seePricing,
    partner: c.common.officialPartner,
    trialTerms: c.common.trialTerms,
    metaFees: c.common.metaFees,
    numberNote: fill(c.common.numberNote, { sim: formatUsd(SIM_MONTHLY_USD) }),
    faqTitle: c.home.faqTitle,
    pricingPath: `/${lang}/pricing/`,
  };
}

export function countryMetadata(slug) {
  const m = MARKETS[slug];
  const url = `${INTL_ORIGIN}${m.path}`;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: url, languages: marketAlternates(INTL_ORIGIN) },
    openGraph: {
      title: m.title, description: m.description, url, siteName: SITE_NAME, locale: strings(m.lang).ogLocale, type: 'website',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [OG_IMAGE] },
  };
}

export default function CountryPage({ slug }) {
  const m = MARKETS[slug];
  const { lang } = m;
  const t = strings(lang);
  const en = lang === 'en';
  const url = `${INTL_ORIGIN}${m.path}`;
  const vars = { ...t, sim: formatUsd(SIM_MONTHLY_USD), dial: m.dial };
  const faq = t.faq.map((f) => ({ q: f.q, a: fill(f.a, vars) }));
  const crumbs = [{ name: t.home, path: en ? '/en/' : `/${lang}/` }, { name: m.name, path: m.path }];
  const usd4 = (n) => `$${n.toFixed(4)}`;
  const rateRow = (label, rate) => (rate === null ? [label, t.changed, '—'] : [label, usd4(rate), `$${(rate * 1000).toFixed(2)}`]);

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title, description: m.description, inLanguage: m.locale,
      about: { '@type': 'Country', name: m.name, identifier: m.iso },
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    breadcrumbJsonLd(crumbs),
    {
      '@context': 'https://schema.org', '@type': 'Service', name: m.h1, serviceType: 'WhatsApp Business platform', provider: { '@id': `${SITE_ORIGIN}/#organization` },
      areaServed: { '@type': 'Country', name: m.name },
      offers: {
        '@type': 'AggregateOffer', priceCurrency: 'USD', offerCount: USD_PLANS.length,
        lowPrice: Math.min(...USD_PLANS.map((p) => p.monthly)), highPrice: Math.max(...USD_PLANS.map((p) => p.monthly)),
      },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  const signup = (placement) => (en
    ? <SignupCta placement={placement} path={m.path}>{t.trial}</SignupCta>
    : <IntlSignupCta lang={lang} page={slug} placement={placement}>{t.trial}</IntlSignupCta>);
  const pricingLink = (placement) => (en
    ? <LinkCta href={t.pricingPath} placement={placement} path={m.path} destination="pricing">{t.seePricing}</LinkCta>
    : <IntlLinkCta lang={lang} page={slug} href={t.pricingPath} placement={placement} destination="pricing">{t.seePricing}</IntlLinkCta>);

  return (
    <EnPage path={m.path} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} skipPageView={!en} jsonLd={jsonLd}>
      {en ? null : <IntlPageView lang={lang} page={slug} />}
      <Hero
        breadcrumbs={crumbs}
        eyebrow={t.partner}
        title={m.h1}
        lead={m.lead}
        actions={<>{signup('hero')}{pricingLink('hero')}</>}
        note={t.trialTerms}
      />

      <Section tone="tint" title={t.usesTitle}>
        <Grid cols={3}>
          {m.useCases.map((u) => <Card key={u.title} title={u.title}>{u.text}</Card>)}
        </Grid>
      </Section>

      <Section title={t.whyTitle}>
        <Grid cols={4}>
          {m.why.map((w) => <Card key={w.title} title={w.title}>{w.text.replace('{from}', String(Math.min(...USD_PLANS.map((p) => p.monthly))))}</Card>)}
        </Grid>
        <p><a href="/whatsapp-mcp/">WhatsApp MCP</a> · <a href={`/developers/?lang=${lang}`}>API</a></p>
      </Section>

      {COUNTRY_GUIDES[slug] ? (
        <Section title={t.guidesTitle} narrow>
          <ul>
            {COUNTRY_GUIDES[slug].map((g) => (
              <li key={g.slug}><IntlLinkCta lang={lang} page={slug} href={`${m.path}${g.slug}/`} placement="guides" destination={g.slug}>{g.h1}</IntlLinkCta></li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section narrow>
        <p><a href={`/${lang}/one-time-broadcast/`}>{BROADCAST_CONTENT[lang].h1}</a></p>
      </Section>

      <Section title={t.plansTitle} intro={t.billed}>
        <Grid cols={3}>
          {USD_PLANS.map((p) => (
            <Card key={p.id} title={p.name}>
              <p><strong>{formatUsd(p.monthly)}</strong> {t.perMonth}</p>
              {m.peg ? <p>{fill(t.approx, { amt: `${Math.round(p.monthly * m.peg.perUsd)} ${m.peg.code}` })} {t.perMonth}</p> : null}
              <p>{fill(t.annual, { amt: formatUsd(annualMonthlyDisplayUsd(p.monthly)) })}</p>
              <p>
                {INCLUDED_ROWS[0].values[USD_PLANS.indexOf(p)]} {t.conversations} · {INCLUDED_ROWS[7].values[USD_PLANS.indexOf(p)]} {t.users}
              </p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section tone="tint" title={fill(t.ratesTitle, vars)} intro={t.metaFees} narrow>
        <DataTable
          columns={[t.category, t.perMessage, t.perThousand]}
          rows={[rateRow(t.marketing, m.rates.marketing), rateRow(t.utility, m.rates.utility)]}
          note={t.ratesNote}
        />
        <p className={enStyles.verified}><a href={META_PRICING_URL} rel="noopener noreferrer" target="_blank">{t.ratesLink}</a></p>
      </Section>

      <Section title={t.faqTitle || 'Common questions'} narrow>
        <Faq items={faq} />
      </Section>

      <section className={enStyles.ctaBand}>
        <div className={enStyles.wrap}>
          <h2 className={enStyles.h2}>{t.ctaTitle}</h2>
          <p>{t.trialTerms}</p>
          <div className={enStyles.actions}>{signup('band')}{pricingLink('band')}</div>
        </div>
      </section>
    </EnPage>
  );
}

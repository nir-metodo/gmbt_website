/**
 * Country landing pages (one per target market). One entry = one page; rendered by components/CountrySite/CountryPage.js.
 *
 * rates: USD per delivered message to numbers of that country, copied from components/Pricing/MetaPricingTable.js
 * ("Updated January 1, 2027"). scripts/check-country-pages.js fails when they disagree. utility: null = an announced change the table
 * does not contain yet, so no figure is printed.
 * No imports: scripts load this file directly. Do not add claims (support language, local billing, certifications)
 * that are not verified in the product.
 */
export const META_PRICING_URL = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing';

export const MARKETS = {
  mexico: {
    why: [
      { title: "Interfaz en español", text: "La aplicación web está disponible en español. Algunas pantallas todavía aparecen en inglés y la app móvil no está en español." },
      { title: "API y agentes de IA", text: "API REST, webhooks y servidor MCP para que tu sistema o tu agente envíen desde el mismo número." },
      { title: "Precios publicados", text: "Los planes empiezan en US${from} al mes y se publica lo que incluye cada uno. Las tarifas de Meta van aparte." },
      { title: "Acceso oficial", text: "Gambot es Official Meta Partner y usa la API de WhatsApp Business. Sin sesiones por código QR." },
    ],
    lang: 'es', locale: 'es-MX', path: '/es/mexico/', iso: 'MX', dial: '+52',
    rates: { marketing: 0.0397, utility: 0.0085 },
    name: 'México',
    title: 'API de WhatsApp Business para empresas en México | Gambot',
    description: 'Bandeja compartida, difusiones y bots sobre la API oficial de WhatsApp Business para empresas en México. Tarifas de Meta a +52 y planes en USD.',
    h1: 'WhatsApp Business API para empresas en México',
    lead: 'Atiende en equipo los chats de tus clientes, envía campañas con plantillas aprobadas por Meta y automatiza respuestas con bots o un agente de IA.',
    useCases: [
      { title: 'Ventas por chat', text: 'Recibe los leads de anuncios Click-to-WhatsApp y de páginas de destino, asigna cada conversación a un vendedor y sigue su avance en un embudo.' },
      { title: 'Citas y recordatorios', text: 'Clínicas, salones y talleres pueden dejar que el cliente reserve por WhatsApp y reciba confirmaciones y recordatorios automáticos.' },
      { title: 'Campañas a tus clientes', text: 'Envía promociones a contactos que aceptaron recibirlas, con plantillas aprobadas, programación y resultados por campaña.' },
    ],
  },
  colombia: {
    why: [
      { title: "Interfaz en español", text: "La aplicación web está disponible en español. Algunas pantallas todavía aparecen en inglés y la app móvil no está en español." },
      { title: "API y agentes de IA", text: "API REST, webhooks y servidor MCP para que tu sistema o tu agente envíen desde el mismo número." },
      { title: "Precios publicados", text: "Los planes empiezan en US${from} al mes y se publica lo que incluye cada uno. Las tarifas de Meta van aparte." },
      { title: "Acceso oficial", text: "Gambot es Official Meta Partner y usa la API de WhatsApp Business. Sin sesiones por código QR." },
    ],
    lang: 'es', locale: 'es-CO', path: '/es/colombia/', iso: 'CO', dial: '+57',
    rates: { marketing: 0.0125, utility: 0.002 },
    name: 'Colombia',
    title: 'API de WhatsApp Business para empresas en Colombia | Gambot',
    description: 'Bandeja compartida, campañas y bots sobre la API oficial de WhatsApp Business para empresas en Colombia. Tarifas de Meta a +57 y planes en USD.',
    h1: 'WhatsApp Business API para empresas en Colombia',
    lead: 'Un solo número para todo el equipo, campañas con plantillas aprobadas por Meta y bots que responden cuando no puedes hacerlo tú.',
    useCases: [
      { title: 'Atención en equipo', text: 'Varios asesores responden desde el mismo número, con asignación de conversaciones y sin compartir el teléfono.' },
      { title: 'Campañas masivas', text: 'La tarifa de Meta para mensajes de marketing a números de Colombia es de las más bajas de nuestra tabla, así que las campañas a clientes propios salen baratas.' },
      { title: 'Seguimiento de pedidos', text: 'Automatiza avisos y respuestas frecuentes conectando tu tienda o tu hoja de cálculo con webhooks y solicitudes HTTP.' },
    ],
  },
  brasil: {
    why: [
      { title: "Interface em português", text: "O aplicativo web está disponível em português. Algumas telas ainda aparecem em inglês e o app móvel não está em português." },
      { title: "API e agentes de IA", text: "API REST, webhooks e servidor MCP para o seu sistema ou agente enviar pelo mesmo número." },
      { title: "Preços publicados", text: "Os planos começam em US${from} por mês e o que cada um inclui é publicado. As tarifas da Meta são à parte." },
      { title: "Acesso oficial", text: "A Gambot é Official Meta Partner e usa a API do WhatsApp Business. Sem sessões por QR code." },
    ],
    lang: 'pt', locale: 'pt-BR', path: '/pt/brasil/', iso: 'BR', dial: '+55',
    rates: { marketing: 0.0625, utility: 0.0068 },
    name: 'Brasil',
    title: 'API do WhatsApp Business para empresas no Brasil | Gambot',
    description: 'Caixa de entrada compartilhada, disparos e bots na API oficial do WhatsApp Business para empresas no Brasil. Tarifas da Meta para +55 e planos em USD.',
    h1: 'API do WhatsApp Business para empresas no Brasil',
    lead: 'Atenda em equipe no mesmo número, envie campanhas com modelos aprovados pela Meta e automatize respostas com bots ou um agente de IA.',
    useCases: [
      { title: 'Vendas pelo WhatsApp', text: 'Receba leads de anúncios Click to WhatsApp e páginas de destino, distribua entre os vendedores e acompanhe cada um em um funil.' },
      { title: 'Agendamentos', text: 'Clínicas, salões e prestadores de serviço podem receber reservas pelo WhatsApp com confirmações e lembretes automáticos.' },
      { title: 'Disparos para clientes', text: 'Envie ofertas a contatos que aceitaram recebê-las, com modelos aprovados, envios programados e resultados por campanha.' },
    ],
  },
  'saudi-arabia': {
    why: [
      { title: "واجهة بالعربية", text: "تطبيق الويب متاح بالعربية وباتجاه من اليمين إلى اليسار. بعض الشاشات ما زالت بالإنجليزية، وتطبيق الجوال غير متاح بالعربية حالياً." },
      { title: "API ووكلاء ذكاء اصطناعي", text: "REST API وWebhooks وخادم MCP، فيرسل نظامك أو وكيلك الرسائل من الرقم نفسه." },
      { title: "أسعار معلنة", text: "تبدأ الخطط من {from} دولاراً شهرياً، وما تشمله كل خطة منشور. رسوم Meta منفصلة وتُدفع لها مباشرة." },
      { title: "قناة رسمية", text: "Gambot شريك Meta رسمي ويعمل على WhatsApp Business API، دون مسح رمز QR." },
    ],
    lang: 'ar', locale: 'ar-SA', path: '/ar/saudi-arabia/', iso: 'SA', dial: '+966',
    rates: { marketing: 0.0576, utility: 0.0107 },
    peg: { code: 'ريال سعودي', perUsd: 3.75 },
    name: 'السعودية',
    title: 'واجهة WhatsApp Business API للشركات في السعودية | Gambot',
    description: 'صندوق وارد مشترك وحملات وبوتات على واجهة WhatsApp Business الرسمية للشركات في السعودية. أسعار Meta للأرقام +966 وخطط بالدولار.',
    h1: 'واجهة WhatsApp Business API للشركات في السعودية',
    lead: 'يرد فريقك على العملاء من رقم واحد، وترسل حملات بقوالب معتمدة من Meta، وتؤتمت الردود بالبوتات أو بوكيل ذكاء اصطناعي.',
    useCases: [
      { title: 'خدمة عملاء بفريق كامل', text: 'عدة موظفين يعملون على الرقم نفسه مع توزيع المحادثات ومتابعتها من شاشة واحدة.' },
      { title: 'حجز المواعيد', text: 'يمكن للعيادات والصالونات ومقدمي الخدمات استقبال الحجوزات عبر واتساب مع رسائل تأكيد وتذكير تلقائية.' },
      { title: 'حملات للعملاء', text: 'أرسل العروض لمن وافق على استلامها بقوالب معتمدة، مع جدولة ونتائج لكل حملة.' },
    ],
  },
  uae: {
    why: [
      { title: "API and AI agents", text: "A REST API, webhooks and an MCP server, so your own system or AI agent sends from the same number." },
      { title: "Arabic and English interface", text: "The web app is available in Arabic with right-to-left layout and in English. Some screens still appear in English when Arabic is selected." },
      { title: "Published prices", text: "Plans start at ${from} a month and what each one includes is published. Meta’s message fees are separate and paid to Meta." },
      { title: "Official access", text: "Gambot is an Official Meta Partner on the WhatsApp Business API. No QR-code sessions." },
    ],
    lang: 'en', locale: 'en-AE', path: '/en/uae/', iso: 'AE', dial: '+971',
    rates: { marketing: 0.0576, utility: 0.0157 },
    peg: { code: 'AED', perUsd: 3.6725 },
    name: 'United Arab Emirates',
    title: 'WhatsApp Business API for businesses in the UAE | Gambot',
    description: 'Shared inbox, broadcasts and bots on the official WhatsApp Business API for UAE businesses. Meta message rates for +971 numbers and plans in USD.',
    h1: 'WhatsApp Business API for businesses in the UAE',
    lead: 'Answer customers as a team from one number, send campaigns with Meta-approved templates, and automate replies with bots or an AI agent.',
    useCases: [
      { title: 'Sales enquiries', text: 'Collect leads from Click-to-WhatsApp ads and landing pages, assign each conversation to a salesperson and follow it through a pipeline.' },
      { title: 'Bookings', text: 'Clinics, salons and service companies can take bookings over WhatsApp with automatic confirmations and reminders.' },
      { title: 'Customer campaigns', text: 'Send offers to contacts who opted in, using approved templates, scheduled sends and per-campaign results.' },
    ],
  },
  'south-africa': {
    why: [
      { title: "API and AI agents", text: "A REST API, webhooks and an MCP server, so your own system or AI agent sends from the same number." },
      { title: "One subscription", text: "Team inbox, broadcasts, bots and lead management are in every plan." },
      { title: "Published prices", text: "Plans start at ${from} a month and what each one includes is published. Meta’s message fees are separate and paid to Meta." },
      { title: "Official access", text: "Gambot is an Official Meta Partner on the WhatsApp Business API. No QR-code sessions." },
    ],
    lang: 'en', locale: 'en-ZA', path: '/en/south-africa/', iso: 'ZA', dial: '+27',
    rates: { marketing: 0.0379, utility: 0.0095 },
    name: 'South Africa',
    title: 'WhatsApp Business API for South African businesses | Gambot',
    description: 'Shared inbox, broadcasts and bots on the official WhatsApp Business API for South African businesses. Meta rates for +27 numbers, plans in USD.',
    h1: 'WhatsApp Business API for South African businesses',
    lead: 'One number for the whole team, campaigns with Meta-approved templates, and bots that reply when your staff cannot.',
    useCases: [
      { title: 'Team support', text: 'Several people answer from the same number, with conversation assignment and one screen for the whole history.' },
      { title: 'Quotes and follow-ups', text: 'Capture enquiries, move each lead through a pipeline and schedule follow-up messages so nothing is forgotten.' },
      { title: 'Appointment reminders', text: 'Let customers book over WhatsApp and send confirmations and reminders automatically.' },
    ],
  },
};

/** hreflang cluster: the same landing page per market. */
export function marketAlternates(origin) {
  return Object.fromEntries(Object.values(MARKETS).map((m) => [m.locale, `${origin}${m.path}`]));
}

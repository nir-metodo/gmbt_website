/**
 * Local guides under a country page (/es/mexico/<slug>/). Rendered by components/CountrySite/GuidePage.js.
 *
 * Only capabilities the translated site already states; no customer stories, figures or compliance claims.
 * Prices are not written here: a guide with `costs: true` renders them from lib/pricing/usdPlans and lib/countries/markets.
 * No imports: scripts load this file directly.
 */
export const COUNTRY_GUIDES = {
  mexico: [
    {
      slug: 'whatsapp-para-clinicas',
      title: 'WhatsApp para clínicas en México: citas y recordatorios | Gambot',
      h1: 'WhatsApp para clínicas y consultorios en México',
      description: 'Cómo organizar citas, recordatorios y dudas de pacientes por WhatsApp Business API: bandeja compartida, reservas y plantillas aprobadas por Meta.',
      lead: 'Cuando recepción atiende el teléfono, el mostrador y el chat a la vez, los mensajes se quedan sin respuesta. Esta guía explica cómo ordenar ese canal.',
      sections: [
        { h2: 'Un número para todo el equipo', p: ['Con una bandeja compartida, varias personas responden desde el mismo número de la clínica. Cada conversación se asigna a alguien, así que no hay dudas sobre quién la atiende y no hace falta pasar el teléfono de mano en mano.'] },
        { h2: 'Reservas y recordatorios', p: ['El paciente puede pedir su cita por WhatsApp y recibir la confirmación y el recordatorio de forma automática.', 'Fuera de la ventana de 24 horas desde el último mensaje del paciente, solo puedes escribirle con una plantilla aprobada por Meta. Un recordatorio de cita suele ser una plantilla de utilidad, pero la categoría final la decide Meta.'] },
        { h2: 'Preguntas que se repiten', p: ['Un bot de menú o un agente de IA puede contestar horarios, ubicación, preparación para un estudio o formas de pago, y pasar la conversación a una persona cuando haga falta. Revisa las respuestas antes de publicarlas: el bot responde con la información que tú le das.'] },
        { h2: 'Antes de empezar', p: ['Pide el consentimiento del paciente para escribirle y ofrece una forma sencilla de darse de baja.', 'No envíes diagnósticos ni datos clínicos sensibles por chat sin revisar antes tus obligaciones de protección de datos y la política de mensajería de WhatsApp. Esta guía no es asesoría legal.'] },
      ],
    },
    {
      slug: 'whatsapp-para-inmobiliarias',
      title: 'WhatsApp para inmobiliarias en México: leads y seguimiento | Gambot',
      h1: 'WhatsApp para inmobiliarias en México',
      description: 'Cómo recibir leads de anuncios Click-to-WhatsApp y Facebook, repartirlos entre asesores y darles seguimiento en un embudo sobre la API oficial.',
      lead: 'Un interesado que pregunta por una propiedad suele preguntar en varios sitios a la vez. Lo que cuenta es responder pronto y no perder el seguimiento.',
      sections: [
        { h2: 'De dónde llegan los leads', p: ['Puedes captar leads desde páginas de destino, Facebook y anuncios Click-to-WhatsApp. Cada uno entra como conversación y como lead, con una respuesta automática inicial.'] },
        { h2: 'Calificar antes de asignar', p: ['Un bot o un agente de IA puede preguntar la zona, el presupuesto, si es compra o renta y el plazo. El asesor recibe la conversación con esos datos y no vuelve a preguntar lo mismo.'] },
        { h2: 'Repartir y dar seguimiento', p: ['Cada lead se asigna a un asesor y avanza por un embudo: contacto, visita, propuesta, cierre. El equipo ve qué está pendiente sin revisar teléfonos personales, y el historial se queda en la cuenta de la inmobiliaria.'] },
        { h2: 'Campañas sin molestar', p: ['Cuando entra una propiedad nueva, envía una plantilla aprobada solo a quienes aceptaron recibir avisos y a quienes les interesa esa zona. Meta cobra cada mensaje de marketing entregado, así que segmentar también reduce el costo.'] },
      ],
    },
    {
      slug: 'cuanto-cuesta-whatsapp-api',
      title: '¿Cuánto cuesta la API de WhatsApp Business en México? | Gambot',
      h1: '¿Cuánto cuesta la API de WhatsApp Business en México?',
      description: 'Las dos partes del costo: el plan de la plataforma en dólares y la tarifa de Meta por mensaje entregado a números +52, con ejemplos de cálculo.',
      lead: 'El costo tiene dos partes que se pagan por separado: el plan de la plataforma que usas y lo que Meta cobra por los mensajes.',
      costs: true,
      sections: [
        { h2: 'Qué se paga a cada quien', p: ['El plan de Gambot se paga a Gambot, en dólares estadounidenses. Las tarifas por mensaje las cobra Meta directamente al medio de pago que añades en tu propia cuenta de Meta Business.'] },
        { h2: 'Qué mensajes cuestan', p: ['Meta cobra por mensaje entregado y según su categoría: marketing, utilidad, autenticación o servicio. Las reglas sobre los mensajes dentro de la ventana de 24 horas cambiaron el 1 de octubre de 2026; revisa la página de precios de Meta antes de presupuestar.'] },
        { h2: 'Cómo gastar menos', p: ['Envía campañas solo a contactos que las quieren, escribe los avisos de pedidos y citas en torno a la gestión del propio cliente para que puedan aprobarse como utilidad, y revisa los resultados de cada campaña antes de repetirla.'] },
      ],
    },
  ],
};

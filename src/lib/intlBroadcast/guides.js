/**
 * Use-case guides of the one-time broadcast: /{lang}/one-time-broadcast/{slug}/. Only what the service does
 * (service messages, 25 hours ahead, Excel/CSV, header/fields/buttons). No imports: scripts load this file directly.
 * sections: [heading, text]; examples: [label, message] - {…} is a column of the uploaded file.
 */
export const GUIDE_SLUGS = ['event-reminders', 'address-change', 'appointment-updates'];

export const BROADCAST_GUIDES = {
  en: {
    ui: { more: 'Guides', examples: 'Message examples', cta: 'Price and order', note: 'Text in {braces} is filled from your file. Meta reviews every message and decides its category, so an example is not a guarantee of approval.' },
    'event-reminders': {
      title: 'Event reminders on WhatsApp to everyone who registered', description: 'How to send one WhatsApp reminder to an event’s registrants from an Excel file: what to write, when to send and which buttons help.',
      sections: [
        ['Who to send to', 'People who registered or bought a ticket. Export the list to Excel or CSV with a column for the phone number and another for the name.'],
        ['What to put in', 'Event name, date, time, place and what to bring. Say that the message is about their registration. Leave discounts and other offers out.'],
        ['When to send', 'Schedule at least 25 hours ahead. A reminder a day or two before the event leaves time to order it in advance and for people to answer.'],
        ['Useful buttons', 'A link button to the map or the programme, and quick replies such as “I’m coming” and “I can’t make it”, each with an automatic answer.'],
      ],
      examples: [['Reminder', 'Hi {Name}, this is a reminder about your registration to our conference on Thursday at 09:00, Hall B. Please bring the confirmation you received when you signed up.'], ['Venue change', 'Hi {Name}, the workshop you registered for has moved to a new room: {Room}. The date and time stay the same.']],
    },
    'address-change': {
      title: 'Telling customers about a new address or number on WhatsApp', description: 'How to notify existing customers of a move, new opening hours or a new phone number with one WhatsApp broadcast.',
      sections: [
        ['Who to send to', 'Your existing customers who agreed to hear from you. Do not send to bought or collected lists.'],
        ['What to put in', 'What changed, from which date, and what the customer needs to do, if anything. Keep it factual: no opening sales or invitations.'],
        ['When to send', 'A few days before the change takes effect. The earliest send time is 25 hours after ordering.'],
        ['Useful buttons', 'A link to the new location on a map, and a call button with the new number.'],
      ],
      examples: [['Move', 'Hi {Name}, as a customer of our clinic please note: from 1 March we receive patients at 12 Park Street, second floor. Your existing appointments stay as booked.'], ['New number', 'Hi {Name}, the phone number of the service desk you use has changed. From Monday please call the number on the button below.']],
    },
    'appointment-updates': {
      title: 'Appointment, class and order updates on WhatsApp', description: 'How to send a schedule change or a pickup notice to many customers at once, with their own details taken from your file.',
      sections: [
        ['Who to send to', 'Only the people the update concerns: that class, that day, that order batch.'],
        ['What to put in', 'Their own detail (date, time, order number) from a column in your file, what changed and what to do next.'],
        ['When to send', 'At least 25 hours ahead. For changes on the same day, call or message people directly instead.'],
        ['Useful buttons', 'Quick replies such as “Confirm” and “Please call me”, each with an automatic answer.'],
      ],
      examples: [['Class time', 'Hi {Name}, the course you enrolled in now starts at {Time} on Tuesdays. Everything else stays the same.'], ['Ready for pickup', 'Hi {Name}, your order {Order} is ready for pickup at our store from Sunday, during opening hours.']],
    },
  },
  es: {
    ui: { more: 'Guías', examples: 'Ejemplos de mensajes', cta: 'Precio y pedido', note: 'El texto entre {llaves} se completa desde tu archivo. Meta revisa cada mensaje y decide su categoría, así que un ejemplo no garantiza la aprobación.' },
    'event-reminders': {
      title: 'Recordatorios de eventos por WhatsApp a los inscritos', description: 'Cómo enviar un recordatorio por WhatsApp a los inscritos de un evento desde un Excel: qué escribir, cuándo enviarlo y qué botones ayudan.',
      sections: [
        ['A quién enviar', 'A quienes se inscribieron o compraron entrada. Exporta la lista a Excel o CSV con una columna para el teléfono y otra para el nombre.'],
        ['Qué incluir', 'Nombre del evento, fecha, hora, lugar y qué llevar. Indica que el mensaje trata de su inscripción. Deja fuera descuentos y ofertas.'],
        ['Cuándo enviar', 'Programa con al menos 25 horas de antelación. Un recordatorio uno o dos días antes da tiempo a pedirlo y a recibir respuestas.'],
        ['Botones útiles', 'Un enlace al mapa o al programa, y respuestas rápidas como “Voy” y “No podré”, cada una con respuesta automática.'],
      ],
      examples: [['Recordatorio', 'Hola {Nombre}, te recordamos tu inscripción a nuestra conferencia del jueves a las 09:00, sala B. Trae la confirmación que recibiste al inscribirte.'], ['Cambio de sala', 'Hola {Nombre}, el taller en el que te inscribiste pasa a otra sala: {Sala}. La fecha y la hora no cambian.']],
    },
    'address-change': {
      title: 'Avisar a tus clientes de una nueva dirección o número', description: 'Cómo informar a tus clientes actuales de una mudanza, un nuevo horario o un nuevo teléfono con un solo envío por WhatsApp.',
      sections: [
        ['A quién enviar', 'A tus clientes actuales que aceptaron recibir tus mensajes. No envíes a listas compradas o recopiladas.'],
        ['Qué incluir', 'Qué cambia, desde qué fecha y qué debe hacer el cliente, si algo. Solo hechos: sin ofertas de inauguración ni invitaciones.'],
        ['Cuándo enviar', 'Unos días antes del cambio. Lo más pronto posible es 25 horas después del pedido.'],
        ['Botones útiles', 'Un enlace a la nueva ubicación en el mapa y un botón de llamada con el número nuevo.'],
      ],
      examples: [['Mudanza', 'Hola {Nombre}, como paciente de nuestra clínica, ten en cuenta: desde el 1 de marzo atendemos en la calle Parque 12, segundo piso. Tus citas se mantienen.'], ['Número nuevo', 'Hola {Nombre}, ha cambiado el teléfono de la atención que usas. Desde el lunes llama al número del botón de abajo.']],
    },
    'appointment-updates': {
      title: 'Avisos de citas, clases y pedidos por WhatsApp', description: 'Cómo avisar a muchos clientes a la vez de un cambio de horario o de un pedido listo, con los datos de cada uno tomados de tu archivo.',
      sections: [
        ['A quién enviar', 'Solo a quienes afecta el aviso: esa clase, ese día, ese grupo de pedidos.'],
        ['Qué incluir', 'Su dato propio (fecha, hora, número de pedido) desde una columna del archivo, qué cambió y qué hacer.'],
        ['Cuándo enviar', 'Con al menos 25 horas de antelación. Para cambios del mismo día, llama o escribe directamente.'],
        ['Botones útiles', 'Respuestas rápidas como “Confirmo” y “Llámenme”, cada una con respuesta automática.'],
      ],
      examples: [['Horario de clase', 'Hola {Nombre}, el curso en el que te matriculaste empieza ahora a las {Hora} los martes. Lo demás no cambia.'], ['Listo para recoger', 'Hola {Nombre}, tu pedido {Pedido} está listo para recoger en la tienda desde el domingo, en horario de apertura.']],
    },
  },
  pt: {
    ui: { more: 'Guias', examples: 'Exemplos de mensagens', cta: 'Preço e pedido', note: 'O texto entre {chaves} é preenchido com o seu arquivo. A Meta analisa cada mensagem e define a categoria, por isso um exemplo não garante a aprovação.' },
    'event-reminders': {
      title: 'Lembretes de evento no WhatsApp para os inscritos', description: 'Como enviar um lembrete por WhatsApp aos inscritos de um evento a partir de um Excel: o que escrever, quando enviar e quais botões ajudam.',
      sections: [
        ['Para quem enviar', 'Quem se inscreveu ou comprou ingresso. Exporte a lista para Excel ou CSV com uma coluna de telefone e outra de nome.'],
        ['O que incluir', 'Nome do evento, data, horário, local e o que levar. Diga que a mensagem é sobre a inscrição. Deixe descontos e ofertas de fora.'],
        ['Quando enviar', 'Agende com pelo menos 25 horas de antecedência. Um lembrete um ou dois dias antes dá tempo de pedir e de receber respostas.'],
        ['Botões úteis', 'Um link para o mapa ou a programação, e respostas rápidas como “Vou” e “Não poderei ir”, cada uma com resposta automática.'],
      ],
      examples: [['Lembrete', 'Olá {Nome}, lembramos a sua inscrição na nossa conferência de quinta-feira às 09:00, sala B. Leve a confirmação que você recebeu ao se inscrever.'], ['Mudança de sala', 'Olá {Nome}, a oficina em que você se inscreveu mudou para outra sala: {Sala}. A data e o horário continuam os mesmos.']],
    },
    'address-change': {
      title: 'Avisar clientes sobre novo endereço ou número no WhatsApp', description: 'Como informar os seus clientes atuais sobre mudança de endereço, novo horário ou novo telefone com um único disparo.',
      sections: [
        ['Para quem enviar', 'Seus clientes atuais que aceitaram receber mensagens. Não envie para listas compradas ou coletadas.'],
        ['O que incluir', 'O que muda, a partir de quando e o que o cliente precisa fazer, se houver. Só fatos: sem ofertas de inauguração nem convites.'],
        ['Quando enviar', 'Alguns dias antes da mudança. O envio mais cedo é 25 horas depois do pedido.'],
        ['Botões úteis', 'Um link para o novo local no mapa e um botão de ligação com o novo número.'],
      ],
      examples: [['Mudança', 'Olá {Nome}, como paciente da nossa clínica, anote: a partir de 1º de março atendemos na Rua do Parque, 12, segundo andar. Suas consultas continuam marcadas.'], ['Novo número', 'Olá {Nome}, o telefone do atendimento que você usa mudou. A partir de segunda, ligue para o número no botão abaixo.']],
    },
    'appointment-updates': {
      title: 'Avisos de consultas, aulas e pedidos no WhatsApp', description: 'Como avisar muitos clientes de uma vez sobre mudança de horário ou pedido pronto, com os dados de cada um vindos do seu arquivo.',
      sections: [
        ['Para quem enviar', 'Somente para quem o aviso afeta: aquela turma, aquele dia, aquele lote de pedidos.'],
        ['O que incluir', 'O dado de cada pessoa (data, horário, número do pedido) de uma coluna do arquivo, o que mudou e o que fazer.'],
        ['Quando enviar', 'Com pelo menos 25 horas de antecedência. Para mudanças no mesmo dia, ligue ou escreva diretamente.'],
        ['Botões úteis', 'Respostas rápidas como “Confirmo” e “Liguem para mim”, cada uma com resposta automática.'],
      ],
      examples: [['Horário da aula', 'Olá {Nome}, o curso em que você se matriculou agora começa às {Hora} às terças. O restante continua igual.'], ['Pronto para retirada', 'Olá {Nome}, o seu pedido {Pedido} está pronto para retirada na loja a partir de domingo, no horário de funcionamento.']],
    },
  },
  ar: {
    ui: { more: 'أدلة', examples: 'أمثلة على الرسائل', cta: 'السعر والطلب', note: 'النص بين {الأقواس} يُملأ من ملفك. تراجع Meta كل رسالة وتحدد فئتها، لذلك لا يضمن المثال الموافقة.' },
    'event-reminders': {
      title: 'تذكير المسجلين بالفعالية عبر واتساب', description: 'كيف ترسل تذكيراً عبر واتساب للمسجلين في فعالية من ملف Excel: ماذا تكتب ومتى ترسل وأي الأزرار تفيد.',
      sections: [
        ['لمن ترسل', 'لمن سجّل أو اشترى تذكرة. صدّر القائمة إلى Excel أو CSV بعمود للهاتف وآخر للاسم.'],
        ['ماذا تكتب', 'اسم الفعالية والتاريخ والوقت والمكان وما يجب إحضاره. اذكر أن الرسالة تخص تسجيلهم، ولا تضف خصومات أو عروضاً.'],
        ['متى ترسل', 'حدد موعداً بعد 25 ساعة على الأقل. التذكير قبل الفعالية بيوم أو يومين يترك وقتاً للطلب ولتلقي الردود.'],
        ['أزرار مفيدة', 'رابط للخريطة أو البرنامج، وردود سريعة مثل «سأحضر» و«لن أتمكن»، ولكل منها رد تلقائي.'],
      ],
      examples: [['تذكير', 'مرحباً {الاسم}، نذكرك بتسجيلك في مؤتمرنا يوم الخميس الساعة 09:00 في القاعة B. يرجى إحضار التأكيد الذي وصلك عند التسجيل.'], ['تغيير القاعة', 'مرحباً {الاسم}، انتقلت الورشة التي سجلت فيها إلى قاعة أخرى: {القاعة}. التاريخ والوقت كما هما.']],
    },
    'address-change': {
      title: 'إبلاغ العملاء بعنوان أو رقم جديد عبر واتساب', description: 'كيف تبلغ عملاءك الحاليين بالانتقال أو بساعات العمل الجديدة أو برقم الهاتف الجديد بإرسال واحد.',
      sections: [
        ['لمن ترسل', 'لعملائك الحاليين الذين وافقوا على استلام رسائلك. لا ترسل إلى قوائم مشتراة أو مجمّعة.'],
        ['ماذا تكتب', 'ما الذي تغير ومن أي تاريخ وما المطلوب من العميل إن وجد. حقائق فقط، بلا عروض افتتاح أو دعوات.'],
        ['متى ترسل', 'قبل سريان التغيير بأيام. أقرب موعد إرسال بعد 25 ساعة من الطلب.'],
        ['أزرار مفيدة', 'رابط للموقع الجديد على الخريطة وزر اتصال بالرقم الجديد.'],
      ],
      examples: [['انتقال', 'مرحباً {الاسم}، بصفتك من مراجعي عيادتنا يرجى الانتباه: ابتداءً من 1 مارس نستقبلكم في شارع الحديقة 12، الطابق الثاني. مواعيدك المحجوزة كما هي.'], ['رقم جديد', 'مرحباً {الاسم}، تغير رقم خدمة العملاء التي تتعامل معها. ابتداءً من الاثنين اتصل بالرقم الموجود في الزر أدناه.']],
    },
    'appointment-updates': {
      title: 'تحديثات المواعيد والدورات والطلبات عبر واتساب', description: 'كيف تبلغ عدداً كبيراً من العملاء بتغيير موعد أو بجاهزية طلب، مع بيانات كل منهم من ملفك.',
      sections: [
        ['لمن ترسل', 'فقط لمن يعنيهم التحديث: تلك الدورة أو ذلك اليوم أو تلك الدفعة من الطلبات.'],
        ['ماذا تكتب', 'بيانات كل شخص (التاريخ، الوقت، رقم الطلب) من عمود في الملف، وما الذي تغير وما المطلوب.'],
        ['متى ترسل', 'قبل 25 ساعة على الأقل. للتغييرات في اليوم نفسه اتصل أو راسل مباشرة.'],
        ['أزرار مفيدة', 'ردود سريعة مثل «أؤكد» و«اتصلوا بي»، ولكل منها رد تلقائي.'],
      ],
      examples: [['موعد الدورة', 'مرحباً {الاسم}، الدورة التي التحقت بها تبدأ الآن الساعة {الوقت} كل ثلاثاء. بقية التفاصيل كما هي.'], ['جاهز للاستلام', 'مرحباً {الاسم}، طلبك {رقم_الطلب} جاهز للاستلام من المتجر ابتداءً من الأحد خلال ساعات العمل.']],
    },
  },
};

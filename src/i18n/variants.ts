/**
 * Landing variants. Each one is the base copy (content.ts) plus the overrides below.
 *
 *   /           → restaurants (base copy, no overrides)
 *   /landing1   → general: any business
 *   /landing2   → social media management + paid ads + custom systems
 *   /landing3   → custom software & AI automation
 *
 * To change a landing's text, edit its block here. Anything not overridden
 * (founders, work, clients, stats…) comes from content.ts.
 */
import { content, type Content, type Lang, type Question } from './content';

export type Variant = 'restaurants' | 'general' | 'social' | 'software';

const PATHS: Record<string, Variant> = {
  '/landing1': 'general',
  '/landing2': 'social',
  '/landing3': 'software',
};

export function detectVariant(pathname: string): Variant {
  const path = pathname.replace(/\/+$/, '').toLowerCase();
  return PATHS[path] ?? 'restaurants';
}

type DeepPartial<T> = T extends readonly unknown[] ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
type Overrides = DeepPartial<Content>;

/** Objects merge key by key; arrays and plain values are replaced whole. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined) return base;
  if (Array.isArray(base) || typeof base !== 'object' || base === null) return over as T;
  const out = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(over as object)) out[k] = merge(out[k], v);
  return out as T;
}

/**
 * The base survey targets contractors. The other landings ask about any kind of business:
 * same questions, a broader first one. "Other" stays last so the follow-up question still shows.
 */
function broadSurvey(lang: Lang): Overrides['contact'] {
  const base = content[lang].contact;
  const en = lang === 'en';
  const options = en
    ? ['Restaurant / Food service', 'Retail / E-commerce', 'Home services / Contracting', 'Health & wellness', 'Professional services', 'Real estate', 'Automotive', 'Events & entertainment', 'Other']
    : ['Gastronomía', 'Comercio / E-commerce', 'Servicios para el hogar / Construcción', 'Salud y bienestar', 'Servicios profesionales', 'Inmobiliaria', 'Automotor', 'Eventos y entretenimiento', 'Otro'];
  const questions = (base.questions as Question[]).map((q): Question => {
    if (q.id === 'trade') return { ...q, q: en ? 'What type of business do you run?' : '¿Qué tipo de negocio tienes?', options };
    if (q.id === 'niche') return { ...q, showIf: { id: 'trade', values: [options.length - 1] } };
    if (q.id === 'frustration' && en) return { ...q, q: 'What is the most frustrating part of managing customer communications?' };
    return q;
  });
  return {
    surveyTitle: en ? 'Business Owner Survey – Leads, Sales & Operations' : 'Encuesta para dueños de negocios: contactos, ventas y operaciones',
    questions,
  };
}

const overrides: Record<Variant, Record<Lang, Overrides>> = {
  restaurants: { en: {}, es: {} },

  /* ------------------------------------------------------------------ */
  /* /landing1 — any business                                            */
  /* ------------------------------------------------------------------ */
  general: {
    en: {
      services: {
        label: 'What we do',
        title: 'Three ways we',
        titleAccent: 'grow your business.',
        sub: 'Most businesses lose money in the same three places: manual work that eats the day, marketing nobody can measure, and leads that never get an answer. We fix all three.',
        items: [
          {
            key: 'software',
            problem: 'Your team is buried in manual work.',
            pain: 'Orders in spreadsheets, quotes typed by hand, the same customer questions answered all day. It works, until you try to grow.',
            solution: 'Custom software and AI assistants built around how you already work: internal tools, customer portals, and chatbots that answer on your website and WhatsApp 24/7.',
            points: ['Built for your process, not from a template', 'Connects with the tools you already use', 'AI assistants that answer day and night'],
          },
          {
            key: 'marketing',
            problem: 'You pay for marketing and cannot tell what works.',
            pain: 'Boosted posts, reports full of likes, and no clear line between a dollar spent and a customer won.',
            solution: 'Campaigns on Google, Instagram, Facebook and TikTok aimed at the people most likely to buy, with tracking that shows which ad brought in which lead.',
            points: ['Ads on Google, Meta and TikTok', 'Landing pages built to convert', 'Reports in leads and sales, not likes'],
          },
          {
            key: 'funnels',
            problem: 'Leads come in and then go cold.',
            pain: 'Someone fills in a form on Friday night and hears back on Tuesday. By then they have hired someone else.',
            solution: 'A follow-up system that replies in minutes, keeps every lead in one pipeline, and keeps in touch until they book, buy or say no.',
            points: ['Replies in minutes, not days', 'Every lead in one pipeline', 'Automatic follow-up by WhatsApp, SMS and email'],
          },
        ],
        proof: 'We run this playbook on our own products: three SaaS platforms in production, including an AI assistant that takes WhatsApp orders 24/7.',
        cta: 'Book a free growth review',
        ctaNote: 'Free. We look at how you find and handle customers today and show you where they slip away. No sales pitch.',
        other: 'Not sure which one you need? Tell us about your business and we will point you to the right place.',
      },
      contact: broadSurvey('en'),
    },
    es: {
      services: {
        label: 'Qué hacemos',
        title: 'Tres formas de',
        titleAccent: 'hacer crecer tu negocio.',
        sub: 'La mayoría de los negocios pierde dinero en los mismos tres lugares: trabajo manual que se come el día, marketing que nadie puede medir y contactos que nunca reciben respuesta. Resolvemos los tres.',
        items: [
          {
            key: 'software',
            problem: 'Tu equipo está tapado de trabajo manual.',
            pain: 'Pedidos en planillas, presupuestos escritos a mano, las mismas preguntas de clientes respondidas todo el día. Funciona, hasta que quieres crecer.',
            solution: 'Software a medida y asistentes con IA construidos sobre tu forma de trabajar: herramientas internas, portales para clientes y chatbots que responden en tu web y WhatsApp 24/7.',
            points: ['Hecho para tu proceso, no desde una plantilla', 'Se conecta con las herramientas que ya usas', 'Asistentes con IA que responden día y noche'],
          },
          {
            key: 'marketing',
            problem: 'Pagas marketing y no sabes qué funciona.',
            pain: 'Publicaciones promocionadas, informes llenos de likes y ninguna relación clara entre un dólar invertido y un cliente ganado.',
            solution: 'Campañas en Google, Instagram, Facebook y TikTok dirigidas a quienes tienen más chances de comprar, con seguimiento que muestra qué anuncio trajo qué contacto.',
            points: ['Anuncios en Google, Meta y TikTok', 'Landing pages hechas para convertir', 'Informes en contactos y ventas, no en likes'],
          },
          {
            key: 'funnels',
            problem: 'Los contactos llegan y después se enfrían.',
            pain: 'Alguien completa un formulario el viernes a la noche y recibe respuesta el martes. Para entonces ya contrató a otro.',
            solution: 'Un sistema de seguimiento que responde en minutos, mantiene cada contacto en un solo pipeline y sigue en contacto hasta que reserva, compra o dice que no.',
            points: ['Respuestas en minutos, no en días', 'Todos los contactos en un solo pipeline', 'Seguimiento automático por WhatsApp, SMS y email'],
          },
        ],
        proof: 'Aplicamos este método en nuestros propios productos: tres plataformas SaaS en producción, entre ellas un asistente con IA que toma pedidos por WhatsApp 24/7.',
        cta: 'Agenda una revisión de crecimiento gratis',
        ctaNote: 'Gratis. Revisamos cómo consigues y atiendes clientes hoy y te mostramos dónde se pierden. Sin discurso de venta.',
        other: '¿No sabes cuál necesitas? Cuéntanos sobre tu negocio y te orientamos.',
      },
      contact: broadSurvey('es'),
    },
  },

  /* ------------------------------------------------------------------ */
  /* /landing2 — social media + paid ads + custom systems                */
  /* ------------------------------------------------------------------ */
  social: {
    en: {
      meta: {
        title: 'Picksys Innovation — Social Media, Paid Ads & Custom Software',
        description: 'Picksys Innovation manages your Instagram, Facebook and TikTok, runs your paid ads and builds custom software for any kind of business.',
      },
      hero: {
        eyebrow: 'Social Media · Paid Ads · Custom Software',
        titleA: 'We turn social media',
        titleB: 'into',
        titleAccent: 'customers.',
        titleC: '',
        sub: 'We manage your Instagram, Facebook and TikTok, run the paid ads behind them, and build the software that turns followers into customers. One team for content, ads and code.',
        primary: 'Book a free social media audit',
      },
      marquee: ['Instagram', 'Facebook', 'TikTok', 'Meta Ads', 'TikTok Ads', 'Content Calendars', 'Reels & Short Video', 'Community Management', 'Custom Software', 'AI Chatbots'],
      manifesto: {
        text: 'Posting every day does not pay the bills. Followers only matter when they become customers. We run your content and your ads, then connect them to a system that converts attention into sales you can count.',
      },
      services: {
        label: 'What we do',
        title: 'Content, ads',
        titleAccent: 'and the system behind them.',
        sub: 'Most agencies stop at likes. Most developers never look at your Instagram. We do both, so the people your content attracts have somewhere to go.',
        items: [
          {
            key: 'marketing',
            problem: 'Your accounts go quiet whenever work gets busy.',
            pain: 'Posting falls to whoever has a free minute, messages sit unanswered, and your feed says little about how good your business really is.',
            solution: 'We run your Instagram, Facebook and TikTok for you: a monthly content plan, posts, reels and stories in your brand voice, and replies to comments and DMs.',
            points: ['A monthly content calendar you approve', 'Posts, reels and short video', 'Comments and DMs answered'],
          },
          {
            key: 'funnels',
            problem: 'You boost posts and hope for the best.',
            pain: 'Money goes out every month, reach goes up, and nobody can say how many customers it brought in.',
            solution: 'Paid campaigns on Instagram, Facebook and TikTok aimed at the right people in the right area, adjusted every week and measured in leads and sales.',
            points: ['Ads on Instagram, Facebook and TikTok', 'Audiences, creatives and budgets tested weekly', 'Clear reports: spend, leads, cost per customer'],
          },
          {
            key: 'software',
            problem: 'Your business runs on spreadsheets and copy-paste.',
            pain: 'Off-the-shelf tools almost fit. The gaps get filled with manual work, double data entry and knowledge that lives in one person’s head.',
            solution: 'Custom systems for any kind of company: internal tools, booking and ordering platforms, CRMs, dashboards and AI assistants, built around the way you work.',
            points: ['Web and mobile apps', 'AI chatbots for WhatsApp, Instagram and web', 'Integrations with the tools you already use'],
          },
        ],
        proof: 'We build and run our own software too: three SaaS products in production, used by real businesses every day.',
        cta: 'Book a free social media audit',
        ctaNote: 'Free. We review your accounts and your ads and show you what to fix first. No sales pitch.',
        other: 'Only need the software, or only the ads? That works too. Tell us what you need.',
      },
      contact: broadSurvey('en'),
      footer: { tagline: 'Social media, paid ads and custom software — built to bring customers in.' },
    },
    es: {
      meta: {
        title: 'Picksys Innovation — Redes Sociales, Pauta y Software a Medida',
        description: 'Picksys Innovation gestiona tu Instagram, Facebook y TikTok, maneja tu pauta publicitaria y construye software a medida para cualquier tipo de empresa.',
      },
      hero: {
        eyebrow: 'Redes Sociales · Pauta Publicitaria · Software a Medida',
        titleA: 'Convertimos tus redes',
        titleB: 'en',
        titleAccent: 'clientes.',
        titleC: '',
        sub: 'Gestionamos tu Instagram, Facebook y TikTok, manejamos la pauta detrás de ellos y construimos el software que convierte seguidores en clientes. Un solo equipo para contenido, anuncios y código.',
        primary: 'Agenda una auditoría de redes gratis',
      },
      marquee: ['Instagram', 'Facebook', 'TikTok', 'Meta Ads', 'TikTok Ads', 'Calendario de contenido', 'Reels y video corto', 'Community management', 'Software a medida', 'Chatbots con IA'],
      manifesto: {
        text: 'Publicar todos los días no paga las cuentas. Los seguidores solo importan cuando se vuelven clientes. Manejamos tu contenido y tu pauta, y los conectamos a un sistema que convierte atención en ventas que puedes contar.',
      },
      services: {
        label: 'Qué hacemos',
        title: 'Contenido, pauta',
        titleAccent: 'y el sistema que los respalda.',
        sub: 'La mayoría de las agencias se queda en los likes. La mayoría de los desarrolladores nunca mira tu Instagram. Nosotros hacemos las dos cosas, para que la gente que atrae tu contenido tenga a dónde ir.',
        items: [
          {
            key: 'marketing',
            problem: 'Tus cuentas quedan en silencio cuando hay mucho trabajo.',
            pain: 'Publica quien tenga un minuto libre, los mensajes quedan sin responder y tu perfil dice poco de lo bueno que es tu negocio.',
            solution: 'Manejamos tu Instagram, Facebook y TikTok por ti: un plan de contenido mensual, publicaciones, reels e historias con la voz de tu marca, y respuestas a comentarios y mensajes.',
            points: ['Un calendario mensual que tú apruebas', 'Publicaciones, reels y video corto', 'Comentarios y mensajes respondidos'],
          },
          {
            key: 'funnels',
            problem: 'Promocionas publicaciones y esperas que funcione.',
            pain: 'Todos los meses sale dinero, sube el alcance y nadie puede decir cuántos clientes trajo.',
            solution: 'Campañas pagas en Instagram, Facebook y TikTok dirigidas a la gente correcta en la zona correcta, ajustadas cada semana y medidas en contactos y ventas.',
            points: ['Anuncios en Instagram, Facebook y TikTok', 'Públicos, creatividades y presupuestos probados cada semana', 'Informes claros: inversión, contactos, costo por cliente'],
          },
          {
            key: 'software',
            problem: 'Tu negocio funciona con planillas y copiar y pegar.',
            pain: 'Las herramientas genéricas casi sirven. Los huecos se tapan con trabajo manual, datos cargados dos veces y conocimiento que vive en la cabeza de una sola persona.',
            solution: 'Sistemas a medida para cualquier tipo de empresa: herramientas internas, plataformas de reservas y pedidos, CRMs, tableros y asistentes con IA, construidos sobre tu forma de trabajar.',
            points: ['Aplicaciones web y móviles', 'Chatbots con IA para WhatsApp, Instagram y web', 'Integraciones con las herramientas que ya usas'],
          },
        ],
        proof: 'También construimos y operamos nuestro propio software: tres productos SaaS en producción, usados por negocios reales todos los días.',
        cta: 'Agenda una auditoría de redes gratis',
        ctaNote: 'Gratis. Revisamos tus cuentas y tus anuncios y te mostramos qué corregir primero. Sin discurso de venta.',
        other: '¿Solo necesitas el software, o solo la pauta? También se puede. Cuéntanos qué necesitas.',
      },
      contact: broadSurvey('es'),
      footer: { tagline: 'Redes sociales, pauta y software a medida — hechos para traer clientes.' },
    },
  },

  /* ------------------------------------------------------------------ */
  /* /landing3 — custom software & AI automation                         */
  /* ------------------------------------------------------------------ */
  software: {
    en: {
      meta: {
        title: 'Picksys Innovation — Custom Software & AI Automation',
        description: 'Picksys Innovation builds custom software, AI assistants and integrations for companies that have outgrown spreadsheets and off-the-shelf tools.',
      },
      hero: {
        eyebrow: 'Custom Software · AI Automation · Integrations',
        titleA: 'Custom software that',
        titleB: 'works',
        titleAccent: 'your way.',
        titleC: '',
        sub: 'Custom systems and AI automation for companies that have outgrown spreadsheets and off-the-shelf tools. A founder-led team designs it, builds it and keeps it running.',
        primary: 'Book a free project call',
      },
      marquee: ['Custom Software', 'AI Agents', 'Internal Tools', 'Web Apps', 'Mobile Apps', 'API Integrations', 'Dashboards', 'WhatsApp Bots', 'Process Automation', 'SaaS Platforms'],
      manifesto: {
        text: 'Off-the-shelf software makes you work its way. Custom software works your way. We write the code behind systems that remove manual work, connect your tools and give you numbers you can trust.',
      },
      services: {
        label: 'What we build',
        title: 'Stop adapting to your tools.',
        titleAccent: 'Make them fit you.',
        sub: 'Every company reaches the point where spreadsheets, group chats and five disconnected apps cost more than they save. That is where we come in.',
        items: [
          {
            key: 'software',
            problem: 'You have outgrown spreadsheets.',
            pain: 'Stock, orders, customers and schedules live in different files. The numbers disagree, and finding an answer means asking three people.',
            solution: 'A system built around your process: one place for your data, with the screens, roles and reports your team needs, on web and mobile.',
            points: ['Management systems and internal tools', 'Customer portals and booking platforms', 'Dashboards with live numbers'],
          },
          {
            key: 'marketing',
            problem: 'Your team repeats the same tasks every day.',
            pain: 'Answering the same questions, copying data between apps, chasing approvals. Skilled people spend hours on work a machine could do.',
            solution: 'AI assistants and automations that take over the repetitive part: chatbots that answer customers, agents that read documents and fill in your systems, and workflows that run on their own.',
            points: ['AI chatbots for WhatsApp, web and social', 'Document and data processing with AI', 'Automated workflows and notifications'],
          },
          {
            key: 'funnels',
            problem: 'Your tools do not talk to each other.',
            pain: 'The CRM, the billing system and the website each hold part of the picture, so someone types the same data in three places.',
            solution: 'We connect what you already use through APIs and custom integrations, so data is entered once and shows up everywhere it is needed.',
            points: ['API and third-party integrations', 'Data migration from older systems', 'One source of truth for reporting'],
          },
        ],
        proof: 'We do this for ourselves too: three SaaS products designed, built and operated by us, plus digital tools for automotive dealerships.',
        cta: 'Book a free project call',
        ctaNote: 'Free. Tell us what slows your team down and we will tell you honestly whether custom software is the right answer. No sales pitch.',
        other: 'Also need customers for what you sell? We do marketing and sales funnels too.',
      },
      process: {
        titleAccent: 'to launch.',
        steps: [
          { title: 'Discover', text: 'A free call. We map how your team works today and where time and money are being lost.' },
          { title: 'Design', text: 'We define the system screen by screen. You get a clear plan, a fixed price and a timeline.' },
          { title: 'Build', text: 'Shipped in weekly iterations you can see and test, so there are no surprises at the end.' },
          { title: 'Run', text: 'We launch, train your team and keep improving the system as your business changes.' },
        ],
      },
      contact: broadSurvey('en'),
      footer: { tagline: 'Custom software and AI automation — built around your business.' },
    },
    es: {
      meta: {
        title: 'Picksys Innovation — Software a Medida y Automatización con IA',
        description: 'Picksys Innovation construye software a medida, asistentes con IA e integraciones para empresas a las que las planillas y las herramientas genéricas les quedaron chicas.',
      },
      hero: {
        eyebrow: 'Software a Medida · Automatización con IA · Integraciones',
        titleA: 'Software a medida',
        titleB: 'que se',
        titleAccent: 'adapta a ti.',
        titleC: '',
        sub: 'Sistemas a medida y automatización con IA para empresas a las que las planillas y las herramientas genéricas les quedaron chicas. Un equipo liderado por sus fundadores lo diseña, lo construye y lo mantiene funcionando.',
        primary: 'Agenda una llamada de proyecto gratis',
      },
      marquee: ['Software a medida', 'Agentes de IA', 'Herramientas internas', 'Aplicaciones web', 'Aplicaciones móviles', 'Integraciones API', 'Tableros', 'Bots de WhatsApp', 'Automatización de procesos', 'Plataformas SaaS'],
      manifesto: {
        text: 'El software genérico te obliga a trabajar a su manera. El software a medida trabaja a la tuya. Escribimos el código detrás de sistemas que eliminan trabajo manual, conectan tus herramientas y te dan números en los que puedes confiar.',
      },
      services: {
        label: 'Qué construimos',
        title: 'Deja de adaptarte a tus herramientas.',
        titleAccent: 'Haz que se adapten a ti.',
        sub: 'Toda empresa llega al punto en que las planillas, los grupos de chat y cinco aplicaciones desconectadas cuestan más de lo que ahorran. Ahí entramos nosotros.',
        items: [
          {
            key: 'software',
            problem: 'Las planillas te quedaron chicas.',
            pain: 'Stock, pedidos, clientes y turnos viven en archivos distintos. Los números no coinciden, y encontrar una respuesta implica preguntarle a tres personas.',
            solution: 'Un sistema construido sobre tu proceso: un solo lugar para tus datos, con las pantallas, roles e informes que tu equipo necesita, en web y móvil.',
            points: ['Sistemas de gestión y herramientas internas', 'Portales para clientes y plataformas de reservas', 'Tableros con números en vivo'],
          },
          {
            key: 'marketing',
            problem: 'Tu equipo repite las mismas tareas todos los días.',
            pain: 'Responder las mismas preguntas, copiar datos entre aplicaciones, perseguir aprobaciones. Gente capacitada dedica horas a trabajo que podría hacer una máquina.',
            solution: 'Asistentes con IA y automatizaciones que se ocupan de lo repetitivo: chatbots que responden a clientes, agentes que leen documentos y cargan tus sistemas, y flujos que corren solos.',
            points: ['Chatbots con IA para WhatsApp, web y redes', 'Procesamiento de documentos y datos con IA', 'Flujos y notificaciones automáticos'],
          },
          {
            key: 'funnels',
            problem: 'Tus herramientas no se hablan entre sí.',
            pain: 'El CRM, el sistema de facturación y la web tienen cada uno una parte de la información, así que alguien carga los mismos datos en tres lugares.',
            solution: 'Conectamos lo que ya usas mediante APIs e integraciones a medida, para que los datos se carguen una vez y aparezcan donde hagan falta.',
            points: ['Integraciones con APIs y terceros', 'Migración de datos desde sistemas anteriores', 'Una única fuente de verdad para los informes'],
          },
        ],
        proof: 'También lo hacemos para nosotros: tres productos SaaS diseñados, construidos y operados por nosotros, además de herramientas digitales para concesionarios.',
        cta: 'Agenda una llamada de proyecto gratis',
        ctaNote: 'Gratis. Cuéntanos qué frena a tu equipo y te decimos con honestidad si el software a medida es la respuesta. Sin discurso de venta.',
        other: '¿También necesitas clientes para lo que vendes? Hacemos marketing y embudos de venta.',
      },
      process: {
        titleAccent: 'a la puesta en marcha.',
        steps: [
          { title: 'Descubrir', text: 'Una llamada gratuita. Mapeamos cómo trabaja hoy tu equipo y dónde se pierden tiempo y dinero.' },
          { title: 'Diseñar', text: 'Definimos el sistema pantalla por pantalla. Recibes un plan claro, un precio cerrado y un cronograma.' },
          { title: 'Construir', text: 'Entregado en iteraciones semanales que puedes ver y probar, para que no haya sorpresas al final.' },
          { title: 'Operar', text: 'Lanzamos, capacitamos a tu equipo y seguimos mejorando el sistema a medida que cambia tu negocio.' },
        ],
      },
      contact: broadSurvey('es'),
      footer: { tagline: 'Software a medida y automatización con IA — construidos sobre tu negocio.' },
    },
  },
};

export function getContent(variant: Variant, lang: Lang): Content {
  return merge(content[lang], overrides[variant][lang]);
}

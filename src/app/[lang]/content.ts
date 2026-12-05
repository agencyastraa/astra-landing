export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const WA = "17863652119";
export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

import type { Case } from "../components/Cases";

const es = {
  meta: {
    title: "Astra Agency | Más clientes para negocios de servicios",
    description:
      "Publicidad en Instagram y Facebook para spas, med spas, salones, dentistas y negocios de servicios. Clientes de tu zona que te escriben listos para agendar.",
  },
  wa: "Hola, vengo de la web de Astra y quiero una auditoría gratuita de mi publicidad.",
  nav: {
    links: [
      { id: "problem", label: "Problema" },
      { id: "cases", label: "Casos" },
      { id: "why", label: "Por qué Astra" },
      { id: "start", label: "Primer mes" },
      { id: "questions", label: "Preguntas" },
    ],
    cta: "Escríbenos",
    menu: "Menú",
  },
  hero: {
    badge: "Agencia de publicidad para negocios de servicios",
    l1: "Más citas.",
    l2: "Más clientes.",
    l3: "Todas las semanas.",
    sub: "Publicidad en Instagram y Facebook para spas, med spas, salones, dentistas y negocios de servicios. Atraemos clientes de tu zona que te escriben",
    subStrong: "listos para agendar.",
    bullets: [
      { b: "Clientes de tu zona.", t: "Anuncios dirigidos solo a quien puede llegar a tu negocio." },
      { b: "Medido en clientes, no en clics.", t: "Cada semana ves cuántos clientes llegaron y cuánto costó cada uno." },
      { b: "Tu cuenta, a tu nombre.", t: "La cuenta publicitaria y los datos son tuyos, siempre." },
    ],
    cta: "Quiero más clientes",
    note: "Sin compromiso. Te respondemos por WhatsApp.",
    mock: {
      chat1: "Hola, vi su anuncio. ¿Tienen cita para este viernes?",
      chat2: "¡Hola! Sí, tenemos 10:00 y 3:30. ¿Cuál prefieres?",
      chat3: "La de las 3:30, por favor",
      booked: "Agendada",
      agenda: "Agenda de la semana",
      leads: "Clientes nuevos",
      week: "Esta semana",
      days: ["L", "M", "M", "J", "V", "S"],
    },
  },
  glance: [
    { k: "Experiencia", v: "5 años", d: "en marketing digital" },
    { k: "Enfoque", v: "Clientes", d: "cada decisión se mide en citas y ventas" },
    { k: "Comunicación", v: "24/7", d: "WhatsApp directo con tu equipo" },
    { k: "Revisión", v: "Semanal", d: "métricas y ajustes cada semana" },
  ],
  marquee: ["Spas", "Med spas", "Salones de belleza", "Dentistas", "Clínicas dentales", "Servicios a domicilio", "Negocios locales", "Negocios de servicios"],
  problem: {
    label: "El problema",
    t1: "Dónde se pierden",
    t2: "tus clientes.",
    sub: "Ya pagaste publicidad y la agenda sigue igual. Casi siempre falla una de estas tres cosas.",
    items: [
      { k: "Problema 1", t: "Anuncios para cualquiera.", d: "Te escribe gente fuera de tu zona o que solo pregunta el precio y desaparece." },
      { k: "Problema 2", t: "Mensajes sin cita.", d: "Preguntan, les respondes tarde o sin un horario concreto, y no vuelven a escribir." },
      { k: "Problema 3", t: "Dinero sin control.", d: "Nadie te dice cuántos clientes llegaron ni cuánto te costó cada uno. Cada decisión es una apuesta." },
    ],
    close: "Astra corrige las tres: a quién le llega el anuncio, qué pasa con cada mensaje y cuánto te cuesta cada cliente.",
  },
  cases: {
    label: "Casos",
    t1: "Spas y salones reales.",
    t2: "Números de su propia cuenta.",
    sub: "Primero, negocios como el tuyo. Cada cifra sale del administrador de anuncios del cliente, con su periodo.",
    situation: "La situación",
    before: "Punto de partida",
    did: "Lo que hicimos",
    results: "Resultados",
    pending: "Dato pendiente",
    list: [
      {
        tab: "Cool Fashion",
        industry: "Salón de belleza",
        client: "Cool Fashion Hair Salon",
        tag: "Salón de belleza · Color y tratamientos capilares",
        before:
          "Cool Fashion nunca había hecho publicidad. La cuenta empezó desde cero: sin historial, sin públicos y sin saber qué servicio le interesaba más a la gente de su zona.",
        did: [
          "Campañas de mensajes por servicio: primero repolarización, después color.",
          "Anuncios en español y en inglés para medir qué público responde.",
          "Promoción de color para diciembre, activa desde el día 1.",
        ],
        bigNum: "130",
        bigLabel: "Conversaciones iniciadas desde los anuncios en 8 semanas, con una cuenta que partió de cero",
        metrics: [
          { val: "$5.96", key: "Costo promedio por conversación" },
          { val: "", key: "Ventas atribuidas a los anuncios", pending: true },
        ],
        rows: [
          { k: "Inversión en anuncios", v: "$774" },
          { k: "Periodo", v: "9 oct al 5 dic de 2026" },
          { k: "Canal", v: "Instagram y Facebook" },
        ],
        source: "Fuente: administrador de anuncios de Meta, cuenta del cliente.",
      },
      {
        tab: "Restoration",
        industry: "Spa",
        client: "Restoration Spa 360",
        tag: "Spa · Florida central, Estados Unidos",
        before:
          "Restoration Spa 360 atiende a personas de las zonas que rodean el spa. El trabajo empezó por ahí: que los anuncios lleguen solo a quien de verdad puede ir.",
        did: [
          "Campañas de mensajes dirigidas por zona: Kissimmee, Harmony, Narcoossee y Lake Nona.",
          "Respuesta automática a cada mensaje, para que nadie quede sin atender.",
          "Revisión de anuncios para decidir qué se mantiene y qué se prueba.",
        ],
        bigNum: "4 zonas",
        bigLabel: "Anuncios dirigidos solo a las zonas desde donde un cliente puede llegar al spa",
        metrics: [
          { val: "", key: "Conversaciones desde los anuncios", pending: true },
          { val: "", key: "Ventas atribuidas a los anuncios", pending: true },
        ],
        rows: [
          { k: "Zonas", v: "Kissimmee, Harmony, Narcoossee, Lake Nona" },
          { k: "Periodo", v: "", pending: true },
          { k: "Canal", v: "Instagram y Facebook" },
        ],
      },
      {
        tab: "Onyx and Oak",
        industry: "Spa",
        client: "Onyx and Oak Spa",
        tag: "Spa · Round Rock, Texas",
        before:
          "Onyx and Oak ya invertía en anuncios con formulario y venía de dos meses de ventas bajas. La decisión fue cambiar el camino: que la persona interesada le escriba directo al spa, en vez de dejar sus datos y esperar una llamada.",
        did: [
          "Cambio de campañas de formulario a campañas de mensajes por WhatsApp.",
          "Campaña nueva armada con los anuncios que mejor habían funcionado en la cuenta.",
        ],
        bigNum: "111",
        bigLabel: "Conversaciones por WhatsApp en los primeros 12 días de la campaña nueva",
        metrics: [
          { val: "$4.26", key: "Costo por conversación" },
          { val: "", key: "Ventas atribuidas a los anuncios", pending: true },
        ],
        rows: [
          { k: "Inversión en anuncios", v: "$473" },
          { k: "Periodo", v: "23 nov al 5 dic de 2026" },
          { k: "Canal", v: "WhatsApp desde Instagram y Facebook" },
        ],
        source: "Fuente: administrador de anuncios de Meta, cuenta del cliente.",
      },
      {
        tab: "IDACA",
        industry: "Diagnóstico médico",
        client: "IDACA",
        tag: "Imágenes de diagnóstico · 9 sedes",
        before:
          "IDACA facturaba $809K al mes entre 9 sedes, pero no sabía cuáles traían los ingresos. El presupuesto se repartía igual entre todas, nada se movía y llevaban 6 meses sin crecer, pagando reportes de clics e impresiones que no decían nada útil.",
        bigNum: "$1.12M",
        bigLabel: "Ingresos mensuales en 90 días, desde $809K",
        metrics: [
          { val: "+38%", key: "Crecimiento de ingresos" },
          { val: "Día 60", key: "Superaron $1M al mes" },
        ],
        rows: [
          { k: "Inversión", v: "$10K → $14K al mes" },
          { k: "Plazo", v: "90 días" },
          { k: "Canal", v: "Instagram y Facebook" },
        ],
      },
      {
        tab: "Daniela Rebollo",
        industry: "Nutrición",
        client: "Daniela Rebollo",
        tag: "Nutrióloga · Programa Reconecta · México",
        before:
          "Daniela Rebollo es nutrióloga y tiene un programa propio para mujeres en perimenopausia y menopausia. Necesitaba llenar su agenda de consultas con pacientes interesadas en su programa.",
        bigNum: "Agenda llena",
        bigLabel: "Consultas agendadas con publicidad en Instagram y Facebook",
        metrics: [
          { val: "Guía", key: "Gratuita, para captar interesadas" },
          { val: "Llamada", key: "Agendada desde la página de venta" },
        ],
        rows: [
          { k: "Embudo", v: "Guía en PDF → llamada agendada" },
          { k: "Canal", v: "Instagram y Facebook" },
          { k: "Industria", v: "Salud y nutrición" },
        ],
      },
    ] as Case[],
    logos: "Confían en Astra",
  },
  testimonials: {
    label: "Testimonios",
    t1: "Lo que dicen",
    t2: "nuestros clientes.",
    list: [
      {
        quote: "Antes de Astra invertíamos $10K al mes sin saber qué funcionaba. En 60 días pasamos el millón de dólares de ingresos mensuales. Solo la claridad ya valió la pena.",
        photo: "/testimonial-idaca.png",
        name: "Leyse Orlando",
        role: "Gerente General · IDACA",
      },
      {
        quote: "Pasamos de 35 pedidos al día a más de 100 en 75 días. Tuvimos que pausar porque nos quedamos sin inventario, un problema que nunca había tenido.",
        photo: "/testimonial-onetool.png",
        name: "Oswaldo Arias",
        role: "CEO · OneTool · Colombia",
      },
      {
        quote: "Dependíamos por completo de los referidos. Ahora entran entre 8 y 12 gimnasios nuevos cada mes en 12 países, en automático.",
        photo: "/testimonial-xcore.png",
        name: "José Quintero",
        role: "CEO · Xcore.fit · México",
      },
    ],
  },
  why: {
    label: "Por qué Astra",
    t1: "No todas las agencias",
    t2: "son iguales.",
    other: "Otras agencias",
    astra: "Astra Agency",
    rows: [
      ["Un junior que no conoces maneja tu cuenta", "Quien arma tu plan maneja tu cuenta"],
      ["Reportes llenos de clics e impresiones", "Ves cuántos clientes llegan y cuánto cuesta cada uno"],
      ["La cuenta queda a su nombre", "Tu cuenta, a tu nombre, siempre"],
      ["Meses de prueba antes de ver algo", "Primeros resultados en 30 días"],
      ["El mismo anuncio para todos sus clientes", "Anuncios para tu servicio y tu zona"],
    ],
  },
  start: {
    label: "Primer mes",
    t1: "Así arranca",
    t2: "tu primer mes.",
    sub: "Cuatro etapas, en orden. De la primera llamada a tus primeros clientes en 14 días o menos.",
    steps: [
      { k: "Día 1 a 3", t: "Estudio", d: "Llamada inicial, revisión de tu cuenta, de tu zona y de tu competencia." },
      { k: "Día 4 a 7", t: "Anuncios", d: "Guiones, piezas y textos pensados para tu servicio y tu cliente." },
      { k: "Día 8 a 14", t: "Lanzamiento", d: "Campañas activas y WhatsApp conectado. Llegan los primeros mensajes." },
      { k: "Semana 3 en adelante", t: "Mejora constante", d: "Revisión semanal: lo que trae clientes se escala, lo que no se corta." },
    ],
  },
  faq: {
    label: "Preguntas",
    t1: "Preguntas que",
    t2: "seguro tienes.",
    list: [
      { q: "¿Trabajan con negocios que nunca han hecho publicidad?", a: "Sí. Empezamos midiendo qué servicio y qué anuncio traen clientes, y desde ahí crecemos con lo que funciona." },
      { q: "¿Cuánto tengo que invertir en anuncios?", a: "Depende de tu servicio, tu ciudad y cuántos clientes quieres al mes. En la primera conversación te damos una cifra concreta para tu caso." },
      { q: "¿En cuánto tiempo veo resultados?", a: "Las campañas salen en las primeras 2 semanas y los primeros resultados se miden dentro de los primeros 30 días." },
      { q: "¿La cuenta publicitaria queda a mi nombre?", a: "Sí, siempre. La cuenta, los anuncios y los datos son tuyos. Si un día dejas de trabajar con nosotros, todo se queda contigo." },
      { q: "¿Atienden en español y en inglés?", a: "Sí. Trabajamos con negocios en Estados Unidos y Latinoamérica, en los dos idiomas." },
    ],
  },
  cta: {
    label: "Auditoría gratuita",
    t1: "Llena tu agenda con",
    t2: "clientes de tu zona.",
    sub: "Escríbenos por WhatsApp. Revisamos tu negocio y tu publicidad, y te decimos qué haríamos. Sin presión.",
    button: "Escríbenos por WhatsApp",
    note: "Para negocios de servicios en Estados Unidos y Latinoamérica.",
  },
  footer: "© 2026 Astra Agency. Todos los derechos reservados.",
  langSwitch: "EN",
};

export type Dict = typeof es;

const en: Dict = {
  meta: {
    title: "Astra Agency | More clients for service businesses",
    description:
      "Instagram and Facebook ads for spas, med spas, salons, dentists and service businesses. People from your area who reach out ready to book.",
  },
  wa: "Hi, I came from Astra's website and I'd like a free audit of my ads.",
  nav: {
    links: [
      { id: "problem", label: "Problem" },
      { id: "cases", label: "Results" },
      { id: "why", label: "Why Astra" },
      { id: "start", label: "First month" },
      { id: "questions", label: "FAQ" },
    ],
    cta: "Message us",
    menu: "Menu",
  },
  hero: {
    badge: "Ad agency for service businesses",
    l1: "More bookings.",
    l2: "More clients.",
    l3: "Every week.",
    sub: "Instagram and Facebook ads for spas, med spas, salons, dentists and service businesses. We bring in people from your area who reach out",
    subStrong: "ready to book.",
    bullets: [
      { b: "Clients from your area.", t: "Ads shown only to people who can actually get to your business." },
      { b: "Measured in clients, not clicks.", t: "Every week you see how many clients came in and what each one cost." },
      { b: "Your account, your name.", t: "The ad account and the data are yours, always." },
    ],
    cta: "I want more clients",
    note: "No commitment. We reply on WhatsApp.",
    mock: {
      chat1: "Hi, I saw your ad. Any openings this Friday?",
      chat2: "Hi! Yes, we have 10:00 and 3:30. Which one works?",
      chat3: "3:30 please",
      booked: "Booked",
      agenda: "This week's calendar",
      leads: "New clients",
      week: "This week",
      days: ["M", "T", "W", "T", "F", "S"],
    },
  },
  glance: [
    { k: "Experience", v: "5 years", d: "in digital marketing" },
    { k: "Focus", v: "Clients", d: "every decision measured in bookings and sales" },
    { k: "Communication", v: "24/7", d: "direct WhatsApp with your team" },
    { k: "Review", v: "Weekly", d: "metrics and adjustments every week" },
  ],
  marquee: ["Spas", "Med spas", "Beauty salons", "Dentists", "Dental clinics", "Home services", "Local businesses", "Service businesses"],
  problem: {
    label: "The problem",
    t1: "Where you're losing",
    t2: "your clients.",
    sub: "You already paid for ads and your calendar looks the same. It's almost always one of these three things.",
    items: [
      { k: "Problem 1", t: "Ads shown to anyone.", d: "You get messages from people outside your area, or who only ask for prices and disappear." },
      { k: "Problem 2", t: "Messages, no bookings.", d: "They ask, the reply comes late or without a concrete time, and they never write back." },
      { k: "Problem 3", t: "Money without control.", d: "Nobody tells you how many clients came in or what each one cost. Every decision is a guess." },
    ],
    close: "Astra fixes all three: who sees the ad, what happens with every message, and what each client costs you.",
  },
  cases: {
    label: "Results",
    t1: "Real spas and salons.",
    t2: "Numbers from their own account.",
    sub: "First, businesses like yours. Every figure comes from the client's ads manager, with its dates.",
    situation: "The situation",
    before: "Starting point",
    did: "What we did",
    results: "Results",
    pending: "Pending data",
    list: [
      {
        tab: "Cool Fashion",
        industry: "Hair salon",
        client: "Cool Fashion Hair Salon",
        tag: "Hair salon · Color and hair treatments",
        before:
          "Cool Fashion had never run ads. The account started from zero: no history, no audiences, and no idea which service people in the area cared about most.",
        did: [
          "Message campaigns by service: hair repolarization first, then color.",
          "Ads in Spanish and in English to measure which audience responds.",
          "December color promotion, live since day 1.",
        ],
        bigNum: "130",
        bigLabel: "Conversations started from the ads in 8 weeks, on an account that began from zero",
        metrics: [
          { val: "$5.96", key: "Average cost per conversation" },
          { val: "", key: "Sales attributed to the ads", pending: true },
        ],
        rows: [
          { k: "Ad spend", v: "$774" },
          { k: "Period", v: "Oct 9 to Dec 5, 2026" },
          { k: "Channel", v: "Instagram and Facebook" },
        ],
        source: "Source: Meta ads manager, client's account.",
      },
      {
        tab: "Restoration",
        industry: "Spa",
        client: "Restoration Spa 360",
        tag: "Spa · Central Florida, United States",
        before:
          "Restoration Spa 360 serves people from the areas around the spa. The work started there: ads that only reach people who can actually get to it.",
        did: [
          "Message campaigns targeted by area: Kissimmee, Harmony, Narcoossee and Lake Nona.",
          "Automatic reply to every message, so nobody is left unanswered.",
          "Ad review to decide what stays and what gets tested next.",
        ],
        bigNum: "4 areas",
        bigLabel: "Ads shown only in the areas a client can realistically come from",
        metrics: [
          { val: "", key: "Conversations from the ads", pending: true },
          { val: "", key: "Sales attributed to the ads", pending: true },
        ],
        rows: [
          { k: "Areas", v: "Kissimmee, Harmony, Narcoossee, Lake Nona" },
          { k: "Period", v: "", pending: true },
          { k: "Channel", v: "Instagram and Facebook" },
        ],
      },
      {
        tab: "Onyx and Oak",
        industry: "Spa",
        client: "Onyx and Oak Spa",
        tag: "Spa · Round Rock, Texas",
        before:
          "Onyx and Oak was already running lead form ads and was coming off two months of low sales. The decision was to change the path: have interested people message the spa directly instead of leaving their details and waiting for a call.",
        did: [
          "Switched from lead form campaigns to WhatsApp message campaigns.",
          "New campaign built from the ads that had performed best in the account.",
        ],
        bigNum: "111",
        bigLabel: "WhatsApp conversations in the first 12 days of the new campaign",
        metrics: [
          { val: "$4.26", key: "Cost per conversation" },
          { val: "", key: "Sales attributed to the ads", pending: true },
        ],
        rows: [
          { k: "Ad spend", v: "$473" },
          { k: "Period", v: "Nov 23 to Dec 5, 2026" },
          { k: "Channel", v: "WhatsApp from Instagram and Facebook" },
        ],
        source: "Source: Meta ads manager, client's account.",
      },
      {
        tab: "IDACA",
        industry: "Medical imaging",
        client: "IDACA",
        tag: "Diagnostic imaging · 9 locations",
        before:
          "IDACA was making $809K a month across 9 locations, but had no idea which ones were driving revenue. Budget was split evenly, nothing moved, and growth had been flat for 6 months while they paid for reports full of clicks and impressions.",
        bigNum: "$1.12M",
        bigLabel: "Monthly revenue in 90 days, up from $809K",
        metrics: [
          { val: "+38%", key: "Revenue growth" },
          { val: "Day 60", key: "Crossed $1M a month" },
        ],
        rows: [
          { k: "Ad spend", v: "$10K → $14K/mo" },
          { k: "Timeline", v: "90 days" },
          { k: "Channel", v: "Instagram and Facebook" },
        ],
      },
      {
        tab: "Daniela Rebollo",
        industry: "Nutrition",
        client: "Daniela Rebollo",
        tag: "Nutritionist · Reconecta program · Mexico",
        before:
          "Daniela Rebollo is a nutritionist with her own program for women in perimenopause and menopause. She needed to fill her consultation calendar with patients interested in her program.",
        bigNum: "Fully booked",
        bigLabel: "Consultations booked through Instagram and Facebook ads",
        metrics: [
          { val: "Guide", key: "Free, to capture interested women" },
          { val: "Call", key: "Booked from the sales page" },
        ],
        rows: [
          { k: "Funnel", v: "PDF guide → booked call" },
          { k: "Channel", v: "Instagram and Facebook" },
          { k: "Industry", v: "Health and nutrition" },
        ],
      },
    ],
    logos: "Trusted by",
  },
  testimonials: {
    label: "Testimonials",
    t1: "What our",
    t2: "clients say.",
    list: [
      {
        quote: "Before Astra, we were spending $10K a month with no idea what was working. Within 60 days we crossed $1M in monthly revenue. The clarity alone was worth it.",
        photo: "/testimonial-idaca.png",
        name: "Leyse Orlando",
        role: "General Manager · IDACA",
      },
      {
        quote: "We went from 35 orders a day to over 100 in 75 days. We had to pause because we ran out of inventory, a problem I'd never had before.",
        photo: "/testimonial-onetool.png",
        name: "Oswaldo Arias",
        role: "CEO · OneTool · Colombia",
      },
      {
        quote: "We were completely dependent on referrals. Now we have 8 to 12 new gyms signing every month across 12 countries, on autopilot.",
        photo: "/testimonial-xcore.png",
        name: "José Quintero",
        role: "CEO · Xcore.fit · Mexico",
      },
    ],
  },
  why: {
    label: "Why Astra",
    t1: "Not all agencies",
    t2: "are the same.",
    other: "Other agencies",
    astra: "Astra Agency",
    rows: [
      ["A junior you never met runs your account", "The strategist who builds your plan runs your account"],
      ["Reports full of clicks and impressions", "You see how many clients come in and what each one costs"],
      ["They own your ad account", "Your account, your name, always"],
      ["Months of \"testing\" before anything moves", "First results within 30 days"],
      ["The same ad for every client", "Ads built for your service and your area"],
    ],
  },
  start: {
    label: "First month",
    t1: "How your",
    t2: "first month starts.",
    sub: "Four stages, in order. From the first call to your first clients in 14 days or less.",
    steps: [
      { k: "Day 1 to 3", t: "Research", d: "Kickoff call, review of your account, your area and your competitors." },
      { k: "Day 4 to 7", t: "Ads", d: "Scripts, creatives and copy built for your service and your client." },
      { k: "Day 8 to 14", t: "Launch", d: "Campaigns live and WhatsApp connected. The first messages come in." },
      { k: "Week 3 onward", t: "Constant improvement", d: "Weekly review: what brings clients gets scaled, what doesn't gets cut." },
    ],
  },
  faq: {
    label: "FAQ",
    t1: "Questions you",
    t2: "probably have.",
    list: [
      { q: "Do you work with businesses that have never run ads?", a: "Yes. We start by measuring which service and which ad bring in clients, and we grow from what works." },
      { q: "How much do I need to spend on ads?", a: "It depends on your service, your city and how many clients you want each month. On our first conversation we give you a concrete number for your case." },
      { q: "How soon will I see results?", a: "Campaigns go live within the first 2 weeks, and first results are measured within the first 30 days." },
      { q: "Is the ad account in my name?", a: "Yes, always. The account, the ads and the data are yours. If you ever stop working with us, everything stays with you." },
      { q: "Do you work in English and Spanish?", a: "Yes. We work with businesses in the United States and Latin America, in both languages." },
    ],
  },
  cta: {
    label: "Free audit",
    t1: "Fill your calendar with",
    t2: "clients from your area.",
    sub: "Message us on WhatsApp. We'll look at your business and your ads, and tell you exactly what we'd do. No pressure.",
    button: "Message us on WhatsApp",
    note: "For service businesses in the United States and Latin America.",
  },
  footer: "© 2026 Astra Agency. All rights reserved.",
  langSwitch: "ES",
};

export const dictionaries: Record<Locale, Dict> = { es, en };

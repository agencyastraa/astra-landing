export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const WA = "17863652119";
export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

const es = {
  meta: {
    title: "Astra Agency | Más clientes para negocios de servicios",
    description:
      "Publicidad en Meta y Google para spas, med spas, salones, dentistas y negocios de servicios. Citas nuevas todos los días con clientes de tu zona.",
  },
  wa: "Hola, vengo de la web de Astra y quiero una auditoría gratuita de mi publicidad.",
  nav: {
    links: [
      { id: "problem", label: "Problema" },
      { id: "channels", label: "Meta y Google" },
      { id: "cases", label: "Clientes" },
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
    l3: "Todos los días.",
    sub: "Publicidad en Meta (Instagram y Facebook) y en Google para spas, med spas, salones, dentistas y negocios de servicios. Atraemos clientes de tu zona que te escriben",
    subStrong: "listos para agendar.",
    bullets: [
      { b: "Clientes de tu zona.", t: "Anuncios dirigidos solo a quien puede llegar a tu negocio." },
      { b: "Medido en citas, no en clics.", t: "Ves cuántas citas se agendan cada día y cuánto cuesta cada una." },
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
      leads: "Citas por día",
      week: "Esta semana",
      days: ["L", "M", "M", "J", "V", "S"],
      week7: ["L", "M", "M", "J", "V", "S", "D"],
    },
  },
  glance: [
    { k: "Experiencia", v: "5 años", d: "en marketing digital" },
    { k: "Objetivo", v: "Citas diarias", d: "una agenda con citas nuevas todos los días" },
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
  channels: {
    label: "Dónde anunciamos",
    t1: "Meta y Google.",
    t2: "Un objetivo: citas todos los días.",
    sub: "Los dos canales hacen trabajos distintos. Los manejamos juntos y los medimos igual: por las citas que entran a tu agenda.",
    items: [
      {
        k: "Meta",
        t: "Instagram y Facebook",
        d: "Para la persona de tu zona que todavía no te conoce. Ve tu servicio en un anuncio y te escribe por WhatsApp o Instagram para agendar.",
        points: ["Anuncios de tu servicio, solo en tu zona", "Mensajes directos a tu WhatsApp", "Respuesta rápida para cerrar la cita"],
      },
      {
        k: "Google",
        t: "Búsqueda de Google",
        d: "Para la persona que ya está buscando lo que ofreces. Escribe tu servicio y su ciudad, y tu negocio aparece en esa búsqueda con el botón para llamar o reservar.",
        points: ["Búsquedas de tu servicio en tu ciudad", "Llamadas y reservas desde el anuncio", "Solo pagas cuando alguien hace clic"],
      },
    ],
    close: "La medida es la misma en los dos: cuántas citas nuevas entran cada día.",
  },
  cases: {
    label: "Clientes",
    t1: "Negocios con los que",
    t2: "hemos trabajado.",
    sub: "Spas, salones y negocios de salud. Entra a sus cuentas de Instagram y míralos por ti mismo.",
    cta: "Ver en Instagram",
    list: [
      { name: "Cool Fashion Salon", type: "Salón de belleza", place: "Aurora, Illinois", handle: "cool_fashion_salon" },
      { name: "Restoration Spa 360", type: "Spa", place: "Saint Cloud, Florida", handle: "restorationspa360" },
      { name: "Onyx and Oak Spa", type: "Spa", place: "Round Rock, Texas", handle: "onyxandoak.spa" },
      { name: "IDACA", type: "Diagnóstico por imágenes", place: "Venezuela", handle: "idaca_venezuela" },
      { name: "Daniela Rebollo", type: "Nutrición", place: "México", handle: "danielarebollo.nut" },
    ],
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
      { q: "¿Trabajan con Google además de Instagram y Facebook?", a: "Sí. Manejamos publicidad en Meta (Instagram y Facebook) y en Google. Según tu servicio y tu zona te decimos con cuál conviene empezar y cuándo sumar el otro." },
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
      "Meta and Google ads for spas, med spas, salons, dentists and service businesses. New bookings every day from people in your area.",
  },
  wa: "Hi, I came from Astra's website and I'd like a free audit of my ads.",
  nav: {
    links: [
      { id: "problem", label: "Problem" },
      { id: "channels", label: "Meta and Google" },
      { id: "cases", label: "Clients" },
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
    l3: "Every day.",
    sub: "Meta (Instagram and Facebook) and Google ads for spas, med spas, salons, dentists and service businesses. We bring in people from your area who reach out",
    subStrong: "ready to book.",
    bullets: [
      { b: "Clients from your area.", t: "Ads shown only to people who can actually get to your business." },
      { b: "Measured in bookings, not clicks.", t: "You see how many appointments get booked each day and what each one costs." },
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
      leads: "Bookings per day",
      week: "This week",
      days: ["M", "T", "W", "T", "F", "S"],
      week7: ["M", "T", "W", "T", "F", "S", "S"],
    },
  },
  glance: [
    { k: "Experience", v: "5 years", d: "in digital marketing" },
    { k: "Goal", v: "Daily bookings", d: "a calendar with new appointments every day" },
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
  channels: {
    label: "Where we advertise",
    t1: "Meta and Google.",
    t2: "One goal: bookings every day.",
    sub: "The two channels do different jobs. We run them together and measure them the same way: by the appointments that land on your calendar.",
    items: [
      {
        k: "Meta",
        t: "Instagram and Facebook",
        d: "For the person in your area who doesn't know you yet. They see your service in an ad and message you on WhatsApp or Instagram to book.",
        points: ["Ads for your service, only in your area", "Messages straight to your WhatsApp", "Fast replies to lock in the appointment"],
      },
      {
        k: "Google",
        t: "Google Search",
        d: "For the person already looking for what you offer. They type your service and their city, and your business shows up in that search with a button to call or book.",
        points: ["Searches for your service in your city", "Calls and bookings straight from the ad", "You only pay when someone clicks"],
      },
    ],
    close: "The measure is the same on both: how many new bookings come in each day.",
  },
  cases: {
    label: "Clients",
    t1: "Businesses we've",
    t2: "worked with.",
    sub: "Spas, salons and health businesses. Open their Instagram accounts and see them for yourself.",
    cta: "View on Instagram",
    list: [
      { name: "Cool Fashion Salon", type: "Hair salon", place: "Aurora, Illinois", handle: "cool_fashion_salon" },
      { name: "Restoration Spa 360", type: "Spa", place: "Saint Cloud, Florida", handle: "restorationspa360" },
      { name: "Onyx and Oak Spa", type: "Spa", place: "Round Rock, Texas", handle: "onyxandoak.spa" },
      { name: "IDACA", type: "Diagnostic imaging", place: "Venezuela", handle: "idaca_venezuela" },
      { name: "Daniela Rebollo", type: "Nutrition", place: "Mexico", handle: "danielarebollo.nut" },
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
      { q: "Do you run Google ads as well as Instagram and Facebook?", a: "Yes. We run ads on Meta (Instagram and Facebook) and on Google. Based on your service and your area, we tell you which one to start with and when to add the other." },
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

export type Locale = "en" | "es" | "fr";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
};

export const translations: Record<Locale, Record<string, any>> = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      development: "Development",
      marketing: "Marketing",
      work: "Our Work",
      caseStudies: "Case Studies",
      technology: "Technology",
      about: "About",
      contact: "Contact",
      blog: "Blog",
      bookCall: "Book a call",
    },
    hero: {
      headline: "Websites, apps & AI systems that",
      accent: "grow your business.",
      sub: "We build websites and mobile apps and run digital marketing campaigns for Lucknow businesses. Across India, we build AI agents for bookings, support and follow-ups.",
      primary: "Start a project",
      secondary: "Explore our work"
    },
    services: {
      title: "What we do",
      viewAll: "All services",
      items: [
        [
          "Websites & mobile apps",
          "Launch a company website, online store or booking app. We also improve existing platforms."
        ],
        [
          "AI & automation",
          "Answer questions, schedule appointments and automate follow-ups with AI connected to your tools."
        ],
        [
          "Digital marketing",
          "Reach customers through search, social media and paid ads. Track which campaigns lead to sales."
        ]
      ]
    },
    whatsapp: {
      sectionLabel: "Flagship product",
      statusBadge: "Coming soon",
      title: "WhatsApp AI Receptionist",
      sub: "When a patient messages after hours, your clinic can still take a booking request. We’re building a WhatsApp receptionist that works with your clinic’s information and schedule.",
      bullets: [
        "Answer questions about hours, fees and services",
        "Check available slots and collect appointment requests",
        "Pass requests to clinic staff for confirmation"
      ],
      cta: "Request early access",
      message: "Hi Eligent AI! I’d like to request early access to the WhatsApp AI Receptionist for my clinic.",
      sample: "Example conversation",
      business: "City Care Clinic",
      messages: [
        "Hi, can I see Dr Mehra tomorrow morning?",
        "There are slots at 9:30 am and 11 am. Which would you prefer?",
        "11 am, please.",
        "I’ve sent your 11 am request to the clinic. The team will confirm it here."
      ],
      for: "for clinics",
      preview: "Try the clinic preview",
      later: "We’re also developing a version for salons."
    },
    featured: {
      title: "Featured client work",
      all: "All projects",
      read: "View case study",
      descriptions: [
        "Customers can browse all 17 car care services before signing in. We also improved WhatsApp login and payment retries.",
        "A WordPress website brings the company’s publishing, events and consulting work together with a gallery and enquiry form."
      ]
    },
    projects: {
      title: "Live AI demos",
      launch: "Open live demo",
      select: "Demo selection",
      stackLabel: "Tech Stack",
      demo: {
        badge: "Live",
        title: "Try it right here",
        subtitle: "Real system · HimCity Hospital demo",
        hint: "This is the actual production AI — ask about timings, fees or doctors, or type 'book appointment'.",
        placeholder: "Ask the front desk anything…",
        chips: ["What are the OPD timings?", "Which insurance is accepted?", "Book an appointment"],
        error: "Connection hiccup — please try again in a moment.",
        noReply: "A staff member will reply in the live widget — try another question here!",
      },
      items: [
        {
          subtitle: "AI Receptionist for Clinics & Hospitals",
          description:
            "Try a website receptionist for clinics. Ask about opening hours or choose an available appointment. Staff receive the request and can confirm it from their dashboard.",
          features: [
            "24/7 patient chat, grounded in clinic docs",
            "In-chat booking with real time slots",
            "Instant staff alerts on Telegram",
            "One-tap confirm staff dashboard",
          ],
        },
        {
          subtitle: "AI Customer Support Platform",
          description:
            "Multi-tenant AI customer support platform that resolves queries end-to-end. A LangGraph-powered agent answers from your knowledge base, scores its own confidence in real time, and escalates to a human only when needed — with analytics and CSAT tracking built in.",
          features: [
            "LangGraph multi-step AI agent",
            "Real-time confidence scoring",
            "Smart human escalation",
            "Analytics & CSAT tracking",
          ],
        },
        {
          subtitle: "Business Intelligence AI",
          description:
            "AI-powered business analytics system that allows users to ask questions about business data in natural language. The system automatically generates SQL queries, retrieves data, creates charts, and provides AI-driven insights.",
          features: [
            "Natural language → SQL queries",
            "Automated business insights",
            "Interactive charts & dashboards",
            "Business analytics reporting",
          ],
        },
        {
          subtitle: "Internal Knowledge Assistant",
          description:
            "AI internal company assistant designed to help teams retrieve knowledge, analyze data and generate reports. The system uses RAG architecture and SQL agents to access company knowledge and structured data.",
          features: [
            "Knowledge retrieval from documents",
            "Business analytics queries",
            "Role-based access system",
            "AI-generated reports",
          ],
        },
      ],
    },
    caseStudies: {
      sectionLabel: "Deep Dives",
      title: "How Our AI Systems Work",
      sub: "From problem to architecture — a look inside what we build and how.",
      archNote: "Architecture overview · Detailed diagram in project documentation",
      labels: {
        problem: "Problem",
        solution: "Solution",
        architecture: "Architecture",
        stack: "Tech Stack",
        outcome: "Outcome",
      },
      items: [
        {
          sections: [
            "Support teams drown in repetitive questions. Customers wait hours for answers, agents burn out, and scaling support traditionally means hiring more people.",
            "A multi-tenant AI support platform. A LangGraph agent understands each query, answers from the company knowledge base, and self-scores its confidence — auto-resolving routine tickets and escalating edge cases to humans.",
            "LangGraph state machine orchestrating intent routing, RAG retrieval, response generation, and confidence scoring. FastAPI backend with JWT auth and role-based multi-tenant workspaces. Next.js dashboard with live analytics and CSAT tracking.",
            "Python · LangGraph · OpenAI API · FastAPI · Next.js · PostgreSQL · RAG",
            "Designed so routine queries get resolved in seconds, 24/7, while humans handle only the conversations that truly need them — support scales without new headcount, with deflection and CSAT metrics visible in real time.",
          ],
        },
        {
          sections: [
            "Business analysts spent hours writing SQL queries and building charts manually. Non-technical stakeholders couldn't access data insights without developer support, creating bottlenecks in decision-making.",
            "A natural language interface connected to a PostgreSQL analytics database. Users type questions in plain English — the AI generates SQL, runs the query, and returns charts and written insights automatically.",
            "LangChain SQL agent with OpenAI GPT-4 for query generation. Streamlit frontend for the chat interface. Plotly for dynamic chart rendering. Neon Database for scalable serverless PostgreSQL.",
            "Python · LangChain · OpenAI API (GPT-4) · PostgreSQL · Neon Database · Plotly · Streamlit",
            "Non-technical teams now query live business data in seconds — no SQL, no analyst dependency. What took 30+ minutes of manual reporting is fully automated, freeing the data team to focus on strategy instead of repetitive requests.",
          ],
        },
        {
          sections: [
            "Company knowledge was scattered across documents, wikis, and databases. Employees lost significant time searching for information and generating reports manually from disparate sources.",
            "A unified AI assistant combining RAG for unstructured documents and a SQL agent for structured data. Team members ask questions and receive accurate, sourced answers and auto-generated reports.",
            "RAG pipeline with vector embeddings for document retrieval. LangChain agents orchestrate between document search and database queries. Role-based permissions control data access per user.",
            "Python · LangChain · OpenAI API · PostgreSQL · Neon Database · RAG Architecture · Streamlit",
            "Instead of switching between tools and documents, teams now interact with a single AI system that understands both knowledge and data - turning scattered information into an accessible, reliable decision layer.",
          ],
        },
      ],
    },
    technology: {
      sectionLabel: "Our Stack",
      title: "Technologies We Use",
      sub: "A focused stack of proven technologies for building production AI systems.",
      items: [
        { name: "Python", category: "Language", description: "Core language for all AI system development" },
        { name: "LangChain", category: "Framework", description: "AI agent orchestration and chain management" },
        { name: "OpenAI API", category: "AI", description: "GPT-4 models for reasoning and generation" },
        { name: "PostgreSQL", category: "Database", description: "Structured data storage and SQL analytics" },
        { name: "Neon Database", category: "Database", description: "Serverless PostgreSQL with branching & scaling" },
        { name: "RAG Systems", category: "Architecture", description: "Retrieval-augmented generation for knowledge bases" },
        { name: "AI Agents", category: "Architecture", description: "Autonomous multi-step AI reasoning systems" },
        { name: "Streamlit", category: "Frontend", description: "Rapid AI application frontend deployment" },
        { name: "Plotly", category: "Visualization", description: "Interactive data visualizations and charts" },
      ],
    },
    process: {
      why: "Why choose Eligent AI?",
      values: [
        [
          "Clear pricing",
          "You get a written scope, timeline and price before work begins. We list recurring costs separately."
        ],
        [
          "Code ownership",
          "We hand over your custom code and show your team how to manage the project."
        ],
        [
          "Support after launch",
          "We help with fixes after delivery and can look after updates and maintenance."
        ]
      ],
      title: "How we work",
      steps: [
        [
          "Discovery",
          "We agree on your audience, goals and budget."
        ],
        [
          "Design",
          "You review the layout, content or workflow."
        ],
        [
          "Build",
          "We develop, connect and test each part."
        ],
        [
          "Launch",
          "We publish, check and hand over the project."
        ],
        [
          "Support",
          "We review feedback and plan improvements."
        ]
      ]
    },
    about: {
      title: "Meet the founder",
      founderName: "Shadab Khan",
      founderRole: "Founder & AI engineer",
      founderBio: "I started Eligent AI in Lucknow, India. I work directly with you from our first conversation through launch, whether you’re improving an existing platform or building your first one.",
      founderCta: "Connect on LinkedIn"
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        [
          "Can you improve my existing website or app?",
          "Yes. We review your current platform, prioritise fixes and test changes before release. For Urban Wash, that included WhatsApp login, bookings and payment retries."
        ],
        [
          "Is the WhatsApp AI Receptionist available now?",
          "We’re preparing the first release for clinics. You can request early access on WhatsApp. A salon edition is also in development. The AI Front Desk website demo is available today."
        ],
        [
          "Can you run marketing for a website you didn’t build?",
          "Yes. We can review your current site, set up tracking and plan SEO, social content or paid campaigns around your goals."
        ],
        [
          "What will my project cost?",
          "After a free discovery call, we quote the work based on scope. Hosting, third-party tools and advertising spend are listed separately where relevant."
        ],
        [
          "How long will the work take?",
          "The timeline depends on the pages, features and integrations you need. We agree on milestones before starting and share what we need from you at each stage."
        ]
      ]
    },
    contact: {
      formTitle: "Send us a message",
      projectType: "Project Type",
      budget: "Estimated Budget (optional)",
      response: "We typically respond within 12 hours",
      steps: ["We review your goals and any existing work.","We arrange a free 30-minute call.","You receive a proposal with a timeline and price."],
      sectionLabel: "Get in Touch",
      title1: "Start Building with",
      title2: "Eligent AI",
      sub: "Tell us about your business, the project you have in mind and what you want to achieve.",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell us about your project or question...",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submitBtn: "Send Message",
      sending: "Sending...",
      successTitle: "Message Sent!",
      successSub: "Thanks for reaching out. We'll review your message and get back to you shortly.",
      sendAnother: "Send another message",
    },
    footer: {
      tagline: "Websites, mobile apps, AI automation and digital marketing for businesses worldwide.",
      location: "Lucknow, India",
      websites: "Website development",
      apps: "Mobile app development",
      automation: "AI & automation",
      marketing: "Digital marketing",
      flagship: "WhatsApp AI for clinics",
      company: "Company",
      faq: "FAQs",
      chat: "Chat on WhatsApp",
      hours: "Mon–Sat, 9 am–10 pm IST",
      call: "Book a free 30-min call",
      privacy: "Privacy policy",
      copyright: "All rights reserved.",
      backTop: "Back to top",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      development: "Desarrollo",
      marketing: "Marketing",
      work: "Proyectos",
      caseStudies: "Casos de Uso",
      technology: "Tecnología",
      about: "Nosotros",
      contact: "Contacto",
      blog: "Blog",
      bookCall: "Reservar llamada",
    },
    hero: {
      headline: "Sitios web, apps e IA para",
      accent: "hacer crecer tu negocio.",
      sub: "Creamos sitios web, aplicaciones móviles y campañas de marketing digital para negocios de Lucknow. En toda la India desarrollamos agentes de IA para reservas, atención y seguimiento.",
      primary: "Iniciar un proyecto",
      secondary: "Ver proyectos"
    },
    services: {
      title: "Qué hacemos",
      viewAll: "Todos los servicios",
      items: [
        [
          "Sitios web y apps",
          "Creamos páginas web, tiendas y sistemas de reservas. También mejoramos plataformas existentes."
        ],
        [
          "IA y automatización",
          "Responde preguntas, agenda citas y automatiza el seguimiento con IA conectada a tus herramientas."
        ],
        [
          "Marketing digital",
          "Llega a tus clientes con buscadores, redes y anuncios. Mide las ventas de cada campaña."
        ]
      ]
    },
    whatsapp: {
      sectionLabel: "Producto estrella",
      statusBadge: "Próximamente",
      title: "Recepcionista IA en WhatsApp",
      sub: "Estamos creando un recepcionista de WhatsApp que utilizará la información y los horarios de tu clínica para atender solicitudes fuera de horario.",
      bullets: [
        "Responde sobre horarios, tarifas y servicios",
        "Consulta la disponibilidad y recibe solicitudes",
        "Envía las solicitudes al personal para su confirmación"
      ],
      cta: "Solicitar acceso para mi clínica",
      message: "¡Hola! Me interesa el acceso anticipado al recepcionista IA en WhatsApp para mi clínica.",
      sample: "Conversación de ejemplo",
      business: "Clínica City Care",
      messages: [
        "¿Puedo ver al Dr. Mehra mañana por la mañana?",
        "Hay citas a las 9:30 y a las 11. ¿Qué hora prefieres?",
        "A las 11, por favor.",
        "He enviado la solicitud para las 11 a la clínica. El equipo te confirmará por aquí."
      ],
      for: "para clínicas",
      preview: "Probar la vista previa para clínicas",
      later: "También estamos desarrollando una versión para salones de belleza."
    },
    featured: {
      title: "Proyectos destacados",
      all: "Todos los proyectos",
      read: "Ver caso",
      descriptions: [
        "Los clientes pueden ver los 17 servicios antes de iniciar sesión. También mejoramos el acceso por WhatsApp y los reintentos de pago.",
        "Un sitio WordPress reúne sus servicios editoriales, eventos y consultoría con una galería y un formulario de contacto."
      ]
    },
    projects: {
      title: "Demos de IA en vivo",
      launch: "Abrir demo",
      select: "Seleccionar demo",
      stackLabel: "Tecnologías",
      demo: {
        badge: "En vivo",
        title: "Pruébalo aquí mismo",
        subtitle: "Sistema real · Demo HimCity Hospital",
        hint: "Esta es la IA de producción real — pregunta por horarios, tarifas o médicos, o escribe 'book appointment'.",
        placeholder: "Pregunta lo que quieras…",
        chips: ["What are the OPD timings?", "Which insurance is accepted?", "Book an appointment"],
        error: "Problema de conexión — inténtalo de nuevo en un momento.",
        noReply: "Un miembro del personal responderá en el widget en vivo — ¡prueba otra pregunta aquí!",
      },
      items: [
        {
          subtitle: "Recepcionista IA para Clínicas y Hospitales",
          description:
            "Una recepción con IA multi-tenant que responde a los pacientes 24/7 desde la base de conocimiento de la clínica — sin respuestas inventadas — y reserva citas con los horarios reales de los médicos dentro del chat. El personal recibe alertas instantáneas por Telegram y confirma con un clic; los pacientes reciben confirmaciones automáticas por correo. Una línea de código lo instala en cualquier web — hoy funciona en tres clínicas en vivo.",
          features: [
            "Chat de pacientes 24/7, basado en documentos",
            "Reservas en el chat con horarios reales",
            "Alertas instantáneas por Telegram",
            "Panel del personal: confirmar en un clic",
          ],
        },
        {
          subtitle: "Plataforma de Soporte al Cliente con IA",
          description:
            "Plataforma multi-tenant de soporte al cliente con IA que resuelve consultas de extremo a extremo. Un agente impulsado por LangGraph responde desde tu base de conocimiento, evalúa su propia confianza en tiempo real y escala a un humano solo cuando es necesario — con análisis y seguimiento de CSAT integrados.",
          features: [
            "Agente IA multi-paso con LangGraph",
            "Puntuación de confianza en tiempo real",
            "Escalación inteligente a humanos",
            "Análisis y seguimiento CSAT",
          ],
        },
        {
          subtitle: "IA de Inteligencia Empresarial",
          description:
            "Sistema de análisis empresarial impulsado por IA que permite a los usuarios hacer preguntas sobre datos empresariales en lenguaje natural. El sistema genera consultas SQL automáticamente, recupera datos, crea gráficos y proporciona insights.",
          features: [
            "Lenguaje natural → consultas SQL",
            "Insights empresariales automatizados",
            "Gráficos e dashboards interactivos",
            "Informes de análisis empresarial",
          ],
        },
        {
          subtitle: "Asistente de Conocimiento Interno",
          description:
            "Asistente de IA interno diseñado para ayudar a los equipos a recuperar conocimiento, analizar datos y generar informes. El sistema usa arquitectura RAG y agentes SQL para acceder al conocimiento empresarial.",
          features: [
            "Recuperación de conocimiento de documentos",
            "Consultas de análisis empresarial",
            "Sistema de acceso basado en roles",
            "Informes generados por IA",
          ],
        },
      ],
    },
    caseStudies: {
      sectionLabel: "Análisis Profundo",
      title: "Cómo Funcionan Nuestros Sistemas",
      sub: "Del problema a la arquitectura — una mirada a lo que construimos y cómo.",
      archNote: "Visión general de la arquitectura · Diagrama detallado en la documentación del proyecto",
      labels: {
        problem: "Problema",
        solution: "Solución",
        architecture: "Arquitectura",
        stack: "Tecnologías",
        outcome: "Resultado",
      },
      items: [
        {
          sections: [
            "Los equipos de soporte se ahogan en preguntas repetitivas. Los clientes esperan horas por respuestas, los agentes se agotan y escalar el soporte tradicionalmente significa contratar más personal.",
            "Una plataforma de soporte IA multi-tenant. Un agente LangGraph entiende cada consulta, responde desde la base de conocimiento de la empresa y evalúa su propia confianza — resolviendo tickets rutinarios automáticamente y escalando casos límite a humanos.",
            "Máquina de estados LangGraph que orquesta enrutamiento de intención, recuperación RAG, generación de respuestas y puntuación de confianza. Backend FastAPI con autenticación JWT y espacios multi-tenant basados en roles. Dashboard Next.js con análisis en vivo y seguimiento CSAT.",
            "Python · LangGraph · OpenAI API · FastAPI · Next.js · PostgreSQL · RAG",
            "Diseñado para que las consultas rutinarias se resuelvan en segundos, 24/7, mientras los humanos atienden solo las conversaciones que realmente los necesitan — el soporte escala sin contratar más personal, con métricas de deflección y CSAT visibles en tiempo real.",
          ],
        },
        {
          sections: [
            "Los analistas de negocio pasaban horas escribiendo consultas SQL y construyendo gráficos manualmente. Los stakeholders no técnicos no podían acceder a insights de datos sin soporte de desarrollo.",
            "Una interfaz en lenguaje natural conectada a una base de datos PostgreSQL de análisis. Los usuarios escriben preguntas en español — la IA genera SQL, ejecuta la consulta y devuelve gráficos e insights escritos automáticamente.",
            "Agente SQL de LangChain con OpenAI GPT-4 para generación de consultas. Frontend Streamlit para la interfaz de chat. Plotly para renderizado de gráficos dinámicos. Neon Database para PostgreSQL serverless escalable.",
            "Python · LangChain · OpenAI API (GPT-4) · PostgreSQL · Neon Database · Plotly · Streamlit",
            "Los miembros no técnicos del equipo ahora pueden autogestionar consultas de datos sin soporte de ingeniería. Los informes que antes requerían trabajo manual se generan en segundos.",
          ],
        },
        {
          sections: [
            "El conocimiento empresarial estaba disperso en documentos, wikis y bases de datos. Los empleados perdían tiempo significativo buscando información y generando informes manualmente.",
            "Un asistente de IA unificado que combina RAG para documentos no estructurados y un agente SQL para datos estructurados. Los miembros del equipo hacen preguntas y reciben respuestas precisas e informes autogenerados.",
            "Pipeline RAG con embeddings vectoriales para recuperación de documentos. Los agentes de LangChain orquestan entre búsqueda de documentos y consultas de bases de datos. Permisos basados en roles controlan el acceso a datos por usuario.",
            "Python · LangChain · OpenAI API · PostgreSQL · Neon Database · RAG Architecture · Streamlit",
            "Los equipos recuperan información y generan informes a través de la conversación en lugar de la búsqueda manual. Los silos de conocimiento se rompen a través de una única interfaz de IA unificada con controles de acceso apropiados.",
          ],
        },
      ],
    },
    technology: {
      sectionLabel: "Nuestro Stack",
      title: "Tecnologías que Usamos",
      sub: "Un stack enfocado de tecnologías probadas para construir sistemas de IA en producción.",
      items: [
        { name: "Python", category: "Lenguaje", description: "Lenguaje principal para el desarrollo de sistemas IA" },
        { name: "LangChain", category: "Framework", description: "Orquestación de agentes IA y gestión de cadenas" },
        { name: "OpenAI API", category: "IA", description: "Modelos GPT-4 para razonamiento y generación" },
        { name: "PostgreSQL", category: "Base de Datos", description: "Almacenamiento de datos estructurados y análisis SQL" },
        { name: "Neon Database", category: "Base de Datos", description: "PostgreSQL serverless con ramificación y escalado" },
        { name: "Sistemas RAG", category: "Arquitectura", description: "Generación aumentada por recuperación para bases de conocimiento" },
        { name: "Agentes IA", category: "Arquitectura", description: "Sistemas de razonamiento IA autónomo de múltiples pasos" },
        { name: "Streamlit", category: "Frontend", description: "Despliegue rápido de aplicaciones IA" },
        { name: "Plotly", category: "Visualización", description: "Visualizaciones de datos e gráficos interactivos" },
      ],
    },
    process: {
      why: "¿Por qué elegir Eligent AI?",
      values: [
        [
          "Precios claros",
          "Acordamos el alcance, el plazo y el precio por escrito. Los costes recurrentes se indican aparte."
        ],
        [
          "Tu código",
          "Te entregamos el código a medida y enseñamos a tu equipo a gestionar el proyecto."
        ],
        [
          "Soporte continuo",
          "Resolvemos incidencias tras el lanzamiento y ofrecemos mantenimiento."
        ]
      ],
      title: "Cómo trabajamos",
      steps: [
        [
          "Análisis",
          "Definimos público, objetivos y presupuesto."
        ],
        [
          "Diseño",
          "Revisas el diseño, el contenido o el flujo."
        ],
        [
          "Desarrollo",
          "Creamos y probamos cada parte."
        ],
        [
          "Lanzamiento",
          "Publicamos, verificamos y entregamos."
        ],
        [
          "Soporte",
          "Revisamos comentarios y mejoras."
        ]
      ]
    },
    about: {
      title: "Conoce al fundador",
      founderName: "Shadab Khan",
      founderRole: "Fundador e ingeniero de IA",
      founderBio: "Fundé Eligent AI en Lucknow, India. Trabajo contigo desde la primera conversación hasta el lanzamiento, tanto si quieres mejorar una plataforma como crear una nueva.",
      founderCta: "Conectar en LinkedIn"
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        [
          "¿Podéis mejorar mi web o app actual?",
          "Sí. Revisamos la plataforma, priorizamos los cambios y los probamos antes de publicar."
        ],
        [
          "¿Ya está disponible el recepcionista IA en WhatsApp?",
          "Preparamos la primera versión para clínicas. Puedes solicitar acceso anticipado por WhatsApp. También estamos desarrollando una versión para salones de belleza. La demo web de AI Front Desk ya está disponible."
        ],
        [
          "¿Ofrecéis marketing para una web creada por otra empresa?",
          "Sí. Revisamos tu web y planificamos el seguimiento, el SEO, las redes y los anuncios según tus objetivos."
        ],
        [
          "¿Cuánto costará mi proyecto?",
          "Tras una llamada gratuita te damos un presupuesto. El alojamiento, las herramientas y los anuncios se indican por separado."
        ],
        [
          "¿Cuánto tiempo llevará?",
          "Depende de las funciones e integraciones. Acordamos las etapas antes de empezar."
        ]
      ]
    },
    contact: {
      formTitle: "Envíanos un mensaje",
      projectType: "Tipo de proyecto",
      budget: "Presupuesto (opcional)",
      response: "Solemos responder en 12 horas",
      steps: ["Revisamos tus objetivos y el trabajo existente.","Concertamos una llamada gratuita de 30 minutos.","Recibes una propuesta con plazos y precio."],
      sectionLabel: "Contáctanos",
      title1: "Empieza a Construir con",
      title2: "Eligent AI",
      sub: "Cuéntanos sobre tu negocio, tu proyecto y lo que quieres conseguir.",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "Cuéntanos sobre tu proyecto o pregunta...",
      nameLabel: "Nombre",
      emailLabel: "Correo electrónico",
      messageLabel: "Mensaje",
      submitBtn: "Enviar Mensaje",
      sending: "Enviando...",
      successTitle: "¡Mensaje Enviado!",
      successSub: "Gracias por contactarnos. Revisaremos tu mensaje y te responderemos pronto.",
      sendAnother: "Enviar otro mensaje",
    },
    footer: {
      tagline: "Sitios web, apps, automatización con IA y marketing digital para empresas de todo el mundo.",
      location: "Lucknow, India",
      websites: "Desarrollo web",
      apps: "Aplicaciones móviles",
      automation: "IA y automatización",
      marketing: "Marketing digital",
      flagship: "IA en WhatsApp para clínicas",
      company: "Empresa",
      faq: "Preguntas frecuentes",
      chat: "Escríbenos por WhatsApp",
      hours: "Lun–sáb, 9:00–22:00 IST",
      call: "Llamada gratis de 30 min",
      privacy: "Política de privacidad",
      copyright: "Todos los derechos reservados.",
      backTop: "Volver arriba",
    },
  },

  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      development: "Développement",
      marketing: "Marketing",
      work: "Projets",
      caseStudies: "Études de Cas",
      technology: "Technologie",
      about: "À Propos",
      contact: "Contact",
      blog: "Blog",
      bookCall: "Réserver un appel",
    },
    hero: {
      headline: "Sites, applis et IA pour",
      accent: "développer votre activité.",
      sub: "À Lucknow, nous créons des sites web, des applications mobiles et des campagnes de marketing digital. Dans toute l’Inde, nos agents IA facilitent les réservations, l’assistance et le suivi client.",
      primary: "Lancer un projet",
      secondary: "Nos projets"
    },
    services: {
      title: "Nos services",
      viewAll: "Tous les services",
      items: [
        [
          "Sites et applications",
          "Site vitrine, boutique ou application de réservation. Nous améliorons aussi les plateformes existantes."
        ],
        [
          "IA et automatisation",
          "Répondez aux questions, gérez les rendez-vous et automatisez les relances avec vos outils."
        ],
        [
          "Marketing digital",
          "Attirez des clients via les moteurs de recherche, les réseaux et la publicité. Suivez les ventes par campagne."
        ]
      ]
    },
    whatsapp: {
      sectionLabel: "Produit phare",
      statusBadge: "Bientôt disponible",
      title: "Réceptionniste IA sur WhatsApp",
      sub: "Nous développons un réceptionniste WhatsApp qui utilisera les informations et les horaires de votre clinique pour recueillir les demandes même après la fermeture.",
      bullets: [
        "Répondre sur les horaires, les tarifs et les services",
        "Vérifier les créneaux et recueillir les demandes",
        "Transmettre les demandes à la clinique pour confirmation"
      ],
      cta: "Demander un accès pour ma clinique",
      message: "Bonjour ! Je souhaite un accès anticipé au réceptionniste IA sur WhatsApp pour ma clinique.",
      sample: "Exemple de conversation",
      business: "Clinique City Care",
      messages: [
        "Bonjour, le Dr Mehra est-il disponible demain matin ?",
        "Il reste 9 h 30 ou 11 h. Quel créneau préférez-vous ?",
        "11 h, merci.",
        "Votre demande pour 11 h a été transmise. La clinique vous confirmera ici le rendez-vous."
      ],
      for: "pour les cliniques",
      preview: "Essayer l’aperçu pour les cliniques",
      later: "Nous développons aussi une version pour les salons de coiffure."
    },
    featured: {
      title: "Projets clients",
      all: "Tous les projets",
      read: "Étude de cas",
      descriptions: [
        "Les clients consultent les 17 services sans se connecter. Nous avons aussi amélioré la connexion WhatsApp et les nouvelles tentatives de paiement.",
        "Un site WordPress réunit les services d’édition, les événements et le conseil avec une galerie et un formulaire de contact."
      ]
    },
    projects: {
      title: "Démos IA en direct",
      launch: "Ouvrir la démo",
      select: "Choisir une démo",
      stackLabel: "Technologies",
      items: [
        {
          subtitle: "Accueil en ligne pour les cliniques",
          description: "L’assistant web répond à partir des informations de la clinique, vérifie les disponibilités et transmet les demandes de rendez-vous à l’équipe.",
          features: ["Questions pratiques", "Disponibilités", "Alertes au personnel", "Confirmation par e-mail"],
        },
        {
          subtitle: "Plateforme IA de Support Client",
          description:
            "Plateforme multi-tenant de support client IA qui résout les demandes de bout en bout. Un agent propulsé par LangGraph répond depuis votre base de connaissances, évalue sa propre confiance en temps réel et escalade vers un humain uniquement si nécessaire — avec analyses et suivi CSAT intégrés.",
          features: [
            "Agent IA multi-étapes LangGraph",
            "Score de confiance en temps réel",
            "Escalade humaine intelligente",
            "Analyses & suivi CSAT",
          ],
        },
        {
          subtitle: "IA de Business Intelligence",
          description:
            "Système d'analyse métier alimenté par l'IA permettant aux utilisateurs de poser des questions sur les données métier en langage naturel. Le système génère automatiquement des requêtes SQL, récupère les données, crée des graphiques et fournit des insights.",
          features: [
            "Langage naturel → requêtes SQL",
            "Insights métier automatisés",
            "Graphiques et tableaux de bord interactifs",
            "Rapports d'analyse métier",
          ],
        },
        {
          subtitle: "Assistant de Connaissance Interne",
          description:
            "Assistant IA interne conçu pour aider les équipes à récupérer des connaissances, analyser des données et générer des rapports. Le système utilise l'architecture RAG et des agents SQL pour accéder aux connaissances d'entreprise.",
          features: [
            "Récupération de connaissances de documents",
            "Requêtes d'analyse métier",
            "Système d'accès basé sur les rôles",
            "Rapports générés par IA",
          ],
        },
      ],
    },
    caseStudies: {
      sectionLabel: "Analyses Approfondies",
      title: "Comment Fonctionnent Nos Systèmes",
      sub: "Du problème à l'architecture — un regard à l'intérieur de ce que nous construisons et comment.",
      archNote: "Vue d'ensemble de l'architecture · Diagramme détaillé dans la documentation du projet",
      labels: {
        problem: "Problème",
        solution: "Solution",
        architecture: "Architecture",
        stack: "Technologies",
        outcome: "Résultat",
      },
      items: [
        {
          sections: [
            "Les équipes de support croulent sous les questions répétitives. Les clients attendent des heures, les agents s'épuisent, et faire évoluer le support signifie traditionnellement embaucher davantage.",
            "Une plateforme de support IA multi-tenant. Un agent LangGraph comprend chaque demande, répond depuis la base de connaissances de l'entreprise et évalue sa propre confiance — résolvant automatiquement les tickets courants et escaladant les cas limites vers des humains.",
            "Machine à états LangGraph orchestrant le routage d'intention, la récupération RAG, la génération de réponses et le score de confiance. Backend FastAPI avec authentification JWT et espaces multi-tenant basés sur les rôles. Dashboard Next.js avec analyses en direct et suivi CSAT.",
            "Python · LangGraph · OpenAI API · FastAPI · Next.js · PostgreSQL · RAG",
            "Conçu pour que les demandes courantes soient résolues en quelques secondes, 24/7, tandis que les humains ne traitent que les conversations qui les nécessitent vraiment — le support évolue sans embauche supplémentaire, avec métriques de déflexion et CSAT visibles en temps réel.",
          ],
        },
        {
          sections: [
            "Les analystes métier passaient des heures à écrire des requêtes SQL et à construire des graphiques manuellement. Les parties prenantes non techniques ne pouvaient pas accéder aux insights de données sans support développeur.",
            "Une interface en langage naturel connectée à une base de données PostgreSQL d'analyse. Les utilisateurs tapent des questions en français — l'IA génère du SQL, exécute la requête et retourne des graphiques et des insights automatiquement.",
            "Agent SQL LangChain avec OpenAI GPT-4 pour la génération de requêtes. Frontend Streamlit pour l'interface de chat. Plotly pour le rendu de graphiques dynamiques. Neon Database pour PostgreSQL serverless évolutif.",
            "Python · LangChain · OpenAI API (GPT-4) · PostgreSQL · Neon Database · Plotly · Streamlit",
            "Les membres non techniques de l'équipe peuvent désormais effectuer eux-mêmes des requêtes de données sans support d'ingénierie. Les rapports qui nécessitaient auparavant un travail manuel sont générés en quelques secondes.",
          ],
        },
        {
          sections: [
            "Les connaissances de l'entreprise étaient dispersées dans des documents, wikis et bases de données. Les employés perdaient beaucoup de temps à rechercher des informations et à générer des rapports manuellement.",
            "Un assistant IA unifié combinant RAG pour les documents non structurés et un agent SQL pour les données structurées. Les membres de l'équipe posent des questions et reçoivent des réponses précises et des rapports autogénérés.",
            "Pipeline RAG avec des embeddings vectoriels pour la récupération de documents. Les agents LangChain orchestrent entre la recherche de documents et les requêtes de base de données. Les permissions basées sur les rôles contrôlent l'accès aux données par utilisateur.",
            "Python · LangChain · OpenAI API · PostgreSQL · Neon Database · RAG Architecture · Streamlit",
            "Les équipes récupèrent des informations et génèrent des rapports par conversation plutôt que par recherche manuelle. Les silos de connaissances sont supprimés grâce à une interface IA unifiée avec des contrôles d'accès appropriés.",
          ],
        },
      ],
    },
    technology: {
      sectionLabel: "Notre Stack",
      title: "Technologies que Nous Utilisons",
      sub: "Un stack ciblé de technologies éprouvées pour construire des systèmes IA en production.",
      items: [
        { name: "Python", category: "Langage", description: "Langage principal pour le développement de systèmes IA" },
        { name: "LangChain", category: "Framework", description: "Orchestration d'agents IA et gestion de chaînes" },
        { name: "OpenAI API", category: "IA", description: "Modèles GPT-4 pour le raisonnement et la génération" },
        { name: "PostgreSQL", category: "Base de Données", description: "Stockage de données structurées et analyses SQL" },
        { name: "Neon Database", category: "Base de Données", description: "PostgreSQL serverless avec ramification & mise à l'échelle" },
        { name: "Systèmes RAG", category: "Architecture", description: "Génération augmentée par récupération pour bases de connaissances" },
        { name: "Agents IA", category: "Architecture", description: "Systèmes de raisonnement IA autonome multi-étapes" },
        { name: "Streamlit", category: "Frontend", description: "Déploiement rapide d'applications IA" },
        { name: "Plotly", category: "Visualisation", description: "Visualisations de données et graphiques interactifs" },
      ],
    },
    process: {
      why: "Pourquoi choisir Eligent AI ?",
      values: [
        [
          "Tarifs clairs",
          "Le périmètre, le délai et le prix sont convenus par écrit. Les frais récurrents sont détaillés."
        ],
        [
          "Votre code",
          "Vous recevez le code sur mesure et votre équipe apprend à gérer le projet."
        ],
        [
          "Suivi après lancement",
          "Nous corrigeons les problèmes et proposons un service de maintenance."
        ]
      ],
      title: "Notre méthode",
      steps: [
        [
          "Découverte",
          "Définissons le public, les objectifs et le budget."
        ],
        [
          "Conception",
          "Vous validez la maquette ou le parcours."
        ],
        [
          "Réalisation",
          "Nous développons et testons chaque partie."
        ],
        [
          "Lancement",
          "Nous publions et vérifions le projet."
        ],
        [
          "Suivi",
          "Vos retours guident les améliorations."
        ]
      ]
    },
    about: {
      title: "Le fondateur",
      founderName: "Shadab Khan",
      founderRole: "Fondateur et ingénieur IA",
      founderBio: "J’ai fondé Eligent AI à Lucknow, en Inde. Je travaille directement avec vous du premier échange au lancement, pour améliorer une plateforme ou créer votre premier site.",
      founderCta: "Me suivre sur LinkedIn"
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        [
          "Pouvez-vous améliorer mon site ou mon application ?",
          "Oui. Nous examinons votre plateforme, classons les priorités et testons les modifications avant la mise en ligne."
        ],
        [
          "Le réceptionniste IA sur WhatsApp est-il disponible ?",
          "Nous préparons la première version pour les cliniques. Demandez un accès anticipé sur WhatsApp. Une version pour les salons de coiffure est également en développement. La démo web AI Front Desk est déjà disponible."
        ],
        [
          "Proposez-vous du marketing pour un site réalisé ailleurs ?",
          "Oui. Nous évaluons votre site et planifions le suivi, le référencement, les réseaux ou la publicité."
        ],
        [
          "Combien coûte un projet ?",
          "Après un appel gratuit, nous proposons un devis. Hébergement, outils et publicité sont détaillés séparément."
        ],
        [
          "Quels sont les délais ?",
          "Ils dépendent des fonctionnalités et intégrations. Nous convenons des étapes avant de commencer."
        ]
      ]
    },
    contact: {
      formTitle: "Envoyez-nous un message",
      projectType: "Type de projet",
      budget: "Budget estimé (facultatif)",
      response: "Nous répondons généralement sous 12 heures",
      steps: ["Nous examinons vos objectifs et le travail existant.","Nous organisons un appel gratuit de 30 minutes.","Vous recevez une proposition avec délais et prix."],
      sectionLabel: "Contactez-Nous",
      title1: "Commencez à Construire avec",
      title2: "Eligent AI",
      sub: "Parlez-nous de votre activité, de votre projet et de vos objectifs.",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "vous@email.com",
      messagePlaceholder: "Parlez-nous de votre projet ou de votre question...",
      nameLabel: "Nom",
      emailLabel: "Email",
      messageLabel: "Message",
      submitBtn: "Envoyer le Message",
      sending: "Envoi en cours...",
      successTitle: "Message Envoyé !",
      successSub: "Merci de nous avoir contactés. Nous examinerons votre message et vous répondrons bientôt.",
      sendAnother: "Envoyer un autre message",
    },
    footer: {
      tagline: "Sites, applications mobiles, automatisation par IA et marketing digital pour les entreprises du monde entier.",
      location: "Lucknow, Inde",
      websites: "Création de sites web",
      apps: "Applications mobiles",
      automation: "IA et automatisation",
      marketing: "Marketing digital",
      flagship: "IA WhatsApp pour cliniques",
      company: "Entreprise",
      faq: "FAQ",
      chat: "Écrire sur WhatsApp",
      hours: "Lun–sam, 9 h–22 h IST",
      call: "Appel gratuit de 30 min",
      privacy: "Confidentialité",
      copyright: "Tous droits réservés.",
      backTop: "Retour en haut",
    },
  },
};

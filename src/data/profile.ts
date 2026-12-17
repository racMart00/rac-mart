export const site = {
  url: "https://rac-mart.com",
  name: "Rafael A. Castillo Martínez",
  givenName: "Rafael",
  familyName: "Castillo Martínez",
  alternateName: [
    "Rafael Alejandro Castillo Martínez",
    "Rafael Castillo Martínez",
    "Rafael Castillo",
    "racMart",
    "racmart",
    "RAC MART",
  ],
  email: "racmart00@gmail.com",
  jobTitle: "Project Manager",
  worksFor: {
    name: "Codiva.dev",
    url: "https://codiva.dev",
  },
  alumniOf: "Universidad de Ciencias Informáticas",
  address: {
    locality: "Anna Regina",
    region: "Pomeroon-Supenaam",
    country: "GY",
  },
  location: "Anna Regina, Pomeroon-Supenaam, Guyana",
  sameAs: [
    "https://www.linkedin.com/in/racmart",
    "https://github.com/racMart00",
    "https://x.com/rac_mart",
  ],
} as const;

export type Locale = "es" | "en";

export interface Bullet {
  title: string;
  body: string;
}

export interface Role {
  id: string;
  title: string;
  org: string;
  period: string;
  start: string;
  end?: string;
  bullets: Bullet[];
}

export interface Study {
  title: string;
  period: string;
  start: string;
  end: string;
  school: string;
  place: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

export interface SoftSkill {
  title: string;
  body: string;
}

export interface Copy {
  htmlLang: Locale;
  ogLocale: string;
  title: string;
  description: string;
  skip: string;
  nav: { href: string; label: string }[];
  langLabel: string;
  otherLang: { href: string; label: string };
  aka: string;
  role: string;
  tagline: string;
  aboutTitle: string;
  about: string;
  experienceTitle: string;
  roles: Role[];
  skillsTitle: string;
  technical: SkillGroup[];
  softTitle: string;
  soft: SoftSkill[];
  educationTitle: string;
  studies: Study[];
  languagesTitle: string;
  languages: { name: string; level: string }[];
  contactTitle: string;
  contactLead: string;
  contactNote: string;
  form: {
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    ok: string;
    err: string;
    invalid: string;
    missing: string;
  };
}

const es: Copy = {
  htmlLang: "es",
  ogLocale: "es_ES",
  title: "Rafael A. Castillo Martínez (racmart) | Project Manager",
  description:
    "Rafael A. Castillo Martínez, racmart, es ingeniero en ciencias informáticas y Project Manager en Codiva.dev. Anna Regina, Guyana. También Rafael Alejandro Castillo Martínez y Rafael Castillo.",
  skip: "Saltar al contenido",
  nav: [
    { href: "#experiencia", label: "Experiencia" },
    { href: "#habilidades", label: "Habilidades" },
    { href: "#estudios", label: "Estudios" },
    { href: "#contacto", label: "Contacto" },
  ],
  langLabel: "Idioma",
  otherLang: { href: "/en/", label: "English" },
  aka: "Rafael Alejandro Castillo Martínez · racMart · Rafael Castillo",
  role: "Project Manager en Codiva.dev",
  tagline: "Ingeniero con visión empresarial",
  aboutTitle: "Perfil",
  about:
    "Ingeniero en Ciencias Informáticas y Project Manager con visión empresarial. Lidero iniciativas de producto y tecnología desde discovery hasta release—alineando stakeholders, gobernando la entrega Ágil y protegiendo el ROI y los plazos. Conecto negocio, diseño e ingeniería para que los equipos entreguen resultados que importan, con experiencia práctica en soluciones digitales (incluyendo Odoo y Flutter).",
  experienceTitle: "Experiencia",
  roles: [
    {
      id: "codiva-pm",
      title: "Project Manager",
      org: "Codiva.dev, Polanco, México",
      period: "Ago. 2026 — hoy",
      start: "2026-08",
      bullets: [
        {
          title: "Planificación y ejecución de entregas",
          body: "Coordinación de alcance, hitos y dependencias para llevar iniciativas de producto y tecnología desde discovery hasta release, con seguimiento continuo del progreso.",
        },
        {
          title: "Alineación con stakeholders",
          body: "Interlocución entre negocio, diseño y desarrollo; priorización de backlog y comunicación clara de riesgos, avances y decisiones.",
        },
        {
          title: "Gobierno ágil",
          body: "Facilitación de rituales SCRUM (planning, dailies, reviews, retros) y mejora del flujo de trabajo para cumplir plazos sin sacrificar calidad.",
        },
        {
          title: "Control de alcance y riesgos",
          body: "Gestión de cambios, impedimentos y trade-offs técnicos y comerciales para proteger el ROI del proyecto y la fecha de entrega.",
        },
      ],
    },
    {
      id: "odoo-lead",
      title: "Líder de implementación Odoo y soluciones digitales",
      org: "UCI, La Habana, Cuba",
      period: "Ago. 2025 — ago. 2026",
      start: "2025-08",
      end: "2026-08",
      bullets: [
        {
          title: "Arquitectura de procesos y automatización",
          body: "Transformación de flujos de negocio manuales en ecosistemas digitales integrados (POS, inventario, CRM y contabilidad), optimizando la operatividad bajo los últimos estándares de eficiencia del ecosistema.",
        },
        {
          title: "Gestión de infraestructura y cloud",
          body: "Implementación de despliegues en Odoo Online y Odoo.sh, además de configuraciones on-premise escalables mediante Docker y Cloudflare Tunnels para garantizar seguridad y alta disponibilidad.",
        },
        {
          title: "Ingeniería financiera avanzada",
          body: "Configuración técnica de sistemas multimoneda complejos y motores de precios dinámicos, facilitando el seguimiento de rentabilidad y flujos de caja en tiempo real mediante tableros de control.",
        },
        {
          title: "Estrategia digital y adopción",
          body: "Despliegue de flujos de marketing automation (WhatsApp nativo y email) y capacitación técnica de equipos para asegurar la integridad de los datos y el máximo retorno de inversión del sistema.",
        },
      ],
    },
    {
      id: "software-engineer",
      title: "Ingeniero de software",
      org: "UCI, La Habana, Cuba",
      period: "Sep. 2024 — ago. 2025",
      start: "2024-09",
      end: "2025-08",
      bullets: [
        {
          title: "Desarrollo de aplicación móvil",
          body: "Creación de una aplicación de billetera móvil y pasarela de pago segura usando Flutter y el patrón Bloc. Stack alineado a Flutter & Dart (Especialista): UI, estado y entrega del flujo de pago en un solo producto móvil.",
        },
        {
          title: "Automatización de desarrollo",
          body: "Configuración de GitLab CI/CD para optimizar la integración y el despliegue de software, garantizando calidad y eficiencia.",
        },
        {
          title: "Gestión de proyectos",
          body: "Colaboración efectiva en un entorno SCRUM para cumplir los hitos del proyecto y mejorar el trabajo en equipo.",
        },
      ],
    },
    {
      id: "university-intern",
      title: "Practicante universitario",
      org: "UCI, La Habana, Cuba",
      period: "Sep. 2023 — sep. 2024",
      start: "2023-09",
      end: "2024-09",
      bullets: [
        {
          title: "Desarrollo frontend",
          body: "Me especialicé en frontend, creando un módulo de estadísticas para una aplicación de gestión comercial.",
        },
        {
          title: "Tecnologías",
          body: "Usé HTML, CSS, TypeScript y la librería Ant Design para el diseño y la funcionalidad.",
        },
        {
          title: "Herramientas de colaboración",
          body: "Utilicé Git y GitLab para el control de versiones y CI/CD, asegurando un flujo de trabajo eficiente.",
        },
        {
          title: "Metodología ágil",
          body: "Trabajé con la metodología SCRUM para gestionar el proyecto, lo que me ayudó a entregar una solución de valor para el negocio.",
        },
      ],
    },
  ],
  skillsTitle: "Habilidades",
  technical: [
    {
      label: "Ecosistema Odoo",
      items: "Implantación ERP, Odoo.sh, Odoo Online, Configuración Multimoneda y Localización.",
    },
    {
      label: "Desarrollo",
      items: "Flutter & Dart (Especialista), Python, React, HTML/CSS, JS & TS.",
    },
    {
      label: "Infraestructura",
      items: "Docker, Cloudflare Tunnels (Acceso Seguro), WSL2, PostgreSQL.",
    },
    {
      label: "Automatización",
      items: "Marketing Automation (WhatsApp/Email), Workflows de Inventario y Ventas.",
    },
    {
      label: "Metodologías",
      items: "SCRUM.",
    },
    {
      label: "Herramientas",
      items: "Git/GitHub, GitLab CI/CD, Odoo Studio.",
    },
  ],
  softTitle: "Forma de trabajo",
  soft: [
    {
      title: "Consultoría funcional",
      body: "Traducción de necesidades de negocio a soluciones técnicas.",
    },
    {
      title: "Gestión del cambio",
      body: "Acompañamiento y capacitación de equipos en la adopción de software.",
    },
    {
      title: "Pensamiento analítico",
      body: "Diagnóstico y eliminación de cuellos de botella operativos.",
    },
    {
      title: "Comunicación interpersonal",
      body: "Capacidad de diálogo con perfiles técnicos y gerenciales.",
    },
    {
      title: "Planificación estratégica",
      body: "Enfoque en el retorno de inversión (ROI) del proyecto.",
    },
    {
      title: "Autodidacta",
      body: "Capacidad de dominio rápido de nuevas tecnologías y normativas.",
    },
  ],
  educationTitle: "Estudios",
  studies: [
    {
      title: "Ingeniería en Ciencias Informáticas",
      period: "Sep. 2019 — sep. 2024",
      start: "2019-09",
      end: "2024-09",
      school: "Universidad de Ciencias Informáticas (UCI)",
      place: "La Habana, Cuba",
    },
    {
      title: "Nivel preuniversitario",
      period: "Sep. 2014 — sep. 2017",
      start: "2014-09",
      end: "2017-09",
      school: "Pre. Julio Antonio Mella",
      place: "Bayamo, Granma, Cuba",
    },
  ],
  languagesTitle: "Idiomas",
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2" },
  ],
  contactTitle: "Contacto",
  contactLead: "Escríbeme si quieres hablar de un proyecto, un equipo o una entrega.",
  contactNote: "El mensaje queda guardado para responderte. No lo publico.",
  form: {
    name: "Nombre",
    email: "Correo",
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando",
    ok: "Mensaje enviado. Te respondo a ese correo.",
    err: "No se envió. Escríbeme a racmart00@gmail.com.",
    invalid: "Revisa el nombre, el correo y el mensaje.",
    missing: "El formulario aún no está conectado. Escríbeme a racmart00@gmail.com.",
  },
};

const en: Copy = {
  htmlLang: "en",
  ogLocale: "en_US",
  title: "Rafael A. Castillo Martínez (racmart) | Project Manager",
  description:
    "Rafael A. Castillo Martínez, racmart, is a computer science engineer and Project Manager at Codiva.dev in Anna Regina, Guyana. Also Rafael Alejandro Castillo Martínez and Rafael Castillo.",
  skip: "Skip to content",
  nav: [
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ],
  langLabel: "Language",
  otherLang: { href: "/", label: "Español" },
  aka: "Rafael Alejandro Castillo Martínez · racMart · Rafael Castillo",
  role: "Project Manager at Codiva.dev",
  tagline: "Engineer with a Business Mindset",
  aboutTitle: "Profile",
  about:
    "Computer Science Engineer and Project Manager with a business mindset. I lead product and technology initiatives from discovery to release—aligning stakeholders, governing Agile delivery, and protecting ROI and deadlines. I bridge business, design, and engineering so teams ship outcomes that matter, backed by hands-on experience with digital solutions (including Odoo and Flutter).",
  experienceTitle: "Experience",
  roles: [
    {
      id: "codiva-pm",
      title: "Project Manager",
      org: "Codiva.dev, Polanco, Mexico",
      period: "Aug 2026 — present",
      start: "2026-08",
      bullets: [
        {
          title: "Delivery planning and execution",
          body: "Coordinated scope, milestones, and dependencies to take product and technology initiatives from discovery to release, with continuous progress tracking.",
        },
        {
          title: "Stakeholder alignment",
          body: "Bridged business, design, and engineering; prioritized the backlog and communicated risks, progress, and decisions with clarity.",
        },
        {
          title: "Agile governance",
          body: "Facilitated SCRUM rituals (planning, dailies, reviews, retros) and improved workflow to meet deadlines without sacrificing quality.",
        },
        {
          title: "Scope and risk control",
          body: "Managed change requests, impediments, and technical and commercial trade-offs to protect project ROI and delivery dates.",
        },
      ],
    },
    {
      id: "odoo-lead",
      title: "Odoo Implementation and Digital Solutions Lead",
      org: "UCI, Havana, Cuba",
      period: "Aug 2025 — Aug 2026",
      start: "2025-08",
      end: "2026-08",
      bullets: [
        {
          title: "Process architecture and automation",
          body: "Transformed manual business flows into integrated digital ecosystems (POS, inventory, CRM, and accounting), optimizing operations under the latest ecosystem standards.",
        },
        {
          title: "Infrastructure and cloud management",
          body: "Implemented deployments on Odoo Online and Odoo.sh, plus scalable on-premise configurations using Docker and Cloudflare Tunnels for security and high availability.",
        },
        {
          title: "Advanced financial engineering",
          body: "Configured complex multi-currency systems and dynamic pricing engines, with real-time tracking of profitability and cash flow through dashboards.",
        },
        {
          title: "Digital strategy and adoption",
          body: "Deployed marketing automation flows (native WhatsApp and email) and trained teams so data stayed reliable and the system returned its investment.",
        },
      ],
    },
    {
      id: "software-engineer",
      title: "Software Engineer",
      org: "UCI, Havana, Cuba",
      period: "Sep 2024 — Aug 2025",
      start: "2024-09",
      end: "2025-08",
      bullets: [
        {
          title: "Mobile app development",
          body: "Created a mobile wallet application and secure payment gateway using Flutter and the Bloc pattern. Stack aligned with Flutter & Dart (Specialist): UI, state, and delivery of the payment flow in one mobile product.",
        },
        {
          title: "Development automation",
          body: "Configured GitLab CI/CD to optimize software integration and deployment, ensuring quality and efficiency.",
        },
        {
          title: "Project management",
          body: "Collaborated in a SCRUM environment to meet project milestones and improve teamwork.",
        },
      ],
    },
    {
      id: "university-intern",
      title: "University Intern",
      org: "UCI, Havana, Cuba",
      period: "Sep 2023 — Sep 2024",
      start: "2023-09",
      end: "2024-09",
      bullets: [
        {
          title: "Frontend development",
          body: "Specialized in frontend development, creating a statistics module for a commercial management application.",
        },
        {
          title: "Technologies",
          body: "Used HTML, CSS, TypeScript, and the Ant Design library for design and functionality.",
        },
        {
          title: "Collaboration tools",
          body: "Utilized Git and GitLab for version control and CI/CD, ensuring an efficient workflow.",
        },
        {
          title: "Agile methodology",
          body: "Worked with SCRUM methodology to manage the project, delivering a high-value solution for the business.",
        },
      ],
    },
  ],
  skillsTitle: "Skills",
  technical: [
    {
      label: "Odoo ecosystem",
      items: "ERP Implementation, Odoo.sh, Odoo Online, Multi-currency Configuration, and Localization.",
    },
    {
      label: "Development",
      items: "Flutter & Dart (Specialist), Python, React, HTML/CSS, JS & TS.",
    },
    {
      label: "Infrastructure",
      items: "Docker, Cloudflare Tunnels (Secure Access), WSL2, PostgreSQL.",
    },
    {
      label: "Automation",
      items: "Marketing Automation (WhatsApp/Email), Inventory and Sales Workflows.",
    },
    {
      label: "Methodologies",
      items: "SCRUM.",
    },
    {
      label: "Tools",
      items: "Git/GitHub, GitLab CI/CD, Odoo Studio.",
    },
  ],
  softTitle: "How I work",
  soft: [
    {
      title: "Functional consulting",
      body: "Translating business needs into technical solutions.",
    },
    {
      title: "Change management",
      body: "Guiding and training teams in software adoption.",
    },
    {
      title: "Analytical thinking",
      body: "Diagnosing and eliminating operational bottlenecks.",
    },
    {
      title: "Interpersonal communication",
      body: "Ability to communicate with both technical and managerial profiles.",
    },
    {
      title: "Strategic planning",
      body: "Focused on the project's Return on Investment (ROI).",
    },
    {
      title: "Self-taught",
      body: "Capacity to quickly master new technologies and regulations.",
    },
  ],
  educationTitle: "Education",
  studies: [
    {
      title: "B.S. in Computer Science Engineering",
      period: "Sep 2019 — Sep 2024",
      start: "2019-09",
      end: "2024-09",
      school: "University of Informatics Sciences (UCI)",
      place: "Havana, Cuba",
    },
    {
      title: "Pre-university",
      period: "Sep 2014 — Sep 2017",
      start: "2014-09",
      end: "2017-09",
      school: "Pre. Julio Antonio Mella",
      place: "Bayamo, Granma, Cuba",
    },
  ],
  languagesTitle: "Languages",
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2" },
  ],
  contactTitle: "Contact",
  contactLead: "Write if you want to talk about a project, a team, or a delivery.",
  contactNote: "The message is stored so I can reply. I do not publish it.",
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending",
    ok: "Message sent. I will reply to that email.",
    err: "It was not sent. Email me at racmart00@gmail.com.",
    invalid: "Check the name, email, and message.",
    missing: "The form is not connected yet. Email me at racmart00@gmail.com.",
  },
};

export const copy: Record<Locale, Copy> = { es, en };

export function personJsonLd(pageUrl: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    givenName: site.givenName,
    familyName: site.familyName,
    alternateName: [...site.alternateName],
    jobTitle: site.jobTitle,
    description,
    url: pageUrl,
    image: `${site.url}/photo.webp`,
    email: `mailto:${site.email}`,
    worksFor: {
      "@type": "Organization",
      name: site.worksFor.name,
      url: site.worksFor.url,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: site.alumniOf,
      alternateName: "UCI",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    sameAs: [...site.sameAs],
    knowsLanguage: ["es", "en"],
  };
}

import type { Locale } from "./i18n";
import type { BudgetKey, DeadlineKey, NeedKey, ServiceKey } from "./constants";

export type Dictionary = {
  nav: {
    home: string;
    work: string;
    photography: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
  };
  home: {
    featured: string;
    viewAll: string;
    viewPhotos: string;
    scrollHint: string;
  };
  photography: {
    title: string;
    close: string;
    previous: string;
    next: string;
    zoom: string;
    empty: string;
  };
  work: {
    title: string;
    sections: { branding: string; sports: string; web: string };
    soon: string;
    view: string;
    viewGrid: string;
    viewList: string;
  };
  about: {
    title: string;
    toolsTitle: string;
  };
  projects: {
    viewMore: string;
    empty: string;
    backToProjects: string;
    client: string;
    year: string;
    impact: string;
    ownPost: string;
    clientPost: string;
    viewPost: string;
    updated: string;
    palette: string;
  };
  clients: {
    title: string;
    lead: string;
  };
  studio: {
    whatTitle: string;
    whatLead: string;
    serviceBodies: Record<ServiceKey, string>;
    howTitle: string;
    howLead: string;
    project: { title: string; body: string; cta: string };
  };
  contact: {
    heading1: string;
    heading2: string;
    intro: string;
    locationLabel: string;
    directLabel: string;
    form: {
      greeting: string;
      namePlaceholder: string;
      companyLead: string;
      companyPlaceholder: string;
      needLead: string;
      needPlaceholder: string;
      deadlineLead: string;
      deadlinePlaceholder: string;
      budgetLead: string;
      budgetPlaceholder: string;
      messageLead: string;
      messagePlaceholder: string;
      contactLead: string;
      emailPlaceholder: string;
      phoneLead: string;
      phonePlaceholder: string;
      options: {
        need: Record<NeedKey, string>;
        deadline: Record<DeadlineKey, string>;
        budget: Record<BudgetKey, string>;
      };
      send: string;
      sending: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      consentPrefix: string;
      consentLinkLabel: string;
      errors: {
        name: string;
        email: string;
        need: string;
        generic: string;
      };
    };
  };
  footer: {
    heading: string;
    tagline: string;
    available: string;
  };
  services: {
    brand: string;
    sports: string;
    editorial: string;
    web: string;
  };
  consent: {
    message: string;
    accept: string;
    policyLabel: string;
  };
  privacy: {
    title: string;
    intro: string;
    dataHeading: string;
    dataBody: string;
    purposeHeading: string;
    purposeBody: string;
    recipientsHeading: string;
    recipientsBody: string;
    rightsHeading: string;
    rightsBody: string;
    backHome: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  ca: {
    nav: {
      home: "Inici",
      work: "Treballs",
      photography: "Fotografia",
      about: "Sobre mi",
      contact: "Contacte",
      menu: "Obrir menú",
      close: "Tancar menú",
    },
    home: {
      featured: "Treballs destacats",
      viewAll: "Veure tots els treballs",
      viewPhotos: "Veure tota la fotografia",
      scrollHint: "Fes scroll",
    },
    photography: {
      title: "Fotografia",
      close: "Tancar",
      previous: "Anterior",
      next: "Següent",
      zoom: "Ampliar",
      empty: "Afegeix fotos a content/photography.json per veure-les aquí.",
    },
    work: {
      title: "Treballs seleccionats",
      sections: { branding: "Branding", sports: "Esports", web: "Disseny web" },
      soon: "Aviat, nous projectes.",
      view: "Vista",
      viewGrid: "Graella",
      viewList: "Llista",
    },
    about: { title: "Sobre mi", toolsTitle: "Eines" },
    projects: {
      viewMore: "Veure més",
      empty: "Afegeix projectes a content/ca/projects per veure'ls aquí.",
      backToProjects: "Tornar als treballs",
      client: "Client",
      year: "Any",
      impact: "Impacte",
      ownPost: "Al meu Instagram",
      clientPost: "Al del client",
      viewPost: "Veure publicació",
      updated: "Actualitzat",
      palette: "Paleta",
    },
    clients: {
      title: "Amb qui he treballat",
      lead: "Empreses que han confiat en mi.",
    },
    studio: {
      whatTitle: "Què faig",
      whatLead: "Dono forma visual a marques, clubs i projectes perquè es reconeguin i es recordin.",
      serviceBodies: {
        brand: "Logotip, tipografia, paleta i normes d'ús: una identitat que funciona a tots els suports.",
        sports: "Escuts, equipacions i cartells per a clubs, jugadors i creadors de contingut esportiu.",
        editorial: "Publicacions, packaging i peces impreses amb una jerarquia clara i cuidada.",
        web: "Webs i interfícies clares, ràpides i coherents amb la identitat de la marca.",
      },
      howTitle: "Com treballo",
      howLead: "Treballo per projectes: m'expliques què necessites i ho porto fins al final.",
      project: {
        title: "Projecte puntual",
        body: "Una identitat, un cartell o una peça concreta. Definim l'objectiu i el termini, i et lliuro els arxius llestos per fer servir.",
        cta: "Parlem",
      },
    },
    contact: {
      heading1: "Parlem",
      heading2: "Ara.",
      intro: "Omple la frase amb el teu projecte i m'arribarà directament.",
      locationLabel: "Ubicació actual",
      directLabel: "O escriu-me directament",
      form: {
        greeting: "Hola Marçal, sóc",
        namePlaceholder: "el teu nom",
        companyLead: "i vinc de",
        companyPlaceholder: "la teva marca (opcional)",
        needLead: "Necessito",
        needPlaceholder: "tria una opció",
        deadlineLead: "i ho necessitaria",
        deadlinePlaceholder: "tria el termini",
        budgetLead: "Sobre el pressupost:",
        budgetPlaceholder: "tria un marge",
        messageLead: "Això és el que tinc al cap:",
        messagePlaceholder: "Explica-m'ho amb les teves paraules: idees, referents, colors, què t'agrada i què no…",
        contactLead: "Pots respondre'm a",
        emailPlaceholder: "el teu correu",
        phoneLead: "o trucar-me al",
        phonePlaceholder: "telèfon (opcional)",
        options: {
          need: { brand: "disseny de marca", sports: "disseny esportiu", editorial: "disseny editorial", web: "disseny web", other: "una altra cosa" },
          deadline: { lt2w: "en menys de 2 setmanes", w2to4: "en 2–4 setmanes", m1to2: "en 1–2 mesos", flexible: "sense pressa" },
          budget: { b1: "menys de 50 €", b2: "entre 50 i 150 €", b3: "entre 150 i 400 €", b4: "més de 400 €", unknown: "encara no ho sé" },
        },
        send: "Enviar",
        sending: "Enviant...",
        successTitle: "Rebut!",
        successBody: "Gràcies per explicar-me el projecte. Et respondré tan aviat com pugui.",
        sendAnother: "Enviar un altre missatge",
        consentPrefix: "En enviar el formulari acceptes la",
        consentLinkLabel: "política de privacitat",
        errors: {
          name: "Introdueix el teu nom.",
          email: "Introdueix un email vàlid.",
          need: "Tria què necessites.",
          generic: "No s'ha pogut enviar el missatge. Torna-ho a provar més tard.",
        },
      },
    },
    footer: {
      heading: "Contacte",
      tagline:
        "Creant experiències visuals que desafien el convencional a través del disseny editorial contemporani.",
      available: "Obert a nous projectes",
    },
    services: {
      brand: "Disseny de marca",
      sports: "Disseny esportiu",
      editorial: "Disseny editorial",
      web: "Disseny web",
    },
    consent: {
      message:
        "Aquest lloc utilitza les dades que introdueixis al formulari de contacte (nom, email, empresa, telèfon, detalls del projecte i missatge) únicament per respondre la teva consulta.",
      accept: "D'acord",
      policyLabel: "Política de privacitat",
    },
    privacy: {
      title: "Política de privacitat",
      intro: "Aquesta pàgina explica quines dades es recullen en aquest lloc web i com s'utilitzen.",
      dataHeading: "Quines dades es recullen",
      dataBody:
        "Només es recullen les dades que introdueixes voluntàriament al formulari de contacte: nom, email, tipus de servei i, si ho indiques, empresa, telèfon, termini, pressupost aproximat i una descripció del projecte. Aquest lloc no utilitza cookies de seguiment ni eines d'analítica.",
      purposeHeading: "Amb quina finalitat",
      purposeBody:
        "Les dades s'utilitzen exclusivament per respondre't per email a la teva consulta. No s'utilitzen amb cap altra finalitat ni es conserven en cap base de dades.",
      recipientsHeading: "Qui les rep",
      recipientsBody:
        "El formulari envia les dades per email mitjançant Resend, el proveïdor tècnic d'enviament d'emails. No es comparteixen amb cap altre tercer.",
      rightsHeading: "Els teus drets",
      rightsBody:
        "Pots demanar accedir, rectificar o eliminar les teves dades escrivint a marcalgarciapallares@gmail.com.",
      backHome: "Tornar a l'inici",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      work: "Trabajos",
      photography: "Fotografía",
      about: "Sobre mí",
      contact: "Contacto",
      menu: "Abrir menú",
      close: "Cerrar menú",
    },
    home: {
      featured: "Trabajos destacados",
      viewAll: "Ver todos los trabajos",
      viewPhotos: "Ver toda la fotografía",
      scrollHint: "Haz scroll",
    },
    photography: {
      title: "Fotografía",
      close: "Cerrar",
      previous: "Anterior",
      next: "Siguiente",
      zoom: "Ampliar",
      empty: "Añade fotos en content/photography.json para verlas aquí.",
    },
    work: {
      title: "Trabajos seleccionados",
      sections: { branding: "Branding", sports: "Deportes", web: "Diseño web" },
      soon: "Próximamente, nuevos proyectos.",
      view: "Vista",
      viewGrid: "Cuadrícula",
      viewList: "Lista",
    },
    about: { title: "Sobre mí", toolsTitle: "Herramientas" },
    projects: {
      viewMore: "Ver más",
      empty: "Añade proyectos en content/es/projects para verlos aquí.",
      backToProjects: "Volver a los trabajos",
      client: "Cliente",
      year: "Año",
      impact: "Impacto",
      ownPost: "En mi Instagram",
      clientPost: "En el del cliente",
      viewPost: "Ver publicación",
      updated: "Actualizado",
      palette: "Paleta",
    },
    clients: {
      title: "Con quién he trabajado",
      lead: "Empresas que han confiado en mí.",
    },
    studio: {
      whatTitle: "Qué hago",
      whatLead: "Doy forma visual a marcas, clubes y proyectos para que se reconozcan y se recuerden.",
      serviceBodies: {
        brand: "Logotipo, tipografía, paleta y normas de uso: una identidad que funciona en todos los soportes.",
        sports: "Escudos, equipaciones y carteles para clubes, jugadores y creadores de contenido deportivo.",
        editorial: "Publicaciones, packaging y piezas impresas con una jerarquía clara y cuidada.",
        web: "Webs e interfaces claras, rápidas y coherentes con la identidad de la marca.",
      },
      howTitle: "Cómo trabajo",
      howLead: "Trabajo por proyectos: me cuentas qué necesitas y lo llevo hasta el final.",
      project: {
        title: "Proyecto puntual",
        body: "Una identidad, un cartel o una pieza concreta. Definimos el objetivo y el plazo, y te entrego los archivos listos para usar.",
        cta: "Hablemos",
      },
    },
    contact: {
      heading1: "Hablemos",
      heading2: "Ahora.",
      intro: "Completa la frase con tu proyecto y me llegará directamente.",
      locationLabel: "Ubicación actual",
      directLabel: "O escríbeme directamente",
      form: {
        greeting: "Hola Marçal, soy",
        namePlaceholder: "tu nombre",
        companyLead: "y vengo de",
        companyPlaceholder: "tu marca (opcional)",
        needLead: "Necesito",
        needPlaceholder: "elige una opción",
        deadlineLead: "y lo necesitaría",
        deadlinePlaceholder: "elige el plazo",
        budgetLead: "Sobre el presupuesto:",
        budgetPlaceholder: "elige un margen",
        messageLead: "Esto es lo que tengo en mente:",
        messagePlaceholder: "Cuéntamelo con tus palabras: ideas, referentes, colores, qué te gusta y qué no…",
        contactLead: "Puedes responderme a",
        emailPlaceholder: "tu correo",
        phoneLead: "o llamarme al",
        phonePlaceholder: "teléfono (opcional)",
        options: {
          need: { brand: "diseño de marca", sports: "diseño deportivo", editorial: "diseño editorial", web: "diseño web", other: "otra cosa" },
          deadline: { lt2w: "en menos de 2 semanas", w2to4: "en 2–4 semanas", m1to2: "en 1–2 meses", flexible: "sin prisa" },
          budget: { b1: "menos de 50 €", b2: "entre 50 y 150 €", b3: "entre 150 y 400 €", b4: "más de 400 €", unknown: "aún no lo sé" },
        },
        send: "Enviar",
        sending: "Enviando...",
        successTitle: "¡Recibido!",
        successBody: "Gracias por contarme el proyecto. Te responderé lo antes posible.",
        sendAnother: "Enviar otro mensaje",
        consentPrefix: "Al enviar el formulario aceptas la",
        consentLinkLabel: "política de privacidad",
        errors: {
          name: "Introduce tu nombre.",
          email: "Introduce un email válido.",
          need: "Elige qué necesitas.",
          generic: "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.",
        },
      },
    },
    footer: {
      heading: "Contacto",
      tagline:
        "Creando experiencias visuales que desafían lo convencional a través del diseño editorial contemporáneo.",
      available: "Abierto a nuevos proyectos",
    },
    services: {
      brand: "Diseño de marca",
      sports: "Diseño deportivo",
      editorial: "Diseño editorial",
      web: "Diseño web",
    },
    consent: {
      message:
        "Este sitio utiliza los datos que introduzcas en el formulario de contacto (nombre, email, empresa, teléfono, detalles del proyecto y mensaje) únicamente para responder a tu consulta.",
      accept: "De acuerdo",
      policyLabel: "Política de privacidad",
    },
    privacy: {
      title: "Política de privacidad",
      intro: "Esta página explica qué datos se recogen en este sitio web y cómo se utilizan.",
      dataHeading: "Qué datos se recogen",
      dataBody:
        "Solo se recogen los datos que introduces voluntariamente en el formulario de contacto: nombre, email, tipo de servicio y, si lo indicas, empresa, teléfono, plazo, presupuesto aproximado y una descripción del proyecto. Este sitio no utiliza cookies de seguimiento ni herramientas de analítica.",
      purposeHeading: "Con qué finalidad",
      purposeBody:
        "Los datos se utilizan exclusivamente para responderte por email a tu consulta. No se utilizan con ninguna otra finalidad ni se conservan en ninguna base de datos.",
      recipientsHeading: "Quién los recibe",
      recipientsBody:
        "El formulario envía los datos por email mediante Resend, el proveedor técnico de envío de emails. No se comparten con ningún otro tercero.",
      rightsHeading: "Tus derechos",
      rightsBody:
        "Puedes solicitar acceder, rectificar o eliminar tus datos escribiendo a marcalgarciapallares@gmail.com.",
      backHome: "Volver al inicio",
    },
  },
  en: {
    nav: {
      home: "Home",
      work: "Work",
      photography: "Photography",
      about: "About",
      contact: "Contact",
      menu: "Open menu",
      close: "Close menu",
    },
    home: {
      featured: "Featured work",
      viewAll: "View all work",
      viewPhotos: "View all photography",
      scrollHint: "Scroll",
    },
    photography: {
      title: "Photography",
      close: "Close",
      previous: "Previous",
      next: "Next",
      zoom: "Enlarge",
      empty: "Add photos in content/photography.json to see them here.",
    },
    work: {
      title: "Selected work",
      sections: { branding: "Branding", sports: "Sports", web: "Web design" },
      soon: "Coming soon, new projects.",
      view: "View",
      viewGrid: "Grid",
      viewList: "List",
    },
    about: { title: "About", toolsTitle: "Tools" },
    projects: {
      viewMore: "View more",
      empty: "Add projects in content/en/projects to see them here.",
      backToProjects: "Back to work",
      client: "Client",
      year: "Year",
      impact: "Impact",
      ownPost: "On my Instagram",
      clientPost: "On the client's",
      viewPost: "View post",
      updated: "Updated",
      palette: "Palette",
    },
    clients: {
      title: "Who I've worked with",
      lead: "Companies that have trusted me.",
    },
    studio: {
      whatTitle: "What I do",
      whatLead: "I give brands, clubs and projects a visual form so they are recognised and remembered.",
      serviceBodies: {
        brand: "Logo, typography, palette and usage rules: an identity that works on every medium.",
        sports: "Crests, kits and posters for clubs, players and sports content creators.",
        editorial: "Publications, packaging and printed pieces with a clear, carefully built hierarchy.",
        web: "Clear, fast websites and interfaces that stay true to the brand's identity.",
      },
      howTitle: "How I work",
      howLead: "I work project by project: you tell me what you need and I see it through.",
      project: {
        title: "One-off project",
        body: "An identity, a poster or a specific piece. We set the goal and the deadline, and I deliver files ready to use.",
        cta: "Let's talk",
      },
    },
    contact: {
      heading1: "Let's",
      heading2: "Talk.",
      intro: "Fill in the sentence with your project and it lands straight in my inbox.",
      locationLabel: "Currently based in",
      directLabel: "Or write to me directly",
      form: {
        greeting: "Hi Marçal, I'm",
        namePlaceholder: "your name",
        companyLead: "and I'm with",
        companyPlaceholder: "your brand (optional)",
        needLead: "I need",
        needPlaceholder: "pick one",
        deadlineLead: "and I'd need it",
        deadlinePlaceholder: "pick a timeframe",
        budgetLead: "About the budget:",
        budgetPlaceholder: "pick a range",
        messageLead: "Here's what I have in mind:",
        messagePlaceholder: "Tell me in your own words: ideas, references, colours, what you like and what you don't…",
        contactLead: "You can reach me at",
        emailPlaceholder: "your email",
        phoneLead: "or call me on",
        phonePlaceholder: "phone (optional)",
        options: {
          need: { brand: "brand design", sports: "sports design", editorial: "editorial design", web: "web design", other: "something else" },
          deadline: { lt2w: "in under 2 weeks", w2to4: "in 2–4 weeks", m1to2: "in 1–2 months", flexible: "with no rush" },
          budget: { b1: "under €50", b2: "between €50 and €150", b3: "between €150 and €400", b4: "over €400", unknown: "not sure yet" },
        },
        send: "Send",
        sending: "Sending...",
        successTitle: "Got it!",
        successBody: "Thanks for telling me about the project. I'll get back to you as soon as I can.",
        sendAnother: "Send another message",
        consentPrefix: "By submitting the form you accept the",
        consentLinkLabel: "privacy policy",
        errors: {
          name: "Enter your name.",
          email: "Enter a valid email.",
          need: "Choose what you need.",
          generic: "The message could not be sent. Please try again later.",
        },
      },
    },
    footer: {
      heading: "Contact",
      tagline: "Creating visual experiences that challenge convention through contemporary editorial design.",
      available: "Open to new projects",
    },
    services: {
      brand: "Brand design",
      sports: "Sports design",
      editorial: "Editorial design",
      web: "Web design",
    },
    consent: {
      message:
        "This site uses the data you enter in the contact form (name, email, company, phone, project details and message) only to reply to your enquiry.",
      accept: "Got it",
      policyLabel: "Privacy policy",
    },
    privacy: {
      title: "Privacy policy",
      intro: "This page explains what data this website collects and how it's used.",
      dataHeading: "What data is collected",
      dataBody:
        "Only the data you voluntarily enter in the contact form is collected: name, email, type of service and, if you provide them, company, phone, deadline, approximate budget and a project description. This site does not use tracking cookies or analytics tools.",
      purposeHeading: "For what purpose",
      purposeBody:
        "The data is used exclusively to reply to your enquiry by email. It is not used for any other purpose and is not stored in any database.",
      recipientsHeading: "Who receives it",
      recipientsBody:
        "The form sends the data by email via Resend, the technical email delivery provider. It is not shared with any other third party.",
      rightsHeading: "Your rights",
      rightsBody: "You can request access, correction or deletion of your data by writing to marcalgarciapallares@gmail.com.",
      backHome: "Back to home",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

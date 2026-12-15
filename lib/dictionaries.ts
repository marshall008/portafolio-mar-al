import type { Locale } from "./i18n";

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
  };
  contact: {
    heading1: string;
    heading2: string;
    intro: string;
    locationLabel: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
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
        phone: string;
        service: string;
        generic: string;
      };
    };
  };
  footer: {
    heading: string;
    tagline: string;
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
    },
    contact: {
      heading1: "Parlem",
      heading2: "Ara.",
      intro:
        "Tens un projecte al cap que necessita un enfocament visual diferent? Escriu-me i comencem a construir.",
      locationLabel: "Ubicació actual",
      form: {
        name: "Nom",
        namePlaceholder: "El teu nom complet",
        email: "Email",
        emailPlaceholder: "hola@exemple.com",
        phone: "Telèfon",
        phonePlaceholder: "+34 600 000 000",
        service: "Tipus de servei",
        servicePlaceholder: "Selecciona un servei",
        message: "Missatge (opcional)",
        messagePlaceholder: "Explica'm el teu projecte...",
        send: "Enviar",
        sending: "Enviant...",
        successTitle: "Missatge enviat!",
        successBody: "Gràcies per escriure. Et respondré tan aviat com pugui.",
        sendAnother: "Enviar un altre missatge",
        consentPrefix: "En enviar el formulari acceptes la",
        consentLinkLabel: "política de privacitat",
        errors: {
          name: "Introdueix el teu nom.",
          email: "Introdueix un email vàlid.",
          phone: "Introdueix un telèfon vàlid.",
          service: "Selecciona un tipus de servei.",
          generic: "No s'ha pogut enviar el missatge. Torna-ho a provar més tard.",
        },
      },
    },
    footer: {
      heading: "Contacte",
      tagline:
        "Creant experiències visuals que desafien el convencional a través del disseny editorial contemporani.",
    },
    services: {
      brand: "Disseny de marca",
      sports: "Disseny esportiu",
      editorial: "Disseny editorial",
      web: "Disseny web",
    },
    consent: {
      message:
        "Aquest lloc utilitza les dades que introdueixis al formulari de contacte (nom, email, telèfon i missatge) únicament per respondre la teva consulta.",
      accept: "D'acord",
      policyLabel: "Política de privacitat",
    },
    privacy: {
      title: "Política de privacitat",
      intro: "Aquesta pàgina explica quines dades es recullen en aquest lloc web i com s'utilitzen.",
      dataHeading: "Quines dades es recullen",
      dataBody:
        "Només es recullen les dades que introdueixes voluntàriament al formulari de contacte: nom, email, telèfon, tipus de servei i, si ho indiques, un missatge. Aquest lloc no utilitza cookies de seguiment ni eines d'analítica.",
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
    },
    contact: {
      heading1: "Hablemos",
      heading2: "Ahora.",
      intro:
        "¿Tienes un proyecto en mente que necesita un enfoque visual distintivo? Escríbeme y empecemos a construir.",
      locationLabel: "Ubicación actual",
      form: {
        name: "Nombre",
        namePlaceholder: "Tu nombre completo",
        email: "Email",
        emailPlaceholder: "hola@ejemplo.com",
        phone: "Teléfono",
        phonePlaceholder: "+34 600 000 000",
        service: "Tipo de servicio",
        servicePlaceholder: "Selecciona un servicio",
        message: "Mensaje (opcional)",
        messagePlaceholder: "Cuéntame sobre tu proyecto...",
        send: "Enviar",
        sending: "Enviando...",
        successTitle: "¡Mensaje enviado!",
        successBody: "Gracias por escribir. Te responderé lo antes posible.",
        sendAnother: "Enviar otro mensaje",
        consentPrefix: "Al enviar el formulario aceptas la",
        consentLinkLabel: "política de privacidad",
        errors: {
          name: "Introduce tu nombre.",
          email: "Introduce un email válido.",
          phone: "Introduce un teléfono válido.",
          service: "Selecciona un tipo de servicio.",
          generic: "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.",
        },
      },
    },
    footer: {
      heading: "Contacto",
      tagline:
        "Creando experiencias visuales que desafían lo convencional a través del diseño editorial contemporáneo.",
    },
    services: {
      brand: "Diseño de marca",
      sports: "Diseño deportivo",
      editorial: "Diseño editorial",
      web: "Diseño web",
    },
    consent: {
      message:
        "Este sitio utiliza los datos que introduzcas en el formulario de contacto (nombre, email, teléfono y mensaje) únicamente para responder a tu consulta.",
      accept: "De acuerdo",
      policyLabel: "Política de privacidad",
    },
    privacy: {
      title: "Política de privacidad",
      intro: "Esta página explica qué datos se recogen en este sitio web y cómo se utilizan.",
      dataHeading: "Qué datos se recogen",
      dataBody:
        "Solo se recogen los datos que introduces voluntariamente en el formulario de contacto: nombre, email, teléfono, tipo de servicio y, si lo indicas, un mensaje. Este sitio no utiliza cookies de seguimiento ni herramientas de analítica.",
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
    },
    contact: {
      heading1: "Let's",
      heading2: "Talk.",
      intro:
        "Got a project in mind that needs a distinctive visual approach? Write to me and let's start building.",
      locationLabel: "Current location",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        email: "Email",
        emailPlaceholder: "hello@example.com",
        phone: "Phone",
        phonePlaceholder: "+34 600 000 000",
        service: "Service type",
        servicePlaceholder: "Select a service",
        message: "Message (optional)",
        messagePlaceholder: "Tell me about your project...",
        send: "Send",
        sending: "Sending...",
        successTitle: "Message sent!",
        successBody: "Thanks for writing. I'll get back to you as soon as possible.",
        sendAnother: "Send another message",
        consentPrefix: "By submitting this form you agree to the",
        consentLinkLabel: "privacy policy",
        errors: {
          name: "Enter your name.",
          email: "Enter a valid email.",
          phone: "Enter a valid phone number.",
          service: "Select a service type.",
          generic: "Couldn't send the message. Please try again later.",
        },
      },
    },
    footer: {
      heading: "Contact",
      tagline: "Creating visual experiences that challenge convention through contemporary editorial design.",
    },
    services: {
      brand: "Brand design",
      sports: "Sports design",
      editorial: "Editorial design",
      web: "Web design",
    },
    consent: {
      message:
        "This site uses the data you enter in the contact form (name, email, phone and message) solely to reply to your enquiry.",
      accept: "Got it",
      policyLabel: "Privacy policy",
    },
    privacy: {
      title: "Privacy policy",
      intro: "This page explains what data this website collects and how it's used.",
      dataHeading: "What data is collected",
      dataBody:
        "Only the data you voluntarily enter in the contact form is collected: name, email, phone, service type and, if you include one, a message. This site does not use tracking cookies or analytics tools.",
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

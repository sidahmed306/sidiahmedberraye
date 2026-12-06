export type Lang = "fr" | "en";

export type Translations = {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    education: string;
    experience: string;
    cv: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    tagline: string[];
    cta_projects: string;
    cta_contact: string;
    cta_cv: string;
    age: string;
    field: string;
  };
  about: {
    title: string;
    command: string;
    bio: string;
    stats: {
      projects: string;
      experience: string;
      coffee: string;
      learning: string;
    };
  };
  skills: {
    title: string;
    command: string;
    categories: {
      languages: string;
      frontend: string;
      backend: string;
      database: string;
      tools: string;
      systems: string;
    };
  };
  projects: {
    title: string;
    command: string;
    view_live: string;
    view_code: string;
    tech: string;
  };
  education: {
    title: string;
    command: string;
    current: string;
    degree: string;
    school: string;
    year: string;
    description: string;
    certifications: string;
  };
  experience: {
    title: string;
    command: string;
    intern: string;
    volunteer: string;
    founder: string;
    club: string;
    visit: string;
    current: string;
    stack: string;
  };
  cv: {
    title: string;
    command: string;
    text: string;
    download: string;
    open: string;
    meta: string;
    preview: string;
  };
  contact: {
    title: string;
    command: string;
    intro: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    direct: string;
  };
  terminal: {
    welcome: string;
    prompt: string;
    help_intro: string;
    commands: Record<string, string>;
    not_found: string;
    try_help: string;
  };
  footer: {
    built: string;
    and: string;
    by: string;
    rights: string;
  };
};

export const translations: Record<Lang, Translations> = {
  fr: {
    nav: {
      home: "accueil",
      about: "à-propos",
      skills: "compétences",
      projects: "projets",
      education: "formation",
      experience: "expérience",
      cv: "cv",
      contact: "contact",
    },
    hero: {
      greeting: "// Bonjour, je suis",
      role: "Administrateur Systèmes, Réseaux & Développement",
      tagline: [
        "Solide base backend et en cybersécurité.",
        "Fondateur & président de Mauritanie Concierge.",
        "Certifié AWS — déploiement, DevOps & CI/CD.",
        "Stage en cours à la SNDE, chef d'équipe.",
        "Étudiant en L3 Informatique de Gestion à l'ISCAE.",
        "Basé à Nouakchott, Mauritanie.",
      ],
      cta_projects: "voir_les_projets",
      cta_contact: "me_contacter",
      cta_cv: "télécharger_cv",
      age: "ans",
      field: "Informatique de Gestion — ISCAE",
    },
    about: {
      title: "À propos",
      command: "cat about.md",
      bio: "Étudiant en Licence 3 d'Informatique de Gestion à l'ISCAE, orienté administration des systèmes informatiques, réseaux et développement, avec une solide base backend et en cybersécurité. Certifié AWS en déploiement, DevOps et CI/CD. Expérience professionnelle à travers des stages à la Banque Centrale de Mauritanie, à la SNIM et actuellement à la SNDE, où je dirige une équipe de stagiaires. Fondateur et président de Mauritanie Concierge (délégations internationales et tourisme), co-fondateur du club FinTech où je suis responsable des relations extérieures. Engagé aussi comme bénévole et conférencier. Sérieux, curieux et motivé.",
      stats: {
        projects: "Projets livrés",
        experience: "Stages en entreprise",
        coffee: "Cafés bus",
        learning: "Toujours en apprentissage",
      },
    },
    skills: {
      title: "Compétences",
      command: "ls ./skills",
      categories: {
        languages: "Langages",
        frontend: "Frontend",
        backend: "Backend",
        database: "Bases de données",
        tools: "Outils",
        systems: "Systèmes, Réseaux & Sécurité",
      },
    },
    projects: {
      title: "Projets",
      command: "ls ./projects",
      view_live: "voir_live",
      view_code: "voir_code",
      tech: "Technologies",
    },
    education: {
      title: "Formation",
      command: "cat education.md",
      current: "En cours",
      degree: "Licence en Informatique de Gestion",
      school: "ISCAE — Nouakchott, Mauritanie",
      year: "Licence 3",
      description: "Formation universitaire combinant développement logiciel, bases de données, gestion d'entreprise et systèmes d'information.",
      certifications: "certifications",
    },
    experience: {
      title: "Expérience",
      command: "cat experience.log",
      intern: "stage",
      volunteer: "bénévolat",
      founder: "fondateur",
      club: "club",
      visit: "voir_le_site",
      current: "en cours",
      stack: "Technologies",
    },
    cv: {
      title: "Mon CV",
      command: "open ./SIDIAHMED_BERRAYE_CV.pdf",
      text: "Tout mon parcours sur une seule page : formation, stages, projets et compétences. Téléchargez-le en PDF ou ouvrez-le directement dans le navigateur.",
      download: "télécharger_cv.pdf",
      open: "ouvrir_dans_un_onglet",
      meta: "PDF · 1 page · mis à jour en décembre 2026",
      preview: "Aperçu du CV de SIDIAHMED BERRAYE",
    },
    contact: {
      title: "Contact",
      command: "./contact.sh",
      intro: "Vous avez un projet ? Une opportunité ? Discutons.",
      name: "Nom",
      email: "Email",
      subject: "Sujet",
      message: "Message",
      send: "envoyer_message",
      sending: "envoi_en_cours...",
      success: "✓ Votre application mail s'est ouverte avec le message prêt : cliquez sur « Envoyer » pour me l'envoyer. Rien ne s'est ouvert ? Écrivez-moi à s.berraye@outlook.com.",
      error: "✗ Erreur lors de l'envoi. Réessayez.",
      direct: "// ou contactez-moi directement :",
    },
    terminal: {
      welcome: "Bienvenue sur le terminal interactif. Tapez 'help' pour voir les commandes.",
      prompt: "sidahmed@portfolio:~$",
      help_intro: "Commandes disponibles :",
      commands: {
        help: "afficher cette aide",
        about: "à propos de moi",
        skills: "mes compétences",
        projects: "mes projets",
        contact: "informations de contact",
        education: "ma formation",
        experience: "mes stages et bénévolat",
        clear: "effacer le terminal",
        whoami: "qui suis-je",
        socials: "mes réseaux sociaux",
        cv: "télécharger mon CV",
      },
      not_found: "Commande introuvable :",
      try_help: "Tapez 'help' pour voir les commandes disponibles.",
    },
    footer: {
      built: "Construit avec",
      and: "et",
      by: "par",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      home: "home",
      about: "about",
      skills: "skills",
      projects: "projects",
      education: "education",
      experience: "experience",
      cv: "resume",
      contact: "contact",
    },
    hero: {
      greeting: "// Hello, I'm",
      role: "IT Systems, Network & Development Administrator",
      tagline: [
        "Strong backend and cybersecurity background.",
        "Founder & president of Mauritanie Concierge.",
        "AWS certified — deployment, DevOps & CI/CD.",
        "Currently interning at SNDE as team lead.",
        "3rd-year Management Computing student at ISCAE.",
        "Based in Nouakchott, Mauritania.",
      ],
      cta_projects: "view_projects",
      cta_contact: "contact_me",
      cta_cv: "download_cv",
      age: "years old",
      field: "Management Computing — ISCAE",
    },
    about: {
      title: "About",
      command: "cat about.md",
      bio: "Third-year Management Computing student at ISCAE, focused on IT systems administration, networking and development, with a strong backend and cybersecurity background. AWS certified in deployment, DevOps and CI/CD. Professional experience through internships at the Central Bank of Mauritania, SNIM and currently SNDE, where I lead a team of interns. Founder and president of Mauritanie Concierge (international delegations and tourism), and co-founder of the FinTech club, where I head external relations. Also involved as a volunteer and a speaker. Serious, curious and motivated.",
      stats: {
        projects: "Projects delivered",
        experience: "Company internships",
        coffee: "Cups of coffee",
        learning: "Always learning",
      },
    },
    skills: {
      title: "Skills",
      command: "ls ./skills",
      categories: {
        languages: "Languages",
        frontend: "Frontend",
        backend: "Backend",
        database: "Databases",
        tools: "Tools",
        systems: "Systems, Networks & Security",
      },
    },
    projects: {
      title: "Projects",
      command: "ls ./projects",
      view_live: "view_live",
      view_code: "view_code",
      tech: "Tech stack",
    },
    education: {
      title: "Education",
      command: "cat education.md",
      current: "In progress",
      degree: "Bachelor in Management Computing",
      school: "ISCAE — Nouakchott, Mauritania",
      year: "3rd year",
      description: "University degree combining software development, databases, business management and information systems.",
      certifications: "certifications",
    },
    experience: {
      title: "Experience",
      command: "cat experience.log",
      intern: "internship",
      volunteer: "volunteering",
      founder: "founder",
      club: "club",
      visit: "visit_site",
      current: "ongoing",
      stack: "Tech stack",
    },
    cv: {
      title: "My resume",
      command: "open ./SIDIAHMED_BERRAYE_CV.pdf",
      text: "My whole background on a single page: education, internships, projects and skills. Download it as a PDF or open it in your browser. (The resume is in French.)",
      download: "download_resume.pdf",
      open: "open_in_new_tab",
      meta: "PDF · 1 page · updated December 2026",
      preview: "Preview of SIDIAHMED BERRAYE's resume",
    },
    contact: {
      title: "Contact",
      command: "./contact.sh",
      intro: "Got a project? An opportunity? Let's talk.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "send_message",
      sending: "sending...",
      success: "✓ Your email app opened with the message ready: click “Send” to send it to me. Nothing opened? Email me at s.berraye@outlook.com.",
      error: "✗ Error sending. Please retry.",
      direct: "// or contact me directly:",
    },
    terminal: {
      welcome: "Welcome to the interactive terminal. Type 'help' to see available commands.",
      prompt: "sidahmed@portfolio:~$",
      help_intro: "Available commands:",
      commands: {
        help: "show this help",
        about: "about me",
        skills: "my skills",
        projects: "my projects",
        contact: "contact info",
        education: "my education",
        experience: "my internships and volunteering",
        clear: "clear the terminal",
        whoami: "who am I",
        socials: "my social links",
        cv: "download my CV",
      },
      not_found: "Command not found:",
      try_help: "Type 'help' to see available commands.",
    },
    footer: {
      built: "Built with",
      and: "and",
      by: "by",
      rights: "All rights reserved.",
    },
  },
};

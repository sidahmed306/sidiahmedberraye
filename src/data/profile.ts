export const profile = {
  name: "SIDIAHMED BERRAYE",
  // Adresse publique du site (utilisée pour Google : sitemap, robots, liens canoniques)
  siteUrl: "https://sidiahmedberraye.vercel.app",
  // Autres écritures du nom, pour que Google relie les recherches au site
  alternateNames: ["Sidiahmed Berraye", "Sidahmed Berraye", "Sid Ahmed Berraye", "Sid Ahmed Berrayeh", "Sidi Ahmed Berraye"],
  username: "sidahmed",
  title: { fr: "Étudiant en Informatique de Gestion", en: "Management Computing Student" },
  location: "Nouakchott, Mauritanie",
  birthdate: "31/08/2005",
  email: "s.berraye@outlook.com",
  phone: "+222 38075450",
  phone2: "+222 41075450",
  whatsapp: "+22238075450",
  linkedin: "https://www.linkedin.com/in/sidahmed-dev-82b75b3b2",
  github: "https://github.com/sidahmed306",
  githubUser: "sidahmed306",
  photoUrl: "/photo_portfolio.jpg" as string | null,
  cvUrl: "/SIDIAHMED_BERRAYE_CV.pdf",
  cvFileName: "SIDIAHMED_BERRAYE_CV.pdf",
  cvPreviewUrl: "/cv-apercu.jpg",
};

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export const skills: {
  category: "systems" | "languages" | "frontend" | "backend" | "database" | "tools";
  name: string;
  level: SkillLevel;
}[] = [
    // Systèmes, réseaux & sécurité
    { category: "systems", name: "Administration systèmes", level: 4 },
    { category: "systems", name: "Réseaux", level: 4 },
    { category: "systems", name: "Cybersécurité", level: 4 },
    { category: "systems", name: "AWS", level: 3 },
    { category: "systems", name: "DevOps / CI/CD", level: 3 },
    { category: "systems", name: "VMware ESXi", level: 2 },

    // Frontend / Languages
    { category: "frontend", name: "React", level: 5 },
    { category: "frontend", name: "Next.js", level: 5 },
    { category: "frontend", name: "TypeScript", level: 5 },
    { category: "frontend", name: "JavaScript", level: 5 },
    { category: "frontend", name: "Tailwind CSS", level: 5 },
    { category: "frontend", name: "HTML / CSS", level: 5 },
    { category: "frontend", name: "Vue.js", level: 3 },

    // Backend / Languages
    { category: "backend", name: "Laravel", level: 4 },
    { category: "backend", name: "PHP", level: 4 },
    { category: "backend", name: "Node.js", level: 4 },
    { category: "backend", name: "Spring Boot", level: 3 },
    { category: "backend", name: "Express", level: 3 },
    { category: "backend", name: "API REST", level: 4 },
    { category: "languages", name: "Java", level: 4 },
    { category: "languages", name: "C", level: 3 },
    { category: "languages", name: "C#", level: 3 },
    { category: "languages", name: "Python", level: 3 },

    // Database
    { category: "database", name: "Supabase", level: 5 },
    { category: "database", name: "PostgreSQL", level: 4 },
    { category: "database", name: "MySQL", level: 4 },
    { category: "database", name: "MongoDB", level: 3 },
    { category: "database", name: "SQLite", level: 3 },
    { category: "database", name: "Merise (modélisation)", level: 4 },

    // Tools
    { category: "tools", name: "Git / GitHub", level: 5 },
    { category: "tools", name: "VS Code", level: 5 },
    { category: "tools", name: "Vercel", level: 5 },
    { category: "tools", name: "Figma", level: 3 },
    { category: "tools", name: "Maven", level: 3 },
    { category: "tools", name: "Postman", level: 4 },

  ];

export const projects: {
  name: string;
  slug: string;
  description: { fr: string; en: string };
  tech: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  year: string;
}[] = [
  {
    name: "Dattes de Chinguetti",
    slug: "dattes-chinguetti",
    description: {
      fr: "Application (en cours de développement) pour les vendeurs de dattes de Chinguetti et des différentes oasis : présentation et vente de leurs dattes.",
      en: "Application (in development) for date sellers from Chinguetti and the various oases: showcasing and selling their dates.",
    },
    tech: ["Application", "Commerce local", "Oasis"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2026",
  },
  {
    name: "Boutigui",
    slug: "boutigui",
    description: {
      fr: "Application e-commerce développée en projet personnel et disponible en ligne : présentation et gestion des produits, avec base de données.",
      en: "E-commerce application built as a personal project and live on the web: product showcase and management, backed by a database.",
    },
    tech: ["Web", "E-commerce", "Base de données"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2026",
  },
  {
    name: "Mauritanie Concierge",
    slug: "mauritanie-concierge",
    description: {
      fr: "Plateforme de tourisme premium en Mauritanie. Réservation de circuits, gestion d'avis, espace administrateur multilingue.",
      en: "Premium tourism platform for Mauritania. Tour booking, reviews management, multilingual admin space.",
    },
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2025",
  },
  {
    name: "Gestion Élèves",
    slug: "gestion-eleves",
    description: {
      fr: "Système de gestion scolaire complet : suivi des élèves, notes, absences et bulletins automatisés.",
      en: "Complete school management system: student tracking, grades, attendance and automated reports.",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2025",
  },
  {
    name: "Resto Manager",
    slug: "resto-test",
    description: {
      fr: "Application de gestion de restaurant : menus, commandes, tables et statistiques en temps réel.",
      en: "Restaurant management app: menus, orders, tables and real-time statistics.",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2025",
  },
  {
    name: "Social Commerce MR",
    slug: "social-commerce",
    description: {
      fr: "Sous-application de e-commerce social mauritanien intégrée à un écosystème plus large : produits, vendeurs, paiements.",
      en: "Mauritanian social e-commerce sub-app integrated into a larger ecosystem: products, sellers, payments.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    year: "2025",
  },
];

export const languagesSpoken = [
  { name: "Arabe", nameEn: "Arabic", code: "AR", level: "Langue maternelle", levelEn: "Native" },
  { name: "Français", nameEn: "French", code: "FR", level: "Très bon niveau", levelEn: "Very good" },
  { name: "Anglais", nameEn: "English", code: "EN", level: "Intermédiaire", levelEn: "Intermediate" },
];

type Bi = { fr: string; en: string };

export const experiences: {
  slug: string;
  type: "internship" | "volunteer" | "founder" | "club";
  current?: boolean;
  url?: string;
  urlLabel?: Bi;
  company: string;
  companyFull: Bi;
  role: Bi;
  department: Bi;
  period: Bi;
  tags: string[];
  bullets: Bi[];
}[] = [
  {
    slug: "mauritanie-concierge",
    type: "founder",
    current: true,
    url: "https://mauritanieconcierge.com",
    company: "",
    companyFull: { fr: "Mauritanie Concierge", en: "Mauritanie Concierge" },
    role: { fr: "Fondateur & Président", en: "Founder & President" },
    department: {
      fr: "Société d’accueil des délégations internationales et de tourisme en Mauritanie",
      en: "Company hosting international delegations and organizing tourism in Mauritania",
    },
    period: { fr: "En cours", en: "Ongoing" },
    tags: ["Entrepreneuriat", "Direction", "Délégations internationales", "Tourisme"],
    bullets: [
      {
        fr: "Création et direction de la société Mauritanie Concierge.",
        en: "Founded and runs the company Mauritanie Concierge.",
      },
      {
        fr: "Accueil et accompagnement des délégations internationales en Mauritanie.",
        en: "Hosting and supporting international delegations in Mauritania.",
      },
      {
        fr: "Développement du tourisme en Mauritanie : circuits et services sur mesure.",
        en: "Developing tourism in Mauritania: tours and tailored services.",
      },
    ],
  },
  {
    slug: "snde",
    type: "internship",
    current: true,
    company: "SNDE",
    companyFull: { fr: "Société Nationale de l’Eau", en: "National Water Company" },
    role: { fr: "Stagiaire — chef d’équipe des stagiaires", en: "Intern — intern team lead" },
    department: { fr: "Merise & modélisation — Nouakchott", en: "Merise & data modeling — Nouakchott" },
    period: { fr: "En cours", en: "Ongoing" },
    tags: ["Merise", "Modélisation", "Gestion d’équipe"],
    bullets: [
      {
        fr: "Chef d’une équipe de stagiaires : organisation, répartition des tâches et suivi du travail.",
        en: "Leading a team of interns: organizing, assigning tasks and following up on the work.",
      },
      {
        fr: "Analyse et modélisation des systèmes d’information avec la méthode Merise.",
        en: "Information systems analysis and modeling with the Merise method.",
      },
    ],
  },
  {
    slug: "club-fintech",
    type: "club",
    current: true,
    url: "https://www.facebook.com/share/1APoCzvWnH/",
    urlLabel: { fr: "page_facebook", en: "facebook_page" },
    company: "",
    companyFull: { fr: "Club FinTech", en: "FinTech Club" },
    role: {
      fr: "Co-fondateur & Responsable des relations extérieures",
      en: "Co-founder & Head of External Relations",
    },
    department: { fr: "Vie associative", en: "Student association" },
    period: { fr: "En cours", en: "Ongoing" },
    tags: ["FinTech", "Relations extérieures", "Partenariats"],
    bullets: [
      {
        fr: "L’un des membres fondateurs du club FinTech.",
        en: "One of the founding members of the FinTech club.",
      },
      {
        fr: "Responsable des relations extérieures : contacts et partenariats du club.",
        en: "Head of external relations: the club’s contacts and partnerships.",
      },
    ],
  },
  {
    slug: "bcm",
    type: "internship",
    company: "BCM",
    companyFull: { fr: "Banque Centrale de Mauritanie", en: "Central Bank of Mauritania" },
    role: { fr: "Stagiaire — développement backend", en: "Intern — backend development" },
    department: { fr: "Direction Générale de l’Informatique", en: "General IT Directorate" },
    period: { fr: "01/10/2026 – 31/10/2026", en: "Oct 1 – Oct 31, 2026" },
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Spring Data JPA", "Maven", "Postman", "Git"],
    bullets: [
      {
        fr: "Développement d’une application backend de gestion des prêts de matériel informatique (API REST) avec Java 21 et Spring Boot.",
        en: "Built a backend application (REST API) to manage IT equipment loans with Java 21 and Spring Boot.",
      },
      {
        fr: "Analyse du besoin, rédaction du cahier des charges et conception du modèle de données sous PostgreSQL.",
        en: "Gathered requirements, wrote the specification and designed the PostgreSQL data model.",
      },
      {
        fr: "Mise en place d’une architecture en couches Controller / Service / Repository avec Spring Data JPA, entités JPA et DTO.",
        en: "Set up a layered Controller / Service / Repository architecture with Spring Data JPA, JPA entities and DTOs.",
      },
      {
        fr: "Implémentation des règles métier : disponibilité du matériel, prêts, restitutions, détection des retards et historique.",
        en: "Implemented business rules: equipment availability, loans, returns, late detection and history.",
      },
      {
        fr: "Validation des données avec Jakarta Validation et gestion centralisée des exceptions.",
        en: "Data validation with Jakarta Validation and centralized exception handling.",
      },
      {
        fr: "Tests de l’API avec Postman, gestion du projet avec Maven et Git, rédaction de la documentation.",
        en: "Tested the API with Postman, managed the project with Maven and Git, wrote the documentation.",
      },
    ],
  },
  {
    slug: "snim",
    type: "internship",
    company: "SNIM",
    companyFull: { fr: "Société Nationale Industrielle et Minière", en: "National Industrial and Mining Company" },
    role: { fr: "Stagiaire — systèmes d’information", en: "Intern — information systems" },
    department: {
      fr: "Département Systèmes d’Information, Service Génie Logiciel",
      en: "Information Systems Department, Software Engineering Unit",
    },
    period: { fr: "01/07/2026 – 28/07/2026", en: "Jul 1 – Jul 28, 2026" },
    tags: ["VMware ESXi", "Serveurs", "Datastores", "Virtualisation"],
    bullets: [
      {
        fr: "Participation au développement d’une application destinée à la gestion et à la maintenance de l’Atelier 500.",
        en: "Contributed to an application for managing and maintaining Workshop 500.",
      },
      { fr: "Découverte et manipulation d’environnements serveurs.", en: "Explored and worked with server environments." },
      { fr: "Découverte de la virtualisation et de VMware ESXi.", en: "Introduction to virtualization and VMware ESXi." },
      { fr: "Découverte de la gestion des datastores.", en: "Introduction to datastore management." },
      {
        fr: "Observation des pratiques utilisées dans un environnement professionnel de systèmes d’information.",
        en: "Observed the practices used in a professional information systems environment.",
      },
    ],
  },
  {
    slug: "benevolat",
    type: "volunteer",
    company: "",
    companyFull: {
      fr: "Organisation nationale des femmes et enfants handicapés",
      en: "National organization for women and children with disabilities",
    },
    role: { fr: "Bénévole", en: "Volunteer" },
    department: { fr: "Engagement associatif — Mauritanie", en: "Community work — Mauritania" },
    period: { fr: "Bénévolat", en: "Volunteering" },
    tags: ["Bénévolat", "Engagement social"],
    bullets: [
      {
        fr: "Travail bénévole au sein d’une organisation nationale au service des femmes et des enfants en situation de handicap.",
        en: "Volunteer work with a national organization supporting women and children with disabilities.",
      },
    ],
  },
];

export const certifications: { name: Bi; issuer: string }[] = [
  {
    name: {
      fr: "Certification AWS — Déploiement, DevOps & CI/CD",
      en: "AWS certification — Deployment, DevOps & CI/CD",
    },
    issuer: "Amazon Web Services",
  },
];

export const education: { degree: Bi; school: string; period: string; current: boolean }[] = [
  {
    degree: { fr: "Licence en Informatique de Gestion", en: "Bachelor’s in Management Computing" },
    school: "ISCAE — Nouakchott, Mauritanie",
    period: "2024 – 2027",
    current: true,
  },
  {
    degree: { fr: "Baccalauréat Série D", en: "High School Diploma (Science, Series D)" },
    school: "Lycée d’Excellence 1 — Nouakchott",
    period: "2023 – 2024",
    current: false,
  },
];

export const events: { name: string; description: Bi }[] = [
  {
    name: "La Nuit de l’Info",
    description: {
      fr: "Participation à un événement de développement informatique en équipe et réalisation d’une solution dans un temps limité.",
      en: "Team software development event: designed and delivered a solution within a limited time.",
    },
  },
  {
    name: "Ambassade de France & Ministère de l’Enseignement supérieur",
    description: {
      fr: "Intéressé par les événements organisés par l’Ambassade de France et le Ministère de l’Enseignement supérieur, auxquels j’ai déjà participé en tant que conférencier.",
      en: "Interested in events organized by the French Embassy and the Ministry of Higher Education, where I have already taken part as a speaker.",
    },
  },
];

export const qualities: Bi[] = [
  { fr: "Esprit d’équipe", en: "Team spirit" },
  { fr: "Curiosité technique", en: "Technical curiosity" },
  { fr: "Capacité d’apprentissage", en: "Fast learner" },
  { fr: "Autonomie", en: "Autonomy" },
  { fr: "Adaptabilité", en: "Adaptability" },
  { fr: "Motivation", en: "Motivation" },
  { fr: "Résolution de problèmes", en: "Problem solving" },
];

/** Âge calculé automatiquement à partir de la date de naissance (JJ/MM/AAAA). */
export function getAge(birthdate: string = profile.birthdate, now: Date = new Date()) {
  const [d, m, y] = birthdate.split("/").map(Number);
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--;
  return age;
}

export type ProjectCaseStudy = {
  context: string;
  problem: string;
  solution: string;
  technologies: string[];
  outcome: string;
};

export type PortfolioProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  features: string[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  accent: "rose" | "zinc" | "slate";
  caseStudy: ProjectCaseStudy;
};

export const projects: PortfolioProject[] = [
  {
    slug: "loaban",
    name: "Loaban",
    tagline: "Plateforme métier Laravel",
    description:
      "Application d’entreprise construite avec Laravel 11, panneau Filament, API JSON:API (Laravel Orion), permissions Spatie et intégrations (paiement, médias, exports). Travail en équipe sur des modules backend et frontend livrés via Vite et Tailwind.",
    stack: [
      "Laravel 11",
      "PHP 8.2",
      "Filament",
      "Vite",
      "Tailwind CSS",
      "SQLite/MySQL",
      "Laravel Orion",
      "Spatie Permissions",
    ],
    features: [
      "Administration avancée (Filament)",
      "API documentée (OpenAPI / Orion)",
      "Gestion des rôles et permissions",
      "Médias, exports et workflows métier",
    ],
    highlights: ["Laravel", "Vue (Blade + Vite)", "Architecture API"],
    accent: "rose",
    caseStudy: {
      context:
        "Projet professionnel au sein de Najah's Core : plateforme opérationnelle avec besoins d’administration, de règles métier et d’API stable pour le client.",
      problem:
        "Coordonner des fonctionnalités riches (permissions, médias, règles tarifaires) tout en gardant une base de code maintenable et une surface d’administration cohérente.",
      solution:
        "Participation au développement backend et frontend : endpoints, écrans d’administration, intégration des packages Laravel éprouvés et conventions d’équipe (Git, revues, seeds).",
      technologies: [
        "Laravel 11",
        "Filament 3",
        "Tailwind CSS",
        "Vite",
        "Laravel Orion",
        "Spatie (permissions, médias, logs)",
      ],
      outcome:
        "Livrables intégrés au produit, documentation OpenAPI générée, environnement prêt pour la collaboration (branches, merge, déploiement local).",
    },
  },
  {
    slug: "magasin-analytics",
    name: "Magasin Analytics",
    tagline: "Tableau de bord ventes",
    description:
      "Application fullstack : API FastAPI (Python, SQLite, pandas) et interface React (Vite, TypeScript) avec graphiques Plotly, état global Zustand et routage React Router. Filtres, KPI, exports et paramètres (devise FCFA/EUR).",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "SQLite",
      "Plotly",
      "Zustand",
      "ReportLab",
    ],
    features: [
      "Tableau de bord interactif",
      "Analyses et filtres multi-dimensions",
      "Exports (PDF / données)",
      "API documentée (/docs)",
    ],
    highlights: ["Node.js écosystème front", "API Python", "UI data-dense"],
    accent: "slate",
    caseStudy: {
      context:
        "Besoin d’explorer les ventes d’un magasin avec des indicateurs fiables, des graphiques lisibles et une API claire pour alimenter le frontend.",
      problem:
        "Relier des agrégations SQL/pandas à une interface réactive sans sacrifier la performance ni la clarté des filtres.",
      solution:
        "Conception d’une API FastAPI versionnée, modèle de données SQLite, pages React dédiées (dashboard, analyse, exports) et thème Plotly harmonisé.",
      technologies: [
        "FastAPI",
        "pandas",
        "numpy",
        "React",
        "Plotly.js",
        "Zustand",
        "Tailwind CSS",
      ],
      outcome:
        "Application locale documentée (README), script de démarrage unifié, build de production pour le frontend et base réinitialisable depuis l’UI.",
    },
  },
  {
    slug: "monitor-proc",
    name: "Surveillance CPU et mémoire",
    tagline: "Programmation système Linux",
    description:
      "Moniteur en C utilisant fork, signaux POSIX (sigaction), waitpid et fichiers /proc pour journaliser CPU et mémoire, avec arrêt propre (SIGINT, fichier stop) et alerte configurable sur la mémoire disponible.",
    stack: ["C11", "POSIX", "Linux /proc", "GCC", "Make"],
    features: [
      "Processus père/fils (fork)",
      "Journalisation horodatée (log.txt)",
      "Seuil d’alerte mémoire paramétrable",
      "Gestion SIGINT et fichier stop",
    ],
    highlights: ["Système bas niveau", "Concurrence et signaux"],
    accent: "zinc",
    caseStudy: {
      context:
        "Travaux pratiques de programmation système : comprendre le cycle de vie des processus et la communication avec le noyau via /proc.",
      problem:
        "Mesurer la charge CPU et la mémoire disponible de façon fiable tout en garantissant un arrêt sans processus zombie.",
      solution:
        "Architecture père/fils, lecture de /proc/stat et /proc/meminfo, temporisation contrôlée, gestionnaires de signaux et attente waitpid avec analyse du statut.",
      technologies: ["C", "POSIX signals", "fork", "waitpid", "/proc"],
      outcome:
        "Binaire make, journal exploitable, arrêt documenté (Ctrl+C ou fichier stop), code commenté et README pédagogique.",
    },
  },
];

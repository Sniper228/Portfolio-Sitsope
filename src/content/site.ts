export const site = {
  name: "SOSSA Sitsopé",
  /** Portrait affiché dans le hero et sur le CV (`public/profile.png`). */
  profileImage: "/profile.png",
  role: "Développeur Mobile & Développeur Fullstack",
  email: "sitsopesossa@gmail.com",
  phone: "+228 92 31 77 34",
  location: "Lomé, Togo",
  about:
    "Développeur mobile et fullstack passionné par la création d’applications modernes, performantes et fiables. Expérience dans le développement d’applications et l’assurance qualité (QA). Capable de travailler sur le frontend, le backend et l’optimisation des produits numériques. Rigoureux, adaptable et motivé par les défis techniques et l’innovation.",
  languages: ["Français", "Anglais"],
  interests: ["Basketball", "Culture japonaise", "Dessin"],
  company: "Najah's Core",
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  },
  nav: [
    { id: "a-propos", label: "À propos" },
    { id: "competences", label: "Compétences" },
    { id: "projets", label: "Projets" },
    { id: "experience", label: "Expérience" },
    { id: "formation", label: "Formation" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type SiteNavItem = (typeof site.nav)[number];

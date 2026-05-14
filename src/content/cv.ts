import { site } from "./site";

export const cv = {
  name: site.name,
  title: site.role,
  email: site.email,
  phone: site.phone,
  location: site.location,
  summary:
    "Développeur mobile et fullstack passionné par la création d’applications modernes, performantes et fiables. Expérience en développement logiciel, backend, frontend et assurance qualité (QA). Capable de travailler efficacement sur des projets web et mobiles modernes.",
  /** Groupes pour la section compétences (style CV timeline). */
  skillGroups: [
    {
      label: "Mobile & langages",
      items: ["Flutter", "Dart", "Java", "JavaScript", "PHP"],
    },
    {
      label: "Web & backend",
      items: ["Vue.js", "React", "Laravel", "Node.js", "Spring Boot", "Tailwind CSS"],
    },
    {
      label: "Cloud, QA & API",
      items: ["Firebase", "API REST", "QA / Testing"],
    },
  ] as const,
  experience: {
    company: "Najah's Core",
    role: "Développeur & QA",
    period: "", // optionnel, ex. « 2023 — Présent »
    applications: ["YOIS", "ODON AFRIK", "TAGIN CARD", "ALO DOLA", "Loaban"] as const,
    missions: [
      "Développement frontend et backend",
      "Assurance qualité",
      "Détection d’anomalies",
      "Optimisation produit",
      "Collaboration équipe",
    ] as const,
  },
  education: [
    {
      title: "Licence — Développement d’Applications",
      institution: "UCAO-UUT — Lomé",
      period: "En cours",
    },
    {
      title: "Baccalauréat Scientifique — Série D",
      institution: "",
      period: "",
    },
  ] as const,
  languages: site.languages,
  interests: site.interests,
  social: site.social,
} as const;

export function getPortfolioUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";
}

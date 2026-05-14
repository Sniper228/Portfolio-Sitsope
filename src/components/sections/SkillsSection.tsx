"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

type Skill = { name: string; level: number; group: "lang" | "fw" };

const skills: Skill[] = [
  { name: "Dart", level: 88, group: "lang" },
  { name: "Java", level: 72, group: "lang" },
  { name: "PHP", level: 82, group: "lang" },
  { name: "JavaScript", level: 85, group: "lang" },
  { name: "Flutter", level: 90, group: "fw" },
  { name: "Laravel", level: 86, group: "fw" },
  { name: "Vue.js", level: 78, group: "fw" },
  { name: "Spring Boot", level: 64, group: "fw" },
  { name: "Node.js", level: 76, group: "fw" },
  { name: "Firebase", level: 71, group: "fw" },
  { name: "Tailwind CSS", level: 88, group: "fw" },
  { name: "React", level: 81, group: "fw" },
];

const soft = [
  "Développement mobile",
  "Développement web",
  "Backend API",
  "QA / assurance qualité",
  "Analyse fonctionnelle",
  "Travail en équipe",
  "Résolution de problèmes",
  "UI moderne",
];

function SkillBar({ name, level, index }: Skill & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{ duration: 0.3, ease: easeOut, delay: index * 0.02 }}
      className="rounded-xl border border-zinc-200 bg-white p-3 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-zinc-900">{name}</p>
        <p className="font-mono text-xs text-zinc-500">{level}%</p>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-zinc-100">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-sky-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-16px" }}
          transition={{ duration: 0.55, ease: easeOut, delay: 0.04 + index * 0.02 }}
        />
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const langs = skills.filter((s) => s.group === "lang");
  const fws = skills.filter((s) => s.group === "fw");

  return (
    <section id="competences" className="scroll-mt-24 border-b border-zinc-200/80 bg-[#fafafa] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technique"
          title="Compétences"
          subtitle="Une palette orientée mobile et fullstack, avec une attention particulière à Laravel, Flutter, Node et Vue."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{ duration: 0.35, ease: easeOut }}
              className="glass-panel rounded-2xl p-5 md:p-6"
            >
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900">Langages</h3>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {langs.map((s, i) => (
                  <SkillBar key={s.name} {...s} index={i} />
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{ duration: 0.35, ease: easeOut, delay: 0.04 }}
              className="glass-panel rounded-2xl p-5 md:p-6"
            >
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900">Frameworks et technologies</h3>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {fws.map((s, i) => (
                  <SkillBar key={s.name} {...s} index={i} />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{ duration: 0.35, ease: easeOut, delay: 0.08 }}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm md:p-6"
            >
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900">Pratiques complémentaires</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {soft.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

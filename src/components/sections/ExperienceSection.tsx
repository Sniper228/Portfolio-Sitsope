"use client";

import { motion } from "framer-motion";
import { Building2, ClipboardCheck, Code2 } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

const apps = ["TAGIN CARD", "ALO DOLA", "YOIS", "ODON AFRIK", "LOBAN"];

const timeline = [
  {
    period: "2024 — 2025",
    title: "YOIS — Développeur",
    body: "Développement de fonctionnalités, participation backend et frontend, amélioration continue de l’application.",
    icon: Code2,
  },
  {
    period: "2024 — 2025",
    title: "YOIS & ODON AFRIK — QA / assurance qualité",
    body: "Tests des fonctionnalités, détection d’anomalies, rédaction de rapports, contribution à la qualité produit.",
    icon: ClipboardCheck,
  },
  {
    period: "2025",
    title: "LOBAN — Développeur",
    body: "Participation au développement backend et frontend sur une base Laravel et outils d’administration avancés.",
    icon: Code2,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-zinc-200/80 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Terrain"
          title="Expérience"
          subtitle={`Collaboration au sein de ${site.company} : communication, développement, QA et amélioration produit.`}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="glass-panel rounded-2xl p-5 md:p-6 lg:col-span-5"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm">
                <Building2 className="h-5 w-5 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-zinc-900">{site.company}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  Participation à la communication, développement d’applications, QA et amélioration produit.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Applications associées</p>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {apps.map((a) => (
                  <li
                    key={a}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-800"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="relative lg:col-span-7">
            <div
              className="absolute bottom-2 left-[17px] top-2 w-px bg-gradient-to-b from-blue-200 via-zinc-200 to-transparent md:left-[21px]"
              aria-hidden
            />
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-32px" }}
                  transition={{ duration: 0.35, ease: easeOut, delay: i * 0.04 }}
                  className="relative pl-12 md:pl-14"
                >
                  <span className="absolute left-1.5 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm md:left-2.5">
                    <item.icon className="h-4 w-4 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="glass-panel rounded-xl p-4 md:p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563eb]">{item.period}</p>
                    <h4 className="mt-1 text-sm font-semibold tracking-tight text-zinc-900">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

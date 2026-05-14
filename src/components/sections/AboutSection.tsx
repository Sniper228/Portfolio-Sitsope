"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

const cards = [
  {
    title: "Produit avant tout",
    body: "Je relie objectifs métier, parcours utilisateur et qualité logicielle pour livrer des features utiles et mesurables.",
    icon: Layers,
  },
  {
    title: "Fiabilité et QA",
    body: "Tests exploratoires, rapports structurés, détection d’anomalies et boucles d’amélioration continue avec l’équipe.",
    icon: ShieldCheck,
  },
  {
    title: "Performance",
    body: "Je soigne les API, l’état client et les surfaces critiques pour garder des applications réactives sur le terrain.",
    icon: Cpu,
  },
];

export function AboutSection() {
  return (
    <section id="a-propos" className="scroll-mt-24 border-b border-zinc-200/80 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profil"
          title="À propos"
          subtitle="Une approche calibrée pour des produits numériques exigeants, du mobile au fullstack."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="glass-panel lg:col-span-7 rounded-2xl p-6 md:p-8"
          >
            <p className="text-pretty text-base leading-relaxed text-zinc-700 md:text-lg">{site.about}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Mobile", "Web", "API", "QA", "UI moderne", "Travail en équipe"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, ease: easeOut, delay: i * 0.04 }}
                className="glass-panel rounded-xl p-5 transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm">
                    <c.icon className="h-5 w-5 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight text-zinc-900">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{c.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

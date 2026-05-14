"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

const items = [
  {
    title: "Licence — Développement d’applications",
    place: "UCAO-UUT, Lomé",
    detail: "En cours",
    icon: GraduationCap,
  },
  {
    title: "BAC Scientifique — série D",
    place: "2022 — 2023",
    detail: "Sciences et bases d’ingénierie logicielle",
    icon: School,
  },
];

export function EducationSection() {
  return (
    <section id="formation" className="scroll-mt-24 border-b border-zinc-200/80 bg-[#fafafa] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Parcours"
          title="Formation"
          subtitle="Un socle scientifique et une spécialisation logicielle en cours pour renforcer la pratique professionnelle."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, ease: easeOut, delay: idx * 0.04 }}
              className="glass-panel rounded-2xl p-6 transition-shadow duration-200 hover:shadow-md md:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm">
                  <it.icon className="h-5 w-5 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-tight text-zinc-900">{it.title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-600">{it.place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{it.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

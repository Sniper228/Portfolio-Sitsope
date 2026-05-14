"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { site } from "@/content/site";
import { MagneticAnchor, MagneticButton } from "@/components/ui/MagneticButton";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(37,99,235,0.06), transparent 55%)`;

  return (
    <section
      aria-label="Présentation"
      className="relative isolate overflow-hidden border-b border-zinc-200/80 bg-white"
      onPointerMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <div className="mesh-bg absolute inset-0" aria-hidden />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} aria-hidden />

      <div className="relative mx-auto grid min-h-[100dvh] max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-24 md:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24 lg:pt-28">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-zinc-50/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-600"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#3b82f6]" strokeWidth={1.5} aria-hidden />
            Portfolio développeur
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.04 }}
            className="mt-5 text-pretty text-4xl font-semibold tracking-tight text-black sm:text-5xl lg:text-[3.05rem] lg:leading-[1.06]"
          >
            {site.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.08 }}
            className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-zinc-600"
          >
            {site.role}. Basé à {site.location}, je conçois des expériences mobiles et web avec une exigence produit :
            performance, clarté, robustesse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.12 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticAnchor href="#projets" tone="accent">
              Voir mes projets
            </MagneticAnchor>
            <MagneticButton
              tone="quiet"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Me contacter
            </MagneticButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.16 }}
            className="mt-10 grid max-w-lg grid-cols-2 gap-3 text-sm"
          >
            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-3.5">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Email</dt>
              <dd className="mt-1 truncate font-mono text-[11px] text-zinc-800">{site.email}</dd>
            </div>
            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-3.5">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Téléphone</dt>
              <dd className="mt-1 font-mono text-[11px] text-zinc-800">{site.phone}</dd>
            </div>
          </motion.dl>
        </div>

        <div className="relative flex flex-col gap-4 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.05 }}
            className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.08)] lg:mx-0 lg:max-w-none"
          >
            <Image
              src={site.profileImage}
              alt={`Portrait de ${site.name}`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 384px, 40vw"
              priority
            />
          </motion.div>

          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.08)] sm:p-6">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3b82f6]/30 to-transparent" aria-hidden />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">Focus stack</p>
                  <p className="mt-2 text-sm font-semibold text-zinc-900">Laravel · Flutter · Node · Vue</p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-[#2563eb]">
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </span>
              </div>

              <div className="mt-5 space-y-2">
                {[
                  { k: "Mobile", v: "Flutter, Dart, Firebase" },
                  { k: "Web", v: "Vue, React, Tailwind" },
                  { k: "Backend", v: "Laravel, Spring Boot, Node" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50/40 px-3 py-2.5"
                  >
                    <span className="text-xs font-medium text-zinc-800">{row.k}</span>
                    <span className="text-right text-xs text-zinc-500">{row.v}</span>
                  </div>
                ))}
              </div>

              <p className="mt-5 border-t border-zinc-100 pt-4 text-xs leading-relaxed text-zinc-500">
                QA orientée produit, analyses fonctionnelles, itérations rapides avec l’équipe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

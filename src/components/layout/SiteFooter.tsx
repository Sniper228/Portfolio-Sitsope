"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/90 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium tracking-tight text-zinc-900">{site.name}</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-zinc-600">{site.role}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`mailto:${site.email}`}
            className="kbd-focus inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-white"
          >
            <Mail className="h-4 w-4 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
            Email
          </Link>
          {site.social.github ? (
            <Link
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="kbd-focus inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-white"
            >
              <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              GitHub
            </Link>
          ) : null}
          {site.social.linkedin ? (
            <Link
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="kbd-focus inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-white"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              LinkedIn
            </Link>
          ) : null}
        </div>
      </div>
      <div className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
            {year} — Conçu pour la clarté, la performance et l’accessibilité.
          </motion.p>
          <p className="font-mono text-[11px] text-zinc-400">Laravel · Flutter · Node · Vue</p>
        </div>
      </div>
    </footer>
  );
}

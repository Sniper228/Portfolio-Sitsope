"use client";

import { motion } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl md:mb-12">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-48px" }}
        transition={{ duration: 0.35, ease: easeOut }}
        className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-48px" }}
        transition={{ duration: 0.35, ease: easeOut, delay: 0.04 }}
        className="text-balance text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl lg:text-[2.35rem] lg:leading-[1.12]"
      >
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.35, ease: easeOut, delay: 0.08 }}
          className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}

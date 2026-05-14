"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

const spring = { type: "spring" as const, stiffness: 200, damping: 22, mass: 0.3 };

type Base = {
  children: ReactNode;
  className?: string;
};

type Tone = "surface" | "accent" | "quiet";

const toneStyles: Record<Tone, string> = {
  surface:
    "border border-zinc-200 bg-white text-zinc-900 shadow-sm hover:shadow-md hover:border-zinc-300",
  accent:
    "border border-transparent bg-[#2563eb] text-white shadow-sm hover:bg-[#1d4ed8] hover:shadow-md",
  quiet:
    "border border-zinc-200/90 bg-white/80 text-zinc-800 shadow-sm hover:bg-zinc-50 hover:border-zinc-300",
};

export function MagneticAnchor({
  href,
  children,
  className = "",
  tone = "surface",
}: Base & { href: string; tone?: Tone }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const transform = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;

  function onMove(e: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.08);
    y.set(dy * 0.08);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const base = `kbd-focus group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-shadow active:scale-[0.99] ${toneStyles[tone]}`;

  const ring =
    tone === "accent"
      ? "inset 0 1px 0 rgba(255,255,255,0.2)"
      : "inset 0 0 0 1px rgba(37, 99, 235, 0.14)";

  return (
    <motion.a href={href} className={`${base} ${className}`} whileTap={{ scale: 0.99 }}>
      <motion.span
        ref={ref}
        style={{ transform }}
        onPointerMove={onMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
        className="relative block"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ boxShadow: ring }}
        />
        {children}
      </motion.span>
    </motion.a>
  );
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  disabled,
  type = "button",
  tone = "quiet",
}: Base & { onClick?: () => void; disabled?: boolean; type?: "button" | "submit" | "reset"; tone?: Tone }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const transform = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;

  function onMove(e: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.08);
    y.set(dy * 0.08);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const base = `kbd-focus group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-shadow active:scale-[0.99] ${toneStyles[tone]}`;

  const ring = tone === "accent" ? "inset 0 1px 0 rgba(255,255,255,0.2)" : "inset 0 0 0 1px rgba(37, 99, 235, 0.1)";

  return (
    <motion.button type={type} disabled={disabled} onClick={onClick} className={`${base} ${className}`} whileTap={{ scale: 0.99 }}>
      <motion.span
        ref={ref}
        style={{ transform }}
        onPointerMove={onMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
        className="relative block"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ boxShadow: ring }}
        />
        {children}
      </motion.span>
    </motion.button>
  );
}

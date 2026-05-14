"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background,box-shadow,border-color] duration-200 ${
        scrolled
          ? "border-b border-zinc-200/90 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-zinc-100/80 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 md:px-6 lg:px-8">
        <Link href="/" className="kbd-focus group flex items-center gap-3 rounded-lg">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative text-xs font-semibold tracking-tight text-[#2563eb]">SS</span>
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-medium tracking-tight text-zinc-900">{site.name}</p>
            <p className="text-[11px] text-zinc-500">{site.role}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Navigation principale">
          {site.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="kbd-focus rounded-full px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/cv"
            className="kbd-focus rounded-full px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            CV
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="kbd-focus hidden rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900 shadow-sm transition-colors hover:bg-blue-100 sm:inline-flex"
          >
            Discutons
          </a>
          <button
            type="button"
            className="kbd-focus inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 shadow-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} aria-hidden /> : <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            id="mobile-nav"
            className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-0.5">
              {site.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="kbd-focus rounded-xl px-3 py-2.5 text-sm text-zinc-800"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/cv"
                className="kbd-focus rounded-xl px-3 py-2.5 text-sm text-zinc-800"
                onClick={() => setOpen(false)}
              >
                CV
              </Link>
              <a
                href="#contact"
                className="kbd-focus mt-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-center text-sm font-medium text-blue-900"
                onClick={() => setOpen(false)}
              >
                Discutons
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

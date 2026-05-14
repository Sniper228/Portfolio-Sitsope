"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

type FormState = "idle" | "loading" | "success" | "error";

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Prise de contact — ${name || "Portfolio"}`);
    const body = encodeURIComponent(
      [`Nom : ${name}`, `Email : ${email}`, "", message].filter(Boolean).join("\n"),
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [name, email, message]);

  function clearError() {
    if (state === "error") {
      setState("idle");
      setError(null);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError("Indiquez un nom valide.");
      setState("error");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Adresse email invalide.");
      setState("error");
      return;
    }
    if (!message.trim() || message.trim().length < 12) {
      setError("Votre message doit contenir au moins 12 caractères.");
      setState("error");
      return;
    }

    setState("loading");
    await new Promise((r) => setTimeout(r, 220));
    const opened = window.open(mailto, "_blank", "noopener,noreferrer");
    if (!opened) {
      setError("Ouverture du client mail bloquée. Utilisez le lien direct vers votre boîte mail.");
      setState("error");
      return;
    }
    setState("success");
  }

  const inputClass =
    "kbd-focus rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-sm focus:border-blue-300 focus:ring-1 focus:ring-blue-200";

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Échange"
          title="Contact"
          subtitle="Un message structuré ouvre des collaborations claires. Formulaire local avec validation et ouverture du client mail."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="glass-panel rounded-2xl p-5 md:p-6 lg:col-span-5"
          >
            <h3 className="text-sm font-semibold tracking-tight text-zinc-900">Coordonnées</h3>
            <dl className="mt-5 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Email</dt>
                <dd className="mt-0.5">
                  <Link
                    className="kbd-focus font-mono text-xs text-zinc-800 underline-offset-2 hover:text-[#2563eb] hover:underline"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Téléphone</dt>
                <dd className="mt-0.5 font-mono text-xs text-zinc-800">{site.phone}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Localisation</dt>
                <dd className="mt-0.5 text-zinc-700">{site.location}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              {site.social.github ? (
                <Link
                  href={site.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="kbd-focus inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-white"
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
                  className="kbd-focus inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-white"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  LinkedIn
                </Link>
              ) : null}
              <Link
                href={`mailto:${site.email}`}
                className="kbd-focus inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-900 transition-colors hover:bg-blue-100"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                Écrire
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-zinc-500">
              Ajoutez vos liens publics via <span className="font-mono text-zinc-700">NEXT_PUBLIC_GITHUB_URL</span> et{" "}
              <span className="font-mono text-zinc-700">NEXT_PUBLIC_LINKEDIN_URL</span> pour activer les boutons réseaux.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.35, ease: easeOut, delay: 0.04 }}
            onSubmit={onSubmit}
            className="glass-panel rounded-2xl p-5 md:p-6 lg:col-span-7"
            noValidate
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-medium text-zinc-700">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError();
                  }}
                  className={inputClass}
                  placeholder="Votre nom"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-medium text-zinc-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError();
                  }}
                  className={inputClass}
                  placeholder="vous@domaine.com"
                />
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs font-medium text-zinc-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearError();
                }}
                className={inputClass}
                placeholder="Contexte, besoin, délais, stack imposée…"
              />
            </div>

            <AnimatePresence mode="wait">
              {state === "error" && error ? (
                <motion.div
                  key="err"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" strokeWidth={1.5} aria-hidden />
                  <span>{error}</span>
                </motion.div>
              ) : null}
              {state === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 flex flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-900"
                  role="status"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={1.5} aria-hidden />
                    <span>Fenêtre de composition ouverte. Sinon, utilisez le lien direct.</span>
                  </div>
                  <Link className="kbd-focus w-fit text-xs font-medium text-emerald-800 underline underline-offset-2" href={mailto}>
                    Ouvrir à nouveau dans le client mail
                  </Link>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={state === "loading"}
                className="kbd-focus inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-medium text-blue-900 shadow-sm transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-blue-700" strokeWidth={1.5} aria-hidden />
                    Préparation
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    Envoyer
                  </>
                )}
              </button>
              <p className="text-xs leading-relaxed text-zinc-500">
                Aucun serveur tiers : le bouton valide puis déclenche votre application mail avec le contenu prérempli.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

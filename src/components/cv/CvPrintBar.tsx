"use client";

import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CvPrintBar() {
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    if (!helpOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHelpOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [helpOpen]);

  function continueToPrint() {
    setHelpOpen(false);
    requestAnimationFrame(() => window.print());
  }

  return (
    <>
      <div className="cv-print-hide sticky top-0 z-40 border-b border-zinc-200/90 bg-white/95 px-4 py-3 backdrop-blur-sm md:px-6">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
          >
            <ArrowLeft className="h-4 w-4 text-zinc-600" strokeWidth={1.5} aria-hidden />
            Portfolio
          </Link>
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#b4232e]/25 bg-[#fef2f2] px-3 py-2 text-sm font-semibold text-[#991b1b] shadow-sm transition-colors hover:bg-[#fee2e2]"
          >
            <Printer className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Télécharger PDF
          </button>
        </div>
        <p className="mx-auto mt-2 max-w-[210mm] text-center text-[11px] leading-snug text-zinc-500">
          Astuce : pour un PDF <strong className="font-medium text-zinc-700">sans date, titre ni URL</strong> en haut et en bas, désactivez les en-têtes du navigateur (voir aide au clic sur le bouton).
        </p>
      </div>

      {helpOpen ? (
        <div
          className="cv-print-hide fixed inset-0 z-[200] flex items-end justify-center bg-black/45 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-print-help-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHelpOpen(false);
          }}
        >
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl sm:p-6">
            <h2 id="cv-print-help-title" className="text-lg font-semibold tracking-tight text-zinc-900">
              PDF sans texte du navigateur
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              La date, le titre de l’onglet et l’adresse (<span className="font-mono text-xs">localhost…</span>) sont
              ajoutés par <strong className="font-medium text-zinc-800">Chrome, Edge ou Firefox</strong>, pas par le
              site. Il faut les désactiver une fois dans la fenêtre d’impression.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-zinc-800">
              <li>
                <strong className="text-zinc-900">Chrome / Edge :</strong> ouvrez la fenêtre d’impression, puis{" "}
                <strong>Plus de paramètres</strong> (ou « Paramètres supplémentaires ») et{" "}
                <strong>décochez « En-têtes et pieds de page »</strong>. Ensuite choisissez « Enregistrer au format PDF
                ».
              </li>
              <li>
                <strong className="text-zinc-900">Firefox :</strong> dans la fenêtre d’impression, onglet{" "}
                <strong>Mise en page et format</strong> — pour les en-têtes et pieds de page, choisissez{" "}
                <strong>—vide—</strong> (ou désactivez chaque zone).
              </li>
              <li>
                <strong className="text-zinc-900">Safari (macOS) :</strong> dans la boîte d’impression, menu déroulant{" "}
                <strong>PDF</strong> ou options d’impression, et décochez les options d’en-tête / pied de page si elles
                sont proposées.
              </li>
            </ol>
            <p className="mt-4 rounded-lg border border-amber-200/80 bg-amber-50/90 px-3 py-2 text-[12px] leading-snug text-amber-950">
              Sans cette option, le navigateur continuera d’afficher la date et l’URL — ce n’est pas une erreur du CV.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-sm transition-colors hover:bg-zinc-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={continueToPrint}
                className="rounded-lg border border-[#b4232e]/30 bg-[#b4232e] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991b1b]"
              >
                Continuer vers l’impression
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { CvDocument } from "@/components/cv/CvDocument";
import { CvPrintBar } from "@/components/cv/CvPrintBar";
import { cv } from "@/content/cv";
import "./print.css";

export const metadata: Metadata = {
  title: "CV",
  description: `${cv.title} — ${cv.name}. Curriculum vitae.`,
  robots: { index: false, follow: true },
};

export default function CvPage() {
  return (
    <div className="min-h-[100dvh] bg-white text-zinc-900">
      <CvPrintBar />
      <main id="contenu-principal" className="pb-10">
        <Suspense fallback={<div className="mx-auto max-w-[210mm] px-4 py-12 text-center text-sm text-zinc-500">Chargement du CV…</div>}>
          <CvDocument />
        </Suspense>
      </main>
    </div>
  );
}

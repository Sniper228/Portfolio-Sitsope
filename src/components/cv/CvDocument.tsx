import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import { cv, getPortfolioUrl } from "@/content/cv";
import { site } from "@/content/site";

const redText = "text-[#b4232e]";
const redLine = "bg-[#b4232e]/35";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className={`border-b border-[#b4232e]/20 pb-2 text-[11px] font-bold uppercase tracking-[0.2em] ${redText}`}>
      {children}
    </h3>
  );
}

function TimelineRow({
  children,
  isLast,
}: {
  children: React.ReactNode;
  isLast?: boolean;
}) {
  return (
    <div className="cv-avoid-break flex items-stretch gap-3 pb-6 last:pb-0">
      <div className="flex w-5 shrink-0 flex-col items-center">
        <span
          className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-white bg-[#b4232e] shadow-sm print:border-white"
          aria-hidden
        />
        {!isLast ? <span className={`mt-1 w-px flex-1 min-h-[1.25rem] ${redLine}`} aria-hidden /> : null}
      </div>
      <div className="min-w-0 flex-1 pt-0.5">{children}</div>
    </div>
  );
}

export async function CvDocument() {
  const portfolioUrl = getPortfolioUrl();
  const hasGithub = Boolean(cv.social.github);
  const hasLinkedin = Boolean(cv.social.linkedin);

  let qrDataUrl = "";
  if (portfolioUrl) {
    try {
      qrDataUrl = await QRCode.toDataURL(portfolioUrl, {
        width: 168,
        margin: 1,
        color: { dark: "#18181b", light: "#ffffff" },
      });
    } catch {
      qrDataUrl = "";
    }
  }

  const exp = cv.experience;
  const eduItems = [...cv.education];
  const skillEntries = [...cv.skillGroups];

  return (
    <article className="cv-root cv-two-col mx-auto max-w-[210mm] overflow-hidden rounded-none border border-zinc-200 bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none md:rounded-lg">
      <div className="flex min-h-0 flex-col md:min-h-[260mm] md:flex-row print:flex-row">
        {/* Colonne gauche — style bandeau premium (fond clair + accents rouges) */}
        <aside className="cv-sidebar cv-avoid-break relative flex w-full shrink-0 flex-col border-b border-zinc-200 bg-zinc-100 md:w-[32%] md:border-b-0 md:border-r md:border-zinc-200 print:w-[32%]">
          <div
            className="pointer-events-none absolute -top-10 left-1/2 h-36 w-[135%] max-w-none -translate-x-1/2 rounded-b-[100%] bg-[#b4232e]/12 print:bg-[#b4232e]/10"
            aria-hidden
          />

          <div className="relative z-10 flex flex-col items-center px-5 pb-5 pt-10 md:px-4 md:pt-8">
            <div className="relative h-[7.25rem] w-[7.25rem] overflow-hidden rounded-full border-[3px] border-white shadow-md ring-2 ring-[#b4232e]/15 print:shadow-sm">
              <Image
                src={site.profileImage}
                alt={`Photo de ${cv.name}`}
                fill
                className="object-cover object-top"
                sizes="116px"
                priority
              />
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col gap-6 px-5 pb-6 md:px-4">
            <section aria-labelledby="cv-side-info">
              <SectionLabel>
                <span id="cv-side-info">Informations</span>
              </SectionLabel>
              <ul className="mt-3 space-y-2.5 text-[12px] leading-snug text-zinc-800">
                <li className="flex gap-2">
                  <Mail className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${redText}`} strokeWidth={1.5} aria-hidden />
                  <a className="break-all font-mono text-[11px] underline-offset-2 hover:underline" href={`mailto:${cv.email}`}>
                    {cv.email}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Phone className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${redText}`} strokeWidth={1.5} aria-hidden />
                  <span className="font-mono text-[11px]">{cv.phone}</span>
                </li>
                <li className="flex gap-2">
                  <MapPin className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${redText}`} strokeWidth={1.5} aria-hidden />
                  <span>{cv.location}</span>
                </li>
              </ul>
              {(hasGithub || hasLinkedin) && (
                <ul className="mt-3 space-y-1.5 border-t border-zinc-200/80 pt-3 text-[11px]">
                  {hasGithub ? (
                    <li>
                      <a
                        href={cv.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-zinc-800 underline-offset-2 hover:underline"
                      >
                        <Github className={`h-3.5 w-3.5 ${redText}`} strokeWidth={1.5} aria-hidden />
                        GitHub
                      </a>
                    </li>
                  ) : null}
                  {hasLinkedin ? (
                    <li>
                      <a
                        href={cv.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-zinc-800 underline-offset-2 hover:underline"
                      >
                        <Linkedin className={`h-3.5 w-3.5 ${redText}`} strokeWidth={1.5} aria-hidden />
                        LinkedIn
                      </a>
                    </li>
                  ) : null}
                </ul>
              )}
            </section>

            <section aria-labelledby="cv-side-lang">
              <SectionLabel>
                <span id="cv-side-lang">Langues</span>
              </SectionLabel>
              <ul className="mt-3 space-y-1 text-[12px] text-zinc-800">
                {cv.languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cv-side-interests">
              <SectionLabel>
                <span id="cv-side-interests">Intérêts</span>
              </SectionLabel>
              <ul className="mt-3 space-y-1 text-[12px] text-zinc-800">
                {cv.interests.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {qrDataUrl ? (
              <div className="mt-auto flex flex-col items-center border-t border-zinc-200/90 pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt=""
                  width={168}
                  height={168}
                  className="rounded-lg border border-zinc-200 bg-white p-1.5 shadow-sm"
                />
                <p className="mt-2 max-w-[11rem] text-center text-[10px] leading-snug text-zinc-600">
                  Scannez pour explorer mon portfolio
                </p>
              </div>
            ) : null}
          </div>
        </aside>

        {/* Colonne droite — contenu + timeline */}
        <div className="min-w-0 flex-1 bg-white px-5 py-8 md:px-7 md:py-9 print:px-5 print:py-6">
          <header className="cv-avoid-break">
            <h1 className="text-[1.35rem] font-bold leading-tight tracking-tight text-zinc-950 md:text-[1.5rem]">{cv.name}</h1>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-900 md:text-xs">{cv.title}</p>
            <p className="mt-4 text-[12px] leading-relaxed text-zinc-700 md:text-[13px]">{cv.summary}</p>
          </header>

          <section className="mt-8" aria-labelledby="cv-exp-title">
            <h2 id="cv-exp-title" className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-900">
              Expériences professionnelles
            </h2>
            <div className="mt-4">
              <TimelineRow isLast={eduItems.length === 0 && skillEntries.length === 0}>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-[13px] font-bold text-zinc-900">{exp.role}</h3>
                    {exp.period ? (
                      <span className={`text-[11px] font-semibold ${redText}`}>{exp.period}</span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-[12px] font-semibold text-zinc-700">{exp.company}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Applications</p>
                  <p className="mt-1 text-[12px] leading-snug text-zinc-700">{exp.applications.join(" · ")}</p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[12px] leading-snug text-zinc-700">
                    {exp.missions.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </TimelineRow>
            </div>
          </section>

          <section className="mt-6" aria-labelledby="cv-edu-title">
            <h2 id="cv-edu-title" className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-900">
              Formations
            </h2>
            <div className="mt-4 space-y-0">
              {eduItems.map((ed, i) => (
                <TimelineRow key={ed.title} isLast={i === eduItems.length - 1 && skillEntries.length === 0}>
                  <div>
                    <h3 className="text-[13px] font-bold text-zinc-900">{ed.title}</h3>
                    {ed.institution ? <p className="mt-0.5 text-[12px] text-zinc-700">{ed.institution}</p> : null}
                    {ed.period ? (
                      <p className={`mt-1 text-[11px] font-semibold ${redText}`}>{ed.period}</p>
                    ) : null}
                  </div>
                </TimelineRow>
              ))}
            </div>
          </section>

          <section className="mt-2" aria-labelledby="cv-skills-title">
            <h2 id="cv-skills-title" className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-900">
              Compétences
            </h2>
            <div className="mt-4 space-y-0">
              {skillEntries.map((group, i) => (
                <TimelineRow key={group.label} isLast={i === skillEntries.length - 1}>
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-800">{group.label}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-700">{group.items.join(" · ")}</p>
                  </div>
                </TimelineRow>
              ))}
            </div>
          </section>

          {portfolioUrl ? (
            <p className="mt-6 border-t border-zinc-100 pt-4 text-[10px] text-zinc-500 print:block">
              Portfolio :{" "}
              <Link href="/" className="font-mono text-zinc-700 underline-offset-2 hover:underline">
                {portfolioUrl}
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

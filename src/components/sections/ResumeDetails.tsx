"use client";

import Image from "next/image";
import CredentialDecks from "@/components/sections/CredentialDecks";
import PreviewTrigger from "@/components/ui/PreviewTrigger";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

export default function ResumeDetails() {
  const { research, media, copy } = usePortfolioContent();
  return (
    <>
      <section id="research" className="scroll-mt-24 bg-surface px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="w-full">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{copy.researchEyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-editorial text-4xl text-ink sm:text-6xl">{copy.researchHeading}</h2>
          <article className="mt-10 border-t border-ink/15 py-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-sage">
              <span className="rounded-full border border-[#87977A]/35 px-3 py-1">{research.paper.status}</span>
              <span>{research.paper.period}</span>
            </div>
            <h3 className="mt-4 max-w-4xl text-2xl font-semibold text-ink sm:text-3xl">{research.paper.title}</h3>
            <p className="mt-4 max-w-3xl leading-7 text-copy">{research.paper.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={research.paper.codeUrl} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition hover:bg-[#26352A] hover:text-white">View code</a>
              <PreviewTrigger kind="paper" title={research.paper.title} url={research.paper.paperUrl} description={research.paper.description} label="Preview paper" />
              <a href={research.paper.paperUrl} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition hover:bg-[#26352A] hover:text-white">Read preprint</a>
              <a href="https://arxiv.org/search/?query=NeuroRAG&searchtype=all" target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition hover:bg-[#26352A] hover:text-white">arXiv link template</a>
            </div>
            <p className="mt-3 font-mono text-[11px] text-muted">Paper ID format: arXiv:XXXX.XXXXX</p>
            <div className="mt-8 grid gap-5 border-y border-ink/10 py-6 sm:grid-cols-3">
              {research.paper.results.map((result) => (
                <div key={result.label}>
                  <p className="font-editorial text-4xl text-sage">{result.value}</p>
                  <p className="mt-2 text-sm leading-6 text-copy">{result.label}</p>
                </div>
              ))}
            </div>
          </article>
          <div className="grid gap-8 border-b border-ink/15 py-8 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{copy.researchPosterHeading} · {research.poster.venue}</p>
              <h3 className="mt-3 text-lg font-semibold leading-7 text-ink">{research.poster.title}</h3>
              <div className="mt-4"><PreviewTrigger kind="paper" title={research.poster.title} url={media.researchPoster} description={`Research poster presented at ${research.poster.venue}.`} label="Preview research paper" /></div>
              <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                <a href={media.researchPoster} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-xl border border-ink/10 bg-paper">
                  <div className="relative aspect-[4/3] overflow-hidden bg-card">
                    <Image src={media.researchPosterThumbnail} alt={research.poster.title} fill sizes="(max-width: 640px) 90vw, 320px" className="object-cover object-center transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <span className="block px-3 py-2 text-xs font-medium text-ink">Open research paper ↗</span>
                </a>
                <iframe src={`${media.researchPoster}?preview=1#toolbar=0&navpanes=0&view=FitH`} title="Inline GIMS research paper PDF reader" className="h-64 w-full rounded-xl border border-ink/15 bg-paper sm:h-full sm:min-h-64" loading="lazy" />
              </div>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{copy.researchInternshipHeading}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{research.internship.company}</h3>
              <p className="mt-2 leading-7 text-copy">{research.internship.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-24 w-full bg-paper px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <header className="w-full">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{copy.credentialsEyebrow}</p>
          <h2 className="mt-3 font-editorial text-4xl text-ink sm:text-6xl">{copy.credentialsHeading}</h2>
        </header>
        <CredentialDecks />
      </section>
    </>
  );
}

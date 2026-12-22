"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, BookOpen, Briefcase, Eye, GraduationCap, Layers, Trophy, X } from "lucide-react";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { openPreview } from "@/lib/preview";

type Proof = ReturnType<typeof usePortfolioContent>["resumeMedia"][number];
type Certification = ReturnType<typeof usePortfolioContent>["certifications"][number];
type Deck = {
  id: string;
  title: string;
  kind: "proof" | "planned";
  proofs: Proof[];
  planned: Certification[];
  color: string;
  icon: typeof Layers;
};

const deckColors = ["#dce8d3", "#e4d8c8", "#d8e8ed", "#f0e2b9", "#e9d8d1", "#dfe5d3"];

function displayTitle(filename: string) {
  return filename.replace(/\.[^.]+$/, "").replace(/[_-]/g, " ").replace(/Screenshot from /i, "");
}

export default function CredentialDecks() {
  const { certifications, resumeMedia } = usePortfolioContent();
  const proofGroups = [...new Set(resumeMedia.map((proof) => proof.group))];
  const proofDecks: Deck[] = proofGroups.map((group, index) => ({
    id: `proof-${group}`,
    title: group,
    kind: "proof",
    proofs: resumeMedia.filter((proof) => proof.group === group),
    planned: [],
    color: deckColors[index % deckColors.length],
    icon: group === "Education" ? GraduationCap : group === "Hackathons" || group === "Achievements" ? Trophy : group === "Internships" ? Briefcase : group === "Research" ? BookOpen : Award,
  }));
  const issuers = [...new Set(certifications.map((certification) => certification.issuer))];
  const plannedDecks: Deck[] = issuers.map((issuer, index) => ({
    id: `planned-${issuer}`,
    title: `${issuer} · Upcoming`,
    kind: "planned",
    proofs: [],
    planned: certifications.filter((certification) => certification.issuer === issuer),
    color: deckColors[(proofDecks.length + index) % deckColors.length],
    icon: Award,
  }));
  const decks = [...proofDecks, ...plannedDecks];
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [selectedProof, setSelectedProof] = useState<Proof | null>(null);

  useEffect(() => {
    if (!selectedDeck) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDeck(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDeck]);

  const openDeck = (deck: Deck) => {
    setSelectedDeck(deck);
    setSelectedProof(deck.proofs[0] ?? null);
  };

  const proofUrl = selectedProof?.url ?? null;

  return (
    <>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {decks.map((deck, index) => {
          const Icon = deck.icon;
          const itemCount = deck.kind === "proof" ? deck.proofs.length : deck.planned.length;
          return (
            <div key={deck.id} className="relative [perspective:1000px]">
              <div aria-hidden="true" className="absolute inset-x-4 bottom-1 h-20 rounded-xl border border-[#26352A]/10 shadow-md -rotate-2" style={{ backgroundColor: deck.color }} />
              <div aria-hidden="true" className="absolute inset-x-2 bottom-2 h-20 rounded-xl border border-[#26352A]/10 shadow-sm rotate-2" style={{ backgroundColor: deckColors[(index + 2) % deckColors.length] }} />
              <button
                type="button"
                onClick={() => openDeck(deck)}
                className="group relative flex h-[220px] w-full flex-col justify-between rounded-xl border border-[#26352A]/15 p-5 text-left shadow-[0_12px_30px_rgba(38,53,42,0.12)] transition duration-300 [transform:rotateX(7deg)] hover:-translate-y-1 hover:[transform:rotateX(0deg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#87977A]"
                style={{ backgroundColor: deck.color }}
                aria-label={`Open ${deck.title} deck, ${itemCount} ${deck.kind === "proof" ? "proofs" : "planned credentials"}`}
              >
                <span className="flex w-full items-start justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26352A]/10 bg-white/70 text-[#26352A]"><Icon size={19} aria-hidden="true" /></span>
                  <span className="rounded-full border border-[#26352A]/15 bg-white/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#455345]">
                    {deck.kind === "proof" ? `${itemCount} proofs` : "Expected"}
                  </span>
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.17em] text-[#536354]">Credential deck</span>
                  <span className="mt-2 block text-xl font-semibold text-[#26352A]">{deck.title}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#26352A]">Open deck <ArrowUpRight size={13} aria-hidden="true" /></span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {selectedDeck && (
        <div
          className="fixed inset-0 z-[160] flex justify-end bg-[#141416]/55 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedDeck(null);
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="credential-drawer-title" className="flex h-full w-full max-w-6xl flex-col overflow-hidden border-l border-white/40 bg-surface shadow-2xl">
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/10 px-4 py-4 sm:px-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Credential archive</p>
                <h2 id="credential-drawer-title" className="mt-1 text-lg font-semibold text-ink">{selectedDeck.title}</h2>
              </div>
              <button type="button" onClick={() => setSelectedDeck(null)} aria-label="Close credential drawer" className="rounded-full p-2 text-subheading transition hover:bg-black/5 hover:text-heading">
                <X size={19} />
              </button>
            </header>

            <div className="grid min-h-0 flex-1 lg:grid-cols-[300px_minmax(0,1fr)]">
              <aside className="min-h-0 overflow-y-auto border-b border-ink/10 p-4 sm:p-6 lg:border-b-0 lg:border-r">
                {selectedDeck.kind === "proof" ? (
                  <>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{selectedDeck.proofs.length} original proofs</p>
                    <div className="space-y-1">
                      {selectedDeck.proofs.map((proof, index) => (
                        <button
                          key={proof.filename}
                          type="button"
                          onClick={() => setSelectedProof(proof)}
                          aria-pressed={selectedProof?.filename === proof.filename}
                          className={`flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition ${selectedProof?.filename === proof.filename ? "bg-mint text-ink" : "text-copy hover:bg-paper"}`}
                        >
                          <span className="font-mono text-[10px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                          <span className="line-clamp-2 text-xs font-medium leading-5">{displayTitle(proof.filename)}</span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Expected credentials</p>
                    <div className="space-y-3">
                      {selectedDeck.planned.map((certification) => (
                        <article key={certification.name} className="border-b border-ink/10 pb-3">
                          <h3 className="text-sm font-medium leading-5 text-ink">{certification.name}</h3>
                          <p className="mt-1 font-mono text-[10px] text-muted">{certification.year}</p>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </aside>

              <div className="flex min-h-0 flex-col p-4 sm:p-7">
                {selectedDeck.kind === "proof" && selectedProof && proofUrl ? (
                  <>
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{selectedDeck.title} · original proof</p>
                        <h3 className="mt-1 text-base font-semibold text-ink">{displayTitle(selectedProof.filename)}</h3>
                      </div>
                      <a href={proofUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#26352A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#17251b]">
                        Open proof to verify <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                      <button type="button" onClick={() => openPreview({ kind: "certificate", title: displayTitle(selectedProof.filename), url: proofUrl })} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-accent-soft">
                        Preview <Eye size={13} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-ink/15 bg-paper">
                      <Image src={proofUrl} alt={`${selectedDeck.title} proof: ${displayTitle(selectedProof.filename)}`} fill sizes="(max-width: 1024px) 100vw, 70vw" className="object-contain" />
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted">Use the certificate ID or QR code on the original proof to check it with its issuer.</p>
                  </>
                ) : (
                  <div className="flex flex-1 flex-col items-start justify-center">
                    <Award size={28} className="text-accent" aria-hidden="true" />
                    <h3 className="mt-4 text-xl font-semibold text-ink">No certificate proof yet.</h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-copy">These credentials are listed as expected in the resume. A verification link will be available after the credential is earned and its proof is added.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

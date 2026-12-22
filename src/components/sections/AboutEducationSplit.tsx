"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import About from "@/components/sections/About";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

export default function AboutEducationSplit() {
  const { education, copy } = usePortfolioContent();
  return (
    <section aria-label="About and education" className="relative w-full bg-surface py-2 sm:py-4">
      <div className="grid min-h-[calc(100svh-5.5rem)] w-full items-center gap-3 px-2 sm:px-4 lg:grid-cols-[minmax(0,3fr)_minmax(20rem,2fr)] lg:gap-4 lg:px-6">
        <div className="min-w-0"><About /></div>
        <motion.aside
          id="education"
          aria-labelledby="education-heading"
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 flex min-h-[520px] min-w-0 flex-col justify-center rounded-[28px] border border-line bg-paper px-5 py-8 shadow-[0_24px_70px_rgba(8,18,15,0.13)] sm:rounded-[36px] sm:px-8 sm:py-10 lg:min-h-[640px] lg:px-10"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{copy.educationEyebrow}</p>
          <h2 id="education-heading" className="mt-3 font-editorial text-4xl leading-tight text-ink sm:text-5xl">{copy.educationHeading}</h2>
          <div className="mt-7 space-y-3">
            {education.map((item, index) => (
              <article key={item.degree} className="relative overflow-hidden rounded-2xl border border-ink/10 bg-surface p-4 sm:p-5">
                <span className="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden="true" />
                <div className="flex items-start gap-3.5 pl-1">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-ink/10 bg-paper text-accent"><GraduationCap size={18} aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{item.period} · {index === 0 ? "Degree" : "School"}</p>
                    <h3 className="mt-2 text-base font-semibold leading-6 text-ink sm:text-lg">{item.degree}</h3>
                    <p className="mt-2 text-sm text-copy">{item.institution}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

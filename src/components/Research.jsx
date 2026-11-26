import { motion } from "framer-motion";

import { styles } from "../styles";
import { research } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Research = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Research</p>
      <h2 className={styles.sectionHeadText}>Memory, learning, and applied AI.</h2>
    </motion.div>

    <motion.article variants={fadeIn("up", "spring", 0.1, 0.65)} className="mt-10 rounded-3xl border border-white/10 bg-tertiary p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-amber-200/25 bg-amber-200/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-amber-100">{research.paper.status}</span>
        <span className="text-sm text-secondary">{research.paper.date}</span>
      </div>
      <h3 className="mt-5 max-w-4xl text-2xl font-bold text-white sm:text-3xl">{research.paper.title}</h3>
      <p className="mt-4 max-w-4xl leading-7 text-secondary">{research.paper.description}</p>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {research.paper.results.map((result) => (
          <div key={result.label} className="rounded-xl border border-white/10 bg-black/20 p-5">
            <p className="text-3xl font-bold text-[#bca7ff]">{result.value}</p>
            <p className="mt-2 text-sm leading-6 text-white-100">{result.label}</p>
          </div>
        ))}
      </div>
    </motion.article>

    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]">
      <motion.a
        variants={fadeIn("right", "spring", 0.15, 0.65)}
        href={research.poster.image}
        target="_blank"
        rel="noreferrer"
        className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0c0a20]"
        aria-label={`Open poster: ${research.poster.title}`}
      >
        <img src={research.poster.image} alt={`Research poster: ${research.poster.title}`} className="w-full object-contain transition duration-300 group-hover:scale-[1.01]" loading="lazy" />
      </motion.a>

      <div className="flex flex-col gap-5">
        <motion.article variants={fadeIn("left", "spring", 0.2, 0.65)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8a7ff]">Research poster · {research.poster.venue}</p>
          <h3 className="mt-4 text-xl font-bold leading-7 text-white">{research.poster.title}</h3>
          <p className="mt-3 text-sm leading-6 text-secondary">{research.poster.description}</p>
          <p className="mt-5 text-xs text-secondary">Select the poster to view it at full size.</p>
        </motion.article>

        <motion.article variants={fadeIn("left", "spring", 0.28, 0.65)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8a7ff]">Research internship</p>
          <h3 className="mt-3 text-lg font-bold text-white">{research.internship.organization}</h3>
          <p className="mt-2 text-sm leading-6 text-secondary">{research.internship.description}</p>
        </motion.article>
      </div>
    </div>
  </>
);

export default SectionWrapper(Research, "research");

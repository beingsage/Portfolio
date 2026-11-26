import { motion } from "framer-motion";

import { styles } from "../styles";
import { highlights } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Highlights = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Beyond the day-to-day</p>
      <h2 className={styles.sectionHeadText}>Community and competition.</h2>
    </motion.div>

    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      <motion.article variants={fadeIn("up", "spring", 0, 0.6)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b8a7ff]">Hackathons</p>
        <ul className="mt-5 space-y-3">
          {highlights.hackathons.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-white-100"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#915EFF]" />{item}</li>)}
        </ul>
      </motion.article>
      <motion.article variants={fadeIn("up", "spring", 0.1, 0.6)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b8a7ff]">Open source</p>
        <p className="mt-5 text-sm leading-6 text-white-100">{highlights.openSource}</p>
      </motion.article>
      <motion.article variants={fadeIn("up", "spring", 0.2, 0.6)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b8a7ff]">Problem solving</p>
        <p className="mt-5 text-sm leading-6 text-white-100">{highlights.problemSolving}</p>
      </motion.article>
    </div>

    <div className="mt-12">
      <h3 className="text-xl font-bold text-white">Selected proof</h3>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {highlights.proofs.map((proof, index) => (
          <motion.a
            key={proof.title}
            variants={fadeIn("up", "spring", index * 0.12, 0.6)}
            href={proof.image}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-2xl border border-white/10 bg-tertiary"
          >
            <img src={proof.image} alt={proof.alt} loading="lazy" className="h-72 w-full bg-white object-contain p-3 transition duration-300 group-hover:scale-[1.02]" />
            <div className="border-t border-white/10 p-5">
              <h4 className="font-semibold text-white">{proof.title}</h4>
              <p className="mt-1 text-sm text-secondary">{proof.detail}</p>
              <span className="mt-4 inline-block text-xs font-medium uppercase tracking-[0.12em] text-[#b8a7ff]">Open image ↗</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </>
);

export default SectionWrapper(Highlights, "highlights");

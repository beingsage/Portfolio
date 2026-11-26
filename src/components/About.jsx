import { motion } from "framer-motion";

import { styles } from "../styles";
import { contact } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const focusAreas = [
  "Agentic platforms",
  "Episodic memory",
  "Cloud reliability",
];

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Profile</p>
      <h2 className={styles.sectionHeadText}>Building AI systems that act and remember.</h2>
    </motion.div>

    <motion.div
      variants={fadeIn("", "", 0.1, 1)}
      className="mt-6 grid gap-8 text-secondary lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.6fr)]"
    >
      <p className="max-w-3xl text-base leading-8 sm:text-lg">
        Applied AI engineer focused on agent-operated platforms, durable agent memory, and cloud systems. Recent work connects multi-cloud remediation with research into replay-driven and spiking memory, alongside production-minded backend and data engineering.
      </p>

      <div className="rounded-2xl border border-white/10 bg-tertiary/70 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8a7ff]">Current focus</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <span key={area} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white-100">
              {area}
            </span>
          ))}
        </div>
        <p className="mt-5 text-sm text-secondary">{contact.location}</p>
      </div>
    </motion.div>
  </>
);

export default SectionWrapper(About, "about");

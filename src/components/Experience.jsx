import { motion } from "framer-motion";

import { styles } from "../styles";
import { experiences, training } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ExperienceCard = ({ experience, index }) => (
  <motion.article variants={fadeIn("up", "spring", index * 0.12, 0.65)} className="relative rounded-2xl border border-white/10 bg-tertiary p-6">
    <span className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-[#915EFF] shadow-[0_0_18px_#915EFF]" />
    <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#b8a7ff]">{experience.date}</p>
    <h3 className="mt-3 text-xl font-bold text-white">{experience.title}</h3>
    <p className="mt-1 text-sm font-medium text-secondary">{experience.company}</p>
    <ul className="mt-5 space-y-3">
      {experience.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-white-100"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#915EFF]" />{point}</li>)}
    </ul>
  </motion.article>
);

const Experience = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>Professional experience</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Experience.</h2>
    </motion.div>

    <div className="relative mx-auto mt-12 max-w-4xl space-y-5 border-l border-white/10 pl-6 sm:pl-8">
      {experiences.map((experience, index) => <ExperienceCard key={`${experience.company}-${experience.title}`} experience={experience} index={index} />)}
      <motion.article variants={fadeIn("up", "spring", 0.25, 0.65)} className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-secondary">Training · Not employment</p>
        <h3 className="mt-3 text-xl font-bold text-white">{training.title}</h3>
        <p className="mt-1 text-sm font-medium text-secondary">{training.company}</p>
        <p className="mt-4 text-sm leading-6 text-white-100">{training.description}</p>
      </motion.article>
    </div>
  </>
);

export default SectionWrapper(Experience, "experience");

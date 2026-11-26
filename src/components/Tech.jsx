import { motion } from "framer-motion";

import { styles } from "../styles";
import { skillGroups } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Tech = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Tools and areas</p>
      <h2 className={styles.sectionHeadText}>Skills.</h2>
    </motion.div>

    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 max-w-3xl text-base leading-7 text-secondary">
      Technologies are grouped by area. No proficiency ranking is implied.
    </motion.p>

    <div className="mt-10 grid gap-5 lg:grid-cols-2">
      {skillGroups.map((group, index) => (
        <motion.section key={group.name} variants={fadeIn("up", "spring", index * 0.08, 0.55)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
          <h3 className="text-lg font-semibold text-white">{group.name}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.skills.map((skill) => <li key={`${group.name}-${skill}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white-100">{skill}</li>)}
          </ul>
        </motion.section>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "skills");

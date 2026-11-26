import { motion } from "framer-motion";

import { styles } from "../styles";
import { education } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Education = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Education</p>
      <h2 className={styles.sectionHeadText}>Academic background.</h2>
    </motion.div>

    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {education.map((item, index) => (
        <motion.article key={item.institution} variants={fadeIn("up", "spring", index * 0.12, 0.65)} className="rounded-2xl border border-white/10 bg-tertiary p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[#b8a7ff]">{item.date}</p>
          <h3 className="mt-4 text-xl font-bold leading-7 text-white">{item.degree}</h3>
          <p className="mt-2 text-sm text-secondary">{item.institution}</p>
        </motion.article>
      ))}
    </div>
  </>
);

export default SectionWrapper(Education, "education");

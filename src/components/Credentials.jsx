import { motion } from "framer-motion";

import { styles } from "../styles";
import { courses, plannedCertifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Credentials = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>Learning and certifications</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Credentials.</h2>
    </motion.div>

    <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-2">
      <section>
        <motion.div variants={fadeIn("right", "spring", 0.1, 0.65)} className="mb-5">
          <h3 className="text-xl font-bold text-white">Planned certifications</h3>
          <p className="mt-2 text-sm leading-6 text-secondary">Target dates are taken from the resume. Completion status has not been confirmed, so these are not presented as earned credentials.</p>
        </motion.div>
        <div className="space-y-3">
          {plannedCertifications.map((item, index) => (
            <motion.article key={item.name} variants={fadeIn("right", "spring", index * 0.06, 0.5)} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-tertiary p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-semibold leading-6 text-white">{item.name}</h4>
                <p className="mt-1 text-xs text-secondary">{item.issuer}</p>
              </div>
              <span className="w-fit shrink-0 rounded-full border border-amber-200/25 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">Expected · {item.date}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section>
        <motion.div variants={fadeIn("left", "spring", 0.1, 0.65)} className="mb-5">
          <h3 className="text-xl font-bold text-white">Courses and bootcamps</h3>
          <p className="mt-2 text-sm leading-6 text-secondary">Completed courses listed on the resume.</p>
        </motion.div>
        <div className="space-y-3">
          {courses.map((item, index) => (
            <motion.article key={item.name} variants={fadeIn("left", "spring", index * 0.06, 0.5)} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-tertiary p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-semibold leading-6 text-white">{item.name}</h4>
                <p className="mt-1 text-xs text-secondary">{item.provider}</p>
              </div>
              <span className="w-fit shrink-0 rounded-full border border-emerald-200/20 bg-emerald-200/10 px-3 py-1 text-xs text-emerald-100">{item.date}</span>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  </>
);

export default SectionWrapper(Credentials, "credentials");

import { motion } from "framer-motion";

import { styles } from "../styles";
import { projects } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectVisual = ({ type }) => {
  if (type === "cloud") {
    return (
      <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0c0a20]">
        <div className="absolute h-36 w-36 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="relative grid grid-cols-3 gap-3 text-center text-[10px] font-semibold tracking-wide text-white-100">
          {["AWS", "GCP", "Azure"].map((cloud) => (
            <span key={cloud} className="rounded-lg border border-violet-300/25 bg-violet-300/10 px-3 py-2">{cloud}</span>
          ))}
          <span className="col-span-3 mx-auto rounded-full border border-[#915EFF]/50 bg-[#915EFF]/20 px-5 py-2 text-xs text-[#d9ceff]">Agent remediation</span>
        </div>
      </div>
    );
  }

  if (type === "memory") {
    return (
      <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0c0a20]">
        <div className="absolute h-36 w-36 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative flex items-center gap-2 text-[10px] font-semibold tracking-wide text-white-100">
          <div className="grid gap-2">
            {["SQL", "Graph", "Text"].map((kind) => <span key={kind} className="rounded-lg border border-cyan-200/20 bg-cyan-300/10 px-3 py-2">{kind}</span>)}
          </div>
          <span className="h-px w-7 bg-cyan-200/50" />
          <span className="rounded-full border border-cyan-200/35 bg-cyan-300/10 px-4 py-4 text-center">Replay<br />inference</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0c0a20]">
      <div className="absolute h-36 w-36 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative rounded-xl border border-emerald-200/20 bg-emerald-300/5 px-6 py-5 text-center">
        <p className="text-3xl font-bold text-white">100+</p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-emerald-100/70">engineering problems</p>
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-white-100">
          <span className="rounded bg-white/10 px-2 py-1">sandbox</span>
          <span className="text-emerald-200">→</span>
          <span className="rounded bg-white/10 px-2 py-1">&lt;2 s median feedback</span>
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index }) => (
  <motion.article
    variants={fadeIn("up", "spring", index * 0.15, 0.65)}
    className="flex h-full flex-col rounded-2xl border border-white/10 bg-tertiary p-5 shadow-card"
  >
    <ProjectVisual type={project.visual} />
    <div className="mt-5 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-2xl font-bold text-white">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-[#b8a7ff]">{project.subtitle}</p>
      </div>
      {project.status && <span className="shrink-0 rounded-full border border-[#b8a7ff]/25 bg-[#915EFF]/10 px-3 py-1 text-xs text-[#d9ceff]">{project.status}</span>}
    </div>
    <p className="mt-3 text-sm leading-6 text-secondary">{project.description}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      {project.tags.map((tag) => <span key={`${project.name}-${tag}`} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white-100">{tag}</span>)}
    </div>
    <p className="mt-auto pt-5 text-xs uppercase tracking-[0.12em] text-secondary">{project.date}</p>
  </motion.article>
);

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Selected work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
    </motion.div>

    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 max-w-3xl text-base leading-7 text-secondary">
      Agent memory and cloud operations are the current thread; earlier work focused on practical engineering tools and fast feedback loops.
    </motion.p>

    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");

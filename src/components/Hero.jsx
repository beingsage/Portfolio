import { motion } from "framer-motion";

import { styles } from "../styles";
import { contact } from "../constants";
import { ComputersCanvas } from "./canvas";

const Hero = () => (
  <section id="top" className="relative mx-auto h-screen min-h-[720px] w-full">
    <div className={`absolute inset-0 top-[120px] z-10 mx-auto flex max-w-7xl flex-row items-start gap-5 ${styles.paddingX}`}>
      <div className="mt-5 flex flex-col items-center justify-center">
        <div className="h-5 w-5 rounded-full bg-[#915EFF]" />
        <div className="violet-gradient h-40 w-1 sm:h-80" />
      </div>

      <div className="max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#b8a7ff]">
          Applied AI Engineer · {contact.location}
        </p>
        <h1 className={`${styles.heroHeadText} text-white`}>
          Sujal <span className="text-[#915EFF]">Srivastava</span>
        </h1>
        <p className={`${styles.heroSubText} mt-3 max-w-2xl text-white-100`}>
          Agentic systems, agent memory, and reliable AI platforms.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-xl bg-[#915EFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a988ff]">
            Explore projects
          </a>
          <a href={`mailto:${contact.email}`} className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Get in touch
          </a>
        </div>
      </div>
    </div>

    <ComputersCanvas />

    <motion.a
      href="#about"
      aria-label="Scroll to profile"
      className="absolute bottom-10 left-1/2 z-10 flex h-16 w-9 -translate-x-1/2 items-start justify-center rounded-3xl border-4 border-secondary p-2"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
    >
      <span className="mb-1 h-3 w-3 rounded-full bg-secondary" />
    </motion.a>
  </section>
);

export default Hero;

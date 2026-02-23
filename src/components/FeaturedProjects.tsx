import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../data/projects";

export default function FeaturedProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="w-10 h-px bg-[var(--color-accent)]" />
          <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Highlights</span>
          <span className="w-10 h-px bg-[var(--color-accent)]" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-14 text-center"
        >
          Featured work
        </motion.h2>

        <div>
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }: { project: (typeof featuredProjects)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.a
      ref={ref}
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      whileHover={{ scale: 1.01 }}
      className="group block border-b border-[var(--color-border)] py-12 md:py-16 hover:bg-[var(--color-surface)]/40 -mx-8 md:-mx-16 lg:-mx-20 px-8 md:px-16 lg:px-20 transition-colors duration-500 cursor-pointer origin-left"
    >
      <div className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
        <span className="font-mono text-base text-[var(--color-text-3)] tabular-nums shrink-0 w-14">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-5 mb-3">
            <h3 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tight group-hover:gradient-text transition-all duration-500">
              {project.title}
            </h3>
            <ArrowUpRight size={28} className="text-[var(--color-text-3)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0" />
          </div>
          <p className="text-base md:text-lg text-[var(--color-text-2)] mt-1 max-w-3xl">{project.tagline}</p>
        </div>
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-xs px-4 py-1.5 border border-[var(--color-border)] text-[var(--color-text-3)] rounded-full group-hover:border-[var(--color-accent)]/30 group-hover:text-[var(--color-text-2)] transition-all duration-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

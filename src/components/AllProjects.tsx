import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { allProjects, type Project } from "../data/projects";

const categories = ["All", ...Array.from(new Set(allProjects.map((p) => p.category)))];

export default function AllProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.03 });
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
          <span className="w-10 h-px bg-[var(--color-accent)]" />
          <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Work</span>
          <span className="w-10 h-px bg-[var(--color-accent)]" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-10 text-center">
          All projects
        </motion.h2>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm px-5 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? "bg-[var(--color-text)] text-[var(--color-bg)] border-[var(--color-text)]"
                  : "border-[var(--color-border)] text-[var(--color-text-3)] hover:border-[var(--color-text-2)] hover:text-[var(--color-text-2)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.a
      ref={ref}
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.4) }}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
      className="group gradient-border block p-10 border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] hover:shadow-[0_20px_60px_-15px_rgba(96,165,250,0.08)] transition-all duration-500 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-6">
        <span className="text-xs text-[var(--color-text-3)] tracking-[0.2em] uppercase">{project.category}</span>
        <div className="flex items-center gap-3">
          {project.status === "in-progress" && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-accent-2)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-2)] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-2)]" />
              </span>
              In Progress
            </span>
          )}
          <ArrowUpRight size={18} className="text-[var(--color-text-3)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
        </div>
      </div>

      <h3 className="font-display text-2xl md:text-3xl tracking-tight mb-2 group-hover:text-[var(--color-text)] transition-colors">{project.title}</h3>
      <p className="text-sm text-[var(--color-accent)] mb-6">{project.tagline}</p>
      <p className="text-[15px] text-[var(--color-text-2)] leading-[1.75] mb-7">{project.description}</p>

      <div className="space-y-2 mb-7">
        {project.highlights.map((h) => (
          <p key={h} className="text-sm text-[var(--color-text-2)] flex items-start gap-3">
            <span className="gradient-text mt-0.5 shrink-0">&rarr;</span>
            <span>{h}</span>
          </p>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--color-border)]">
        {project.tech.map((t) => (
          <span key={t} className="text-xs px-3.5 py-1.5 border border-[var(--color-border)] text-[var(--color-text-3)] rounded-full group-hover:border-[var(--color-border-hover)] transition-colors">{t}</span>
        ))}
      </div>
    </motion.a>
  );
}

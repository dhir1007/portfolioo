import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const jobs = [
  {
    role: "Software Developer Intern",
    company: "CVoter News Services",
    period: "Feb 2024 — Jul 2024",
    bullets: [
      "Built a scalable election analytics platform on GCP — improved data throughput by 15% through optimized resource allocation and load balancing.",
      "Set up real-time data ingestion with GCP Pub/Sub for live polling dashboards that needed sub-second updates during peak election traffic.",
    ],
  },
  {
    role: "Data Analytics Intern",
    company: "Ignite LLC",
    period: "Jan 2023 — Jun 2023",
    bullets: [
      "Wrote automated stock analytics pipelines on Azure that cut API latency by 10%.",
      "Optimized ETL workflows using Azure Data Factory with automated validation checks that made the datasets we were shipping more reliable.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
          <span className="w-10 h-px bg-[var(--color-accent)]" />
          <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Experience</span>
          <span className="w-10 h-px bg-[var(--color-accent)]" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-14 text-center">
          Where I've worked
        </motion.h2>

        <div>
          {jobs.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              className="grid md:grid-cols-[240px_1fr] gap-6 md:gap-14 py-12 border-b border-[var(--color-border)] last:border-b-0"
            >
              <div className="shrink-0">
                <p className="text-sm text-[var(--color-text-3)] tracking-wide font-mono">{job.period}</p>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-2">{job.role}</h3>
                <p className="text-base text-[var(--color-accent)] mb-6">{job.company}</p>
                <ul className="space-y-4">
                  {job.bullets.map((b, idx) => (
                    <li key={idx} className="text-base text-[var(--color-text-2)] leading-relaxed flex gap-4">
                      <span className="gradient-text shrink-0 mt-1.5">&bull;</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

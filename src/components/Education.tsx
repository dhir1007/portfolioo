import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, FileText } from "lucide-react";

const schools = [
  { degree: "M.S. Computer Science", school: "Oregon State University", location: "Corvallis, OR", period: "Sep 2024 — Mar 2026" },
  { degree: "B.E. Computer Science (Cyber Security)", school: "Shri Ramdeobaba College of Engineering", location: "Nagpur, India", period: "Sep 2020 — May 2024" },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="education" className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
          <span className="w-10 h-px bg-[var(--color-accent)]" />
          <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Education</span>
          <span className="w-10 h-px bg-[var(--color-accent)]" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-14 text-center">
          Where I studied
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {schools.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="gradient-border p-10 border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center">
                  <GraduationCap size={22} className="text-[var(--color-accent)]" />
                </div>
                <span className="text-sm font-mono text-[var(--color-text-3)]">{edu.period}</span>
              </div>
              <h3 className="text-2xl font-medium tracking-tight mb-3">{edu.degree}</h3>
              <p className="text-base text-[var(--color-accent)] mb-2">{edu.school}</p>
              <p className="text-sm text-[var(--color-text-3)]">{edu.location}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 gradient-border p-10 border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] transition-all duration-500"
        >
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-2)]/10 flex items-center justify-center shrink-0">
              <FileText size={22} className="text-[var(--color-accent-2)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--color-accent-2)] tracking-[0.15em] uppercase mb-3">Patent</p>
              <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-2">Automated Resume Analysis and Template Generation System</h3>
              <p className="text-base text-[var(--color-text-3)]">India Patent No. 202321027549 — Published May 2023</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

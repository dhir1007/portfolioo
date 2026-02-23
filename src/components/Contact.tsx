import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/dhir1007" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/dhirkatre" },
  { icon: Mail, label: "Email", href: "mailto:dhirkatre@gmail.com" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="contact" className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
            <span className="w-10 h-px bg-[var(--color-accent)]" />
            <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Contact</span>
            <span className="w-10 h-px bg-[var(--color-accent)]" />
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight mb-8">
            Got something
            <br />
            <span className="gradient-text">interesting?</span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="text-[var(--color-text-2)] text-lg md:text-xl mb-14 max-w-2xl mx-auto">
            I'm open to full-time roles, interesting projects, and conversations about hard engineering problems. Drop me a line.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="mb-16">
            <MagneticButton
              href="mailto:dhirkatre@gmail.com"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[var(--color-text)] text-[var(--color-bg)] text-base font-medium rounded-full hover:shadow-[0_0_40px_rgba(96,165,250,0.25)] transition-all duration-500"
            >
              <Mail size={18} />
              dhirkatre@gmail.com
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </MagneticButton>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="flex items-center justify-center gap-5">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-3)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/40 transition-all duration-300" title={s.label}>
                  <Icon size={18} />
                </a>
              );
            })}
            <span className="flex items-center gap-2 text-sm text-[var(--color-text-3)] ml-6">
              <MapPin size={15} /> Corvallis, OR
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

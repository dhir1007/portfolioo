import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import TextScramble from "./TextScramble";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-20 pb-24 overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          animation: "grain 8s steps(10) infinite",
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--color-accent)]/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/5 w-[500px] h-[500px] bg-[var(--color-accent-2)]/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-3 text-sm tracking-[0.25em] uppercase text-[var(--color-text-2)]">
            <span className="w-10 h-px bg-[var(--color-accent)]" />
            Software Engineer
            <span className="w-10 h-px bg-[var(--color-accent)]" />
          </span>
        </motion.div>

        {/* Name stays left-aligned */}
        <div className="mb-10 text-left">
          <h1 className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] font-medium tracking-tighter leading-[0.85]">
            <span className="block">
              <TextScramble text="Dhir" delay={600} speed={35} className="gradient-text" />
            </span>
            <span className="block">
              <TextScramble text="Katre" delay={900} speed={35} />
            </span>
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="text-[var(--color-text-2)] text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-14"
        >
          I build things that need to be fast, reliable, and well-architected.
          Grad student at Oregon State, shipping code across the full stack.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.9 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <MagneticButton
            href="#projects"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-text)] text-[var(--color-bg)] text-base font-medium rounded-full hover:shadow-[0_0_30px_rgba(96,165,250,0.3)] transition-all duration-500"
          >
            See my work
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[var(--color-border)] text-[var(--color-text-2)] text-base rounded-full hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-all duration-500"
          >
            Say hello
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-3)]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[var(--color-accent)] to-transparent"
        />
      </motion.div>
    </section>
  );
}

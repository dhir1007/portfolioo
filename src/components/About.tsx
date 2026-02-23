import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Marquee from "./Marquee";

const techItems = [
  "Rust", "Java", "Python", "Go", "TypeScript", "Solidity",
  "Spring Boot", "FastAPI", "Tokio", "Axum", "React", "Next.js",
  "Docker", "GCP", "Azure", "Kafka", "MySQL", "Postgres",
  "PyTorch", "ONNX", "FAISS", "WASM", "Solana", "Anchor",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" ref={ref}>
      <div className="border-y border-[var(--color-border)] py-6">
        <Marquee speed={25}>
          <div className="flex items-center gap-10 px-5">
            {techItems.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="text-base text-[var(--color-text-3)] hover:text-[var(--color-accent)] transition-colors duration-300 cursor-default flex items-center gap-10"
              >
                {item}
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-border-hover)]" />
              </span>
            ))}
          </div>
        </Marquee>
      </div>

      <div className="pt-24 pb-32 px-8 md:px-16 lg:px-20">
        <div className="w-full max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <span className="w-10 h-px bg-[var(--color-accent)]" />
            <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">About</span>
            <span className="w-10 h-px bg-[var(--color-accent)]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-tight leading-[1.15] max-w-4xl mx-auto">
              I care about writing software that's{" "}
              <span className="gradient-text">fast</span>, readable, and built to last — whether that's a backend API, a trading engine, or a CLI tool.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <p className="text-[var(--color-text-2)] text-base md:text-lg leading-relaxed">
              I'm Dhir — a grad student at Oregon State wrapping up my M.S. in Computer Science. I've spent the last few years working across the stack: systems-level Rust, Spring Boot microservices, Python ML pipelines, and Solana smart contracts.
            </p>
            <p className="text-[var(--color-text-2)] text-base md:text-lg leading-relaxed">
              Before grad school I interned at CVoter building election analytics on GCP, and at Ignite working on Azure data pipelines. I also hold a patent for an automated resume analysis system.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--color-border)] rounded-2xl overflow-hidden"
          >
            {[
              { value: "13+", label: "Projects shipped" },
              { value: "200+", label: "Crates.io users" },
              { value: "6", label: "Languages used" },
              { value: "1", label: "Patent granted" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[var(--color-surface)] p-10 text-center hover:bg-[var(--color-surface-2)] transition-colors duration-300">
                <p className="font-display text-4xl md:text-5xl gradient-text mb-2">{stat.value}</p>
                <p className="text-sm text-[var(--color-text-3)] tracking-wide">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

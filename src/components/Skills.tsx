import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Server, BrainCircuit, Wrench } from "lucide-react";

const groups = [
  { icon: Code2, title: "Languages", items: ["Rust", "Java", "Python", "Go", "Solidity", "TypeScript", "Node.js"] },
  { icon: Server, title: "Infrastructure", items: ["WASM / Wasmtime", "Docker", "GCP", "Azure", "CI/CD", "REST APIs", "Microservices", "Kafka", "CLI Tooling"] },
  { icon: BrainCircuit, title: "ML & Data", items: ["PyTorch", "ONNX Runtime", "State Space Models", "Reinforcement Learning", "Scikit-learn", "FAISS", "Sentence-Transformers"] },
  { icon: Wrench, title: "Frameworks & DBs", items: ["Spring Boot 3", "Tokio", "Axum", "Leptos", "FastAPI", "Next.js", "React", "MySQL", "Postgres", "Prometheus", "Grafana"] },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="pt-16 pb-32 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
          <span className="w-10 h-px bg-[var(--color-accent)]" />
          <span className="text-sm tracking-[0.25em] uppercase text-[var(--color-accent)]">Stack</span>
          <span className="w-10 h-px bg-[var(--color-accent)]" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-14 text-center">
          What I work with
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {groups.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="gradient-border p-10 border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] transition-all duration-500"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center">
                    <Icon size={20} className="text-[var(--color-accent)]" />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span key={skill} className="text-sm px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-2)] rounded-full hover:border-[var(--color-accent)]/40 hover:text-[var(--color-text)] transition-all duration-300 cursor-default">{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

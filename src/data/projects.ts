export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  category: string;
  github: string;
  featured: boolean;
  status: "complete" | "in-progress";
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "nanoarb",
    title: "nanoARB",
    tagline: "Sub-microsecond HFT engine",
    description:
      "Market-making engine for CME futures (ES, NQ) that hits <2μs tick-to-trade latency. Zero-copy MDP 3.0 binary parsing, cache-aware order book reconstruction, and Mamba SSM price prediction via ONNX at <800ns. Comes with a full event-driven backtester, Prometheus/Grafana monitoring, and a dashboard UI.",
    tech: ["Rust", "ONNX", "PyTorch", "Tokio", "Axum", "Prometheus"],
    category: "Systems",
    github: "https://github.com/dhir1007/nanoARB",
    featured: true,
    status: "complete",
    highlights: [
      "~780ns median tick-to-trade",
      "Zero-copy binary protocol parser",
      "7-crate Rust workspace",
    ],
  },
  {
    id: "cargo-rust-unused",
    title: "cargo-rust-unused",
    tagline: "Published on Crates.io — 200+ users",
    description:
      "CLI tool that finds unused dependencies, functions, and modules in Rust projects. Parses the AST with syn and resolves deps through cargo_metadata. Runs in sub-millisecond on most projects. Available as a cargo subcommand.",
    tech: ["Rust", "syn", "Clap", "cargo_metadata"],
    category: "Developer Tools",
    github: "https://github.com/dhir1007/cargo-rust-unused",
    featured: true,
    status: "complete",
    highlights: [
      "200+ active installs on Crates.io",
      "AST-level analysis via syn",
      "JSON + colored text output",
    ],
  },
  {
    id: "wasm-shield",
    title: "WASM-Shield",
    tagline: "Secure sandbox for untrusted code",
    description:
      "Async execution sandbox that runs untrusted WebAssembly with strict resource limits. Custom ResourceLimiters cap memory and CPU fuel, and structured telemetry logs execution down to the microsecond. Built on Wasmtime + Tokio.",
    tech: ["Rust", "Wasmtime", "Tokio", "WASM", "Clap"],
    category: "Systems",
    github: "https://github.com/dhir1007/xai-sandbox-prototype",
    featured: true,
    status: "complete",
    highlights: [
      "Fuel-based instruction metering",
      "Custom memory + CPU limiters",
      "Sub-microsecond telemetry",
    ],
  },
  {
    id: "binomial-pricing",
    title: "Quant Dashboard",
    tagline: "Binomial option pricing with a web UI",
    description:
      "Full-stack option pricing system using the CRR binomial model. Rust backend serves a REST API, Leptos WASM frontend renders the price tree and Greeks. CLI tool for batch pricing and convergence analysis. 4-crate workspace.",
    tech: ["Rust", "Axum", "Leptos", "WASM", "TailwindCSS"],
    category: "Quantitative Finance",
    github: "https://github.com/dhir1007/Binomial-Asset-Pricing-Rust",
    featured: false,
    status: "complete",
    highlights: [
      "Greeks via finite differences",
      "Leptos WASM tree visualization",
      "Convergence + scenario comparison",
    ],
  },
  {
    id: "authservice",
    title: "AuthService",
    tagline: "JWT auth microservice",
    description:
      "Authentication microservice for a distributed expense tracker. Java 21 + Spring Boot 3.2 with JWT tokens, BCrypt hashing, custom stateless security filters, MySQL persistence, and Kafka for event-driven comms between services.",
    tech: ["Java", "Spring Boot", "JWT", "MySQL", "Kafka"],
    category: "Backend",
    github: "https://github.com/dhir1007/AuthService",
    featured: false,
    status: "complete",
    highlights: [
      "JWT + BCrypt auth flow",
      "Kafka event integration",
      "Spring Data JPA + MySQL",
    ],
  },
  {
    id: "voting-dapp",
    title: "Voting dApp",
    tagline: "On-chain governance on Solana",
    description:
      "Decentralized voting app built with Anchor on Solana. Users create proposals with configurable options, cast weighted votes, and view results. Includes user reputation tracking and an emergency governance kill-switch. Next.js frontend with wallet adapter integration.",
    tech: ["Rust", "Anchor", "Solana", "Next.js", "Zustand"],
    category: "Web3",
    github: "https://github.com/dhir1007/voting-dApp",
    featured: false,
    status: "complete",
    highlights: [
      "Anchor smart contract",
      "Weighted voting + reputation",
      "Wallet adapter + live results",
    ],
  },
  {
    id: "movie-recommender",
    title: "Movie Recommender",
    tagline: "Hybrid ML recommendation engine",
    description:
      "Recommendation system that blends content-based filtering (sentence embeddings + FAISS) with collaborative filtering (ALS matrix factorization). Serves results through a FastAPI API with cold-start handling. Dockerized for deployment.",
    tech: ["Python", "FastAPI", "FAISS", "Sentence-Transformers", "Docker"],
    category: "Machine Learning",
    github: "https://github.com/dhir1007/movie-recommender",
    featured: false,
    status: "complete",
    highlights: [
      "Hybrid content + collaborative",
      "FAISS nearest-neighbor search",
      "Docker multi-stage build",
    ],
  },
  {
    id: "tradely",
    title: "Tradely",
    tagline: "Crypto trading with sentiment analysis",
    description:
      "Monorepo trading platform with real-time crypto sentiment powered by CryptoBERT. Next.js web app with RainbowKit wallet connection, Tauri desktop client, FastAPI backend with rolling per-symbol sentiment windows. pnpm workspaces.",
    tech: ["Next.js", "FastAPI", "CryptoBERT", "Tauri", "RainbowKit"],
    category: "Web3",
    github: "https://github.com/dhir1007/tradely",
    featured: false,
    status: "in-progress",
    highlights: [
      "CryptoBERT sentiment scoring",
      "Tauri desktop + Expo mobile",
      "Rolling sentiment windows",
    ],
  },
  {
    id: "taxely-ai",
    title: "TaxelyAI",
    tagline: "Multi-agent UK tax copilot",
    description:
      "Hackathon project: multi-agent tax copilot for UK corporate tax. Portia SDK orchestrates agents that compute CT600, R&D tax relief, and generate PDF reports. Pulls data from Companies House and Google Sheets.",
    tech: ["Next.js", "FastAPI", "Portia SDK", "Python"],
    category: "AI",
    github: "https://github.com/dhir1007/taxelyAI",
    featured: false,
    status: "in-progress",
    highlights: [
      "Multi-agent orchestration",
      "CT600 + R&D computation",
      "PDF report generation",
    ],
  },
  {
    id: "quiet",
    title: "Quiet",
    tagline: "USDC onramp for Solana",
    description:
      "React Native (Expo) app for buying USDC on Solana. Biometric-gated wallet stored in SecureStore, MoonPay buy flow in the system browser so session cookies persist. Optional Rust/Axum backend for signed URLs.",
    tech: ["React Native", "Expo", "Solana", "MoonPay", "Rust"],
    category: "Web3",
    github: "https://github.com/dhir1007/quiet",
    featured: false,
    status: "in-progress",
    highlights: [
      "Biometric-gated wallet",
      "MoonPay integration",
      "Optional Rust backend",
    ],
  },
  {
    id: "ticket-booking",
    title: "Ticket Booking",
    tagline: "Java CLI booking system",
    description:
      "Console-based train ticket booking app. Sign up, search trains by route, pick seats from a row/column map, book and cancel. Passwords hashed with jBCrypt, data persisted as JSON. Java 21 + Gradle.",
    tech: ["Java", "Gradle", "Guava", "Jackson", "jBCrypt"],
    category: "Backend",
    github: "https://github.com/dhir1007/simple-ticket-booking-backend",
    featured: false,
    status: "complete",
    highlights: [
      "jBCrypt password hashing",
      "Route-based train search",
      "Seat selection + cancellation",
    ],
  },
  {
    id: "library-project",
    title: "Library Manager",
    tagline: "Rust CLI library system",
    description:
      "Small CLI app for managing a library. Admins add books, users borrow and return them. Borrow/return logic with status tracking, JSON persistence via serde. Unit tested.",
    tech: ["Rust", "serde", "serde_json"],
    category: "CLI",
    github: "https://github.com/dhir1007/library_project",
    featured: false,
    status: "complete",
    highlights: [
      "Admin + user roles",
      "JSON persistence via serde",
      "Unit tested core logic",
    ],
  },
  {
    id: "rust-chat",
    title: "Rust Chat",
    tagline: "Real-time WebSocket chat server",
    description:
      "Async TCP server that upgrades to WebSockets for real-time messaging. Shared chat state with room support, structured message serialization. Built on Tokio + tokio-tungstenite.",
    tech: ["Rust", "Tokio", "tokio-tungstenite", "serde"],
    category: "Systems",
    github: "https://github.com/dhir1007/rust_chat_app",
    featured: false,
    status: "in-progress",
    highlights: [
      "WebSocket upgrade from TCP",
      "Room-based chat state",
      "Tokio async runtime",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const allProjects = projects;

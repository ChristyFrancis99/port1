"use client";

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING · CYBERSECURITY",
    title: "Phishing URL Detection",
    description:
      "A machine-learning project that analyses URL-based features to distinguish phishing websites from legitimate ones, using feature selection and an artificial neural network.",
    stack: ["Python", "Machine Learning", "ANN"],
    accent: "from-fuchsia-500/20 via-purple-500/5 to-transparent",
    href: "https://github.com/ChristyFrancis99/Machine-Learning",
    label: "View repository",
  },
  {
    number: "02",
    category: "AI SECURITY · AGENT SYSTEMS",
    title: "AgentShield",
    description:
      "A risk-adaptive security framework concept for autonomous AI agents, designed to assess behaviour and route actions through allow, review, or block decisions.",
    stack: ["AI Agents", "Risk Scoring", "Security"],
    accent: "from-cyan-500/15 via-blue-500/5 to-transparent",
    href: "",
    label: "",
  },
  {
    number: "03",
    category: "FINTECH · AUTONOMOUS AI",
    title: "SAFEFlow",
    description:
      "An AI-assisted financial-crime investigation concept that brings transaction, behaviour, identity, graph, and compliance signals together into an explainable investigation workflow.",
    stack: ["Multi-agent AI", "Investigation", "Explainable AI"],
    accent: "from-amber-500/15 via-orange-500/5 to-transparent",
    href: "",
    label: "",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between md:mb-14">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">
              Selected work
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">
              My Projects<span className="text-accent">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              A selection of ideas and builds exploring machine learning, AI, security, and interactive technology.
            </p>
          </div>
          <span className="hidden pb-2 font-mono text-xs tracking-widest text-muted-foreground sm:block">
            IDEAS INTO BUILDS / 02
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-h-[420px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.04]"
            >
              <div className={`relative flex h-48 items-end overflow-hidden bg-gradient-to-br ${project.accent} p-5`}>
                <div aria-hidden="true" className="absolute inset-0 opacity-50">
                  <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-125" />
                  <div className="absolute -right-2 -top-6 h-28 w-28 rounded-full border border-white/10" />
                  <div className="absolute bottom-5 left-5 right-5 h-px bg-white/10" />
                </div>
                <span className="relative font-mono text-xs tracking-[0.24em] text-foreground/65">
                  PROJECT / {project.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-[10px] leading-5 tracking-[0.15em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-foreground/75">
                      {item}
                    </span>
                  ))}
                </div>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {project.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <p className="mt-6 text-xs text-muted-foreground/70">Project concept</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

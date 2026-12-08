"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, FileText, FolderClosed, FolderOpen, Github, Layers3, X } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING · CYBERSECURITY",
    title: "Phishing URL Detection",
    filename: "phishing-url-detection",
    description:
      "A machine-learning project that analyses URL-based features to distinguish phishing websites from legitimate ones, using feature selection and an artificial neural network.",
    stack: ["Python", "Machine Learning", "ANN"],
    href: "https://github.com/ChristyFrancis99/Machine-Learning",
    kind: "Repository",
    color: "project-file--pink",
  },
  {
    number: "02",
    category: "AI SECURITY · AGENT SYSTEMS",
    title: "AgentShield",
    filename: "agentshield",
    description:
      "A risk-adaptive security framework concept for autonomous AI agents, designed to assess behaviour and route actions through allow, review, or block decisions.",
    stack: ["AI Agents", "Risk Scoring", "Security"],
    href: "",
    kind: "Project concept",
    color: "project-file--blue",
  },
  {
    number: "03",
    category: "FINTECH · AUTONOMOUS AI",
    title: "SAFEFlow",
    filename: "safeflow",
    description:
      "An AI-assisted financial-crime investigation concept that brings transaction, behaviour, identity, graph, and compliance signals together into an explainable investigation workflow.",
    stack: ["Multi-agent AI", "Investigation", "Explainable AI"],
    href: "",
    kind: "Project concept",
    color: "project-file--orange",
  },
];

export function Projects() {
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between md:mb-14">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">
              Selected work / directory
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">
              My Projects<span className="text-accent">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Open a file to explore each project. Every page has its own details.
            </p>
          </div>
          <span className="hidden pb-2 font-mono text-xs tracking-widest text-muted-foreground sm:block">
            THIS PC / PROJECTS
          </span>
        </div>

        {activeProject ? (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] shadow-2xl shadow-black/20">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
                  aria-label="Back to project files"
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Projects / {activeProject.filename}</p>
                  <h3 className="mt-1 truncate text-lg font-semibold text-foreground">{activeProject.title}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
                aria-label="Close project page"
              >
                <X size={17} />
              </button>
            </div>
            <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_260px] md:gap-12 md:p-12">
              <div>
                <div className={`mb-8 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${activeProject.color} sm:h-52`}>
                  <div className="relative flex h-24 w-20 -rotate-3 flex-col rounded-md border border-white/20 bg-[#f4f1ed] p-3 shadow-2xl transition-transform duration-500 hover:rotate-0 sm:h-28 sm:w-24">
                    <span className="mb-3 h-1.5 w-8 rounded-full bg-[#282832]/70" />
                    <span className="mb-1.5 h-1 w-full rounded-full bg-[#282832]/20" />
                    <span className="mb-1.5 h-1 w-4/5 rounded-full bg-[#282832]/20" />
                    <span className="mt-auto h-7 rounded-sm bg-[#d9d5e4]" />
                  </div>
                </div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent">{activeProject.category}</p>
                <h4 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{activeProject.title}</h4>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{activeProject.description}</p>
                {activeProject.href ? (
                  <a href={activeProject.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background transition hover:opacity-85">
                    <Github size={16} /> Open repository <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm text-muted-foreground">
                    <Layers3 size={16} /> Concept in development
                  </span>
                )}
              </div>
              <aside className="border-t border-white/10 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Page information</p>
                <dl className="mt-5 space-y-5">
                  <div><dt className="text-xs text-muted-foreground">File name</dt><dd className="mt-1 break-all font-mono text-xs text-foreground">{activeProject.filename}.page</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Project number</dt><dd className="mt-1 font-mono text-sm text-foreground">{activeProject.number}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Type</dt><dd className="mt-1 text-sm text-foreground">{activeProject.kind}</dd></div>
                </dl>
                <div className="mt-7">
                  <p className="text-xs text-muted-foreground">Technologies / focus</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.stack.map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1.5 font-mono text-[10px] text-foreground/80">{item}</span>)}
                  </div>
                </div>
              </aside>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[10px] tracking-wide text-muted-foreground sm:px-7">
              <span>PAGE {activeProject.number} OF 03</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> PROJECT VIEW</span>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] shadow-2xl shadow-black/20">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.025] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <FolderOpen size={18} className="text-accent" />
                <span className="font-medium">Projects</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-muted-foreground">Portfolio</span>
              </div>
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground">3 ITEMS</span>
            </div>
            <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(100px,0.8fr)_100px_32px] gap-4 border-b border-white/10 px-7 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:grid">
              <span>Name</span><span>Category</span><span>Type</span><span />
            </div>
            <div className="grid gap-3 p-3 sm:gap-0 sm:p-0">
              {projects.map((project) => (
                <button
                  key={project.number}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-left transition duration-200 hover:border-accent/40 hover:bg-white/[0.045] sm:grid-cols-[minmax(0,1.5fr)_minmax(100px,0.8fr)_100px_32px] sm:rounded-none sm:border-0 sm:border-b sm:border-white/[0.07] sm:bg-transparent sm:px-7 sm:py-5 sm:hover:bg-white/[0.035]"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className={`relative flex h-12 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 ${project.color} transition-transform duration-300 group-hover:-translate-y-0.5`}>
                      <FileText size={20} className="text-foreground/85" />
                      <span className="absolute -bottom-1 -right-1 rounded bg-[#17171c] px-1 font-mono text-[8px] text-muted-foreground">PAGE</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-accent">{project.title}</span>
                      <span className="mt-1 block truncate font-mono text-[10px] text-muted-foreground">{project.filename}.page</span>
                    </span>
                  </span>
                  <span className="hidden truncate text-xs text-muted-foreground sm:block">{project.category}</span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{project.kind}</span>
                  <span className="flex items-center justify-end gap-2 text-muted-foreground transition group-hover:text-accent"><ArrowUpRight size={16} /><span className="sr-only">Open {project.title}</span></span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-3 font-mono text-[10px] text-muted-foreground sm:px-7">
              <span>3 project pages</span>
              <span className="flex items-center gap-2"><ArrowDownLeft size={13} /> Select a file to open</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Code2, Layers3, X } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING · CYBERSECURITY",
    title: "Phishing URL Detection",
    filename: "phishing-url-detection",
    description: "A machine-learning project that analyses URL-based features to distinguish phishing websites from legitimate ones, using feature selection and an artificial neural network.",
    stack: ["Python", "Machine Learning", "ANN"],
    href: "https://github.com/ChristyFrancis99/Machine-Learning",
    kind: "Repository",
  },
  {
    number: "02",
    category: "AI SECURITY · AGENT SYSTEMS",
    title: "AgentShield",
    filename: "agentshield",
    description: "A risk-adaptive security framework concept for autonomous AI agents, designed to assess behaviour and route actions through allow, review, or block decisions.",
    stack: ["AI Agents", "Risk Scoring", "Security"],
    href: "",
    kind: "Project concept",
  },
  {
    number: "03",
    category: "FINTECH · AUTONOMOUS AI",
    title: "SAFEFlow",
    filename: "safeflow",
    description: "An AI-assisted financial-crime investigation concept that brings transaction, behaviour, identity, graph, and compliance signals together into an explainable investigation workflow.",
    stack: ["Multi-agent AI", "Investigation", "Explainable AI"],
    href: "",
    kind: "Project concept",
  },
];

export function Projects() {
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section id="projects" className="relative overflow-hidden border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <style>{`
        .projects-folder-scene { perspective: 1100px; }
        .projects-folder { position: relative; width: min(100%, 430px); height: 310px; margin-inline: auto; isolation: isolate; }
        .projects-folder-back { position: absolute; left: 8%; right: 8%; top: 60px; height: 205px; border-radius: 12px 12px 18px 18px; background: linear-gradient(145deg,#4f8df7,#2760c7); box-shadow: 0 24px 55px #0005; }
        .projects-folder-tab { position: absolute; top: 35px; right: 14%; width: 115px; height: 42px; border-radius: 13px 13px 0 0; background: #3978e7; color: white; display:flex; align-items:center; justify-content:center; font: 600 11px/1 ui-monospace,monospace; letter-spacing:.03em; }
        .projects-folder-front { position:absolute; z-index:5; left:5%; right:5%; bottom:12px; height:82px; border-radius:7px 7px 18px 18px; background:linear-gradient(150deg,#5d99ff,#3675e4); box-shadow: inset 0 1px #ffffff30, 0 18px 35px #0004; transform-origin:bottom; transition:height .45s cubic-bezier(.2,.8,.2,1), transform .45s; pointer-events:none; }
        .projects-folder-file { position:absolute; z-index:2; top:4px; width:31%; height:190px; padding:17px 13px 12px; text-align:left; color:#37383c; background:#fafaf8; border:1px solid #e5e5e3; border-radius:7px; box-shadow:0 9px 20px #0003; cursor:pointer; transform-origin:bottom center; transition:transform .38s cubic-bezier(.2,.8,.2,1), top .38s, box-shadow .38s; }
        .projects-folder-file:nth-of-type(1) { left:4%; transform:rotate(-4deg); }
        .projects-folder-file:nth-of-type(2) { left:34.5%; top:-12px; transform:rotate(-1deg); }
        .projects-folder-file:nth-of-type(3) { right:4%; transform:rotate(3deg); }
        .projects-folder-file:hover, .projects-folder-file:focus-visible { z-index:4; top:-35px; transform:translateY(-3px) rotate(0deg) scale(1.045); box-shadow:0 20px 32px #0005; outline:none; }
        .projects-file-title { display:block; font-size:11px; font-weight:650; line-height:1.35; letter-spacing:-.02em; }
        .projects-file-line { display:block; height:4px; margin-top:8px; border-radius:5px; background:#e2e3e3; }
        .projects-file-preview { display:block; height:52px; margin-top:12px; border-radius:5px; background:linear-gradient(135deg,#e8e9e9,#f0f0ef); }
        .projects-file-footer { display:block; height:4px; width:65%; margin-top:10px; border-radius:5px; background:#e2e3e3; }
        .projects-folder-hint { color:#85858f; font:10px/1.5 ui-monospace,monospace; letter-spacing:.16em; text-transform:uppercase; }
        @media (max-width: 480px) { .projects-folder { height:270px; } .projects-folder-back { top:58px; height:175px; } .projects-folder-file { height:166px; padding:13px 9px 10px; } .projects-folder-file:nth-of-type(2) { top:-4px; } .projects-folder-file:hover, .projects-folder-file:focus-visible { top:-20px; } .projects-file-title { font-size:9px; } .projects-file-preview { height:42px; } .projects-folder-front { height:72px; bottom:9px; } .projects-folder-tab { top:34px; } }
        @media (prefers-reduced-motion: reduce) { .projects-folder-file, .projects-folder-front { transition:none; } }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Selected work / directory</p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">My Projects<span className="text-accent">.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">A folder of things I’ve been building. Select a page to open it.</p>
          </div>
          <span className="hidden pb-2 font-mono text-xs tracking-widest text-muted-foreground sm:block">THIS PC / PROJECTS</span>
        </div>

        {activeProject ? (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] shadow-2xl shadow-black/20">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <button type="button" onClick={() => setActiveProject(null)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-muted-foreground transition hover:bg-white/10 hover:text-foreground" aria-label="Back to project folder"><ArrowLeft size={16} /></button>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Projects / {activeProject.filename}</p>
                  <h3 className="mt-1 truncate text-lg font-semibold text-foreground">{activeProject.title}</h3>
                </div>
              </div>
              <button type="button" onClick={() => setActiveProject(null)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-white/10 hover:text-foreground" aria-label="Close project page"><X size={17} /></button>
            </div>
            <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_260px] md:gap-12 md:p-12">
              <div>
                <div className="mb-8 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-sky-400/10 sm:h-52">
                  <div className="relative flex h-24 w-20 -rotate-3 flex-col rounded-md border border-black/10 bg-[#f4f1ed] p-3 shadow-2xl transition-transform duration-500 hover:rotate-0 sm:h-28 sm:w-24">
                    <span className="mb-3 h-1.5 w-8 rounded-full bg-[#282832]/70" /><span className="mb-1.5 h-1 w-full rounded-full bg-[#282832]/20" /><span className="mb-1.5 h-1 w-4/5 rounded-full bg-[#282832]/20" /><span className="mt-auto h-7 rounded-sm bg-[#d9d5e4]" />
                  </div>
                </div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent">{activeProject.category}</p>
                <h4 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{activeProject.title}</h4>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{activeProject.description}</p>
                {activeProject.href ? <a href={activeProject.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background transition hover:opacity-85"><Code2 size={16} /> Open repository <ArrowUpRight size={15} /></a> : <span className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm text-muted-foreground"><Layers3 size={16} /> Concept in development</span>}
              </div>
              <aside className="border-t border-white/10 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Page information</p>
                <dl className="mt-5 space-y-5">
                  <div><dt className="text-xs text-muted-foreground">File name</dt><dd className="mt-1 break-all font-mono text-xs text-foreground">{activeProject.filename}.page</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Project number</dt><dd className="mt-1 font-mono text-sm text-foreground">{activeProject.number}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Type</dt><dd className="mt-1 text-sm text-foreground">{activeProject.kind}</dd></div>
                </dl>
                <div className="mt-7"><p className="text-xs text-muted-foreground">Technologies / focus</p><div className="mt-3 flex flex-wrap gap-2">{activeProject.stack.map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1.5 font-mono text-[10px] text-foreground/80">{item}</span>)}</div></div>
              </aside>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[10px] tracking-wide text-muted-foreground sm:px-7"><span>PAGE {activeProject.number} OF 03</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> PROJECT VIEW</span></div>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#111116] px-4 py-8 sm:px-8 sm:py-10">
            <div className="projects-folder-scene">
              <div className="projects-folder">
                <div className="projects-folder-tab">Projects</div>
                <div className="projects-folder-back" />
                {projects.map((project) => (
                  <button key={project.number} type="button" className="projects-folder-file" onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} project page`}>
                    <span className="projects-file-title">{project.title}</span>
                    <span className="projects-file-line" style={{ width: "88%" }} />
                    <span className="projects-file-line" style={{ width: "72%", marginTop: 5 }} />
                    <span className="projects-file-preview" />
                    <span className="projects-file-footer" />
                    <span className="projects-file-footer" style={{ width: "48%", marginTop: 6 }} />
                  </button>
                ))}
                <div className="projects-folder-front" />
              </div>
            </div>
            <p className="projects-folder-hint mt-2 text-center">Hover a page · Click to explore</p>
          </div>
        )}
      </div>
    </section>
  );
}

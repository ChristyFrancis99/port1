"use client";

import { useEffect, useState } from "react";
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
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    if (activeProject) return;
    const timer = window.setInterval(() => setCarouselIndex((index) => (index + 1) % projects.length), 3200);
    return () => window.clearInterval(timer);
  }, [activeProject]);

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

        .project-carousel { position:relative; width:100vw; min-height:390px; margin-left:calc(50% - 50vw); overflow:hidden; perspective:1200px; isolation:isolate; }
        .project-carousel-track { position:relative; width:100%; height:330px; }
        .project-carousel-card { position:absolute; top:50%; left:50%; width:min(28vw, 350px); height:175px; min-width:0; padding:0; border:1px solid rgba(255,255,255,.12); border-radius:20px; overflow:hidden; text-align:left; color:#f6f5f7; background:#1a1a20; box-shadow:0 20px 55px rgba(0,0,0,.22); transform-origin:center center; transition:transform 850ms cubic-bezier(.2,.75,.2,1), opacity 850ms, filter 850ms, width 850ms, height 850ms; cursor:pointer; }
        .project-carousel-card[data-position="center"] { width:min(42vw, 540px); height:270px; transform:translate(-50%,-50%); opacity:1; z-index:5; filter:none; }
        .project-carousel-card[data-position="left"] { transform:translate(calc(-50% - 43vw),-50%); opacity:.88; z-index:3; filter:saturate(.75); }
        .project-carousel-card[data-position="right"] { transform:translate(calc(-50% + 43vw),-50%); opacity:.88; z-index:3; filter:saturate(.75); }
        .project-carousel-art { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; overflow:hidden; background:linear-gradient(135deg,#49375e,#171d3c 60%,#101015); }
        .project-carousel-card[data-art="1"] .project-carousel-art { background:linear-gradient(135deg,#633d72,#26213c 60%,#121219); }
        .project-carousel-card[data-art="2"] .project-carousel-art { background:linear-gradient(135deg,#146b70,#123747 60%,#10151c); }
        .project-carousel-art:before, .project-carousel-art:after { content:""; position:absolute; border:1px solid rgba(255,255,255,.24); border-radius:50%; width:180px; height:180px; }
        .project-carousel-art:after { width:250px; height:250px; }
        .project-carousel-symbol { position:relative; z-index:1; display:flex; width:84px; height:96px; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,.28); border-radius:14px; background:rgba(10,10,15,.25); box-shadow:0 20px 45px rgba(0,0,0,.22); font:500 38px/1 ui-monospace,monospace; color:#fff; backdrop-filter:blur(6px); }
        .project-carousel-copy { position:absolute; inset:auto 0 0; display:block; padding:28px 18px 14px; background:linear-gradient(transparent,rgba(8,8,12,.92)); }
        .project-carousel-copy p { font:9px/1.5 ui-monospace,monospace; letter-spacing:.14em; text-transform:uppercase; color:#e28ac2; }
        .project-carousel-copy h3 { margin-top:5px; font-size:17px; line-height:1.2; font-weight:650; letter-spacing:-.04em; }
        .project-carousel-copy span { display:block; margin-top:5px; color:#d0cdd5; font-size:10px; }
        .project-carousel-controls { position:relative; z-index:8; display:flex; align-items:center; justify-content:center; gap:14px; margin-top:8px; }
        .project-carousel-arrow { display:flex; width:34px; height:34px; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,.12); border-radius:50%; color:#f5f3f5; transition:background .2s,border-color .2s; }
        .project-carousel-arrow:hover { border-color:var(--accent); background:var(--accent); }
        .project-carousel-dots { display:flex; align-items:center; gap:7px; }
        .project-carousel-dot { width:5px; height:5px; border:0; padding:0; border-radius:99px; background:rgba(255,255,255,.28); transition:width .3s,background .3s; }
        .project-carousel-dot[aria-current="true"] { width:18px; background:var(--accent); }
        @media (max-width:760px) {
          .project-carousel { min-height:330px; }
          .project-carousel-track { height:270px; }
          .project-carousel-card { width:34vw; height:130px; border-radius:15px; }
          .project-carousel-card[data-position="center"] { width:68vw; height:205px; }
          .project-carousel-card[data-position="left"] { transform:translate(calc(-50% - 42vw),-50%); }
          .project-carousel-card[data-position="right"] { transform:translate(calc(-50% + 42vw),-50%); }
          .project-carousel-symbol { width:58px; height:68px; font-size:28px; }
          .project-carousel-copy { padding:20px 10px 10px; }
          .project-carousel-copy h3 { font-size:13px; }
          .project-carousel-copy span { font-size:9px; }
        }
        @media (prefers-reduced-motion:reduce) { .project-carousel-card, .project-carousel-dot { transition:none; } }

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
          <div className="w-full px-0 py-6 sm:py-8">
            <div className="project-carousel" aria-label="Auto-rotating project carousel">
              <div className="project-carousel-track">
                {projects.map((project, index) => {
                  const relative = (index - carouselIndex + projects.length) % projects.length;
                  const position = relative === 0 ? "center" : relative === 1 ? "right" : "left";
                  const symbol = index === 0 ? "AI" : index === 1 ? "A/" : "SF";
                  return (
                    <button key={project.number} type="button" className="project-carousel-card" data-position={position} data-art={index} onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} project`}>
                      <span className="project-carousel-art"><span className="project-carousel-symbol">{symbol}</span></span>
                      <span className="project-carousel-copy">
                        <p>{project.category}</p>
                        <h3>{project.title}</h3>
                        <span>{project.stack.join(" · ")}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="project-carousel-controls">
                <button type="button" className="project-carousel-arrow" onClick={() => setCarouselIndex((index) => (index + projects.length - 1) % projects.length)} aria-label="Previous project">←</button>
                <div className="project-carousel-dots" aria-label="Choose project">
                  {projects.map((project, index) => <button key={project.number} type="button" className="project-carousel-dot" aria-label={`Show ${project.title}`} aria-current={index === carouselIndex} onClick={() => setCarouselIndex(index)} />)}
                </div>
                <button type="button" className="project-carousel-arrow" onClick={() => setCarouselIndex((index) => (index + 1) % projects.length)} aria-label="Next project">→</button>
              </div>
            </div>
            
          </div>        )}
      </div>
    </section>
  );
}

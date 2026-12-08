"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Plus,
  Terminal,
} from "lucide-react";

const emptySlots = ["Add item", "Add item", "Add item"];

function SectionHeading({
  eyebrow,
  title,
  number,
  description,
}: {
  eyebrow: string;
  title: string;
  number: string;
  description?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-accent sm:text-xs">
          {eyebrow}
        </p>
        <h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">
          {title}<span className="text-accent">.</span>
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground sm:pb-2">
        PORTFOLIO / {number}
      </span>
    </div>
  );
}

function EmptySlot({ label = "Add content here" }: { label?: string }) {
  return (
    <div className="flex min-h-36 items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.015] p-5 transition-colors hover:border-accent/50 hover:bg-white/[0.03]">
      <div className="text-center">
        <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted-foreground">
          <Plus size={14} />
        </span>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}

export function Skills() {
  const groups = [
    { number: "01", title: "Languages" },
    { number: "02", title: "Frontend" },
    { number: "03", title: "Backend & Data" },
    { number: "04", title: "AI / Machine Learning" },
    { number: "05", title: "3D & Motion" },
    { number: "06", title: "Tools & Workflow" },
  ];

  return (
    <section id="skills" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Tools of the trade" title="Skills & Tech Stack" number="03" description="A growing toolkit. Add the technologies, tools, and strengths you want to highlight in each category." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <article key={group.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-accent">{group.number}</span>
                <Code2 size={16} className="text-muted-foreground" />
              </div>
              <h3 className="mt-6 text-lg font-medium tracking-tight text-foreground">{group.title}</h3>
              <div className="mt-4"><EmptySlot label="Add skills here" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="The path so far" title="My Journey" number="04" description="Education, internships, research, and experiences that have shaped the way you build." />
        <div className="relative ml-2 space-y-4 border-l border-white/10 pl-6 sm:ml-4 sm:pl-10">
          {["Education", "Experience / Internship", "Research / Community"].map((label, index) => (
            <article key={label} className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-background bg-accent sm:-left-[45px]" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">0{index + 1} / {label}</p>
                  <h3 className="mt-2 text-xl font-medium text-foreground">{label}</h3>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">Add dates</span>
              </div>
              <div className="mt-5"><EmptySlot label="Add details here" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Milestones & recognition" title="Achievements" number="05" description="Make room for hackathons, awards, certifications, publications, and other verifiable milestones." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {emptySlots.map((_, index) => (
            <article key={index} className="group min-h-64 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-accent/40 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-accent">0{index + 1}</span>
                <ArrowUpRight size={17} className="text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
              </div>
              <div className="mt-8"><EmptySlot label="Add achievement" /></div>
              <div className="mt-4 h-1 w-12 rounded-full bg-white/10 transition-all group-hover:w-20 group-hover:bg-accent" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CurrentlyBuilding() {
  return (
    <section id="currently-building" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="On the workbench" title="Currently Building" number="06" description="A small snapshot of what you are working on right now. Update the status and next milestone whenever your focus changes." />
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> In progress</span>
              <Terminal size={18} className="text-muted-foreground" />
            </div>
            <div className="py-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Project title</p>
              <div className="mt-4"><EmptySlot label="Add what you're building" /></div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-muted-foreground">
              <span>Next milestone</span><span className="font-mono">— / —</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Build notes</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight">What I’m exploring</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Use this space for experiments, learnings, blockers, or the next thing you want to try.</p>
            <div className="mt-6 space-y-3">
              <EmptySlot label="Add a progress note" />
              <EmptySlot label="Add a next step" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TerminalSection() {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState("Welcome. Type help to see available commands.");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = command.trim().toLowerCase();
    const responses: Record<string, string> = {
      help: "Available commands: about, projects, skills, journey, contact, clear",
      about: "Christy Francis — creative developer. Explore the About section above.",
      projects: "Opening the project directory…",
      skills: "The skills section is ready for your technology list.",
      journey: "The journey section is ready for education and experience details.",
      contact: "Jump to the contact section to find ways to connect.",
      clear: "",
    };
    if (normalized === "projects" || normalized === "about" || normalized === "skills" || normalized === "journey" || normalized === "contact") {
      document.getElementById(normalized === "about" ? "about" : normalized === "projects" ? "projects" : normalized === "skills" ? "skills" : normalized === "journey" ? "journey" : "contact")?.scrollIntoView({ behavior: "smooth" });
    }
    setOutput(responses[normalized] ?? `Command not found: ${normalized || "(empty)"}. Type help.`);
    setCommand("");
  };

  return (
    <section id="terminal" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="A little something interactive" title="Developer Terminal" number="07" description="A small interactive shortcut for people who like exploring a portfolio through commands." />
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#101014] shadow-2xl shadow-black/20">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" /><span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" /><span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
            <span className="ml-3 font-mono text-[10px] tracking-widest text-muted-foreground">christy@portfolio ~</span>
          </div>
          <div className="min-h-44 p-5 font-mono text-xs leading-7 sm:p-7 sm:text-sm">
            <p className="text-muted-foreground">{output}</p>
            <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-3">
              <span className="text-accent">➜</span><label htmlFor="portfolio-command" className="sr-only">Enter terminal command</label>
              <input id="portfolio-command" value={command} onChange={(event) => setCommand(event.target.value)} placeholder="type a command…" className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60" autoComplete="off" />
              <button type="submit" className="rounded-md border border-white/10 px-3 py-1.5 text-[10px] text-muted-foreground transition hover:border-accent/50 hover:text-foreground">RUN</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Have something in mind?" title="Let’s Connect" number="08" description="Leave the right details here so people can reach you about projects, collaborations, or opportunities." />
        <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Start a conversation</p>
            <h3 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">Good things start with a hello.</h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <EmptySlot label="Add your email" />
              <EmptySlot label="Add your preferred contact" />
            </div>
            <div className="mt-4"><EmptySlot label="Add a contact form or booking link" /></div>
          </div>
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Elsewhere online</p>
            <div className="mt-5 space-y-3">
              {[
                { label: "GitHub", icon: Github },
                { label: "LinkedIn", icon: Linkedin },
                { label: "Email", icon: Mail },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center justify-between rounded-xl border border-dashed border-white/15 px-4 py-4 text-sm text-muted-foreground transition-colors hover:border-accent/40">
                  <span className="flex items-center gap-3"><Icon size={16} />{label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest">Add link</span>
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-2 pt-10 text-xs text-muted-foreground"><ArrowDownRight size={15} /> Resume / CV link goes here</div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>Christy Francis © {new Date().getFullYear()}</span>
          <a href="#top" className="inline-flex items-center gap-2 transition hover:text-foreground">Back to top <ArrowUpRight size={12} /></a>
        </div>
      </div>
    </section>
  );
}

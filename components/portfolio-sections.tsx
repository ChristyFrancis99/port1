"use client";
import { useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Code2, Mail, Plus, Terminal } from "lucide-react";

function SectionHeading({ eyebrow, title, number, description }: { eyebrow: string; title: string; number: string; description?: string }) {
  return <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-accent sm:text-xs">{eyebrow}</p><h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">{title}<span className="text-accent">.</span></h2>{description && <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>}</div><span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground sm:pb-2">PORTFOLIO / {number}</span></div>;
}
function EmptySlot({ label = "Add content here" }: { label?: string }) {
  return <div className="flex min-h-36 items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.015] p-5 transition-colors hover:border-accent/50 hover:bg-white/[0.03]"><div className="text-center"><span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted-foreground"><Plus size={14}/></span><p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</p></div></div>;
}
export function Skills() {
 const groups=[{number:"01",title:"Languages"},{number:"02",title:"Frontend"},{number:"03",title:"Backend & Data"},{number:"04",title:"AI / Machine Learning"},{number:"05",title:"3D & Motion"},{number:"06",title:"Tools & Workflow"}];
 return <section id="skills" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Tools of the trade" title="Skills & Tech Stack" number="03" description="A growing toolkit. Add the technologies, tools, and strengths you want to highlight in each category."/><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{groups.map(g=><article key={g.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"><div className="flex items-center justify-between"><span className="font-mono text-xs tracking-widest text-accent">{g.number}</span><Code2 size={16} className="text-muted-foreground"/></div><h3 className="mt-6 text-lg font-medium text-foreground">{g.title}</h3><div className="mt-4"><EmptySlot label="Add skills here"/></div></article>)}</div></div></section>;
}
export function Journey() {
 return <section id="journey" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The path so far" title="My Journey" number="04" description="Education, internships, research, and experiences that have shaped the way you build."/><div className="relative ml-2 space-y-4 border-l border-white/10 pl-6 sm:ml-4 sm:pl-10">{["Education","Experience / Internship","Research / Community"].map((label,i)=><article key={label} className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7"><span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-background bg-accent sm:-left-[45px]"/><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">0{i+1} / {label}</p><h3 className="mt-2 text-xl font-medium text-foreground">{label}</h3></div><span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">Add dates</span></div><div className="mt-5"><EmptySlot label="Add details here"/></div></article>)}</div></div></section>;
}
export function Achievements() {
 const achievements = [
  { number: "01", type: "HACKATHON", title: "Hackathon finalist", detail: "Add event name, year, and result." },
  { number: "02", type: "RESEARCH", title: "Research & publication", detail: "Add paper, publication, or research milestone." },
  { number: "03", type: "CERTIFICATION", title: "Certification", detail: "Add certification title and issuing organisation." },
  { number: "04", type: "PROJECT", title: "Project recognition", detail: "Add award or recognition for a project." },
  { number: "05", type: "MILESTONE", title: "Another milestone", detail: "Add a verifiable achievement here." },
 ];
 return (
  <section id="achievements" className="relative overflow-hidden border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
   <style>{`
    .achievement-ring-scene { position:relative; height:390px; perspective:1100px; perspective-origin:50% 44%; overflow:hidden; isolation:isolate; }
    .achievement-ring-scene:before { content:""; position:absolute; z-index:0; inset:12% 8% 4%; background:radial-gradient(ellipse at center,rgba(255,255,255,.055),transparent 67%); pointer-events:none; }
    .achievement-ring { position:absolute; z-index:1; inset:0; transform-style:preserve-3d; animation:achievement-ring-turn 28s linear infinite; }
    .achievement-ring-scene:hover .achievement-ring, .achievement-ring-scene:focus-within .achievement-ring { animation-play-state:paused; }
    .achievement-ring-card { position:absolute; top:50%; left:50%; width:190px; height:250px; margin:-125px 0 0 -95px; padding:18px; display:flex; flex-direction:column; justify-content:space-between; backface-visibility:hidden; border:1px solid rgba(255,255,255,.16); border-radius:14px; background:linear-gradient(145deg,#222229,#121216 72%); box-shadow:0 22px 55px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.06); color:#f4f2f1; }
    .achievement-ring-card:nth-child(1) { transform:rotateY(0deg) translateZ(245px); }
    .achievement-ring-card:nth-child(2) { transform:rotateY(72deg) translateZ(245px); }
    .achievement-ring-card:nth-child(3) { transform:rotateY(144deg) translateZ(245px); }
    .achievement-ring-card:nth-child(4) { transform:rotateY(216deg) translateZ(245px); }
    .achievement-ring-card:nth-child(5) { transform:rotateY(288deg) translateZ(245px); }
    .achievement-ring-card .achievement-ring-mark { width:100%; height:96px; display:flex; align-items:center; justify-content:center; overflow:hidden; border-radius:8px; background:linear-gradient(135deg,rgba(255,255,255,.13),rgba(255,255,255,.025)); }
    .achievement-ring-card .achievement-ring-mark span { display:block; font:500 38px/1 ui-monospace,monospace; letter-spacing:-.1em; color:rgba(245,243,240,.9); }
    .achievement-ring-card .achievement-ring-type { font:10px/1.4 ui-monospace,monospace; letter-spacing:.15em; color:#b5b4be; }
    .achievement-ring-card .achievement-ring-title { font-size:17px; line-height:1.2; letter-spacing:-.04em; font-weight:600; }
    .achievement-ring-card .achievement-ring-detail { margin-top:8px; font-size:11px; line-height:1.6; color:#a5a4ae; }
    .achievement-ring-floor { position:absolute; z-index:0; left:15%; right:15%; bottom:18px; height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent); }
    @keyframes achievement-ring-turn { from { transform:rotateY(0deg); } to { transform:rotateY(360deg); } }
    @media (max-width:640px) {
     .achievement-ring-scene { height:330px; perspective:850px; }
     .achievement-ring-card { width:155px; height:220px; margin:-110px 0 0 -77.5px; padding:14px; }
     .achievement-ring-card:nth-child(1) { transform:rotateY(0deg) translateZ(190px); }
     .achievement-ring-card:nth-child(2) { transform:rotateY(72deg) translateZ(190px); }
     .achievement-ring-card:nth-child(3) { transform:rotateY(144deg) translateZ(190px); }
     .achievement-ring-card:nth-child(4) { transform:rotateY(216deg) translateZ(190px); }
     .achievement-ring-card:nth-child(5) { transform:rotateY(288deg) translateZ(190px); }
     .achievement-ring-card .achievement-ring-mark { height:76px; }
     .achievement-ring-card .achievement-ring-mark span { font-size:30px; }
     .achievement-ring-card .achievement-ring-title { font-size:15px; }
    }
    @media (prefers-reduced-motion:reduce) { .achievement-ring { animation:none; transform:rotateY(-12deg); } }
   `}</style>
   <div className="mx-auto max-w-7xl">
    <SectionHeading eyebrow="Milestones & recognition" title="Achievements" number="05" description="A rotating collection of milestones, recognition, and things worth celebrating."/>
    <div className="relative rounded-2xl border border-white/10 bg-[#101014] px-2 py-4 sm:px-5 sm:py-6">
     <div className="achievement-ring-scene" aria-label="Rotating 3D carousel of achievement cards">
      <div className="achievement-ring">
       {achievements.map((item) => <article key={item.number} className="achievement-ring-card">
        <div className="flex items-center justify-between"><span className="achievement-ring-type">{item.type}</span><span className="font-mono text-[10px] text-white/45">{item.number} / 05</span></div>
        <div className="achievement-ring-mark"><span>✳ {item.number}</span></div>
        <div><h3 className="achievement-ring-title">{item.title}</h3><p className="achievement-ring-detail">{item.detail}</p></div>
       </article>)}
      </div>
      <div className="achievement-ring-floor"/>
     </div>
     <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">A few milestones · Hover to pause</p>
    </div>
   </div>
  </section>
 );
}
export function CurrentlyBuilding() {
 return <section id="currently-building" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="On the workbench" title="Currently Building" number="06" description="A snapshot of what you're working on right now. Update the status and next milestone as your focus changes."/><div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"><div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9"><div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-accent"/>In progress</span><Terminal size={18} className="text-muted-foreground"/></div><div className="py-10"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Project title</p><div className="mt-4"><EmptySlot label="Add what you're building"/></div></div><div className="flex justify-between border-t border-white/10 pt-4 text-xs text-muted-foreground"><span>Next milestone</span><span className="font-mono">— / —</span></div></div><div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Build notes</p><h3 className="mt-3 text-2xl font-medium">What I’m exploring</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">Use this space for experiments, learnings, blockers, or next steps.</p><div className="mt-6 space-y-3"><EmptySlot label="Add a progress note"/><EmptySlot label="Add a next step"/></div></div></div></div></section>;
}
export function TerminalSection() {
 const [command,setCommand]=useState(""); const [output,setOutput]=useState("Welcome. Type help to see available commands.");
 const handleSubmit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();const c=command.trim().toLowerCase();const responses:Record<string,string>={help:"Available commands: about, projects, skills, journey, contact, clear",about:"Christy Francis — creative developer.",projects:"Opening the project directory…",skills:"Explore the Skills section.",journey:"Explore the Journey section.",contact:"Jump to the contact section.",clear:""};if(["projects","about","skills","journey","contact"].includes(c))document.getElementById(c)?.scrollIntoView({behavior:"smooth"});setOutput(responses[c]??`Command not found: ${c||"(empty)"}. Type help.`);setCommand("");};
 return <section id="terminal" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="A little something interactive" title="Developer Terminal" number="07" description="Explore the portfolio through simple terminal commands."/><div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#101014] shadow-2xl"><div className="flex items-center gap-2 border-b border-white/10 px-5 py-4"><span className="h-2.5 w-2.5 rounded-full bg-[#f87171]"/><span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]"/><span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"/><span className="ml-3 font-mono text-[10px] text-muted-foreground">christy@portfolio ~</span></div><div className="min-h-44 p-5 font-mono text-xs leading-7 sm:p-7 sm:text-sm"><p className="text-muted-foreground">{output}</p><form onSubmit={handleSubmit} className="mt-5 flex items-center gap-3"><span className="text-accent">➜</span><label htmlFor="portfolio-command" className="sr-only">Enter terminal command</label><input id="portfolio-command" value={command} onChange={e=>setCommand(e.target.value)} placeholder="type a command…" className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60" autoComplete="off"/><button type="submit" className="rounded-md border border-white/10 px-3 py-1.5 text-[10px] text-muted-foreground hover:border-accent/50 hover:text-foreground">RUN</button></form></div></div></div></section>;
}
export function Contact() {
 return <section id="contact" className="border-t border-white/10 bg-[#17171c] px-5 py-20 sm:px-8 md:px-12 md:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Have something in mind?" title="Let’s Connect" number="08" description="Leave space for contact details, collaborations, and opportunities."/><div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]"><div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Start a conversation</p><h3 className="mt-4 max-w-xl text-3xl font-medium sm:text-4xl">Good things start with a hello.</h3><div className="mt-8 grid gap-3 sm:grid-cols-2"><EmptySlot label="Add your email"/><EmptySlot label="Add preferred contact"/></div><div className="mt-4"><EmptySlot label="Add contact form or booking link"/></div></div><div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Elsewhere online</p><div className="mt-5 space-y-3">{[{label:"GitHub",icon:Code2},{label:"LinkedIn",icon:ArrowUpRight},{label:"Email",icon:Mail}].map(({label,icon:Icon})=><div key={label} className="flex items-center justify-between rounded-xl border border-dashed border-white/15 px-4 py-4 text-sm text-muted-foreground hover:border-accent/40"><span className="flex items-center gap-3"><Icon size={16}/>{label}</span><span className="font-mono text-[10px] uppercase tracking-widest">Add link</span></div>)}</div><div className="mt-auto flex items-center gap-2 pt-10 text-xs text-muted-foreground"><ArrowDownRight size={15}/>Resume / CV link goes here</div></div></div></div></section>;
}


const faqItems = [
  {
    question: "What kind of projects do you work on?",
    answer: "I like building interactive web experiences, AI and machine-learning projects, and creative experiments that combine code, motion, and 3D."
  },
  {
    question: "Which technologies do you use?",
    answer: "I work across web development and AI/ML, choosing tools based on the problem. My portfolio experiments include React, Next.js, TypeScript, canvas-based particles, and animation libraries."
  },
  {
    question: "Are you open to collaborations?",
    answer: "Absolutely. I’m interested in collaborating on thoughtful ideas, learning with other builders, and working on projects where design and technology meet."
  },
  {
    question: "Where can I see your projects and source code?",
    answer: "Explore the My Projects section on this portfolio. You can also visit my GitHub profile to browse repositories and follow what I’m building."
  },
  {
    question: "How can I contact you?",
    answer: "Head to the Contact section and reach out through the contact details or professional links listed there."
  },
  {
    question: "What challenges have you faced while building a project, and how did you overcome them?",
    answer: "A recurring challenge is making ambitious animations behave smoothly across screen sizes. I break the issue into smaller parts, inspect the rendering and layout, test different devices, and refine performance without losing the original design."
  },
  {
    question: "What technologies are you currently learning?",
    answer: "I’m exploring richer 3D interactions, physics-driven motion, and ways to combine AI with polished, responsive user experiences. I keep experimenting and let each project guide what I learn next."
  },
  {
    question: "Where do you see yourself in the next 3–5 years?",
    answer: "I hope to become a strong creative technologist who can take an idea from concept to a useful, well-crafted product—especially at the intersection of AI, immersive interfaces, and thoughtful design."
  },
];

export function FAQ() {
  const [flippedItems, setFlippedItems] = useState<number[]>([]);
  const toggleCard = (index: number) => {
    setFlippedItems((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    );
  };

  return (
    <section id="faq" className="border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <style>{`
        .faq-cluster {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-auto-rows: 108px;
          grid-auto-flow: dense;
          gap: 14px;
          align-items: stretch;
        }
        .faq-card { display: block; width: 100%; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 14px; background: transparent; color: inherit; text-align: left; perspective: 1200px; outline: none; cursor: pointer; }
        .faq-card-inner {
          display: block;
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          transform-style: preserve-3d;
          transition: transform 650ms cubic-bezier(.2,.75,.2,1);
        }
        .faq-card:hover .faq-card-inner,
        .faq-card:focus-visible .faq-card-inner,
        .faq-card.is-flipped .faq-card-inner { transform: rotateY(180deg); }
        .faq-card-face {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: clamp(15px, 2vw, 25px);
          border: 1px solid rgba(255,255,255,.14);
          border-radius: 14px;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
        .faq-card-front {
          background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.018));
          color: var(--foreground);
        }
        .faq-card-front:after {
          content: "";
          position: absolute;
          width: 120px;
          height: 120px;
          right: -52px;
          bottom: -58px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          box-shadow: 0 0 0 15px rgba(255,255,255,.018), 0 0 0 30px rgba(255,255,255,.012);
          pointer-events: none;
        }
        .faq-card-back {
          transform: rotateY(180deg);
          background: var(--accent);
          border-color: rgba(255,255,255,.2);
          color: white;
        }
        /* Varied tile sizes; dense packing fills available holes while keeping a tight grid. */
        .faq-card:nth-child(1) { grid-column: span 2; grid-row: span 2; }
        .faq-card:nth-child(2) { grid-column: span 1; grid-row: span 1; }
        .faq-card:nth-child(3) { grid-column: span 1; grid-row: span 2; }
        .faq-card:nth-child(4) { grid-column: span 2; grid-row: span 1; }
        .faq-card:nth-child(5) { grid-column: span 1; grid-row: span 2; }
        .faq-card:nth-child(6) { grid-column: span 2; grid-row: span 2; }
        .faq-card:nth-child(7) { grid-column: span 1; grid-row: span 1; }
        .faq-card:nth-child(8) { grid-column: span 1; grid-row: span 1; }
        @media (max-width: 900px) {
          .faq-cluster { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 112px; gap: 12px; }
          .faq-card:nth-child(1), .faq-card:nth-child(6) { grid-column: span 2; grid-row: span 2; }
          .faq-card:nth-child(2), .faq-card:nth-child(4), .faq-card:nth-child(7), .faq-card:nth-child(8) { grid-column: span 1; grid-row: span 1; }
          .faq-card:nth-child(3), .faq-card:nth-child(5) { grid-column: span 1; grid-row: span 2; }
        }
        @media (max-width: 560px) {
          .faq-cluster { grid-template-columns: minmax(0, 1fr); grid-auto-rows: 160px; gap: 10px; }
          .faq-card:nth-child(n) { grid-column: span 1; grid-row: span 1; }
          .faq-card:nth-child(1), .faq-card:nth-child(6) { grid-row: span 2; }
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-card-inner { transition-duration: 1ms; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Questions, answered" title="FAQ" number="09" description="Pick a card, flip it over, and get to know how I think, build, and collaborate." />
        <div className="faq-cluster" aria-label="Frequently asked questions. Select a card to reveal its answer.">
          {faqItems.map((item, index) => {
            const isFlipped = flippedItems.includes(index);
            return (
              <button
                key={item.question}
                type="button"
                aria-pressed={isFlipped}
                aria-label={`${isFlipped ? "Hide answer for" : "Show answer for"}: ${item.question}`}
                onClick={() => toggleCard(index)}
                className={`faq-card text-left ${isFlipped ? "is-flipped" : ""}`}
              >
                <span className="faq-card-inner">
                  <span className="faq-card-face faq-card-front">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent sm:text-[10px]">FAQ / {String(index + 1).padStart(2, "0")}</span>
                      <span className="font-mono text-[9px] text-muted-foreground">↗</span>
                    </span>
                    <span className="relative z-[1] mt-5 text-base font-semibold leading-snug tracking-[-0.035em] sm:text-lg md:text-xl">{item.question}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Tap to reveal ↻</span>
                  </span>
                  <span className="faq-card-face faq-card-back">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">Answer / {String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-3 text-xs leading-relaxed sm:text-sm sm:leading-6">{item.answer}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/70">Tap to flip back ↻</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#111114] px-5 pb-4 pt-8 sm:px-8 sm:pt-10 md:px-12 md:pt-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 flex items-center justify-between gap-4 sm:mb-10">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70 sm:text-[10px]">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" /> End of page · Start of something
          </span>
          <a href="#top" aria-label="Back to top" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white">↑</a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_0.8fr_1.2fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent sm:text-[10px]">Thanks for stopping by</p>
            <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-3xl">Have an idea?<br />Let’s make it <span className="text-accent">real.</span></h2>
            <a href="#contact" className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/20 px-4 py-2.5 text-xs text-white transition-all duration-300 hover:border-accent hover:bg-accent">
              Start a conversation <ArrowUpRight size={14} />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col items-start gap-2.5 text-sm text-white/65">
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 sm:text-[10px]">Explore</p>
            <a href="#top" className="transition-colors hover:text-accent">Home</a>
            <a href="#about" className="transition-colors hover:text-accent">About me</a>
            <a href="#projects" className="transition-colors hover:text-accent">Projects</a>
            <a href="#skills" className="transition-colors hover:text-accent">Skills & tech</a>
          </nav>

          <nav aria-label="Connect links" className="flex flex-col items-start gap-2.5 text-sm text-white/65">
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 sm:text-[10px]">Discover</p>
            <a href="#achievements" className="transition-colors hover:text-accent">Achievements</a>
            <a href="#faq" className="transition-colors hover:text-accent">FAQ</a>
            <a href="#contact" className="transition-colors hover:text-accent">Contact</a>
            <a href="https://github.com/ChristyFrancis99" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">GitHub ↗</a>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 sm:text-[10px]">Currently curious about</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">Creative development, artificial intelligence, machine learning, and immersive 3D experiences.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["AI / ML", "Web", "3D + Motion"].map((tag) => <span key={tag} className="rounded-full border border-white/12 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/60">{tag}</span>)}
            </div>
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden border-b border-t border-white/15 pt-5 sm:mt-16 sm:pt-7 md:mt-20">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-accent/[0.10] to-transparent" />
          <p aria-label="Christy" className="relative whitespace-nowrap text-center font-serif text-[22vw] font-normal leading-[0.76] tracking-[-0.085em] text-white sm:text-[19vw] md:text-[17vw]">
            CHRISTY<span className="text-accent">.</span>
          </p>
          <div className="relative mx-auto my-4 w-fit rounded-full border border-accent/50 bg-[#111114] px-4 py-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/75 sm:my-5 sm:text-[9px]">
            Built with curiosity · Powered by ideas
          </div>
        </div>

        <div className="flex flex-col gap-2 py-4 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <span>© {new Date().getFullYear()} Christy Francis</span>
          <span>Designed to explore. Built to create.</span>
          <a href="#top" className="w-fit transition-colors hover:text-accent">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

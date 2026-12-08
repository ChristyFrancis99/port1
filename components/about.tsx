"use client";

import Image from "next/image";

const highlights = [
  {
    number: "01",
    title: "Creative Development",
    detail: "Turning ideas into polished, interactive web experiences.",
  },
  {
    number: "02",
    title: "3D & Interaction",
    detail: "Exploring motion, physics, and immersive interfaces for the web.",
  },
  {
    number: "03",
    title: "Design-minded",
    detail: "Balancing visual detail, usability, and performance.",
  },
];

const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "GSAP",
  "Tailwind CSS",
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-background px-5 py-20 sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">
              A little introduction
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl md:text-7xl">
              About Me<span className="text-accent">.</span>
            </h2>
          </div>
          <span className="hidden pb-2 font-mono text-xs tracking-widest text-muted-foreground sm:block">
            GET TO KNOW ME / 01
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#d9d3c9] sm:min-h-[560px] lg:min-h-[720px]">
            <Image
              src="/images/christy-avatar.webp"
              alt="Christy Francis's 3D avatar"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain object-center"
            />
          </div>

          <div className="grid gap-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8 md:p-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                Who I am
              </p>
              <h3 className="max-w-3xl text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl">
                I like building digital experiences that feel as good as they
                look.
              </h3>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                I’m Christy, a creative developer interested in the space where
                design and technology meet. I enjoy experimenting with
                interactive interfaces, 3D on the web, motion, and the small
                details that make a website feel memorable.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors duration-300 hover:border-accent/50 hover:bg-white/[0.045] sm:p-5"
                >
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {item.number}
                  </span>
                  <h4 className="mt-5 text-base font-semibold leading-snug text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                    Tools I work with
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    A growing toolkit for building on the web.
                  </p>
                </div>
                <div className="flex max-w-xl flex-wrap gap-2 sm:justify-end">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 px-3 py-2 font-mono text-xs text-foreground/85 transition-colors hover:border-accent/60 hover:text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Layers, Mail, MapPin, Phone, Rocket, Server } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FadeUp } from "@/components/FadeUp";

const pillarIcons = [Layers, Server, Rocket];

export default function HomePage() {
  const { profile, pillars, experiences, projects, skills } = portfolioData;

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-8">
      {/* Hero */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <FadeUp>
          <p className="mb-3 flex items-center gap-2 text-xs leading-none font-medium text-zinc-400">
            <span className="h-1.5 w-1.5 shrink-0 -translate-y-[0.5px] rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.75)]" />
            <span className="leading-none">{profile.availability}</span>
          </p>
        </FadeUp>

        <FadeUp>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-4xl sm:leading-[1.18]">
            Hi, I&apos;m {profile.name}. I build{" "}
            <span className="bg-linear-to-r from-violet-300 via-fuchsia-300 to-teal-200 bg-clip-text text-transparent">
              clean, reliable
            </span>{" "}
            web apps from front to back.
          </h1>
        </FadeUp>

        <FadeUp>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            {profile.bio}
          </p>
        </FadeUp>

        <FadeUp>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] leading-none text-zinc-400">
            <span className="inline-flex items-center gap-1.5 leading-none">
              <MapPin className="h-3.5 w-3.5 -translate-y-[0.5px] text-teal-300/85" />
              {profile.location}
            </span>
            <span className="text-zinc-700">·</span>
            <span>{profile.role}</span>
          </div>
        </FadeUp>

        <FadeUp>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <Link
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-linear-to-r from-violet-500 via-fuchsia-500 to-purple-500 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_rgba(217,70,239,0.28)] transition-all hover:brightness-110 hover:shadow-[0_0_28px_rgba(217,70,239,0.4)]"
            >
              Selected Work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <CopyEmailButton email={profile.email} />
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs text-zinc-400 transition-colors hover:text-fuchsia-300"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </FadeUp>
      </section>

      {/* About / Engineering Pillars */}
      <section id="about" className="scroll-mt-16 py-10">
        <FadeUp>
          <div className="h-px w-full bg-linear-to-r from-violet-500/40 via-fuchsia-500/20 to-transparent" />
          <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
            01 / Engineering Focus
          </p>
        </FadeUp>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <FadeUp key={pillar.label} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all duration-200 hover:border-fuchsia-400/35 hover:bg-violet-950/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-violet-300/80">
                      {pillar.label}
                    </span>
                    <Icon className="h-3.5 w-3.5 text-teal-300/85" />
                  </div>
                  <h2 className="mt-3 text-[13px] font-medium text-zinc-100">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-16 py-10">
        <FadeUp>
          <div className="h-px w-full bg-linear-to-r from-fuchsia-500/35 via-violet-500/20 to-transparent" />
          <div className="mt-8 flex items-baseline justify-between">
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              02 / Experience
            </p>
            <span className="font-mono text-[11px] text-zinc-500">
              {experiences.length} roles
            </span>
          </div>
        </FadeUp>

        <div className="relative mt-7 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[3px] before:hidden before:w-px before:bg-linear-to-b before:from-teal-400/55 before:via-violet-500/25 before:to-transparent sm:before:block">
          {experiences.map((exp) => (
            <FadeUp key={`${exp.company}-${exp.period}`}>
              <article className="relative grid grid-cols-1 gap-2 sm:grid-cols-[170px_1fr] sm:gap-8 sm:pl-6">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 hidden h-[7px] w-[7px] rounded-full sm:block ${
                    exp.period.includes("Present")
                      ? "bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.9)]"
                      : "bg-zinc-600"
                  }`}
                />

                <div className="font-mono text-[11px] text-zinc-400 sm:pt-0.5">
                  <p>{exp.period}</p>
                  <p className="mt-0.5 text-[10px] text-zinc-500">{exp.location}</p>
                </div>

                <div>
                  <h2 className="text-sm font-medium text-zinc-100">
                    {exp.role}{" "}
                    <span className="text-violet-300/90">· {exp.company}</span>
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {exp.summary}
                  </p>

                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-fuchsia-400/75" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="scroll-mt-16 py-10">
        <FadeUp>
          <div className="h-px w-full bg-linear-to-r from-violet-500/40 via-fuchsia-500/20 to-transparent" />
          <div className="mt-8 flex items-baseline justify-between">
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              03 / Selected Projects
            </p>
            <span className="font-mono text-[11px] text-zinc-500">
              Case studies
            </span>
          </div>
        </FadeUp>

        <div className="mt-6 space-y-3.5">
          {projects.map((project) => (
            <FadeUp key={project.slug}>
              <article className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-linear-to-br from-white/[0.03] via-violet-950/15 to-fuchsia-950/15 p-5 transition-all duration-200 hover:border-fuchsia-400/40 hover:shadow-[0_0_28px_rgba(217,70,239,0.1)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-teal-300/55 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                  <span>
                    {project.year} · {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-teal-300/90">
                    <span className="h-1 w-1 rounded-full bg-teal-400" />
                    {project.impact}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[15px] font-medium tracking-tight text-zinc-100 transition-colors group-hover:text-fuchsia-200">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="focus:outline-none"
                      >
                        <span className="absolute inset-0" aria-hidden="true" />
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fuchsia-300" />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#09080f]/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-[11px] text-zinc-400 transition-colors group-hover:text-fuchsia-300">
                    Case study →
                  </span>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="scroll-mt-16 py-10">
        <FadeUp>
          <div className="h-px w-full bg-linear-to-r from-fuchsia-500/35 via-violet-500/20 to-transparent" />
          <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
            04 / Technical Stack
          </p>
        </FadeUp>

        <div className="mt-6 divide-y divide-white/[0.06]">
          {skills.map((group) => (
            <FadeUp key={group.category} className="py-4 first:pt-0 last:pb-0">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[170px_1fr] sm:items-center sm:gap-8">
                <h2 className="font-mono text-[11px] text-zinc-400">{group.category}</h2>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300 transition-colors hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10 hover:text-fuchsia-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Contact & Footer */}
      <section id="contact" className="scroll-mt-16 pt-8">
        <FadeUp>
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-linear-to-br from-violet-950/45 via-[#120e20] to-fuchsia-950/35 p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-teal-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-violet-500/20 blur-3xl"
            />

            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
                05 / Contact
              </p>

              <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                Let&apos;s chat or{" "}
                <span className="bg-linear-to-r from-violet-300 via-fuchsia-300 to-teal-200 bg-clip-text text-transparent">
                  build something together
                </span>
                .
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                Looking for someone to build a web app, work on a Laravel / CodeIgniter 4
                project, or just talk tech? Drop me an email — I usually reply within a day.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-linear-to-r from-violet-500 via-fuchsia-500 to-purple-500 px-4 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(217,70,239,0.28)] transition-all hover:brightness-110"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Email
                </a>
                <CopyEmailButton email={profile.email} />
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-teal-300/40 hover:bg-teal-400/10 hover:text-teal-200"
                >
                  <Phone className="h-3.5 w-3.5 text-teal-300/85" />
                  {profile.phone}
                </a>
              </div>
            </div>
          </div>
        </FadeUp>

        <FadeUp>
          <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
            <p>© 2026 Duma Augusto Ardheta</p>
            <div className="flex flex-wrap items-center gap-4">
              <CopyEmailButton email={profile.email} variant="subtle" />
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="transition-colors hover:text-teal-300"
              >
                {profile.phone}
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-fuchsia-300"
              >
                LinkedIn
              </a>
            </div>
          </footer>
        </FadeUp>
      </section>
    </main>
  );
}

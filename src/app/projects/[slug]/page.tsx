import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeUp } from "@/components/FadeUp";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${portfolioData.profile.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <FadeUp>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-fuchsia-300"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Projects
        </Link>

        <header className="mt-6 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-400">
            <span>{project.year}</span>
            <span className="text-zinc-700">·</span>
            <span>{project.category}</span>
            <span className="text-zinc-700">·</span>
            <span className="text-teal-300/90">{project.impact}</span>
          </div>

          <h1 className="mt-3.5 bg-linear-to-r from-zinc-50 via-fuchsia-100 to-teal-200 bg-clip-text text-xl font-semibold tracking-tight text-transparent sm:text-3xl">
            {project.title}
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {project.liveLinks?.map((link, index) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={
                  index === 0
                    ? "inline-flex items-center gap-1.5 rounded-lg bg-linear-to-r from-violet-500 via-fuchsia-500 to-purple-500 px-4 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(217,70,239,0.28)] transition-all hover:brightness-110"
                    : "inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-teal-300/40 hover:bg-teal-400/10 hover:text-teal-200"
                }
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            {!project.liveLinks && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-linear-to-r from-violet-500 via-fuchsia-500 to-purple-500 px-4 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(217,70,239,0.28)] transition-all hover:brightness-110"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-fuchsia-400/40 hover:text-white"
              >
                Source Code
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.teamUrl && project.teamName && (
              <a
                href={project.teamUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-fuchsia-400/40 hover:text-fuchsia-200"
              >
                Team: {project.teamName}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>
      </FadeUp>

      <div className="mt-8 space-y-8">
        <FadeUp delay={60}>
          <section>
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              Role &amp; Stack
            </p>
            <p className="mt-1.5 text-xs text-zinc-200">{project.role}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={100}>
          <section className="border-t border-white/[0.06] pt-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              01 / The Problem
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
              {project.problem}
            </p>
          </section>
        </FadeUp>

        <FadeUp delay={140}>
          <section className="border-t border-white/[0.06] pt-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              02 / System Architecture
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
              {project.architecture.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/80" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </FadeUp>

        <FadeUp delay={180}>
          <section className="border-t border-white/[0.06] pt-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-fuchsia-300/90">
              03 / Measurable Outcomes
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        </FadeUp>
      </div>
    </main>
  );
}

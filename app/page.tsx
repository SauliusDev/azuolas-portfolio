import Link from "next/link";
import { Nav } from "@/components/nav";
import { ProjectCard } from "@/components/project-card";
import { projects, featuredProjects } from "@/data/projects";

const services = [
  "SaaS products, browser extensions, and payment flows",
  "Private automation dashboards and backend systems",
  "AI agent, RAG, memory, and workflow infrastructure",
  "Mobile apps, data tooling, and market research dashboards",
];

export default function Home() {
  const featured = featuredProjects
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean) as typeof projects;
  const rest = projects.filter((project) => !featuredProjects.includes(project.slug));

  return (
    <main className="noise min-h-screen bg-black">
      <Nav />
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-24 pt-28 sm:px-8">
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Freelance software portfolio</p>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
            I build useful software systems, not pretty screenshots only.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
            Client focused portfolio covering SaaS products, browser extensions, AI agent infrastructure, automation dashboards, mobile apps, and data systems.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-cyan-200">
              View projects
            </Link>
            <Link href="/contact" className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-white/40">
              Contact me
            </Link>
          </div>
        </div>
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div key={service} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-zinc-300">
              {service}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Selected work</p>
            <h2 className="mt-3 font-display text-3xl text-white sm:text-5xl">Projects clients can judge quickly</h2>
          </div>
          <Link href="/projects" className="text-sm text-cyan-300 hover:text-cyan-200">
            Browse all projects →
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} featured={index === 0} />
          ))}
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
          <h2 className="font-display text-3xl text-white">Good fit for freelance work like this</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <div key={service} className="rounded-2xl bg-black/30 p-5 text-zinc-300">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

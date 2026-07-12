import { Nav } from "@/components/nav";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="noise min-h-screen bg-black pb-24">
      <Nav />
      <section className="mx-auto max-w-7xl px-5 pt-32 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Case studies</p>
          <h1 className="mt-4 font-display text-5xl text-white sm:text-7xl">Project portfolio</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            A compact client facing view of the work: what was built, what stack was used, and what proof exists.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} featured={index === 0} />
          ))}
        </div>
      </section>
    </main>
  );
}

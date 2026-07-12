import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] shadow-glow transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <Image
          src={project.images[0]}
          alt={`${project.shortTitle} screenshot`}
          fill
          sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover opacity-85 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 text-xs text-zinc-400">
          <span>{project.category}</span>
          <span>•</span>
          <span>{project.year}</span>
        </div>
        <h2 className="mt-3 font-display text-2xl text-white">{project.shortTitle}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.impact.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

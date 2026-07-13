import type { Project } from "@/.../../.contentlayer/generated";
import Link from "next/link";
import { assetsFor } from "./project-assets";

type Props = {
  project: Project;
};

export const Article: React.FC<Props> = ({ project }) => {
  const assets = assetsFor(project.slug);
  const image = assets.images[0];

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <article className="flex h-full flex-col overflow-hidden">
        {image ? (
          <div className="relative aspect-[16/10] overflow-hidden border-b border-sky-900/30 bg-slate-950/80 p-2">
            <img src={image} alt={`${project.title} preview`} className="h-full w-full object-contain opacity-100 transition duration-700 group-hover:scale-[1.02]" />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col p-4 md:p-7">
          <span className="text-xs text-sky-200/55">
            {project.date ? new Date(project.date).getFullYear() : "Project"}
          </span>
          <h2 className="z-20 mt-2 font-display text-xl font-medium text-sky-50 duration-500 group-hover:text-white lg:text-2xl">
            {project.title}
          </h2>
          <p className="z-20 mt-4 text-sm leading-6 text-slate-300/75 duration-500 group-hover:text-slate-200">
            {project.description}
          </p>
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {assets.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full border border-sky-300/15 bg-sky-300/5 px-2.5 py-1 text-[11px] text-sky-100/70">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
};

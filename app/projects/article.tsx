import type { Project } from "@/.../../.contentlayer/generated";
import Link from "next/link";
import { assetsFor } from "./project-assets";

type Props = {
  project: Project;
};

const SHOW_PROJECT_THUMBNAILS = false;

export const Article: React.FC<Props> = ({ project }) => {
  const assets = assetsFor(project.slug);
  const image = assets.images[0];

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl">
        {SHOW_PROJECT_THUMBNAILS && image ? (
          <div className="relative isolate aspect-[16/10] overflow-hidden">
            <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-45 blur-2xl saturate-150" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/10 via-slate-950/20 to-slate-950/85" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061426] via-[#061426]/75 to-transparent" />
            <img src={image} alt={`${project.title} preview`} className="relative mx-auto h-full w-full object-contain px-5 py-4 drop-shadow-[0_26px_70px_rgba(14,165,233,0.18)] transition duration-700 group-hover:scale-[1.015]" />
          </div>
        ) : null}
        <div className="relative flex flex-1 flex-col bg-gradient-to-b from-[#061426]/80 via-[#061426]/55 to-[#061426]/30 p-5 md:p-8">
          <span className="text-xs text-sky-200/55">
            {project.date ? new Date(project.date).getFullYear() : "Project"}
          </span>
          <h2 className="z-20 mt-3 font-display text-2xl font-medium text-sky-50 duration-500 group-hover:text-white lg:text-3xl">
            {project.title}
          </h2>
          <p className="z-20 mt-5 text-sm leading-6 text-slate-300/75 duration-500 group-hover:text-slate-200">
            {project.description}
          </p>
          <div className="mt-auto flex flex-wrap gap-2 pt-8">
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

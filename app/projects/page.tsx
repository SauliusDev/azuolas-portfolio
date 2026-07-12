import Link from "next/link";
import React from "react";
import { allProjects } from "../../.contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { Article } from "./article";
import { assetsFor } from "./project-assets";

export default async function ProjectsPage() {
  const featured = allProjects.find((project) => project.slug === "buff-scout-saas")!;
  const top2 = allProjects.find((project) => project.slug === "etsy-ecommerce-automation")!;
  const top3 = allProjects.find((project) => project.slug === "mobile-apps")!;
  const sorted = allProjects
    .filter((p) => p.published)
    .filter(
      (project) =>
        project.slug !== featured.slug &&
        project.slug !== top2.slug &&
        project.slug !== top3.slug,
    )
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
    );
  const featuredAssets = assetsFor(featured.slug);

  return (
    <div className="wave-bg relative min-h-screen pb-16">
      <Navigation />
      <div className="mx-auto max-w-7xl space-y-8 px-6 pt-24 lg:px-8 md:space-y-16 md:pt-28 lg:pt-36">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <p className="text-xs uppercase tracking-[0.34em] text-sky-300/60">Selected client work</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-sky-50 sm:text-5xl">
            Projects
          </h2>
          <p className="mt-4 leading-7 text-slate-300/75">
            Minimal case studies across SaaS, automation, AI agents, mobile, and data systems, with real screenshots wherever the project has safe public visuals.
          </p>
        </div>
        <div className="h-px w-full wave-line" />

        <div className="mx-auto grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <Link href={`/projects/${featured.slug}`}>
              <article className="relative h-full overflow-hidden">
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                  <img src={featuredAssets.images[0]} alt={`${featured.title} preview`} className="h-full w-full object-cover opacity-100 transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5 md:p-8">
                  <div className="text-xs text-sky-200/55">Featured build</div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-sky-50 group-hover:text-white sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 leading-8 text-slate-300/75 group-hover:text-slate-200">
                    {featured.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredAssets.metrics.map((metric) => (
                      <span key={metric} className="rounded-full border border-sky-300/15 bg-sky-300/5 px-3 py-1 text-xs text-sky-100/75">
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          </Card>

          <div className="mx-auto flex w-full flex-col gap-8 border-t border-sky-900/20 lg:mx-0 lg:border-t-0">
            {[top2, top3].map((project) => (
              <Card key={project.slug}>
                <Article project={project} />
              </Card>
            ))}
          </div>
        </div>
        <div className="hidden h-px w-full wave-line md:block" />

        <div className="mx-auto grid grid-cols-1 gap-4 lg:mx-0 md:grid-cols-3">
          {[0, 1, 2].map((column) => (
            <div key={column} className="grid grid-cols-1 gap-4">
              {sorted
                .filter((_, i) => i % 3 === column)
                .map((project) => (
                  <Card key={project.slug}>
                    <Article project={project} />
                  </Card>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

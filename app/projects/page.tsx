import React from "react";
import { allProjects } from "../../.contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { Article } from "./article";

export default async function ProjectsPage() {
  const sorted = allProjects
    .filter((p) => p.published)
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
    );

  return (
    <div className="wave-bg relative min-h-screen overflow-hidden pb-16">
      <div className="subtle-wave-field pointer-events-none absolute inset-x-0 top-0 h-[34rem] opacity-70" aria-hidden="true" />
      <Navigation />
      <div className="relative mx-auto max-w-7xl space-y-8 px-6 pt-24 lg:px-8 md:space-y-16 md:pt-28 lg:pt-36">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <p className="text-xs uppercase tracking-[0.34em] text-sky-300/60">Selected client work</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-sky-50 sm:text-5xl">
            Projects
          </h2>
          <p className="mt-4 leading-7 text-slate-300/75">
            Minimal case studies across SaaS, automation, AI agents, mobile, and data systems. Screenshots stay inside project pages for now.
          </p>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-300/30 to-transparent" />

        <div className="mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sorted.map((project) => (
            <Card key={project.slug}>
              <Article project={project} />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

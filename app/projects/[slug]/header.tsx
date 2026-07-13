"use client";
import { ArrowLeft, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { assetsFor } from "../project-assets";

type Props = {
  project: {
    slug: string;
    url?: string;
    title: string;
    description: string;
    repository?: string;
  };
};

export const Header: React.FC<Props> = ({ project }) => {
  const ref = useRef<HTMLElement>(null);
  const [isIntersecting, setIntersecting] = useState(true);
  const assets = assetsFor(project.slug);

  const links: { label: string; href: string }[] = [];
  if (project.repository) links.push({ label: "Repository", href: project.repository });
  if (project.url) links.push({ label: "Website", href: project.url });

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const navTone = "text-sky-100/65 hover:text-sky-100";

  return (
    <header ref={ref} className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-sky-950 to-slate-950">
      <div className={`fixed inset-x-0 top-0 z-50 border-b duration-200 ${isIntersecting ? "border-transparent bg-slate-950/0 backdrop-blur-none" : "border-sky-900/40 bg-slate-950/70 backdrop-blur-2xl"}`}>
        <div className="container mx-auto flex flex-row-reverse items-center justify-between p-6">
          <div className="flex items-center gap-7">
            <Link target="_blank" href="https://www.linkedin.com/in/azuolas-saulius/" aria-label="LinkedIn">
              <Linkedin className={`h-6 w-6 duration-200 ${navTone}`} />
            </Link>
            <Link target="_blank" href="https://github.com/SauliusDev" aria-label="GitHub">
              <Github className={`h-6 w-6 duration-200 ${navTone}`} />
            </Link>
          </div>
          <Link href="/projects" className={`duration-200 ${navTone}`}>
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </div>
      </div>
      <div className="container relative isolate mx-auto overflow-hidden px-6 pb-12 pt-28 sm:pb-16 sm:pt-36 lg:px-8">
        <div className="absolute inset-0 -z-10 opacity-60">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex flex-wrap gap-2">
            {assets.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-sky-300/15 bg-sky-300/5 px-3 py-1 text-xs text-sky-100/70">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => (
              <Link target="_blank" key={link.label} href={link.href} className="rounded-full border border-sky-300/20 bg-sky-300/5 px-4 py-2 text-sm font-semibold text-sky-100 hover:border-sky-200/60">
                {link.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

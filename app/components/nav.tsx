"use client";
import Image from "next/image";
import { ArrowLeft, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export const Navigation: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [isIntersecting, setIntersecting] = useState(true);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const linkClass = "duration-200 text-sky-100/65 hover:text-sky-100";

  return (
    <header ref={ref}>
      <div
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur duration-200 ${
          isIntersecting ? "border-transparent bg-slate-950/0" : "border-sky-900/40 bg-slate-950/75"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between p-5">
          <Link href="/" className="flex items-center gap-3 text-sky-100 hover:text-white">
            <Image src="/favicon.png" alt="saulius d3v" width={28} height={28} className="rounded-lg" />
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/projects" className={linkClass}>Projects</Link>
            <Link href="/contact" className={linkClass}>Contact</Link>
            <Link target="_blank" href="https://github.com/SauliusDev" className={linkClass} aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
            <Link target="_blank" href="https://www.linkedin.com/in/azuolas-saulius/" className={linkClass} aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

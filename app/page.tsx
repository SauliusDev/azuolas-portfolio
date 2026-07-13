import Link from "next/link";
import React from "react";
import Particles from "./components/particles";

const navigation = [
  { name: "Projects", href: "/projects" },
  { name: "GitHub", href: "https://github.com/SauliusDev" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/azuolas-saulius/" },
  { name: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <div className="wave-bg relative isolate flex h-screen w-screen flex-col items-center justify-center overflow-hidden">
      <Particles className="absolute inset-0 z-0 animate-fade-in" quantity={230} staticity={34} />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.18)_48%,rgba(2,6,23,0.72)_100%)]" />
      <nav className="relative z-10 my-16 animate-fade-in">
        <ul className="flex flex-wrap items-center justify-center gap-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              className="text-sm duration-500 text-sky-200/60 hover:text-sky-100"
            >
              {item.name}
            </Link>
          ))}
        </ul>
      </nav>
      <div className="relative z-10 hidden h-px w-screen animate-glow animate-fade-left wave-line md:block" />
      <h1 className="z-10 whitespace-nowrap bg-gradient-to-r from-white via-sky-100 to-blue-200 bg-clip-text px-0.5 py-3.5 font-display text-4xl text-transparent duration-1000 text-edge-outline animate-title sm:text-6xl md:text-9xl">
        saulius d3v
      </h1>
      <div className="relative z-10 hidden h-px w-screen animate-glow animate-fade-right wave-line md:block" />
      <div className="relative z-10 my-16 max-w-2xl px-6 text-center animate-fade-in">
        <h2 className="text-sm leading-6 text-sky-100/60">
          Freelance software builder for SaaS products, automation dashboards, AI agent workflows, mobile apps, and data systems.
        </h2>
      </div>
    </div>
  );
}

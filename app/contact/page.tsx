import Link from "next/link";
import { Nav } from "@/components/nav";

export default function ContactPage() {
  return (
    <main className="noise min-h-screen bg-black">
      <Nav />
      <section className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-5 py-32 sm:px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Contact</p>
        <h1 className="mt-5 font-display text-5xl text-white sm:text-7xl">Let’s build the useful part first.</h1>
        <p className="mt-7 text-lg leading-8 text-zinc-300">
          I am available for freelance work around SaaS, automation dashboards, browser extensions, AI agent workflows, data systems, and mobile apps.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:azuolasbalbieris@gmail.com" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-cyan-200">
            azuolasbalbieris@gmail.com
          </a>
          <Link href="/projects" className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-white/40">
            Back to projects
          </Link>
        </div>
      </section>
    </main>
  );
}

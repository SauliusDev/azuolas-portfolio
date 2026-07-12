import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { getProject, projects } from "@/data/projects";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Azuolas Balbieris`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <Nav />
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8">
        <Link href="/projects" className="text-sm text-cyan-300 hover:text-cyan-200">
          ← Back to projects
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">{project.category}</p>
            <h1 className="mt-4 font-display text-5xl text-white sm:text-7xl">{project.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-zinc-500">Role</dt>
                <dd className="mt-1 text-zinc-200">{project.role}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Status</dt>
                <dd className="mt-1 text-zinc-200">{project.status}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Period</dt>
                <dd className="mt-1 text-zinc-200">{project.year}</dd>
              </div>
            </dl>
            {project.links ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="rounded-full bg-white px-3 py-2 text-xs font-medium text-black hover:bg-cyan-200">
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          {project.images.map((image, index) => (
            <div key={image} className={index === 0 ? "lg:col-span-2" : ""}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-black">
                <Image src={image} alt={`${project.title} image ${index + 1}`} fill sizes="100vw" className="object-cover" priority={index === 0} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-28 sm:px-8 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="font-display text-2xl text-white">Proof points</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-300">
            {project.impact.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
          <h2 className="font-display text-2xl text-white">Deliverables</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <div key={item} className="rounded-2xl bg-black/30 p-4 text-sm text-zinc-300">
                {item}
              </div>
            ))}
          </div>
          {project.privateNote ? <p className="mt-5 text-sm text-zinc-500">{project.privateNote}</p> : null}
        </div>
      </section>
    </main>
  );
}

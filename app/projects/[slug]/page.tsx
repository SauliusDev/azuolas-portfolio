import { notFound } from "next/navigation";
import { allProjects } from "../../../.contentlayer/generated";
import { Mdx } from "../../components/mdx";
import { Header } from "./header";
import "./mdx.css";
import { assetsFor } from "../project-assets";

type Props = {
  params: {
    slug: string;
  };
};

export default async function PostPage({ params }: Props) {
  const slug = params?.slug;
  const project = allProjects.find((project) => project.slug === slug);

  if (!project) notFound();

  const assets = assetsFor(project.slug);
  const gallery = assets.images;

  return (
    <div className="wave-bg min-h-screen">
      <Header project={project} />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 lg:px-8">
        <article className="prose prose-invert prose-quoteless mx-auto max-w-3xl prose-p:text-slate-300 prose-strong:text-sky-100">
          <Mdx code={project.body.code} />
        </article>

        {gallery.length ? (
          <section className="mt-12" aria-label={`${project.title} screenshots`}>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-sky-300/55">Gallery</p>
                <h2 className="mt-2 font-display text-2xl text-sky-50">Screenshots</h2>
              </div>
              <p className="hidden text-sm text-slate-400 sm:block">Scroll horizontally</p>
            </div>
            <div className="flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-color:rgba(125,211,252,0.35)_transparent]">
              {gallery.map((image, index) => (
                <figure key={image} className="min-w-[86vw] snap-center overflow-hidden rounded-3xl border border-sky-300/15 bg-slate-950/70 p-3 shadow-[0_0_40px_rgba(14,165,233,0.10)] sm:min-w-[720px] lg:min-w-[880px]">
                  <img src={image} alt={`${project.title} screenshot ${index + 1}`} className="max-h-[74vh] w-full rounded-2xl object-contain" />
                </figure>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}

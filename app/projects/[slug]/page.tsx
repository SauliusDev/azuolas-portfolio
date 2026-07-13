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
    <div className="wave-bg min-h-screen overflow-hidden">
      <Header project={project} />
      <main className="pb-20">
        {gallery.length ? (
          <section className="relative -mt-1 w-screen overflow-hidden py-10 sm:py-14" aria-label={`${project.title} screenshots`}>
            <div className="pointer-events-none absolute inset-0 -z-10">
              <img src={gallery[0]} alt="" aria-hidden="true" className="h-full w-full scale-110 object-cover opacity-25 blur-3xl saturate-150" />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-[#061426]/55 to-[#020617]" />
            </div>
            <div className="mb-6 px-6 sm:px-10 lg:px-[max(2.5rem,calc((100vw-72rem)/2))]">
              <p className="text-xs uppercase tracking-[0.28em] text-sky-300/55">Gallery</p>
              <h2 className="mt-2 font-display text-2xl text-sky-50">Screenshots</h2>
            </div>
            <div className="image-bleed-mask">
              <div className="edge-gallery flex snap-x gap-6 overflow-x-auto px-6 pb-3 sm:px-10 lg:px-[max(2.5rem,calc((100vw-72rem)/2))]">
                {gallery.map((image, index) => (
                  <figure key={image} className="group relative min-w-[86vw] snap-center sm:min-w-[720px] lg:min-w-[880px]">
                    <img src={image} alt={`${project.title} screenshot ${index + 1}`} className="max-h-[74vh] w-full rounded-2xl object-contain shadow-[0_30px_90px_rgba(0,0,0,0.32)]" />
                    <div className="pointer-events-none absolute inset-x-6 -bottom-8 h-16 rounded-full bg-sky-400/10 blur-3xl transition duration-700 group-hover:bg-sky-300/20" />
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <article className="prose prose-invert prose-quoteless mx-auto max-w-3xl px-4 pt-10 prose-p:text-slate-300 prose-strong:text-sky-100 lg:px-8">
          <Mdx code={project.body.code} />
        </article>
      </main>
    </div>
  );
}

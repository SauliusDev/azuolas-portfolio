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
  const gallery = assets.images.slice(1);

  return (
    <div className="wave-bg min-h-screen">
      <Header project={project} />
      {gallery.length ? (
        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 lg:px-8">
          {gallery.map((image, index) => (
            <div key={image} className={`overflow-hidden rounded-2xl border border-sky-300/15 bg-slate-950 shadow-[0_0_40px_rgba(14,165,233,0.08)] ${index === 0 && gallery.length > 2 ? "sm:col-span-2" : ""}`}>
              <div className="aspect-[16/9]">
                <img src={image} alt={`${project.title} screenshot ${index + 2}`} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </section>
      ) : null}
      <article className="prose prose-invert prose-quoteless mx-auto px-4 pb-16 pt-4 prose-p:text-slate-300 prose-strong:text-sky-100">
        <Mdx code={project.body.code} />
      </article>
    </div>
  );
}

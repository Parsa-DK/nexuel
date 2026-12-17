import { projects } from "@/content/catalog";
import { notFound } from "next/navigation";
import { Art } from "@/ui/Art";
import { PageIntro } from "@/ui/PageIntro";
import { Contact } from "@/sections/Contact";
import { pageMeta } from "@/utils/meta";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return pageMeta(
    p.title,
    "/work/" + p.slug + "/",
    p.summary,
    "/work/" + p.image + ".webp",
  );
}
export default async function Page(props: Props) {
  const p = await get(props);
  return (
    <>
      <div className={"feature work-feature " + p.slug}>
        <PageIntro label={p.kind} title={p.title} summary={p.summary} />
        <div className="wrap case-cover">
          <Art name={p.image} alt={p.alt} />
        </div>
      </div>
      <section className="wrap section process reading">
        {[
          ["The brief", p.need],
          ["The work", p.solution],
        ].map(([t, b]) => (
          <div key={t}>
            <h2>{t}</h2>
            <p>{b}</p>
          </div>
        ))}
      </section>
      <section className="section light">
        <div className="wrap">
          <h2>Project details.</h2>
          <div className="project-grid">
            {p.gallery.map(([im, caption]) => (
              <figure key={im}>
                <Art name={im} alt={caption} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          {p.slug === "katharos-reinigung" && (
            <a href="https://katharos-reinigung.de/">Visit Katharos ↗</a>
          )}
        </div>
      </section>
      <Contact />
    </>
  );
}

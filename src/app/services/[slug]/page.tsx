import { services } from "@/content/catalog";
import { notFound } from "next/navigation";
import { Art } from "@/ui/Art";
import { PageIntro } from "@/ui/PageIntro";
import { Contact } from "@/sections/Contact";
import { pageMeta } from "@/utils/meta";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));
async function get({ params }: Props) {
  const { slug } = await params;
  return services.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return pageMeta(
    p.title,
    "/services/" + p.slug + "/",
    p.summary,
    "/work/" + p.image + ".webp",
  );
}
export default async function Page(props: Props) {
  const p = await get(props);
  return (
    <>
      <PageIntro label={"Services"} title={p.title} summary={p.summary} />
      <div className="wrap case-cover">
        <Art name={p.image} alt={p.alt} />
      </div>
      <section className="wrap section process reading">
        {[
          ["When it fits", p.use],
          ["What we deliver", p.deliverables],
          ["How we work", p.process],
        ].map(([t, b]) => (
          <div key={t}>
            <h2>{t}</h2>
            <p>{b}</p>
          </div>
        ))}
      </section>
      <Contact />
    </>
  );
}

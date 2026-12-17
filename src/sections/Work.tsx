import { projects } from "@/content/catalog";
import { Art } from "@/ui/Art";
export function Work() {
  return (
    <section id="work" className="section wrap">
      <p className="eyebrow ruled">Portfolio</p>
      <h2>Selected work.</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <a className="project" href={"/work/" + p.slug + "/"} key={p.slug}>
            <div>
              <Art name={p.image} alt={p.alt} />
            </div>
            <p className="eyebrow">{p.kind}</p>
            <h3>{p.title} ↗</h3>
            <p>{p.discipline}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

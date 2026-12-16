import { projects } from "@/content/home";
export function Work() {
  return (
    <section id="work" className="section wrap">
      <p className="eyebrow ruled">Selected work</p>
      {projects.map((p) => (
        <article className="split work-row" key={p.title}>
          <div>
            <h2>{p.title}</h2>
            <p className="eyebrow">{p.discipline}</p>
          </div>
          <p>{p.description}</p>
        </article>
      ))}
    </section>
  );
}

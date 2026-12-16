import { projects } from "@/content/home";
import Image from "next/image";
export function Work() {
  return (
    <section id="work" className="section wrap">
      <p className="eyebrow ruled">Selected work</p>
      {projects.map((p) => (
        <article className="split work-row" key={p.title}>
          <div>
            <h2>{p.title}</h2>
            <p className="eyebrow">{p.discipline}</p>
            <p className="work-description">{p.description}</p>
          </div>
          <Image src={p.image} alt={p.alt} width={1020} height={986} />
        </article>
      ))}
    </section>
  );
}

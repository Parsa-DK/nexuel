import { services } from "@/content/catalog";
import { Art } from "@/ui/Art";
export function Services() {
  return (
    <section id="services" className="light section">
      <div className="wrap">
        <p className="eyebrow ruled">Capabilities</p>
        <h2>What we build.</h2>
        <div className="service-list">
          {services.map((s) => (
            <a href={"/services/" + s.slug + "/"} key={s.slug}>
              <figure>
                <Art name={s.image} alt={s.alt} />
                <figcaption>Illustrative concept</figcaption>
              </figure>
              <div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </div>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

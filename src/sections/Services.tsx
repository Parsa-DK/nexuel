import { services } from "@/content/home";
const symbols = ["〈/〉", "{ }", "◇", "↗"];
export function Services() {
  return (
    <section id="services" className="light section">
      <div className="wrap">
        <p className="eyebrow ruled">Services</p>
        <h2>What we do.</h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <article key={s.title}>
              <span aria-hidden="true" className="symbol">
                {symbols[i]}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

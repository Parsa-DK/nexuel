import { steps } from "@/content/catalog";
export function Process() {
  return (
    <section className="section wrap">
      <p className="eyebrow ruled">Our process</p>
      <h2>From brief to handover.</h2>
      <div className="process">
        {steps.map(([n, b]) => (
          <div key={n}>
            <h3>{n}</h3>
            <p>{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

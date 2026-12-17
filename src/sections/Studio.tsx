import { studio } from "@/content/home";
import { Art } from "@/ui/Art";
export function Studio() {
  return (
    <section className="section editorial">
      <div className="wrap split">
        <Art
          name="studio"
          alt="Paper samples, a type ruler and an aluminum laptop"
        />
        <div>
          <p className="eyebrow ruled">The studio</p>
          <h2>{studio.title}</h2>
          <p>{studio.body}</p>
        </div>
      </div>
    </section>
  );
}

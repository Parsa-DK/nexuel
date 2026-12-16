import Image from "next/image";
import { hero } from "@/content/home";
import { Action } from "@/ui/Links";
export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow ruled">{hero.label}</p>
        <h1 id="hero-title">
          {hero.title.map((line, i) => (
            <span key={line} className={i === 2 ? "accent" : ""}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="intro">{hero.description}</p>
        <div className="actions">
          <Action href="#contact">Start a project</Action>
          <a className="text-link" href="#services">
            Explore services <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <figure className="sculpture">
        <picture>
          <source media="(max-width: 560px)" srcSet="/art/ribbon-640.webp" />
          <Image
            src="/art/ribbon-1200.webp"
            alt="A finely ribbed champagne-metal ribbon folded into the shape of an N"
            width={1200}
            height={1200}
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </figure>
    </section>
  );
}

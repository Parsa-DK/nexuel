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
        <Image
          src="/art/form.webp"
          alt="A looping sculpture of fine champagne metal filaments"
          width={1020}
          height={986}
          priority
        />
      </figure>
    </section>
  );
}

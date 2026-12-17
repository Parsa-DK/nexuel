import { Brand } from "@/ui/Brand";
import { nav } from "@/content/catalog";
import { Action } from "@/ui/Links";
export function Header() {
  return (
    <div className="mast">
      <header className="header wrap">
        <Brand />
        <div className="desktop-links">
          {" "}
          <nav aria-label="Main navigation">
            {nav.map(([l, u]) => (
              <a href={u} key={u}>
                {l}
              </a>
            ))}
          </nav>
        </div>
        <details className="mobile-links">
          <summary>Menu</summary>{" "}
          <nav aria-label="Main navigation">
            {nav.map(([l, u]) => (
              <a href={u} key={u}>
                {l}
              </a>
            ))}
          </nav>
        </details>
        <Action href="/quote/">Request a quote</Action>
      </header>
    </div>
  );
}

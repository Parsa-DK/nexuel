import { Brand } from "@/ui/Brand";
import { nav } from "@/content/catalog";
import { Action } from "@/ui/Links";
export function Header() {
  return (
    <div className="mast">
      <header className="header wrap">
        <Brand />
        <nav aria-label="Main navigation">
          {nav.map(([l, u]) => (
            <a href={u} key={u}>
              {l}
            </a>
          ))}
        </nav>
        <Action href="/quote/">Request a quote</Action>
      </header>
    </div>
  );
}

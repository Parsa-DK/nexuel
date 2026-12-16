import { Brand } from "@/ui/Brand";
import { nav } from "@/content/home";
import { Action } from "@/ui/Links";
export function Header() {
  return (
    <header className="header wrap">
      <Brand />
      <nav aria-label="Main navigation">
        {nav.map((n) => (
          <a key={n.id} href={"#" + n.id}>
            {n.label}
          </a>
        ))}
      </nav>
      <Action secondary href="#contact">
        Let’s talk
      </Action>
    </header>
  );
}

import { Brand } from "@/ui/Brand";
import { nav, projects, services } from "@/content/catalog";
import { contact } from "@/config/site";
import { telephone } from "@/utils/contact";
export function Footer() {
  const groups = [
    nav.concat([["Request a quote", "/quote/"]]),
    services.map((s) => [s.title, "/services/" + s.slug + "/"]),
    projects
      .map((p) => [p.title, "/work/" + p.slug + "/"])
      .concat([
        ["Privacy policy", "/privacy/"],
        ["Cookie policy", "/cookies/"],
      ]),
  ];
  return (
    <footer className="wrap foot">
      <div>
        <Brand />
        <p>Independent technology and design.</p>
        <a href={"tel:" + telephone}>
          <span aria-hidden="true">☎ </span>
          {contact.whatsapp}
        </a>
      </div>
      {groups.map((links, i) => (
        <div key={i}>
          <h2 className="eyebrow">{["Studio", "Services", "Explore"][i]}</h2>
          {links.map(([l, u]) => (
            <a key={u} href={u}>
              {l}
            </a>
          ))}
        </div>
      ))}
      <small>© {new Date().getFullYear()} Nexuel. All rights reserved.</small>
    </footer>
  );
}

import { site } from "@/config/site";
import { projects, services, nav } from "@/content/catalog";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "/",
    ...nav.map((x) => x[1]),
    "/quote/",
    "/privacy/",
    "/cookies/",
    ...services.map((x) => "/services/" + x.slug + "/"),
    ...projects.map((x) => "/work/" + x.slug + "/"),
  ].map((p) => ({ url: site.url + p }));
}

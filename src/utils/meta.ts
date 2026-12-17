import { site } from "@/config/site";
export function pageMeta(
  title: string,
  path: string,
  description = site.description,
  image = "/art/share.jpg",
) {
  return {
    title: title + " — Nexuel",
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
}

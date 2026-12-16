import type { Project } from "@/types/site";
export const nav = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "studio", label: "Studio" },
  { id: "partnerships", label: "Partnerships" },
];
export const hero = {
  label: "Technology & digital solutions",
  title: ["Digital craft.", "Engineered", "with intent."],
  description:
    "An independent studio bringing design, development and digital strategy together to build what your business needs.",
};
export const services = [
  {
    title: "Web development",
    body: "Fast, accessible websites built around the people who use them.",
  },
  {
    title: "Custom software",
    body: "Tools and integrations that fit the way your team works.",
  },
  {
    title: "Design",
    body: "Visual identities and interfaces with a clear, consistent point of view.",
  },
  {
    title: "Advertising",
    body: "Campaign creative and landing pages designed around one clear action.",
  },
];
export const projects: Project[] = [
  {
    title: "Nexuel studio website",
    image: "/art/form.webp",
    alt: "The studio’s original procedural study of champagne wire wrapped around a three-dimensional knot",
    discipline: "Studio project · Design & development",
    description:
      "We paired our monogram with an original wire sculpture and built a responsive agency site that can be served entirely as static files.",
  },
];
export const studio = {
  title: "One studio, from idea to delivery.",
  body: "Led by Parsa, Nexuel brings visual design and software development into the same conversation. We start with the problem, agree on a practical scope and build in small, reviewable steps.",
};
export const partnerships = {
  title: "A technical partner for your next project.",
  body: "We work alongside agencies and technology teams on design, development and delivery. If we met at TÜYAP, tell us what you’re working on and where your team could use a hand.",
};

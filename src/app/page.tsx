import { Hero } from "@/sections/Hero";
import { Work } from "@/sections/Work";
import { Services } from "@/sections/Services";
import { Studio } from "@/sections/Studio";
import { Process } from "@/sections/Process";
import { Contact } from "@/sections/Contact";
export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <Process />
      <Studio />
      <Contact />
    </>
  );
}

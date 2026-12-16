import { Header } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { Work } from "@/sections/Work";
import { Studio } from "@/sections/Studio";
import { Partnerships } from "@/sections/Partnerships";
import { Contact } from "@/sections/Contact";
import { Brand } from "@/ui/Brand";
export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <Studio />
        <Partnerships />
        <Contact />
      </main>
      <footer className="wrap">
        <Brand />
        <a className="text-link" href="#top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

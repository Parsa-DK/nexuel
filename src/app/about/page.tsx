import { Process } from "@/sections/Process";
import { Contact } from "@/sections/Contact";
import { Studio } from "@/sections/Studio";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("About Nexuel", "/about/");
export default function Page() {
  return (
    <>
      <PageIntro label="About Nexuel" title="An independent studio." />
      <Studio />
      <Process />
      <Contact />
    </>
  );
}

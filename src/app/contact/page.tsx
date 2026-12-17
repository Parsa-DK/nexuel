import { Contact } from "@/sections/Contact";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Contact", "/contact/");
export default function Page() {
  return (
    <>
      <PageIntro label="Nexuel" title="Contact" />
      <Contact />
    </>
  );
}

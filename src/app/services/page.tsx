import { Services } from "@/sections/Services";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Services", "/services/");
export default function Page() {
  return (
    <>
      <PageIntro label="Nexuel" title="Services" />
      <Services />
    </>
  );
}

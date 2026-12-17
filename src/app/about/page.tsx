import { Studio } from "@/sections/Studio";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("About Nexuel", "/about/");
export default function Page() {
  return (
    <>
      <PageIntro label="Nexuel" title="About Nexuel" />
      <Studio />
    </>
  );
}

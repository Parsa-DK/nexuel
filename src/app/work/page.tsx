import { Work } from "@/sections/Work";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Selected work", "/work/");
export default function Page() {
  return (
    <>
      <PageIntro label="Nexuel" title="Selected work" />
      <Work />
    </>
  );
}

import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Cookie policy", "/cookies/");
export default function Page() {
  return (
    <>
      <PageIntro label="Website policies" title="Cookie policy" />
      <article className="wrap policy">
        <p>
          This site does not set application cookies or use advertising pixels
          or analytics. The quote form keeps unfinished answers in the current
          page only.
        </p>
        <p>
          Cloudflare may process network requests for delivery and abuse
          prevention. Following a link to WhatsApp or a client website opens
          that provider’s service, where its own cookie settings apply.
        </p>
      </article>
    </>
  );
}

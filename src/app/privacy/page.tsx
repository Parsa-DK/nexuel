import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Privacy policy", "/privacy/");
export default function Page() {
  return (
    <>
      <PageIntro label="Website policies" title="Privacy policy" />
      <article className="wrap policy">
        <p>
          When you request a quote, Nexuel uses the project details, name, email
          address and optional contact information you provide to assess your
          inquiry and respond. Please leave sensitive information out of your
          brief.
        </p>
        <p>
          Cloudflare hosts the website and processes network information to
          serve pages and limit repeated submissions. The Worker forwards
          accepted inquiries through Cloudflare Email Service to the studio
          mailbox. The application has no inquiry database. Mail may remain in
          the studio mailbox and provider systems.
        </p>
        <p>
          To ask about your data or request correction or deletion, call Nexuel
          at +90 534 836 94 03. Opening WhatsApp takes you to a separate service
          with its own privacy terms.
        </p>
      </article>
    </>
  );
}

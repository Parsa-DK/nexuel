import { Art } from "@/ui/Art";
import { Contact } from "@/sections/Contact";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Contact", "/contact/");
export default function Page() {
  return (
    <>
      <div className="feature contact-feature">
        <PageIntro
          label="Contact Nexuel"
          title="Talk with Parsa."
          summary="Describe your project in the quote form, or start a conversation on WhatsApp."
        />
        <div className="wrap">
          <Art name="brand-card" alt="Nexuel studio business card" />
        </div>
      </div>
      <Contact />
    </>
  );
}

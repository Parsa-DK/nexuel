import { QuoteForm } from "@/components/QuoteForm";
import { PageIntro } from "@/ui/PageIntro";
import { pageMeta } from "@/utils/meta";
export const metadata = pageMeta("Request a quote", "/quote/");
export default function Page() {
  return (
    <>
      <PageIntro label="Project inquiries" title="Request a quote." />
      <div className="wrap form-page">
        <QuoteForm />
      </div>
    </>
  );
}

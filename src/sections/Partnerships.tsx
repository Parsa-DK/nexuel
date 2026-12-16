import { partnerships } from "@/content/home";
import { EditorialSection } from "@/ui/EditorialSection";
import { contactEmail } from "@/utils/contact";
import { Arrow } from "@/ui/Links";
export function Partnerships() {
  return (
    <EditorialSection id="partnerships" label="Partnerships" {...partnerships}>
      <a className="text-link" href={contactEmail("Partnership inquiry")}>
        Discuss a partnership <Arrow />
      </a>
    </EditorialSection>
  );
}

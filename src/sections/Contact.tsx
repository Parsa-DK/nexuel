import { contact } from "@/config/site";
import { contactEmail, whatsappLink } from "@/utils/contact";
import { Action } from "@/ui/Links";
export function Contact() {
  return (
    <section id="contact" className="section light">
      <div className="wrap">
        <p className="eyebrow ruled">Contact</p>
        <h2>What are you building?</h2>
        <div className="actions">
          <Action href={contactEmail("Project inquiry")}>Email Parsa</Action>
          <Action secondary href={whatsappLink()}>
            WhatsApp
          </Action>
        </div>
        <p className="contact-details">
          {contact.email} <span> / </span> {contact.whatsapp}
        </p>
      </div>
    </section>
  );
}

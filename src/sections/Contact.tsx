import { contact } from "@/config/site";
import { telephone, whatsappLink } from "@/utils/contact";
import { Action } from "@/ui/Links";
export function Contact() {
  return (
    <section id="contact" className="section light">
      <div className="wrap">
        <p className="eyebrow ruled">Start a conversation</p>
        <h2>What are you building?</h2>
        <div className="actions">
          <Action href="/quote/">Request a quote</Action>
          <Action href={whatsappLink()} secondary>
            WhatsApp
          </Action>
          <a href={"tel:" + telephone}>{contact.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}

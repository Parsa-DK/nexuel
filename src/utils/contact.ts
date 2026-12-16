import { contact } from "@/config/site";
export function contactEmail(subject: string) {
  return "mailto:" + contact.email + "?subject=" + encodeURIComponent(subject);
}
export function whatsappLink() {
  return "https://wa.me/" + contact.whatsapp.replace(/\D/g, "");
}

import { contact } from "@/config/site";
export const telephone = "+" + contact.whatsapp.replace(/\D/g, "");
export const whatsappLink = () => "https://wa.me/" + telephone.slice(1);

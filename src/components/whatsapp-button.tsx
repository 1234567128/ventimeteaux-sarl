import { whatsappLink } from "@/lib/site";
import { BrandIcon } from "./icons";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Bonjour VENTIMETAUX, je souhaite un renseignement concernant vos produits.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec nous sur WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1fa855] p-3.5 text-white shadow-xl shadow-[#1fa855]/30 transition hover:-translate-y-0.5 hover:bg-[#178f47] sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1fa855]/40 [animation-duration:2.5s]" aria-hidden="true" />
      <BrandIcon name="whatsapp" size={26} />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-40 sm:inline">
        Écrivez-nous
      </span>
    </a>
  );
}

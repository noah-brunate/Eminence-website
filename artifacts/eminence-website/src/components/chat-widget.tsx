import { SiWhatsapp } from "react-icons/si";
import { useSiteCopy } from "@/lib/site-content";

export default function ChatWidget() {
  const copy = useSiteCopy("chat-widget");
  const phone = copy("whatsapp-number", "+256701251233").replace(/[ +()-]/g, "");
  if (!/^[1-9]\d{6,14}$/.test(phone)) return null;
  const label = `${copy("002", "Chat with us")} on WhatsApp`;

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      title={label}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#075E54] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
    >
      <SiWhatsapp className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}

import { buildWhatsAppUrl } from "@/lib/site-config";
import { IconWhatsApp } from "@/components/ui/Icon";

export function WhatsAppFloat({ message }: { message?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Private Desert Safari on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-white/15 bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover lg:inline-flex"
    >
      <IconWhatsApp size={18} />
      <span>WhatsApp Concierge</span>
    </a>
  );
}

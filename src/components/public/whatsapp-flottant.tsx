"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { creerLienWhatsApp } from "@/lib/whatsapp";

export function WhatsAppFlottant({ numero }: { numero: string }) {
  const pathname = usePathname() ?? "/";
  if (!numero.trim() || pathname.startsWith("/admin") || pathname === "/maintenance") return null;

  const anglais = pathname === "/en" || pathname.startsWith("/en/");
  const label = anglais ? "Contact me on WhatsApp" : "Me contacter sur WhatsApp";

  return (
    <a
      href={creerLienWhatsApp(numero)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-4 right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-[#0B6CC4] text-white shadow-lg transition-transform hover:-translate-y-1 hover:bg-[#0A5BA8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6CC4] motion-reduce:transition-none md:bottom-6 md:right-6"
    >
      <span aria-hidden="true" className="relative flex h-7 w-7 items-center justify-center">
        <MessageCircle size={27} strokeWidth={2.2} />
        <Phone size={12} strokeWidth={2.8} className="absolute right-[5px] top-[8px]" />
      </span>
    </a>
  );
}

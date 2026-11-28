"use client";

import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

import { linkWhatsApp } from "@/lib/catalogo";

// Aparece recién cuando la acción principal de la portada ya quedó atrás.
const UMBRAL = 640;

export default function WhatsappButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const revisar = () => setVisible(window.scrollY > UMBRAL);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  return (
    <a
      href={linkWhatsApp("Buenas, quiero consultar por un perfume.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-gold/40 bg-ink-raised text-cream shadow-[0_8px_24px_rgb(0_0_0/0.35)] transition duration-500 ease-out-expo hover:border-gold hover:bg-ink-high md:bottom-8 md:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <SiWhatsapp aria-hidden="true" className="size-6 text-[#25D366]" />
    </a>
  );
}

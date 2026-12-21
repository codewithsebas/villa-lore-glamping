import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { SiteTheme } from "@/components/site/site-theme";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe. Reserva tu alojamiento frente al Nevado del Ruiz.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-navy">
      <SiteTheme />
      <SiteHeader />
      <main className="flex flex-1 flex-col items-start gap-[18px] gutter-1000 pt-12 pb-20">
        <p className="overline-label">Te perdiste en el sendero</p>
        <h1 className="display text-[clamp(3rem,8vw,6.5rem)] leading-[.95] text-navy">
          <span className="block">Error 404</span>
          <span className="block text-sky-deep">página no encontrada</span>
        </h1>
        <p className="max-w-[46ch] text-[1.1rem]">
          La página que buscas no existe o cambió de dirección. Villa Lore sigue en su sitio, frente al Nevado del Ruiz.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/reservar" className="btn min-h-14 bg-sun px-7 text-navy">
            Reservar →
          </Link>
          <Link href="/" className="btn min-h-14 bg-sky-soft px-7 text-sky-deep">
            Ir al inicio
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import Link from "next/link";
import { config } from "@/lib/config";
import { wa } from "@/lib/format";
import { getSite } from "@/lib/server/site";
import { Marca } from "@/components/brand/marca";
import { WhatsAppIcon } from "@/components/brand/icons";
import { Hills } from "@/components/landing/decor";

// Encabezado de las páginas del sitio (reservar, mi reserva, pagos, políticas): la franja de cielo de la portada, la misma barra blanca de esquinas redondas y, abajo, la loma que da paso al fondo crema de la página.
export async function SiteHeader() {
  const { c } = await getSite();
  return (
    <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#2f86f0,#78b6f9)] pb-[clamp(44px,6vw,80px)]">
      <header className="px-3 pt-3 sm:px-5">
        <div className="mx-auto flex h-[64px] max-w-[1240px] items-center gap-3 rounded-full bg-white pr-2 pl-5 text-navy shadow-[0_14px_34px_-20px_rgb(27_43_68/0.6)]">
          <Link href="/" aria-label={`${config.name}, inicio`} className="flex min-h-11 min-w-0 items-center gap-2.5 no-underline">
            <Marca parte="simbolo" height="clamp(28px,8vw,34px)" className="bg-sky-deep" />
            <span className="font-title text-[1.3rem] leading-none font-semibold whitespace-nowrap max-[400px]:text-[1.1rem]">
              Villa Lore <span className="text-[.7em] font-medium text-berry-deep max-[420px]:mt-0.5 max-[420px]:block max-[420px]:text-[.6em]">glamping</span>
            </span>
          </Link>
          <nav aria-label="Secundaria" className="ml-auto flex flex-none items-center gap-2">
            {[
              ["/", "Inicio"],
              ["/mi-reserva", "Mi reserva"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={`min-h-11 items-center rounded-full px-3 text-[.95rem] font-bold whitespace-nowrap no-underline transition-colors hover:bg-sky-soft sm:px-4 ${href === "/" ? "hidden sm:inline-flex" : "inline-flex"}`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/reservar"
              className="btn hidden min-h-12 bg-sun px-6 text-[.98rem] text-navy transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Reservar
            </Link>
            <a
              href={wa(c.whatsapp)}
              target="_blank"
              rel="noopener"
              aria-label="Escribir por WhatsApp"
              className="btn-icon size-12 bg-grass text-white transition-transform hover:scale-105"
            >
              <WhatsAppIcon size={20} />
            </a>
          </nav>
        </div>
      </header>
      <Hills className="absolute inset-x-0 bottom-0 fill-cream" />
    </div>
  );
}

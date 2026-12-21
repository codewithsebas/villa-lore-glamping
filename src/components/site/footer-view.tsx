import Link from "next/link";
import { dirHref, tel, wa } from "@/lib/format";
import type { SiteConfig, SiteTexts } from "@/lib/site";
import { ArrowUpIcon, CalendarIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Marca } from "@/components/brand/marca";
import { Butterfly, FooterLandscape, RainbowStripe } from "@/components/landing/decor";
import { ParallaxScene } from "@/components/landing/hero-motion";
import { CookieSettingsLink } from "@/components/site/cookie-consent";

// Pie de página al atardecer: arriba el paisaje de la finca con parallax (decor.tsx, FooterLandscape), luego sobre el
// verde del potrero (con pedacitos de tierra y pasto, .ground) una tarjeta amarilla que invita a reservar, los datos de contacto y, al final, la franja de colores
// de las sombrillas.

// Rótulo de columna: mayúsculas con un punto de color.
const heading = "mb-3 flex items-center gap-2 text-[.8rem] font-extrabold tracking-[.1em] text-sun uppercase";
const row = "flex min-h-11 items-center";
// Subrayado que crece desde la izquierda al pasar el mouse o al enfocar.
const link =
  "w-fit bg-linear-to-r from-sun to-sun bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size,color] duration-300 hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px]";

const SOCIAL_ICONS = {
  Instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h2z" />
    </svg>
  ),
  TikTok: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.4 4.5 5 4.8" />
    </svg>
  ),
} as const;

export function SiteFooterView({ c, texts }: { c: SiteConfig; texts: SiteTexts; tall?: boolean }) {
  const social = (
    [
      ["Instagram", texts.social.instagram],
      ["Facebook", texts.social.facebook],
      ["TikTok", texts.social.tiktok],
    ] as const
  ).filter(([, url]) => url);

  return (
    <footer data-zone="redes" className="relative mt-[clamp(24px,3vw,48px)] text-white">
      {/* El paisaje al atardecer, con parallax. */}
      <ParallaxScene>
        <FooterLandscape />
      </ParallaxScene>

      {/* El verde empieza debajo del paisaje: detrás de su borde desvanecido queda la página. */}
      <div className="ground relative -mt-px bg-grass-deep gutter-1240 pt-2">
        {/* Invitación final */}
        <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-5 overflow-hidden rounded-[32px] bg-sun px-[clamp(22px,4vw,52px)] py-[clamp(26px,3.6vw,44px)] text-navy">
          <Butterfly className="absolute top-3 right-4 w-10 motion-safe:animate-bob max-md:hidden" color="var(--color-berry)" accent="var(--color-sky)" />
          <p className="max-w-[20ch] font-title text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] font-semibold text-balance md:max-w-none">
            ¿Listo para despertar <span className="text-barn-deep">frente al nevado?</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/reservar" className="btn min-h-14 bg-navy px-7 text-white transition-transform hover:-translate-y-0.5">
              Reservar ahora
            </Link>
            <a
              href={wa(c.whatsapp, "Hola, quiero reservar en Villa Lore.")}
              target="_blank"
              rel="noopener"
              className="btn min-h-14 gap-2 bg-white px-6 text-navy transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={18} />
              Escríbenos
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-[clamp(40px,5vw,64px)] md:grid-cols-4 lg:gap-x-10">
          <div className="col-span-2 flex flex-col items-start gap-4 sm:col-span-1">
            <Marca parte="logo" height="clamp(84px,9vw,112px)" className="bg-white" />
            <p className="max-w-[28ch] text-white/85">{c.tagline}</p>
            {c.rnt && <p className="rounded-full bg-white/12 px-3 py-1 text-[.85rem] font-extrabold">RNT {c.rnt}</p>}
            {social.length > 0 && (
              <ul aria-label="Redes sociales" className="flex flex-wrap gap-2">
                {social.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener"
                      aria-label={name}
                      title={name}
                      className="grid size-11 place-items-center rounded-full bg-white/12 transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-sun hover:text-navy"
                    >
                      {SOCIAL_ICONS[name]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="col-span-2 flex flex-col gap-1 leading-snug sm:col-span-1">
            <h2 className={heading}>
              <PinIcon size={15} />
              Dirección y horarios
            </h2>
            <span className="font-bold">{c.address}</span>
            <span className="text-white/80">Llegada: {c.checkIn}</span>
            <span className="text-white/80">Salida: {c.checkOut}</span>
            <a href={dirHref()} target="_blank" rel="noopener" className={`${row} font-extrabold`}>
              <span className={link}>Cómo llegar →</span>
            </a>
          </div>
          <div className="flex flex-col gap-0.5">
            <h2 className={heading}>
              <PhoneIcon size={15} />
              Teléfonos
            </h2>
            {c.phones.map((p) => (
              <a key={p} href={tel(p)} className={`${row} font-bold tabular-nums`}>
                <span className={link}>{p}</span>
              </a>
            ))}
            <a href={wa(c.whatsapp)} target="_blank" rel="noopener" className={`${row} gap-2 font-extrabold`}>
              <WhatsAppIcon size={16} />
              <span className={link}>WhatsApp</span>
            </a>
          </div>
          <nav aria-label="Enlaces de reservas" className="flex flex-col gap-0.5">
            <h2 className={heading}>
              <CalendarIcon size={15} />
              Reservas
            </h2>
            {[
              ["/reservar", "Reservar"],
              ["/mi-reserva", "Consultar mi reserva"],
              ["/politicas", "Políticas de reserva"],
              ["/privacidad", "Política de privacidad"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className={`${row} font-bold`}>
                <span className={link}>{label}</span>
              </Link>
            ))}
            <CookieSettingsLink className={`${row} font-bold`}>
              <span className={link}>Preferencias de cookies</span>
            </CookieSettingsLink>
          </nav>
        </div>
      </div>

      {/* Franja final */}
      <RainbowStripe className="h-2" />
      <div className="ground bg-[#174a29]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 gutter-1240 pt-4 pb-[88px] text-[.86rem] text-white/80 sm:items-center sm:pb-5">
          <div className="flex max-w-[110ch] flex-col gap-1.5">
            <p>
              {c.name} rechaza la explotación y el abuso sexual de niños, niñas y adolescentes (Ley 679 de 2001). Denuncia al 141 del ICBF o a la línea 123.
            </p>
            <p>
              © {new Date().getFullYear()} {c.name}
              {c.rnt && ` · RNT ${c.rnt}`} · Desarrollado en Murillo por{" "}
              <a
                href="https://www.instagram.com/codewithsebas/"
                target="_blank"
                rel="noopener"
                className="font-extrabold text-white underline decoration-white/40 underline-offset-3 transition-colors hover:text-sun hover:decoration-sun"
              >
                Joab Giraldo
              </a>
            </p>
          </div>
          <a href="#" className="group flex min-h-11 items-center gap-2 font-extrabold text-white transition-colors hover:text-sun sm:mr-20">
            Volver arriba
            <span className="grid size-9 place-items-center rounded-full bg-white/12 transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUpIcon size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

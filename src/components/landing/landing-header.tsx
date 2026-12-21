"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useSite } from "@/components/site/site-provider";
import { dirHref, tel } from "@/lib/format";
import { scrollToSection } from "@/components/landing/centered-anchors";
import { CloseIcon, LoginIcon, MenuIcon, PhoneIcon, PinIcon } from "@/components/brand/icons";
import { Marca } from "@/components/brand/marca";
import { Pinwheel, RainbowStripe, tone } from "@/components/landing/decor";

const SECTIONS = [
  ["experiencias", "Un día aquí"],
  ["cabanas", "Alojamientos"],
  ["fotos", "Fotos"],
  ["antes-de-venir", "Planea tu visita"],
  ["ubicacion", "Cómo llegar"],
] as const;

// "closing": el menú se va igual que llegó, al revés, antes de desmontarse.
type Menu = "closed" | "open" | "closing";

// Entrada en cascada de cada elemento del menú.
// Entrada en cascada: cada parte del menú sube un poco después de la anterior. La salida es su espejo (globals.css,
// .menu-closing): bajan en el orden inverso, empezando por la última (--out), y al final el panel se recoge hacia arriba.
const LAST_ITEM = SECTIONS.length + 1;
const item = (i: number): CSSProperties => ({ animationDelay: `${80 + i * 50}ms`, "--out": `${(LAST_ITEM - i) * 50}ms` }) as CSSProperties;

// Cuánto hay que desplazarse en un sentido para esconder o mostrar el encabezado (px): así no tiembla con movimientos mínimos.
const HIDE_AFTER = 12;
const SHOW_AFTER = 6;

// Sección que se está viendo (para marcarla en el menú), si la página ya bajó (el encabezado pasa de transparente a claro)
// y si se esconde: al bajar se va hacia arriba y al subir vuelve. Al comienzo de la página siempre está a la vista.
function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    // `turn`: dónde cambió de sentido el desplazamiento. Se limita al alto de la página por el rebote de iOS.
    const position = () => Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
    let last = position();
    let turn = last;
    let down = false;
    const onScroll = () => {
      const y = position();
      setScrolled(y > 40);
      if (y !== last && y > last !== down) {
        down = y > last;
        turn = last;
      }
      last = y;
      if (y < 120) setHidden(false);
      else if (down && y - turn > HIDE_AFTER) setHidden(true);
      else if (!down && turn - y > SHOW_AFTER) setHidden(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setActive((cur) => (e.isIntersecting ? e.target.id : cur === e.target.id ? "" : cur))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return { scrolled, hidden, active };
}

export function LandingHeader() {
  const { scrolled, hidden, active } = useScrollState();
  const [menu, setMenu] = useState<Menu>("closed");
  const opener = useRef<HTMLButtonElement>(null);
  const shown = menu !== "closed";

  const open = () => setMenu("open");
  const finish = () => {
    setMenu("closed");
    opener.current?.focus({ preventScroll: true });
  };
  // Con movimiento reducido no hay animación de cierre que esperar.
  const close = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? finish() : setMenu("closing"));
  // Enlace a una sección: se libera el desplazamiento de inmediato (flushSync) y la página baja a la sección mientras
  // el menú se cierra. Sin esto el navegador seguiría el enlace con la página todavía bloqueada.
  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    flushSync(close);
    const el = document.getElementById(id);
    if (el) scrollToSection(el);
    history.pushState(null, "", `#${id}`);
  };
  const closeRef = useRef(close);
  const finishRef = useRef(finish);
  useEffect(() => {
    closeRef.current = close;
    finishRef.current = finish;
  });
  // Respaldo: si el navegador no avisa el fin de la animación (pestaña en segundo plano), el menú se desmonta igual
  // y la página vuelve a desplazarse.
  useEffect(() => {
    if (menu !== "closing") return;
    const t = setTimeout(() => finishRef.current(), 1300);
    return () => clearTimeout(t);
  }, [menu]);

  // Mientras el menú está abierto, la página de fondo no se desplaza. Se libera apenas empieza a cerrarse (antes de
  // que el navegador siga el enlace a la sección), para que la página llegue a la sección mientras el círculo se cierra.
  const isOpen = menu === "open";
  useLayoutEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, [isOpen]);

  const { c } = useSite();
  const phone1 = c.phones[0];

  return (
    <>
      {/* Barra blanca flotante, con esquinas redondas, sobre el cielo de la portada. Se esconde al bajar y vuelve al subir; con
          el teclado dentro (focus-visible) siempre se ve. */}
      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[translate] duration-[450ms] ease-[cubic-bezier(.22,.8,.24,1)] will-change-[translate] has-[:focus-visible]:translate-y-0 motion-reduce:transition-none sm:px-5 ${hidden ? "-translate-y-[calc(100%+8px)]" : "translate-y-0"}`}
      >
        <div
          className={`mx-auto flex h-[64px] max-w-[1240px] items-center gap-4 rounded-full bg-white/95 pr-2 pl-5 text-navy backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-[0_18px_40px_-22px_rgb(27_43_68/0.55)] ring-1 ring-navy/8" : "shadow-[0_10px_30px_-18px_rgb(27_43_68/0.5)]"}`}
        >
          <a href="#top" aria-label={`${c.name}, inicio`} className="flex min-h-11 min-w-0 items-center gap-2.5 no-underline">
            <Marca parte="simbolo" height="clamp(28px,8vw,34px)" className="bg-sky-deep" />
            <span className="font-title text-[1.3rem] leading-none font-semibold whitespace-nowrap max-[380px]:text-[1.1rem]">
              Villa Lore <span className="text-[.7em] font-medium text-berry-deep max-[420px]:mt-0.5 max-[420px]:block max-[420px]:text-[.6em]">glamping</span>
            </span>
          </a>
          <nav aria-label="Principal" className="mx-auto hidden gap-0.5 min-[1100px]:flex">
            {SECTIONS.map(([id, label], i) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-[.95rem] font-bold no-underline transition-colors duration-200 hover:bg-sky-soft ${active === id ? `${tone(i).soft} ${tone(i).text}` : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex flex-none items-center gap-2.5 min-[1100px]:ml-0">
            <Link
              href="/mi-reserva"
              className="hidden min-h-11 items-center rounded-full px-4 text-[.95rem] font-bold no-underline hover:bg-sky-soft min-[1100px]:inline-flex"
            >
              Mi reserva
            </Link>
            <a
              href="#reserva"
              className="btn hidden min-h-12 bg-sun px-6 text-[.98rem] text-navy transition-transform hover:-translate-y-0.5 min-[560px]:inline-flex"
            >
              Reservar
            </a>
            <a href={tel(phone1)} aria-label={`Llamar al ${phone1}`} className="btn-icon size-12 bg-sky-soft text-sky-deep min-[860px]:hidden">
              <PhoneIcon />
            </a>
            <button
              ref={opener}
              type="button"
              aria-label="Abrir menú"
              aria-expanded={menu === "open"}
              onClick={open}
              className="btn-icon size-12 bg-navy text-white min-[1100px]:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {shown && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          onAnimationEnd={(e) => e.target === e.currentTarget && menu === "closing" && finish()}
          className={`fixed inset-0 z-100 flex flex-col overflow-auto bg-sky text-white ${menu === "closing" ? "menu-closing pointer-events-none" : "motion-safe:animate-menu-down"}`}
        >
          <RainbowStripe className="h-2 flex-none" />
          <div className="flex flex-1 flex-col gap-6 px-6 pt-5 pb-8">
            <div className="flex items-center justify-between gap-3">
              <span className="menu-item flex items-center gap-2.5 motion-safe:animate-menu-item" style={item(0)}>
                <Marca parte="simbolo" height={40} className="bg-white" />
                <span className="font-title text-[1.5rem] font-semibold whitespace-nowrap">Villa Lore</span>
              </span>
              <button
                type="button"
                aria-label="Cerrar menú"
                onClick={close}
                autoFocus
                className="btn-icon size-12 bg-white text-navy transition-transform duration-300 motion-safe:hover:rotate-90"
              >
                <CloseIcon />
              </button>
            </div>
            <nav aria-label="Menú principal" className="flex flex-col gap-2">
              {SECTIONS.map(([id, label], i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  style={item(i + 1)}
                  className={`menu-item flex min-h-16 items-center justify-between rounded-[22px] px-5 font-title text-[2rem] font-semibold no-underline transition-transform duration-200 hover:translate-x-1 motion-safe:animate-menu-item ${tone(i).soft} text-navy`}
                >
                  {label}
                  <span aria-hidden="true" className={`size-3 rounded-full ${tone(i).strong}`} />
                </a>
              ))}
            </nav>
            <div aria-hidden="true" className="flex justify-end pr-2">
              <Pinwheel size={64} stick={false} />
            </div>
            <div className="menu-item mt-auto flex flex-col gap-2.5 motion-safe:animate-menu-item" style={item(SECTIONS.length + 1)}>
              <a href="#reserva" onClick={(e) => goTo(e, "reserva")} className="btn min-h-14 bg-sun text-[1.05rem] text-navy">
                Reservar ahora
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/mi-reserva" className="btn min-h-14 border-2 border-white/55 font-bold text-white transition-colors hover:border-white">
                  Mi reserva
                </Link>
                <a
                  href={dirHref()}
                  target="_blank"
                  rel="noopener"
                  className="btn min-h-14 gap-2 border-2 border-white/55 font-bold text-white transition-colors hover:border-white"
                >
                  <PinIcon />
                  Cómo llegar
                </a>
              </div>
              {/* Acceso del equipo: el panel pide iniciar sesión. */}
              <Link href="/admin" className="btn min-h-12 gap-2 font-bold text-white/85 underline-offset-4 hover:underline">
                <LoginIcon size={18} />
                Acceso al panel
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

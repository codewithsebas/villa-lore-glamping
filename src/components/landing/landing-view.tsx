import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { personRatesText } from "@/lib/booking";
import { BookingProvider, BookingWidget, CabinReserveButton } from "@/components/landing/booking";
import { CenteredAnchors } from "@/components/landing/centered-anchors";
import { CopyButton } from "@/components/landing/copy-button";
import { HeroParallax, RotatingWords } from "@/components/landing/hero-motion";
import { LandingHeader } from "@/components/landing/landing-header";
import { Accordion } from "@/components/landing/accordion";
import { PhotoLightbox } from "@/components/landing/photo-lightbox";
import { Butterfly, Cloud, Fence, Heart, Hills, Landscape, Pinwheel, SectionHeading, Squiggle, tone } from "@/components/landing/decor";
import { PhotoSlot } from "@/components/site/photo-slot";
import { CabinRating } from "@/components/reviews/cabin-reviews";
import { SiteFooterView } from "@/components/site/footer-view";
import { ConsentMap } from "@/components/site/cookie-consent";
import { ArrowRightIcon, LoginIcon, LogoutIcon, PhoneIcon, PinIcon, UsersIcon, WhatsAppFabIcon, WhatsAppIcon } from "@/components/brand/icons";
import { config, type Cabin } from "@/lib/config";
import { lines, type SiteConfig, type SiteService, type SiteTexts } from "@/lib/site";
import { EXPERIENCES } from "@/lib/content";
import { faqOf } from "@/lib/faq";
import { serviceIconPath } from "@/lib/service-icons";
import { cop, dirHref, tel, wa } from "@/lib/format";

// La página de inicio, sin leer datos: la pinta app/page.tsx con lo publicado y app/vista-previa con el borrador del panel.
// Cada zona editable lleva data-zone (lib/site-preview.ts): la vista previa la usa para ir a ella y para abrir su editor.
// Diseño «finca de colores»: el cielo azul de la portada, la cerca blanca de puntas rojas, las fotos como polaroids y los
// colores de las alas y las sombrillas (components/landing/decor.tsx).

// Todas las fotos del sitio para la galería, en el orden en que aparecen en la portada (sin repetir ni marcadores vacíos).
function galleryOf(photos: Record<string, string>, cabins: Cabin[]): string[] {
  const all = [
    ...["hero-main", "hero-thumb-1", "hero-thumb-2", "hero-thumb-3", "hero-thumb-4"].map((id) => photos[id]),
    ...cabins.flatMap((c) => c.photos),
    ...EXPERIENCES.map((e) => photos[`exp-${e.id}`]),
    photos.contact,
  ];
  return [...new Set(all.filter(Boolean))];
}

// Waze (trazo simple, mismo estilo de los demás íconos).
function WazeIcon() {
  return (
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
      <path d="M7 17.2c-1.8-.2-3.4-.9-4.4-2.2 1.4-.7 2-1.9 2-3.5a7.5 7.5 0 0 1 15 0c0 3.4-3 5.5-6 6h-3.4" />
      <circle cx="8.6" cy="19" r="1.6" />
      <circle cx="15.6" cy="19" r="1.6" />
      <path d="M9.5 10h.01M14.5 10h.01M10 13c1 .8 3 .8 4 0" />
    </svg>
  );
}

// Los íconos de los servicios (Contenido del sitio → Servicios). `animated`: el trazo se dibuja al entrar en pantalla y
// otra vez al pasar el mouse (globals.css, .service-icon).
function ServiceIcon({ icon, size = 26, animated = false }: { icon: string; size?: number; animated?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none ${animated ? "service-icon" : ""}`}
    >
      <path d={serviceIconPath(icon)} pathLength={animated ? 1 : undefined} />
    </svg>
  );
}

// Una palabra del título subrayada a mano.
function Marked({ children, color = "text-sun" }: { children: string; color?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <span className="absolute inset-x-0 -bottom-[.12em]">
        <Squiggle className={color} />
      </span>
    </span>
  );
}

// Foto enmarcada como polaroid, torcida (`tilt`) y con un trozo de cinta del color `tape`.
function Polaroid({
  src,
  id,
  alt,
  aspect,
  tilt,
  tape,
  sizes,
  className = "",
  eager,
  preload,
}: {
  src?: string;
  id?: string;
  alt?: string;
  aspect: string;
  tilt: string;
  tape: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  preload?: boolean;
}) {
  return (
    <div
      className={`polaroid tilt ${className}`}
      style={{ "--tilt": tilt, "--tape": tape, "--tape-tilt": tilt.startsWith("-") ? "5deg" : "-5deg" } as CSSProperties}
    >
      <div className="relative overflow-hidden rounded-[3px] bg-sky-soft" style={{ aspectRatio: aspect }}>
        <PhotoSlot id={id} src={src} alt={alt} sizes={sizes} eager={eager} preload={preload} zoom />
      </div>
    </div>
  );
}

// Los servicios que resume la portada, por orden de interés; si el equipo los oculta, se completa con los demás.
const HERO_ICONS = ["montana", "desayuno", "restaurante", "parqueadero"];
function heroServices(services: SiteService[]) {
  const included = services.filter((s) => !s.note);
  const first = HERO_ICONS.flatMap((icon) => included.filter((s) => s.icon === icon).slice(0, 1));
  return [...first, ...included.filter((s) => !first.includes(s))].slice(0, 4);
}

// Puntos de color de los servicios de la portada (clases completas para que Tailwind las genere).
const DOTS = ["bg-sun", "bg-berry", "bg-grass", "bg-tangerine"];

const SPACE = "scroll-mt-24 py-[clamp(64px,8vw,120px)]";

// Un día en la finca, en orden: cada experiencia con el momento del día en que se vive.
const DAY = [
  { id: "vista", moment: "Al amanecer" },
  { id: "animales", moment: "En la mañana" },
  { id: "restaurante", moment: "Al mediodía" },
  { id: "sendero", moment: "En la tarde" },
  { id: "glamping", moment: "Al anochecer" },
];

// Colores de la cinta de las polaroids.
const TAPES = ["var(--color-sun)", "var(--color-berry)", "var(--color-sky)", "var(--color-grass)", "var(--color-lilac)"];

export function LandingView({
  cabins,
  site,
  photos,
  texts,
  services: allServices,
}: {
  cabins: Cabin[];
  site: SiteConfig;
  photos: Record<string, string>;
  texts: SiteTexts;
  services: SiteService[];
}) {
  const services = allServices.filter((s) => s.visible);
  // La frase resaltada del título y las que la reemplazan una tras otra (Contenido del sitio → Portada).
  const phrases = [texts.hero.highlight, ...lines(texts.hero.words)].filter(Boolean);
  const experience = (id: string) => ({ ...EXPERIENCES.find((e) => e.id === id)!, src: photos[`exp-${id}`] });
  // Muro de fotos: las fotos pequeñas de la portada y las demás de cada alojamiento y experiencia, sin repetir.
  const wall = galleryOf(photos, cabins)
    .filter((src) => src !== photos["hero-main"])
    .slice(0, 11);

  return (
    <div id="top" className="@container relative overflow-x-clip bg-cream text-navy">
      <LandingHeader />
      <CenteredAnchors />

      <main>
        <BookingProvider cabins={cabins}>
          {/* Portada: el cielo azul de la finca, el título a la izquierda, las fotos como polaroids a la derecha y, abajo,
              el potrero con su cerca. La tarjeta de reserva se monta sobre el pasto. */}
          <HeroParallax
            data-zone="hero"
            aria-label="Presentación"
            className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#2f86f0_0%,#4f9cf5_48%,#9fcdfb_100%)] text-white"
          >
            {/* Cielo: al bajar se calienta hacia el atardecer (--sp). Una nube cerca del título se aleja hacia arriba más
                rápido que la página (--sy), así nunca pasa por detrás del texto. */}
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div
                className="absolute inset-0 bg-[linear-gradient(0deg,rgb(255_168_120/.6)_0%,rgb(255_196_150/.3)_30%,transparent_62%)]"
                style={{ opacity: "var(--sp, 0)" }}
              />
              <div
                className="absolute top-[14%] left-[30%] w-[clamp(90px,9vw,150px)] max-lg:hidden"
                style={{ translate: "calc(var(--hx, 0) * -10px) calc(var(--sy, 0) * -0.35px)" }}
              >
                <Cloud className="w-full opacity-80 motion-safe:animate-drift" style={{ animationDelay: "-9s", animationDuration: "34s" }} />
              </div>
            </div>

            <div className="grid items-center gap-x-8 gap-y-12 gutter-1240 pt-[clamp(118px,13vw,150px)] pb-[clamp(270px,32vw,460px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="relative">
                {texts.hero.badge && (
                  <p className="inline-flex items-center gap-2 rounded-full bg-sky-deep/55 px-4 py-2 text-[.86rem] font-extrabold ring-1 ring-white/35 backdrop-blur-sm motion-safe:animate-rise">
                    <span aria-hidden="true" className="size-2.5 rounded-full bg-sun" />
                    {texts.hero.badge}
                  </p>
                )}
                <h1 className="mt-5 font-title text-[clamp(2.9rem,6.4cqi,5.1rem)] leading-[.98] font-semibold tracking-[-.02em] text-balance [text-shadow:0_2px_18px_rgb(23_80_160/0.35)]">
                  <span className="block [animation-delay:100ms] motion-safe:animate-rise">{texts.hero.title}</span>
                  {texts.hero.highlight && (
                    <span className="relative inline-block whitespace-nowrap text-sun">
                      {/* Los lectores de pantalla leen siempre la frase del panel; las que se alternan son decorativas. */}
                      <span className="sr-only">{texts.hero.highlight}</span>
                      <span aria-hidden="true">
                        <RotatingWords phrases={phrases} delay={420} />
                      </span>
                      <span className="absolute inset-x-0 -bottom-[.06em]">
                        <Squiggle className="text-white/85" />
                      </span>
                    </span>
                  )}
                </h1>
                <p className="mt-6 max-w-[46ch] text-[clamp(1.05rem,1.5cqi,1.2rem)] leading-relaxed text-pretty text-white/95 [animation-delay:300ms] motion-safe:animate-rise">
                  {texts.hero.description}
                </p>
                <div className="relative mt-8 flex flex-wrap gap-3 [animation-delay:400ms] motion-safe:animate-rise">
                  <a
                    href="#reserva"
                    className="btn min-h-14 bg-sun px-7 text-[1.05rem] text-navy shadow-[0_14px_28px_-16px_rgb(27_43_68/0.7)] transition-transform hover:-translate-y-0.5"
                  >
                    Reservar ahora
                    <ArrowRightIcon />
                  </a>
                  <a
                    href="#cabanas"
                    className="btn min-h-14 bg-white/16 px-7 text-[1.05rem] text-white ring-2 ring-white/60 transition-colors hover:bg-white/26"
                  >
                    Ver alojamientos
                  </a>
                </div>
                <ul aria-label="Incluido en tu estadía" className="mt-9 flex flex-wrap gap-2.5 [animation-delay:500ms] motion-safe:animate-rise">
                  {heroServices(services).map((s, i) => (
                    <li
                      key={s.id}
                      className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[.9rem] font-bold text-navy shadow-[0_8px_20px_-14px_rgb(27_43_68/0.6)]"
                    >
                      <span className={`grid size-8 place-items-center rounded-full text-white ${DOTS[i % DOTS.length]}`}>
                        <ServiceIcon icon={s.icon} size={17} />
                      </span>
                      {s.title}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Las fotos de la portada como polaroids sobre el cielo, con un molinete y una mariposa. */}
              <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[720px] min-[1400px]:-mr-[4%]">
                <Pinwheel
                  size={78}
                  className="absolute -top-6 left-[2%] z-10 max-sm:hidden"
                  colors={["var(--color-barn)", "var(--color-sun)", "var(--color-sky-deep)", "var(--color-grass)"]}
                />
                <Butterfly className="absolute top-[38%] -left-2 z-10 w-14 motion-safe:animate-bob" />
                <Butterfly
                  className="absolute top-[4%] right-[2%] z-10 w-10 motion-safe:animate-bob"
                  color="var(--color-lilac)"
                  accent="var(--color-sky)"
                  style={{ animationDelay: "-1.6s" }}
                />
                <Polaroid
                  id="hero-main"
                  src={photos["hero-main"]}
                  aspect="4/5"
                  tilt="3deg"
                  tape="var(--color-sun)"
                  sizes="(min-width: 1024px) 460px, 64vw"
                  preload
                  className="absolute top-0 right-[5%] w-[67%] motion-safe:animate-tilt-in"
                />
                <Polaroid
                  id="hero-thumb-1"
                  src={photos["hero-thumb-1"]}
                  aspect="1/1"
                  tilt="-7deg"
                  tape="var(--color-berry)"
                  sizes="(min-width: 1024px) 330px, 48vw"
                  eager
                  className="absolute bottom-0 left-0 w-[48%] [animation-delay:150ms] motion-safe:animate-tilt-in"
                />
                <Polaroid
                  id="hero-thumb-3"
                  src={photos["hero-thumb-3"]}
                  aspect="1/1"
                  tilt="8deg"
                  tape="var(--color-grass)"
                  sizes="(min-width: 1024px) 290px, 42vw"
                  eager
                  className="absolute right-0 bottom-[-5%] w-[42%] [animation-delay:300ms] motion-safe:animate-tilt-in"
                />
              </div>
            </div>

            {/* El paisaje: el nevado, el páramo, las lomas y el potrero con la cerca blanca de puntas rojas. */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10">
              <div className="relative">
                <Landscape />
                <Fence
                  id="cerca-portada"
                  className="absolute bottom-[clamp(4px,1vw,14px)] -left-12 w-[calc(100%+6rem)] max-sm:hidden"
                  style={{ translate: "calc(var(--hx, 0) * 36px) 0" }}
                />
              </div>
              {/* Pasto bajo la tarjeta de reserva: mide lo mismo que ella se monta sobre la portada, así no tapa el paisaje. */}
              <div className="h-[clamp(60px,7vw,90px)] bg-grass" />
            </div>
          </HeroParallax>

          <BookingWidget />

          {/* 1 · Un día en la finca: línea de tiempo del amanecer a la noche, con las fotos de cada experiencia. */}
          <section id="experiencias" data-zone="experiencias" aria-labelledby="experiencias-title" className={`${SPACE} gutter-1240`}>
            <SectionHeading
              id="experiencias-title"
              label="Un día en la finca"
              toneIndex={2}
              title={
                <>
                  Así se vive <Marked color="text-berry">Villa Lore</Marked>
                </>
              }
            >
              Del nevado al amanecer a la noche en el domo, sin salir de la finca.
            </SectionHeading>
            <ol className="relative mx-auto max-w-[1080px]">
              <span
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-[19px] border-l-[3px] border-dashed border-sky/35 lg:left-1/2 lg:-translate-x-1/2"
              />
              {DAY.map(({ id, moment }, i) => {
                const e = experience(id);
                const t = tone([0, 1, 3, 2, 4][i % 5]);
                const flip = i % 2 === 1;
                return (
                  <li key={id} className="reveal-on-scroll relative grid gap-6 pb-14 pl-14 last:pb-0 lg:grid-cols-2 lg:items-center lg:gap-28 lg:pb-16 lg:pl-0">
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 grid size-10 place-items-center rounded-full font-title text-[1.1rem] font-semibold text-white ring-[5px] ring-cream lg:top-1/2 lg:left-1/2 lg:size-12 lg:-translate-x-1/2 lg:-translate-y-1/2 ${t.strong}`}
                    >
                      {i + 1}
                    </span>
                    <div className={flip ? "lg:order-2" : "lg:text-right"}>
                      <p className={`text-[.84rem] font-extrabold tracking-[.06em] uppercase ${t.text}`}>{moment}</p>
                      <h3 className="mt-1 font-title text-[clamp(1.6rem,2.6cqi,2.2rem)] leading-tight font-semibold text-balance">{e.label}</h3>
                      <p className={`mt-2 max-w-[42ch] text-[1.05rem] leading-relaxed text-pretty text-on-light-muted ${flip ? "" : "lg:ml-auto"}`}>{e.text}</p>
                    </div>
                    <Polaroid
                      id={`exp-${id}`}
                      src={e.src}
                      alt={e.label}
                      aspect="4/3"
                      tilt={flip ? "-2.5deg" : "2.5deg"}
                      tape={TAPES[i % TAPES.length]}
                      sizes="(min-width: 1024px) 460px, 90vw"
                      className={`w-full max-w-[460px] ${flip ? "lg:order-1 lg:justify-self-end" : "lg:justify-self-start"}`}
                    />
                  </li>
                );
              })}
            </ol>
          </section>

          {/* 2 · Alojamientos: filas anchas sobre el azul suave, la foto grande con sus otras fotos y los datos al lado. */}
          <section id="cabanas" data-zone="cabanas" aria-labelledby="cabanas-title" className="relative scroll-mt-24 bg-sky-soft">
            <Hills className="absolute inset-x-0 -top-[clamp(39px,5.9vw,89px)] fill-sky-soft" />
            <div className="relative gutter-1240 py-[clamp(64px,8vw,120px)]">
              <Pinwheel size={70} className="absolute top-10 right-[6%] max-md:hidden" />
              <SectionHeading
                id="cabanas-title"
                label="Dónde dormir"
                toneIndex={0}
                title={
                  <>
                    ¿Dónde quieres <Marked>despertar</Marked>?
                  </>
                }
              >
                Domos, cabañas y habitaciones, todos con desayuno americano. Elige tus fechas y el precio sale al instante.
              </SectionHeading>
              <ul className="flex flex-col gap-8">
                {cabins.map((c, i) => {
                  const t = tone(i);
                  const thumbs = c.photos.slice(1, 4);
                  return (
                    <li
                      key={c.id}
                      className="reveal-on-scroll reveal-tall grid overflow-hidden rounded-[32px] bg-white shadow-[0_30px_50px_-36px_rgb(27_43_68/0.55)] ring-1 ring-navy/6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                    >
                      <div className={`flex flex-col gap-2 p-3 ${i % 2 ? "lg:order-2" : ""}`}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sky-soft">
                          <PhotoSlot
                            src={c.photos[0]}
                            alt={c.full}
                            placeholder={`Foto real: ${c.full.toLowerCase()}`}
                            sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 100vw"
                            zoom
                          />
                          {c.badge && (
                            <span
                              className={`pointer-events-none absolute top-3 left-3 rounded-full px-3.5 py-1.5 text-[.82rem] font-extrabold text-white ${t.strong}`}
                            >
                              {c.badge}
                            </span>
                          )}
                        </div>
                        {thumbs.length > 0 && (
                          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(thumbs.length, 3)}, minmax(0, 1fr))` }}>
                            {thumbs.map((src, k) => (
                              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-sky-soft">
                                <PhotoSlot src={src} alt={`${c.full}, foto ${k + 2}`} sizes="(min-width: 1024px) 210px, 32vw" zoom />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-5 px-[clamp(20px,3cqi,44px)] pt-4 pb-[clamp(22px,3cqi,40px)] lg:pt-[clamp(22px,3cqi,40px)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[.85rem] font-extrabold ${t.soft} ${t.text}`}>
                            <UsersIcon size={16} />
                            Hasta {c.max} {c.max === 1 ? "persona" : "personas"}
                          </span>
                          <span className="rounded-full bg-sun-soft px-3 py-1.5 text-[.85rem] font-extrabold text-navy">Desayuno incluido</span>
                        </div>
                        <div>
                          <h3 className="font-title text-[clamp(1.7rem,2.8cqi,2.3rem)] leading-tight font-semibold">{c.full}</h3>
                          <CabinRating cabinId={c.id} name={c.full} />
                          {c.description && <p className="mt-2 text-[1.02rem] leading-relaxed text-pretty text-on-light-muted">{c.description}</p>}
                        </div>
                        {c.features.length > 0 && (
                          <ul aria-label={`Características de ${c.full}`} className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
                            {c.features.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-[.95rem] font-bold">
                                <span aria-hidden="true" className={`mt-[.45em] size-2 flex-none rounded-full ${t.strong}`} />
                                {f}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 rounded-[24px] bg-cream px-5 py-4">
                          <div>
                            <p className="text-[.8rem] font-extrabold tracking-[.05em] text-on-light-muted uppercase">Desde</p>
                            <p className="font-title text-[1.9rem] leading-none font-semibold tabular-nums">
                              {cop(c.couple)} <span className="font-body text-[.95rem] font-bold text-on-light-muted">la noche</span>
                            </p>
                            <p className="mt-1.5 max-w-[34ch] text-[.86rem] leading-snug text-on-light-muted">
                              {c.tiers
                                ? `${personRatesText(c.tiers)}.`
                                : c.extra
                                  ? `En pareja. Persona adicional: ${cop(c.extra)} por noche, hasta ${c.max}.`
                                  : `Para ${c.max === 1 ? "1 persona" : `hasta ${c.max} personas`}.`}
                            </p>
                          </div>
                          <CabinReserveButton cabin={c.id} />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Hills className="absolute inset-x-0 -bottom-[clamp(39px,5.9vw,89px)] rotate-180 fill-sky-soft" />
          </section>
        </BookingProvider>

        {/* 3 · Rincones para tu foto: muro de polaroids del sendero y la finca, con la invitación a celebrar entre ellas. */}
        <section id="fotos" aria-labelledby="fotos-title" className={`${SPACE} gutter-1240 pt-[clamp(110px,13vw,190px)]`}>
          <SectionHeading
            id="fotos-title"
            label="Rincones para tu foto"
            toneIndex={4}
            title={
              <>
                Trae la cámara <Marked color="text-lilac">cargada</Marked>
              </>
            }
          >
            Alas, corazones, mariposas y molinetes, con el nevado de fondo. Toca una foto para verla en grande.
          </SectionHeading>
          <ul className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-7 [&>li]:break-inside-avoid">
            {wall.map((src, i) => (
              <Fragment key={src}>
                {i === 3 && (
                  <li className="reveal-on-scroll relative isolate overflow-hidden rounded-[28px] bg-berry-deep px-6 py-7 text-white max-lg:[column-span:all]">
                    <div aria-hidden="true" className="absolute inset-0 -z-10">
                      <Heart className="absolute top-3 right-3 w-9 rotate-[-14deg] text-berry" />
                      <Heart className="absolute bottom-4 left-3 w-7 rotate-[8deg] text-sun/60" />
                    </div>
                    <p className="w-fit rounded-full bg-white/18 px-3 py-1 text-[.74rem] font-extrabold tracking-[.06em] uppercase">Celebra aquí</p>
                    <h3 className="mt-3 font-title text-[1.6rem] leading-[1.05] font-semibold text-balance">¿Aniversario, cumpleaños o pedida de mano?</h3>
                    <p className="mt-2 text-[.95rem] leading-snug text-white/90">
                      Decoramos tu alojamiento y el sendero de corazones pone el resto. Se pide al reservar, con valor adicional.
                    </p>
                    <Link
                      href="/reservar?deco=1"
                      className="btn mt-4 min-h-12 bg-white px-5 text-[.95rem] whitespace-nowrap text-berry-deep transition-transform hover:-translate-y-0.5"
                    >
                      Reservar con decoración
                      <ArrowRightIcon />
                    </Link>
                  </li>
                )}
                <li className="px-1.5 pt-3">
                  <Polaroid
                    src={src}
                    alt={`Foto ${i + 1} de Villa Lore`}
                    aspect={["4/5", "1/1", "3/4", "4/3"][i % 4]}
                    tilt={["-3deg", "2.5deg", "-1.5deg", "3.5deg"][i % 4]}
                    tape={TAPES[i % TAPES.length]}
                    sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                  />
                </li>
              </Fragment>
            ))}
          </ul>
        </section>

        {/* 4 · Planea tu visita: a la izquierda los horarios y lo que hay en la finca; a la derecha políticas y preguntas. */}
        <section id="antes-de-venir" aria-labelledby="pol-title" className="relative scroll-mt-24 bg-sun-soft">
          <Hills className="absolute inset-x-0 -top-[clamp(39px,5.9vw,89px)] fill-sun-soft" />
          <div className="grid items-start gap-x-14 gap-y-10 gutter-1240 py-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]">
            <div className="flex flex-col gap-5 lg:sticky lg:top-28">
              <SectionHeading id="pol-title" label="Planea tu visita" toneIndex={2} align="start" title="Antes de empacar">
                Horarios, lo que encuentras en la finca y las reglas de la casa.
              </SectionHeading>
              <dl data-zone="horarios" className="-mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Llegada", site.checkIn, <LoginIcon key="i" size={22} />, "bg-sun text-navy"],
                  ["Salida", site.checkOut, <LogoutIcon key="o" size={22} />, "bg-grass-deep text-white"],
                ].map(([label, value, icon, badge]) => (
                  <div key={label as string} className="flex items-center gap-3 rounded-[22px] bg-white px-4 py-3.5 ring-1 ring-navy/6">
                    <span aria-hidden="true" className={`grid size-11 flex-none place-items-center rounded-full ${badge}`}>
                      {icon}
                    </span>
                    <div>
                      <dt className="text-[.78rem] font-extrabold tracking-[.05em] uppercase opacity-70">{label}</dt>
                      <dd className="font-title text-[1.15rem] leading-tight font-semibold">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div id="servicios" data-zone="servicios" className="scroll-mt-28 rounded-[28px] bg-white p-5 ring-1 ring-navy/6 sm:p-6">
                <h3 className="font-title text-[1.35rem] font-semibold">En la finca encuentras</h3>
                <ul className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2">
                  {services.map((s, i) => {
                    const t = tone(i);
                    return (
                      <li key={s.id} className="flex items-center gap-3 text-[.95rem] leading-snug font-bold">
                        <span className={`grid size-9 flex-none place-items-center rounded-[12px] ${t.soft} ${t.text}`}>
                          <ServiceIcon icon={s.icon} size={19} />
                        </span>
                        <span>
                          {s.title}
                          {s.note && (
                            <span className="ml-1.5 rounded-full bg-sun px-2 py-0.5 align-middle text-[.72rem] font-extrabold text-navy">{s.note}</span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-10">
              <div data-zone="politicas">
                <h3 className="mb-4 font-title text-[1.5rem] font-semibold">Reglas de la casa</h3>
                <Accordion id="pol" items={site.policies} auto />
              </div>
              <div id="preguntas" className="scroll-mt-28">
                <h3 className="mb-4 font-title text-[1.5rem] font-semibold">Lo que más nos preguntan</h3>
                <Accordion id="faq" items={faqOf({ site, texts, services, cabins })} />
              </div>
            </div>
          </div>
          <Hills className="absolute inset-x-0 -bottom-[clamp(39px,5.9vw,89px)] rotate-180 fill-sun-soft" />
        </section>

        {/* 5 · Cómo llegar: el mapa grande con la dirección encima y, al lado, cómo escribirnos. */}
        <section id="ubicacion" data-zone="ubicacion" aria-labelledby="ubicacion-title" className={`${SPACE} gutter-1240 pt-[clamp(110px,13vw,190px)]`}>
          <SectionHeading
            id="ubicacion-title"
            label="Cómo llegar"
            toneIndex={0}
            title={
              <>
                Te esperamos frente al <Marked>nevado</Marked>
              </>
            }
          >
            {texts.location.note || "En la vía al Nevado del Ruiz, en Murillo, Tolima."}
          </SectionHeading>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <div className="reveal-on-scroll reveal-tall relative flex min-h-[420px] flex-col overflow-hidden rounded-[32px] bg-sky-soft ring-1 ring-navy/6">
              <ConsentMap
                title={`Mapa de ubicación de ${config.name}`}
                src={`https://maps.google.com/maps?q=${config.lat},${config.lng}&z=14&output=embed`}
                className="block min-h-[300px] w-full flex-1"
              />
              <div className="flex flex-col gap-4 bg-white p-[clamp(18px,2.4cqi,28px)] md:absolute md:bottom-4 md:left-4 md:max-w-[440px] md:rounded-[24px] md:shadow-[0_20px_40px_-24px_rgb(27_43_68/0.6)]">
                <p className="flex items-start gap-2 font-bold">
                  <PinIcon size={18} className="mt-0.5 flex-none text-barn" />
                  {config.address}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a href={dirHref()} target="_blank" rel="noopener" className="btn btn-cta min-h-12 gap-2 px-5">
                    Google Maps
                    <ArrowRightIcon />
                  </a>
                  <a
                    href={`https://waze.com/ul?ll=${config.lat},${config.lng}&navigate=yes`}
                    target="_blank"
                    rel="noopener"
                    className="btn min-h-12 gap-2 bg-sky-soft px-5 text-sky-deep"
                  >
                    <WazeIcon />
                    Waze
                  </a>
                  <CopyButton
                    text={config.address}
                    label="Copiar dirección"
                    className="btn min-h-12 gap-2 px-3 font-bold text-navy underline-offset-4 hover:underline"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div id="contacto" data-zone="contacto" className="scroll-mt-28 rounded-[32px] bg-grass-soft p-[clamp(22px,3cqi,34px)] ring-1 ring-grass/15">
                <h3 className="font-title text-[1.6rem] leading-tight font-semibold">¿Te ayudamos a planear?</h3>
                <p className="mt-2 leading-relaxed text-on-light-muted">Escríbenos para fechas, grupos, celebraciones o indicaciones de la vía.</p>
                <a
                  href={wa(site.whatsapp, "Hola, quiero información para visitar Villa Lore.")}
                  target="_blank"
                  rel="noopener"
                  className="btn mt-5 min-h-14 w-full gap-2.5 bg-grass-deep px-6 text-white transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon size={20} />
                  Escribir por WhatsApp
                </a>
                <ul className="mt-4 flex flex-col">
                  {site.phones.map((p) => (
                    <li key={p}>
                      <a
                        href={tel(p)}
                        className="flex min-h-12 items-center gap-3.5 text-[1.05rem] font-extrabold tabular-nums underline-offset-4 hover:underline"
                      >
                        <span className="grid size-9 place-items-center rounded-full bg-white text-grass-deep">
                          <PhoneIcon size={17} />
                        </span>
                        {p}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <Polaroid
                id="contact"
                src={photos.contact}
                alt="La finca Villa Lore"
                aspect="4/3"
                tilt="-2deg"
                tape="var(--color-sky)"
                sizes="(min-width: 1024px) 420px, 90vw"
                className="mx-auto w-full max-w-[440px]"
              />
            </div>
          </div>
        </section>
      </main>
      <PhotoLightbox photos={galleryOf(photos, cabins)} />

      <SiteFooterView c={site} texts={texts} />

      <a
        href={wa(site.whatsapp)}
        target="_blank"
        rel="noopener"
        aria-label="Escribir por WhatsApp"
        className="fixed right-5 bottom-5 z-40 grid size-[60px] place-items-center rounded-full bg-grass text-white shadow-[0_16px_30px_-14px_rgb(27_43_68/0.7)] ring-4 ring-white transition-transform hover:scale-106"
      >
        <WhatsAppFabIcon size={26} />
      </a>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";

// Piezas decorativas de Villa Lore, sacadas de la finca: la cerca blanca de puntas rojas, la franja de colores de las
// alas y las sombrillas, los molinetes, las nubes, las mariposas y los corazones del sendero. Todas son decorativas
// (aria-hidden) y lo que se mueve respeta «reducir movimiento».

// Los colores de la finca, en el orden de las sombrillas. Lo usan la franja y los detalles que rotan de color.
export const RAINBOW = ["var(--color-barn)", "var(--color-tangerine)", "var(--color-sun)", "var(--color-grass)", "var(--color-sky)", "var(--color-lilac)"];

// Tonos para tarjetas y etiquetas que cambian de color una tras otra: fondo suave, color fuerte y texto sobre el fuerte.
export const TONES = [
  { soft: "bg-sky-soft", strong: "bg-sky-deep", text: "text-sky-deep", ring: "ring-sky/30" },
  { soft: "bg-berry-soft", strong: "bg-berry-deep", text: "text-berry-deep", ring: "ring-berry/30" },
  { soft: "bg-grass-soft", strong: "bg-grass-deep", text: "text-grass-deep", ring: "ring-grass/30" },
  { soft: "bg-sun-soft", strong: "bg-barn-deep", text: "text-barn-deep", ring: "ring-sun/40" },
  { soft: "bg-lilac-soft", strong: "bg-lilac-deep", text: "text-lilac-deep", ring: "ring-lilac/30" },
  { soft: "bg-tangerine-soft", strong: "bg-barn-deep", text: "text-barn-deep", ring: "ring-tangerine/30" },
] as const;
export const tone = (i: number) => TONES[i % TONES.length];

// Franja de seis colores, como las sombrillas del restaurante.
export function RainbowStripe({ className = "h-2" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex overflow-hidden ${className}`}>
      {RAINBOW.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </span>
  );
}

// La cerca de la finca: postes blancos con la punta roja y dos travesaños. Se repite a lo ancho.
// `className` debe dar el ancho (w-full u otro).
export function Fence({ className = "w-full", id = "cerca", style }: { className?: string; id?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none block ${className}`} style={style} height="56" preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="46" height="56" patternUnits="userSpaceOnUse">
          <rect y="20" width="46" height="7" rx="2" fill="#fff" />
          <rect y="38" width="46" height="7" rx="2" fill="#fff" />
          <rect x="17" y="8" width="12" height="48" rx="2" fill="#fff" />
          <path d="M17 8h12v9H17z" fill="var(--color-barn)" />
          <rect x="17" y="20" width="3" height="36" fill="#000" opacity=".06" />
        </pattern>
      </defs>
      <rect width="100%" height="56" fill={`url(#${id})`} />
    </svg>
  );
}

// Lomas del potrero: el borde de una sección que termina en verde (o en el color que se le dé con `className`). Dos
// crestas: la de atrás, del mismo color más claro, da profundidad.
export function Hills({ className = "fill-grass" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[clamp(40px,6vw,90px)] w-full ${className}`}
    >
      <path opacity=".42" d="M0 90V36C90 20 190 8 300 20s210 36 330 30 190-40 320-42 220 34 330 30 120-14 160-18V90z" />
      <path d="M0 90V56C110 30 230 18 360 30c140 13 230 50 380 44 150-6 240-46 390-48 130-2 230 24 310 36V90z" />
    </svg>
  );
}

// Árbol redondo de las lomas (copa con su luz y su sombra).
function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="-6" width="4" height="10" rx="1" fill="#6b4a33" />
      <circle cy="-16" r="13" fill="#2f7d43" />
      <circle cx="-4" cy="-20" r="6" fill="#3f9a55" />
      <circle cx="5" cy="-12" r="7" fill="#276a39" opacity=".7" />
    </g>
  );
}

// Flores del potrero.
const FLOWERS: [number, number, string][] = [
  [70, 274, "#ffc531"],
  [160, 266, "#fff"],
  [238, 280, "#ec4f93"],
  [330, 262, "#ffc531"],
  [420, 276, "#fff"],
  [520, 270, "#ec4f93"],
  [610, 284, "#ffc531"],
  [700, 272, "#fff"],
  [980, 268, "#ffc531"],
  [1070, 280, "#ec4f93"],
  [1150, 262, "#fff"],
  [1240, 276, "#ffc531"],
  [1320, 266, "#ec4f93"],
  [1400, 280, "#fff"],
];

// Poni de perfil mirando a la derecha, con los cascos en (0, 0). Las patas, la cabeza y la cola llevan clases para
// animarlos (globals.css, .pony-*): `walking` mueve las patas y cabecea; `grazing` baja la cabeza al pasto.
function Pony({ coat, patch, mane, mode }: { coat: string; patch?: string; mane: string; mode: "walking" | "grazing" }) {
  const leg = (x: number, cls: string, near: boolean) => (
    <g className={`pony-leg ${cls}`}>
      <rect x={x} y="-21" width="4.6" height="19" rx="2.2" fill={coat} />
      {!near && <rect x={x} y="-21" width="4.6" height="19" rx="2.2" fill="#000" opacity=".16" />}
      <rect x={x - 0.3} y="-4" width="5.2" height="4" rx="1.4" fill="#3b2a20" />
    </g>
  );
  return (
    <g className={`pony pony-${mode}`}>
      <path className="pony-tail" d="M-19-33c-7 2-11 9-11 18 0 4 1 7 4 9 0-8 2-15 8-21z" fill={mane} />
      {leg(-15, "pony-leg-a", false)}
      {leg(9, "pony-leg-b", false)}
      <ellipse cx="0" cy="-28" rx="21" ry="11.5" fill={coat} />
      {patch && (
        <>
          <path d="M-14-36c6-5 14-3 15 3s-5 10-12 9-7-8-3-12z" fill={patch} />
          <path d="M6-21c3-5 9-6 12-2 1 3-2 6-6 6s-7-1-6-4z" fill={patch} />
        </>
      )}
      {leg(-10, "pony-leg-b", true)}
      {leg(14, "pony-leg-a", true)}
      <g className="pony-head">
        <path d="M10-34 20-53l9 3-10 23z" fill={coat} />
        <path d="M10-36 19-55l4 1-9 20z" fill={mane} />
        <path d="M19-55c5-3 12-1 15 6l2 6c1 3-1 5-4 5h-4c-4 0-7-3-8-7z" fill={coat} />
        <path d="M21-55l1-6 4 5z" fill={coat} />
        <path d="M18-56c2-3 6-4 8-2-2 0-5 1-6 4z" fill={mane} />
        <circle cx="27" cy="-50" r="1.4" fill="#1b2b44" />
        <circle cx="34" cy="-43" r="1" fill="#3b2a20" opacity=".55" />
      </g>
    </g>
  );
}

// Nube con volumen: blanca, con la base en sombra azul y un brillo arriba. Mide unos 200×90 a escala 1.
function CloudShape({ fill = "#fff", shade = "#d9e7fb" }: { fill?: string; shade?: string }) {
  return (
    <>
      <path d="M40 82h126a30 30 0 0 0 2-60 38 38 0 0 0-70-6 28 28 0 0 0-46 22A22 22 0 0 0 40 82z" fill={fill} />
      <path d="M22 70c4 8 10 12 18 12h126c13 0 23-5 27-14-14 6-30 7-44 4-20 6-44 6-62 0-20 6-46 5-65-2z" fill={shade} />
      <ellipse cx="96" cy="26" rx="18" ry="8" fill="#fff" opacity=".7" />
    </>
  );
}

// Nube que cruza el cielo de izquierda a derecha sin fin. Empieza donde se dibuja (x, y): el retraso negativo la pone
// en su punto del recorrido; con movimiento reducido se queda ahí, quieta.
const DRIFT_FROM = -280;
const DRIFT_TO = 1720;
function DriftCloud({
  x,
  y,
  s = 1,
  seconds,
  opacity = 1,
  flat = false,
  fill,
  shade,
}: {
  x: number;
  y: number;
  s?: number;
  seconds: number;
  opacity?: number;
  flat?: boolean;
  fill?: string;
  shade?: string;
}) {
  const delay = -((x - DRIFT_FROM) / (DRIFT_TO - DRIFT_FROM)) * seconds;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <g className="sky-drift" style={{ "--x0": x, animationDuration: `${seconds}s`, animationDelay: `${delay}s` } as CSSProperties}>
        <g transform={`scale(${s} ${flat ? s * 0.55 : s})`}>
          <CloudShape fill={fill} shade={shade} />
        </g>
      </g>
    </g>
  );
}

// Pájaro visto de frente, como se ven a lo lejos: cuerpo y dos alas que aletean desde el hombro (la derecha es la
// izquierda reflejada). Aletea en ráfagas y planea, subiendo un poco al aletear y bajando al planear (globals.css,
// .bird-*); `delay` desfasa a cada uno para que la bandada no se mueva en bloque.
function Bird({ x, y, s, delay, color }: { x: number; y: number; s: number; delay: number; color: string }) {
  const wing = <path className="bird-wing" d="M0-.5C-3-6-9-7.5-14.5-4.5-12-4-10-3.4-8.6-2.6-6.4-1.6-3.6-.2 0 1.6z" fill={color} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="bird-bob" style={{ "--bird-delay": `${delay}s` } as CSSProperties}>
        {wing}
        <g transform="scale(-1 1)">{wing}</g>
        <ellipse cx="0" cy=".6" rx="1.9" ry="2.8" fill={color} />
        <circle cx="0" cy="-2" r="1.5" fill={color} />
      </g>
    </g>
  );
}

// Bandada que cruza el cielo en V suelta, ondulando de arriba abajo mientras avanza. Los más lejanos, más claros.
function Birds({ x, y, seconds, count = 4 }: { x: number; y: number; seconds: number; count?: number }) {
  const delay = -((x - DRIFT_FROM) / (DRIFT_TO - DRIFT_FROM)) * seconds;
  const flock: [number, number, number, number, string][] = [
    [0, 0, 1, 0, "#24446f"],
    [-26, -10, 0.82, -0.55, "#335a8a"],
    [-24, 12, 0.86, -1.1, "#2e5282"],
    [-50, -18, 0.66, -0.3, "#4a72a3"],
    [-48, 22, 0.7, -1.4, "#4a72a3"],
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sky-drift" style={{ "--x0": x, animationDuration: `${seconds}s`, animationDelay: `${delay}s` } as CSSProperties}>
        <g className="flock-wave" style={{ animationDelay: `${delay / 3}s` }}>
          <g transform="scale(1.3)">
            {flock.slice(0, count).map(([bx, by, bs, bd, c], i) => (
              <Bird key={i} x={bx} y={by} s={bs} delay={bd} color={c} />
            ))}
          </g>
        </g>
      </g>
    </g>
  );
}

// El paisaje de la portada en capas, de atrás hacia adelante: el cielo con el sol, nubes lejanas y pájaros; el Nevado
// del Ruiz (con su fumarola, y al bajar se acerca un poco y la nieve se tiñe de rosado, como al atardecer); nubes que le
// cruzan por la cintura; la neblina del valle; el páramo; las lomas con árboles, el domo y los ponis (uno camina y dos
// pastan); y el potrero con flores. Cada capa baja a su ritmo al hacer scroll (--sp, que pone HeroParallax), una parte
// de su propio alto, y se corre de lado con el mouse (--hx): la lejana se mueve menos, como en la distancia. Todas
// comparten el dibujo de 1440×380 (80 de cielo arriba) y se recortan por los lados en pantallas angostas; los rellenos
// siguen más allá de los bordes para que, al moverse, ninguna capa deje ver un borde.
const LAYER = "pointer-events-none absolute inset-0 h-full w-full overflow-visible will-change-transform";
const depth = (k: number, m: number, extra: CSSProperties = {}): CSSProperties => ({
  translate: `calc(var(--hx, 0) * ${m}px) calc(var(--sp, 0) * ${k * 100}%)`,
  ...extra,
});

export function Landscape({ className = "" }: { className?: string }) {
  const svg = { "aria-hidden": true, viewBox: "0 -80 1440 380", preserveAspectRatio: "xMidYMax slice" } as const;
  const snow =
    "M478 112c27-16 42-20 62-18 20-8 45-6 60-2 20-2 40 4 60 14 12 7 24 15 34 23l-18-3-12 14-16-12-18 18-18-18-16 14-16-16-18 14-16-16-18 14-16-16-18 10z";
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-[clamp(200px,29vw,430px)] w-full ${className}`}>
      {/* Cielo: el sol detrás del nevado, nubes lejanas y pájaros. */}
      <svg {...svg} className={LAYER} style={depth(0.4, 4)}>
        <defs>
          <radialGradient id="vl-sun">
            <stop offset="0" stopColor="#fff8d9" stopOpacity=".95" />
            <stop offset=".25" stopColor="#ffeeb0" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffe7a3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="880" cy="30" r="260" fill="url(#vl-sun)" />
        <circle cx="880" cy="30" r="34" fill="#fff6cf" />
        <DriftCloud x={120} y={-50} s={0.55} seconds={150} opacity={0.75} />
        <DriftCloud x={1010} y={-62} s={0.45} seconds={170} opacity={0.7} />
        <DriftCloud x={1260} y={10} s={0.6} seconds={140} opacity={0.8} />
        <Birds x={980} y={-14} seconds={58} />
        <Birds x={300} y={18} seconds={72} count={3} />
      </svg>
      {/* Nevado: fumarola, cuerpo, ladera en sombra, nieve y el rosado del atardecer sobre la nieve. */}
      <svg {...svg} className={LAYER} style={depth(0.3, 8, { scale: "calc(1 + var(--sp, 0) * .07)", transformOrigin: "42% 78%" })}>
        <g fill="#fff" opacity=".6">
          <circle className="smoke-puff" cx="574" cy="74" r="11" />
          <circle className="smoke-puff" style={{ animationDelay: "-2s" }} cx="590" cy="62" r="14" />
          <circle className="smoke-puff" style={{ animationDelay: "-4s" }} cx="612" cy="54" r="10" />
        </g>
        <path d="M250 240C340 204 420 144 480 110c25-14 40-18 60-16 20-8 45-6 60-2 20-2 40 4 60 14 60 34 140 94 240 134v300H250z" fill="#c9dbf3" />
        <path d="M600 92c20-2 40 4 60 14 60 34 140 94 240 134v300H640V240c10-50-10-100-40-148z" fill="#adc6e8" />
        <path d={snow} fill="#fff" />
        <path d="M600 92c20-2 40 4 60 14 12 7 24 15 34 23l-18-3-12 14-16-12-18 18-18-18-12 10c4-18-2-34 0-46z" fill="#e3eefb" />
        <path d={snow} fill="#ffb3a7" style={{ opacity: "calc(var(--sp, 0) * .55)" }} />
      </svg>
      {/* Nubes que cruzan por la cintura del nevado (a eso de las 8 lo esconden). */}
      <svg {...svg} className={LAYER} style={depth(0.26, 11)}>
        <DriftCloud x={110} y={150} s={0.6} seconds={95} opacity={0.9} />
        <DriftCloud x={900} y={160} s={0.7} seconds={110} opacity={0.88} />
        <DriftCloud x={1220} y={128} s={0.6} seconds={100} opacity={0.9} />
      </svg>
      {/* Neblina del valle: una franja suave y bancos bajos que se arrastran despacio. */}
      <svg {...svg} className={LAYER} style={depth(0.22, 13)}>
        <defs>
          <linearGradient id="vl-mist" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".55" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="-160" y="168" width="1760" height="50" fill="url(#vl-mist)" />
        <DriftCloud x={200} y={170} s={1.4} seconds={130} opacity={0.55} flat />
        <DriftCloud x={980} y={176} s={1.6} seconds={150} opacity={0.5} flat />
      </svg>
      {/* Páramo */}
      <svg {...svg} className={LAYER} style={depth(0.17, 16)}>
        <path
          d="M-160 214L0 204c90-30 170-36 260-20 80 14 140-6 210-12 90-8 170 16 250 20 100 6 180-30 280-32s180 26 270 22c80-4 130-14 170-10l160 8v400H-160z"
          fill="#86bfa3"
        />
        <path d="M0 204c90-30 170-36 260-20 80 14 140-6 210-12" fill="none" stroke="#a3d3b9" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {/* Lomas del medio: surcos, árboles, el domo y los ponis. */}
      <svg {...svg} className={LAYER} style={depth(0.1, 22)}>
        <path
          d="M-160 246L0 236c120-32 230-36 340-18 90 14 160 8 240-6 100-16 200-2 280 14 80 14 160-8 250-18 110-12 220 6 330 18l160 14v400H-160z"
          fill="#5fb56c"
        />
        <g fill="none" stroke="#52a85f" strokeWidth="3" strokeLinecap="round">
          <path d="M120 236c60-14 120-16 180-8" />
          <path d="M100 250c70-16 140-18 210-8" />
          <path d="M1180 220c60-6 120 0 180 10" />
          <path d="M1160 234c70-6 140 2 210 14" />
        </g>
        <Tree x={300} y={222} />
        <Tree x={326} y={226} s={0.8} />
        <Tree x={78} y={238} s={0.9} />
        <Tree x={880} y={230} s={0.85} />
        <Tree x={1196} y={210} />
        <Tree x={1222} y={214} s={0.75} />
        <g>
          <rect x="1036" y="212" width="48" height="5" rx="2" fill="#8a5a3c" />
          <path d="M1040 212a20 20 0 0 1 40 0z" fill="#fff" />
          <path d="M1042 205h36M1048 197l12 15 12-15M1060 192v20" fill="none" stroke="#9fb3cc" strokeWidth="1.4" />
        </g>
        {/* Poni que camina por la hondonada, de ida y vuelta (la ruta sigue la curva de la loma). */}
        <g transform="translate(392 228)">
          <g className="pony-route">
            <g transform="scale(1.05)">
              <g className="pony-turn">
                <Pony mode="walking" coat="#f7f1e8" patch="#a0643a" mane="#7a4a2b" />
              </g>
            </g>
          </g>
        </g>
        {/* Dos ponis pastando en la cima: uno castaño y su potrillo. */}
        <g transform="translate(684 209) scale(1.1)">
          <Pony mode="grazing" coat="#b8733f" mane="#4a2c1a" />
        </g>
        <g transform="translate(756 213) scale(-.75 .75)" className="pony-foal">
          <Pony mode="grazing" coat="#efe6da" patch="#8c8f96" mane="#6b6f78" />
        </g>
      </svg>
      {/* Potrero de adelante: luz en el borde y flores. */}
      <svg {...svg} className={LAYER} style={depth(0.04, 30)}>
        <path d="M-160 272L0 264c150-24 300-26 470-12 150 12 290 12 430-2 160-16 340-12 540 8l160 8v400H-160z" fill="#3a9a52" />
        <path d="M0 264c150-24 300-26 470-12 150 12 290 12 430-2 160-16 340-12 540 8" fill="none" stroke="#5cbb6c" strokeWidth="4" strokeLinecap="round" />
        {FLOWERS.map(([x, y, c]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" fill={c} />
        ))}
      </svg>
    </div>
  );
}

// Luciérnaga: un punto que se enciende y se apaga mientras flota (globals.css, .firefly).
function Firefly({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="firefly" style={{ animationDelay: `${delay}s` }}>
        <circle r="7" fill="url(#vl-firefly)" />
        <circle r="1.8" fill="#fff8c4" />
      </g>
    </g>
  );
}

const FIREFLIES: [number, number, number][] = [
  [130, 352, 0],
  [260, 338, -1.3],
  [410, 360, -2.4],
  [560, 344, -0.7],
  [700, 356, -3.1],
  [860, 340, -1.8],
  [990, 362, -2.9],
  [1120, 346, -0.4],
  [1250, 358, -2.1],
  [1370, 342, -3.6],
];

// El paisaje del pie de página: el mismo lugar al atardecer, para cerrar el día. El cielo baja de crema (se funde con
// la página) a durazno y rosa; el sol se oculta detrás de las lomas a medida que se llega al final; el nevado con la nieve
// encendida, nubes rosadas y pájaros; el domo con la luz prendida, los ponis pastando y luciérnagas sobre el potrero, que
// termina en el verde del pie. Cada capa se mueve a su ritmo con el scroll (--fp, que pone ParallaxScene: en 1 todo está
// en su lugar) y con el mouse (--hx). El borde de arriba se desvanece hacia la página: lo que el parallax sube (el halo
// del sol, una nube) nunca queda cortado en línea recta.
const dusk = (k: number, m: number): CSSProperties => ({
  translate: `calc(var(--hx, 0) * ${m}px) calc((var(--fp, 1) - 1) * ${k * 100}%)`,
});

export function FooterLandscape() {
  const svg = { "aria-hidden": true, viewBox: "0 0 1440 400", preserveAspectRatio: "xMidYMax slice" } as const;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[clamp(185px,30vw,420px)] w-full overflow-hidden bg-[linear-gradient(180deg,var(--color-cream)_0%,#ffe9c9_26%,#ffcfa8_58%,#f8ab9c_100%)] [mask-image:linear-gradient(to_bottom,transparent,#000_26%)]"
    >
      {/* Sol que se pone. */}
      <svg {...svg} className={LAYER} style={dusk(0.3, 3)}>
        <defs>
          <radialGradient id="vl-dusk-sun">
            <stop offset="0" stopColor="#fff2b8" stopOpacity=".95" />
            <stop offset=".3" stopColor="#ffd27a" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffb27a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="1060" cy="262" rx="300" ry="150" fill="url(#vl-dusk-sun)" />
        <circle cx="1060" cy="262" r="50" fill="#ffd56b" />
        <circle cx="1060" cy="262" r="38" fill="#ffe597" />
      </svg>
      {/* Nubes altas y pájaros. */}
      <svg {...svg} className={LAYER} style={dusk(0.3, 5)}>
        <DriftCloud x={160} y={96} s={0.6} seconds={160} opacity={0.9} fill="#fff4ee" shade="#f6c6cb" />
        <DriftCloud x={760} y={112} s={0.5} seconds={180} opacity={0.85} fill="#fff4ee" shade="#f6c6cb" />
        <DriftCloud x={1230} y={84} s={0.65} seconds={150} opacity={0.9} fill="#fff4ee" shade="#f6c6cb" />
        <Birds x={620} y={140} seconds={64} />
      </svg>
      {/* Nevado con la nieve encendida por el atardecer. */}
      <svg {...svg} className={LAYER} style={dusk(0.34, 8)}>
        <path d="M80 330C170 290 240 230 300 196c20-12 34-16 50-14 18-7 40-5 54-2 18-2 34 4 52 12 54 32 140 92 264 138v400H80z" fill="#bba8d9" />
        <path d="M404 180c18-2 34 4 52 12 54 32 140 92 264 138v400H460V330c10-50-20-100-56-150z" fill="#a08dc9" />
        <path
          d="M298 198c22-13 36-17 52-16 18-7 40-5 54-2 18-2 34 4 52 12 10 6 20 12 28 18l-16-2-10 12-14-10-16 16-16-16-14 12-14-14-16 12-14-14-16 12-14-14-14 8z"
          fill="#ffe1d3"
        />
        <path d="M404 180c18-2 34 4 52 12 10 6 20 12 28 18l-16-2-10 12-14-10-16 16-16-16-10 8c4-14-2-28 2-40z" fill="#f6c3c4" />
      </svg>
      {/* Nubes bajas, rosadas. */}
      <svg {...svg} className={LAYER} style={dusk(0.27, 11)}>
        <DriftCloud x={40} y={236} s={0.7} seconds={105} opacity={0.85} fill="#ffeee9" shade="#f3bcc4" />
        <DriftCloud x={640} y={250} s={0.6} seconds={120} opacity={0.8} fill="#ffeee9" shade="#f3bcc4" />
        <DriftCloud x={1280} y={226} s={0.75} seconds={110} opacity={0.85} fill="#ffeee9" shade="#f3bcc4" />
      </svg>
      {/* Páramo */}
      <svg {...svg} className={LAYER} style={dusk(0.19, 15)}>
        <path
          d="M-160 300L0 292c100-26 200-30 300-14 90 14 160-4 240-12 100-10 200 14 280 20 110 8 200-26 300-28s170 20 320 18l160 6v400H-160z"
          fill="#7f9f8a"
        />
        <path d="M0 292c100-26 200-30 300-14 90 14 160-4 240-12" fill="none" stroke="#a3bba5" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {/* Lomas: árboles, el domo con la luz prendida y los ponis pastando. */}
      <svg {...svg} className={LAYER} style={dusk(0.1, 22)}>
        <defs>
          <radialGradient id="vl-warm">
            <stop offset="0" stopColor="#ffe08a" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffd06a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vl-firefly">
            <stop offset="0" stopColor="#fff6a8" stopOpacity=".95" />
            <stop offset="1" stopColor="#ffe66a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M-160 334L0 326c120-30 240-34 360-16 100 14 180 6 260-8 110-18 220-2 300 14 90 16 170-6 260-16 120-12 200 6 260 16l160 12v400H-160z"
          fill="#3d8550"
        />
        <Tree x={150} y={304} />
        <Tree x={176} y={303} s={0.8} />
        <Tree x={980} y={324} s={0.9} />
        <Tree x={1300} y={299} />
        <Tree x={1325} y={301} s={0.75} />
        <g>
          <circle cx="820" cy="286" r="44" fill="url(#vl-warm)" />
          <rect x="796" y="298" width="48" height="5" rx="2" fill="#7a4e33" />
          <path d="M800 298a20 20 0 0 1 40 0z" fill="#fff3da" />
          <path d="M813 298a7 7 0 0 1 14 0z" fill="#ffc95a" />
          <path d="M802 291h36M808 283l12 15 12-15M820 278v20" fill="none" stroke="#d8b9a0" strokeWidth="1.3" />
        </g>
        <g transform="translate(520 319) scale(1.1)">
          <Pony mode="grazing" coat="#9b5e33" mane="#3d2414" />
        </g>
        <g transform="translate(592 310) scale(-.75 .75)" className="pony-foal">
          <Pony mode="grazing" coat="#f2e6d8" patch="#a56b45" mane="#6b4a33" />
        </g>
      </svg>
      {/* Potrero de adelante, que sigue en el verde del pie, y las luciérnagas que salen al anochecer. */}
      <svg {...svg} className={LAYER} style={dusk(0.04, 30)}>
        <path d="M-160 366L0 358c160-22 320-24 480-12 160 12 300 10 440-2 170-14 340-10 520 8l160 8v400H-160z" fill="#1f5c34" />
        <path d="M0 358c160-22 320-24 480-12 160 12 300 10 440-2 170-14 340-10 520 8" fill="none" stroke="#2f7a47" strokeWidth="4" strokeLinecap="round" />
        <g style={{ opacity: "var(--fp, 1)" }}>
          {FIREFLIES.map(([x, y, d]) => (
            <Firefly key={x} x={x} y={y} delay={d} />
          ))}
        </g>
      </svg>
      {/* El suelo del pie (.ground) empieza ya en el potrero, así no se nota dónde termina el paisaje. */}
      <div className="ground absolute inset-x-0 -bottom-px h-[9%]" />
      <Fence
        id="cerca-pie"
        className="absolute bottom-[clamp(2px,.6vw,8px)] -left-12 w-[calc(100%+6rem)] max-md:hidden"
        style={{ translate: "calc(var(--hx, 0) * 36px) 0" }}
      />
    </div>
  );
}

// Molinete de cuatro aspas de colores sobre su palo. Gira despacio (más rápido al pasar el mouse por su grupo).
export function Pinwheel({
  size = 96,
  className = "",
  colors = ["var(--color-sky)", "var(--color-sun)", "var(--color-berry)", "var(--color-grass)"],
  stick = true,
  style,
}: {
  size?: number;
  className?: string;
  colors?: string[];
  stick?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={stick ? size * 1.9 : size}
      viewBox={`0 0 100 ${stick ? 190 : 100}`}
      className={`pointer-events-none overflow-visible ${className}`}
      style={style}
    >
      {stick && <rect x="47" y="50" width="6" height="140" rx="3" fill="#fff" stroke="rgb(0 0 0 / .08)" />}
      <g className="origin-[50px_50px] motion-safe:animate-pinwheel">
        {colors.map((c, i) => (
          <g key={i} transform={`rotate(${i * 90} 50 50)`}>
            <path d="M50 50 50 4C68 4 74 22 74 34z" fill={c} />
            <path d="M50 50 74 34C66 42 58 46 50 50z" fill="#000" opacity=".14" />
          </g>
        ))}
        <circle cx="50" cy="50" r="6" fill="#fff" stroke="rgb(0 0 0 / .12)" />
      </g>
    </svg>
  );
}

// Nube blanca y redonda.
export function Cloud({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 -10 200 100" overflow="visible" className={`pointer-events-none ${className}`} style={style}>
      <path d="M40 82h126a30 30 0 0 0 2-60 38 38 0 0 0-70-6 28 28 0 0 0-46 22A22 22 0 0 0 40 82z" fill="#fff" />
    </svg>
  );
}

// Mariposa de dos colores (como las del sendero). Aletea con animate-flutter.
export function Butterfly({
  className = "",
  color = "var(--color-berry)",
  accent = "var(--color-sun)",
  style,
}: {
  className?: string;
  color?: string;
  accent?: string;
  style?: CSSProperties;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 52" className={`pointer-events-none ${className}`} style={style}>
      <g className="origin-[32px_26px] motion-safe:animate-flutter">
        <path d="M31 24C24 6 6 0 3 8s8 18 26 18z" fill={color} />
        <path d="M33 24C40 6 58 0 61 8s-8 18-26 18z" fill={color} />
        <path d="M30 27C18 28 8 38 13 45s15-4 18-15z" fill={accent} />
        <path d="M34 27c12 1 22 11 17 18s-15-4-18-15z" fill={accent} />
      </g>
      <rect x="30.5" y="16" width="3" height="24" rx="1.5" fill="var(--color-navy)" />
    </svg>
  );
}

// Corazón (el sendero de corazones).
export function Heart({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 22" className={`pointer-events-none ${className}`} style={style}>
      <path d="M12 21.5S1 14.6 1 7.4A5.9 5.9 0 0 1 12 4a5.9 5.9 0 0 1 11 3.4c0 7.2-11 14.1-11 14.1z" fill="currentColor" />
    </svg>
  );
}

// Subrayado a mano alzada para una palabra de un título.
export function Squiggle({ className = "text-sun" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none" className={`pointer-events-none block h-[.28em] w-full ${className}`}>
      <path d="M3 9c22-6 40-6 58-1s38 5 58-1 42-6 76 1" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

// Encabezado de sección: rótulo en una píldora de color, título redondo y, si hace falta, una frase.
export function SectionHeading({
  id,
  label,
  title,
  children,
  toneIndex = 0,
  align = "center",
  light = false,
}: {
  id: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  toneIndex?: number;
  align?: "center" | "start";
  light?: boolean;
}) {
  const t = tone(toneIndex);
  return (
    <header
      className={`reveal-on-scroll mb-[clamp(28px,4vw,52px)] flex max-w-[720px] flex-col gap-3 ${align === "center" ? "mx-auto items-center text-center" : "items-start"}`}
    >
      <p
        className={`rounded-full px-4 py-1.5 text-[.8rem] font-extrabold tracking-[.06em] uppercase ${light ? "bg-white/18 text-white" : `${t.soft} ${t.text}`}`}
      >
        {label}
      </p>
      <h2 id={id} className={`section-title ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {children && <p className={`mt-1 text-[1.06rem] leading-relaxed text-pretty ${light ? "text-white/88" : "text-on-light-muted"}`}>{children}</p>}
    </header>
  );
}

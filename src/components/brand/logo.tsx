import { Marca } from "@/components/brand/marca";

// Marca de Villa Lore Glamping (components/brand/marca.tsx).
//
// Brand: la versión del sitio, en horizontal (el símbolo y el nombre entre líneas), del color del texto.
// Logo / BrandName: la versión del panel: el símbolo (nevado y domo) y el nombre, del color del texto (el panel tiene su propio
// tema y no usa la paleta del sitio).

// Símbolo + nombre (sitio público). `circle` es el alto del nombre; los demás parámetros se aceptan por compatibilidad.
export function Brand({ circle = 46 }: { circle?: number; mark?: number; snow?: boolean; wordSize?: string; eyebrowSize?: string }) {
  return (
    <>
      {/* En pantallas angostas se encoge con el ancho para no chocar con los botones del encabezado. */}
      <Marca parte="simbolo" height={`min(${Math.round(circle * 0.85)}px, 7.5vw)`} />
      <Marca parte="nombre" height={`min(${circle}px, 9vw)`} />
    </>
  );
}

// Logo del panel: el símbolo, del color del texto. `size` es el alto de la caja; el símbolo toma 1,7 veces ese ancho.
// Decorativo: junto a él siempre va el nombre, o el enlace que lo envuelve lo nombra. `eager` y `flap` se aceptan por
// compatibilidad.
export function Logo({ size, className = "" }: { size: number; eager?: boolean; flap?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid flex-none place-items-center text-ink ${className}`} style={{ width: Math.round(size * 1.7), height: size }}>
      <Marca parte="simbolo" width={Math.round(size * 1.7)} />
    </span>
  );
}

// «VILLA LORE / GLAMPING» entre sus líneas (panel). `eyebrow` y `eyebrowSize` se aceptan por compatibilidad.
const EYEBROW = "Glamping";
export function BrandName({ wordSize, className = "" }: { wordSize: string; eyebrowSize?: string; eyebrow?: string; className?: string }) {
  // El nombre con sus líneas, del alto de dos renglones de `wordSize` y del color del texto.
  return (
    <span className={`flex min-w-0 flex-col ${className}`}>
      <Marca parte="nombre" height={`calc(${wordSize} * 2.2)`} />
    </span>
  );
}

// Sello + nombre (panel).
export function PanelBrand({
  size = 46,
  wordSize = "1.4rem",
  eyebrowSize = ".5em",
  eyebrow = EYEBROW,
}: {
  size?: number;
  wordSize?: string;
  eyebrowSize?: string;
  eyebrow?: string;
  eager?: boolean;
}) {
  return (
    <>
      <Logo size={size} />
      <BrandName wordSize={wordSize} eyebrowSize={eyebrowSize} eyebrow={eyebrow} />
    </>
  );
}

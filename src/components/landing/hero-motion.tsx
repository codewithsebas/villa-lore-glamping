"use client";

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sección de la portada con profundidad (parallax). Publica, con inercia (cada valor se acerca al real un poco en cada
// cuadro, así el paisaje se desliza en vez de saltar con la rueda del mouse):
//   --sp  de 0 a 1: cuánto ha subido el borde inferior de la sección desde el fondo de la pantalla (ahí está el paisaje);
//   --sy  los píxeles bajados (hasta el alto de la sección), para lo que se mueve con la parte de arriba;
//   --hx, --hy  de -1 a 1: dónde está el mouse (solo con mouse).
// Con movimiento reducido no publica nada y todo queda quieto.
const EASE = 0.1;
type Motion = { sp: number; sy: number; hx: number; hy: number };

export function HeroParallax({ children, ...rest }: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const target: Motion = { sp: 0, sy: 0, hx: 0, hy: 0 };
    const measure = () => {
      const r = el.getBoundingClientRect();
      target.sp = Math.min(Math.max((innerHeight - r.bottom) / innerHeight, 0), 1);
      target.sy = Math.min(Math.max(-r.top, 0), r.height);
    };
    measure();
    const now: Motion = { ...target };
    const paint = () => {
      el.style.setProperty("--sp", now.sp.toFixed(4));
      el.style.setProperty("--sy", now.sy.toFixed(1));
      el.style.setProperty("--hx", now.hx.toFixed(4));
      el.style.setProperty("--hy", now.hy.toFixed(4));
    };
    paint();
    let frame = 0;
    const tick = () => {
      let moving = false;
      for (const k of ["sp", "sy", "hx", "hy"] as const) {
        const d = target[k] - now[k];
        if (Math.abs(d) > (k === "sy" ? 0.2 : 0.0004)) {
          now[k] += d * EASE;
          moving = true;
        } else now[k] = target[k];
      }
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      kick();
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.hx = ((e.clientX - r.left) / r.width) * 2 - 1;
      target.hy = ((e.clientY - r.top) / r.height) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.hx = 0;
      target.hy = 0;
      kick();
    };
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    if (mouse) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}

// Escena con parallax al final de la página (el paisaje del pie). Publica, con la misma inercia de la portada:
//   --fp  de 0 a 1: el avance desde que la escena asoma por abajo hasta el final de la página. En 1 (también sin
//         JavaScript o con movimiento reducido) cada capa está en su lugar; antes las lejanas van más arriba y bajan
//         despacio mientras se baja, así se mueven más lento que la página (profundidad);
//   --hx  de -1 a 1: dónde está el mouse (solo con mouse).
export function ParallaxScene({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const target = { fp: 1, hx: 0 };
    const measure = () => {
      const start = el.getBoundingClientRect().top + scrollY - innerHeight;
      const end = document.documentElement.scrollHeight - innerHeight;
      target.fp = end <= start ? 1 : Math.min(Math.max((scrollY - start) / (end - start), 0), 1);
    };
    measure();
    const now = { ...target };
    const paint = () => {
      el.style.setProperty("--fp", now.fp.toFixed(4));
      el.style.setProperty("--hx", now.hx.toFixed(4));
    };
    paint();
    let frame = 0;
    const tick = () => {
      let moving = false;
      for (const k of ["fp", "hx"] as const) {
        const d = target[k] - now[k];
        if (Math.abs(d) > 0.0004) {
          now[k] += d * EASE;
          moving = true;
        } else now[k] = target[k];
      }
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      kick();
    };
    const area = el.closest("footer") ?? el;
    const onMove = (e: PointerEvent) => {
      target.hx = (e.clientX / innerWidth) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.hx = 0;
      kick();
    };
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    if (mouse) {
      area.addEventListener("pointermove", onMove as EventListener);
      area.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      area.removeEventListener("pointermove", onMove as EventListener);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// Una frase letra por letra (las letras de cada palabra no se separan al hacer salto de línea).
// ghost: invisible, solo reserva el espacio de la frase.
function Letters({ text, mode, delay = 0 }: { text: string; mode: "in" | "out" | "ghost"; delay?: number }) {
  let n = 0;
  return (
    <span className={`col-start-1 row-start-1 ${mode === "ghost" ? "invisible" : mode === "out" ? "pointer-events-none" : ""}`}>
      {text.split(" ").map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {w > 0 && <span className="inline-block w-[.25em]" />}
          {Array.from(word).map((ch, k) => (
            <span
              key={k}
              className={`inline-block ${mode === "in" ? "motion-safe:animate-letter-in" : mode === "out" ? "motion-safe:animate-letter-out" : ""}`}
              style={{ animationDelay: `${delay + n++ * (mode === "in" ? 38 : 18)}ms` }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

// Frases que se alternan (la primera es la del panel: «al nevado»). Las demás frases también ocupan su lugar,
// invisibles, para que el titular no salte de tamaño al cambiar. Se pausa fuera de pantalla o en otra pestaña.
export function RotatingWords({ phrases, interval = 3600, delay = 0 }: { phrases: string[]; interval?: number; delay?: number }) {
  const [s, setS] = useState<{ cur: number; prev: number | null }>({ cur: 0, prev: null });
  const ref = useRef<HTMLSpanElement>(null);
  const n = phrases.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || n < 2 || reducedMotion()) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const t = setInterval(() => {
      if (visible && !document.hidden) setS((x) => ({ cur: (x.cur + 1) % n, prev: x.cur }));
    }, interval);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [n, interval]);

  return (
    <span ref={ref} className="inline-grid">
      {phrases.map((p, i) => (
        <Letters key={`r${i}`} text={p} mode="ghost" />
      ))}
      {s.prev !== null && <Letters key={`out-${s.prev}`} text={phrases[s.prev]} mode="out" />}
      <Letters key={`in-${s.cur}`} text={phrases[s.cur]} mode="in" delay={s.prev === null ? delay : 120} />
    </span>
  );
}

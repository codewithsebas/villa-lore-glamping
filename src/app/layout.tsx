import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { CookieConsent } from "@/components/site/cookie-consent";
import { ServiceWorker } from "@/components/site/service-worker";
import { SiteProvider } from "@/components/site/site-provider";
import { config } from "@/lib/config";
import { getSiteCabins } from "@/lib/server/cabins";
import { getSiteContent } from "@/lib/server/site";
import "@/app/globals.css";

// Fuentes en el repo (subconjunto latin de Google Fonts, app/fonts): la compilación no las descarga, así no depende de la
// red del servidor de Hostinger, donde next/font/google falló al bajar Caveat.
// Fredoka (títulos, redondeada) y Nunito (texto); las licencias OFL van junto a cada fuente.
const fredoka = localFont({ src: "./fonts/fredoka-variable.woff2", variable: "--font-fredoka", weight: "300 700" });
const nunito = localFont({ src: "./fonts/nunito-variable.woff2", variable: "--font-nunito", weight: "200 1000" });

// Las páginas se regeneran cada hora o al guardar contenido en el panel (revalidatePath).
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: config.name, template: `%s | ${config.name}` },
  description: "Glamping, cabañas y kioskos con vista al Nevado del Ruiz en Murillo, Tolima.",
  openGraph: { locale: "es_CO", siteName: config.name, type: "website" },
  // PWA: los íconos salen de app/favicon.ico, app/icon.png y app/apple-icon.png (public/icons para la PWA, components/brand/marca.tsx); el manifiesto, de app/manifest.webmanifest.
  manifest: "/manifest.webmanifest",
  applicationName: config.name,
  appleWebApp: { capable: true, title: "Villa Lore", statusBarStyle: "black" },
};

export const viewport: Viewport = {
  themeColor: "#fff8ec",
};

// Apariencia del panel antes de pintar (components/admin/appearance.tsx), para que el modo oscuro no destelle en claro.
const ADMIN_THEME = String.raw`try{if(/^\/(admin|login)(\/|$)/.test(location.pathname)){var p=localStorage.getItem("vf-admin-theme");document.documentElement.dataset.adminTheme=p==="dark"||(p==="system"&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [content, cabins] = await Promise.all([getSiteContent(), getSiteCabins()]);
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${fredoka.variable} ${nunito.variable}`} suppressHydrationWarning>
      <body>
        <Script id="admin-theme" strategy="beforeInteractive">
          {ADMIN_THEME}
        </Script>
        <SiteProvider content={content} cabins={cabins}>
          {children}
          <CookieConsent />
        </SiteProvider>
        <ServiceWorker />
      </body>
    </html>
  );
}

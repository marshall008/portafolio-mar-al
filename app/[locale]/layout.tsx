import type { Metadata } from "next";
import "../globals.css";
import { getAbout } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import ConsentBanner from "@/components/ConsentBanner";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import GlowPointer from "@/components/GlowPointer";

/** Runs before first paint: marks JS as available and, on the home page only, switches on the scroll-driven 3D intro (once per session, never with reduced motion). */
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add("js");var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var h=/^\\/(ca|es|en)\\/?$/.test(location.pathname);if(!r&&h&&!sessionStorage.getItem("intro-seen"))d.setAttribute("data-intro","scroll");}catch(e){}})();`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const about = getAbout(locale);
  return {
    title: `${about.name} — ${about.role}`,
    description: about.bio,
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-surface font-body text-on-surface antialiased">
        <SmoothScroll />
        <CustomCursor />
        <GlowPointer />
        {children}
        <ConsentBanner locale={locale} dict={dict.consent} />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cairo, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { GlobalOverlays } from "@/components/layout/global-overlays";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading-family",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mdi-informatique.example"),
  title: {
    default: "MDI Informatique — Matériel informatique & Gaming à Alger",
    template: "%s | MDI Informatique",
  },
  description:
    "MDI Informatique, spécialiste du matériel informatique et gaming à Alger Centre. PC gaming, composants, écrans et périphériques.",
  keywords: [
    "MDI Informatique",
    "matériel informatique Alger",
    "PC gaming Alger",
    "cartes graphiques",
    "composants PC",
    "gaming",
  ],
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    siteName: "MDI Informatique",
    title: "MDI Informatique — Matériel informatique & Gaming",
    description:
      "PC gaming, composants et périphériques sélectionnés à Alger Centre.",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getServerLocale();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${inter.variable} ${spaceGrotesk.variable} ${cairo.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <I18nProvider initialLocale={locale}>
          <AnnouncementBar locale={locale} />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter locale={locale} />
          <GlobalOverlays />
        </I18nProvider>
      </body>
    </html>
  );
}

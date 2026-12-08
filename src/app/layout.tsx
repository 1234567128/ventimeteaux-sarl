import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "VENTIMETAUX – Fabricant de gaines, caissons et solutions de ventilation au Cameroun",
    template: "%s | VENTIMETAUX",
  },
  description: site.description,
  keywords: [
    "ventilation Cameroun",
    "gaines de ventilation Douala",
    "caisson double flux",
    "hotte de cuisine professionnelle",
    "désenfumage",
    "calorifugeage",
    "VENTIMETAUX",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.legalName,
    title: "VENTIMETAUX – Solutions de ventilation sur mesure",
    description: site.description,
    images: [{ url: "/images/categories/gaines.webp", width: 1118, height: 310, alt: "Gaines et accessoires VENTIMETAUX" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050f22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${jakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

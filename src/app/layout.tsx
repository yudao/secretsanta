import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Sedgwick_Ave_Display,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const spray = Sedgwick_Ave_Display({
  variable: "--font-spray",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE = "https://secretsanta.kodaskills.co";
// nothing here may give the Grinch away: he is the surprise of the intro
const PREVIEW = "Quelqu'un m'a tiré au sort… Entre, si tu l'oses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "OPÉRATION SECRET SANTA",
  description: "Une aventure de Noël · 2026",
  robots: { index: false, follow: false },
  // the card WhatsApp (and any messenger) shows when the link is shared
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Opération Secret Santa",
    title: "Opération Secret Santa",
    description: PREVIEW,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 800,
        alt: "Une maison sur un rocher enneigé, des lumières vertes aux fenêtres",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b100d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable} ${spray.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

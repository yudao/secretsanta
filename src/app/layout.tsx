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

const NAME = "Opération Secret Santa";
const AUTHOR = { name: "yudao", url: "https://github.com/yudao" };
const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 800,
  type: "image/jpeg",
  alt: "Une maison sur un rocher enneigé, des lumières vertes aux fenêtres",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: NAME,
  title: "OPÉRATION SECRET SANTA",
  description: "Une aventure de Noël · 2026",
  authors: [AUTHOR],
  creator: AUTHOR.name,
  alternates: { canonical: "/" },
  // a private family link, not a public page: no search engine may list it (see README, "Discrétion")
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  // stops iOS from turning the digits of the code puzzles into phone-number links
  formatDetection: { telephone: false, email: false, address: false },
  // the card WhatsApp, Messenger, iMessage, Slack, Discord… show when the link is shared
  openGraph: {
    type: "website",
    url: "/",
    locale: "fr_FR",
    siteName: NAME,
    title: NAME,
    description: PREVIEW,
    images: [OG_IMAGE],
  },
  // X / Twitter does not read openGraph: it needs its own card
  twitter: {
    card: "summary_large_image",
    title: NAME,
    description: PREVIEW,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b100d",
  colorScheme: "dark",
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

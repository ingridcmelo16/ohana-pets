import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const SITE_URL = "https://ohanapets.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ohana Pets — Passeios, Hospedagem e Banho & Tosa no Rio de Janeiro",
    template: "%s | Ohana Pets",
  },
  description:
    "Passeios de cachorro, hospedagem pet e banho & tosa com muito amor no Rio de Janeiro. Cada pet é família na Ohana Pets. Agende agora pelo WhatsApp!",
  keywords: [
    "passeio de cachorro Rio de Janeiro",
    "dog walker RJ",
    "hospedagem pet RJ",
    "hotel para cachorro Rio de Janeiro",
    "banho e tosa cachorro RJ",
    "Ohana Pets",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Ohana Pets",
    title: "Ohana Pets — Passeios, Hospedagem e Banho & Tosa",
    description:
      "Passeios de cachorro, hospedagem pet e banho & tosa com muito amor no Rio de Janeiro.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ohana Pets" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ohana Pets — Passeios, Hospedagem e Banho & Tosa",
    description: "Passeios de cachorro, hospedagem pet e banho & tosa com muito amor no Rio de Janeiro.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Ohana Pets",
              description: "Passeios de cachorro, hospedagem pet e banho & tosa no Rio de Janeiro.",
              url: SITE_URL,
              telephone: "+5521999999999",
              email: "contato@ohanapets.com.br",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Rio de Janeiro",
                addressRegion: "RJ",
                addressCountry: "BR",
              },
              areaServed: "Rio de Janeiro",
              openingHours: "Mo-Su 07:00-19:00",
              sameAs: ["https://www.instagram.com/ohanapetspasseio"],
            }),
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

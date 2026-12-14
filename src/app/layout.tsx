import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL('https://freewalkingtoursantiago.cl'),
  title: {
    default: "Free Walking Tour Santiago | El Mejor Tour Local en Chile",
    template: "%s | Free Walking Tour Santiago"
  },
  description: "Descubre Santiago de forma auténtica. Tours por el centro histórico, mercados y memoria histórica con guías locales expertos. ¡Reserva gratis hoy!",
  keywords: ["free tour santiago", "walking tour santiago chile", "que hacer en santiago", "tour mercado la vega", "tour dictadura chile", "guia turistico santiago"],
  authors: [{ name: "Free Walking Tour Santiago" }],
  openGraph: {
    title: "Free Walking Tour Santiago | Experiencias Locales Auténticas",
    description: "Únete al tour mejor valorado de Santiago. Sin intermediarios, directo con guías locales.",
    url: "https://freewalkingtoursantiago.cl",
    siteName: "Free Walking Tour Santiago",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Carlos - Guía Local Free Walking Tour Santiago',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Free Walking Tour Santiago | Experiencias Locales Auténticas",
    description: "Únete al tour mejor valorado de Santiago. Sin intermediarios, directo con guías locales.",
    images: ['/og-image.png'],
  },
  verification: {
    google: "FfG63kM4LTy1RjUoUAPfc8CubBcFrFMb7QqjYMh7aU4",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/fav-icon.jpg",
    shortcut: "/fav-icon.jpg",
    apple: "/fav-icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning className="antialiased min-h-screen flex flex-col bg-white overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <WhatsAppButton />
      </body>
    </html>
  );
}

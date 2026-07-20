import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ChopShop Ghana | Ghanaian flavor, elevated",
  description:
    "Fresh, bold, and made to satisfy — every single plate. ChopShop Ghana serves modern Ghanaian food from the heart of Accra.",
  metadataBase: new URL("https://chopshopgh.com"),
  openGraph: {
    title: "ChopShop Ghana | Ghanaian flavor, elevated",
    description: "Fresh, bold, and made to satisfy — every single plate.",
    locale: "en_GH",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-espresso font-sans text-cream antialiased">
        <SmoothScrollProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

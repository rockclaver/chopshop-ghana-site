import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";

import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Grain } from "@/components/grain";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ChopShop Ghana | Ghanaian Flavor, Elevated",
  description:
    "Fresh, bold, and made to satisfy — every single plate. Signature Ghanaian dishes from ChopShop, Accra.",
  metadataBase: new URL("https://chopshopgh.com"),
  openGraph: {
    title: "ChopShop Ghana | Ghanaian Flavor, Elevated",
    description: "Fresh, bold, and made to satisfy — every single plate.",
    siteName: "ChopShop Ghana",
    locale: "en_GH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-full bg-espresso font-sans text-cream antialiased">
        <MotionProvider>
          <SmoothScroll>
            <Grain />
            <Nav />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}

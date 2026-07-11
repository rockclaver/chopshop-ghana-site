import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chopshopgh.com"),
  title: {
    default: "ChopShop Ghana — Every bite, made to satisfy.",
    template: "%s — ChopShop Ghana",
  },
  description:
    "ChopShop Ghana is an Accra restaurant serving authentic Ghanaian taste with a modern twist — jollof, yam, banku, seafood and grills, made fresh daily since 2019.",
  keywords: [
    "ChopShop Ghana",
    "Accra restaurant",
    "Ghanaian food",
    "jollof rice Accra",
    "banku",
    "waakye",
    "chop shop gh",
  ],
  openGraph: {
    title: "ChopShop Ghana — Every bite, made to satisfy.",
    description: "Authentic Ghanaian taste with a modern twist. Est. 2019, Accra.",
    url: "https://chopshopgh.com",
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
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-espresso-950 font-sans text-cream antialiased">
        <MotionProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

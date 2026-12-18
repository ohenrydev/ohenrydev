import "@/css/globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AmbieProvider } from "@/providers/ambie";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter-sans" });

export const metadata: Metadata = {
  title: "Henrique Martins - Tech Lead & Platform Engineer",
  description:
    "Tech Lead and Platform Engineer from Brazil building GenAI products, multi-tenant platforms and identity for global customer experience.",
  openGraph: {
    type: "website",
    locale: "en_US",
    countryName: "Brazil",
    title: "Henrique Martins - Tech Lead & Platform Engineer",
    description:
      "Building GenAI products, multi-tenant platforms and identity for global customer experience.",
    url: "https://www.ohenry.dev",
    siteName: "ohenry.dev",
  },
  twitter: { card: "summary_large_image" },
  metadataBase: new URL("https://www.ohenry.dev"),
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body id="father" className={`${inter.variable} antialiased`}>
        <AmbieProvider>
          <Header />
          {children}
          <Footer />
        </AmbieProvider>
      </body>
    </html>
  );
}

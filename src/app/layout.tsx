import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FEI — Far Eastern Impex",
  description:
    "Food ingredients, processing machinery, fragrances, and baking solutions — under one roof. Powering Pakistan's Food & Beverage Industry since 1959.",
  openGraph: {
    title: "FEI — Far Eastern Impex",
    description:
      "Food ingredients, processing machinery, fragrances, and baking solutions — under one roof.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

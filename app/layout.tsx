import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Syamira Layna — Fashion Designer & Stylist",
    template: "%s — Syamira Layna",
  },
  description:
    "Portfolio of Syamira Layna, a Jakarta-based fashion designer and stylist. Selected work across high-end fashion, smart textiles, surface design, business projects, and styling.",
  keywords: [
    "Syamira Layna",
    "fashion designer",
    "fashion stylist",
    "modest fashion",
    "textile design",
    "portfolio",
    "Jakarta",
    "Telkom University",
    "BNSP",
  ],
  authors: [{ name: "Syamira Layna" }],
  creator: "Syamira Layna",
  openGraph: {
    title: "Syamira Layna — Fashion Designer & Stylist",
    description:
      "Timeless by design, adaptive by nature. Selected fashion design, styling, and textile projects from Jakarta.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syamira Layna — Fashion Designer & Stylist",
    description:
      "Timeless by design, adaptive by nature. Selected fashion design, styling, and textile projects from Jakarta.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f2eb",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}

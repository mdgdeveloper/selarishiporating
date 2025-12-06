import type { Metadata } from "next";
import { Geist, Geist_Mono, Public_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistSansMono = Geist_Mono({
  variable: "--font-geist-sans-mono",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Selaris - HipoRating 2025",
  description: "Valora tus opciones hipotecarias y encuentra la mejor opción en tu zona.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistSansMono.variable} ${publicSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

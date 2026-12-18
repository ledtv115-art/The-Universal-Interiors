import type { Metadata } from "next";
import {
  Roboto_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Universal Interiors | Architecture & Interior Design Studio — Ludhiana",
  description:
    "20 years of bespoke residential and commercial interior architecture in Ludhiana, Punjab. Room planning, living & bedroom design, office spaces, wardrobes, doors, flooring, and turnkey decor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoCondensed.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#161514] selection:bg-[#161514] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}

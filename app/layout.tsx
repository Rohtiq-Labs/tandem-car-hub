import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tandem Car Hub | Premium Auto Detailing & Customization Winnipeg",
  description:
    "Winnipeg's premier automotive customization shop. Ceramic coating, PPF, window tint, vinyl wraps, premium detailing & more. 1995 Brookside Blvd, Unit 109 & 110.",
  keywords: [
    "Auto Detailing Winnipeg",
    "Ceramic Coating Winnipeg",
    "PPF Winnipeg",
    "Window Tint Winnipeg",
    "Car Wrapping Winnipeg",
    "Vehicle Customization Winnipeg",
    "Headlight Restoration Winnipeg",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-black text-white font-body font-light overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

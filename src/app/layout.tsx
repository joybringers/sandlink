import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: { default: "SandLink — Order sand in Ebonyi", template: "%s | SandLink" },
  description:
    "Order building sand in Ebonyi State. Verified sellers, clear prices, safe payment — delivered to your site.",
  keywords: ["sand", "building materials", "Ebonyi", "Abakaliki", "sharp sand", "plaster sand"],
  authors: [{ name: "ELMORIL LTD" }],
};

export const viewport: Viewport = {
  themeColor: "#154880",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}

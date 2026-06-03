import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "./components/AccessibilityProvider";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Assumption Audit | LRN_SCI 309 Northwestern University",
  description: "Interactive educational modules to audit assumptions on making, accessibility, and disability. Designed for LRN_SCI 309 at Northwestern University.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className={`${outfit.variable} min-h-full flex flex-col transition-colors duration-300`}>
        <AccessibilityProvider>
          <Header />
          <main id="main-content" className="flex flex-col flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </AccessibilityProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://insurancebazaar.com"),
  title: {
    default: "Insurance Bazaar — Insurance made beautifully simple",
    template: "%s · Insurance Bazaar",
  },
  description:
    "Compare policies, find the best price, and get insured in under 60 seconds. Health, Life, Motor, Travel, and Business insurance — zero spam calls, transparent recommendations.",
  keywords: [
    "insurance",
    "compare insurance",
    "health insurance",
    "life insurance",
    "motor insurance",
    "travel insurance",
    "business insurance",
    "insurance marketplace",
  ],
  authors: [{ name: "Insurance Bazaar" }],
  openGraph: {
    type: "website",
    title: "Insurance Bazaar — Insurance made beautifully simple",
    description:
      "Compare policies, find the best price, and get insured in under 60 seconds.",
    url: "https://insurancebazaar.com",
    siteName: "Insurance Bazaar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurance Bazaar — Insurance made beautifully simple",
    description:
      "Compare policies, find the best price, and get insured in under 60 seconds.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-ink selection:bg-[rgba(0,122,255,0.18)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-trust focus:px-4 focus:py-2 focus:rounded-full focus:shadow-card"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

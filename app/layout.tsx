import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlockRock | Legal & Technology Strategy for Tokenization, AI and Digital Assets",
  description:
    "BlockRock is a Costa Rica-based legal and technology boutique supporting companies in corporate law, real-world asset tokenization, blockchain, AI governance, cryptoassets, intellectual property and emerging technology strategy.",
  keywords: [
    "BlockRock",
    "legal tech Costa Rica",
    "tokenization",
    "real world assets",
    "blockchain law",
    "AI governance",
    "cryptoassets",
    "digital assets",
    "corporate law",
    "intellectual property",
    "technology law Costa Rica"
  ],
  metadataBase: new URL("https://blockrockcorp.io"),
  openGraph: {
    title: "BlockRock | Legal & Technology Strategy",
    description:
      "Legal infrastructure for founders, investors and companies operating in complex, high-growth or high-stakes environments.",
    url: "https://blockrockcorp.io",
    siteName: "BlockRock",
    images: [
      {
        url: "/blockrock-logo.svg",
        width: 1200,
        height: 630,
        alt: "BlockRock"
      }
    ],
    locale: "en_US",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#040f0f",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-black font-sans text-brand-text antialiased">
        {children}
      </body>
    </html>
  );
}

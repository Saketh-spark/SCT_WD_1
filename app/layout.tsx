import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NEXUS | The Smarter Way to Build Products",
  description: "Accelerate your development cycle with our edge-optimized, AI-powered automation platform. Edge response times under 100ms globally.",
  openGraph: {
    title: "NEXUS | The Smarter Way to Build Products",
    description: "Accelerate your development cycle with our edge-optimized, AI-powered automation platform.",
    type: "website",
    locale: "en_US",
    url: "https://nexus-saas.vercel.app",
    siteName: "NEXUS",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXUS | The Smarter Way to Build Products",
    description: "Accelerate your development cycle with our edge-optimized, AI-powered automation platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bgPrimary text-white antialiased font-inter overflow-x-hidden">
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  );
}

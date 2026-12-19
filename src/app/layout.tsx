import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { WaitlistProvider } from "@/components/WaitlistContext";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: "Amit Sharma" }, { name: "Shivam Rajput" }],
  creator: "Amit Sharma",
  icons: {
    icon: "/images/bloom-icon.png",
    apple: "/images/bloom-icon.png",
  },
  keywords: [
    "Bloom Chat",
    "dating app",
    "meaningful dating",
    "verified dating chat",
    "privacy-first dating",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-ink">
        <WaitlistProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </WaitlistProvider>
      </body>
    </html>
  );
}

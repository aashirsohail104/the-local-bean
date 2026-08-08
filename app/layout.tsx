import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import CustomCursor from "@/components/motion/CustomCursor";

export const metadata: Metadata = {
  title: { default: "The Local Bean", template: "%s — The Local Bean" },
  description: "Locally roasted, small-batch coffee made with uncommon care.",
};

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "optional", preload: true, weight: ["400", "600"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional", preload: true, weight: ["400", "500", "600"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${fraunces.variable} ${inter.variable} min-h-full bg-background text-foreground`}>
        <CustomCursor />
        <a className="skip-link" href="#content">Skip to content</a>
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="The Local Bean home">TLB<span aria-hidden="true">.</span></Link>
          <nav aria-label="Primary navigation">
            <Link className="nav-link" href="/about">Our story</Link>
            <Link className="nav-link" href="/visit-us">Locations</Link>
            <Link className="nav-link" href="/contact">Visit us</Link>
          </nav>
        </header>
        {children}
        <Footer />
      </body>
    </html>
  );
}

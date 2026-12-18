import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionObserver from "@/components/MotionObserver";
import { getAssetPath } from "@/lib/basePath";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  icons: { icon: getAssetPath("/icon.svg") },
  title: "Teeranan Pakdeekhan (Dew) — AI, Machine Learning & Data Engineering",
  description: "Applied Computer Science student at KMUTT seeking AI/ML and data engineering internships in Bangkok, 1 June–15 December 2027.",
  keywords: ["Teeranan Pakdeekhan", "Applied AI", "Machine Learning", "Data Engineering", "Thai NLP"],
  authors: [{ name: "Teeranan Pakdeekhan" }],
  openGraph: {
    title: "Teeranan Pakdeekhan (Dew) — AI, Machine Learning & Data Engineering",
    description: "Applied Computer Science student at KMUTT seeking AI/ML and data engineering internships in Bangkok, 1 June–15 December 2027.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body>
        <MotionObserver />
        <a href="#main-content" className="skipToContent">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

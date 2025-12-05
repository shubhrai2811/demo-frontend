import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Nebula | Modern Next.js Demo",
  description: "A stunning demo application built with Next.js, featuring modern design with glassmorphism effects and smooth animations.",
  keywords: ["Next.js", "React", "Demo", "Modern Design", "Glassmorphism"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="animated-bg" aria-hidden="true" />
        <Navbar />
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <p>© 2024 Nebula. Built with Next.js ✨</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

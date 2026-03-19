import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Atif Siddiqui | Portfolio",
  description: "Portfolio of Atif Siddiqui, a Full Stack Developer specializing in React, Node.js, and Modern Web Application.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} antialiased dark`}>
      <body className="min-h-screen flex flex-col bg-slate-900 text-slate-50 selection:bg-blue-500 selection:text-white">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Import Inter font for the application
const inter = Inter({ subsets: ["latin"] });

// Define metadata for the application
export const metadata: Metadata = {
  title: "MailAider AI - Intelligenter E-Mail-Assistent",
  description: "AI-powered email assistant for intelligent email management",
  keywords: ["email", "AI", "assistant", "productivity"],
  authors: [{ name: "MailAider Team" }],
};

// Define viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout component that wraps all pages
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50`}>{children}</body>
    </html>
  );
}

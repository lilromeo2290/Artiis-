import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARTiS — Automated Rapid Transit Intelligent System",
  description:
    "Building the Intelligent Infrastructure of the Future. Autonomous Transit, Renewable Energy, AI Networks, and Anti-Corruption Technologies for Smart Nations.",
  keywords: [
    "ARTiS",
    "Autonomous Transit",
    "Smart Cities",
    "Renewable Energy",
    "AI Networks",
    "Anti-Corruption",
    "5G",
    "6G",
    "Satellite",
    "Body Camera",
    "Solar Power",
    "Waste to Energy",
  ],
  authors: [{ name: "ARTiS Global" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "ARTiS — Intelligent Infrastructure of the Future",
    description:
      "Autonomous Transit, Renewable Energy, AI Networks, and Anti-Corruption Technologies for Smart Nations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARTiS — Intelligent Infrastructure of the Future",
    description:
      "Autonomous Transit, Renewable Energy, AI Networks, and Anti-Corruption Technologies for Smart Nations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AS FOR ME — Stop Scrolling. Start Talking.",
  description:
    "Go deeper with anyone — couples, friends, kids, strangers. An AI-powered conversation card game.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "AS FOR ME",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white font-inter">{children}</body>
    </html>
  );
}

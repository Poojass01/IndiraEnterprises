import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indira Enterprises | Renovation, Waterproofing & Structural Strengthening",
  description:
    "Expert solutions in renovation, waterproofing, epoxy flooring, and structural strengthening. Trusted since 2017 in Chennai.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { url: "/favicon.ico", rel: "shortcut icon", type: "image/x-icon" },
    ],
    apple: [{ url: "/apple-icon.jpeg", type: "image/jpeg" }],
  },
  keywords: [
    "renovation",
    "waterproofing",
    "epoxy flooring",
    "structural strengthening",
    "Chennai",
    "Indira Enterprises",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-slate-300">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yellow Phone",
  description: "Yellow Phone - Phone Repair, Activations, Accessories and More",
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
      <body className="min-h-full flex flex-col">
        <nav className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 text-white shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-extrabold tracking-tight">
              Yellow Phone
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="text-lg font-semibold hover:text-yellow-200 transition-colors">
                Home
              </Link>
              <Link href="/activations" className="text-lg font-semibold hover:text-yellow-200 transition-colors">
                Activations
              </Link>
              <Link href="/accessories" className="text-lg font-semibold hover:text-yellow-200 transition-colors">
                Accessories
              </Link>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}

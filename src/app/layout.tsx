import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "AI Luxury SaaS Dashboard",
  description: "A calm, intelligent, and premium design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} dark`}>
      <body className="min-h-screen font-sans antialiased text-foreground bg-background flex">
        <Sidebar />
        <div className="flex-1 flex flex-col relative min-h-screen overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}

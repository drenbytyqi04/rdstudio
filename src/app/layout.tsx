import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "RD Studio | Websites designed and built in Prishtina",
  description:
    "RD Studio plans, designs, builds and looks after websites for businesses in Kosovo and beyond.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}

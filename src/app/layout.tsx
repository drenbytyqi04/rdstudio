import type { Metadata } from "next";
import { Caveat, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "RD Studio · Websites designed and built in Prishtina",
  description:
    "RD Studio plans, designs, builds and looks after websites for businesses in Kosovo and beyond.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${schibsted.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GENMHY DATALAB",
  description:
    "AI Systems, Automation, Analytics and Digital Infrastructure.",
  keywords: [
    "AI",
    "Automation",
    "Analytics",
    "SaaS",
    "Affiliate Marketing",
    "Business Intelligence",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
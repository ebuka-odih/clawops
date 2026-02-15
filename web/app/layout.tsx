import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import { GlowBackdrop } from "@/components/GlowBackdrop";
import { Toaster } from "@/components/ui/toaster";

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap"
});

export const metadata: Metadata = {
  title: "ContentClaw",
  description:
    "Content distribution agent UI with setup wizard, approvals, and export-ready weekly packs."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="font-body text-textMain antialiased">
        <GlowBackdrop />
        {children}
        <Toaster />
      </body>
    </html>
  );
}

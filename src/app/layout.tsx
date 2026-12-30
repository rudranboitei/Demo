import type { Metadata, Viewport } from "next";
import { inter } from "@/fonts";
import { meta } from "@/data/hero";
import "./globals.css";

export const metadata: Metadata = meta;
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white leading-[normal] text-black antialiased`}>{children}</body>
    </html>
  );
}

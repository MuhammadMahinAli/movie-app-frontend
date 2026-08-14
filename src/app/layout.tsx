import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoviePartner – Discover Movie Magic",
  description:
    "Experience the magic of cinema with social stickers, neon glows, and seamless movie planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

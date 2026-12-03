import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "HALIDE — Museum of Photography",
  description:
    "A museum for contemporary photography. Curated single-author exhibitions and themed shows, artist monographs, and limited-edition prints.",
  keywords: [
    "photography museum",
    "exhibitions",
    "monographs",
    "limited edition prints",
    "contemporary photography",
  ],
  authors: [{ name: "HALIDE Museum of Photography" }],
  openGraph: {
    title: "HALIDE — Museum of Photography",
    description:
      "Curated single-author exhibitions, monographs, and limited-edition prints.",
    siteName: "HALIDE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}

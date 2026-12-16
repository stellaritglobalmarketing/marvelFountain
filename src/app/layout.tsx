import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

// Inter Tight: free, closest match to the Helvetica-style font on fontanafountains.com
const interTight = Inter_Tight({
  variable: "--font-main",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Marvel Fountains | Premium Water Fountains",
  description:
    "Marvel Fountains designs, manufactures and installs premium indoor & outdoor fountains — engineered for silence, built for permanence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={interTight.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

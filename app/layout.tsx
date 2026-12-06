import type { Metadata } from "next";
import { Doto, DM_Sans } from "next/font/google";
import "./globals.css";

// next/font/google downloads these fonts at build time and serves them from your own site.
const doto = Doto({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-doto" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sophia Nguyen · Software Engineer",
  description:
    "Portfolio of Sophia Nguyen, a software engineer studying Data Science and Cognitive Science at UC Berkeley.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${doto.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

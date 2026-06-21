import type { Metadata } from "next";
import localFont from "next/font/local";
import { Rubik_Dirt, Special_Elite } from "next/font/google";

import { ThemeProvider } from "@/components/layout/theme-provider";

import "./globals.css";

const logoFont = localFont({
  src: "../public/fonts/Another Danger Slanted - Demo.otf",
  variable: "--font-logo",
});

const displayFont = Rubik_Dirt({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

const bodyFont = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sans",
});
export const metadata: Metadata = {
  title: {
    default: "Seja Punk",
    template: "%s | Seja Punk",
  },
  description: "Questione tudo. Aprenda qualquer coisa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${logoFont.variable} ${displayFont.variable} ${bodyFont.variable}`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

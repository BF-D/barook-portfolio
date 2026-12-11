import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barook Farrukh | Art Director & UX/UI Designer",
  description: "Portfolio website of Barook Farrukh, an art director and UX/UI designer based in Macau. It shows six conceptual commercial products (a neobank app, a hiring platform, an airline app, a resort website, a grocery app and a smartwatch running app) for the US market as hand-built mockups. The page behaves like a design canvas, with multiplayer cursors, a scroll ruler, a redline spec overlay, stacked project cards, a pinned horizontal process timeline, an interactive component lab, and a black-and-white headshot beside a personal quote.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Geist+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

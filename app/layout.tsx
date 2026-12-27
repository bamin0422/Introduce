import "./globals.css";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const ogImage = {
  url: "/images/og-20261228.jpg",
  width: 1200,
  height: 630,
  alt: "민대인, Frontend Developer",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bamin-dev.pe.kr"),
  title: "민대인 포트폴리오",
  description: "안녕하세요. 민대인입니다!",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "민대인 | 포트폴리오",
    description: "프론트엔드 개발자 민대인입니다.",
    siteName: "민대인 | 포트폴리오",
    locale: "ko_KR",
    type: "website",
    url: "https://www.bamin-dev.pe.kr",
    images: ogImage,
  },
  twitter: {
    card: "summary_large_image",
    images: ogImage,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={mono.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css"
        />
      </head>
      <body className="font-sans antialiased">
        {children}</body>
      <Analytics />
    </html>
  );
}

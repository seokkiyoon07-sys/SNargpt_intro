import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SN 교육에이전트AI | SNarGPT, SNarVIS",
  icons: {
    icon: [
      { url: "/image/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/image/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/image/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "icon", url: "/image/android-chrome-192x192.png", sizes: "192x192" },
      { rel: "icon", url: "/image/android-chrome-512x512.png", sizes: "512x512" },
    ],
  },
  description: "SNarGPT, SNarVIS 교육 에이전트 AI. 학생 개개인에게 최적화된 AI 튜터를 제공합니다.",
  keywords: [
    "교육 에이전트 AI",
    "SNarGPT",
    "SNarVIS",
    "AI 튜터",
    "수능 AI",
    "AI 학습",
    "교육 AI"
  ],
  authors: [{ name: "SN 교육에이전트AI" }],
  creator: "SN 교육에이전트AI",
  publisher: "SN 교육에이전트AI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://sn-daechi.vercel.app",
    siteName: "SN 교육에이전트AI",
    title: "SN 교육에이전트AI | SNarGPT, SNarVIS",
    description: "SNarGPT, SNarVIS 교육 에이전트 AI. 학생 개개인에게 최적화된 AI 튜터를 제공합니다.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SN 교육에이전트AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SN 교육에이전트AI | SNarGPT, SNarVIS",
    description: "SNarGPT, SNarVIS 교육 에이전트 AI. 학생 개개인에게 최적화된 AI 튜터를 제공합니다.",
    images: ["/og-image.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  verification: {
    google: "your-google-verification-code",
    other: {
      "naver-site-verification": "your-naver-verification-code",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

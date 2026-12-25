import { Metadata } from "next";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ViewProvider } from "./lib/ViewContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

export const metadata: Metadata = {
  title: "로아쿤 - 재련 계산기 & 레이드 보상 정보",
  description:
    "로스트아크(로아) 재련 비용 계산기와 최신 레이드(벨가르딘, 세르카, 지평의 성당) 보상 정보를 한눈에 확인하세요. 2부 슬롯 재련 구간 비용과 골드 보상을 모두 제공합니다.",
  keywords: [
    "슬롯 재련",
    "로아 슬롯 재련",
    "로아 2부 재련",
    "위대한 불씨",
    "위대한 바늘",
    "완갑 재련 효율",
    "로아 완갑",
    "로스트아크 완갑",
    "완갑 재련",
    "로스트아크",
    "로아",
    "로아 재련 비용",
    "로아 강화 비용",
    "강화 비용 계산기",
    "재련 비용 계산기",
    "레이드",
    "레이드 보상",
    "로아 레이드 보상 사이트",
    "벨가르딘 보상",
    "벨가르딘 클골",
    "세르카 보상",
    "세르카 클골",
    "지평의 성당 보상",
    "지평의 성당 클골",

  ],
  openGraph: {
    title: "로아쿤 - 재련 계산기 & 레이드 보상 정보",
    description: "로아 재련 비용 계산과 최신 레이드 보상 정보를 한눈에!",
    url: "https://loa-koon.co.kr",
    siteName: "로아쿤",
    images: [
      {
        url: "https://loa-koon.co.kr/logo.png",
        width: 200,
        height: 200,
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "로아쿤 - 재련 계산기 & 레이드 보상 정보",
    description: "로아 재련 비용 계산과 최신 레이드 보상 정보를 한눈에!",
    images: ["https://loa-koon.co.kr/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();

  return (
    <html lang="ko">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7085791456313815" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7085791456313815"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <div className="layout-wrapper">
          <ViewProvider>
            <Header />
            <GoogleTagManager gtmId={`${process.env.GA}`} />
            <GoogleAnalytics gaId={`${process.env.GT}`} />
            {children}
            <SpeedInsights />
            <Footer currentYear={currentYear} />
          </ViewProvider>
        </div>
      </body>
    </html>
  );
}

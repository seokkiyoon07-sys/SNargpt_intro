import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Pricing from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "요금제 | 교육 에이전트 AI - SNarGPT, SNarVIS",
  description: "SNarGPT, SNarVIS 교육 에이전트 AI 요금제 안내. 정규 독학재수반, 프리미엄 수학 관리반 프로그램 수강료를 확인하세요.",
  keywords: [
    "SNarGPT 요금",
    "SNarVIS 요금",
    "AI 학습 프로그램 가격",
    "독학재수반 수강료",
    "수학 관리반 가격"
  ],
};

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

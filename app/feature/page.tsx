import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/sections/FAQ";
import Programs from "@/components/sections/Programs";
import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "서비스 소개 | SN 교육에이전트AI",
  description: "SNarGPT, SNarVIS, SNarGEN, SNarGO, SNarOCR, SN-RAG, 초지각, 그래프왕 등 SN 교육에이전트AI의 모든 AI 서비스를 소개합니다.",
  keywords: [
    "SNarGPT",
    "SNarVIS",
    "SNarGEN",
    "SNarGO",
    "SNarOCR",
    "SN-RAG",
    "초지각",
    "그래프왕",
    "AI 학습 프로그램",
    "수능 AI",
    "성적 분석",
    "오답 관리",
    "학습량 측정",
    "독학관리 시스템"
  ],
  openGraph: {
    title: "서비스 소개 | SN 교육에이전트AI",
    description: "SNarGPT, SNarVIS, SNarGEN 등 AI 기반 교육 서비스",
    url: "https://sn-daechi.vercel.app/feature",
  },
};

export default function ProgramsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <FAQ />
        <Programs />
        <Services />
      </main>
      <Footer />
    </div>
  );
}

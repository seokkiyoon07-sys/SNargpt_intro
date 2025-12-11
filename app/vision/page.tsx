import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Vision from "@/components/sections/Vision";

export const metadata: Metadata = {
  title: "Vision | 교육 에이전트 AI - SNarGPT, SNarVIS",
  description: "교육 에이전트 AI SNarGPT, SNarVIS의 비전과 철학을 소개합니다.",
  keywords: [
    "SNarGPT 비전",
    "SNarVIS 비전",
    "AI 교육 철학",
    "교육 에이전트"
  ],
};

export default function VisionPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Vision />
      </main>
      <Footer />
    </div>
  );
}

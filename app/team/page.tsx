import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Team from "@/components/sections/Team";

export const metadata: Metadata = {
  title: "팀소개 | SN 교육에이전트AI - SNarGPT, SNarVIS",
  description: "SN 교육에이전트AI를 이끄는 전문가 팀을 소개합니다. AI 교육의 미래를 만들어가는 사람들.",
  keywords: [
    "SN 교육에이전트AI 팀",
    "SNarGPT 팀",
    "SNarVIS 팀",
    "AI 교육 전문가"
  ],
};

export default function TeamPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Team />
      </main>
      <Footer />
    </div>
  );
}

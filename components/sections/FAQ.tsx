'use client';

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-sn-green text-white text-sm font-medium rounded-full mb-4">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            자주하는 질문
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            <span className="text-sn-green font-semibold">SN 교육에이전트AI</span>에 대해 궁금한 점을 확인하세요
          </p>
        </div>

        {/* 자주하는 질문 내용 - Programs.tsx에서 가져옴 */}
        <div className="mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden" style={{ maxWidth: '900px' }}>
          {/* 질문 헤더 */}
          <div className="bg-sn-green px-8 py-6">
            <h4 className="text-2xl font-bold text-white mb-2">SNarGPT는 ChatGPT와 어떻게 다른가요?</h4>
          </div>

          {/* 답변 내용 */}
          <div className="px-8 py-8">
            {/* 핵심 답변 */}
            <div className="bg-sn-bg rounded-xl p-6 mb-8 border-l-4 border-sn-green">
              <p className="text-xl font-bold text-gray-900 mb-3">
                &quot;ChatGPT는 세상을 아는 AI, SNarGPT는 학생을 아는 AI입니다.&quot;
              </p>
              <p className="text-gray-700 leading-relaxed">
                SNarGPT는 범용 GPT 엔진을 교육 데이터와 알고리즘으로 재설계하여,
                <span className="font-bold text-sn-green"> 한국 수능에 최적화된 &apos;교육 수직 AI(Vertical AI)&apos;</span>입니다.
              </p>
            </div>

            {/* 1. 비교표 */}
            <div className="mb-10">
              <h5 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-sn-green text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">1</span>
                ChatGPT vs SNarGPT 비교
              </h5>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold w-32">구분</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">ChatGPT</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold bg-sn-bg">SNarGPT</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-700">목적</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">전 세계 사용자를 위한 범용 인공지능</td>
                      <td className="border border-gray-300 px-4 py-3 bg-sn-bg font-semibold text-sn-main">수능·모의고사 중심 교육 전용 AI</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-700">학습 데이터</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">인터넷 전체(백과사전·뉴스·포럼 등)</td>
                      <td className="border border-gray-300 px-4 py-3 bg-sn-bg font-semibold text-sn-main">한국 수능 기출, 모의고사, 평가원 문항, 학생 학습 로그 등 3만 문항</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-700">언어 이해 방식</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">일반적인 대화/정보 중심</td>
                      <td className="border border-gray-300 px-4 py-3 bg-sn-bg font-semibold text-sn-main">국어·수학·영어 등 교과 구조와 문항 난이도 체계까지 이해</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-700">응답 스타일</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">포괄적 설명, 개념적</td>
                      <td className="border border-gray-300 px-4 py-3 bg-sn-bg font-semibold text-sn-main">정답률 기반, 문제풀이 로직 중심, 오답패턴 진단형</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. 기술 구조 차이 */}
            <div className="mb-10">
              <h5 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-sn-green text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">2</span>
                기술 구조 차이: General LLM vs. Vertical AI
              </h5>
              <div className="grid md:grid-cols-2 gap-6">
                {/* ChatGPT */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">C</span>
                    </div>
                    <h6 className="font-bold text-gray-900">ChatGPT</h6>
                  </div>
                  <p className="text-gray-700 mb-3">
                    GPT-5 같은 대형 언어모델 하나로 다양한 분야를 커버합니다.
                  </p>
                  <div className="bg-white rounded-lg p-3 border border-gray-300">
                    <p className="text-sm text-gray-600">→ <span className="font-semibold">&quot;넓게 얕은&quot;</span> 형태의 지능</p>
                  </div>
                </div>

                {/* SNarGPT */}
                <div className="bg-sn-bg rounded-xl p-6 border-2 border-sn-green/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-sn-green rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">S</span>
                    </div>
                    <h6 className="font-bold text-sn-main">SNarGPT</h6>
                  </div>
                  <p className="text-gray-800 mb-3 font-semibold">
                    GPT 엔진 위에 수능 구조 전용 알고리즘을 얹은 Vertical Layer AI입니다.
                  </p>
                  <div className="bg-white rounded-lg p-4 border border-sn-green/20 space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-sn-green mt-1">▸</span>
                      <p className="text-sm text-gray-700"><span className="font-bold">문항 유형 파싱</span> (예: 수학 21번은 함수적 사고형)</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-sn-green mt-1">▸</span>
                      <p className="text-sm text-gray-700"><span className="font-bold">선지 논리 트리</span> (선지별 추론 단서 인식)</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-sn-green mt-1">▸</span>
                      <p className="text-sm text-gray-700"><span className="font-bold">학생별 오답패턴 로그 연동</span> (SNarLink, SNarVIS 등과 통합)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. 데이터 파이프라인 차이 */}
            <div>
              <h5 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-sn-green text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">3</span>
                데이터 파이프라인 차이
              </h5>
              <div className="space-y-4">
                {/* ChatGPT */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold">C</span>
                    </div>
                    <div>
                      <h6 className="font-bold text-gray-900 mb-2">ChatGPT</h6>
                      <p className="text-gray-700">고정된 사전학습 데이터에 의존합니다.</p>
                    </div>
                  </div>
                </div>

                {/* SNarGPT */}
                <div className="bg-sn-bg rounded-xl p-6 border-2 border-sn-green/30">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-sn-green rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold">S</span>
                    </div>
                    <div className="flex-1">
                      <h6 className="font-bold text-sn-main mb-2">SNarGPT</h6>
                      <p className="text-gray-800 mb-3">
                        SN독학기숙학원, SN고요의숲, SNarGPT 내부의 실제 학습 데이터, 시험결과, 오답노트, 방화벽 로그를 실시간으로 반영합니다.
                      </p>
                      <div className="bg-white rounded-lg p-4 border border-sn-green/20">
                        <p className="text-sm text-gray-700">
                          → 학생마다 다른 수준과 습관을 분석해 <span className="font-bold text-sn-green">&quot;개인 맞춤형 난이도와 해설&quot;</span>을 제공합니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

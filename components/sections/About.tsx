'use client';

export default function About() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-green-100/30 to-blue-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-sn-green text-white text-sm font-medium rounded-full mb-4">About Us</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              회사소개
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              <span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent font-semibold">SN 교육에이전트AI</span>는
              학생 개개인에게 최적화된 AI 튜터를 제공합니다.
            </p>
          </div>

          {/* 회사 소개 카드들 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* 미션 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-sn-green/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mission</h3>
              <p className="text-gray-600">
                AI 기술을 통해 모든 학생이 자신만의 학습 여정을 효과적으로 설계하고 실현할 수 있도록 지원합니다.
              </p>
            </div>

            {/* 비전 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-sn-green/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Vision</h3>
              <p className="text-gray-600">
                교육의 미래를 선도하는 AI 기반 학습 플랫폼으로, 개인화된 교육의 새로운 패러다임을 제시합니다.
              </p>
            </div>

            {/* 핵심 가치 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-sn-green/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Core Values</h3>
              <p className="text-gray-600">
                학생 중심의 사고, 지속적인 혁신, 데이터 기반의 의사결정으로 최상의 교육 경험을 제공합니다.
              </p>
            </div>
          </div>

          {/* 주요 서비스 */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">주요 서비스</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* SNarGPT */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sn-green to-sn-green-light rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">G</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">SNarGPT</h3>
                  <p className="text-gray-600 text-sm">
                    AI 기반 학습 도우미로, 학생의 질문에 즉각적이고 정확한 답변을 제공합니다.
                    맞춤형 학습 콘텐츠와 실시간 피드백으로 효율적인 학습을 지원합니다.
                  </p>
                </div>
              </div>

              {/* SNarVIS */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sn-green to-sn-green-light rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">SNarVIS</h3>
                  <p className="text-gray-600 text-sm">
                    학습 데이터 시각화 플랫폼으로, 학생의 성적 추이와 학습 패턴을
                    직관적으로 분석하여 맞춤형 학습 전략을 제시합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

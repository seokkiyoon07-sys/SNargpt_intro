'use client';

export default function Services() {
  const services = [
    {
      id: 'snargpt',
      name: 'SNarGPT',
      icon: 'G',
      tagline: '수능 전문 AI 학습 도우미',
      description: 'SNargo와 SNarVIS를 호출하고, 대화형으로 학생이 사용할 수 있는 AI 툴입니다.',
      features: [
        '수능/모의고사 문제 즉시 풀이',
        '다양한 풀이 방법 제시 (대수적, 그래프적 등)',
        '후속 질문으로 심층 학습 가능',
        '24시간 실시간 질의응답',
      ],
      color: 'from-blue-500 to-purple-500',
      borderColor: 'border-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 'snarvis',
      name: 'SNarVIS',
      icon: 'V',
      tagline: '수능 비서 AI 에이전트',
      description: '학생이 공부에만 집중할 수 있도록, 수능 비서 역할을 하는 AI 에이전트입니다.',
      features: [
        '인터넷 검색으로 정답/해설 찾기',
        '유사 기출문제 추천',
        '오답 패턴 분석 및 리포트',
        '학원 생활 정보 제공 (식단, 일정 등)',
      ],
      color: 'from-purple-500 to-pink-500',
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      id: 'snargen',
      name: 'SNarGEN',
      icon: 'GEN',
      tagline: 'AI 문제 생성 시스템',
      description: '학생의 취약점을 분석하여 맞춤형 문제를 자동으로 생성합니다.',
      features: [
        '취약 유형 기반 문제 자동 생성',
        '난이도 맞춤 설정',
        '유사 문제 무한 생성',
        '오답 패턴 기반 변형 문제',
      ],
      color: 'from-green-500 to-teal-500',
      borderColor: 'border-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 'snargo',
      name: 'SNarGO',
      icon: 'GO',
      tagline: '수학문제 풀이 전용 AI',
      description: '수학 문제 풀이에 특화된 AI로, 물리까지 탁월한 성능을 보입니다.',
      features: [
        '수학 문제 99.9% 정확도 풀이',
        '물리 문제도 탁월한 성능',
        'LaTeX 수식 완벽 지원',
        '단계별 상세 풀이 제공',
      ],
      color: 'from-orange-500 to-red-500',
      borderColor: 'border-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      id: 'snarocr',
      name: 'SNarOCR',
      icon: 'OCR',
      tagline: '답안지 자동 인식 시스템',
      description: '모의고사 답안지를 스캔하면 자동으로 채점하고 오답을 분석합니다.',
      features: [
        'OMR 답안지 자동 인식',
        '손글씨 답안 인식',
        '자동 채점 및 성적 기록',
        '오답 자동 분류 및 저장',
      ],
      color: 'from-cyan-500 to-blue-500',
      borderColor: 'border-cyan-500',
      bgColor: 'bg-cyan-500/10',
    },
    {
      id: 'sn-rag',
      name: 'SN-RAG',
      icon: 'RAG',
      tagline: '검색 증강 생성 시스템',
      description: '수능 기출 3만 문항 데이터베이스와 연동된 검색 증강 생성 시스템입니다.',
      features: [
        '3만+ 기출문항 DB 연동',
        '실시간 정보 검색 및 생성',
        '출처 명시 및 근거 제시',
        '최신 입시 정보 반영',
      ],
      color: 'from-indigo-500 to-purple-500',
      borderColor: 'border-indigo-500',
      bgColor: 'bg-indigo-500/10',
    },
    {
      id: 'chojigak',
      name: '초지각',
      icon: '초',
      tagline: '멀티모달 인지 시스템',
      description: '이미지, 수식, 그래프 등을 인식하고 이해하는 멀티모달 AI 시스템입니다.',
      features: [
        '문제 이미지 자동 인식',
        '수식/그래프 정확한 해석',
        '손글씨 문제도 인식',
        '다양한 포맷 지원 (PDF, 이미지 등)',
      ],
      color: 'from-pink-500 to-rose-500',
      borderColor: 'border-pink-500',
      bgColor: 'bg-pink-500/10',
    },
    {
      id: 'graphwang',
      name: '그래프왕',
      icon: '왕',
      tagline: '그래프 분석 특화 AI',
      description: '함수 그래프를 분석하고 시각화하는 데 특화된 AI 시스템입니다.',
      features: [
        '함수 그래프 자동 생성',
        '그래프 해석 및 분석',
        '그래프 기반 풀이 제시',
        '시각적 학습 지원',
      ],
      color: 'from-amber-500 to-orange-500',
      borderColor: 'border-amber-500',
      bgColor: 'bg-amber-500/10',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-sn-green text-white text-sm font-medium rounded-full mb-4">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            SN AI 서비스 전체 소개
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            <span className="text-sn-green font-semibold">SN 교육에이전트AI</span>가 제공하는
            모든 AI 서비스를 한눈에 확인하세요.
          </p>
        </div>

        {/* 서비스 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-6 shadow-lg border-2 ${service.borderColor} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              {/* 아이콘 */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                <span className="text-white font-bold text-lg">{service.icon}</span>
              </div>

              {/* 서비스명 & 태그라인 */}
              <h3 className="text-xl font-bold text-gray-900 mb-1">{service.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{service.tagline}</p>

              {/* 설명 */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* 기능 목록 */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-sn-green mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 하단 CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-sn-green/10 to-sn-green-light/10 rounded-2xl p-8 border border-sn-green/20">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              모든 서비스를 직접 체험해보세요
            </h3>
            <p className="text-gray-600 mb-6">
              SNarGPT에서 모든 AI 서비스를 통합적으로 사용할 수 있습니다.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="https://snargpt.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-sn-green text-white font-medium rounded-lg hover:bg-sn-green-dark transition-colors"
              >
                SNarGPT 체험하기
              </a>
              <a
                href="/pricing#contact"
                className="inline-block px-6 py-3 border border-sn-green text-sn-green font-medium rounded-lg hover:bg-sn-green/10 transition-colors"
              >
                상담 신청하기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

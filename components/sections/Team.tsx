'use client';

import Image from 'next/image';

export default function Team() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-green-100/30 to-blue-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="relative z-10 py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-sn-green text-white text-sm font-medium rounded-full mb-4">Our Team</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              팀소개
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              <span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent font-semibold">SN 교육에이전트AI</span>의
              조직 구조를 소개합니다.
            </p>
          </div>

          {/* 조직도 */}
          <div className="relative w-[700px] max-w-full mx-auto">
            {/* SN 로고 - 최상단 중앙 */}
            <div className="flex justify-center mb-0">
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-sn-green">
                <Image
                  src="/image/sn-logo.png"
                  alt="SN Logo"
                  width={48}
                  height={48}
                  className="h-12 w-auto"
                />
              </div>
            </div>

            {/* SN에서 가로선까지 세로선 */}
            <div className="flex justify-center">
              <div className="w-0.5 h-10 bg-sn-green"></div>
            </div>

            {/* 가로선 */}
            <div className="mx-[70px] h-0.5 bg-sn-green"></div>

            {/* 본부, 연구소, 운영 - 동일 간격, 하단 정렬 */}
            <div className="flex justify-between mx-[70px]">
              {/* 학원 사업본부 컬럼 - 70px 왼쪽으로 이동 */}
              <div className="flex flex-col items-center ml-[-70px]">
                <div className="w-0.5 h-10 bg-sn-green"></div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px]">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">학</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight">학원<br/>사업본부</h3>
                  <p className="text-xs text-gray-500 mt-1">Academy</p>
                </div>
              </div>

              {/* 연구소 컬럼 */}
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-10 bg-sn-green"></div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px]">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">연</span>
                  </div>
                  <h3 className="font-bold text-gray-900">연구소</h3>
                  <p className="text-xs text-gray-500 mt-1">Research Lab</p>
                </div>
              </div>

              {/* 운영 컬럼 - 70px 오른쪽으로 이동 */}
              <div className="flex flex-col items-center mr-[-70px]">
                <div className="w-0.5 h-10 bg-sn-green"></div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px]">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">운</span>
                  </div>
                  <h3 className="font-bold text-gray-900">운영</h3>
                  <p className="text-xs text-gray-500 mt-1">Operations</p>
                </div>
              </div>
            </div>

            {/* 하위 조직들 - 하단 정렬 */}
            <div className="flex justify-between items-end mx-[70px]">
              {/* 학원 사업본부 하위 - SN독학기숙학원, SN고요의숲 - 70px 왼쪽으로 이동 */}
              <div className="flex flex-col items-center w-[140px] ml-[-70px]">
                <div className="w-0.5 h-10 bg-sn-green"></div>
                <div className="w-[200px] h-0.5 bg-sn-green"></div>
                <div className="flex justify-between w-[200px]">
                  <div className="w-0.5 h-10 bg-sn-green"></div>
                  <div className="w-0.5 h-10 bg-sn-green"></div>
                </div>
                <div className="flex justify-between w-[200px]">
                  {/* SN독학기숙학원 - 카드를 70px 왼쪽으로 이동해서 세로선 중심에 맞춤 */}
                  <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px] h-[140px] ml-[-70px]">
                    <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">독</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">SN<br/>독학기숙학원</h3>
                    <p className="text-xs text-gray-500 mt-1">Boarding</p>
                  </div>
                  {/* SN고요의숲 - 카드를 70px 오른쪽으로 이동해서 세로선 중심에 맞춤 */}
                  <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px] h-[140px] mr-[-70px]">
                    <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">숲</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">SN<br/>고요의숲</h3>
                    <p className="text-xs text-gray-500 mt-1">독학재수학원</p>
                  </div>
                </div>
              </div>

              {/* 연구소 하위 - 데이터 */}
              <div className="flex flex-col items-center w-[140px]">
                <div className="w-0.5 h-[110px] bg-sn-green"></div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px] h-[140px]">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">데</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight"><br/>데이터</h3>
                  <p className="text-xs text-gray-500 mt-1">Data</p>
                </div>
              </div>

              {/* 운영 하위 - 마케팅 - 70px 오른쪽으로 이동 */}
              <div className="flex flex-col items-center w-[140px] mr-[-70px]">
                <div className="w-0.5 h-[110px] bg-sn-green"></div>
                <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300 w-[140px] h-[140px]">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-sn-green to-sn-green-light rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">마</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight"><br/>마케팅</h3>
                  <p className="text-xs text-gray-500 mt-1">Marketing</p>
                </div>
              </div>
            </div>
          </div>

          {/* 팀 가치 섹션 */}
          <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">우리가 추구하는 가치</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-sn-green/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">혁신</h3>
                <p className="text-gray-600 text-sm">AI 기술로 교육의 새로운 패러다임을 만들어갑니다.</p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-sn-green/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">협업</h3>
                <p className="text-gray-600 text-sm">다양한 전문성을 가진 팀원들이 함께 성장합니다.</p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-sn-green/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-sn-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">학생 중심</h3>
                <p className="text-gray-600 text-sm">모든 결정은 학생의 성장을 최우선으로 합니다.</p>
              </div>
            </div>
          </div>

          {/* 채용 안내 */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-sn-green/10 to-sn-green-light/10 rounded-2xl p-8 border border-sn-green/20">
              <h3 className="text-xl font-bold text-gray-900 mb-3">함께 성장할 팀원을 찾습니다</h3>
              <p className="text-gray-600 mb-6">
                교육의 미래를 함께 만들어갈 열정적인 인재를 기다립니다.
              </p>
              <a
                href="/pricing#contact"
                className="inline-block px-6 py-3 bg-sn-green text-white font-medium rounded-lg hover:bg-sn-green-dark transition-colors"
              >
                문의하기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

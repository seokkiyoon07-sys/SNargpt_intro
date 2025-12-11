'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSiteDropdownOpen, setIsSiteDropdownOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);

  const serviceCategories = [
    {
      category: 'AI 학습 도우미',
      services: [
        { id: 'snargpt', name: 'SNarGPT', tagline: '수능 전문 AI 학습 도우미' },
        { id: 'snarvis', name: 'SNarVIS', tagline: '수능 비서 AI 에이전트' },
        { id: 'snargo', name: 'SNarGO', tagline: '수학문제 풀이 전용 AI' },
      ]
    },
    {
      category: '문제 생성 & 분석',
      services: [
        { id: 'snargen', name: 'SNarGEN', tagline: 'AI 문제 생성 시스템' },
        { id: 'snarocr', name: 'SNarOCR', tagline: '답안지 자동 인식 시스템' },
        { id: 'graphwang', name: '그래프왕', tagline: '그래프 분석 특화 AI' },
      ]
    },
    {
      category: '데이터 & 인프라',
      services: [
        { id: 'sn-rag', name: 'SN-RAG', tagline: '검색 증강 생성 시스템' },
        { id: 'chojigak', name: '초지각', tagline: '멀티모달 인지 시스템' },
      ]
    }
  ];

  const sites = [
    { name: 'SN고요의숲(대치)', url: 'https://daechi.snacademy.co.kr' },
    { name: 'SN독학기숙학원', url: 'https://www.snacademy.co.kr' },
    { name: 'SNarGPT', url: 'https://snargpt.ai' },
    { name: 'SN블로그', url: 'https://blog.snacademy.co.kr' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* 로고 */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/image/sn-logo.png"
                alt="SN Logo"
                width={40}
                height={40}
                className="h-10 w-auto"
                priority
              />
              <div className="flex flex-col">
                <span className="text-lg font-medium text-gray-900">교육 에이전트 AI</span>
                <span className="text-xs text-gray-600">SNarGPT, SNarVIS</span>
              </div>
            </Link>
          </div>

          {/* 데스크톱 메뉴 + CTA - 오른쪽 정렬 */}
          <div className="hidden md:flex md:items-center md:space-x-6 ml-auto">
            <a href="/vision" className="relative text-gray-700 hover:text-sn-green hover:font-semibold transition-colors group">
              Vision
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sn-green to-sn-green-light group-hover:w-full transition-all duration-300"></span>
            </a>
            {/* 서비스 소개 드롭다운 */}
            <div className="relative">
              <button
                onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                className="relative text-gray-700 hover:text-sn-green hover:font-semibold transition-colors group flex items-center gap-1"
              >
                서비스 소개
                <svg className={`w-4 h-4 transition-transform ${isServiceDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sn-green to-sn-green-light group-hover:w-full transition-all duration-300"></span>
              </button>

              {isServiceDropdownOpen && (
                <div className="absolute left-0 mt-2 w-[500px] bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                  <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                    <a href="/feature" className="text-xs font-semibold text-gray-500 hover:text-sn-green">AI 서비스 전체보기 →</a>
                    <a
                      href="/feature#faq"
                      className="text-xs font-semibold text-sn-green hover:text-sn-green-dark"
                    >
                      자주묻는질문 FAQ
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-0">
                    {/* 왼쪽 열 - AI 학습 도우미 */}
                    <div className="border-r border-gray-100">
                      <div className="px-4 py-2 bg-gray-50">
                        <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{serviceCategories[0].category}</span>
                      </div>
                      {serviceCategories[0].services.map((service) => (
                        <a
                          key={service.id}
                          href={`/feature#${service.id}`}
                          className="block px-4 py-2.5 hover:bg-sn-green/10 transition-all"
                        >
                          <span className="text-sm font-medium text-gray-900">{service.name}</span>
                          <span className="block text-xs text-gray-500">{service.tagline}</span>
                        </a>
                      ))}
                      {/* 데이터 & 인프라 */}
                      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                        <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{serviceCategories[2].category}</span>
                      </div>
                      {serviceCategories[2].services.map((service) => (
                        <a
                          key={service.id}
                          href={`/feature#${service.id}`}
                          className="block px-4 py-2.5 hover:bg-sn-green/10 transition-all"
                        >
                          <span className="text-sm font-medium text-gray-900">{service.name}</span>
                          <span className="block text-xs text-gray-500">{service.tagline}</span>
                        </a>
                      ))}
                    </div>
                    {/* 오른쪽 열 - 문제 생성 & 분석 */}
                    <div>
                      <div className="px-4 py-2 bg-gray-50">
                        <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{serviceCategories[1].category}</span>
                      </div>
                      {serviceCategories[1].services.map((service) => (
                        <a
                          key={service.id}
                          href={`/feature#${service.id}`}
                          className="block px-4 py-2.5 hover:bg-sn-green/10 transition-all"
                        >
                          <span className="text-sm font-medium text-gray-900">{service.name}</span>
                          <span className="block text-xs text-gray-500">{service.tagline}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <a href="/pricing" className="relative text-gray-700 hover:text-sn-green hover:font-semibold transition-colors group">
              요금제
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sn-green to-sn-green-light group-hover:w-full transition-all duration-300"></span>
            </a>
            {/* 회사소개 드롭다운 */}
            <div className="relative">
              <button
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                className="relative text-gray-700 hover:text-sn-green hover:font-semibold transition-colors group flex items-center gap-1"
              >
                회사소개
                <svg className={`w-4 h-4 transition-transform ${isAboutDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sn-green to-sn-green-light group-hover:w-full transition-all duration-300"></span>
              </button>

              {isAboutDropdownOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                  <a
                    href="/about"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-sn-green/10 hover:text-sn-green transition-all"
                    onClick={() => setIsAboutDropdownOpen(false)}
                  >
                    회사소개
                  </a>
                  <a
                    href="/team"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-sn-green/10 hover:text-sn-green transition-all"
                    onClick={() => setIsAboutDropdownOpen(false)}
                  >
                    팀소개
                  </a>
                </div>
              )}
            </div>

            {/* 구분선 */}
            <div className="w-px h-5 bg-gray-300"></div>

            {/* 사이트 선택 드롭다운 - 아이콘만 */}
            <div className="relative">
              <button
                onClick={() => setIsSiteDropdownOpen(!isSiteDropdownOpen)}
                className="p-2 text-gray-600 hover:text-sn-green transition-colors rounded-lg hover:bg-gray-100"
                title="다른 사이트"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </button>

              {isSiteDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                  <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500">다른 사이트</p>
                  </div>
                  {sites.map((site, index) => (
                    <a
                      key={index}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-sn-green/10 hover:text-sn-green transition-all"
                      onClick={() => setIsSiteDropdownOpen(false)}
                    >
                      {site.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              aria-label="메뉴"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 모바일 메뉴 */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a
                href="/vision"
                className="text-gray-700 hover:text-gray-900 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Vision
              </a>
              <div>
                <a
                  href="/feature"
                  className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  서비스 소개
                </a>
                <div className="ml-4 mt-2 space-y-3">
                  <a
                    href="/feature#faq"
                    className="block text-sm text-sn-green font-medium hover:text-sn-green-dark transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    자주묻는질문
                  </a>
                  {serviceCategories.map((category) => (
                    <div key={category.category} className="space-y-1">
                      <span className="block text-xs font-bold text-gray-500 uppercase tracking-wide">{category.category}</span>
                      {category.services.map((service) => (
                        <a
                          key={service.id}
                          href={`/feature#${service.id}`}
                          className="block text-sm text-gray-600 hover:text-sn-green transition-colors pl-2"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {service.name}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <a
                href="/pricing"
                className="text-gray-700 hover:text-gray-900 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                요금제
              </a>
              <a
                href="/about"
                className="text-gray-700 hover:text-gray-900 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                회사소개
              </a>
              <a
                href="/team"
                className="text-gray-700 hover:text-gray-900 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                팀소개
              </a>
              {/* 사이트 링크 */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-2 font-semibold">다른 사이트로 이동</p>
                {sites.map((site, index) => (
                  <a
                    key={index}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-gray-700 hover:text-sn-green transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {site.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

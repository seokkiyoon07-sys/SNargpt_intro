'use client';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-green-100/30 to-blue-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="relative z-10">
        {/* 헤드라인 - 화면 중앙에 배치 */}
        <div className="min-h-screen flex items-center justify-center text-center py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight px-4 animate-fade-in-up">
              <span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent">SNarGPT</span> & <span className="bg-gradient-to-r from-sn-green-light to-sn-green bg-clip-text text-transparent">SNarVIS</span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-gray-600 animate-fade-in-up">
              교육 에이전트 AI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

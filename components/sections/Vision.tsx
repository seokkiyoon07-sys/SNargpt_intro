'use client';

export default function Vision() {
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
            <span className="inline-block px-4 py-1.5 bg-sn-green text-white text-sm font-medium rounded-full mb-8">Our Vision</span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-relaxed md:leading-loose px-4 animate-fade-in-up">
              우주적 위협에 대비하기 위해
              <br className="mb-2 md:mb-4" />
              <span className="block mt-4 md:mt-6">개개인에게 <span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent">방패</span>와 <span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent">죽창</span>을 달아주고</span>
              <span className="block mt-4 md:mt-6"><span className="bg-gradient-to-r from-sn-green to-sn-green-light bg-clip-text text-transparent">눈</span>을 달아줘서</span>
              <span className="block mt-4 md:mt-6">알아서 악당들을 박살내게 한다.</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}

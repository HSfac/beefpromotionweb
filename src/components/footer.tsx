import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-orange-400 mb-4">삼겹왕</h3>
            <p className="text-gray-300 mb-4">
              대한민국 최고의 삼겹살 프랜차이즈
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>주소: 서울특별시 강남구 테헤란로 123</p>
              <p>대표전화: 02-1234-5678</p>
              <p>이메일: info@samgyeopwang.com</p>
            </div>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="font-semibold mb-4">빠른 링크</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="text-gray-300 hover:text-orange-400">
                  메뉴
                </Link>
              </li>
              <li>
                <Link href="/stores" className="text-gray-300 hover:text-orange-400">
                  매장찾기
                </Link>
              </li>
              <li>
                <Link href="/franchise" className="text-gray-300 hover:text-orange-400">
                  가맹문의
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-orange-400">
                  이벤트
                </Link>
              </li>
            </ul>
          </div>

          {/* 고객센터 */}
          <div>
            <h4 className="font-semibold mb-4">고객센터</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p>평일: 09:00 - 18:00</p>
              <p>토요일: 09:00 - 15:00</p>
              <p>일요일: 휴무</p>
              <p className="text-orange-400 font-medium">1588-1234</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 삼겹왕. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
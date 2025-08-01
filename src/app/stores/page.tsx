'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Store } from '@/types'
import { formatPhoneNumber } from '@/lib/utils'

// 임시 데이터 (나중에 Supabase에서 가져올 예정)
const mockStores: Store[] = [
  {
    id: '1',
    name: '삼겹왕 강남점',
    address: '서울특별시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    latitude: 37.5172,
    longitude: 127.0473,
    opening_hours: '매일 11:00-23:00',
    is_open: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '2',
    name: '삼겹왕 홍대점',
    address: '서울특별시 마포구 홍익로 456',
    phone: '02-2345-6789',
    latitude: 37.5519,
    longitude: 126.9222,
    opening_hours: '매일 11:00-24:00',
    is_open: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '3',
    name: '삼겹왕 부산점',
    address: '부산광역시 해운대구 해운대로 789',
    phone: '051-3456-7890',
    latitude: 35.1586,
    longitude: 129.1604,
    opening_hours: '매일 11:00-23:00',
    is_open: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '4',
    name: '삼겹왕 대구점',
    address: '대구광역시 중구 동성로 321',
    phone: '053-4567-8901',
    latitude: 35.8714,
    longitude: 128.6014,
    opening_hours: '매일 11:00-23:00',
    is_open: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '5',
    name: '삼겹왕 인천점',
    address: '인천광역시 남동구 구월로 654',
    phone: '032-5678-9012',
    latitude: 37.4563,
    longitude: 126.7052,
    opening_hours: '매일 11:00-23:00',
    is_open: false,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  }
]

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')

  useEffect(() => {
    // 나중에 Supabase에서 데이터를 가져올 예정
    setStores(mockStores)
  }, [])

  const regions = [
    { value: 'all', label: '전체' },
    { value: '서울', label: '서울' },
    { value: '부산', label: '부산' },
    { value: '대구', label: '대구' },
    { value: '인천', label: '인천' },
  ]

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = selectedRegion === 'all' || store.address.includes(selectedRegion)
    return matchesSearch && matchesRegion
  })

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`
  }

  const handleDirections = (address: string) => {
    const encodedAddress = encodeURIComponent(address)
    window.open(`https://map.naver.com/v5/search/${encodedAddress}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 섹션 */}
      <section className="bg-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">매장 찾기</h1>
          <p className="text-xl">가장 가까운 삼겹왕 매장을 찾아보세요</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 검색 필터 */}
        <section className="mb-8">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>매장 검색</CardTitle>
              <CardDescription>지역이나 매장명으로 검색해보세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="매장명 또는 주소로 검색..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="md:w-48">
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600 focus:ring-offset-2"
                  >
                    {regions.map((region) => (
                      <option key={region.value} value={region.value}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 매장 목록 */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              검색 결과 ({filteredStores.length}개 매장)
            </h2>
          </div>
          
          {filteredStores.length === 0 ? (
            <Card className="text-center py-12 shadow-md">
              <CardContent>
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-gray-600">
                  다른 검색어나 지역을 선택해 보세요
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredStores.map((store) => (
                <Card key={store.id} className="shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{store.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              store.is_open
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {store.is_open ? '🟢 영업중' : '🔴 영업종료'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm mt-1">📍</span>
                        <div>
                          <p className="text-gray-900">{store.address}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-sm">📞</span>
                        <p className="text-gray-900">{formatPhoneNumber(store.phone)}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-sm">🕒</span>
                        <p className="text-gray-900">{store.opening_hours}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-6">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCall(store.phone)}
                        className="flex-1"
                      >
                        📞 전화걸기
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleDirections(store.address)}
                        className="flex-1"
                      >
                        🗺️ 길찾기
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* 신규 매장 개설 안내 */}
        <section className="mt-16">
          <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200 shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-900">
                내 지역에 삼겹왕이 없나요?
              </CardTitle>
              <CardDescription className="text-lg">
                새로운 매장 개설을 원하시면 가맹 문의를 해주세요
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button size="lg" asChild>
                <a href="/franchise">가맹 문의하기</a>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MenuItem } from '@/types'
import { formatPrice } from '@/lib/utils'

// 임시 데이터 (나중에 Supabase에서 가져올 예정)
const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: '삼겹왕 세트',
    description: '프리미엄 삼겹살 + 된장찌개 + 밑반찬 + 공기밥',
    price: 24000,
    image_url: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400&h=300&fit=crop',
    category: 'set',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '2',
    name: '프리미엄 삼겹살',
    description: '1등급 국내산 삼겹살 200g - 숯불에 구워내는 진짜 맛',
    price: 18000,
    image_url: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop',
    category: 'meat',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '3',
    name: '목살구이',
    description: '부드러운 목살 200g - 육즙이 풍부한 부위',
    price: 16000,
    image_url: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop',
    category: 'meat',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '4',
    name: '매운 갈비찜',
    description: '특제 양념으로 만든 매콤달콤한 갈비찜 - 시그니처 메뉴',
    price: 28000,
    image_url: 'https://images.unsplash.com/photo-1512003867696-6d5ce6835040?w=400&h=300&fit=crop',
    category: 'meat',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '5',
    name: '된장찌개',
    description: '구수한 된장찌개 - 집에서 끓인 듯한 깊은 맛',
    price: 8000,
    image_url: 'https://images.unsplash.com/photo-1563379091139-54a38684c0b3?w=400&h=300&fit=crop',
    category: 'side',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '6',
    name: '김치찌개',
    description: '얼큰한 김치찌개 - 묵은지와 돼지고기의 조화',
    price: 8000,
    image_url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
    category: 'side',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '7',
    name: '해물파전',
    description: '신선한 해물이 가득한 바삭한 파전 - 비 오는 날 필수',
    price: 15000,
    image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    category: 'side',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '8',
    name: '참이슬 소주',
    description: '참이슬 360ml - 삼겹살과 찰떡궁합',
    price: 4000,
    image_url: 'https://images.unsplash.com/photo-1589988263374-3a815b7d8fe0?w=400&h=300&fit=crop',
    category: 'drink',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '9',
    name: '카스 맥주',
    description: '카스 500ml - 시원하고 깔끔한 맛',
    price: 5000,
    image_url: 'https://images.unsplash.com/photo-1517467139951-f5a925c9cd04?w=400&h=300&fit=crop',
    category: 'drink',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '10',
    name: '제로 콜라',
    description: '코카콜라 제로 500ml - 깔끔한 청량감',
    price: 3000,
    image_url: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop',
    category: 'drink',
    is_popular: false,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '11',
    name: '마라 삼겹살',
    description: '얼얼한 마라 양념과 삼겹살의 환상적인 조합',
    price: 22000,
    image_url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
    category: 'meat',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  },
  {
    id: '12',
    name: '치즈 삼겹살',
    description: '모짜렐라 치즈와 삼겹살의 완벽한 만남',
    price: 20000,
    image_url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop',
    category: 'meat',
    is_popular: true,
    is_available: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01'
  }
]

const categoryNames = {
  set: '세트 메뉴',
  meat: '고기 메뉴',
  side: '사이드 메뉴',
  drink: '음료'
}

const categoryEmojis = {
  set: '🍽️',
  meat: '🥩',
  side: '🥘',
  drink: '🥤'
}

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])

  useEffect(() => {
    // 나중에 Supabase에서 데이터를 가져올 예정
    setMenuItems(mockMenuItems)
  }, [])

  const categories = ['all', 'set', 'meat', 'side', 'drink']
  
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory)

  const popularItems = menuItems.filter(item => item.is_popular)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 섹션 */}
      <section className="bg-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">삼겹왕 메뉴</h1>
          <p className="text-xl">신선한 재료로 만든 최고의 맛을 경험하세요</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 인기 메뉴 섹션 */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">⭐ 인기 메뉴</h2>
            <p className="text-lg text-gray-600">고객들이 가장 사랑하는 메뉴들</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map((item) => (
              <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-orange-200">
                <div className="relative">
                  {item.image_url && (
                    <div className="h-48 overflow-hidden relative">
                      <Image 
                        src={item.image_url} 
                        alt={item.name}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                    🔥 인기
                  </div>
                </div>
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50">
                  <CardTitle className="text-center text-xl">{item.name}</CardTitle>
                  <CardDescription className="text-center text-lg font-semibold text-orange-600">
                    {formatPrice(item.price)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-center text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 카테고리 필터 */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="mb-2"
              >
                {category === 'all' ? '전체' : categoryNames[category as keyof typeof categoryNames]}
              </Button>
            ))}
          </div>
        </div>

        {/* 메뉴 목록 */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  {item.image_url && (
                    <div className="h-40 overflow-hidden relative">
                      <Image 
                        src={item.image_url} 
                        alt={item.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  {item.is_popular && (
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg">
                      ⭐ 인기
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                    {categoryNames[item.category as keyof typeof categoryNames]}
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{item.name}</CardTitle>
                      <CardDescription className="text-lg font-bold text-orange-600">
                        {formatPrice(item.price)}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <span className="text-lg">
                        {categoryEmojis[item.category as keyof typeof categoryEmojis]}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      item.is_available 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.is_available ? '주문 가능' : '품절'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="mt-16 text-center bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            삼겹왕 매장에서 직접 맛보세요!
          </h3>
          <p className="text-lg text-gray-600 mb-6">
            가까운 매장을 찾아 신선한 삼겹살의 진짜 맛을 경험해보세요
          </p>
          <Button size="lg" asChild>
            <a href="/stores">매장 찾기</a>
          </Button>
        </section>
      </div>
    </div>
  )
}
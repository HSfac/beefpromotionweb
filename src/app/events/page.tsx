'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Event } from '@/types'

// 임시 데이터 (나중에 Supabase에서 가져올 예정)
const mockEvents: Event[] = [
  {
    id: '1',
    title: '🎉 신규 매장 오픈 기념 할인',
    content: `삼겹왕 신규 매장 오픈을 기념하여 모든 메뉴 20% 할인을 진행합니다!
    
    📅 기간: 2024년 1월 1일 ~ 1월 31일
    🏪 대상 매장: 삼겹왕 강남점, 홍대점
    🎁 혜택: 
    - 모든 메뉴 20% 할인
    - 음료 1+1 서비스
    - 첫 방문 고객 소주 무료 제공
    
    이 기회를 놓치지 마세요!`,
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    start_date: '2024-01-01',
    end_date: '2024-01-31',
    is_active: true,
    created_at: '2023-12-15'
  },
  {
    id: '2',
    title: '👨‍💼 가맹점주 모집 특별 혜택',
    content: `삼겹왕과 함께 성공하세요! 가맹점주 모집을 위한 특별 혜택을 제공합니다.
    
    📅 기간: 2024년 2월 1일 ~ 2월 29일
    💰 혜택:
    - 가맹비 30% 할인 (700만원 → 490만원)
    - 인테리어 지원비 500만원 추가 제공
    - 3개월 로열티 면제
    - 전담 매니저 1:1 케어 서비스
    
    📞 문의: 1588-1234
    💻 온라인 상담: 가맹 문의 페이지에서 신청 가능
    
    검증된 비즈니스 모델로 안정적인 창업을 시작하세요!`,
    image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    start_date: '2024-02-01',
    end_date: '2024-02-29',
    is_active: true,
    created_at: '2024-01-15'
  },
  {
    id: '3',
    title: '🌸 봄맞이 신메뉴 출시',
    content: `봄을 맞아 새로운 메뉴를 선보입니다!
    
    🆕 신메뉴:
    - 봄나물 삼겹살 (25,000원)
    - 딸기 막걸리 (8,000원)
    - 봄나물 비빔밥 (12,000원)
    
    📅 출시일: 2024년 3월 1일
    🎁 이벤트: 신메뉴 주문 시 봄나물 반찬 무료 제공
    
    신선한 봄나물과 삼겹살의 조화를 느껴보세요!`,
    image_url: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800',
    start_date: '2024-03-01',
    end_date: '2024-03-31',
    is_active: false,
    created_at: '2024-02-20'
  },
  {
    id: '4',
    title: '💕 연인의 날 커플 할인',
    content: `연인의 날을 맞아 커플 고객을 위한 특별 할인을 진행합니다!
    
    📅 기간: 2024년 2월 10일 ~ 2월 20일
    👫 대상: 2인 이상 방문 고객
    🎁 혜택:
    - 세트 메뉴 2개 주문 시 15% 할인
    - 커플 사진 촬영 이벤트 (포토존 운영)
    - 디저트 무료 제공
    
    사랑하는 사람과 함께 맛있는 삼겹살을 즐기세요!`,
    image_url: undefined,
    start_date: '2024-02-10',
    end_date: '2024-02-20',
    is_active: false,
    created_at: '2024-02-01'
  },
  {
    id: '5',
    title: '🎂 삼겹왕 창립 기념일',
    content: `삼겹왕 창립 5주년을 기념하는 대규모 이벤트를 진행합니다!
    
    📅 기간: 2024년 4월 1일 ~ 4월 30일
    🎉 이벤트:
    - 전 메뉴 25% 할인
    - 매일 선착순 50명 무료 음료 제공
    - 인스타그램 해시태그 이벤트
    - 가족 세트 특가 제공
    - 창립 기념 굿즈 증정
    
    5년간 사랑해주신 고객님들께 감사드립니다!`,
    image_url: undefined,
    start_date: '2024-04-01',
    end_date: '2024-04-30',
    is_active: false,
    created_at: '2024-03-15'
  }
]

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState<'all' | 'active' | 'ended'>('all')

  useEffect(() => {
    // 나중에 Supabase에서 데이터를 가져올 예정
    setEvents(mockEvents)
  }, [])

  const filteredEvents = events.filter(event => {
    if (filter === 'active') return event.is_active
    if (filter === 'ended') return !event.is_active
    return true
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const isEventActive = (event: Event) => {
    const now = new Date()
    const startDate = new Date(event.start_date)
    const endDate = new Date(event.end_date)
    return now >= startDate && now <= endDate && event.is_active
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 섹션 */}
      <motion.section 
        className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 text-white py-20 relative overflow-hidden"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            🎉 이벤트 & 공지사항
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-orange-100"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            삼겹왕의 다양한 이벤트와 새소식을 확인하세요
          </motion.p>
        </div>
        
        {/* 떠다니는 이모지 */}
        <motion.div
          className="absolute top-10 left-10 text-4xl opacity-20"
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🎊
        </motion.div>
        <motion.div
          className="absolute top-16 right-16 text-3xl opacity-20"
          animate={{ y: [0, 15, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          🎁
        </motion.div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 필터 버튼 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex flex-wrap gap-3 justify-center">
            <motion.button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50 hover:border-orange-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🌟 전체
            </motion.button>
            <motion.button
              onClick={() => setFilter('active')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                filter === 'active'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50 hover:border-orange-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔥 진행중
            </motion.button>
            <motion.button
              onClick={() => setFilter('ended')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                filter === 'ended'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50 hover:border-orange-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📝 종료된 이벤트
            </motion.button>
          </div>
        </motion.section>

        {/* 이벤트 목록 */}
        <section>
          <AnimatePresence>
            {filteredEvents.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="text-center py-16 shadow-xl bg-gradient-to-br from-orange-50 to-red-50 border-0">
                  <CardContent>
                    <motion.div 
                      className="text-8xl mb-6"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      📅
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      해당하는 이벤트가 없습니다
                    </h3>
                    <p className="text-lg text-gray-600">
                      다른 필터를 선택해 보세요
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <div className="grid gap-8">
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className={`shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden ${
                      isEventActive(event) 
                        ? 'border-2 border-orange-300 bg-gradient-to-br from-orange-50 to-red-50' 
                        : 'border border-gray-200 bg-white'
                    }`}>
                      <div className={`grid md:grid-cols-3 gap-0 ${
                        event.image_url ? '' : 'md:grid-cols-1'
                      }`}>
                        {/* 이미지 섹션 */}
                        {event.image_url && (
                          <div className="relative h-64 md:h-auto overflow-hidden">
                            <Image
                              src={event.image_url}
                              alt={event.title}
                              fill
                              className="object-cover hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            {isEventActive(event) && (
                              <motion.div
                                className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                🔥 진행중
                              </motion.div>
                            )}
                          </div>
                        )}
                        
                        {/* 콘텐츠 섹션 */}
                        <div className={event.image_url ? 'md:col-span-2' : 'col-span-1'}>
                          <CardHeader className="pb-3">
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                              <div className="flex-1">
                                <CardTitle className="text-2xl mb-3 leading-tight">
                                  {event.title}
                                  {!event.image_url && isEventActive(event) && (
                                    <motion.span 
                                      className="ml-3 inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-red-500 text-white"
                                      animate={{ scale: [1, 1.1, 1] }}
                                      transition={{ duration: 2, repeat: Infinity }}
                                    >
                                      🔥 진행중
                                    </motion.span>
                                  )}
                                </CardTitle>
                                <CardDescription className="text-lg text-orange-600 font-medium">
                                  📅 {formatDate(event.start_date)} ~ {formatDate(event.end_date)}
                                </CardDescription>
                              </div>
                              <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-lg">
                                등록일: {formatDate(event.created_at)}
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="prose max-w-none">
                              <pre className="whitespace-pre-wrap text-gray-700 font-sans leading-relaxed text-lg">
                                {event.content}
                              </pre>
                            </div>
                            
                            {/* 액션 버튼 */}
                            <div className="mt-6 pt-4 border-t border-gray-200">
                              <div className="flex flex-wrap gap-3">
                                <Button variant="outline" size="sm" className="text-orange-600 border-orange-300 hover:bg-orange-50">
                                  📤 공유하기
                                </Button>
                                {isEventActive(event) && (
                                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                                    🏃‍♂️ 지금 참여하기
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </section>

        {/* 구독 안내 */}
        <section className="mt-16">
          <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200 shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-900">
                🔔 이벤트 소식 받기
              </CardTitle>
              <CardDescription className="text-lg">
                삼겹왕의 최신 이벤트와 할인 소식을 가장 먼저 받아보세요
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                카카오톡 채널을 추가하시면 새로운 이벤트 소식을 알려드립니다
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.open('https://pf.kakao.com/_삼겹왕', '_blank')}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 px-6 rounded-lg transition-colors"
                >
                  💬 카카오톡 채널 추가
                </button>
                <button
                  onClick={() => window.open('https://instagram.com/삼겹왕', '_blank')}
                  className="bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                >
                  📷 인스타그램 팔로우
                </button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
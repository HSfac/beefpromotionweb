'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function FranchisePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredLocation: '',
    capital: '',
    experience: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 시뮬레이션 지연
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 나중에 Supabase에 데이터 저장 로직 추가
    console.log('가맹 문의 데이터:', formData)
    
    setFormData({
      name: '',
      phone: '',
      email: '',
      preferredLocation: '',
      capital: '',
      experience: '',
      message: ''
    })
    
    setIsSubmitting(false)
    setShowSuccess(true)
    
    // 3초 후 성공 메시지 숨김
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const franchiseSteps = [
    {
      step: '1',
      title: '상담 신청',
      description: '온라인 또는 전화로 가맹 상담을 신청합니다',
      icon: '📞'
    },
    {
      step: '2', 
      title: '상담 및 검토',
      description: '사업계획서 검토 및 1:1 맞춤 상담을 진행합니다',
      icon: '📋'
    },
    {
      step: '3',
      title: '점포 선정',
      description: '최적의 입지를 함께 선정하고 계약을 체결합니다',
      icon: '🏪'
    },
    {
      step: '4',
      title: '교육 및 오픈',
      description: '체계적인 교육 후 성공적인 매장 오픈을 지원합니다',
      icon: '🎓'
    }
  ]

  const franchiseInfo = [
    {
      title: '가맹비',
      amount: '1,000만원',
      description: '브랜드 사용권 및 초기 교육비'
    },
    {
      title: '보증금',
      amount: '500만원',
      description: '계약 만료 시 반환 가능'
    },
    {
      title: '인테리어비',
      amount: '3,000만원',
      description: '매장 규모에 따라 차등 적용'
    },
    {
      title: '로열티',
      amount: '월 매출 3%',
      description: '매월 정산 후 납부'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 성공 알림 */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
              <span className="text-xl">✅</span>
              <span className="font-medium">가맹 문의가 접수되었습니다! 24시간 내 연락드리겠습니다.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 헤더 섹션 */}
      <motion.section 
        className="relative bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white py-24 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), 
            url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 to-red-600/80"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            🤝 삼겹왕 가맹 문의
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-orange-100 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            검증된 비즈니스 모델로 안정적인 창업을 시작하세요
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">📈 평균 월매출 3,000만원+</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">⭐ 고객만족도 98%</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">🎯 체계적 운영 지원</span>
            </div>
          </motion.div>
        </div>
        
        {/* 떠다니는 이모지 */}
        <motion.div
          className="absolute top-16 left-16 text-4xl opacity-30"
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          💰
        </motion.div>
        <motion.div
          className="absolute bottom-16 right-16 text-3xl opacity-30"
          animate={{ y: [0, 15, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          🏪
        </motion.div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 브랜드 소개 */}
        <motion.section 
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Card className="bg-gradient-to-br from-orange-50 via-white to-red-50 border-0 shadow-2xl overflow-hidden">
            <CardHeader className="text-center pb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <CardTitle className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  왜 삼겹왕을 선택해야 할까요?
                </CardTitle>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  검증된 수익 모델과 체계적인 지원 시스템으로 성공적인 창업을 보장합니다
                </p>
              </motion.div>
            </CardHeader>
            <CardContent className="px-8 pb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: '📈',
                    title: '높은 수익성',
                    desc: '평균 월 매출 3,000만원 이상의 높은 수익률을 자랑합니다',
                    highlight: '월 매출 3,000만원+'
                  },
                  {
                    icon: '🎯',
                    title: '체계적 지원',
                    desc: '창업부터 운영까지 전 과정을 체계적으로 지원합니다',
                    highlight: '전 과정 지원'
                  },
                  {
                    icon: '⭐',
                    title: '검증된 브랜드',
                    desc: '고객 만족도 98%의 검증된 브랜드 파워를 보유하고 있습니다',
                    highlight: '만족도 98%'
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="text-center group"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
                    whileHover={{ y: -5 }}
                  >
                    <motion.div 
                      className="text-6xl mb-6"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                    <div className="bg-orange-100 text-orange-700 font-bold py-2 px-4 rounded-full text-sm mb-4 inline-block">
                      {item.highlight}
                    </div>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* 가맹 절차 */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">가맹 절차</h2>
            <p className="text-lg text-gray-600">간단한 4단계로 삼겹왕 사장님이 되실 수 있습니다</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {franchiseSteps.map((step, index) => (
              <Card key={index} className="text-center shadow-md">
                <CardHeader>
                  <div className="text-4xl mb-2">{step.icon}</div>
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                    {step.step}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 투자 정보 */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">투자 정보</h2>
            <p className="text-lg text-gray-600">투명하고 합리적인 가맹 조건을 제공합니다</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {franchiseInfo.map((info, index) => (
              <Card key={index} className="text-center shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-700">{info.title}</CardTitle>
                  <CardDescription className="text-2xl font-bold text-orange-600">
                    {info.amount}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 가맹 문의 폼 */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">가맹 상담 신청</h2>
            <p className="text-lg text-gray-600">지금 신청하시면 24시간 내 연락드립니다</p>
          </div>
          
          <Card className="max-w-2xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="text-center">상담 신청서</CardTitle>
              <CardDescription className="text-center">
                아래 정보를 입력해 주시면 담당자가 연락드리겠습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      성함 *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="홍길동"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      연락처 *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="010-1234-5678"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    이메일 *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@email.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    희망 지역
                  </label>
                  <Input
                    type="text"
                    name="preferredLocation"
                    value={formData.preferredLocation}
                    onChange={handleInputChange}
                    placeholder="서울 강남구"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    창업 자금 (만원)
                  </label>
                  <Input
                    type="number"
                    name="capital"
                    value={formData.capital}
                    onChange={handleInputChange}
                    placeholder="5000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    사업 경험
                  </label>
                  <Input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="음식점 운영 5년"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    문의 사항
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="문의하고 싶은 내용을 자유롭게 적어주세요"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600 focus:ring-offset-2"
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full">
                  상담 신청하기
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* 연락처 정보 */}
        <section>
          <Card className="bg-gray-900 text-white text-center">
            <CardHeader>
              <CardTitle className="text-2xl">전화 상담도 가능합니다</CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                평일 09:00 - 18:00 | 토요일 09:00 - 15:00
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400 mb-4">
                📞 1588-1234
              </div>
              <p className="text-gray-300">
                가맹 전문 상담사가 직접 상담해드립니다
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
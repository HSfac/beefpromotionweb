'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

export default function FixedBanner() {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    // 로컬 스토리지에 저장하여 세션 동안 닫힌 상태 유지
    localStorage.setItem('bannerClosed', 'true')
  }

  useEffect(() => {
    // 페이지 로드 시 배너가 닫혀있는지 확인
    const bannerClosed = localStorage.getItem('bannerClosed')
    if (bannerClosed === 'true') {
      setIsVisible(false)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          {/* 배경 그라디언트 + 깜빡이는 효과 */}
          <motion.div 
            className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 text-white shadow-2xl relative overflow-hidden"
            animate={{
              boxShadow: [
                "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                "0 25px 50px -12px rgba(234, 88, 12, 0.4)",
                "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {/* 반짝이는 효과 */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            {/* 닫기 버튼 */}
            <motion.button
              onClick={handleClose}
              className="absolute top-2 right-2 text-white/70 hover:text-white text-lg w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors z-20"
              aria-label="배너 닫기"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              ×
            </motion.button>

            <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 relative z-10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                {/* 왼쪽 메시지 */}
                <motion.div 
                  className="flex items-center gap-2 sm:gap-3 text-center sm:text-left"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="text-2xl sm:text-3xl"
                  >
                    🚀
                  </motion.div>
                  <div>
                    <div className="text-base sm:text-lg font-bold">
                      지금 바로 창업하세요!
                    </div>
                    <div className="text-xs sm:text-sm text-yellow-200">
                      삼겹왕과 함께하는 성공적인 창업 ✨
                    </div>
                  </div>
                </motion.div>

                {/* 가운데 혜택 정보 - 태블릿 이상에서만 표시 */}
                <motion.div 
                  className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center gap-2">
                    <motion.span 
                      className="text-yellow-300"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      💰
                    </motion.span>
                    <span>가맹비 할인</span>
                  </div>
                  <div className="w-px h-4 bg-white/30"></div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-300">🎯</span>
                    <span>무료 상담</span>
                  </div>
                  <div className="w-px h-4 bg-white/30"></div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-300">📞</span>
                    <span>1588-1234</span>
                  </div>
                </motion.div>

                {/* 모바일용 간단한 혜택 정보 */}
                <motion.div 
                  className="flex lg:hidden items-center gap-4 text-xs text-yellow-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span>💰 가맹비 할인</span>
                  <span>📞 1588-1234</span>
                </motion.div>

                {/* 오른쪽 버튼들 */}
                <motion.div 
                  className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto"
                  >
                    <Button 
                      asChild 
                      variant="secondary" 
                      size="sm"
                      className="w-full sm:w-auto bg-white text-orange-600 hover:bg-gray-100 font-bold shadow-lg border-0 text-xs sm:text-sm"
                    >
                      <Link href="/franchise">
                        💼 가맹 문의
                      </Link>
                    </Button>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto"
                  >
                    <Button 
                      asChild 
                      variant="outline" 
                      size="sm"
                      className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-orange-600 font-bold text-xs sm:text-sm"
                    >
                      <Link href="tel:1588-1234">
                        📞 전화상담
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* 하단 그라디언트 라인 */}
            <motion.div
              className="h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
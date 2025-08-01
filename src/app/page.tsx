'use client'

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    stores: 0,
    customers: 0,
    satisfaction: 0
  });

  // 애니메이션 variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 }
  };

  // 통계 애니메이션
  useEffect(() => {
    const animateStats = () => {
      const targetStats = { stores: 50, customers: 10000, satisfaction: 98 };
      const duration = 2000; // 2초
      const steps = 60;
      const increment = {
        stores: targetStats.stores / steps,
        customers: targetStats.customers / steps,
        satisfaction: targetStats.satisfaction / steps
      };

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setStats({
          stores: Math.floor(increment.stores * currentStep),
          customers: Math.floor(increment.customers * currentStep),
          satisfaction: Math.floor(increment.satisfaction * currentStep)
        });

        if (currentStep >= steps) {
          setStats(targetStats);
          clearInterval(timer);
        }
      }, duration / steps);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateStats();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById('stats-section');
    if (statsElement) observer.observe(statsElement);

    return () => observer.disconnect();
  }, []);

  // 슬라이드 자동 변경
  useEffect(() => {
    const testimonials = [
      { name: "김사장님", store: "강남점", text: "창업 후 6개월만에 흑자 달성! 삼겹왕의 체계적인 지원이 최고였습니다." },
      { name: "이사장님", store: "홍대점", text: "고객 만족도가 높아서 재방문율이 90%가 넘어요. 정말 만족스럽습니다." },
      { name: "박사장님", store: "부산점", text: "본사의 마케팅 지원과 메뉴 개발로 매출이 꾸준히 증가하고 있어요." }
    ];

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const menuCategories = [
    {
      name: "프리미엄 세트",
      description: "최고급 삼겹살과 함께하는 완벽한 한 끼",
      image: "🍽️",
      price: "24,000원부터",
      popular: true
    },
    {
      name: "구이 전문",
      description: "숯불에 구워내는 진짜 삼겹살의 맛",
      image: "🥩",
      price: "18,000원부터",
      popular: true
    },
    {
      name: "찌개 & 탕",
      description: "구수하고 얼큰한 우리의 맛",
      image: "🍲",
      price: "8,000원부터",
      popular: false
    },
    {
      name: "사이드 메뉴",
      description: "삼겹살과 완벽한 조화를 이루는 반찬들",
      image: "🥘",
      price: "5,000원부터",
      popular: false
    }
  ];

  const testimonials = [
    { name: "김사장님", store: "강남점", text: "창업 후 6개월만에 흑자 달성! 삼겹왕의 체계적인 지원이 최고였습니다." },
    { name: "이사장님", store: "홍대점", text: "고객 만족도가 높아서 재방문율이 90%가 넘어요. 정말 만족스럽습니다." },
    { name: "박사장님", store: "부산점", text: "본사의 마케팅 지원과 메뉴 개발로 매출이 꾸준히 증가하고 있어요." }
  ];

  const whyChooseUs = [
    {
      icon: "💰",
      title: "높은 수익성",
      description: "평균 월 매출 3,500만원, 순이익률 25% 이상",
      detail: "업계 최고 수준의 수익성을 자랑합니다"
    },
    {
      icon: "🎯",
      title: "체계적 교육",
      description: "4주 집중 교육 + 6개월 현장 멘토링",
      detail: "성공을 위한 완벽한 교육 시스템"
    },
    {
      icon: "📈",
      title: "지속적 지원",
      description: "마케팅, 메뉴 개발, 운영 컨설팅",
      detail: "창업 후에도 계속되는 본사 지원"
    },
    {
      icon: "🏆",
      title: "검증된 브랜드",
      description: "고객 만족도 98%, 재방문율 90%",
      detail: "고객들이 인정하는 품질과 맛"
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* 히어로 섹션 - 배경 이미지 추가 */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-600 via-red-600 to-orange-800"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), 
            url('/images/hero/hero-bg.png'),
            linear-gradient(135deg, #ea580c 0%, #dc2626 50%, #f59e0b 100%)
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: typeof window !== 'undefined' && window.innerWidth > 768 ? 'fixed' : 'scroll'
        }}
      >
        {/* 배경 패턴 */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
        
        {/* 떠다니는 요소들 */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-6xl opacity-10"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🥩
        </motion.div>
        
        <motion.div
          className="absolute top-1/3 right-1/4 text-4xl opacity-10"
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          🔥
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              대한민국 최고의<br />
              <motion.span 
                className="text-yellow-300 inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(255,255,0,0.8)",
                    "0 0 40px rgba(255,255,0,0.4)",
                    "0 0 20px rgba(255,255,0,0.8)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                삼겹살 프랜차이즈
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              신선한 삼겹살과 특제 소스로 만나는 최고의 맛!<br />
              <span className="text-yellow-200 font-semibold">삼겹왕에서 창업의 꿈을 실현하세요.</span>
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-4 shadow-2xl">
                  <Link href="/franchise">💼 가맹 문의하기</Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-orange-600 shadow-2xl">
                  <Link href="/menu">🍽️ 메뉴 보기</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* 스크롤 다운 인디케이터 */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-white text-center">
            <p className="text-sm mb-2">더 알아보기</p>
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <motion.div
                className="w-1 h-3 bg-white rounded-full mt-2"
                animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* 통계 섹션 */}
      <motion.section 
        id="stats-section"
        className="py-20 bg-gray-900 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp} className="text-center">
              <motion.div 
                className="text-5xl font-bold text-orange-400 mb-2"
                key={stats.stores}
              >
                {stats.stores}+
              </motion.div>
              <p className="text-xl text-gray-300">전국 매장 수</p>
              <p className="text-sm text-gray-400 mt-2">빠르게 성장하는 브랜드</p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="text-center">
              <motion.div 
                className="text-5xl font-bold text-orange-400 mb-2"
                key={stats.customers}
              >
                {stats.customers.toLocaleString()}+
              </motion.div>
              <p className="text-xl text-gray-300">누적 고객 수</p>
              <p className="text-sm text-gray-400 mt-2">신뢰받는 맛집</p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="text-center">
              <motion.div 
                className="text-5xl font-bold text-orange-400 mb-2"
                key={stats.satisfaction}
              >
                {stats.satisfaction}%
              </motion.div>
              <p className="text-xl text-gray-300">고객 만족도</p>
              <p className="text-sm text-gray-400 mt-2">검증된 품질</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 특징 섹션 - 애니메이션 추가 */}
      <motion.section 
        className="py-20 bg-gradient-to-br from-orange-50 to-red-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              삼겹왕만의 특별함
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              엄선된 재료와 정성스러운 조리법으로 최고의 맛을 선사합니다
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={scaleIn}>
              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white/90 backdrop-blur">
                <CardHeader>
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="text-3xl">🥩</span>
                  </motion.div>
                  <CardTitle className="text-2xl">프리미엄 삼겹살</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    1등급 국내산 돼지고기만을 엄선하여 신선하고 부드러운 삼겹살을 제공합니다
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={scaleIn}>
              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white/90 backdrop-blur">
                <CardHeader>
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="text-3xl">🔥</span>
                  </motion.div>
                  <CardTitle className="text-2xl">특제 양념</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    비법 양념장과 다양한 소스로 깊고 풍부한 맛을 만들어냅니다
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={scaleIn}>
              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white/90 backdrop-blur">
                <CardHeader>
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="text-3xl">💼</span>
                  </motion.div>
                  <CardTitle className="text-2xl">창업 지원</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    체계적인 교육 시스템과 지속적인 운영 지원으로 성공 창업을 도와드립니다
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 메뉴 카테고리 섹션 */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              다양한 메뉴 카테고리
            </h2>
            <p className="text-xl text-gray-600">
              모든 취향을 만족시키는 풍성한 메뉴 구성
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {menuCategories.map((category, index) => (
              <motion.div 
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative">
                  {category.popular && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium z-10">
                      인기
                    </div>
                  )}
                  <CardHeader className="text-center bg-gradient-to-br from-orange-50 to-red-50">
                    <motion.div 
                      className="text-6xl mb-4"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.3 }}
                    >
                      {category.image}
                    </motion.div>
                    <CardTitle className="text-xl">{category.name}</CardTitle>
                    <CardDescription className="text-lg font-semibold text-orange-600">
                      {category.price}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p className="text-gray-600 text-center">{category.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button size="lg" asChild className="shadow-lg">
              <Link href="/menu">전체 메뉴 보러가기 →</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* 왜 삼겹왕인가 섹션 */}
      <motion.section 
        className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              왜 삼겹왕을 선택해야 할까요?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              성공적인 창업을 위한 모든 조건을 갖춘 삼겹왕의 강점
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {whyChooseUs.map((item, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <motion.div 
                  className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-orange-400">{item.title}</h3>
                <p className="text-lg mb-2">{item.description}</p>
                <p className="text-sm text-gray-400">{item.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 성공 사례 슬라이드 */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-4xl font-bold mb-12"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            🏆 성공 사례
          </motion.h2>
          
          <motion.div 
            className="relative"
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white/10 backdrop-blur border-0 text-white">
              <CardContent className="py-8">
                <p className="text-xl leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[currentSlide].text}&rdquo;
                </p>
                <div className="text-lg">
                  <span className="font-bold">{testimonials[currentSlide].name}</span>
                  <span className="text-yellow-300 ml-2">({testimonials[currentSlide].store})</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-yellow-300' : 'bg-white/30'
                }`}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA 섹션 */}
      <motion.section 
        className="py-20 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* 배경 패턴 */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.1) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6">
              삼겹왕과 함께 성공하세요! 🚀
            </h2>
            <p className="text-2xl mb-8 max-w-3xl mx-auto">
              검증된 비즈니스 모델과 체계적인 지원 시스템으로<br />
              <span className="text-yellow-300 font-bold">안정적인 창업</span>을 도와드립니다
            </p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="secondary" asChild className="text-xl px-10 py-4 shadow-2xl">
                  <Link href="/franchise">💼 가맹 상담 신청</Link>
                </Button>
              </motion.div>
              <motion.div
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" asChild className="text-xl px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-orange-600 shadow-2xl">
                  <Link href="/stores">🏪 매장 찾기</Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="mt-12 flex justify-center items-center gap-8 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span>1588-1234</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <span>⏰</span>
                <span>평일 09:00-18:00</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
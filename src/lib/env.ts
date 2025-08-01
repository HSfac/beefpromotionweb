// 환경변수 타입 안전성을 위한 설정

export const env = {
  // Supabase 설정
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  },
  
  // 연락처 정보
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || '1588-1234',
    kakaoChannel: process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL || '#',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '#',
  },
  
  // 이메일 설정
  email: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    adminEmail: process.env.ADMIN_EMAIL,
  },
  
  // 지도 서비스
  maps: {
    googleApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    naverClientId: process.env.NEXT_PUBLIC_NAVER_MAPS_CLIENT_ID,
  },
  
  // 분석 도구
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    facebookPixelId: process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID,
  },
  
  // 앱 설정
  app: {
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    nodeEnv: process.env.NODE_ENV || 'development',
  },
} as const

// 환경변수 검증 함수
export function validateEnv() {
  const required = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ]
  
  const missing = required.filter(key => !process.env[key])
  
  if (missing.length > 0) {
    console.error('❌ 필수 환경변수가 누락되었습니다:', missing)
    console.error('📖 ENV_SETUP_GUIDE.md 파일을 참고하여 설정해주세요')
    return false
  }
  
  console.log('✅ 환경변수 검증 완료!')
  return true
}

// 개발 환경에서만 검증 실행
if (process.env.NODE_ENV === 'development') {
  validateEnv()
}